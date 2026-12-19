(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cu="169",j2=0,Zp=1,Q2=2,R1=1,C1=2,Is=3,go=0,li=1,Ce=2,uo=0,Ir=1,Fr=2,Kp=3,Jp=4,tg=5,ko=100,eg=101,ng=102,ig=103,sg=104,og=200,rg=201,ag=202,cg=203,hh=204,uh=205,lg=206,dg=207,hg=208,ug=209,fg=210,pg=211,mg=212,gg=213,_g=214,fh=0,ph=1,mh=2,Or=3,gh=4,_h=5,xh=6,vh=7,P1=0,xg=1,vg=2,fo=0,wg=1,yg=2,Mg=3,I1=4,Sg=5,bg=6,Eg=7,L1=300,Br=301,zr=302,wh=303,yh=304,wl=306,Ye=1e3,jn=1001,Mh=1002,gi=1003,Tg=1004,uc=1005,Yi=1006,wd=1007,Vo=1008,Os=1009,D1=1010,U1=1011,Va=1012,lu=1013,Wo=1014,hs=1015,Xr=1016,du=1017,hu=1018,kr=1020,N1=35902,F1=1021,O1=1022,Zi=1023,B1=1024,z1=1025,Lr=1026,Hr=1027,uu=1028,fu=1029,k1=1030,pu=1031,mu=1033,$c=33776,Zc=33777,Kc=33778,Jc=33779,Sh=35840,bh=35841,Eh=35842,Th=35843,Ah=36196,Rh=37492,Ch=37496,Ph=37808,Ih=37809,Lh=37810,Dh=37811,Uh=37812,Nh=37813,Fh=37814,Oh=37815,Bh=37816,zh=37817,kh=37818,Hh=37819,Vh=37820,Gh=37821,jc=36492,Wh=36494,Xh=36495,H1=36283,qh=36284,Yh=36285,$h=36286,Ag=2200,Rg=2201,Cg=2202,rl=2300,Zh=2301,yd=2302,Ar=2400,Rr=2401,al=2402,gu=2500,Pg=2501,Ig=3200,Lg=3201,V1=0,Dg=1,ho="",ve="srgb",vo="srgb-linear",_u="display-p3",yl="display-p3-linear",cl="linear",an="srgb",ll="rec709",dl="p3",ar=7680,jp=519,Ug=512,Ng=513,Fg=514,G1=515,Og=516,Bg=517,zg=518,kg=519,Kh=35044,Qp="300 es",Ls=2e3,hl=2001;class Yo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tm=1234567;const Ua=Math.PI/180,Vr=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function zn(i,t,e){return Math.max(t,Math.min(e,i))}function xu(i,t){return(i%t+t)%t}function Hg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vg(i,t,e){return i!==t?(e-i)/(t-i):0}function Na(i,t,e){return(1-e)*i+e*t}function Gg(i,t,e,n){return Na(i,t,1-Math.exp(-e*n))}function Wg(i,t=1){return t-Math.abs(xu(i,t*2)-t)}function Xg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $g(i,t){return i+Math.random()*(t-i)}function Zg(i){return i*(.5-Math.random())}function Kg(i){i!==void 0&&(tm=i);let t=tm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jg(i){return i*Ua}function jg(i){return i*Vr}function Qg(i){return(i&i-1)===0&&i!==0}function t_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function e_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function n_(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),h=r((t-n)/2),f=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*_,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*_,a*l);break;case"ZYZ":i.set(c*_,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ds={DEG2RAD:Ua,RAD2DEG:Vr,generateUUID:Ji,clamp:zn,euclideanModulo:xu,mapLinear:Hg,inverseLerp:Vg,lerp:Na,damp:Gg,pingpong:Wg,smoothstep:Xg,smootherstep:qg,randInt:Yg,randFloat:$g,randFloatSpread:Zg,seededRandom:Kg,degToRad:Jg,radToDeg:jg,isPowerOfTwo:Qg,ceilPowerOfTwo:t_,floorPowerOfTwo:e_,setQuaternionFromProperEuler:n_,normalize:Ze,denormalize:$i};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],_=n[8],y=s[0],p=s[3],m=s[6],M=s[1],v=s[4],b=s[7],I=s[2],D=s[5],C=s[8];return o[0]=r*y+a*M+c*I,o[3]=r*p+a*v+c*D,o[6]=r*m+a*b+c*C,o[1]=l*y+d*M+u*I,o[4]=l*p+d*v+u*D,o[7]=l*m+d*b+u*C,o[2]=h*y+f*M+_*I,o[5]=h*p+f*v+_*D,o[8]=h*m+f*b+_*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,h=a*c-d*o,f=l*o-r*c,_=e*u+n*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return t[0]=u*y,t[1]=(s*l-d*n)*y,t[2]=(a*n-s*r)*y,t[3]=h*y,t[4]=(d*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Md.makeScale(t,e)),this}rotate(t){return this.premultiply(Md.makeRotation(-t)),this}translate(t,e){return this.premultiply(Md.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Md=new ye;function W1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i_(){const i=Ga("canvas");return i.style.display="block",i}const em={};function Qc(i){i in em||(em[i]=!0,console.warn(i))}function s_(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function o_(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function r_(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const nm=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),im=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xa={[vo]:{transfer:cl,primaries:ll,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:an,primaries:ll,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[yl]:{transfer:cl,primaries:dl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(im),fromReference:i=>i.applyMatrix3(nm)},[_u]:{transfer:an,primaries:dl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(im),fromReference:i=>i.applyMatrix3(nm).convertLinearToSRGB()}},a_=new Set([vo,yl]),qe={enabled:!0,_workingColorSpace:vo,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!a_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=xa[t].toReference,s=xa[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return xa[i].primaries},getTransfer:function(i){return i===ho?cl:xa[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(xa[t].luminanceCoefficients)}};function Dr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sd(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let cr;class c_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cr===void 0&&(cr=Ga("canvas")),cr.width=t.width,cr.height=t.height;const n=cr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ga("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Dr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dr(e[n]/255)*255):e[n]=Dr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let l_=0;class X1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(bd(s[r].image)):o.push(bd(s[r]))}else o=bd(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function bd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?c_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let d_=0;class Xn extends Yo{constructor(t=Xn.DEFAULT_IMAGE,e=Xn.DEFAULT_MAPPING,n=jn,s=jn,o=Yi,r=Vo,a=Zi,c=Os,l=Xn.DEFAULT_ANISOTROPY,d=ho){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=Ji(),this.name="",this.source=new X1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==L1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Mh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Mh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=L1;Xn.DEFAULT_ANISOTROPY=1;class $e{constructor(t=0,e=0,n=0,s=1){$e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],_=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+y)<.1&&Math.abs(_+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,b=(f+1)/2,I=(m+1)/2,D=(d+h)/4,C=(u+y)/4,B=(_+p)/4;return v>b&&v>I?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=D/n,o=C/n):b>I?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=D/s,o=B/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=C/o,s=B/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-_)*(p-_)+(u-y)*(u-y)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(u-y)/M,this.z=(h-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class h_ extends Yo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new X1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _o extends h_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class q1 extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class u_ extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const h=o[r+0],f=o[r+1],_=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=_,t[e+3]=y;return}if(u!==y||c!==h||l!==f||d!==_){let p=1-a;const m=c*h+l*f+d*_+u*y,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const I=Math.sqrt(v),D=Math.atan2(I,m*M);p=Math.sin(p*D)/I,a=Math.sin(a*D)/I}const b=a*M;if(c=c*p+h*b,l=l*p+f*b,d=d*p+_*b,u=u*p+y*b,p===1-a){const I=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=I,l*=I,d*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],h=o[r+1],f=o[r+2],_=o[r+3];return t[e]=a*_+d*u+c*f-l*h,t[e+1]=c*_+d*h+l*u-a*f,t[e+2]=l*_+d*f+a*h-c*u,t[e+3]=d*_-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),h=c(n/2),f=c(s/2),_=c(o/2);switch(r){case"XYZ":this._x=h*d*u+l*f*_,this._y=l*f*u-h*d*_,this._z=l*d*_+h*f*u,this._w=l*d*u-h*f*_;break;case"YXZ":this._x=h*d*u+l*f*_,this._y=l*f*u-h*d*_,this._z=l*d*_-h*f*u,this._w=l*d*u+h*f*_;break;case"ZXY":this._x=h*d*u-l*f*_,this._y=l*f*u+h*d*_,this._z=l*d*_+h*f*u,this._w=l*d*u-h*f*_;break;case"ZYX":this._x=h*d*u-l*f*_,this._y=l*f*u+h*d*_,this._z=l*d*_-h*f*u,this._w=l*d*u+h*f*_;break;case"YZX":this._x=h*d*u+l*f*_,this._y=l*f*u+h*d*_,this._z=l*d*_-h*f*u,this._w=l*d*u-h*f*_;break;case"XZY":this._x=h*d*u-l*f*_,this._y=l*f*u-h*d*_,this._z=l*d*_+h*f*u,this._w=l*d*u+h*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,n=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sm.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ed.copy(this).projectOnVector(t),this.sub(Ed)}reflect(t){return this.sub(Ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ed=new V,sm=new Ns;class $o{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,zi):zi.fromBufferAttribute(o,r),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fc.copy(n.boundingBox)),fc.applyMatrix4(t.matrixWorld),this.union(fc)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),pc.subVectors(this.max,va),lr.subVectors(t.a,va),dr.subVectors(t.b,va),hr.subVectors(t.c,va),Ws.subVectors(dr,lr),Xs.subVectors(hr,dr),Ro.subVectors(lr,hr);let e=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-Ro.z,Ro.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,Ro.z,0,-Ro.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-Ro.y,Ro.x,0];return!Td(e,lr,dr,hr,pc)||(e=[1,0,0,0,1,0,0,0,1],!Td(e,lr,dr,hr,pc))?!1:(mc.crossVectors(Ws,Xs),e=[mc.x,mc.y,mc.z],Td(e,lr,dr,hr,pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ms=[new V,new V,new V,new V,new V,new V,new V,new V],zi=new V,fc=new $o,lr=new V,dr=new V,hr=new V,Ws=new V,Xs=new V,Ro=new V,va=new V,pc=new V,mc=new V,Co=new V;function Td(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Co.fromArray(i,o);const a=s.x*Math.abs(Co.x)+s.y*Math.abs(Co.y)+s.z*Math.abs(Co.z),c=t.dot(Co),l=e.dot(Co),d=n.dot(Co);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const f_=new $o,wa=new V,Ad=new V;class ja{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):f_.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);const e=wa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(Ad)),this.expandByPoint(wa.copy(t.center).sub(Ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ss=new V,Rd=new V,gc=new V,qs=new V,Cd=new V,_c=new V,Pd=new V;class p_{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rd.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(Rd);const o=t.distanceTo(e)*.5,r=-this.direction.dot(gc),a=qs.dot(this.direction),c=-qs.dot(gc),l=qs.lengthSq(),d=Math.abs(1-r*r);let u,h,f,_;if(d>0)if(u=r*c-a,h=r*a-c,_=o*d,u>=0)if(h>=-_)if(h<=_){const y=1/d;u*=y,h*=y,f=u*(u+r*h+2*a)+h*(r*u+h+2*c)+l}else h=o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h=-o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-_?(u=Math.max(0,-(-r*o+a)),h=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l):h<=_?(u=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(u=Math.max(0,-(r*o+a)),h=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l);else h=r>0?-o:o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rd).addScaledVector(gc,h),f}intersectSphere(t,e){Ss.subVectors(t.center,this.origin);const n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(o=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(o=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,o){Cd.subVectors(e,t),_c.subVectors(n,t),Pd.crossVectors(Cd,_c);let r=this.direction.dot(Pd),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;qs.subVectors(this.origin,t);const c=a*this.direction.dot(_c.crossVectors(qs,_c));if(c<0)return null;const l=a*this.direction.dot(Cd.cross(qs));if(l<0||c+l>r)return null;const d=-a*qs.dot(Pd);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(t,e,n,s,o,r,a,c,l,d,u,h,f,_,y,p){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,h,f,_,y,p)}set(t,e,n,s,o,r,a,c,l,d,u,h,f,_,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),o=1/ur.setFromMatrixColumn(t,1).length(),r=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=r*d,f=r*u,_=a*d,y=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+_*l,e[5]=h-y*l,e[9]=-a*c,e[2]=y-h*l,e[6]=_+f*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*d,f=c*u,_=l*d,y=l*u;e[0]=h+y*a,e[4]=_*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-_,e[6]=y+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*d,f=c*u,_=l*d,y=l*u;e[0]=h-y*a,e[4]=-r*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=r*d,e[9]=y-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*d,f=r*u,_=a*d,y=a*u;e[0]=c*d,e[4]=_*l-f,e[8]=h*l+y,e[1]=c*u,e[5]=y*l+h,e[9]=f*l-_,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,f=r*l,_=a*c,y=a*l;e[0]=c*d,e[4]=y-h*u,e[8]=_*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+_,e[10]=h-y*u}else if(t.order==="XZY"){const h=r*c,f=r*l,_=a*c,y=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+y,e[5]=r*d,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*d,e[10]=y*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m_,t,g_)}lookAt(t,e,n){const s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Ys.crossVectors(n,wi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Ys.crossVectors(n,wi)),Ys.normalize(),xc.crossVectors(wi,Ys),s[0]=Ys.x,s[4]=xc.x,s[8]=wi.x,s[1]=Ys.y,s[5]=xc.y,s[9]=wi.y,s[2]=Ys.z,s[6]=xc.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],_=n[2],y=n[6],p=n[10],m=n[14],M=n[3],v=n[7],b=n[11],I=n[15],D=s[0],C=s[4],B=s[8],k=s[12],x=s[1],w=s[5],N=s[9],L=s[13],O=s[2],W=s[6],G=s[10],ot=s[14],Y=s[3],lt=s[7],_t=s[11],rt=s[15];return o[0]=r*D+a*x+c*O+l*Y,o[4]=r*C+a*w+c*W+l*lt,o[8]=r*B+a*N+c*G+l*_t,o[12]=r*k+a*L+c*ot+l*rt,o[1]=d*D+u*x+h*O+f*Y,o[5]=d*C+u*w+h*W+f*lt,o[9]=d*B+u*N+h*G+f*_t,o[13]=d*k+u*L+h*ot+f*rt,o[2]=_*D+y*x+p*O+m*Y,o[6]=_*C+y*w+p*W+m*lt,o[10]=_*B+y*N+p*G+m*_t,o[14]=_*k+y*L+p*ot+m*rt,o[3]=M*D+v*x+b*O+I*Y,o[7]=M*C+v*w+b*W+I*lt,o[11]=M*B+v*N+b*G+I*_t,o[15]=M*k+v*L+b*ot+I*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],_=t[3],y=t[7],p=t[11],m=t[15];return _*(+o*c*u-s*l*u-o*a*h+n*l*h+s*a*f-n*c*f)+y*(+e*c*f-e*l*h+o*r*h-s*r*f+s*l*d-o*c*d)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*u+e*a*h+s*r*u-n*r*h+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],_=t[12],y=t[13],p=t[14],m=t[15],M=u*p*l-y*h*l+y*c*f-a*p*f-u*c*m+a*h*m,v=_*h*l-d*p*l-_*c*f+r*p*f+d*c*m-r*h*m,b=d*y*l-_*u*l+_*a*f-r*y*f-d*a*m+r*u*m,I=_*u*c-d*y*c-_*a*h+r*y*h+d*a*p-r*u*p,D=e*M+n*v+s*b+o*I;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/D;return t[0]=M*C,t[1]=(y*h*o-u*p*o-y*s*f+n*p*f+u*s*m-n*h*m)*C,t[2]=(a*p*o-y*c*o+y*s*l-n*p*l-a*s*m+n*c*m)*C,t[3]=(u*c*o-a*h*o-u*s*l+n*h*l+a*s*f-n*c*f)*C,t[4]=v*C,t[5]=(d*p*o-_*h*o+_*s*f-e*p*f-d*s*m+e*h*m)*C,t[6]=(_*c*o-r*p*o-_*s*l+e*p*l+r*s*m-e*c*m)*C,t[7]=(r*h*o-d*c*o+d*s*l-e*h*l-r*s*f+e*c*f)*C,t[8]=b*C,t[9]=(_*u*o-d*y*o-_*n*f+e*y*f+d*n*m-e*u*m)*C,t[10]=(r*y*o-_*a*o+_*n*l-e*y*l-r*n*m+e*a*m)*C,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*f-e*a*f)*C,t[12]=I*C,t[13]=(d*y*s-_*u*s+_*n*h-e*y*h-d*n*p+e*u*p)*C,t[14]=(_*a*s-r*y*s-_*n*c+e*y*c+r*n*p-e*a*p)*C,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*h+e*a*h)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,h=o*l,f=o*d,_=o*u,y=r*d,p=r*u,m=a*u,M=c*l,v=c*d,b=c*u,I=n.x,D=n.y,C=n.z;return s[0]=(1-(y+m))*I,s[1]=(f+b)*I,s[2]=(_-v)*I,s[3]=0,s[4]=(f-b)*D,s[5]=(1-(h+m))*D,s[6]=(p+M)*D,s[7]=0,s[8]=(_+v)*C,s[9]=(p-M)*C,s[10]=(1-(h+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ur.set(s[0],s[1],s[2]).length();const r=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ki.copy(this);const l=1/o,d=1/r,u=1/a;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=d,ki.elements[5]*=d,ki.elements[6]*=d,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Ls){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,_;if(a===Ls)f=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===hl)f=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Ls){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),h=(e+t)*l,f=(n+s)*d;let _,y;if(a===Ls)_=(r+o)*u,y=-2*u;else if(a===hl)_=o*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ur=new V,ki=new Ne,m_=new V(0,0,0),g_=new V(1,1,1),Ys=new V,xc=new V,wi=new V,om=new Ne,rm=new Ns;class us{constructor(t=0,e=0,n=0,s=us.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-zn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(zn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return om.makeRotationFromQuaternion(t),this.setFromRotationMatrix(om,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rm.setFromEuler(this),this.setFromQuaternion(rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}us.DEFAULT_ORDER="XYZ";class Y1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let __=0;const am=new V,fr=new Ns,bs=new Ne,vc=new V,ya=new V,x_=new V,v_=new Ns,cm=new V(1,0,0),lm=new V(0,1,0),dm=new V(0,0,1),hm={type:"added"},w_={type:"removed"},pr={type:"childadded",child:null},Id={type:"childremoved",child:null};class En extends Yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const t=new V,e=new us,n=new Ns,s=new V(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(cm,t)}rotateY(t){return this.rotateOnAxis(lm,t)}rotateZ(t){return this.rotateOnAxis(dm,t)}translateOnAxis(t,e){return am.copy(t).applyQuaternion(this.quaternion),this.position.add(am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cm,t)}translateY(t){return this.translateOnAxis(lm,t)}translateZ(t){return this.translateOnAxis(dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(ya,vc,this.up):bs.lookAt(vc,ya,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(bs),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hm),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w_),Id.child=t,this.dispatchEvent(Id),Id.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hm),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,x_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,v_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}En.DEFAULT_UP=new V(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new V,Es=new V,Ld=new V,Ts=new V,mr=new V,gr=new V,um=new V,Dd=new V,Ud=new V,Nd=new V,Fd=new $e,Od=new $e,Bd=new $e;class Fi{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hi.subVectors(t,e),s.cross(Hi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Hi.subVectors(s,e),Es.subVectors(n,e),Ld.subVectors(t,e);const r=Hi.dot(Hi),a=Hi.dot(Es),c=Hi.dot(Ld),l=Es.dot(Es),d=Es.dot(Ld),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const h=1/u,f=(l*c-a*d)*h,_=(r*d-a*c)*h;return o.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ts.x),c.addScaledVector(r,Ts.y),c.addScaledVector(a,Ts.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Fd.setScalar(0),Od.setScalar(0),Bd.setScalar(0),Fd.fromBufferAttribute(t,e),Od.fromBufferAttribute(t,n),Bd.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Fd,o.x),r.addScaledVector(Od,o.y),r.addScaledVector(Bd,o.z),r}static isFrontFacing(t,e,n,s){return Hi.subVectors(n,e),Es.subVectors(t,e),Hi.cross(Es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Hi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Fi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;mr.subVectors(s,n),gr.subVectors(o,n),Dd.subVectors(t,n);const c=mr.dot(Dd),l=gr.dot(Dd);if(c<=0&&l<=0)return e.copy(n);Ud.subVectors(t,s);const d=mr.dot(Ud),u=gr.dot(Ud);if(d>=0&&u<=d)return e.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(mr,r);Nd.subVectors(t,o);const f=mr.dot(Nd),_=gr.dot(Nd);if(_>=0&&f<=_)return e.copy(o);const y=f*l-c*_;if(y<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(gr,a);const p=d*_-f*u;if(p<=0&&u-d>=0&&f-_>=0)return um.subVectors(o,s),a=(u-d)/(u-d+(f-_)),e.copy(s).addScaledVector(um,a);const m=1/(p+y+h);return r=y*m,a=h*m,e.copy(n).addScaledVector(mr,r).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},wc={h:0,s:0,l:0};function zd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class oe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=xu(t,1),e=zn(e,0,1),n=zn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=zd(r,o,t+1/3),this.g=zd(r,o,t),this.b=zd(r,o,t-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=$1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}copyLinearToSRGB(t){return this.r=Sd(t.r),this.g=Sd(t.g),this.b=Sd(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return qe.fromWorkingColorSpace(Zn.copy(this),t),Math.round(zn(Zn.r*255,0,255))*65536+Math.round(zn(Zn.g*255,0,255))*256+Math.round(zn(Zn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.fromWorkingColorSpace(Zn.copy(this),e);const n=Zn.r,s=Zn.g,o=Zn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=qe.workingColorSpace){return qe.fromWorkingColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=ve){qe.fromWorkingColorSpace(Zn.copy(this),t);const e=Zn.r,n=Zn.g,s=Zn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($s),this.setHSL($s.h+t,$s.s+e,$s.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($s),t.getHSL(wc);const n=Na($s.h,wc.h,e),s=Na($s.s,wc.s,e),o=Na($s.l,wc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zn=new oe;oe.NAMES=$1;let y_=0;class qr extends Yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ir,this.side=go,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(n.blending=this.blending),this.side!==go&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hh&&(n.blendSrc=this.blendSrc),this.blendDst!==uh&&(n.blendDst=this.blendDst),this.blendEquation!==ko&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ee extends qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=P1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const vn=new V,yc=new Ft;class Ti{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=hs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yc.fromBufferAttribute(this,e),yc.applyMatrix3(t),this.setXY(e,yc.x,yc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),o=Ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kh&&(t.usage=this.usage),t}}class Z1 extends Ti{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class K1 extends Ti{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends Ti{constructor(t,e,n){super(new Float32Array(t),e,n)}}let M_=0;const Li=new Ne,kd=new En,_r=new V,yi=new $o,Ma=new $o,Nn=new V;class Pn extends Yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W1(t)?K1:Z1)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return kd.lookAt(t),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new We(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $o);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(yi.min,Ma.min),yi.expandByPoint(Nn),Nn.addVectors(yi.max,Ma.max),yi.expandByPoint(Nn)):(yi.expandByPoint(Ma.min),yi.expandByPoint(Ma.max))}yi.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Nn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Nn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Nn.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(t,l),Nn.add(_r)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ti(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new V,c[B]=new V;const l=new V,d=new V,u=new V,h=new Ft,f=new Ft,_=new Ft,y=new V,p=new V;function m(B,k,x){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,k),u.fromBufferAttribute(n,x),h.fromBufferAttribute(o,B),f.fromBufferAttribute(o,k),_.fromBufferAttribute(o,x),d.sub(l),u.sub(l),f.sub(h),_.sub(h);const w=1/(f.x*_.y-_.x*f.y);isFinite(w)&&(y.copy(d).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(w),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(w),a[B].add(y),a[k].add(y),a[x].add(y),c[B].add(p),c[k].add(p),c[x].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let B=0,k=M.length;B<k;++B){const x=M[B],w=x.start,N=x.count;for(let L=w,O=w+N;L<O;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const v=new V,b=new V,I=new V,D=new V;function C(B){I.fromBufferAttribute(s,B),D.copy(I);const k=a[B];v.copy(k),v.sub(I.multiplyScalar(I.dot(k))).normalize(),b.crossVectors(D,k);const w=b.dot(c[B])<0?-1:1;r.setXYZW(B,v.x,v.y,v.z,w)}for(let B=0,k=M.length;B<k;++B){const x=M[B],w=x.start,N=x.count;for(let L=w,O=w+N;L<O;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ti(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new V,o=new V,r=new V,a=new V,c=new V,l=new V,d=new V,u=new V;if(t)for(let h=0,f=t.count;h<f;h+=3){const _=t.getX(h+0),y=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,p),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d);let f=0,_=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*d;for(let m=0;m<d;m++)h[_++]=l[f++]}return new Ti(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fm=new Ne,Po=new p_,Mc=new ja,pm=new V,Sc=new V,bc=new V,Ec=new V,Hd=new V,Tc=new V,mm=new V,Ac=new V;class g extends En{constructor(t=new Pn,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Tc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(Hd.fromBufferAttribute(u,t),r?Tc.addScaledVector(Hd,d):Tc.addScaledVector(Hd.sub(e),d))}e.add(Tc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(o),Po.copy(t.ray).recast(t.near),!(Mc.containsPoint(Po.origin)===!1&&(Po.intersectSphere(Mc,pm)===null||Po.origin.distanceToSquared(pm)>(t.far-t.near)**2))&&(fm.copy(o).invert(),Po.copy(t.ray).applyMatrix4(fm),!(n.boundingBox!==null&&Po.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Po)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,y=h.length;_<y;_++){const p=h[_],m=r[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=M,I=v;b<I;b+=3){const D=a.getX(b),C=a.getX(b+1),B=a.getX(b+2);s=Rc(this,m,t,n,l,d,u,D,C,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=Rc(this,r,t,n,l,d,u,M,v,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,y=h.length;_<y;_++){const p=h[_],m=r[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=M,I=v;b<I;b+=3){const D=b,C=b+1,B=b+2;s=Rc(this,m,t,n,l,d,u,D,C,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){const M=p,v=p+1,b=p+2;s=Rc(this,r,t,n,l,d,u,M,v,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function S_(i,t,e,n,s,o,r,a){let c;if(t.side===li?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===go,a),c===null)return null;Ac.copy(a),Ac.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ac);return l<e.near||l>e.far?null:{distance:l,point:Ac.clone(),object:i}}function Rc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Sc),i.getVertexPosition(c,bc),i.getVertexPosition(l,Ec);const d=S_(i,t,e,n,Sc,bc,Ec,mm);if(d){const u=new V;Fi.getBarycoord(mm,Sc,bc,Ec,u),s&&(d.uv=Fi.getInterpolatedAttribute(s,a,c,l,u,new Ft)),o&&(d.uv1=Fi.getInterpolatedAttribute(o,a,c,l,u,new Ft)),r&&(d.normal=Fi.getInterpolatedAttribute(r,a,c,l,u,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new V,materialIndex:0};Fi.getNormal(Sc,bc,Ec,h.normal),d.face=h,d.barycoord=u}return d}class U extends Pn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let h=0,f=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function _(y,p,m,M,v,b,I,D,C,B,k){const x=b/C,w=I/B,N=b/2,L=I/2,O=D/2,W=C+1,G=B+1;let ot=0,Y=0;const lt=new V;for(let _t=0;_t<G;_t++){const rt=_t*w-L;for(let Et=0;Et<W;Et++){const Bt=Et*x-N;lt[y]=Bt*M,lt[p]=rt*v,lt[m]=O,l.push(lt.x,lt.y,lt.z),lt[y]=0,lt[p]=0,lt[m]=D>0?1:-1,d.push(lt.x,lt.y,lt.z),u.push(Et/C),u.push(1-_t/B),ot+=1}}for(let _t=0;_t<B;_t++)for(let rt=0;rt<C;rt++){const Et=h+rt+W*_t,Bt=h+rt+W*(_t+1),ct=h+(rt+1)+W*(_t+1),xt=h+(rt+1)+W*_t;c.push(Et,Bt,xt),c.push(Bt,ct,xt),Y+=6}a.addGroup(f,Y,k),f+=Y,h+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ri(i){const t={};for(let e=0;e<i.length;e++){const n=Gr(i[e]);for(const s in n)t[s]=n[s]}return t}function b_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function J1(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}const j1={clone:Gr,merge:ri};var E_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends qr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E_,this.fragmentShader=T_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=b_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Q1 extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ls}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zs=new V,gm=new Ft,_m=new Ft;class ai extends Q1{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z)}getViewSize(t,e){return this.getViewBounds(t,gm,_m),e.subVectors(_m,gm)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xr=-90,vr=1;class A_ extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ai(xr,vr,t,e);s.layers=this.layers,this.add(s);const o=new ai(xr,vr,t,e);o.layers=this.layers,this.add(o);const r=new ai(xr,vr,t,e);r.layers=this.layers,this.add(r);const a=new ai(xr,vr,t,e);a.layers=this.layers,this.add(a);const c=new ai(xr,vr,t,e);c.layers=this.layers,this.add(c);const l=new ai(xr,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Ls)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class t2 extends Xn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Br,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class R_ extends _o{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new t2(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new U(5,5,5),o=new fs({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:uo});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===Vo&&(e.minFilter=Yi),new A_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Vd=new V,C_=new V,P_=new ye;class co{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vd.subVectors(n,e).cross(C_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||P_.getNormalMatrix(t),s=this.coplanarPoint(Vd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Io=new ja,Cc=new V;class vu{constructor(t=new co,e=new co,n=new co,s=new co,o=new co,r=new co){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ls){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],h=s[7],f=s[8],_=s[9],y=s[10],p=s[11],m=s[12],M=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-o,h-l,p-f,b-m).normalize(),n[1].setComponents(c+o,h+l,p+f,b+m).normalize(),n[2].setComponents(c+r,h+d,p+_,b+M).normalize(),n[3].setComponents(c-r,h-d,p-_,b-M).normalize(),n[4].setComponents(c-a,h-u,p-y,b-v).normalize(),e===Ls)n[5].setComponents(c+a,h+u,p+y,b+v).normalize();else if(e===hl)n[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Io)}intersectsSprite(t){return Io.center.set(0,0,0),Io.radius=.7071067811865476,Io.applyMatrix4(t.matrixWorld),this.intersectsSphere(Io)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Cc.x=s.normal.x>0?t.max.x:t.min.x,Cc.y=s.normal.y>0?t.max.y:t.min.y,Cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function e2(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function I_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<u.length;f++){const _=u[h],y=u[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++h,u[h]=y)}u.length=h+1;for(let f=0,_=u.length;f<_;f++){const y=u[f];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class be extends Pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,h=e/c,f=[],_=[],y=[],p=[];for(let m=0;m<d;m++){const M=m*h-r;for(let v=0;v<l;v++){const b=v*u-o;_.push(b,-M,0),y.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,b=M+l*(m+1),I=M+1+l*(m+1),D=M+1+l*m;f.push(v,b,D),f.push(b,I,D)}this.setIndex(f),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.width,t.height,t.widthSegments,t.heightSegments)}}var L_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D_=`#ifdef USE_ALPHAHASH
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
#endif`,U_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B_=`#ifdef USE_AOMAP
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
#endif`,z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k_=`#ifdef USE_BATCHING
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
#endif`,H_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X_=`#ifdef USE_IRIDESCENCE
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
#endif`,q_=`#ifdef USE_BUMPMAP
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`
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
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Px=`struct PhysicalMaterial {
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
}`,Ix=`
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tv=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gv=`float getShadowMask() {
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Bv=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#define LAMBERT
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
}`,$v=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,jv=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,tw=`#define PHONG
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
}`,ew=`#define STANDARD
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
}`,nw=`#define STANDARD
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
}`,iw=`#define TOON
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
}`,sw=`#define TOON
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
}`,ow=`uniform float size;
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
}`,rw=`uniform vec3 diffuse;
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
}`,aw=`#include <common>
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
}`,cw=`uniform vec3 color;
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
}`,lw=`uniform float rotation;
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
}`,dw=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:L_,alphahash_pars_fragment:D_,alphamap_fragment:U_,alphamap_pars_fragment:N_,alphatest_fragment:F_,alphatest_pars_fragment:O_,aomap_fragment:B_,aomap_pars_fragment:z_,batching_pars_vertex:k_,batching_vertex:H_,begin_vertex:V_,beginnormal_vertex:G_,bsdfs:W_,iridescence_fragment:X_,bumpmap_pars_fragment:q_,clipping_planes_fragment:Y_,clipping_planes_pars_fragment:$_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:K_,color_fragment:J_,color_pars_fragment:j_,color_pars_vertex:Q_,color_vertex:tx,common:ex,cube_uv_reflection_fragment:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:sx,displacementmap_vertex:ox,emissivemap_fragment:rx,emissivemap_pars_fragment:ax,colorspace_fragment:cx,colorspace_pars_fragment:lx,envmap_fragment:dx,envmap_common_pars_fragment:hx,envmap_pars_fragment:ux,envmap_pars_vertex:fx,envmap_physical_pars_fragment:bx,envmap_vertex:px,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:_x,fog_pars_fragment:xx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:wx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:Mx,lights_pars_begin:Sx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Tx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Ix,lights_fragment_maps:Lx,lights_fragment_end:Dx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:Ox,map_fragment:Bx,map_pars_fragment:zx,map_particle_fragment:kx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:$x,normal_fragment_begin:Zx,normal_fragment_maps:Kx,normal_pars_fragment:Jx,normal_pars_vertex:jx,normal_vertex:Qx,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:nv,clearcoat_pars_fragment:iv,iridescence_pars_fragment:sv,opaque_fragment:ov,packing:rv,premultiplied_alpha_fragment:av,project_vertex:cv,dithering_fragment:lv,dithering_pars_fragment:dv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:_v,skinning_pars_vertex:xv,skinning_vertex:vv,skinnormal_vertex:wv,specularmap_fragment:yv,specularmap_pars_fragment:Mv,tonemapping_fragment:Sv,tonemapping_pars_fragment:bv,transmission_fragment:Ev,transmission_pars_fragment:Tv,uv_pars_fragment:Av,uv_pars_vertex:Rv,uv_vertex:Cv,worldpos_vertex:Pv,background_vert:Iv,background_frag:Lv,backgroundCube_vert:Dv,backgroundCube_frag:Uv,cube_vert:Nv,cube_frag:Fv,depth_vert:Ov,depth_frag:Bv,distanceRGBA_vert:zv,distanceRGBA_frag:kv,equirect_vert:Hv,equirect_frag:Vv,linedashed_vert:Gv,linedashed_frag:Wv,meshbasic_vert:Xv,meshbasic_frag:qv,meshlambert_vert:Yv,meshlambert_frag:$v,meshmatcap_vert:Zv,meshmatcap_frag:Kv,meshnormal_vert:Jv,meshnormal_frag:jv,meshphong_vert:Qv,meshphong_frag:tw,meshphysical_vert:ew,meshphysical_frag:nw,meshtoon_vert:iw,meshtoon_frag:sw,points_vert:ow,points_frag:rw,shadow_vert:aw,shadow_frag:cw,sprite_vert:lw,sprite_frag:dw},Vt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},cs={basic:{uniforms:ri([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:ri([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:ri([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:ri([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:ri([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new oe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:ri([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:ri([Vt.points,Vt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:ri([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:ri([Vt.common,Vt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:ri([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:ri([Vt.sprite,Vt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:ri([Vt.common,Vt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:ri([Vt.lights,Vt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};cs.physical={uniforms:ri([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Pc={r:0,b:0,g:0},Lo=new us,hw=new Ne;function uw(i,t,e,n,s,o,r){const a=new oe(0);let c=o===!0?0:1,l,d,u=null,h=0,f=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function y(M){let v=!1;const b=_(M);b===null?m(a,c):b&&b.isColor&&(m(b,1),v=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,v){const b=_(v);b&&(b.isCubeTexture||b.mapping===wl)?(d===void 0&&(d=new g(new U(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:Gr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Lo.copy(v.backgroundRotation),Lo.x*=-1,Lo.y*=-1,Lo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Lo.y*=-1,Lo.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(hw.makeRotationFromEuler(Lo)),d.material.toneMapped=qe.getTransfer(b.colorSpace)!==an,(u!==b||h!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new g(new be(2,2),new fs({name:"BackgroundMaterial",uniforms:Gr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:go,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==an,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(Pc,J1(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:y,addToRenderList:p}}function fw(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,r=!1;function a(x,w,N,L,O){let W=!1;const G=u(L,N,w);o!==G&&(o=G,l(o.object)),W=f(x,L,N,O),W&&_(x,L,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,b(x,w,N,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function u(x,w,N){const L=N.wireframe===!0;let O=n[x.id];O===void 0&&(O={},n[x.id]=O);let W=O[w.id];W===void 0&&(W={},O[w.id]=W);let G=W[L];return G===void 0&&(G=h(c()),W[L]=G),G}function h(x){const w=[],N=[],L=[];for(let O=0;O<e;O++)w[O]=0,N[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,w,N,L){const O=o.attributes,W=w.attributes;let G=0;const ot=N.getAttributes();for(const Y in ot)if(ot[Y].location>=0){const _t=O[Y];let rt=W[Y];if(rt===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),_t===void 0||_t.attribute!==rt||rt&&_t.data!==rt.data)return!0;G++}return o.attributesNum!==G||o.index!==L}function _(x,w,N,L){const O={},W=w.attributes;let G=0;const ot=N.getAttributes();for(const Y in ot)if(ot[Y].location>=0){let _t=W[Y];_t===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor));const rt={};rt.attribute=_t,_t&&_t.data&&(rt.data=_t.data),O[Y]=rt,G++}o.attributes=O,o.attributesNum=G,o.index=L}function y(){const x=o.newAttributes;for(let w=0,N=x.length;w<N;w++)x[w]=0}function p(x){m(x,0)}function m(x,w){const N=o.newAttributes,L=o.enabledAttributes,O=o.attributeDivisors;N[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),O[x]!==w&&(i.vertexAttribDivisor(x,w),O[x]=w)}function M(){const x=o.newAttributes,w=o.enabledAttributes;for(let N=0,L=w.length;N<L;N++)w[N]!==x[N]&&(i.disableVertexAttribArray(N),w[N]=0)}function v(x,w,N,L,O,W,G){G===!0?i.vertexAttribIPointer(x,w,N,O,W):i.vertexAttribPointer(x,w,N,L,O,W)}function b(x,w,N,L){y();const O=L.attributes,W=N.getAttributes(),G=w.defaultAttributeValues;for(const ot in W){const Y=W[ot];if(Y.location>=0){let lt=O[ot];if(lt===void 0&&(ot==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),ot==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),lt!==void 0){const _t=lt.normalized,rt=lt.itemSize,Et=t.get(lt);if(Et===void 0)continue;const Bt=Et.buffer,ct=Et.type,xt=Et.bytesPerElement,Dt=ct===i.INT||ct===i.UNSIGNED_INT||lt.gpuType===lu;if(lt.isInterleavedBufferAttribute){const Nt=lt.data,Qt=Nt.stride,jt=lt.offset;if(Nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Y.locationSize;Ct++)m(Y.location+Ct,Nt.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Ct=0;Ct<Y.locationSize;Ct++)p(Y.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Ct=0;Ct<Y.locationSize;Ct++)v(Y.location+Ct,rt/Y.locationSize,ct,_t,Qt*xt,(jt+rt/Y.locationSize*Ct)*xt,Dt)}else{if(lt.isInstancedBufferAttribute){for(let Nt=0;Nt<Y.locationSize;Nt++)m(Y.location+Nt,lt.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)p(Y.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Nt=0;Nt<Y.locationSize;Nt++)v(Y.location+Nt,rt/Y.locationSize,ct,_t,rt*xt,rt/Y.locationSize*Nt*xt,Dt)}}else if(G!==void 0){const _t=G[ot];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(Y.location,_t);break;case 3:i.vertexAttrib3fv(Y.location,_t);break;case 4:i.vertexAttrib4fv(Y.location,_t);break;default:i.vertexAttrib1fv(Y.location,_t)}}}}M()}function I(){B();for(const x in n){const w=n[x];for(const N in w){const L=w[N];for(const O in L)d(L[O].object),delete L[O];delete w[N]}delete n[x]}}function D(x){if(n[x.id]===void 0)return;const w=n[x.id];for(const N in w){const L=w[N];for(const O in L)d(L[O].object),delete L[O];delete w[N]}delete n[x.id]}function C(x){for(const w in n){const N=n[w];if(N[x.id]===void 0)continue;const L=N[x.id];for(const O in L)d(L[O].object),delete L[O];delete N[x.id]}}function B(){k(),r=!0,o!==s&&(o=s,l(o.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:k,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function pw(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let _=0;_<u;_++)f+=d[_];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)r(l[_],d[_],h[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let _=0;for(let y=0;y<u;y++)_+=d[y];for(let y=0;y<h.length;y++)e.update(_,n,h[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mw(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Zi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const B=C===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Os&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hs&&!B)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:I,maxSamples:D}}function gw(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new co,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const _=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||o&&!p)o?d(null):l();else{const M=o?0:n,v=M*4;let b=m.clippingState||null;c.value=b,b=d(_,h,v,f);for(let I=0;I!==v;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,_){const y=u!==null?u.length:0;let p=null;if(y!==0){if(p=c.value,_!==!0||p===null){const m=f+y*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==y;++v,b+=4)r.copy(u[v]).applyMatrix4(M,a),r.normal.toArray(p,b),p[b+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function _w(i){let t=new WeakMap;function e(r,a){return a===wh?r.mapping=Br:a===yh&&(r.mapping=zr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===wh||a===yh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new R_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class n2 extends Q1{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Cr=4,xm=[.125,.215,.35,.446,.526,.582],Ho=20,Gd=new n2,vm=new oe;let Wd=null,Xd=0,qd=0,Yd=!1;const Bo=(1+Math.sqrt(5))/2,wr=1/Bo,wm=[new V(-Bo,wr,0),new V(Bo,wr,0),new V(-wr,0,Bo),new V(wr,0,Bo),new V(0,Bo,-wr),new V(0,Bo,wr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class ym{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),qd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wd,Xd,qd),this._renderer.xr.enabled=Yd,t.scissorTest=!1,Ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),qd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:Xr,format:Zi,colorSpace:vo,depthBuffer:!1},s=Mm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mm(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xw(o)),this._blurMaterial=vw(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,Gd)}_sceneToCubeUV(t,e,n,s){const a=new ai(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(vm),d.toneMapping=fo,d.autoClear=!1;const f=new ee({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),_=new g(new U,f);let y=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,y=!0):(f.color.copy(vm),y=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const v=this._cubeSize;Ic(s,M*v,m>2?v:0,v,v),d.setRenderTarget(s),y&&d.render(_,a),d.render(t,a)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Br||t.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sm());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ic(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Gd)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=wm[(s-o-1)%wm.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new g(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ho-1),y=o/_,p=isFinite(o)?1+Math.floor(d*y):Ho;p>Ho&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ho}`);const m=[];let M=0;for(let C=0;C<Ho;++C){const B=C/y,k=Math.exp(-B*B/2);m.push(k),C===0?M+=k:C<p&&(M+=2*k)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=_,h.mipInt.value=v-n;const b=this._sizeLods[s],I=3*b*(s>v-Cr?s-v+Cr:0),D=4*(this._cubeSize-b);Ic(e,I,D,3*b,2*b),c.setRenderTarget(e),c.render(u,Gd)}}function xw(i){const t=[],e=[],n=[];let s=i;const o=i-Cr+1+xm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Cr?c=xm[r-i+Cr-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,_=6,y=3,p=2,m=1,M=new Float32Array(y*_*f),v=new Float32Array(p*_*f),b=new Float32Array(m*_*f);for(let D=0;D<f;D++){const C=D%3*2/3-1,B=D>2?0:-1,k=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];M.set(k,y*_*D),v.set(h,p*_*D);const x=[D,D,D,D,D,D];b.set(x,m*_*D)}const I=new Pn;I.setAttribute("position",new Ti(M,y)),I.setAttribute("uv",new Ti(v,p)),I.setAttribute("faceIndex",new Ti(b,m)),t.push(I),s>Cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mm(i,t,e){const n=new _o(i,t,e);return n.texture.mapping=wl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ic(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vw(i,t,e){const n=new Float32Array(Ho),s=new V(0,1,0);return new fs({name:"SphericalGaussianBlur",defines:{n:Ho,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:uo,depthTest:!1,depthWrite:!1})}function Sm(){return new fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:uo,depthTest:!1,depthWrite:!1})}function bm(){return new fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:uo,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function ww(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===wh||c===yh,d=c===Br||c===zr;if(l||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ym(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new ym(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function yw(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Qc("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mw(i,t,e,n){const s={},o=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const _ in h.attributes)t.remove(h.attributes[_]);for(const _ in h.morphAttributes){const y=h.morphAttributes[_];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}h.removeEventListener("dispose",r),delete s[h.id];const f=o.get(h);f&&(t.remove(f),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const _ in h)t.update(h[_],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const _ in f){const y=f[_];for(let p=0,m=y.length;p<m;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,_=u.attributes.position;let y=0;if(f!==null){const M=f.array;y=f.version;for(let v=0,b=M.length;v<b;v+=3){const I=M[v+0],D=M[v+1],C=M[v+2];h.push(I,D,D,C,C,I)}}else if(_!==void 0){const M=_.array;y=_.version;for(let v=0,b=M.length/3-1;v<b;v+=3){const I=v+0,D=v+1,C=v+2;h.push(I,D,D,C,C,I)}}else return;const p=new(W1(h)?K1:Z1)(h,1);p.version=y;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function d(u){const h=o.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Sw(i,t,e){let n;function s(h){n=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,f){i.drawElements(n,f,o,h*r),e.update(f,n,1)}function l(h,f,_){_!==0&&(i.drawElementsInstanced(n,f,o,h*r,_),e.update(f,n,_))}function d(h,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,h,0,_);let p=0;for(let m=0;m<_;m++)p+=f[m];e.update(p,n,1)}function u(h,f,_,y){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/r,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,h,0,y,0,_);let m=0;for(let M=0;M<_;M++)m+=f[M];for(let M=0;M<y.length;M++)e.update(m,n,y[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function bw(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ew(i,t,e){const n=new WeakMap,s=new $e;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let k=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),_===!0&&(v=2),y===!0&&(v=3);let b=a.attributes.position.count*v,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const D=new Float32Array(b*I*4*u),C=new q1(D,b,I,u);C.type=hs,C.needsUpdate=!0;const B=v*4;for(let x=0;x<u;x++){const w=p[x],N=m[x],L=M[x],O=b*I*4*x;for(let W=0;W<w.count;W++){const G=W*B;f===!0&&(s.fromBufferAttribute(w,W),D[O+G+0]=s.x,D[O+G+1]=s.y,D[O+G+2]=s.z,D[O+G+3]=0),_===!0&&(s.fromBufferAttribute(N,W),D[O+G+4]=s.x,D[O+G+5]=s.y,D[O+G+6]=s.z,D[O+G+7]=0),y===!0&&(s.fromBufferAttribute(L,W),D[O+G+8]=s.x,D[O+G+9]=s.y,D[O+G+10]=s.z,D[O+G+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new Ft(b,I)},n.set(a,h),a.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];const _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function Tw(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class i2 extends Xn{constructor(t,e,n,s,o,r,a,c,l,d=Lr){if(d!==Lr&&d!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Lr&&(n=Wo),n===void 0&&d===Hr&&(n=kr),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gi,this.minFilter=c!==void 0?c:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const s2=new Xn,Em=new i2(1,1),o2=new q1,r2=new u_,a2=new t2,Tm=[],Am=[],Rm=new Float32Array(16),Cm=new Float32Array(9),Pm=new Float32Array(4);function Yr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Tm[s];if(o===void 0&&(o=new Float32Array(s),Tm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=Am[t];e===void 0&&(e=new Int32Array(t),Am[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Aw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function Cw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function Pw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function Iw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Pm.set(n),i.uniformMatrix2fv(this.addr,!1,Pm),Ln(e,n)}}function Lw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Cm.set(n),i.uniformMatrix3fv(this.addr,!1,Cm),Ln(e,n)}}function Dw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Rm.set(n),i.uniformMatrix4fv(this.addr,!1,Rm),Ln(e,n)}}function Uw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function Fw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function Ow(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function Bw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function kw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function Hw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function Vw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Em.compareFunction=G1,o=Em):o=s2,e.setTexture2D(t||o,s)}function Gw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||r2,s)}function Ww(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||a2,s)}function Xw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||o2,s)}function qw(i){switch(i){case 5126:return Aw;case 35664:return Rw;case 35665:return Cw;case 35666:return Pw;case 35674:return Iw;case 35675:return Lw;case 35676:return Dw;case 5124:case 35670:return Uw;case 35667:case 35671:return Nw;case 35668:case 35672:return Fw;case 35669:case 35673:return Ow;case 5125:return Bw;case 36294:return zw;case 36295:return kw;case 36296:return Hw;case 35678:case 36198:case 36298:case 36306:case 35682:return Vw;case 35679:case 36299:case 36307:return Gw;case 35680:case 36300:case 36308:case 36293:return Ww;case 36289:case 36303:case 36311:case 36292:return Xw}}function Yw(i,t){i.uniform1fv(this.addr,t)}function $w(i,t){const e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function Zw(i,t){const e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function Kw(i,t){const e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function Jw(i,t){const e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jw(i,t){const e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qw(i,t){const e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ty(i,t){i.uniform1iv(this.addr,t)}function ey(i,t){i.uniform2iv(this.addr,t)}function ny(i,t){i.uniform3iv(this.addr,t)}function iy(i,t){i.uniform4iv(this.addr,t)}function sy(i,t){i.uniform1uiv(this.addr,t)}function oy(i,t){i.uniform2uiv(this.addr,t)}function ry(i,t){i.uniform3uiv(this.addr,t)}function ay(i,t){i.uniform4uiv(this.addr,t)}function cy(i,t,e){const n=this.cache,s=t.length,o=Ml(e,s);In(n,o)||(i.uniform1iv(this.addr,o),Ln(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||s2,o[r])}function ly(i,t,e){const n=this.cache,s=t.length,o=Ml(e,s);In(n,o)||(i.uniform1iv(this.addr,o),Ln(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||r2,o[r])}function dy(i,t,e){const n=this.cache,s=t.length,o=Ml(e,s);In(n,o)||(i.uniform1iv(this.addr,o),Ln(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||a2,o[r])}function hy(i,t,e){const n=this.cache,s=t.length,o=Ml(e,s);In(n,o)||(i.uniform1iv(this.addr,o),Ln(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||o2,o[r])}function uy(i){switch(i){case 5126:return Yw;case 35664:return $w;case 35665:return Zw;case 35666:return Kw;case 35674:return Jw;case 35675:return jw;case 35676:return Qw;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return oy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return hy}}class fy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qw(e.type)}}class py{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}}class my{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const $d=/(\w+)(\])?(\[|\.)?/g;function Im(i,t){i.seq.push(t),i.map[t.id]=t}function gy(i,t,e){const n=i.name,s=n.length;for($d.lastIndex=0;;){const o=$d.exec(n),r=$d.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Im(e,l===void 0?new fy(a,i,t):new py(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new my(a),Im(e,u)),e=u}}}class tl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);gy(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Lm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _y=37297;let xy=0;function vy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function wy(i){const t=qe.getPrimaries(qe.workingColorSpace),e=qe.getPrimaries(i);let n;switch(t===e?n="":t===dl&&e===ll?n="LinearDisplayP3ToLinearSRGB":t===ll&&e===dl&&(n="LinearSRGBToLinearDisplayP3"),i){case vo:case yl:return[n,"LinearTransferOETF"];case ve:case _u:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Dm(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+vy(i.getShaderSource(t),r)}else return s}function yy(i,t){const e=wy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function My(i,t){let e;switch(t){case wg:e="Linear";break;case yg:e="Reinhard";break;case Mg:e="Cineon";break;case I1:e="ACESFilmic";break;case bg:e="AgX";break;case Eg:e="Neutral";break;case Sg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lc=new V;function Sy(){qe.getLuminanceCoefficients(Lc);const i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Ey(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ty(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function La(i){return i!==""}function Um(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(Ay,Cy)}const Ry=new Map;function Cy(i,t){let e=we[t];if(e===void 0){const n=Ry.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jh(e)}const Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(i){return i.replace(Py,Iy)}function Iy(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Om(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ly(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===R1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===C1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Is&&(t="SHADOWMAP_TYPE_VSM"),t}function Dy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Br:case zr:t="ENVMAP_TYPE_CUBE";break;case wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case P1:t="ENVMAP_BLENDING_MULTIPLY";break;case xg:t="ENVMAP_BLENDING_MIX";break;case vg:t="ENVMAP_BLENDING_ADD";break}return t}function Fy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Oy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Ly(e),l=Dy(e),d=Uy(e),u=Ny(e),h=Fy(e),f=by(e),_=Ey(o),y=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),m.length>0&&(m+=`
`)):(p=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),m=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fo?"#define TONE_MAPPING":"",e.toneMapping!==fo?we.tonemapping_pars_fragment:"",e.toneMapping!==fo?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),r=Jh(r),r=Um(r,e),r=Nm(r,e),a=Jh(a),a=Um(a,e),a=Nm(a,e),r=Fm(r),a=Fm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+r,b=M+m+a,I=Lm(s,s.VERTEX_SHADER,v),D=Lm(s,s.FRAGMENT_SHADER,b);s.attachShader(y,I),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(w){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(I).trim(),O=s.getShaderInfoLog(D).trim();let W=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,D);else{const ot=Dm(s,I,"vertex"),Y=Dm(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+ot+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||O==="")&&(G=!1);G&&(w.diagnostics={runnable:W,programLog:N,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(I),s.deleteShader(D),B=new tl(s,y),k=Ty(s,y)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let k;this.getAttributes=function(){return k===void 0&&C(this),k};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,_y)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=D,this}let By=0;class zy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ky(t),e.set(t,n)),n}}class ky{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}}function Hy(i,t,e,n,s,o,r){const a=new Y1,c=new zy,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let _=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,N,L,O){const W=L.fog,G=O.geometry,ot=x.isMeshStandardMaterial?L.environment:null,Y=(x.isMeshStandardMaterial?e:t).get(x.envMap||ot),lt=Y&&Y.mapping===wl?Y.image.height:null,_t=y[x.type];x.precision!==null&&(_=s.getMaxPrecision(x.precision),_!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",_,"instead."));const rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=rt!==void 0?rt.length:0;let Bt=0;G.morphAttributes.position!==void 0&&(Bt=1),G.morphAttributes.normal!==void 0&&(Bt=2),G.morphAttributes.color!==void 0&&(Bt=3);let ct,xt,Dt,Nt;if(_t){const de=cs[_t];ct=de.vertexShader,xt=de.fragmentShader}else ct=x.vertexShader,xt=x.fragmentShader,c.update(x),Dt=c.getVertexShaderID(x),Nt=c.getFragmentShaderID(x);const Qt=i.getRenderTarget(),jt=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,Ut=!!x.map,dt=!!x.matcap,E=!!Y,Q=!!x.aoMap,J=!!x.lightMap,Z=!!x.bumpMap,at=!!x.normalMap,mt=!!x.displacementMap,St=!!x.emissiveMap,P=!!x.metalnessMap,T=!!x.roughnessMap,H=x.anisotropy>0,ut=x.clearcoat>0,yt=x.dispersion>0,gt=x.iridescence>0,kt=x.sheen>0,Ot=x.transmission>0,pt=H&&!!x.anisotropyMap,fe=ut&&!!x.clearcoatMap,It=ut&&!!x.clearcoatNormalMap,vt=ut&&!!x.clearcoatRoughnessMap,ft=gt&&!!x.iridescenceMap,Pt=gt&&!!x.iridescenceThicknessMap,At=kt&&!!x.sheenColorMap,Kt=kt&&!!x.sheenRoughnessMap,Gt=!!x.specularMap,pe=!!x.specularColorMap,$=!!x.specularIntensityMap,Lt=Ot&&!!x.transmissionMap,j=Ot&&!!x.thicknessMap,ht=!!x.gradientMap,bt=!!x.alphaMap,it=x.alphaTest>0,Rt=!!x.alphaHash,qt=!!x.extensions;let le=fo;x.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(le=i.toneMapping);const te={shaderID:_t,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:xt,defines:x.defines,customVertexShaderID:Dt,customFragmentShaderID:Nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:_,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:jt,instancingColor:jt&&O.instanceColor!==null,instancingMorph:jt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Qt===null?i.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:vo,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:dt,envMap:E,envMapMode:E&&Y.mapping,envMapCubeUVHeight:lt,aoMap:Q,lightMap:J,bumpMap:Z,normalMap:at,displacementMap:f&&mt,emissiveMap:St,normalMapObjectSpace:at&&x.normalMapType===Dg,normalMapTangentSpace:at&&x.normalMapType===V1,metalnessMap:P,roughnessMap:T,anisotropy:H,anisotropyMap:pt,clearcoat:ut,clearcoatMap:fe,clearcoatNormalMap:It,clearcoatRoughnessMap:vt,dispersion:yt,iridescence:gt,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:kt,sheenColorMap:At,sheenRoughnessMap:Kt,specularMap:Gt,specularColorMap:pe,specularIntensityMap:$,transmission:Ot,transmissionMap:Lt,thicknessMap:j,gradientMap:ht,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:it,alphaHash:Rt,combine:x.combine,mapUv:Ut&&p(x.map.channel),aoMapUv:Q&&p(x.aoMap.channel),lightMapUv:J&&p(x.lightMap.channel),bumpMapUv:Z&&p(x.bumpMap.channel),normalMapUv:at&&p(x.normalMap.channel),displacementMapUv:mt&&p(x.displacementMap.channel),emissiveMapUv:St&&p(x.emissiveMap.channel),metalnessMapUv:P&&p(x.metalnessMap.channel),roughnessMapUv:T&&p(x.roughnessMap.channel),anisotropyMapUv:pt&&p(x.anisotropyMap.channel),clearcoatMapUv:fe&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:It&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&p(x.sheenRoughnessMap.channel),specularMapUv:Gt&&p(x.specularMap.channel),specularColorMapUv:pe&&p(x.specularColorMap.channel),specularIntensityMapUv:$&&p(x.specularIntensityMap.channel),transmissionMapUv:Lt&&p(x.transmissionMap.channel),thicknessMapUv:j&&p(x.thicknessMap.channel),alphaMapUv:bt&&p(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(at||H),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Ut||bt),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Bt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===an,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===li,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function M(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(v(w,x),b(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function b(x,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),x.push(a.mask)}function I(x){const w=y[x.type];let N;if(w){const L=cs[w];N=j1.clone(L.uniforms)}else N=x.uniforms;return N}function D(x,w){let N;for(let L=0,O=d.length;L<O;L++){const W=d[L];if(W.cacheKey===w){N=W,++N.usedTimes;break}}return N===void 0&&(N=new Oy(i,w,x,o),d.push(N)),N}function C(x){if(--x.usedTimes===0){const w=d.indexOf(x);d[w]=d[d.length-1],d.pop(),x.destroy()}}function B(x){c.remove(x)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:I,acquireProgram:D,releaseProgram:C,releaseShaderCache:B,programs:d,dispose:k}}function Vy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Gy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,h,f,_,y,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:_,renderOrder:u.renderOrder,z:y,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=y,m.group=p),t++,m}function a(u,h,f,_,y,p){const m=r(u,h,f,_,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,h,f,_,y,p){const m=r(u,h,f,_,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||Gy),n.length>1&&n.sort(h||Bm),s.length>1&&s.sort(h||Bm)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Wy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new zm,i.set(n,[r])):s>=o.length?(r=new zm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function qy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Yy=0;function $y(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zy(i){const t=new Xy,e=qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,o=new Ne,r=new Ne;function a(l){let d=0,u=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,_=0,y=0,p=0,m=0,M=0,v=0,b=0,I=0,D=0,C=0;l.sort($y);for(let k=0,x=l.length;k<x;k++){const w=l[k],N=w.color,L=w.intensity,O=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=N.r*L,u+=N.g*L,h+=N.b*L;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],L);C++}else if(w.isDirectionalLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ot=w.shadow,Y=e.get(w);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=G,f++}else if(w.isSpotLight){const G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(N).multiplyScalar(L),G.distance=O,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[y]=G;const ot=w.shadow;if(w.map&&(n.spotLightMap[I]=w.map,I++,ot.updateMatrices(w),w.castShadow&&D++),n.spotLightMatrix[y]=ot.matrix,w.castShadow){const Y=e.get(w);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=W,b++}y++}else if(w.isRectAreaLight){const G=t.get(w);G.color.copy(N).multiplyScalar(L),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=G,p++}else if(w.isPointLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){const ot=w.shadow,Y=e.get(w);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=w.shadow.matrix,v++}n.point[_]=G,_++}else if(w.isHemisphereLight){const G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(L),G.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const B=n.hash;(B.directionalLength!==f||B.pointLength!==_||B.spotLength!==y||B.rectAreaLength!==p||B.hemiLength!==m||B.numDirectionalShadows!==M||B.numPointShadows!==v||B.numSpotShadows!==b||B.numSpotMaps!==I||B.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+I-D,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,B.directionalLength=f,B.pointLength=_,B.spotLength=y,B.rectAreaLength=p,B.hemiLength=m,B.numDirectionalShadows=M,B.numPointShadows=v,B.numSpotShadows=b,B.numSpotMaps=I,B.numLightProbes=C,n.version=Yy++)}function c(l,d){let u=0,h=0,f=0,_=0,y=0;const p=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(v.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),r.identity(),o.copy(v.matrixWorld),o.premultiply(p),r.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),_++}else if(v.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){const b=n.hemi[y];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),y++}}}return{setup:a,setupView:c,state:n}}function km(i){const t=new Zy(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Ky(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new km(i),t.set(s,[a])):o>=r.length?(a=new km(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Jy extends qr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jy extends qr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
}`;function eM(i,t,e){let n=new vu;const s=new Ft,o=new Ft,r=new $e,a=new Jy({depthPacking:Lg}),c=new jy,l={},d=e.maxTextureSize,u={[go]:li,[li]:go,[Ce]:Ce},h=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Qy,fragmentShader:tM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const _=new Pn;_.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new g(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=R1;let m=this.type;this.render=function(D,C,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const k=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),N=i.state;N.setBlending(uo),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const L=m!==Is&&this.type===Is,O=m===Is&&this.type!==Is;for(let W=0,G=D.length;W<G;W++){const ot=D[W],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const lt=Y.getFrameExtents();if(s.multiply(lt),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/lt.x),s.x=o.x*lt.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/lt.y),s.y=o.y*lt.y,Y.mapSize.y=o.y)),Y.map===null||L===!0||O===!0){const rt=this.type!==Is?{minFilter:gi,magFilter:gi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new _o(s.x,s.y,rt),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const _t=Y.getViewportCount();for(let rt=0;rt<_t;rt++){const Et=Y.getViewport(rt);r.set(o.x*Et.x,o.y*Et.y,o.x*Et.z,o.y*Et.w),N.viewport(r),Y.updateMatrices(ot,rt),n=Y.getFrustum(),b(C,B,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Is&&M(Y,B),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,x,w)};function M(D,C){const B=t.update(y);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new _o(s.x,s.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(C,null,B,h,y,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(C,null,B,f,y,null)}function v(D,C,B,k){let x=null;const w=B.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(w!==void 0)x=w;else if(x=B.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=x.uuid,L=C.uuid;let O=l[N];O===void 0&&(O={},l[N]=O);let W=O[L];W===void 0&&(W=x.clone(),O[L]=W,C.addEventListener("dispose",I)),x=W}if(x.visible=C.visible,x.wireframe=C.wireframe,k===Is?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:u[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=B}return x}function b(D,C,B,k,x){if(D.visible===!1)return;if(D.layers.test(C.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&x===Is)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,D.matrixWorld);const L=t.update(D),O=D.material;if(Array.isArray(O)){const W=L.groups;for(let G=0,ot=W.length;G<ot;G++){const Y=W[G],lt=O[Y.materialIndex];if(lt&&lt.visible){const _t=v(D,lt,k,x);D.onBeforeShadow(i,D,C,B,L,_t,Y),i.renderBufferDirect(B,null,L,_t,D,Y),D.onAfterShadow(i,D,C,B,L,_t,Y)}}}else if(O.visible){const W=v(D,O,k,x);D.onBeforeShadow(i,D,C,B,L,W,null),i.renderBufferDirect(B,null,L,W,D,null),D.onAfterShadow(i,D,C,B,L,W,null)}}const N=D.children;for(let L=0,O=N.length;L<O;L++)b(N[L],C,B,k,x)}function I(D){D.target.removeEventListener("dispose",I);for(const B in l){const k=l[B],x=D.target.uuid;x in k&&(k[x].dispose(),delete k[x])}}}const nM={[fh]:ph,[mh]:xh,[gh]:vh,[Or]:_h,[ph]:fh,[xh]:mh,[vh]:gh,[_h]:Or};function iM(i){function t(){let $=!1;const Lt=new $e;let j=null;const ht=new $e(0,0,0,0);return{setMask:function(bt){j!==bt&&!$&&(i.colorMask(bt,bt,bt,bt),j=bt)},setLocked:function(bt){$=bt},setClear:function(bt,it,Rt,qt,le){le===!0&&(bt*=qt,it*=qt,Rt*=qt),Lt.set(bt,it,Rt,qt),ht.equals(Lt)===!1&&(i.clearColor(bt,it,Rt,qt),ht.copy(Lt))},reset:function(){$=!1,j=null,ht.set(-1,0,0,0)}}}function e(){let $=!1,Lt=!1,j=null,ht=null,bt=null;return{setReversed:function(it){Lt=it},setTest:function(it){it?Dt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(it){j!==it&&!$&&(i.depthMask(it),j=it)},setFunc:function(it){if(Lt&&(it=nM[it]),ht!==it){switch(it){case fh:i.depthFunc(i.NEVER);break;case ph:i.depthFunc(i.ALWAYS);break;case mh:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case gh:i.depthFunc(i.EQUAL);break;case _h:i.depthFunc(i.GEQUAL);break;case xh:i.depthFunc(i.GREATER);break;case vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=it}},setLocked:function(it){$=it},setClear:function(it){bt!==it&&(i.clearDepth(it),bt=it)},reset:function(){$=!1,j=null,ht=null,bt=null}}}function n(){let $=!1,Lt=null,j=null,ht=null,bt=null,it=null,Rt=null,qt=null,le=null;return{setTest:function(te){$||(te?Dt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(te){Lt!==te&&!$&&(i.stencilMask(te),Lt=te)},setFunc:function(te,de,on){(j!==te||ht!==de||bt!==on)&&(i.stencilFunc(te,de,on),j=te,ht=de,bt=on)},setOp:function(te,de,on){(it!==te||Rt!==de||qt!==on)&&(i.stencilOp(te,de,on),it=te,Rt=de,qt=on)},setLocked:function(te){$=te},setClear:function(te){le!==te&&(i.clearStencil(te),le=te)},reset:function(){$=!1,Lt=null,j=null,ht=null,bt=null,it=null,Rt=null,qt=null,le=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,h=[],f=null,_=!1,y=null,p=null,m=null,M=null,v=null,b=null,I=null,D=new oe(0,0,0),C=0,B=!1,k=null,x=null,w=null,N=null,L=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,G=0;const ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ot)[1]),W=G>=1):ot.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),W=G>=2);let Y=null,lt={};const _t=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Et=new $e().fromArray(_t),Bt=new $e().fromArray(rt);function ct($,Lt,j,ht){const bt=new Uint8Array(4),it=i.createTexture();i.bindTexture($,it),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<j;Rt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Lt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return it}const xt={};xt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Or),J(!1),Z(Zp),Dt(i.CULL_FACE),E(uo);function Dt($){l[$]!==!0&&(i.enable($),l[$]=!0)}function Nt($){l[$]!==!1&&(i.disable($),l[$]=!1)}function Qt($,Lt){return d[$]!==Lt?(i.bindFramebuffer($,Lt),d[$]=Lt,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function jt($,Lt){let j=h,ht=!1;if($){j=u.get(Lt),j===void 0&&(j=[],u.set(Lt,j));const bt=$.textures;if(j.length!==bt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Rt=bt.length;it<Rt;it++)j[it]=i.COLOR_ATTACHMENT0+it;j.length=bt.length,ht=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ht=!0);ht&&i.drawBuffers(j)}function Ct($){return f!==$?(i.useProgram($),f=$,!0):!1}const Ut={[ko]:i.FUNC_ADD,[eg]:i.FUNC_SUBTRACT,[ng]:i.FUNC_REVERSE_SUBTRACT};Ut[ig]=i.MIN,Ut[sg]=i.MAX;const dt={[og]:i.ZERO,[rg]:i.ONE,[ag]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[fg]:i.SRC_ALPHA_SATURATE,[hg]:i.DST_COLOR,[lg]:i.DST_ALPHA,[cg]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[ug]:i.ONE_MINUS_DST_COLOR,[dg]:i.ONE_MINUS_DST_ALPHA,[pg]:i.CONSTANT_COLOR,[mg]:i.ONE_MINUS_CONSTANT_COLOR,[gg]:i.CONSTANT_ALPHA,[_g]:i.ONE_MINUS_CONSTANT_ALPHA};function E($,Lt,j,ht,bt,it,Rt,qt,le,te){if($===uo){_===!0&&(Nt(i.BLEND),_=!1);return}if(_===!1&&(Dt(i.BLEND),_=!0),$!==tg){if($!==y||te!==B){if((p!==ko||v!==ko)&&(i.blendEquation(i.FUNC_ADD),p=ko,v=ko),te)switch($){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case Kp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Kp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}m=null,M=null,b=null,I=null,D.set(0,0,0),C=0,y=$,B=te}return}bt=bt||Lt,it=it||j,Rt=Rt||ht,(Lt!==p||bt!==v)&&(i.blendEquationSeparate(Ut[Lt],Ut[bt]),p=Lt,v=bt),(j!==m||ht!==M||it!==b||Rt!==I)&&(i.blendFuncSeparate(dt[j],dt[ht],dt[it],dt[Rt]),m=j,M=ht,b=it,I=Rt),(qt.equals(D)===!1||le!==C)&&(i.blendColor(qt.r,qt.g,qt.b,le),D.copy(qt),C=le),y=$,B=!1}function Q($,Lt){$.side===Ce?Nt(i.CULL_FACE):Dt(i.CULL_FACE);let j=$.side===li;Lt&&(j=!j),J(j),$.blending===Ir&&$.transparent===!1?E(uo):E($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);const ht=$.stencilWrite;r.setTest(ht),ht&&(r.setMask($.stencilWriteMask),r.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),r.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),mt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J($){k!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),k=$)}function Z($){$!==j2?(Dt(i.CULL_FACE),$!==x&&($===Zp?i.cullFace(i.BACK):$===Q2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),x=$}function at($){$!==w&&(W&&i.lineWidth($),w=$)}function mt($,Lt,j){$?(Dt(i.POLYGON_OFFSET_FILL),(N!==Lt||L!==j)&&(i.polygonOffset(Lt,j),N=Lt,L=j)):Nt(i.POLYGON_OFFSET_FILL)}function St($){$?Dt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function P($){$===void 0&&($=i.TEXTURE0+O-1),Y!==$&&(i.activeTexture($),Y=$)}function T($,Lt,j){j===void 0&&(Y===null?j=i.TEXTURE0+O-1:j=Y);let ht=lt[j];ht===void 0&&(ht={type:void 0,texture:void 0},lt[j]=ht),(ht.type!==$||ht.texture!==Lt)&&(Y!==j&&(i.activeTexture(j),Y=j),i.bindTexture($,Lt||xt[$]),ht.type=$,ht.texture=Lt)}function H(){const $=lt[Y];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){Et.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Et.copy($))}function At($){Bt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),Bt.copy($))}function Kt($,Lt){let j=c.get(Lt);j===void 0&&(j=new WeakMap,c.set(Lt,j));let ht=j.get($);ht===void 0&&(ht=i.getUniformBlockIndex(Lt,$.name),j.set($,ht))}function Gt($,Lt){const ht=c.get(Lt).get($);a.get(Lt)!==ht&&(i.uniformBlockBinding(Lt,ht,$.__bindingPointIndex),a.set(Lt,ht))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Y=null,lt={},d={},u=new WeakMap,h=[],f=null,_=!1,y=null,p=null,m=null,M=null,v=null,b=null,I=null,D=new oe(0,0,0),C=0,B=!1,k=null,x=null,w=null,N=null,L=null,Et.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Dt,disable:Nt,bindFramebuffer:Qt,drawBuffers:jt,useProgram:Ct,setBlending:E,setMaterial:Q,setFlipSided:J,setCullFace:Z,setLineWidth:at,setPolygonOffset:mt,setScissorTest:St,activeTexture:P,bindTexture:T,unbindTexture:H,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:vt,texImage3D:ft,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:fe,texStorage3D:It,texSubImage2D:gt,texSubImage3D:kt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:pt,scissor:Pt,viewport:At,reset:pe}}function Hm(i,t,e,n){const s=sM(n);switch(e){case F1:return i*t;case B1:return i*t;case z1:return i*t*2;case uu:return i*t/s.components*s.byteLength;case fu:return i*t/s.components*s.byteLength;case k1:return i*t*2/s.components*s.byteLength;case pu:return i*t*2/s.components*s.byteLength;case O1:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case mu:return i*t*4/s.components*s.byteLength;case $c:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:case Th:return Math.max(i,16)*Math.max(t,8)/4;case Sh:case Eh:return Math.max(i,8)*Math.max(t,8)/2;case Ah:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jc:case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case H1:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sM(i){switch(i){case Os:case D1:return{byteLength:1,components:1};case Va:case U1:case Xr:return{byteLength:2,components:1};case du:case hu:return{byteLength:2,components:4};case Wo:case lu:case hs:return{byteLength:4,components:1};case N1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function oM(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return f?new OffscreenCanvas(P,T):Ga("canvas")}function y(P,T,H){let ut=1;const yt=St(P);if((yt.width>H||yt.height>H)&&(ut=H/Math.max(yt.width,yt.height)),ut<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const gt=Math.floor(ut*yt.width),kt=Math.floor(ut*yt.height);u===void 0&&(u=_(gt,kt));const Ot=T?_(gt,kt):u;return Ot.width=gt,Ot.height=kt,Ot.getContext("2d").drawImage(P,0,0,gt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+gt+"x"+kt+")."),Ot}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),P;return P}function p(P){return P.generateMipmaps&&P.minFilter!==gi&&P.minFilter!==Yi}function m(P){i.generateMipmap(P)}function M(P,T,H,ut,yt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let gt=T;if(T===i.RED&&(H===i.FLOAT&&(gt=i.R32F),H===i.HALF_FLOAT&&(gt=i.R16F),H===i.UNSIGNED_BYTE&&(gt=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(gt=i.R8UI),H===i.UNSIGNED_SHORT&&(gt=i.R16UI),H===i.UNSIGNED_INT&&(gt=i.R32UI),H===i.BYTE&&(gt=i.R8I),H===i.SHORT&&(gt=i.R16I),H===i.INT&&(gt=i.R32I)),T===i.RG&&(H===i.FLOAT&&(gt=i.RG32F),H===i.HALF_FLOAT&&(gt=i.RG16F),H===i.UNSIGNED_BYTE&&(gt=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(gt=i.RG8UI),H===i.UNSIGNED_SHORT&&(gt=i.RG16UI),H===i.UNSIGNED_INT&&(gt=i.RG32UI),H===i.BYTE&&(gt=i.RG8I),H===i.SHORT&&(gt=i.RG16I),H===i.INT&&(gt=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),H===i.UNSIGNED_INT&&(gt=i.RGB32UI),H===i.BYTE&&(gt=i.RGB8I),H===i.SHORT&&(gt=i.RGB16I),H===i.INT&&(gt=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),H===i.UNSIGNED_INT&&(gt=i.RGBA32UI),H===i.BYTE&&(gt=i.RGBA8I),H===i.SHORT&&(gt=i.RGBA16I),H===i.INT&&(gt=i.RGBA32I)),T===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),T===i.RGBA){const kt=yt?cl:qe.getTransfer(ut);H===i.FLOAT&&(gt=i.RGBA32F),H===i.HALF_FLOAT&&(gt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(gt=kt===an?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function v(P,T){let H;return P?T===null||T===Wo||T===kr?H=i.DEPTH24_STENCIL8:T===hs?H=i.DEPTH32F_STENCIL8:T===Va&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wo||T===kr?H=i.DEPTH_COMPONENT24:T===hs?H=i.DEPTH_COMPONENT32F:T===Va&&(H=i.DEPTH_COMPONENT16),H}function b(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==gi&&P.minFilter!==Yi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){const T=P.target;T.removeEventListener("dispose",I),C(T),T.isVideoTexture&&d.delete(T)}function D(P){const T=P.target;T.removeEventListener("dispose",D),k(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const H=P.source,ut=h.get(H);if(ut){const yt=ut[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&B(P),Object.keys(ut).length===0&&h.delete(H)}n.remove(P)}function B(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const H=P.source,ut=h.get(H);delete ut[T.__cacheKey],r.memory.textures--}function k(P){const T=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let yt=0;yt<T.__webglFramebuffer[ut].length;yt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][yt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=P.textures;for(let ut=0,yt=H.length;ut<yt;ut++){const gt=n.get(H[ut]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(H[ut])}n.remove(P)}let x=0;function w(){x=0}function N(){const P=x;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),x+=1,P}function L(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function O(P,T){const H=n.get(P);if(P.isVideoTexture&&at(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const ut=P.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(H,P,T);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function W(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){Bt(H,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function G(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){Bt(H,P,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function ot(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){ct(H,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}const Y={[Ye]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Mh]:i.MIRRORED_REPEAT},lt={[gi]:i.NEAREST,[Tg]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[Yi]:i.LINEAR,[wd]:i.LINEAR_MIPMAP_NEAREST,[Vo]:i.LINEAR_MIPMAP_LINEAR},_t={[Ug]:i.NEVER,[kg]:i.ALWAYS,[Ng]:i.LESS,[G1]:i.LEQUAL,[Fg]:i.EQUAL,[zg]:i.GEQUAL,[Og]:i.GREATER,[Bg]:i.NOTEQUAL};function rt(P,T){if(T.type===hs&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Yi||T.magFilter===wd||T.magFilter===uc||T.magFilter===Vo||T.minFilter===Yi||T.minFilter===wd||T.minFilter===uc||T.minFilter===Vo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,lt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,lt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gi||T.minFilter!==uc&&T.minFilter!==Vo||T.type===hs&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Et(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I));const ut=T.source;let yt=h.get(ut);yt===void 0&&(yt={},h.set(ut,yt));const gt=L(T);if(gt!==P.__cacheKey){yt[gt]===void 0&&(yt[gt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),yt[gt].usedTimes++;const kt=yt[P.__cacheKey];kt!==void 0&&(yt[P.__cacheKey].usedTimes--,kt.usedTimes===0&&B(T)),P.__cacheKey=gt,P.__webglTexture=yt[gt].texture}return H}function Bt(P,T,H){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);const yt=Et(P,T),gt=T.source;e.bindTexture(ut,P.__webglTexture,i.TEXTURE0+H);const kt=n.get(gt);if(gt.version!==kt.__version||yt===!0){e.activeTexture(i.TEXTURE0+H);const Ot=qe.getPrimaries(qe.workingColorSpace),pt=T.colorSpace===ho?null:qe.getPrimaries(T.colorSpace),fe=T.colorSpace===ho||Ot===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let It=y(T.image,!1,s.maxTextureSize);It=mt(T,It);const vt=o.convert(T.format,T.colorSpace),ft=o.convert(T.type);let Pt=M(T.internalFormat,vt,ft,T.colorSpace,T.isVideoTexture);rt(ut,T);let At;const Kt=T.mipmaps,Gt=T.isVideoTexture!==!0,pe=kt.__version===void 0||yt===!0,$=gt.dataReady,Lt=b(T,It);if(T.isDepthTexture)Pt=v(T.format===Hr,T.type),pe&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Pt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,vt,ft,null));else if(T.isDataTexture)if(Kt.length>0){Gt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Kt[0].width,Kt[0].height);for(let j=0,ht=Kt.length;j<ht;j++)At=Kt[j],Gt?$&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,vt,ft,At.data):e.texImage2D(i.TEXTURE_2D,j,Pt,At.width,At.height,0,vt,ft,At.data);T.generateMipmaps=!1}else Gt?(pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,vt,ft,It.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,vt,ft,It.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Gt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,Kt[0].width,Kt[0].height,It.depth);for(let j=0,ht=Kt.length;j<ht;j++)if(At=Kt[j],T.format!==Zi)if(vt!==null)if(Gt){if($)if(T.layerUpdates.size>0){const bt=Hm(At.width,At.height,T.format,T.type);for(const it of T.layerUpdates){const Rt=At.data.subarray(it*bt/At.data.BYTES_PER_ELEMENT,(it+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,it,At.width,At.height,1,vt,Rt,0,0)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,It.depth,vt,At.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Pt,At.width,At.height,It.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,It.depth,vt,ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Pt,At.width,At.height,It.depth,0,vt,ft,At.data)}else{Gt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Kt[0].width,Kt[0].height);for(let j=0,ht=Kt.length;j<ht;j++)At=Kt[j],T.format!==Zi?vt!==null?Gt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,vt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?$&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,vt,ft,At.data):e.texImage2D(i.TEXTURE_2D,j,Pt,At.width,At.height,0,vt,ft,At.data)}else if(T.isDataArrayTexture)if(Gt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,It.width,It.height,It.depth),$)if(T.layerUpdates.size>0){const j=Hm(It.width,It.height,T.format,T.type);for(const ht of T.layerUpdates){const bt=It.data.subarray(ht*j/It.data.BYTES_PER_ELEMENT,(ht+1)*j/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,It.width,It.height,1,vt,ft,bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,vt,ft,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,It.width,It.height,It.depth,0,vt,ft,It.data);else if(T.isData3DTexture)Gt?(pe&&e.texStorage3D(i.TEXTURE_3D,Lt,Pt,It.width,It.height,It.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,vt,ft,It.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,It.width,It.height,It.depth,0,vt,ft,It.data);else if(T.isFramebufferTexture){if(pe)if(Gt)e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height);else{let j=It.width,ht=It.height;for(let bt=0;bt<Lt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Pt,j,ht,0,vt,ft,null),j>>=1,ht>>=1}}else if(Kt.length>0){if(Gt&&pe){const j=St(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,j.width,j.height)}for(let j=0,ht=Kt.length;j<ht;j++)At=Kt[j],Gt?$&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,vt,ft,At):e.texImage2D(i.TEXTURE_2D,j,Pt,vt,ft,At);T.generateMipmaps=!1}else if(Gt){if(pe){const j=St(It);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,j.width,j.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,ft,It)}else e.texImage2D(i.TEXTURE_2D,0,Pt,vt,ft,It);p(T)&&m(ut),kt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ct(P,T,H){if(T.image.length!==6)return;const ut=Et(P,T),yt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);const gt=n.get(yt);if(yt.version!==gt.__version||ut===!0){e.activeTexture(i.TEXTURE0+H);const kt=qe.getPrimaries(qe.workingColorSpace),Ot=T.colorSpace===ho?null:qe.getPrimaries(T.colorSpace),pt=T.colorSpace===ho||kt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const fe=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let ht=0;ht<6;ht++)!fe&&!It?vt[ht]=y(T.image[ht],!0,s.maxCubemapSize):vt[ht]=It?T.image[ht].image:T.image[ht],vt[ht]=mt(T,vt[ht]);const ft=vt[0],Pt=o.convert(T.format,T.colorSpace),At=o.convert(T.type),Kt=M(T.internalFormat,Pt,At,T.colorSpace),Gt=T.isVideoTexture!==!0,pe=gt.__version===void 0||ut===!0,$=yt.dataReady;let Lt=b(T,ft);rt(i.TEXTURE_CUBE_MAP,T);let j;if(fe){Gt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Kt,ft.width,ft.height);for(let ht=0;ht<6;ht++){j=vt[ht].mipmaps;for(let bt=0;bt<j.length;bt++){const it=j[bt];T.format!==Zi?Pt!==null?Gt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,0,0,it.width,it.height,Pt,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,Kt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,0,0,it.width,it.height,Pt,At,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,Kt,it.width,it.height,0,Pt,At,it.data)}}}else{if(j=T.mipmaps,Gt&&pe){j.length>0&&Lt++;const ht=St(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Kt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(It){Gt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,vt[ht].width,vt[ht].height,Pt,At,vt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Kt,vt[ht].width,vt[ht].height,0,Pt,At,vt[ht].data);for(let bt=0;bt<j.length;bt++){const Rt=j[bt].image[ht].image;Gt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,0,0,Rt.width,Rt.height,Pt,At,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,Kt,Rt.width,Rt.height,0,Pt,At,Rt.data)}}else{Gt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Pt,At,vt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Kt,Pt,At,vt[ht]);for(let bt=0;bt<j.length;bt++){const it=j[bt];Gt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,0,0,Pt,At,it.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,Kt,Pt,At,it.image[ht])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),gt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function xt(P,T,H,ut,yt,gt){const kt=o.convert(H.format,H.colorSpace),Ot=o.convert(H.type),pt=M(H.internalFormat,kt,Ot,H.colorSpace);if(!n.get(T).__hasExternalTextures){const It=Math.max(1,T.width>>gt),vt=Math.max(1,T.height>>gt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,gt,pt,It,vt,T.depth,0,kt,Ot,null):e.texImage2D(yt,gt,pt,It,vt,0,kt,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,yt,n.get(H).__webglTexture,0,J(T)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,yt,n.get(H).__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(P,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const ut=T.depthTexture,yt=ut&&ut.isDepthTexture?ut.type:null,gt=v(T.stencilBuffer,yt),kt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=J(T);Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,gt,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,P)}else{const ut=T.textures;for(let yt=0;yt<ut.length;yt++){const gt=ut[yt],kt=o.convert(gt.format,gt.colorSpace),Ot=o.convert(gt.type),pt=M(gt.internalFormat,kt,Ot,gt.colorSpace),fe=J(T);H&&Z(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,pt,T.width,T.height):Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const ut=n.get(T.depthTexture).__webglTexture,yt=J(T);if(T.depthTexture.format===Lr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(T.depthTexture.format===Hr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Qt(P){const T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ut=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",yt)};ut.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=ut}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Nt(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[ut],P,!1);else{const yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,gt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,P,!1);else{const ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,T,H){const ut=n.get(P);T!==void 0&&xt(ut.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Qt(P)}function Ct(P){const T=P.texture,H=n.get(P),ut=n.get(T);P.addEventListener("dispose",D);const yt=P.textures,gt=P.isWebGLCubeRenderTarget===!0,kt=yt.length>1;if(kt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,r.memory.textures++),gt){H.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[Ot]=[];for(let pt=0;pt<T.mipmaps.length;pt++)H.__webglFramebuffer[Ot][pt]=i.createFramebuffer()}else H.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)H.__webglFramebuffer[Ot]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Ot=0,pt=yt.length;Ot<pt;Ot++){const fe=n.get(yt[Ot]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&Z(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){const pt=yt[Ot];H.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Ot]);const fe=o.convert(pt.format,pt.colorSpace),It=o.convert(pt.type),vt=M(pt.internalFormat,fe,It,pt.colorSpace,P.isXRRenderTarget===!0),ft=J(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,H.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)xt(H.__webglFramebuffer[Ot][pt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pt);else xt(H.__webglFramebuffer[Ot],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);p(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Ot=0,pt=yt.length;Ot<pt;Ot++){const fe=yt[Ot],It=n.get(fe);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),rt(i.TEXTURE_2D,fe),xt(H.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),p(fe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,ut.__webglTexture),rt(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)xt(H.__webglFramebuffer[pt],P,T,i.COLOR_ATTACHMENT0,Ot,pt);else xt(H.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Ot,0);p(T)&&m(Ot),e.unbindTexture()}P.depthBuffer&&Qt(P)}function Ut(P){const T=P.textures;for(let H=0,ut=T.length;H<ut;H++){const yt=T[H];if(p(yt)){const gt=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,kt=n.get(yt).__webglTexture;e.bindTexture(gt,kt),m(gt),e.unbindTexture()}}}const dt=[],E=[];function Q(P){if(P.samples>0){if(Z(P)===!1){const T=P.textures,H=P.width,ut=P.height;let yt=i.COLOR_BUFFER_BIT;const gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(P),Ot=T.length>1;if(Ot)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[pt]);const fe=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,H,ut,0,0,H,ut,yt,i.NEAREST),c===!0&&(dt.length=0,E.length=0,dt.push(i.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(dt.push(gt),E.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[pt]);const fe=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function J(P){return Math.min(s.maxSamples,P.samples)}function Z(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(P){const T=r.render.frame;d.get(P)!==T&&(d.set(P,T),P.update())}function mt(P,T){const H=P.colorSpace,ut=P.format,yt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==vo&&H!==ho&&(qe.getTransfer(H)===an?(ut!==Zi||yt!==Os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=w,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=ot,this.rebindTextures=jt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Z}function rM(i,t){function e(n,s=ho){let o;const r=qe.getTransfer(s);if(n===Os)return i.UNSIGNED_BYTE;if(n===du)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===N1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===D1)return i.BYTE;if(n===U1)return i.SHORT;if(n===Va)return i.UNSIGNED_SHORT;if(n===lu)return i.INT;if(n===Wo)return i.UNSIGNED_INT;if(n===hs)return i.FLOAT;if(n===Xr)return i.HALF_FLOAT;if(n===F1)return i.ALPHA;if(n===O1)return i.RGB;if(n===Zi)return i.RGBA;if(n===B1)return i.LUMINANCE;if(n===z1)return i.LUMINANCE_ALPHA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===uu)return i.RED;if(n===fu)return i.RED_INTEGER;if(n===k1)return i.RG;if(n===pu)return i.RG_INTEGER;if(n===mu)return i.RGBA_INTEGER;if(n===$c||n===Zc||n===Kc||n===Jc)if(r===an)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$c)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$c)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sh||n===bh||n===Eh||n===Th)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Sh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Th)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Rh||n===Ch)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ah||n===Rh)return r===an?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ch)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Vh||n===Gh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ph)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return r===an?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===Wh||n===Xh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===jc)return r===an?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===H1||n===qh||n===Yh||n===$h)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===jc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class aM extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cM={type:"move"};class Zd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,_=.005;l.inputState.pinching&&h>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`;class hM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Xn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fs({vertexShader:lM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uM extends Yo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,_=null;const y=new hM,p=e.getContextAttributes();let m=null,M=null;const v=[],b=[],I=new Ft;let D=null;const C=new ai;C.layers.enable(1),C.viewport=new $e;const B=new ai;B.layers.enable(2),B.viewport=new $e;const k=[C,B],x=new aM;x.layers.enable(1),x.layers.enable(2);let w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=v[ct];return xt===void 0&&(xt=new Zd,v[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=v[ct];return xt===void 0&&(xt=new Zd,v[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=v[ct];return xt===void 0&&(xt=new Zd,v[ct]=xt),xt.getHandSpace()};function L(ct){const xt=b.indexOf(ct.inputSource);if(xt===-1)return;const Dt=v[xt];Dt!==void 0&&(Dt.update(ct.inputSource,ct.frame,l||r),Dt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let ct=0;ct<v.length;ct++){const xt=b[ct];xt!==null&&(b[ct]=null,v[ct].disconnect(xt))}w=null,N=null,y.reset(),t.setRenderTarget(m),f=null,h=null,u=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){o=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _o(f.framebufferWidth,f.framebufferHeight,{format:Zi,type:Os,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Dt=null,Nt=null;p.depth&&(Nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?Hr:Lr,Dt=p.stencil?kr:Wo);const Qt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(Qt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new _o(h.textureWidth,h.textureHeight,{format:Zi,type:Os,depthTexture:new i2(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(ct){for(let xt=0;xt<ct.removed.length;xt++){const Dt=ct.removed[xt],Nt=b.indexOf(Dt);Nt>=0&&(b[Nt]=null,v[Nt].disconnect(Dt))}for(let xt=0;xt<ct.added.length;xt++){const Dt=ct.added[xt];let Nt=b.indexOf(Dt);if(Nt===-1){for(let jt=0;jt<v.length;jt++)if(jt>=b.length){b.push(Dt),Nt=jt;break}else if(b[jt]===null){b[jt]=Dt,Nt=jt;break}if(Nt===-1)break}const Qt=v[Nt];Qt&&Qt.connect(Dt)}}const G=new V,ot=new V;function Y(ct,xt,Dt){G.setFromMatrixPosition(xt.matrixWorld),ot.setFromMatrixPosition(Dt.matrixWorld);const Nt=G.distanceTo(ot),Qt=xt.projectionMatrix.elements,jt=Dt.projectionMatrix.elements,Ct=Qt[14]/(Qt[10]-1),Ut=Qt[14]/(Qt[10]+1),dt=(Qt[9]+1)/Qt[5],E=(Qt[9]-1)/Qt[5],Q=(Qt[8]-1)/Qt[0],J=(jt[8]+1)/jt[0],Z=Ct*Q,at=Ct*J,mt=Nt/(-Q+J),St=mt*-Q;if(xt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(St),ct.translateZ(mt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Qt[10]===-1)ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const P=Ct+mt,T=Ut+mt,H=Z-St,ut=at+(Nt-St),yt=dt*Ut/T*P,gt=E*Ut/T*P;ct.projectionMatrix.makePerspective(H,ut,yt,gt,P,T),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function lt(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let xt=ct.near,Dt=ct.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(Dt=y.depthFar)),x.near=B.near=C.near=xt,x.far=B.far=C.far=Dt,(w!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,N=x.far);const Nt=ct.parent,Qt=x.cameras;lt(x,Nt);for(let jt=0;jt<Qt.length;jt++)lt(Qt[jt],Nt);Qt.length===2?Y(x,C,B):x.projectionMatrix.copy(C.projectionMatrix),_t(ct,x,Nt)};function _t(ct,xt,Dt){Dt===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(Dt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Vr*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(ct){c=ct,h!==null&&(h.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let rt=null;function Et(ct,xt){if(d=xt.getViewerPose(l||r),_=xt,d!==null){const Dt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;Dt.length!==x.cameras.length&&(x.cameras.length=0,Nt=!0);for(let jt=0;jt<Dt.length;jt++){const Ct=Dt[jt];let Ut=null;if(f!==null)Ut=f.getViewport(Ct);else{const E=u.getViewSubImage(h,Ct);Ut=E.viewport,jt===0&&(t.setRenderTargetTextures(M,E.colorTexture,h.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(M))}let dt=k[jt];dt===void 0&&(dt=new ai,dt.layers.enable(jt),dt.viewport=new $e,k[jt]=dt),dt.matrix.fromArray(Ct.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ct.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),jt===0&&(x.matrix.copy(dt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Nt===!0&&x.cameras.push(dt)}const Qt=s.enabledFeatures;if(Qt&&Qt.includes("depth-sensing")){const jt=u.getDepthInformation(Dt[0]);jt&&jt.isValid&&jt.texture&&y.init(t,jt,s.renderState)}}for(let Dt=0;Dt<v.length;Dt++){const Nt=b[Dt],Qt=v[Dt];Nt!==null&&Qt!==void 0&&Qt.update(Nt,xt,l||r)}rt&&rt(ct,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),_=null}const Bt=new e2;Bt.setAnimationLoop(Et),this.setAnimationLoop=function(ct){rt=ct},this.dispose=function(){}}}const Do=new us,fM=new Ne;function pM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,J1(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(o(p,m),_(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),y(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===li&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===li&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,b=M.envMapRotation;v&&(p.envMap.value=v,Do.copy(b),Do.x*=-1,Do.y*=-1,Do.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Do.y*=-1,Do.z*=-1),p.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(Do)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===li&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mM(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const b=v.program;n.uniformBlockBinding(M,b)}function l(M,v){let b=s[M.id];b===void 0&&(_(M),b=d(M),s[M.id]=b,M.addEventListener("dispose",p));const I=v.program;n.updateUBOMapping(M,I);const D=t.render.frame;o[M.id]!==D&&(h(M),o[M.id]=D)}function d(M){const v=u();M.__bindingPointIndex=v;const b=i.createBuffer(),I=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const v=s[M.id],b=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let D=0,C=b.length;D<C;D++){const B=Array.isArray(b[D])?b[D]:[b[D]];for(let k=0,x=B.length;k<x;k++){const w=B[k];if(f(w,D,k,I)===!0){const N=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let W=0;W<L.length;W++){const G=L[W],ot=y(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+O,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,O),O+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,b,I){const D=M.value,C=v+"_"+b;if(I[C]===void 0)return typeof D=="number"||typeof D=="boolean"?I[C]=D:I[C]=D.clone(),!0;{const B=I[C];if(typeof D=="number"||typeof D=="boolean"){if(B!==D)return I[C]=D,!0}else if(B.equals(D)===!1)return B.copy(D),!0}return!1}function _(M){const v=M.uniforms;let b=0;const I=16;for(let C=0,B=v.length;C<B;C++){const k=Array.isArray(v[C])?v[C]:[v[C]];for(let x=0,w=k.length;x<w;x++){const N=k[x],L=Array.isArray(N.value)?N.value:[N.value];for(let O=0,W=L.length;O<W;O++){const G=L[O],ot=y(G),Y=b%I,lt=Y%ot.boundary,_t=Y+lt;b+=lt,_t!==0&&I-_t<ot.storage&&(b+=I-_t),N.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=ot.storage}}}const D=b%I;return D>0&&(b+=I-D),M.__size=b,M.__cache={},this}function y(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const b=r.indexOf(v.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class gM{constructor(t={}){const{canvas:e=i_(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const f=new Uint32Array(4),_=new Int32Array(4);let y=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=fo,this.toneMappingExposure=1;const v=this;let b=!1,I=0,D=0,C=null,B=-1,k=null;const x=new $e,w=new $e;let N=null;const L=new oe(0);let O=0,W=e.width,G=e.height,ot=1,Y=null,lt=null;const _t=new $e(0,0,W,G),rt=new $e(0,0,W,G);let Et=!1;const Bt=new vu;let ct=!1,xt=!1;const Dt=new Ne,Nt=new Ne,Qt=new V,jt=new $e,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function dt(){return C===null?ot:1}let E=n;function Q(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cu}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",it,!1),E===null){const z="webgl2";if(E=Q(z,R),E===null)throw Q(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let J,Z,at,mt,St,P,T,H,ut,yt,gt,kt,Ot,pt,fe,It,vt,ft,Pt,At,Kt,Gt,pe,$;function Lt(){J=new yw(E),J.init(),Gt=new rM(E,J),Z=new mw(E,J,t,Gt),at=new iM(E),Z.reverseDepthBuffer&&at.buffers.depth.setReversed(!0),mt=new bw(E),St=new Vy,P=new oM(E,J,at,St,Z,Gt,mt),T=new _w(v),H=new ww(v),ut=new I_(E),pe=new fw(E,ut),yt=new Mw(E,ut,mt,pe),gt=new Tw(E,yt,ut,mt),Pt=new Ew(E,Z,P),It=new gw(St),kt=new Hy(v,T,H,J,Z,pe,It),Ot=new pM(v,St),pt=new Wy,fe=new Ky(J),ft=new uw(v,T,H,at,gt,h,c),vt=new eM(v,gt,Z),$=new mM(E,mt,Z,at),At=new pw(E,J,mt),Kt=new Sw(E,J,mt),mt.programs=kt.programs,v.capabilities=Z,v.extensions=J,v.properties=St,v.renderLists=pt,v.shadowMap=vt,v.state=at,v.info=mt}Lt();const j=new uM(v,E);this.xr=j,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(R){R!==void 0&&(ot=R,this.setSize(W,G,!1))},this.getSize=function(R){return R.set(W,G)},this.setSize=function(R,z,K=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,G=z,e.width=Math.floor(R*ot),e.height=Math.floor(z*ot),K===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(W*ot,G*ot).floor()},this.setDrawingBufferSize=function(R,z,K){W=R,G=z,ot=K,e.width=Math.floor(R*K),e.height=Math.floor(z*K),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(x)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,z,K,et){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,z,K,et),at.viewport(x.copy(_t).multiplyScalar(ot).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,z,K,et){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,z,K,et),at.scissor(w.copy(rt).multiplyScalar(ot).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){at.setScissorTest(Et=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,z=!0,K=!0){let et=0;if(R){let q=!1;if(C!==null){const Mt=C.texture.format;q=Mt===mu||Mt===pu||Mt===fu}if(q){const Mt=C.texture.type,Ht=Mt===Os||Mt===Wo||Mt===Va||Mt===kr||Mt===du||Mt===hu,$t=ft.getClearColor(),Jt=ft.getClearAlpha(),ae=$t.r,ue=$t.g,re=$t.b;Ht?(f[0]=ae,f[1]=ue,f[2]=re,f[3]=Jt,E.clearBufferuiv(E.COLOR,0,f)):(_[0]=ae,_[1]=ue,_[2]=re,_[3]=Jt,E.clearBufferiv(E.COLOR,0,_))}else et|=E.COLOR_BUFFER_BIT}z&&(et|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),K&&(et|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),pt.dispose(),fe.dispose(),St.dispose(),T.dispose(),H.dispose(),gt.dispose(),pe.dispose(),$.dispose(),kt.dispose(),j.dispose(),j.removeEventListener("sessionstart",je),j.removeEventListener("sessionend",Hn),Xe.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=mt.autoReset,z=vt.enabled,K=vt.autoUpdate,et=vt.needsUpdate,q=vt.type;Lt(),mt.autoReset=R,vt.enabled=z,vt.autoUpdate=K,vt.needsUpdate=et,vt.type=q}function it(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Rt(R){const z=R.target;z.removeEventListener("dispose",Rt),qt(z)}function qt(R){le(R),St.remove(R)}function le(R){const z=St.get(R).programs;z!==void 0&&(z.forEach(function(K){kt.releaseProgram(K)}),R.isShaderMaterial&&kt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,K,et,q,Mt){z===null&&(z=Ct);const Ht=q.isMesh&&q.matrixWorld.determinant()<0,$t=Pe(R,z,K,et,q);at.setMaterial(et,Ht);let Jt=K.index,ae=1;if(et.wireframe===!0){if(Jt=yt.getWireframeAttribute(K),Jt===void 0)return;ae=2}const ue=K.drawRange,re=K.attributes.position;let Me=ue.start*ae,Ae=(ue.start+ue.count)*ae;Mt!==null&&(Me=Math.max(Me,Mt.start*ae),Ae=Math.min(Ae,(Mt.start+Mt.count)*ae)),Jt!==null?(Me=Math.max(Me,0),Ae=Math.min(Ae,Jt.count)):re!=null&&(Me=Math.max(Me,0),Ae=Math.min(Ae,re.count));const Ve=Ae-Me;if(Ve<0||Ve===1/0)return;pe.setup(q,et,$t,K,Jt);let Vn,Le=At;if(Jt!==null&&(Vn=ut.get(Jt),Le=Kt,Le.setIndex(Vn)),q.isMesh)et.wireframe===!0?(at.setLineWidth(et.wireframeLinewidth*dt()),Le.setMode(E.LINES)):Le.setMode(E.TRIANGLES);else if(q.isLine){let se=et.linewidth;se===void 0&&(se=1),at.setLineWidth(se*dt()),q.isLineSegments?Le.setMode(E.LINES):q.isLineLoop?Le.setMode(E.LINE_LOOP):Le.setMode(E.LINE_STRIP)}else q.isPoints?Le.setMode(E.POINTS):q.isSprite&&Le.setMode(E.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Le.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Le.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const se=q._multiDrawStarts,cn=q._multiDrawCounts,xe=q._multiDrawCount,_n=Jt?ut.get(Jt).bytesPerElement:1,ti=St.get(et).currentProgram.getUniforms();for(let fn=0;fn<xe;fn++)ti.setValue(E,"_gl_DrawID",fn),Le.render(se[fn]/_n,cn[fn])}else if(q.isInstancedMesh)Le.renderInstances(Me,Ve,q.count);else if(K.isInstancedBufferGeometry){const se=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,cn=Math.min(K.instanceCount,se);Le.renderInstances(Me,Ve,cn)}else Le.render(Me,Ve)};function te(R,z,K){R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=li,R.needsUpdate=!0,Fe(R,z,K),R.side=go,R.needsUpdate=!0,Fe(R,z,K),R.side=Ce):Fe(R,z,K)}this.compile=function(R,z,K=null){K===null&&(K=R),p=fe.get(K),p.init(z),M.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==K&&R.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const et=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Ht=0;Ht<Mt.length;Ht++){const $t=Mt[Ht];te($t,K,q),et.add($t)}else te(Mt,K,q),et.add(Mt)}),M.pop(),p=null,et},this.compileAsync=function(R,z,K=null){const et=this.compile(R,z,K);return new Promise(q=>{function Mt(){if(et.forEach(function(Ht){St.get(Ht).currentProgram.isReady()&&et.delete(Ht)}),et.size===0){q(R);return}setTimeout(Mt,10)}J.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let de=null;function on(R){de&&de(R)}function je(){Xe.stop()}function Hn(){Xe.start()}const Xe=new e2;Xe.setAnimationLoop(on),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(R){de=R,j.setAnimationLoop(R),R===null?Xe.stop():Xe.start()},j.addEventListener("sessionstart",je),j.addEventListener("sessionend",Hn),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,C),p=fe.get(R,M.length),p.init(z),M.push(p),Nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Bt.setFromProjectionMatrix(Nt),xt=this.localClippingEnabled,ct=It.init(this.clippingPlanes,xt),y=pt.get(R,m.length),y.init(),m.push(y),j.enabled===!0&&j.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&rn(Mt,z,-1/0,v.sortObjects)}rn(R,z,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(Y,lt),Ut=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ut&&ft.addToRenderList(y,R),this.info.render.frame++,ct===!0&&It.beginShadows();const K=p.state.shadowsArray;vt.render(K,R,z),ct===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=y.opaque,q=y.transmissive;if(p.setupLights(),z.isArrayCamera){const Mt=z.cameras;if(q.length>0)for(let Ht=0,$t=Mt.length;Ht<$t;Ht++){const Jt=Mt[Ht];Ci(et,q,R,Jt)}Ut&&ft.render(R);for(let Ht=0,$t=Mt.length;Ht<$t;Ht++){const Jt=Mt[Ht];Dn(y,R,Jt,Jt.viewport)}}else q.length>0&&Ci(et,q,R,z),Ut&&ft.render(R),Dn(y,R,z);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,z),pe.resetDefaultState(),B=-1,k=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&It.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function rn(R,z,K,et){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Bt.intersectsSprite(R)){et&&jt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);const Ht=gt.update(R),$t=R.material;$t.visible&&y.push(R,Ht,$t,K,jt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Bt.intersectsObject(R))){const Ht=gt.update(R),$t=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),jt.copy(R.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),jt.copy(Ht.boundingSphere.center)),jt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray($t)){const Jt=Ht.groups;for(let ae=0,ue=Jt.length;ae<ue;ae++){const re=Jt[ae],Me=$t[re.materialIndex];Me&&Me.visible&&y.push(R,Ht,Me,K,jt.z,re)}}else $t.visible&&y.push(R,Ht,$t,K,jt.z,null)}}const Mt=R.children;for(let Ht=0,$t=Mt.length;Ht<$t;Ht++)rn(Mt[Ht],z,K,et)}function Dn(R,z,K,et){const q=R.opaque,Mt=R.transmissive,Ht=R.transparent;p.setupLightsView(K),ct===!0&&It.setGlobalState(v.clippingPlanes,K),et&&at.viewport(x.copy(et)),q.length>0&&He(q,z,K),Mt.length>0&&He(Mt,z,K),Ht.length>0&&He(Ht,z,K),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ci(R,z,K,et){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new _o(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Xr:Os,minFilter:Vo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[et.id],Ht=et.viewport||x;Mt.setSize(Ht.z,Ht.w);const $t=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(L),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),Ut&&ft.render(K);const Jt=v.toneMapping;v.toneMapping=fo;const ae=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),ct===!0&&It.setGlobalState(v.clippingPlanes,et),He(R,K,et),P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt),J.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let re=0,Me=z.length;re<Me;re++){const Ae=z[re],Ve=Ae.object,Vn=Ae.geometry,Le=Ae.material,se=Ae.group;if(Le.side===Ce&&Ve.layers.test(et.layers)){const cn=Le.side;Le.side=li,Le.needsUpdate=!0,Tn(Ve,K,et,Vn,Le,se),Le.side=cn,Le.needsUpdate=!0,ue=!0}}ue===!0&&(P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt))}v.setRenderTarget($t),v.setClearColor(L,O),ae!==void 0&&(et.viewport=ae),v.toneMapping=Jt}function He(R,z,K){const et=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Mt=R.length;q<Mt;q++){const Ht=R[q],$t=Ht.object,Jt=Ht.geometry,ae=et===null?Ht.material:et,ue=Ht.group;$t.layers.test(K.layers)&&Tn($t,z,K,Jt,ae,ue)}}function Tn(R,z,K,et,q,Mt){R.onBeforeRender(v,z,K,et,q,Mt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(v,z,K,et,R,Mt),q.transparent===!0&&q.side===Ce&&q.forceSinglePass===!1?(q.side=li,q.needsUpdate=!0,v.renderBufferDirect(K,z,et,q,R,Mt),q.side=go,q.needsUpdate=!0,v.renderBufferDirect(K,z,et,q,R,Mt),q.side=Ce):v.renderBufferDirect(K,z,et,q,R,Mt),R.onAfterRender(v,z,K,et,q,Mt)}function Fe(R,z,K){z.isScene!==!0&&(z=Ct);const et=St.get(R),q=p.state.lights,Mt=p.state.shadowsArray,Ht=q.state.version,$t=kt.getParameters(R,q.state,Mt,z,K),Jt=kt.getProgramCacheKey($t);let ae=et.programs;et.environment=R.isMeshStandardMaterial?z.environment:null,et.fog=z.fog,et.envMap=(R.isMeshStandardMaterial?H:T).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,ae===void 0&&(R.addEventListener("dispose",Rt),ae=new Map,et.programs=ae);let ue=ae.get(Jt);if(ue!==void 0){if(et.currentProgram===ue&&et.lightsStateVersion===Ht)return Re(R,$t),ue}else $t.uniforms=kt.getUniforms(R),R.onBeforeCompile($t,v),ue=kt.acquireProgram($t,Jt),ae.set(Jt,ue),et.uniforms=$t.uniforms;const re=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(re.clippingPlanes=It.uniform),Re(R,$t),et.needsLights=Ie(R),et.lightsStateVersion=Ht,et.needsLights&&(re.ambientLightColor.value=q.state.ambient,re.lightProbe.value=q.state.probe,re.directionalLights.value=q.state.directional,re.directionalLightShadows.value=q.state.directionalShadow,re.spotLights.value=q.state.spot,re.spotLightShadows.value=q.state.spotShadow,re.rectAreaLights.value=q.state.rectArea,re.ltc_1.value=q.state.rectAreaLTC1,re.ltc_2.value=q.state.rectAreaLTC2,re.pointLights.value=q.state.point,re.pointLightShadows.value=q.state.pointShadow,re.hemisphereLights.value=q.state.hemi,re.directionalShadowMap.value=q.state.directionalShadowMap,re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,re.spotShadowMap.value=q.state.spotShadowMap,re.spotLightMatrix.value=q.state.spotLightMatrix,re.spotLightMap.value=q.state.spotLightMap,re.pointShadowMap.value=q.state.pointShadowMap,re.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=ue,et.uniformsList=null,ue}function qn(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=tl.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Re(R,z){const K=St.get(R);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Pe(R,z,K,et,q){z.isScene!==!0&&(z=Ct),P.resetTextureUnits();const Mt=z.fog,Ht=et.isMeshStandardMaterial?z.environment:null,$t=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:vo,Jt=(et.isMeshStandardMaterial?H:T).get(et.envMap||Ht),ae=et.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),re=!!K.morphAttributes.position,Me=!!K.morphAttributes.normal,Ae=!!K.morphAttributes.color;let Ve=fo;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ve=v.toneMapping);const Vn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Le=Vn!==void 0?Vn.length:0,se=St.get(et),cn=p.state.lights;if(ct===!0&&(xt===!0||R!==k)){const ei=R===k&&et.id===B;It.setState(et,R,ei)}let xe=!1;et.version===se.__version?(se.needsLights&&se.lightsStateVersion!==cn.state.version||se.outputColorSpace!==$t||q.isBatchedMesh&&se.batching===!1||!q.isBatchedMesh&&se.batching===!0||q.isBatchedMesh&&se.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&se.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&se.instancing===!1||!q.isInstancedMesh&&se.instancing===!0||q.isSkinnedMesh&&se.skinning===!1||!q.isSkinnedMesh&&se.skinning===!0||q.isInstancedMesh&&se.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&se.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&se.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&se.instancingMorph===!1&&q.morphTexture!==null||se.envMap!==Jt||et.fog===!0&&se.fog!==Mt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==It.numPlanes||se.numIntersection!==It.numIntersection)||se.vertexAlphas!==ae||se.vertexTangents!==ue||se.morphTargets!==re||se.morphNormals!==Me||se.morphColors!==Ae||se.toneMapping!==Ve||se.morphTargetsCount!==Le)&&(xe=!0):(xe=!0,se.__version=et.version);let _n=se.currentProgram;xe===!0&&(_n=Fe(et,z,q));let ti=!1,fn=!1,Kr=!1;const dn=_n.getUniforms(),Pi=se.uniforms;if(at.useProgram(_n.program)&&(ti=!0,fn=!0,Kr=!0),et.id!==B&&(B=et.id,fn=!0),ti||k!==R){Z.reverseDepthBuffer?(Dt.copy(R.projectionMatrix),o_(Dt),r_(Dt),dn.setValue(E,"projectionMatrix",Dt)):dn.setValue(E,"projectionMatrix",R.projectionMatrix),dn.setValue(E,"viewMatrix",R.matrixWorldInverse);const ei=dn.map.cameraPosition;ei!==void 0&&ei.setValue(E,Qt.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&dn.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&dn.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,fn=!0,Kr=!0)}if(q.isSkinnedMesh){dn.setOptional(E,q,"bindMatrix"),dn.setOptional(E,q,"bindMatrixInverse");const ei=q.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),dn.setValue(E,"boneTexture",ei.boneTexture,P))}q.isBatchedMesh&&(dn.setOptional(E,q,"batchingTexture"),dn.setValue(E,"batchingTexture",q._matricesTexture,P),dn.setOptional(E,q,"batchingIdTexture"),dn.setValue(E,"batchingIdTexture",q._indirectTexture,P),dn.setOptional(E,q,"batchingColorTexture"),q._colorsTexture!==null&&dn.setValue(E,"batchingColorTexture",q._colorsTexture,P));const Jo=K.morphAttributes;if((Jo.position!==void 0||Jo.normal!==void 0||Jo.color!==void 0)&&Pt.update(q,K,_n),(fn||se.receiveShadow!==q.receiveShadow)&&(se.receiveShadow=q.receiveShadow,dn.setValue(E,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Pi.envMap.value=Jt,Pi.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&z.environment!==null&&(Pi.envMapIntensity.value=z.environmentIntensity),fn&&(dn.setValue(E,"toneMappingExposure",v.toneMappingExposure),se.needsLights&&Oe(Pi,Kr),Mt&&et.fog===!0&&Ot.refreshFogUniforms(Pi,Mt),Ot.refreshMaterialUniforms(Pi,et,ot,G,p.state.transmissionRenderTarget[R.id]),tl.upload(E,qn(se),Pi,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(tl.upload(E,qn(se),Pi,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&dn.setValue(E,"center",q.center),dn.setValue(E,"modelViewMatrix",q.modelViewMatrix),dn.setValue(E,"normalMatrix",q.normalMatrix),dn.setValue(E,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const ei=et.uniformsGroups;for(let jo=0,ec=ei.length;jo<ec;jo++){const Jr=ei[jo];$.update(Jr,_n),$.bind(Jr,_n)}}return _n}function Oe(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Ie(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,z,K){St.get(R.texture).__webglTexture=z,St.get(R.depthTexture).__webglTexture=K;const et=St.get(R);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=K===void 0,et.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){const K=St.get(R);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,K=0){C=R,I=z,D=K;let et=!0,q=null,Mt=!1,Ht=!1;if(R){const Jt=St.get(R);if(Jt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(E.FRAMEBUFFER,null),et=!1;else if(Jt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Jt.__hasExternalTextures)P.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const re=R.depthTexture;if(Jt.__boundDepthTexture!==re){if(re!==null&&St.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const ae=R.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ht=!0);const ue=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[z])?q=ue[z][K]:q=ue[z],Mt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?q=St.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?q=ue[K]:q=ue,x.copy(R.viewport),w.copy(R.scissor),N=R.scissorTest}else x.copy(_t).multiplyScalar(ot).floor(),w.copy(rt).multiplyScalar(ot).floor(),N=Et;if(at.bindFramebuffer(E.FRAMEBUFFER,q)&&et&&at.drawBuffers(R,q),at.viewport(x),at.scissor(w),at.setScissorTest(N),Mt){const Jt=St.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+z,Jt.__webglTexture,K)}else if(Ht){const Jt=St.get(R.texture),ae=z||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Jt.__webglTexture,K||0,ae)}B=-1},this.readRenderTargetPixels=function(R,z,K,et,q,Mt,Ht){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&($t=$t[Ht]),$t){at.bindFramebuffer(E.FRAMEBUFFER,$t);try{const Jt=R.texture,ae=Jt.format,ue=Jt.type;if(!Z.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-et&&K>=0&&K<=R.height-q&&E.readPixels(z,K,et,q,Gt.convert(ae),Gt.convert(ue),Mt)}finally{const Jt=C!==null?St.get(C).__webglFramebuffer:null;at.bindFramebuffer(E.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,z,K,et,q,Mt,Ht){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&($t=$t[Ht]),$t){const Jt=R.texture,ae=Jt.format,ue=Jt.type;if(!Z.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-et&&K>=0&&K<=R.height-q){at.bindFramebuffer(E.FRAMEBUFFER,$t);const re=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.bufferData(E.PIXEL_PACK_BUFFER,Mt.byteLength,E.STREAM_READ),E.readPixels(z,K,et,q,Gt.convert(ae),Gt.convert(ue),0);const Me=C!==null?St.get(C).__webglFramebuffer:null;at.bindFramebuffer(E.FRAMEBUFFER,Me);const Ae=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await s_(E,Ae,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Mt),E.deleteBuffer(re),E.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,K=0){R.isTexture!==!0&&(Qc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);const et=Math.pow(2,-K),q=Math.floor(R.image.width*et),Mt=Math.floor(R.image.height*et),Ht=z!==null?z.x:0,$t=z!==null?z.y:0;P.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,K,0,0,Ht,$t,q,Mt),at.unbindTexture()},this.copyTextureToTexture=function(R,z,K=null,et=null,q=0){R.isTexture!==!0&&(Qc("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,R=arguments[1],z=arguments[2],q=arguments[3]||0,K=null);let Mt,Ht,$t,Jt,ae,ue;K!==null?(Mt=K.max.x-K.min.x,Ht=K.max.y-K.min.y,$t=K.min.x,Jt=K.min.y):(Mt=R.image.width,Ht=R.image.height,$t=0,Jt=0),et!==null?(ae=et.x,ue=et.y):(ae=0,ue=0);const re=Gt.convert(z.format),Me=Gt.convert(z.type);P.setTexture2D(z,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);const Ae=E.getParameter(E.UNPACK_ROW_LENGTH),Ve=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Vn=E.getParameter(E.UNPACK_SKIP_PIXELS),Le=E.getParameter(E.UNPACK_SKIP_ROWS),se=E.getParameter(E.UNPACK_SKIP_IMAGES),cn=R.isCompressedTexture?R.mipmaps[q]:R.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,cn.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,cn.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,$t),E.pixelStorei(E.UNPACK_SKIP_ROWS,Jt),R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,q,ae,ue,Mt,Ht,re,Me,cn.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,q,ae,ue,cn.width,cn.height,re,cn.data):E.texSubImage2D(E.TEXTURE_2D,q,ae,ue,Mt,Ht,re,Me,cn),E.pixelStorei(E.UNPACK_ROW_LENGTH,Ae),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ve),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Vn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Le),E.pixelStorei(E.UNPACK_SKIP_IMAGES,se),q===0&&z.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),at.unbindTexture()},this.copyTextureToTexture3D=function(R,z,K=null,et=null,q=0){R.isTexture!==!0&&(Qc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,et=arguments[1]||null,R=arguments[2],z=arguments[3],q=arguments[4]||0);let Mt,Ht,$t,Jt,ae,ue,re,Me,Ae;const Ve=R.isCompressedTexture?R.mipmaps[q]:R.image;K!==null?(Mt=K.max.x-K.min.x,Ht=K.max.y-K.min.y,$t=K.max.z-K.min.z,Jt=K.min.x,ae=K.min.y,ue=K.min.z):(Mt=Ve.width,Ht=Ve.height,$t=Ve.depth,Jt=0,ae=0,ue=0),et!==null?(re=et.x,Me=et.y,Ae=et.z):(re=0,Me=0,Ae=0);const Vn=Gt.convert(z.format),Le=Gt.convert(z.type);let se;if(z.isData3DTexture)P.setTexture3D(z,0),se=E.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)P.setTexture2DArray(z,0),se=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);const cn=E.getParameter(E.UNPACK_ROW_LENGTH),xe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),_n=E.getParameter(E.UNPACK_SKIP_PIXELS),ti=E.getParameter(E.UNPACK_SKIP_ROWS),fn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ve.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ve.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Jt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ae),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ue),R.isDataTexture||R.isData3DTexture?E.texSubImage3D(se,q,re,Me,Ae,Mt,Ht,$t,Vn,Le,Ve.data):z.isCompressedArrayTexture?E.compressedTexSubImage3D(se,q,re,Me,Ae,Mt,Ht,$t,Vn,Ve.data):E.texSubImage3D(se,q,re,Me,Ae,Mt,Ht,$t,Vn,Le,Ve),E.pixelStorei(E.UNPACK_ROW_LENGTH,cn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,_n),E.pixelStorei(E.UNPACK_SKIP_ROWS,ti),E.pixelStorei(E.UNPACK_SKIP_IMAGES,fn),q===0&&z.generateMipmaps&&E.generateMipmap(se),at.unbindTexture()},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),at.unbindTexture()},this.resetState=function(){I=0,D=0,C=null,at.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===_u?"display-p3":"srgb",e.unpackColorSpace=qe.workingColorSpace===yl?"display-p3":"srgb"}}class Ri{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=n}clone(){return new Ri(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ji extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _M{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const si=new V;class ul{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),o=Ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ti(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ul(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jh extends qr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let yr;const Sa=new V,Mr=new V,Sr=new V,br=new Ft,ba=new Ft,c2=new Ne,Dc=new V,Ea=new V,Uc=new V,Vm=new Ft,Kd=new Ft,Gm=new Ft;class Wm extends En{constructor(t=new jh){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new Pn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _M(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new ul(n,3,0,!1)),yr.setAttribute("uv",new ul(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),c2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-Sr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Nc(Dc.set(-.5,-.5,0),Sr,r,Mr,s,o),Nc(Ea.set(.5,-.5,0),Sr,r,Mr,s,o),Nc(Uc.set(.5,.5,0),Sr,r,Mr,s,o),Vm.set(0,0),Kd.set(1,0),Gm.set(1,1);let a=t.ray.intersectTriangle(Dc,Ea,Uc,!1,Sa);if(a===null&&(Nc(Ea.set(-.5,.5,0),Sr,r,Mr,s,o),Kd.set(0,1),a=t.ray.intersectTriangle(Dc,Uc,Ea,!1,Sa),a===null))return;const c=t.ray.origin.distanceTo(Sa);c<t.near||c>t.far||e.push({distance:c,point:Sa.clone(),uv:Fi.getInterpolation(Sa,Dc,Ea,Uc,Vm,Kd,Gm,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Nc(i,t,e,n,s,o){br.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ba.x=o*br.x-s*br.y,ba.y=s*br.x+o*br.y):ba.copy(br),i.copy(t),i.x+=ba.x,i.y+=ba.y,i.applyMatrix4(c2)}class xM extends Xn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=gi,d=gi,u,h){super(null,r,a,c,l,d,s,o,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xm extends Ti{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Er=new Ne,qm=new Ne,Fc=[],Ym=new $o,vM=new Ne,Ta=new g,Aa=new ja;class Jd extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $o),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Ym.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Ym)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ja),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Aa.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Er),qm.multiplyMatrices(n,Er),Ta.matrixWorld=qm,Ta.raycast(t,Fc);for(let r=0,a=Fc.length;r<a;r++){const c=Fc[r];c.instanceId=o,c.object=this,e.push(c)}Fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xM(new Float32Array(s*this.count),s,this.count,uu,hs));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class tn extends Xn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],h=n[s+1]-d,f=(r-d)/h;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ft:new V);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new V,s=[],o=[],r=[],a=new V,c=new Ne;for(let f=0;f<=t;f++){const _=f/t;s[f]=this.getTangentAt(_,new V)}o[0]=new V,r[0]=new V;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(zn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,_))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(zn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let _=1;_<=t;_++)o[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),r[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yu extends ps{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wM extends yu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mu(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,u){let h=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+u)+(c-a)/u;h*=d,f*=d,s(r,a,h,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Oc=new V,jd=new Mu,Qd=new Mu,th=new Mu;class l2 extends ps{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Oc.subVectors(s[0],s[1]).add(s[0]),l=Oc);const u=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Oc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Oc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),jd.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,_,y,p),Qd.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,_,y,p),th.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,_,y,p)}else this.curveType==="catmullrom"&&(jd.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Qd.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),th.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(jd.calc(c),Qd.calc(c),th.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $m(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function yM(i,t){const e=1-i;return e*e*t}function MM(i,t){return 2*(1-i)*i*t}function SM(i,t){return i*i*t}function Fa(i,t,e,n){return yM(i,t)+MM(i,e)+SM(i,n)}function bM(i,t){const e=1-i;return e*e*e*t}function EM(i,t){const e=1-i;return 3*e*e*i*t}function TM(i,t){return 3*(1-i)*i*i*t}function AM(i,t){return i*i*i*t}function Oa(i,t,e,n,s){return bM(i,t)+EM(i,e)+TM(i,n)+AM(i,s)}class d2 extends ps{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Oa(t,s.x,o.x,r.x,a.x),Oa(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class RM extends ps{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Oa(t,s.x,o.x,r.x,a.x),Oa(t,s.y,o.y,r.y,a.y),Oa(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class h2 extends ps{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class CM extends ps{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class u2 extends ps{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Fa(t,s.x,o.x,r.x),Fa(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class PM extends ps{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Fa(t,s.x,o.x,r.x),Fa(t,s.y,o.y,r.y),Fa(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f2 extends ps{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set($m(a,c.x,l.x,d.x,u.x),$m(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Qh=Object.freeze({__proto__:null,ArcCurve:wM,CatmullRomCurve3:l2,CubicBezierCurve:d2,CubicBezierCurve3:RM,EllipseCurve:yu,LineCurve:h2,LineCurve3:CM,QuadraticBezierCurve:u2,QuadraticBezierCurve3:PM,SplineCurve:f2});class IM extends ps{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Qh[s.type]().fromJSON(s))}return this}}class tu extends IM{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new h2(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new u2(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new d2(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new f2(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new yu(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Su extends Pn{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=zn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,u=new V,h=new Ft,f=new V,_=new V,y=new V;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(_)}for(let M=0;M<=e;M++){const v=n+M*d*s,b=Math.sin(v),I=Math.cos(v);for(let D=0;D<=t.length-1;D++){u.x=t[D].x*b,u.y=t[D].y,u.z=t[D].x*I,r.push(u.x,u.y,u.z),h.x=M/e,h.y=D/(t.length-1),a.push(h.x,h.y);const C=c[3*D+0]*b,B=c[3*D+1],k=c[3*D+0]*I;l.push(C,B,k)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const b=v+M*t.length,I=b,D=b+t.length,C=b+t.length+1,B=b+1;o.push(I,D,B),o.push(C,B,D)}this.setIndex(o),this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Su(t.points,t.segments,t.phiStart,t.phiLength)}}class Ei extends Su{constructor(t=1,e=1,n=4,s=8){const o=new tu;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ei(t.radius,t.length,t.capSegments,t.radialSegments)}}class _i extends Pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new V,d=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class st extends Pn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],h=[],f=[];let _=0;const y=[],p=n/2;let m=0;M(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function M(){const b=new V,I=new V;let D=0;const C=(e-t)/n;for(let B=0;B<=o;B++){const k=[],x=B/o,w=x*(e-t)+t;for(let N=0;N<=s;N++){const L=N/s,O=L*c+a,W=Math.sin(O),G=Math.cos(O);I.x=w*W,I.y=-x*n+p,I.z=w*G,u.push(I.x,I.y,I.z),b.set(W,C,G).normalize(),h.push(b.x,b.y,b.z),f.push(L,1-x),k.push(_++)}y.push(k)}for(let B=0;B<s;B++)for(let k=0;k<o;k++){const x=y[k][B],w=y[k+1][B],N=y[k+1][B+1],L=y[k][B+1];t>0&&(d.push(x,w,L),D+=3),e>0&&(d.push(w,N,L),D+=3)}l.addGroup(m,D,0),m+=D}function v(b){const I=_,D=new Ft,C=new V;let B=0;const k=b===!0?t:e,x=b===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*x,0),h.push(0,x,0),f.push(.5,.5),_++;const w=_;for(let N=0;N<=s;N++){const O=N/s*c+a,W=Math.cos(O),G=Math.sin(O);C.x=k*G,C.y=p*x,C.z=k*W,u.push(C.x,C.y,C.z),h.push(0,x,0),D.x=W*.5+.5,D.y=G*.5*x+.5,f.push(D.x,D.y),_++}for(let N=0;N<s;N++){const L=I+N,O=w+N;b===!0?d.push(O,O+1,L):d.push(O+1,O,L),B+=3}l.addGroup(m,B,b===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new st(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cn extends st{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bu extends Pn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(o.slice(),3)),this.setAttribute("uv",new We(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new V,b=new V,I=new V;for(let D=0;D<e.length;D+=3)f(e[D+0],v),f(e[D+1],b),f(e[D+2],I),c(v,b,I,M)}function c(M,v,b,I){const D=I+1,C=[];for(let B=0;B<=D;B++){C[B]=[];const k=M.clone().lerp(b,B/D),x=v.clone().lerp(b,B/D),w=D-B;for(let N=0;N<=w;N++)N===0&&B===D?C[B][N]=k:C[B][N]=k.clone().lerp(x,N/w)}for(let B=0;B<D;B++)for(let k=0;k<2*(D-B)-1;k++){const x=Math.floor(k/2);k%2===0?(h(C[B][x+1]),h(C[B+1][x]),h(C[B][x])):(h(C[B][x+1]),h(C[B+1][x+1]),h(C[B+1][x]))}}function l(M){const v=new V;for(let b=0;b<o.length;b+=3)v.x=o[b+0],v.y=o[b+1],v.z=o[b+2],v.normalize().multiplyScalar(M),o[b+0]=v.x,o[b+1]=v.y,o[b+2]=v.z}function d(){const M=new V;for(let v=0;v<o.length;v+=3){M.x=o[v+0],M.y=o[v+1],M.z=o[v+2];const b=p(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;r.push(b,1-I)}_(),u()}function u(){for(let M=0;M<r.length;M+=6){const v=r[M+0],b=r[M+2],I=r[M+4],D=Math.max(v,b,I),C=Math.min(v,b,I);D>.9&&C<.1&&(v<.2&&(r[M+0]+=1),b<.2&&(r[M+2]+=1),I<.2&&(r[M+4]+=1))}}function h(M){o.push(M.x,M.y,M.z)}function f(M,v){const b=M*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function _(){const M=new V,v=new V,b=new V,I=new V,D=new Ft,C=new Ft,B=new Ft;for(let k=0,x=0;k<o.length;k+=9,x+=6){M.set(o[k+0],o[k+1],o[k+2]),v.set(o[k+3],o[k+4],o[k+5]),b.set(o[k+6],o[k+7],o[k+8]),D.set(r[x+0],r[x+1]),C.set(r[x+2],r[x+3]),B.set(r[x+4],r[x+5]),I.copy(M).add(v).add(b).divideScalar(3);const w=p(I);y(D,x+0,M,w),y(C,x+2,v,w),y(B,x+4,b,w)}}function y(M,v,b,I){I<0&&M.x===1&&(r[v]=M.x-1),b.x===0&&b.z===0&&(r[v]=I/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bu(t.vertices,t.indices,t.radius,t.details)}}class eu extends tu{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new tu().fromJSON(s))}return this}}const LM={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=p2(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,u,h,f;if(n&&(o=OM(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let _=e;_<s;_+=e)u=i[_],h=i[_+1],u<a&&(a=u),h<c&&(c=h),u>l&&(l=u),h>d&&(d=h);f=Math.max(l-a,d-c),f=f!==0?32767/f:0}return Wa(o,r,e,a,c,f,0),r}};function p2(i,t,e,n,s){let o,r;if(s===$M(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Zm(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Zm(o,i[o],i[o+1],r);return r&&Sl(r,r.next)&&(qa(r),r=r.next),r}function Xo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sl(e,e.next)||un(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wa(i,t,e,n,s,o,r){if(!i)return;!r&&o&&VM(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?UM(i,n,s,o):DM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),qa(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=NM(Xo(i),t,e),Wa(i,t,e,n,s,o,2)):r===2&&FM(i,t,e,n,s,o):Wa(Xo(i),t,e,n,s,o,1);break}}}function DM(i){const t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,h=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let _=n.next;for(;_!==t;){if(_.x>=d&&_.x<=h&&_.y>=u&&_.y<=f&&Pr(s,a,o,c,r,l,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function UM(i,t,e,n){const s=i.prev,o=i,r=i.next;if(un(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,u=o.y,h=r.y,f=a<c?a<l?a:l:c<l?c:l,_=d<u?d<h?d:h:u<h?u:h,y=a>c?a>l?a:l:c>l?c:l,p=d>u?d>h?d:h:u>h?u:h,m=nu(f,_,t,e,n),M=nu(y,p,t,e,n);let v=i.prevZ,b=i.nextZ;for(;v&&v.z>=m&&b&&b.z<=M;){if(v.x>=f&&v.x<=y&&v.y>=_&&v.y<=p&&v!==s&&v!==r&&Pr(a,d,c,u,l,h,v.x,v.y)&&un(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=y&&b.y>=_&&b.y<=p&&b!==s&&b!==r&&Pr(a,d,c,u,l,h,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=_&&v.y<=p&&v!==s&&v!==r&&Pr(a,d,c,u,l,h,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=y&&b.y>=_&&b.y<=p&&b!==s&&b!==r&&Pr(a,d,c,u,l,h,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function NM(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Sl(s,o)&&m2(s,n,n.next,o)&&Xa(s,o)&&Xa(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),qa(n),qa(n.next),n=i=o),n=n.next}while(n!==i);return Xo(n)}function FM(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&XM(r,a)){let c=g2(r,a);r=Xo(r,r.next),c=Xo(c,c.next),Wa(r,t,e,n,s,o,0),Wa(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function OM(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=p2(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(WM(l));for(s.sort(BM),o=0;o<s.length;o++)e=zM(s[o],e);return e}function BM(i,t){return i.x-t.x}function zM(i,t){const e=kM(i,t);if(!e)return t;const n=g2(e,i);return Xo(n,n.next),Xo(e,e.next)}function kM(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Pr(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Xa(e,i)&&(u<d||u===d&&(e.x>s.x||e.x===s.x&&HM(s,e)))&&(s=e,d=u)),e=e.next;while(e!==a);return s}function HM(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function VM(i,t,e,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,GM(s)}function GM(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function nu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function WM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pr(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function XM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qM(i,t)&&(Xa(i,t)&&Xa(t,i)&&YM(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||Sl(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sl(i,t){return i.x===t.x&&i.y===t.y}function m2(i,t,e,n){const s=zc(un(i,t,e)),o=zc(un(i,t,n)),r=zc(un(e,n,i)),a=zc(un(e,n,t));return!!(s!==o&&r!==a||s===0&&Bc(i,e,t)||o===0&&Bc(i,n,t)||r===0&&Bc(e,i,n)||a===0&&Bc(e,t,n))}function Bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zc(i){return i>0?1:i<0?-1:0}function qM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m2(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xa(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function YM(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g2(i,t){const e=new iu(i.i,i.x,i.y),n=new iu(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Zm(i,t,e,n){const s=new iu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $M(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ba{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ba.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Km(t),Jm(n,t);let r=t.length;e.forEach(Km);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Jm(n,e[c]);const a=LM.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Km(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fl extends Pn{constructor(t=new eu([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ZM;let v,b=!1,I,D,C,B;m&&(v=m.getSpacedPoints(d),b=!0,h=!1,I=m.computeFrenetFrames(d,!1),D=new V,C=new V,B=new V),h||(p=0,f=0,_=0,y=0);const k=a.extractPoints(l);let x=k.shape;const w=k.holes;if(!Ba.isClockWise(x)){x=x.reverse();for(let dt=0,E=w.length;dt<E;dt++){const Q=w[dt];Ba.isClockWise(Q)&&(w[dt]=Q.reverse())}}const L=Ba.triangulateShape(x,w),O=x;for(let dt=0,E=w.length;dt<E;dt++){const Q=w[dt];x=x.concat(Q)}function W(dt,E,Q){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(E,Q)}const G=x.length,ot=L.length;function Y(dt,E,Q){let J,Z,at;const mt=dt.x-E.x,St=dt.y-E.y,P=Q.x-dt.x,T=Q.y-dt.y,H=mt*mt+St*St,ut=mt*T-St*P;if(Math.abs(ut)>Number.EPSILON){const yt=Math.sqrt(H),gt=Math.sqrt(P*P+T*T),kt=E.x-St/yt,Ot=E.y+mt/yt,pt=Q.x-T/gt,fe=Q.y+P/gt,It=((pt-kt)*T-(fe-Ot)*P)/(mt*T-St*P);J=kt+mt*It-dt.x,Z=Ot+St*It-dt.y;const vt=J*J+Z*Z;if(vt<=2)return new Ft(J,Z);at=Math.sqrt(vt/2)}else{let yt=!1;mt>Number.EPSILON?P>Number.EPSILON&&(yt=!0):mt<-Number.EPSILON?P<-Number.EPSILON&&(yt=!0):Math.sign(St)===Math.sign(T)&&(yt=!0),yt?(J=-St,Z=mt,at=Math.sqrt(H)):(J=mt,Z=St,at=Math.sqrt(H/2))}return new Ft(J/at,Z/at)}const lt=[];for(let dt=0,E=O.length,Q=E-1,J=dt+1;dt<E;dt++,Q++,J++)Q===E&&(Q=0),J===E&&(J=0),lt[dt]=Y(O[dt],O[Q],O[J]);const _t=[];let rt,Et=lt.concat();for(let dt=0,E=w.length;dt<E;dt++){const Q=w[dt];rt=[];for(let J=0,Z=Q.length,at=Z-1,mt=J+1;J<Z;J++,at++,mt++)at===Z&&(at=0),mt===Z&&(mt=0),rt[J]=Y(Q[J],Q[at],Q[mt]);_t.push(rt),Et=Et.concat(rt)}for(let dt=0;dt<p;dt++){const E=dt/p,Q=f*Math.cos(E*Math.PI/2),J=_*Math.sin(E*Math.PI/2)+y;for(let Z=0,at=O.length;Z<at;Z++){const mt=W(O[Z],lt[Z],J);Nt(mt.x,mt.y,-Q)}for(let Z=0,at=w.length;Z<at;Z++){const mt=w[Z];rt=_t[Z];for(let St=0,P=mt.length;St<P;St++){const T=W(mt[St],rt[St],J);Nt(T.x,T.y,-Q)}}}const Bt=_+y;for(let dt=0;dt<G;dt++){const E=h?W(x[dt],Et[dt],Bt):x[dt];b?(C.copy(I.normals[0]).multiplyScalar(E.x),D.copy(I.binormals[0]).multiplyScalar(E.y),B.copy(v[0]).add(C).add(D),Nt(B.x,B.y,B.z)):Nt(E.x,E.y,0)}for(let dt=1;dt<=d;dt++)for(let E=0;E<G;E++){const Q=h?W(x[E],Et[E],Bt):x[E];b?(C.copy(I.normals[dt]).multiplyScalar(Q.x),D.copy(I.binormals[dt]).multiplyScalar(Q.y),B.copy(v[dt]).add(C).add(D),Nt(B.x,B.y,B.z)):Nt(Q.x,Q.y,u/d*dt)}for(let dt=p-1;dt>=0;dt--){const E=dt/p,Q=f*Math.cos(E*Math.PI/2),J=_*Math.sin(E*Math.PI/2)+y;for(let Z=0,at=O.length;Z<at;Z++){const mt=W(O[Z],lt[Z],J);Nt(mt.x,mt.y,u+Q)}for(let Z=0,at=w.length;Z<at;Z++){const mt=w[Z];rt=_t[Z];for(let St=0,P=mt.length;St<P;St++){const T=W(mt[St],rt[St],J);b?Nt(T.x,T.y+v[d-1].y,v[d-1].x+Q):Nt(T.x,T.y,u+Q)}}}ct(),xt();function ct(){const dt=s.length/3;if(h){let E=0,Q=G*E;for(let J=0;J<ot;J++){const Z=L[J];Qt(Z[2]+Q,Z[1]+Q,Z[0]+Q)}E=d+p*2,Q=G*E;for(let J=0;J<ot;J++){const Z=L[J];Qt(Z[0]+Q,Z[1]+Q,Z[2]+Q)}}else{for(let E=0;E<ot;E++){const Q=L[E];Qt(Q[2],Q[1],Q[0])}for(let E=0;E<ot;E++){const Q=L[E];Qt(Q[0]+G*d,Q[1]+G*d,Q[2]+G*d)}}n.addGroup(dt,s.length/3-dt,0)}function xt(){const dt=s.length/3;let E=0;Dt(O,E),E+=O.length;for(let Q=0,J=w.length;Q<J;Q++){const Z=w[Q];Dt(Z,E),E+=Z.length}n.addGroup(dt,s.length/3-dt,1)}function Dt(dt,E){let Q=dt.length;for(;--Q>=0;){const J=Q;let Z=Q-1;Z<0&&(Z=dt.length-1);for(let at=0,mt=d+p*2;at<mt;at++){const St=G*at,P=G*(at+1),T=E+J+St,H=E+Z+St,ut=E+Z+P,yt=E+J+P;jt(T,H,ut,yt)}}}function Nt(dt,E,Q){c.push(dt),c.push(E),c.push(Q)}function Qt(dt,E,Q){Ct(dt),Ct(E),Ct(Q);const J=s.length/3,Z=M.generateTopUV(n,s,J-3,J-2,J-1);Ut(Z[0]),Ut(Z[1]),Ut(Z[2])}function jt(dt,E,Q,J){Ct(dt),Ct(E),Ct(J),Ct(E),Ct(Q),Ct(J);const Z=s.length/3,at=M.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);Ut(at[0]),Ut(at[1]),Ut(at[3]),Ut(at[1]),Ut(at[2]),Ut(at[3])}function Ct(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function Ut(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return KM(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qh[s.type]().fromJSON(s)),new fl(n,t.options)}}const ZM={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new Ft(o,r),new Ft(a,c),new Ft(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],u=t[n*3+2],h=t[s*3],f=t[s*3+1],_=t[s*3+2],y=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new Ft(r,1-c),new Ft(l,1-u),new Ft(h,1-_),new Ft(y,1-m)]:[new Ft(a,1-c),new Ft(d,1-u),new Ft(f,1-_),new Ft(p,1-m)]}};function KM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bl extends bu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bl(t.radius,t.detail)}}class ms extends Pn{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let u=t;const h=(e-t)/s,f=new V,_=new Ft;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,d.push(_.x,_.y)}u+=h}for(let y=0;y<s;y++){const p=y*(n+1);for(let m=0;m<n;m++){const M=m+p,v=M,b=M+n+1,I=M+n+2,D=M+1;a.push(v,b,D),a.push(b,I,D)}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xt extends Pn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],u=new V,h=new V,f=[],_=[],y=[],p=[];for(let m=0;m<=n;m++){const M=[],v=m/n;let b=0;m===0&&r===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){const D=I/e;u.x=-t*Math.cos(s+D*o)*Math.sin(r+v*a),u.y=t*Math.cos(r+v*a),u.z=t*Math.sin(s+D*o)*Math.sin(r+v*a),_.push(u.x,u.y,u.z),h.copy(u).normalize(),y.push(h.x,h.y,h.z),p.push(D+b,1-v),M.push(l++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const v=d[m][M+1],b=d[m][M],I=d[m+1][M],D=d[m+1][M+1];(m!==0||r>0)&&f.push(v,b,D),(m!==n-1||c<Math.PI)&&f.push(b,I,D)}this.setIndex(f),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kn extends Pn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new V,u=new V,h=new V;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){const y=_/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(_/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){const y=(s+1)*f+_-1,p=(s+1)*(f-1)+_-1,m=(s+1)*(f-1)+_,M=(s+1)*f+_;r.push(y,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zt extends qr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=V1,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function kc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function JM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jM(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function jm(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function _2(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class El{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class QM extends El{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ar,endingEnd:Ar}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Rr:o=t,a=2*e-n;break;case al:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rr:r=t,c=2*n-e;break;case al:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,m=-h*p+2*h*y-h*_,M=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*_+1,v=(-1-f)*p+(1.5+f)*y+.5*_,b=f*p-f*y;for(let I=0;I!==a;++I)o[I]=m*r[d+I]+M*r[l+I]+v*r[c+I]+b*r[u+I];return o}}class x2 extends El{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==a;++h)o[h]=r[l+h]*u+r[c+h]*d;return o}}class tS extends El{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class gs{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(e,this.TimeBufferType),this.values=kc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new x2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new QM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rl:e=this.InterpolantFactoryMethodDiscrete;break;case Zh:e=this.InterpolantFactoryMethodLinear;break;case yd:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rl;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return yd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&JM(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yd,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const u=a*n,h=u-n,f=u+n;for(let _=0;_!==n;++_){const y=e[u+_];if(y!==e[h+_]||y!==e[f+_]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}gs.prototype.TimeBufferType=Float32Array;gs.prototype.ValueBufferType=Float32Array;gs.prototype.DefaultInterpolation=Zh;class $r extends gs{constructor(t,e,n){super(t,e,n)}}$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=rl;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;class v2 extends gs{}v2.prototype.ValueTypeName="color";class Ya extends gs{}Ya.prototype.ValueTypeName="number";class eS extends El{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Ns.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Tl extends gs{InterpolantFactoryMethodLinear(t){return new eS(this.times,this.values,this.getValueSize(),t)}}Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;class Zr extends gs{constructor(t,e,n){super(t,e,n)}}Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=rl;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class pl extends gs{}pl.prototype.ValueTypeName="vector";class za{constructor(t="",e=-1,n=[],s=gu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ji(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(iS(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(gs.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=jM(c);c=jm(c,1,d),l=jm(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Ya(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,_,y){if(f.length!==0){const p=[],m=[];_2(f,p,m,_),p.length!==0&&y.push(new u(h,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let _;for(_=0;_<h.length;_++)if(h[_].morphTargets)for(let y=0;y<h[_].morphTargets.length;y++)f[h[_].morphTargets[y]]=-1;for(const y in f){const p=[],m=[];for(let M=0;M!==h[_].morphTargets.length;++M){const v=h[_];p.push(v.time),m.push(v.morphTarget===y?1:0)}s.push(new Ya(".morphTargetInfluence["+y+"]",p,m))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(pl,f+".position",h,"pos",s),n(Tl,f+".quaternion",h,"rot",s),n(pl,f+".scale",h,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function nS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ya;case"vector":case"vector2":case"vector3":case"vector4":return pl;case"color":return v2;case"quaternion":return Tl;case"bool":case"boolean":return $r;case"string":return Zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function iS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=nS(i.type);if(i.times===void 0){const e=[],n=[];_2(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Qm={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class sS{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],_=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return _}return null}}}const oS=new sS;class Eu{constructor(t){this.manager=t!==void 0?t:oS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Eu.DEFAULT_MATERIAL_NAME="__DEFAULT";class rS extends Eu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Qm.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ga("img");function c(){d(),Qm.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class $a extends Eu{constructor(t){super(t)}load(t,e,n,s){const o=new Xn,r=new rS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Qa extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qi extends Qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const eh=new Ne,t1=new V,e1=new V;class Tu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vu,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;t1.setFromMatrixPosition(t.matrixWorld),e.position.copy(t1),e1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(e1),e.updateMatrixWorld(),eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class aS extends Tu{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Vr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class su extends Qa{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new aS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const n1=new Ne,Ra=new V,nh=new V;class cS extends Tu{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ra.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ra),nh.copy(n.position),nh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(nh),n.updateMatrixWorld(),s.makeTranslation(-Ra.x,-Ra.y,-Ra.z),n1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(n1)}}class Te extends Qa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lS extends Tu{constructor(){super(new n2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zo extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new lS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wo extends Qa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class dS{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=i1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=i1();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function i1(){return performance.now()}class hS{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Ns.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Ns.multiplyQuaternionsFlat(t,r,t,e,t,n),Ns.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const Au="\\[\\]\\.:\\/",uS=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",fS="[^"+Au.replace("\\.","")+"]",pS=/((?:WC+[\/:])*)/.source.replace("WC",Ru),mS=/(WCOD+)?/.source.replace("WCOD",fS),gS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),_S=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),xS=new RegExp("^"+pS+mS+gS+_S+"$"),vS=["material","materials","bones","map"];class wS{constructor(t,e,n){const s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ke{constructor(t,e,n){this.path=e,this.parsedPath=n||Ke.parseTrackName(e),this.node=Ke.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ke.Composite(t,e,n):new Ke(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uS,"")}static parseTrackName(t){const e=xS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);vS.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Ke.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ke.Composite=wS;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class yS{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:Ar,endingEnd:Ar};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Rg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Pg:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case gu:default:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Cg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===Ag){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Rr,s.endingEnd=Rr):(t?s.endingStart=this.zeroSlopeAtStart?Rr:Ar:s.endingStart=al,e?s.endingEnd=this.zeroSlopeAtEnd?Rr:Ar:s.endingEnd=al)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const MS=new Float32Array(1);class SS extends Yo{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let u=0;u!==o;++u){const h=s[u],f=h.name;let _=d[f];if(_!==void 0)++_.referenceCount,r[u]=_;else{if(_=r[u],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,c,f));continue}const y=e&&e._propertyBindings[u].binding.parsedPath;_=new hS(Ke.create(n,f,y),h.ValueTypeName,h.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,c,f),r[u]=_}a[u].resultBuffer=_.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete u[h],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new x2(new Float32Array(2),new Float32Array(2),1,MS),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?za.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=gu),c!==void 0){const u=c.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new yS(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?za.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=d,e[d]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cu);const po=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],bS=po.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Cu=i=>po.find(t=>t.id===i),ls={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function ml(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Pn;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let _=0;_<f.count;++_)u.push(f.getX(_)+d);d+=i[h].attributes.position.count}c.setIndex(u)}for(const d in o){const u=s1(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let y=0;y<r[d].length;++y)f.push(r[d][y][h]);const _=s1(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(_)}}return c}function s1(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new Ti(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=d.count;h<f;h++)for(let _=0;_<e;_++){const y=d.getComponent(h,_);a.setComponent(h+u,_,y)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Uo=14995624,ih=12757118,ES=12428156,TS=2832194,sh=7030054,Hc=3813414,o1=[4156248,3104122,7162671,9062970,4873579];let Ca=null;function AS(){if(Ca)return Ca;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ca=new tn(i),Ca.colorSpace=ve,Ca}function RS(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function CS(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=RS(r),d=new Map,u=(w,N)=>{d.has(N)||d.set(N,[]),d.get(N).push(w)},h=(w,N,L,O,W,G,ot)=>{const Y=new U(w,N,L);Y.translate(W,G,ot),u(Y,O)},f=o1[Math.floor(l()*o1.length)],_=["cafe","mall","warehouse","gas","hall"].includes(o),y=n>=10;h(e+.24,1,s+.24,ES,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);h(p,m,.16,4862756,M,m/2+.12,c-.12),h(p*.46,m-.12,.09,sh,M-p*.24,m/2+.12,c-.05),h(p*.46,m-.12,.09,sh,M+p*.24,m/2+.12,c-.05),h(.22,m+.32,.36,Uo,M-p/2-.11,(m+.32)/2+.1,c-.06),h(.22,m+.32,.36,Uo,M+p/2+.11,(m+.32)/2+.1,c-.06),h(p+.7,.36,.4,Uo,M,m+.3,c-.04),h(p+.9,.16,.55,ih,M,.25,c+.2),h(p+1.3,.15,.95,Uo,M,.13,c+.5);function v(w,N,L,O,W){h(L,O,.14,TS,w,N,c-.11),h(L+.34,.15,.34,Uo,w,N-O/2-.075,c-.02),h(L+.26,.18,.28,Uo,w,N+O/2+.09,c-.02),W&&(h(L*.48,O*.98,.07,f,w-L*.73,N,c+.07),h(L*.48,O*.98,.07,f,w+L*.73,N,c+.07))}const b=Math.max(1,Math.floor((n-3.6)/3)),I=1,D=1.45;for(let w=0;w<b;w++){const N=1.75+w*3;if(N+D/2>n-1)break;const L=e-1.4,O=Math.max(2,Math.round(L/2.9));for(let W=0;W<O;W++){const G=-L/2+L/(O-1||1)*W;w===0&&Math.abs(G-M)<p*.5+I*.9||_&&w===0||v(G,N,I,D,l()>.35)}}if(_){const w=Math.min(e*.72,9);h(w,2,.12,2042419,0,1.35,c-.08),h(w+.4,.24,.34,sh,0,2.5,c+.04);const N=Math.min(e*.84,11);h(N,.12,1.7,10115658,0,2.95,c+.85);for(let L=0;L<5;L++){const O=N/5;h(O*.5,.13,1.72,15260092,-N/2+O*(L+.5),2.95,c+.85)}}if(y){const N=Math.min(e*.52,5.2);h(N,.18,1.25,Uo,0,4.6,c+.62),h(N,.1,.12,Hc,0,4.6+1.02,c+1.2);for(let L=-2;L<=2;L++)h(.07,.9,.07,Hc,L*N/5,4.6+.56,c+1.2);h(.2,.5,1.2,ih,-N/2+.3,4.6-.3,c+.5),h(.2,.5,1.2,ih,N/2-.3,4.6-.3,c+.5)}const C=M+(M>0?-1:1)*(p/2+.95);h(.1,.1,.34,Hc,C,3.02,c+.16),h(.26,.06,.26,Hc,C,3.24,c+.34);const B=new g(new U(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));B.position.set(C,3.08,c+.34),i.add(B);const k=AS(),x=new g(new be(2.9,3.4),new ee({map:k,color:16758903,transparent:!0,opacity:.55,blending:Fr,depthWrite:!1,toneMapped:!1}));x.position.set(C-.35,2.3,c+.05),i.add(x);for(const[w,N]of d){const L=ml(N,!1);if(!L)continue;const O=new g(L,a(w));O.castShadow=!0,O.receiveShadow=!0,i.add(O)}}class Al extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ai;const n=this,s=e.color!==void 0?new oe(e.color):new oe(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Al.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new co,u=new V,h=new V,f=new V,_=new Ne,y=new V(0,0,-1),p=new $e,m=new V,M=new V,v=new $e,b=new Ne,I=this.camera,D=new _o(o,r,{samples:l,type:Xr}),C=new fs({name:c.name!==void 0?c.name:"unspecified",uniforms:j1.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=D.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=b,this.material=C,this.onBeforeRender=function(B,k,x){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(x.matrixWorld),_.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(_),m.subVectors(h,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(h),_.extractRotation(x.matrixWorld),y.set(0,0,-1),y.applyMatrix4(_),y.add(f),M.subVectors(h,y),M.reflect(u).negate(),M.add(h),I.position.copy(m),I.up.set(0,1,0),I.up.applyMatrix4(_),I.up.reflect(u),I.lookAt(M),I.far=x.far,I.updateMatrixWorld(),I.projectionMatrix.copy(x.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(I.projectionMatrix),b.multiply(I.matrixWorldInverse),b.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(I.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const w=I.projectionMatrix;v.x=(Math.sign(p.x)+w.elements[8])/w.elements[0],v.y=(Math.sign(p.y)+w.elements[9])/w.elements[5],v.z=-1,v.w=(1+w.elements[10])/w.elements[14],p.multiplyScalar(2/p.dot(v)),w.elements[2]=p.x,w.elements[6]=p.y,w.elements[10]=p.z+1-a,w.elements[14]=p.w,n.visible=!1;const N=B.getRenderTarget(),L=B.xr.enabled,O=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(D),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(k,I),B.xr.enabled=L,B.shadowMap.autoUpdate=O,B.setRenderTarget(N);const W=x.viewport;W!==void 0&&B.state.viewport(W),n.visible=!0},this.getRenderTarget=function(){return D},this.dispose=function(){D.dispose(),n.material.dispose()}}}Al.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const oh={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function wt(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function nt(i,t,e,n,s){const o=new g(new U(i,t,e),wt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function r1(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let u=0;u<t;u++){const h=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(_=>Math.min(255,Math.round(+_*h)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,u*c+1.5,a-3,c-3)}const l=new tn(o);return l.colorSpace=ve,l.wrapS=l.wrapT=Ye,l}let No=null;function a1(){if(No)return No;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return No=new tn(t),No.colorSpace=ve,No.wrapS=No.wrapT=Ye,No}let Ks=null;function PS(){if(Ks)return Ks;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return Ks=new tn(i),Ks.colorSpace=ve,Ks.wrapS=Ks.wrapT=Ye,Ks.repeat.set(9,7),Ks}let Js=null;function IS(){if(Js)return Js;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return Js=new tn(i),Js.colorSpace=ve,Js.wrapS=Js.wrapT=Ye,Js.repeat.set(16,3),Js}function LS(i=2.5,t=.62){const n=new be(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function c1(i,t,e=6){const n=new Yt;n.position.set(i,0,t);const s=new g(new st(.17,.3,e,8),wt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=wt(4156218,{side:Ce}),r=new g(new Xt(.34,8,6),wt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,u=d?3:2.4,h=new Yt;h.position.set(0,e+.12,0),h.rotation.y=l;const f=new g(LS(u,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,h.add(f),n.add(h)}return n}let js=null;function DS(){if(js)return js;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return js=new tn(i),js.colorSpace=ve,js.wrapS=js.wrapT=Ye,js.repeat.set(2.5,3.5),js}function US({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=oh,a=s/2,c=s/1.5,l=oh.plateCropBottom,d=c*(1-l),u=oh.gateHole,h=-.01760000000000006*s,f=(u.u0-.5)*s+h,_=(u.u1-.5)*s+h,y=(u.vTop-l)*c,p=-a+h,m=a+h,M=.6,v=new $a().load("/emy-world-3d/art/villa_front_wide.webp");v.colorSpace=ve,v.wrapS=v.wrapT=jn;const b=wt(10980454),I=(A,S,F,X,tt,Tt,ie,ne,zt,he)=>{const nn=new be(S-A,X-F);let Qe;if(he)Qe=new g(nn,b),Qe.rotation.y=Math.PI;else{const xn=v.clone();xn.needsUpdate=!0,xn.wrapS=xn.wrapT=jn,xn.repeat.set(Tt-tt,ne-ie),xn.offset.set(tt,ie),Qe=new g(nn,new ee({map:xn,toneMapped:!1}))}Qe.position.set((A+S)/2,(F+X)/2,zt),Qe.receiveShadow=!he,i.add(Qe)};I(p,f,0,d,0,u.u0,l,1,o),I(_,m,0,d,u.u1,1,l,1,o),I(f,_,y,d,u.u0,u.u1,u.vTop,1,o),I(p,f,0,d,0,1,0,1,o-M,!0),I(_,m,0,d,0,1,0,1,o-M,!0),I(f,_,y,d,0,1,0,1,o-M,!0);const D=(A,S,F,X,tt)=>{const Tt=new g(new be(A,S),b);Tt.rotation.y=tt,Tt.position.set(F,X,o-M/2),i.add(Tt)};D(M,y,f,y/2,Math.PI/2),D(M,y,_,y/2,-Math.PI/2);const C=new g(new be(_-f,M),b);C.rotation.x=Math.PI/2,C.position.set((f+_)/2,y,o-M/2),i.add(C),[[p,f],[_,m]].forEach(([A,S])=>{const F=e((A+S)/2,o-M/2);t(F.x,F.z,S-A,M+.2)});const B=wt(2369068,{metalness:.5,roughness:.5}),k=y-.1,x=(_-f)/2;[-1,1].forEach(A=>{const S=new Yt;S.position.set(A<0?f+.05:_-.05,0,o-.16),S.rotation.y=-A*1.18;for(let F=0;F<7;F++){const X=new g(new U(.05,k,.05),B);X.position.set(-A*(.14+F*(x-.28)/6),k/2+.04,0),X.castShadow=!0,S.add(X)}[.3,k*.55,k-.16].forEach(F=>{const X=new g(new U(x-.14,.06,.05),B);X.position.set(-A*x/2,F,0),S.add(X)}),i.add(S)});const w=o-r,N=new g(new U(s-1.2,.16,w),new Zt({map:PS(),roughness:1}));N.position.set(0,.08,(o+r)/2),N.receiveShadow=!0,i.add(N);const L=-4.35,O=wt(14074266,{roughness:.9}),W=wt(5128233,{roughness:.97}),G=o-M,ot=new g(new be(1.7,2),W);ot.position.set(L,1.05,G+.02),i.add(ot),[-1,1].forEach(A=>{const S=nt(.22,2.15,.14,12560256);S.position.set(L+A*.96,1.075,G-.05),i.add(S);const F=nt(.3,.22,.2,11573874);F.position.set(L+A*.96,.11,G-.08),i.add(F)});const Y=new g(new st(1.07,1.07,.14,22,1,!1,0,Math.PI),O);Y.rotation.x=Math.PI/2,Y.position.set(L,2.15,G-.05),i.add(Y);const lt=new g(new st(.86,.86,.1,20,1,!1,0,Math.PI),W);lt.rotation.x=Math.PI/2,lt.position.set(L,2.15,G+.02),i.add(lt);const _t=wt(3498031,{roughness:.9}),rt=wt(4485178,{roughness:.9}),Et=wt(5340485,{roughness:.9});for(let A=0;A<76;A++){const S=A/75,F=.4+S*2.7,X=1.25*(1-S*.72),tt=Math.sin(A*2.3)*X+Math.sin(A*.7)*.25,Tt=.062+A*7%6*.015,ie=new g(new Xt(Tt,6,4),[_t,rt,Et][A%3]);ie.position.set(-5.9+tt,F,G-.14-A*3%5*.055),ie.scale.set(1,.72,.5),ie.rotation.set(.3*Math.sin(A),A*.7,.4*Math.cos(A*1.3)),i.add(ie)}const Bt=nt(1.7,.09,.46,13087114);Bt.position.set(L,.45,G-.62),i.add(Bt),[-.62,.62].forEach(A=>{const S=nt(.16,.42,.4,11771256);S.position.set(L+A,.21,G-.62),i.add(S)});const ct=L+1.12,xt=G-.34,Dt=3092276,Nt=nt(.05,.44,.3,Dt);Nt.position.set(ct,2.36,G-.14),i.add(Nt);const Qt=nt(.05,.05,.32,Dt);Qt.position.set(ct,2.6,G-.26),i.add(Qt);const jt=new g(new Cn(.2,.14,4),wt(Dt,{metalness:.5,roughness:.6}));jt.rotation.y=Math.PI/4,jt.position.set(ct,2.53,xt),i.add(jt);const Ct=nt(.26,.04,.26,Dt);Ct.position.set(ct,2.17,xt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([A,S])=>{const F=nt(.024,.34,.024,Dt);F.position.set(ct+A*.1,2.35,xt+S*.1),i.add(F)});const Ut=new g(new U(.16,.3,.16),new Zt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Ut.position.set(ct,2.35,xt),i.add(Ut);const dt=new g(new Xt(.028,8,6),wt(Dt));dt.position.set(ct,2.62,xt),i.add(dt);const E=new Te(16761478,2.6,6,2);E.position.set(ct,2.3,xt-.18),i.add(E);const Q=a1();Q.repeat.set(1.35,.62);const J=new Zt({map:Q,roughness:.95}),Z={"-1":3.5,1:1.45};[-1,1].forEach(A=>{const S=Z[String(A)],F=new g(new U(.5,S,w),J);F.position.set(A*(a-.9),S/2,(o+r)/2),F.castShadow=!0,F.receiveShadow=!0,i.add(F);const X=nt(.6,.26,w,10125401);X.position.set(A*(a-.9),.13,(o+r)/2),i.add(X);const tt=nt(.66,.12,w,12757892);tt.position.set(A*(a-.9),S+.06,(o+r)/2),i.add(tt);const Tt=e(A*(a-.9),(o+r)/2);t(Tt.x,Tt.z,.6,w)});const at=new Yt;at.position.set(0,0,14.4);const mt=3.6,St=5,P=.45,T=new Al(new be(mt,St),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});T.rotation.x=-Math.PI/2,T.position.y=.26,at.add(T);const H=new g(new be(mt,St),new ee({map:DS(),transparent:!0,opacity:.34,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.position.y=.272,at.add(H);const ut=H.material.map,yt=()=>{const A=performance.now();ut.offset.x=A*45e-6%1,ut.offset.y=A*28e-6%1,H.material.opacity=.3+Math.sin(A*7e-4)*.08,requestAnimationFrame(yt)};requestAnimationFrame(yt);const gt=new Zt({map:IS(),roughness:.85}),kt=.34;[[P,kt,St+P*2,-2.025,0],[P,kt,St+P*2,mt/2+P/2,0],[mt,kt,P,0,St/2+P/2],[mt,kt,P,0,-2.725]].forEach(([A,S,F,X,tt])=>{const Tt=new g(new U(A,S,F),gt);Tt.position.set(X,S/2,tt),Tt.castShadow=!0,Tt.receiveShadow=!0,at.add(Tt)});const pt=new ee({color:3099216});[[mt+.1,.06,0,-2.53],[mt+.1,.06,0,St/2+.03],[.06,St,-1.83,0],[.06,St,mt/2+.03,0]].forEach(([A,S,F,X])=>{const tt=new g(new U(A,.04,S),pt);tt.position.set(F,kt-.01,X),at.add(tt)}),i.add(at);const fe=e(0,14.4);t(fe.x,fe.z,mt+P*2,St+P*2),[-1,1].forEach(A=>{const S=nt(1.9,.06,w-.6,13218959);S.position.set(A*3.35,.19,(o+r)/2),i.add(S)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([A,S])=>{const F=c1(A,S,6.5);i.add(F);const X=e(A,S);t(X.x,X.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([A,S])=>{const F=new g(new st(.5,.36,.8,10),wt(11036490));F.position.set(A,.4,S),F.castShadow=!0,i.add(F);const X=[4156216,4880962,3498031,5340485];for(let tt=0;tt<9;tt++){const Tt=tt/9*Math.PI*2+tt%3*.3,ie=.28+tt*5%4*.045,ne=new g(new Xt(ie,8,6),wt(X[tt%4]));ne.position.set(A+Math.cos(Tt)*.22,1.05+tt*3%5*.055,S+Math.sin(Tt)*.22),ne.scale.set(1,.72,1),ne.rotation.set(.4*Math.sin(Tt),Tt,.3*Math.cos(Tt)),ne.castShadow=!0,i.add(ne)}});const It=wt(11036490),vt=wt(5208644);wt(11023710);const ft=(A,S,F=1)=>{const X=new Yt;X.position.set(A,0,S);const tt=new g(new st(.42*F,.3*F,.72*F,12),It);tt.position.y=.36*F,tt.castShadow=!0,X.add(tt);const Tt=[4156216,4880962,3498031];for(let ne=0;ne<11;ne++){const zt=new g(new Xt(.22*F,8,6),wt(Tt[ne%3])),he=ne/11*Math.PI*2+ne%4*.2,nn=(.78+ne*7%6/10*.5)*F;zt.position.set(Math.cos(he)*(.16+ne*3%5/40)*F,nn,Math.sin(he)*(.16+ne*5%5/40)*F),zt.scale.set(1,.55,.8),zt.rotation.set(.5*Math.sin(he),-he,.4*Math.cos(he)),zt.castShadow=!0,X.add(zt)}for(let ne=0;ne<3;ne++){const zt=new g(new Xt(.2*F,8,6),vt),he=ne/3*Math.PI*2+.6;zt.position.set(Math.cos(he)*.13*F,(1.05+ne%2*.14)*F,Math.sin(he)*.13*F),zt.scale.set(1,.75,1),X.add(zt)}i.add(X);const ie=e(A,S);t(ie.x,ie.z,.9*F,.9*F)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([A,S,F])=>ft(A,S,F));const Pt=13877408,At=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([A,S])=>{const F=new Yt;F.position.set(A,0,S),F.rotation.y=-.06;const X=nt(.76,.09,2,At);X.position.y=.34,F.add(X);const tt=nt(.66,.1,1.3,Pt,{roughness:.95});tt.position.set(0,.44,.32),F.add(tt);const Tt=nt(.66,.1,.82,Pt,{roughness:.95});Tt.position.set(0,.66,-.66),Tt.rotation.x=.62,F.add(Tt),[-1,1].forEach(ie=>{const ne=nt(.06,.06,2,At);ne.position.set(ie*.36,.44,0),F.add(ne)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([ie,ne])=>{const zt=nt(.07,.34,.07,At);zt.position.set(ie,.17,ne),F.add(zt)}),i.add(F)});const Kt=8,pe=r-15,$={uA:.4362,uB:1,vA:.5166,vB:1},ht=Kt*2*($.vB-$.vA)*1024/(($.uB-$.uA)*1536),bt={x0:-5.23,x1:-3.47,top:2.9},it=new $a().load("/emy-world-3d/art/villa_courtyard.webp");it.colorSpace=ve,it.wrapS=it.wrapT=jn,((A,S,F,X,tt,Tt,ie,ne,zt,he,nn,Qe,xn)=>{const Oi=Yn=>ie+(Yn-S)/(F-S)*(ne-ie),xd=Yn=>zt+Yn/X*(he-zt),ma=(Yn,Bi,Ao,dc,hc,ga,Yp,Z2,K2,J2)=>{const $p=new be(Bi-Yn,dc-Ao);let _a;if(J2)_a=new g($p,b),_a.rotation.y=Math.PI;else{const rr=A.clone();rr.needsUpdate=!0,rr.wrapS=rr.wrapT=jn,rr.repeat.set(ga-hc,Z2-Yp),rr.offset.set(hc,Yp),_a=new g($p,new ee({map:rr,toneMapped:!1}))}_a.position.set((Yn+Bi)/2,(Ao+dc)/2,K2),i.add(_a)};[!1,!0].forEach(Yn=>{const Bi=Yn?tt-Tt:tt;ma(S,nn,0,X,ie,Oi(nn),zt,he,Bi,Yn),ma(Qe,F,0,X,Oi(Qe),ne,zt,he,Bi,Yn),ma(nn,Qe,xn,X,Oi(nn),Oi(Qe),xd(xn),he,Bi,Yn)});const qp=(Yn,Bi,Ao,dc,hc)=>{const ga=new g(new be(Yn,Bi),b);ga.rotation.y=hc,ga.position.set(Ao,dc,tt-Tt/2),i.add(ga)};qp(Tt,xn,nn,xn/2,Math.PI/2),qp(Tt,xn,Qe,xn/2,-Math.PI/2);const vd=new g(new be(Qe-nn,Tt),b);vd.rotation.x=Math.PI/2,vd.position.set((nn+Qe)/2,xn,tt-Tt/2),i.add(vd),[[S,nn],[Qe,F]].forEach(([Yn,Bi])=>{const Ao=e((Yn+Bi)/2,tt-Tt/2);t(Ao.x,Ao.z,Bi-Yn,Tt+.2)})})(it,-Kt,Kt,ht,r,.4,$.uA,$.uB,$.vA,$.vB,bt.x0,bt.x1,bt.top);const qt=-Kt,le=.6,te=-14,de=-7,on=(A,S,F,X)=>{const tt=nt(Kt*2+F,S,r+.35-de+F/2,X);tt.position.set(0,A,(r+.35+de)/2+F/4),i.add(tt);const Tt=nt(Kt-le+F/2,S,de-te+.35+F/2,X);Tt.position.set((le+Kt)/2+F/4,A,(de+te-.35)/2),i.add(Tt)};on(ht+.15,.35,0,10125148),on(ht-.25,.4,.1,15259828);const je=nt(Kt*2-.4,.2,1.8,14205856);je.position.set(0,.1,r+.9),je.receiveShadow=!0,i.add(je),[-1,1].forEach(A=>{const S=nt(.14,bt.top,.56,12559484);S.position.set(A<0?bt.x0+.07:bt.x1-.07,bt.top/2,r-.2),i.add(S)});const Hn=nt(bt.x1-bt.x0,.16,.56,12559484);Hn.position.set((bt.x0+bt.x1)/2,bt.top-.08,r-.2),i.add(Hn);const Xe=bt.x1-bt.x0-.14,rn=bt.top-.26,Dn=.07,Ci=6965803,He=9069112,Tn={roughness:.32,metalness:.72},Fe=new Yt;Fe.position.set(bt.x0+.07,.02,r-.12),Fe.rotation.y=-1.02;const qn=nt(Xe,rn,Dn,Ci,{roughness:.74});qn.position.set(-Xe/2,rn/2,0),Fe.add(qn),[[Xe*.6,rn*.3,-Xe/2,rn*.3],[Xe*.6,rn*.4,-Xe/2,rn*.72]].forEach(([A,S,F,X])=>{[-1,1].forEach(tt=>{const Tt=nt(A,S,.022,He,{roughness:.8});Tt.position.set(F,X,tt*(Dn/2+.004)),Fe.add(Tt)})}),[-1,1].forEach(A=>{const S=A*(Dn/2+.008),F=10516549;[-1,1].forEach(X=>{const tt=nt(.075,rn,.016,F);tt.position.set(X<0?-.037:-1.5830000000000002,rn/2,S),Fe.add(tt)}),[.06,rn*.52,rn-.05].forEach(X=>{const tt=nt(Xe,.07,.016,F);tt.position.set(-Xe/2,X,S),Fe.add(tt)})});const Re=nt(.014,rn-.06,Dn+.02,11569746);Re.position.set(-Xe,rn/2,0),Fe.add(Re),[-1,1].forEach(A=>{const S=nt(.1,.24,.014,11569982,Tn);S.position.set(-1.4700000000000002,1.04,A*(Dn/2+.018)),Fe.add(S);const F=nt(.13,.032,.032,11569982,Tn);F.position.set(-1.4100000000000001,1.04,A*(Dn/2+.048)),Fe.add(F)}),i.add(Fe);const Pe=(bt.x0+bt.x1)/2,Oe=new Te(16770236,42,24,2);Oe.position.set(Pe,4.2,r+6),i.add(Oe);const Ie=new Te(16767398,12,18,2);Ie.position.set(Pe,1.9,r+3.2),i.add(Ie);const R=new Te(16765602,3,9,2);R.position.set(Pe,2.6,r-2.2),i.add(R);const z=Kt,K=pe,et=r,q=3.9,Mt=.35;if(n){const A=e(-z,K),S=e(z,et);n(Math.min(A.x,S.x),Math.max(A.x,S.x),Math.min(A.z,S.z),Math.max(A.z,S.z),3.9)}const Ht=(()=>{const A=document.createElement("canvas");A.width=A.height=512;const S=A.getContext("2d"),F=7,X=512/F;for(let Tt=0;Tt<F;Tt++){const ie=.88+Math.random()*.24;S.fillStyle=`rgb(${Math.round(150*ie)},${Math.round(104*ie)},${Math.round(66*ie)})`,S.fillRect(0,Tt*X,512,X);for(let ne=0;ne<26;ne++){S.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,S.lineWidth=1;const zt=Tt*X+Math.random()*X;S.beginPath(),S.moveTo(0,zt);for(let he=0;he<=512;he+=32)S.lineTo(he,zt+Math.sin(he*.014+Tt*2)*1.6);S.stroke()}S.fillStyle="rgba(58,36,20,0.5)",S.fillRect(Tt*.29%1*512,Tt*X,2,X),S.fillStyle="rgba(52,32,18,0.45)",S.fillRect(0,Tt*X,512,2)}const tt=new tn(A);return tt.colorSpace=ve,tt.wrapS=tt.wrapT=Ye,tt.repeat.set(z*2/1.4,(et-K)/3),tt})(),$t=new g(new U(z*2,.2,et-K),new Zt({map:Ht,roughness:.72}));$t.position.set(0,.1,(et+K)/2-.3),$t.receiveShadow=!0,i.add($t);const Jt=(()=>{const A=document.createElement("canvas");A.width=A.height=256;const S=A.getContext("2d"),F=S.createRadialGradient(128,128,10,128,128,176);F.addColorStop(0,"#efe0c2"),F.addColorStop(.55,"#d9c6a4"),F.addColorStop(1,"#b39a78"),S.fillStyle=F,S.fillRect(0,0,256,256);const X=new tn(A);return X.colorSpace=ve,X})(),ae=new Zt({map:Jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),ue=(et+K)/2-.45+(et-K-.9)/2,re=(et+K)/2-.45-(et-K-.9)/2,Me=6.5,Ae=-1.9,Ve=-6.6,Vn=(A,S,F,X)=>{const tt=new g(new U(S-A,.24,F-X),ae);tt.position.set((A+S)/2,q,(F+X)/2),i.add(tt)};Vn(-z-.2,Me,ue,re),Vn(Me,z+.2,ue,Ae),Vn(Me,z+.2,Ve,re);const Le=et-K,se=(et+K)/2,cn=a1().clone();cn.needsUpdate=!0,cn.wrapS=cn.wrapT=Ye,cn.repeat.set(1.1,.9);const xe=new Zt({map:cn,bumpMap:cn,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(A=>{const S=new g(new U(Mt,ht,Le),xe);S.position.set(A*z,ht/2,se),S.receiveShadow=!0,i.add(S);const F=e(A*z,se);t(F.x,F.z,Mt+.1,Le)});const _n=5.7,ti=1.4,fn=2.3,Kr=_n-ti/2,dn=_n+ti/2;for(const[A,S]of[[-z,Kr],[dn,z]]){const F=S-A,X=new g(new U(F,ht,Mt),xe);X.position.set((A+S)/2,ht/2,K),X.receiveShadow=!0,i.add(X);const tt=e((A+S)/2,K);t(tt.x,tt.z,F,Mt+.1)}const Pi=new g(new U(ti,ht-fn,Mt),xe);Pi.position.set(_n,(ht+fn)/2,K),Pi.receiveShadow=!0,i.add(Pi);const Jo=wt(13349261,{roughness:.95});[-1,1].forEach(A=>{const S=new g(new U(.05,fn,Mt+.04),Jo);S.position.set(_n+A*(ti/2-.025),fn/2,K),i.add(S)});const ei=new g(new U(ti,.05,Mt+.04),Jo);ei.position.set(_n,fn-.025,K),i.add(ei);const jo=wt(7031342,{roughness:.7});[-1,1].forEach(A=>{const S=new g(new U(.09,fn+.09,.06),jo);S.position.set(_n+A*(ti/2+.045),(fn+.09)/2,K+Mt/2+.03),i.add(S)});const ec=new g(new U(ti+.18,.09,.06),jo);ec.position.set(_n,fn+.045,K+Mt/2+.03),i.add(ec);const Jr=new g(new U(ti+.1,.03,Mt+.16),wt(9069112,{roughness:.6}));Jr.position.set(_n,.215,K),i.add(Jr);const ts=2.6,zs=1.7,ks=1.9,jr=new Zt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Nu=new g(new U(.06,zs,ts),jr);Nu.position.set(-z+.235,ks,1.2),i.add(Nu),[-1,1].forEach(A=>{const S=nt(.1,zs,.1,12559484);S.position.set(-z+.26,ks,1.2+A*ts/2),i.add(S)});const Fu=nt(.28,.09,ts+.3,15919314);Fu.position.set(-z+.16,ks-zs/2-.05,1.2),i.add(Fu);const Pl=(()=>{const A=document.createElement("canvas");A.width=512,A.height=336;const S=A.getContext("2d"),F=S.createLinearGradient(0,0,0,150);F.addColorStop(0,"#efb768"),F.addColorStop(.55,"#f6cf95"),F.addColorStop(1,"#f3d6a6"),S.fillStyle=F,S.fillRect(0,0,512,150),S.fillStyle="#c8a678",S.fillRect(0,132,512,34),S.fillStyle="#a98a60",S.fillRect(0,162,512,6);for(let zt=0;zt<30;zt++){const he=zt*43%540-14,nn=120+zt*31%18;S.fillStyle="rgba(112,142,92,0.75)",S.beginPath(),S.ellipse(he,nn,30+zt%3*10,14+zt%4*4,0,0,Math.PI*2),S.fill()}for(let zt=0;zt<22;zt++){const he=zt*61%560-24,nn=150+zt*47%22;S.fillStyle=zt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",S.beginPath(),S.ellipse(he,nn,34+zt%4*9,17+zt%3*5,0,0,Math.PI*2),S.fill()}S.strokeStyle="rgba(226,214,150,0.45)",S.lineWidth=3,S.beginPath(),S.moveTo(0,152);for(let zt=0;zt<=512;zt+=32)S.lineTo(zt,150+Math.sin(zt*.05)*5);S.stroke(),S.fillStyle="#d9c9a6",S.fillRect(0,176,512,10);const X=S.createLinearGradient(0,186,0,336);X.addColorStop(0,"#7fb0a8"),X.addColorStop(.5,"#5e9490"),X.addColorStop(1,"#3d6f74"),S.fillStyle=X,S.fillRect(0,186,512,150);const tt=S.createLinearGradient(0,186,0,280);tt.addColorStop(0,"rgba(247,214,164,0.45)"),tt.addColorStop(1,"rgba(247,214,164,0)"),S.fillStyle=tt,S.fillRect(0,186,512,94);for(let zt=0;zt<9;zt++){const he=196+zt*15,nn=.3-zt*.022;for(let Qe=0;Qe<7;Qe++){const xn=26+zt*6,Oi=(Qe*79+zt*37)%512-20;S.fillStyle=`rgba(250,240,220,${nn})`,S.fillRect(Oi,he+Qe*13%7,xn,2+zt*.4)}}const Tt=S.createLinearGradient(0,0,512,0);Tt.addColorStop(0,"rgba(40,26,14,0.34)"),Tt.addColorStop(.14,"rgba(40,26,14,0)"),Tt.addColorStop(.86,"rgba(40,26,14,0)"),Tt.addColorStop(1,"rgba(40,26,14,0.34)"),S.fillStyle=Tt,S.fillRect(0,0,512,336);const ie=S.createLinearGradient(0,0,0,336);ie.addColorStop(0,"rgba(40,26,14,0.30)"),ie.addColorStop(.18,"rgba(40,26,14,0)"),ie.addColorStop(.84,"rgba(40,26,14,0)"),ie.addColorStop(1,"rgba(40,26,14,0.28)"),S.fillStyle=ie,S.fillRect(0,0,512,336);const ne=new tn(A);return ne.colorSpace=ve,ne})(),Il=new g(new be(ts,zs),new ee({map:Pl}));Il.rotation.y=Math.PI/2,Il.position.set(-z+.215,ks,1.2),i.add(Il),[[0,zs/2+.05,ts+.3,.1],[0,-zs/2-.05,ts+.3,.1]].forEach(([A,S,F,X])=>{const tt=nt(.12,X,F,12559484);tt.position.set(-z+.25,ks+A,1.2+S),i.add(tt)}),[-1,1].forEach(A=>{const S=nt(.12,zs+.2,.1,12559484);S.position.set(-z+.25,ks,1.2+A*(ts/2+.05)),i.add(S)});const Ou=nt(.08,.07,ts,12559484);Ou.position.set(-z+.265,ks+zs/2-.22,1.2),i.add(Ou);const Bu=new g(new U(.05,.04,.12),wt(12163672,{metalness:.25,roughness:.55}));Bu.position.set(-z+.25,ks-.1,1.2),i.add(Bu);const zu=(A,S,F,X,tt)=>{const Tt=new g(new be(F,X),new ee({map:Pl}));Tt.rotation.y=A>0?Math.PI/2:-Math.PI/2,Tt.position.set(A*(-z+.215),tt,S),i.add(Tt);const ie=new g(new U(.05,X,F),jr);ie.position.set(A*(-z+.235),tt,S),i.add(ie),[-1,1].forEach(zt=>{const he=nt(.12,X+.2,.1,12559484);he.position.set(A*(-z+.25),tt,S+zt*(F/2+.05)),i.add(he)}),[-1,1].forEach(zt=>{const he=nt(.12,.1,F+.3,12559484);he.position.set(A*(-z+.25),tt+zt*(X/2+.05),S),i.add(he)});const ne=nt(.3,.09,F+.3,15919314);ne.position.set(A*(-z+.16),tt-X/2-.05,S),i.add(ne)},U2=(()=>{const F=document.createElement("canvas");F.width=768,F.height=512;const X=F.getContext("2d"),tt=X.createLinearGradient(0,0,0,512*.72);tt.addColorStop(0,"#8c5f74"),tt.addColorStop(.42,"#e08a4e"),tt.addColorStop(.72,"#f6c884"),tt.addColorStop(1,"#f3d9a8"),X.fillStyle=tt,X.fillRect(0,0,768,512*.72);const Tt=X.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Tt.addColorStop(0,"rgba(255,244,208,0.95)"),Tt.addColorStop(.25,"rgba(255,206,130,0.55)"),Tt.addColorStop(1,"rgba(255,190,120,0)"),X.fillStyle=Tt,X.fillRect(0,0,768,512),X.fillStyle="rgba(126,86,84,0.55)",X.beginPath(),X.moveTo(0,512*.7);for(let zt=0;zt<=768;zt+=24)X.lineTo(zt,512*.7-Math.sin(zt*.006)*26-Math.sin(zt*.017)*12);X.lineTo(768,512),X.lineTo(0,512),X.closePath(),X.fill(),X.fillStyle="#6f5a44",X.fillRect(0,512*.78,768,512*.22);const ie=X.createLinearGradient(0,512*.78,0,512);ie.addColorStop(0,"rgba(240,196,132,0.85)"),ie.addColorStop(1,"rgba(150,120,96,0.6)"),X.fillStyle=ie,X.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([zt,he])=>{const nn=768*zt,Qe=512*.79;X.strokeStyle="#4a3524",X.lineWidth=5*he,X.beginPath(),X.moveTo(nn,Qe),X.quadraticCurveTo(nn+8*he,Qe-90*he,nn+2*he,Qe-170*he),X.stroke();for(let xn=0;xn<7;xn++){const Oi=-Math.PI*.9+xn/6*Math.PI*1.8,xd=nn+2*he+Math.cos(Oi)*70*he,ma=Qe-170*he+Math.sin(Oi)*46*he+26*he;X.strokeStyle="#3f5b3a",X.lineWidth=3*he,X.beginPath(),X.moveTo(nn+2*he,Qe-170*he),X.quadraticCurveTo(nn+Math.cos(Oi)*40*he,Qe-180*he+Math.sin(Oi)*24*he,xd,ma),X.stroke()}});const ne=new tn(F);return ne.colorSpace=ve,ne})(),Qo=2.9,Qr=Qo*512/768,ku=new g(new be(Qo,Qr),new Zt({map:U2,roughness:.9,metalness:0}));ku.position.set(0,2.15,K+.2),i.add(ku);const N2=wt(7031342);[[0,Qr/2+.07,Qo+.3,.14],[0,-Qr/2-.07,Qo+.3,.14],[Qo/2+.07,0,.14,Qr+.28],[-Qo/2-.07,0,.14,Qr+.28]].forEach(([A,S,F,X])=>{const tt=new g(new U(F,X,.1),N2);tt.position.set(A,2.15+S,K+.22),i.add(tt)});const yo=new Yt;yo.position.set(0,0,K+.55);const Hu=nt(2.6,.82,.62,7031342);Hu.position.y=.55,yo.add(Hu);const Vu=nt(2.72,.07,.68,8215096);Vu.position.y=.99,yo.add(Vu),[-1,1].forEach(A=>{const S=new g(new Xt(.045,8,6),wt(12163672,{metalness:.25,roughness:.55}));S.position.set(A*.32,.6,.33),yo.add(S)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([A,S,F])=>{const X=nt(.1,F,.22,S);X.position.set(A,1.06+F/2,0),yo.add(X)});const Gu=new g(new st(.13,.09,.34,10),wt(10465448,{roughness:.5}));Gu.position.set(.25,1.2,0),yo.add(Gu),i.add(yo);const Wu=e(0,K+.55);t(Wu.x,Wu.z,2.7,.7);const xi=new Yt;xi.position.set(.4,0,-4.6);const Ll=13208212,Xu=nt(3.4,.5,1.1,Ll);Xu.position.y=.45,xi.add(Xu);const qu=nt(3.4,1.05,.3,Ll);qu.position.set(0,1.02,-.4),xi.add(qu),[-.82,.82].forEach(A=>{const S=nt(1.5,.72,.2,14262438);S.position.set(A,1.02,-.24),S.rotation.x=-.06,xi.add(S)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([A,S])=>{const F=nt(.44,.44,.16,S);F.position.set(A,.86,-.1),F.rotation.z=.12*Math.sign(A),xi.add(F)}),wt(12090243),[-.82,.82].forEach(A=>{const S=nt(1.52,.16,1,14262438);S.position.set(A,.76,.02),xi.add(S),[[0,.505],[0,-.505]].forEach(([,F])=>{const X=nt(1.52,.018,.018,12090243);X.position.set(A,.845,.02+F),xi.add(X)}),[-.76,.76].forEach(F=>{const X=nt(.018,.018,1,12090243);X.position.set(A+F,.845,.02),xi.add(X)})}),[-1,1].forEach(A=>{const S=nt(.32,.74,1.1,Ll);S.position.set(A*1.65,.7,0);const F=nt(.38,.1,1.16,14262438);F.position.set(A*1.65,1.06,0),xi.add(F),xi.add(S);const X=nt(.7,.18,.8,15255236);X.position.set(A*.75,.78,.05),xi.add(X)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([A,S])=>{const F=nt(.12,.2,.12,5914406);F.position.set(A,.1,S),xi.add(F)}),i.add(xi);const F2=(()=>{const A=document.createElement("canvas");A.width=384,A.height=256;const S=A.getContext("2d");S.fillStyle="#8a3a3a",S.fillRect(0,0,384,256),S.fillStyle="#2f5a6a",S.fillRect(0,0,384,26),S.fillRect(0,230,384,26),S.fillStyle="#d8b878",S.fillRect(0,26,384,5),S.fillRect(0,225,384,5);for(let X=0;X<5;X++){const tt=44+X*74;S.beginPath(),S.moveTo(tt,128),S.lineTo(tt+26,92),S.lineTo(tt+52,128),S.lineTo(tt+26,164),S.closePath(),S.fill(),S.fillStyle="#8a3a3a",S.beginPath(),S.moveTo(tt+13,128),S.lineTo(tt+26,110),S.lineTo(tt+39,128),S.lineTo(tt+26,146),S.closePath(),S.fill(),S.fillStyle="#d8b878"}for(let X=0;X<2600;X++)S.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,S.fillRect(Math.random()*384,Math.random()*256,2,1);const F=new tn(A);return F.colorSpace=ve,F})(),Yu=new g(new U(5.4,.05,3.6),new Zt({map:F2,roughness:.95}));Yu.position.set(0,.245,-2.4),i.add(Yu);const $u=new g(new U(5.52,.03,3.72),wt(7286575));$u.position.set(0,.225,-2.4),i.add($u);const nc=wt(15524038);[[0,z-.19,z*2,.06],[0,-z+.19,z*2,.06]].forEach(([A,S,F,X])=>{const tt=new g(new U(F,.14,X),nc);tt.position.set(A,.24,S),i.add(tt)}),[-1,1].forEach(A=>{const S=new g(new U(.06,.14,et-K-.4),nc);S.position.set(A*(z-.19),.24,se),i.add(S)});const O2=wt(14272932);[-1,1].forEach(A=>{const S=new g(new U(.14,2.5,.6),O2);S.position.set(-z+.32,1.55,1.2+A*(ts/2+.28)),i.add(S)});const Dl=new g(new st(.035,.035,ts+1.5,8),wt(7031342));Dl.rotation.x=Math.PI/2,Dl.position.set(-z+.32,2.88,1.2),i.add(Dl);const tr=new Yt;tr.position.set(0,0,-2.2);const Zu=nt(1.8,.08,.95,8017462);Zu.position.y=.44,tr.add(Zu),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([A,S])=>{const F=nt(.08,.42,.08,5914406);F.position.set(A,.21,S),tr.add(F)});const Ul=nt(.42,.05,.3,3829642);Ul.position.set(-.35,.5,.05),Ul.rotation.y=.2,tr.add(Ul);const Ku=new g(new st(.17,.1,.09,12),wt(13214812,{metalness:.6,roughness:.4}));Ku.position.set(.4,.51,-.05),tr.add(Ku),i.add(tr);const Nl=K+.9,Ju=c1(-z+.9,Nl,2.1);Ju.position.set(-z+.95,.2,Nl),i.add(Ju);const ju=new g(new st(.42,.32,.62,12),wt(11036490));ju.position.set(-z+.95,.51,Nl),i.add(ju);const ta=new Yt;ta.position.set(z-.55,0,-3.2),[-1.4,0,1.4].forEach(A=>{const S=nt(.35,2,.08,7031342);S.position.set(0,1,A),ta.add(S)}),[.6,1.2,1.8].forEach(A=>{const S=nt(.42,.07,3,8018488);S.position.set(0,A,0),ta.add(S)}),[3829642,9058890,14203e3,4880962].forEach((A,S)=>{const F=nt(.26,.3,.2,A);F.position.set(0,.78+S%2*.6,-1.2+S*.6),ta.add(F)}),i.add(ta);const Qu=e(z-.55,-3.2);t(Qu.x,Qu.z,.5,3);const B2=8017203,ea=6045478,z2=(()=>{const A=document.createElement("canvas");A.width=256,A.height=256;const S=A.getContext("2d");S.fillStyle="#8a6238",S.fillRect(0,0,256,256);for(let X=0;X<90;X++){const tt=Math.random()*256;S.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,S.lineWidth=.6+Math.random()*1.6,S.beginPath(),S.moveTo(0,tt);for(let Tt=0;Tt<=256;Tt+=24)S.lineTo(Tt,tt+Math.sin(Tt*.03+X)*2.4);S.stroke()}for(let X=0;X<5;X++){const tt=Math.random()*256;S.strokeStyle="rgba(60,36,18,0.18)",S.lineWidth=2,S.beginPath(),S.moveTo(tt,0);for(let Tt=0;Tt<=256;Tt+=24)S.lineTo(tt+Math.sin(Tt*.04+X)*3,Tt);S.stroke()}const F=new tn(A);return F.colorSpace=ve,F.wrapS=F.wrapT=Ye,F})(),k2=new Zt({color:16777215,map:z2,roughness:.62}),ni=new Yt;ni.position.set(-z+1.1,0,1.2);const ic=new g(new U(1.18,.055,1.9),k2);ic.position.y=.76,ic.castShadow=!0,ic.receiveShadow=!0,ni.add(ic);const t0=new g(new U(1.24,.03,1.96),wt(ea,{roughness:.7}));t0.position.y=.727,ni.add(t0);const e0=nt(.05,.11,1.86,ea);e0.position.set(.575,.665,0),ni.add(e0),[-1,1].forEach(A=>{const S=nt(1.14,.11,.05,ea);S.position.set(0,.665,A*.905),ni.add(S)});const n0=nt(.04,.15,.62,B2);n0.position.set(.6,.66,.34),ni.add(n0);const i0=new g(new Xt(.016,12,10),wt(11569982,{metalness:.72,roughness:.3}));i0.position.set(.635,.66,.34),ni.add(i0),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([A,S])=>{const F=nt(.065,.7,.065,ea);F.position.set(A,.35,S),ni.add(F);const X=nt(.085,.05,.085,ea);X.position.set(A,.025,S),ni.add(X)});const Fl=nt(.24,.035,.32,9383724);Fl.position.set(-.05,.805,-.52),Fl.rotation.y=.18,ni.add(Fl);const Ol=nt(.22,.03,.3,3099243);Ol.position.set(-.03,.838,-.5),Ol.rotation.y=-.12,ni.add(Ol);const s0=new g(new st(.075,.09,.03,16),wt(11569982,{metalness:.7,roughness:.35}));s0.position.set(-.28,.8,.55),ni.add(s0);const o0=new g(new st(.012,.014,.34,10),wt(11569982,{metalness:.7,roughness:.35}));o0.position.set(-.28,.98,.55),ni.add(o0);const Bl=new g(new Cn(.15,.16,18,1,!0),wt(3104082,{roughness:.8,side:Ce}));Bl.position.set(-.28,1.2,.55),Bl.rotation.x=Math.PI,ni.add(Bl),i.add(ni);const r0=e(-z+1.1,1.2);t(r0.x,r0.z,1.3,2.1);const Mo=new Yt;Mo.position.set(-z+2.15,0,1.2),Mo.rotation.y=-Math.PI/2;const a0=nt(.44,.05,.42,7031342);a0.position.y=.45,Mo.add(a0),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([A,S])=>{const F=nt(.045,.45,.045,6045478);F.position.set(A,.225,S),Mo.add(F)}),[-1,1].forEach(A=>{const S=nt(.045,.55,.045,6045478);S.position.set(A*.19,.72,-.185),Mo.add(S)}),[.86,1.02].forEach((A,S)=>{const F=nt(.34,S===0?.09:.07,.03,7031342);F.position.set(0,A,-.185),Mo.add(F)}),i.add(Mo);const c0=e(-z+2.15,1.2);t(c0.x,c0.z,.6,.6);const So=new Yt;So.position.set(z-.66,0,1.9);const l0=11043663,d0=nt(.08,2.2,1.7,7032624);d0.position.set(.21,1.1,0),So.add(d0),[-1,1].forEach(A=>{const S=nt(.5,2.2,.06,l0);S.position.set(0,1.1,A*.82),So.add(S)}),[.04,2.16].forEach(A=>{const S=nt(.5,.08,1.7,l0);S.position.set(0,A,0),So.add(S)});const h0=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let A=0;A<4;A++){const S=.42+A*.52,F=nt(.46,.05,1.6,9399362);F.position.set(0,S,0),So.add(F);let X=-.66,tt=0;for(;X<.6;){const Tt=.26+(A*7+tt*3)%5*.03,ie=.06+(A+tt)%3*.02,ne=nt(.26,Tt,ie,h0[(A*3+tt)%h0.length]);ne.position.set(-.07,S+.03+Tt/2,X+ie/2),So.add(ne),X+=ie+.02,tt+=1}}i.add(So);const u0=e(z-.66,1.9);t(u0.x,u0.z,.6,1.8);const bo=new Yt;bo.position.set(z-.95,.2,3.6);const f0=new g(new st(.26,.19,.42,14),wt(11565650));f0.position.y=.21,bo.add(f0);const p0=new g(new st(.28,.27,.06,14),wt(10250821));p0.position.y=.42,bo.add(p0);const m0=new g(new st(.24,.24,.04,12),wt(4863526));m0.position.y=.43,bo.add(m0);const H2=[4156218,4880962,3498031],V2=new Xt(1,8,6);for(let A=0;A<16;A++){const S=A/16*Math.PI*2+A%3*.2,F=.55+A*7%10/10*.75,X=new g(V2,wt(H2[A%3]));X.scale.set(.1,.03,.19),X.position.set(Math.cos(S)*(.1+A*3%7/20),F,Math.sin(S)*(.1+A*5%7/20)),X.rotation.set(.5*Math.sin(S),-S,.35),X.castShadow=!0,bo.add(X)}const g0=new g(new st(.035,.05,.9,6),wt(5925690));g0.position.y=.85,bo.add(g0),i.add(bo);const Hs=new Yt;Hs.position.set(3.5,0,-1.4),Hs.rotation.y=-1.9;const _0=nt(.95,.42,.9,3103338);_0.position.y=.46,Hs.add(_0);const zl=nt(.95,.85,.22,3103338);zl.position.set(0,.92,-.36),zl.rotation.x=-.1,Hs.add(zl),[-1,1].forEach(A=>{const S=nt(.18,.3,.9,3103338);S.position.set(A*.47,.66,0),Hs.add(S)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([A,S])=>{const F=nt(.09,.26,.09,5914406);F.position.set(A,.13,S),Hs.add(F)});const kl=nt(.4,.4,.14,14203e3);kl.position.set(.1,.78,-.18),kl.rotation.z=.16,Hs.add(kl),i.add(Hs);const x0=e(3.5,-1.4);t(x0.x,x0.z,1,1);const er=new Yt;er.position.set(3.6,0,-2.6);const v0=new g(new st(.38,.38,.06,16),wt(8215096));v0.position.y=.56,er.add(v0);const w0=new g(new st(.06,.08,.56,10),wt(5914406));w0.position.y=.28,er.add(w0);const y0=new g(new st(.26,.3,.05,12),wt(5914406));y0.position.y=.03,er.add(y0);const M0=new g(new st(.07,.06,.11,10),wt(15261128));M0.position.set(.12,.65,.05),er.add(M0),i.add(er);const S0=new g(new st(.22,.28,.06,12),wt(12163672,{metalness:.25,roughness:.55}));S0.position.set(2.9,.24,-4.9),i.add(S0);const b0=new g(new st(.04,.04,1.5,8),wt(12163672,{metalness:.25,roughness:.55}));b0.position.set(2.9,1,-4.9),i.add(b0);const G2=wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.28,roughness:.95}),E0=new g(new st(.27,.42,.36,24,1,!0),G2);E0.position.set(2.9,1.85,-4.9),i.add(E0);const Hl=new g(new kn(.27,.012,6,24),wt(12163672,{metalness:.25,roughness:.55}));Hl.rotation.x=Math.PI/2,Hl.position.set(2.9,2.03,-4.9),i.add(Hl);const Vl=new g(new kn(.42,.012,6,28),wt(12163672,{metalness:.25,roughness:.55}));Vl.rotation.x=Math.PI/2,Vl.position.set(2.9,1.67,-4.9),i.add(Vl);const T0=new g(new Xt(.07,10,8),new Zt({color:16774096,emissive:16764810,emissiveIntensity:.85}));T0.position.set(2.9,1.78,-4.9),i.add(T0);const A0=new Te(16763274,9,9,2);A0.position.set(2.9,1.8,-4.9),i.add(A0);const es=new Yt,Gl=q-.62;es.position.set(0,Gl,-1.6);const sc=3813416,R0=new g(new st(.11,.14,.07,12),wt(sc));R0.position.y=q-.16-Gl,es.add(R0);const C0=new g(new st(.028,.028,.42,8),wt(sc));C0.position.y=q-.36-Gl,es.add(C0);const P0=new g(new st(.135,.115,.2,16),wt(sc));P0.position.y=0,es.add(P0);const I0=new g(new st(.06,.1,.06,14),wt(sc));I0.position.y=-.13,es.add(I0);for(let A=0;A<4;A++){const S=A/4*Math.PI*2,F=nt(.24,.022,.05,4864556);F.position.set(Math.cos(S)*.2,-.04,Math.sin(S)*.2),F.rotation.y=-S,es.add(F);const X=nt(.86,.024,.2,8017462);X.position.set(Math.cos(S)*.66,-.04,Math.sin(S)*.66),X.rotation.y=-S,X.rotation.z=.08,es.add(X)}const Wl=new g(new Xt(.11,14,10),new Zt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));Wl.position.y=-.2,Wl.scale.set(1,.8,1),es.add(Wl),i.add(es);const Xl=new Te(16768176,19,13,2);Xl.position.set(0,q-.5,.5),i.add(Xl);const L0=new g(new st(.3,.22,.14,12),wt(3813416));L0.position.set(0,q-.55,.5),i.add(L0);const na=wt(15260866,{roughness:.92});[-1,1].forEach(A=>{const S=new g(new U(.14,.16,et-K-.1),na);S.position.set(A*(z-.07),q-.22,se),i.add(S)}),[K+.07,et-.07].forEach(A=>{const S=new g(new U(z*2-.1,.16,.14),na);S.position.set(0,q-.22,A),i.add(S)});const D0=new g(new st(.42,.46,.06,20),na);D0.position.set(0,q-.145,.5),i.add(D0);const U0=(A,S,F)=>{const X=document.createElement("canvas");X.width=160,X.height=210;const tt=X.getContext("2d"),Tt=tt.createLinearGradient(0,0,0,150);Tt.addColorStop(0,A),Tt.addColorStop(1,S),tt.fillStyle=Tt,tt.fillRect(0,0,160,150),tt.fillStyle="rgba(255,238,200,0.85)",tt.beginPath(),tt.arc(104,96,15,0,Math.PI*2),tt.fill(),tt.fillStyle=F,tt.beginPath(),tt.moveTo(0,150),tt.bezierCurveTo(40,132,92,156,160,138),tt.lineTo(160,210),tt.lineTo(0,210),tt.closePath(),tt.fill(),tt.fillStyle="rgba(60,40,24,0.55)",tt.beginPath(),tt.moveTo(0,168),tt.bezierCurveTo(50,158,100,178,160,164),tt.lineTo(160,210),tt.lineTo(0,210),tt.closePath(),tt.fill(),tt.strokeStyle="rgba(48,32,20,0.8)",tt.lineWidth=3,tt.beginPath(),tt.moveTo(44,168),tt.quadraticCurveTo(40,140,46,122),tt.stroke(),tt.lineWidth=2;for(let ne=0;ne<6;ne++){const zt=-.35-ne*.42;tt.beginPath(),tt.moveTo(46,122),tt.quadraticCurveTo(46+Math.cos(zt)*16,122+Math.sin(zt)*16,46+Math.cos(zt)*26,122+Math.sin(zt)*26+7),tt.stroke()}const ie=new tn(X);return ie.colorSpace=ve,ie};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([A,S,F,X,tt])=>{const Tt=.9*S,ie=1.18*S,ne=new g(new U(Tt,ie,.06),wt(11569982,{metalness:.45,roughness:.45}));ne.position.set(A,2.12,K+.21),i.add(ne);const zt=new g(new be(Tt-.14,ie-.14),new Zt({map:U0(F,X,tt),roughness:.9}));zt.position.set(A,2.12,K+.245),i.add(zt)});const vs=7,ns=K-vs,Un=(K+ns)/2,ql=new g(new U(z*2,.2,vs),new Zt({map:Ht,roughness:.72}));ql.position.set(0,.1,Un),ql.receiveShadow=!0,i.add(ql);const N0=new g(new U(z*2+.4,.24,vs),new Zt({map:Jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));N0.position.set(0,q,Un),i.add(N0);const ia=q+.15,Vs=1.05;[-1,1].forEach(A=>{if(A<0){const F=new g(new U(Mt,ia,vs),xe);F.position.set(A*z,ia/2,Un),F.receiveShadow=!0,i.add(F);const X=new g(new U(Mt,Vs,vs),xe);X.position.set(A*z,ia+Vs/2,Un),X.receiveShadow=!0,i.add(X)}else{const F=new g(new U(Mt,ht,vs),xe);F.position.set(A*z,ht/2,Un),F.receiveShadow=!0,i.add(F)}const S=e(A*z,Un);t(S.x,S.z,Mt+.1,vs)});const Yl=new g(new U(z-.6,ht,Mt),xe);Yl.position.set((.6+z)/2,ht/2,ns),Yl.receiveShadow=!0,i.add(Yl);const $l=new g(new U(z+.6,ia+Vs,Mt),xe);$l.position.set((-z+.6)/2,(ia+Vs)/2,ns),$l.receiveShadow=!0,i.add($l);const F0=e(0,ns);if(t(F0.x,F0.z,z*2,Mt+.1),[[0,K-.19,z*2,.06],[0,ns+.19,z*2,.06]].forEach(([A,S,F,X])=>{const tt=new g(new U(F,.14,X),nc);tt.position.set(A,.07,S),i.add(tt)}),[-1,1].forEach(A=>{const S=new g(new U(.06,.14,vs),nc);S.position.set(A*(z-.19),.07,Un),i.add(S)}),n){const A=e(-z,ns),S=e(z,K);n(Math.min(A.x,S.x),Math.max(A.x,S.x),Math.min(A.z,S.z),Math.max(A.z,S.z),3.9)}const O0=7031342,Ii=new Yt;Ii.position.set(-4.4,0,Un-.6);const B0=nt(2,.34,2.3,O0);B0.position.y=.2,Ii.add(B0);const z0=nt(2.14,1.05,.12,O0);z0.position.set(0,.75,-1.16),Ii.add(z0);const k0=nt(1.9,.24,2.16,15919832);k0.position.y=.48,Ii.add(k0);const H0=nt(2.02,.2,1.62,13208163);H0.position.set(0,.62,.34),Ii.add(H0);const V0=nt(2.02,.3,.06,12089941);V0.position.set(0,.52,1.16),Ii.add(V0);const G0=nt(1.98,.1,.34,16249316);G0.position.set(0,.73,-.5),Ii.add(G0);const W0=nt(2.04,.08,.5,3104090);W0.position.set(0,.73,.86),Ii.add(W0),[-.46,.46].forEach(A=>{const S=nt(.8,.22,.44,16249316);S.position.set(A,.74,-.92),S.rotation.x=-.3,Ii.add(S)});const Zl=nt(.52,.3,.14,11891279);Zl.position.set(.02,.79,-.62),Zl.rotation.x=-.22,Ii.add(Zl),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([A,S])=>{const F=nt(.12,.2,.12,4862496);F.position.set(A,.1,S),Ii.add(F)}),i.add(Ii);const X0=e(-4.4,Un-.6);t(X0.x,X0.z,2.1,2.4);const W2=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([A,S])=>{const F=nt(.48,.52,.42,W2);F.position.set(A,.26,S),i.add(F);const X=new g(new Xt(.025,8,6),wt(12163672,{metalness:.3,roughness:.5}));X.position.set(A,.34,S+.22),i.add(X);const tt=new g(new st(.09,.11,.04,12),wt(12163672,{metalness:.3,roughness:.5}));tt.position.set(A,.54,S),i.add(tt);const Tt=new g(new st(.018,.018,.26,8),wt(12163672,{metalness:.3,roughness:.5}));Tt.position.set(A,.68,S),i.add(Tt);const ie=new g(new st(.13,.17,.18,16,1,!0),wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.25,roughness:.95}));ie.position.set(A,.86,S),i.add(ie);const ne=e(A,S);t(ne.x,ne.z,.5,.45)});const nr=new Yt;nr.position.set(-z+.42,0,Un-1.6);const q0=nt(.72,2.3,2.2,9069112);q0.position.y=1.15,nr.add(q0),[-.54,.54].forEach(A=>{const S=nt(.06,2.14,1,10252352);S.position.set(.38,1.15,A),nr.add(S);const F=new g(new st(.016,.016,.16,8),wt(12163672,{metalness:.5,roughness:.4}));F.position.set(.44,1.15,A+(A<0?.42:-.42)),nr.add(F)});const Y0=nt(.8,.06,2.26,8017203);Y0.position.y=2.33,nr.add(Y0),i.add(nr);const $0=e(-z+.42,Un-1.6);t($0.x,$0.z,.8,2.3);const Z0=new g(new U(3.4,.03,3),new Zt({color:9067082,roughness:.95}));Z0.position.set(-4.4,.225,Un-.4),i.add(Z0);const K0=nt(1.5,.36,.46,7031342);K0.position.set(-4.4,.34,Un+1.15),i.add(K0);const J0=new Te(16768176,13,11,2);J0.position.set(-4.4,q-.6,Un-.4),i.add(J0);const j0=new g(new st(.02,.02,.5,6),wt(3813416));j0.position.set(-4.4,q-.3,Un-.4),i.add(j0);const Q0=new g(new st(.24,.3,.26,18,1,!0),wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Q0.position.set(-4.4,q-.62,Un-.4),i.add(Q0),[-1,1].forEach(A=>{const S=new g(new U(.14,.16,vs-.1),na);S.position.set(A*(z-.07),q-.22,Un),i.add(S)}),[ns+.07,K-.07].forEach(A=>{const S=new g(new U(z*2-.1,.16,.14),na);S.position.set(0,q-.22,A),i.add(S)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([A,S,F,X,tt])=>{const Tt=.9*S,ie=1.18*S,ne=new g(new U(Tt,ie,.06),wt(11569982,{metalness:.45,roughness:.45}));ne.position.set(A,2.05,ns+.21),i.add(ne);const zt=new g(new be(Tt-.14,ie-.14),new Zt({map:U0(F,X,tt),roughness:.9}));zt.position.set(A,2.05,ns+.245),i.add(zt)});const ir=.6,sr=z,tf=ns,ef=K,is=(ir+sr)/2,Je=(tf+ef)/2,sa=Je-.2,oa=1.15;{const A=sa-oa/2,S=sa+oa/2;for(const[Tt,ie]of[[tf,A],[S,ef]]){const ne=ie-Tt,zt=new g(new U(Mt,ht,ne),xe);zt.position.set(ir,ht/2,(Tt+ie)/2),zt.receiveShadow=!0,i.add(zt);const he=e(ir,(Tt+ie)/2);t(he.x,he.z,Mt+.1,ne)}const F=new g(new U(Mt,ht-2.3,oa),xe);F.position.set(ir,(ht+2.3)/2,sa),F.receiveShadow=!0,i.add(F);const X=wt(13349261,{roughness:.95});[-1,1].forEach(Tt=>{const ie=new g(new U(Mt+.04,2.3,.05),X);ie.position.set(ir,1.15,sa+Tt*(oa/2-.025)),i.add(ie)});const tt=new g(new U(Mt+.04,.05,oa),X);tt.position.set(ir,2.275,sa),i.add(tt)}const nf=wt(8215100,{roughness:.7}),X2=wt(14275268,{roughness:.5}),q2=wt(15393750,{roughness:.45}),vi=sr-.35,Kl=new g(new U(.6,.82,4.4),nf);Kl.position.set(vi,.41,Je-.3),Kl.castShadow=!0,i.add(Kl);const Jl=new g(new U(.66,.06,4.5),X2);Jl.position.set(vi,.85,Je-.3),Jl.receiveShadow=!0,i.add(Jl);const sf=new g(new U(.04,.55,4.4),q2);sf.position.set(sr-.08,1.16,Je-.3),i.add(sf);{const A=e(vi,Je-.3);t(A.x,A.z,.7,4.5)}for(let A=0;A<5;A++){const S=Je-2.4+A*.9,F=new g(new U(.03,.72,.8),wt(9069892,{roughness:.6}));F.position.set(vi-.31,.43,S),i.add(F);const X=new g(new U(.03,.03,.12),wt(4011568,{metalness:.5,roughness:.4}));X.position.set(vi-.34,.62,S+.3),i.add(X)}const of=new g(new U(.42,.04,.5),wt(12172994,{metalness:.6,roughness:.35}));of.position.set(vi,.83,Je-1.5),i.add(of);const rf=new g(new st(.018,.018,.26,8),wt(13225682,{metalness:.7,roughness:.3}));rf.position.set(sr-.2,.98,Je-1.5),i.add(rf);const af=new g(new U(.55,.04,.55),wt(3025962,{roughness:.4}));af.position.set(vi,.88,Je+.7),i.add(af);for(const[A,S]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const F=new g(new st(.075,.075,.015,12),wt(1776153,{roughness:.5}));F.position.set(vi+A,.905,Je+.7+S),i.add(F)}const cf=new g(new U(.5,.16,.62),wt(13159632,{metalness:.5,roughness:.4}));cf.position.set(vi,1.9,Je+.7),i.add(cf);const lf=new g(new U(.24,.55,.24),wt(13159632,{metalness:.5,roughness:.4}));lf.position.set(vi,2.25,Je+.7),i.add(lf);const jl=new g(new U(.34,.72,1.9),nf);jl.position.set(sr-.2,1.85,Je-1.9),jl.castShadow=!0,i.add(jl);for(let A=0;A<2;A++){const S=new g(new U(.03,.62,.9),wt(9069892,{roughness:.6}));S.position.set(sr-.38,1.85,Je-2.35+A*.92),i.add(S)}const Ql=new g(new U(.72,1.75,.72),wt(14673126,{roughness:.35,metalness:.25}));Ql.position.set(vi,.88,Je+1.35),Ql.castShadow=!0,i.add(Ql);const df=new g(new U(.74,.02,.74),wt(11120820,{metalness:.4,roughness:.4}));df.position.set(vi,1.12,Je+1.35),i.add(df);{const A=e(vi,Je+1.35);t(A.x,A.z,.8,.8)}const td=new g(new U(1.05,.06,.85),wt(9135168,{roughness:.55}));td.position.set(is-.5,.74,Je-.2),td.castShadow=!0,i.add(td);for(const[A,S]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const F=new g(new U(.06,.72,.06),wt(7294771,{roughness:.6}));F.position.set(is-.5+A,.36,Je-.2+S),i.add(F)}{const A=e(is-.5,Je-.2);t(A.x,A.z,1.1,.9)}[-1,1].forEach(A=>{const S=new g(new U(.42,.05,.42),wt(10122576,{roughness:.6}));S.position.set(is-.5,.45,Je-.2+A*.72),i.add(S);const F=new g(new U(.42,.45,.05),wt(10122576,{roughness:.6}));F.position.set(is-.5,.68,Je-.2+A*.93),i.add(F),[-1,1].forEach(X=>{const tt=new g(new U(.04,.44,.04),wt(7294771,{roughness:.6}));tt.position.set(is-.5+X*.18,.22,Je-.2+A*.72),i.add(tt)})}),[-.55,.35].forEach(A=>{const S=new g(new st(.008,.008,.5,6),wt(2827808));S.position.set(is-.5+A,q-.35,Je-.2),i.add(S);const F=new g(new Cn(.14,.16,12,1,!0),wt(12083514,{roughness:.6,side:Ce}));F.position.set(is-.5+A,q-.62,Je-.2),i.add(F);const X=new g(new Xt(.045,10,8),new Zt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));X.position.set(is-.5+A,q-.68,Je-.2),i.add(X)});const hf=new Te(16768176,10,8,2);hf.position.set(is-.3,q-.75,Je-.2),i.add(hf);const Eo=-2.6,ra=.6,ss=-9.8,or=-7,ed=(Eo+ra)/2,aa=(ss+or)/2,nd=15002087,uf=r1(6,6,"rgb(226,232,230)","#b9c2c0",8);uf.repeat.set((ra-Eo)/1.2,(or-ss)/1.2);const id=new g(new U(ra-Eo,.02,or-ss),new Zt({map:uf,roughness:.55}));id.position.set(ed,.215,aa),id.receiveShadow=!0,i.add(id);const ff=nt(.1,q,or-ss,nd);ff.position.set(Eo-.05,q/2,aa),i.add(ff);const oc=.9,rc=-.6;[[Eo,rc-oc/2],[rc+oc/2,ra]].forEach(([A,S])=>{const F=nt(S-A,q,.1,nd);F.position.set((A+S)/2,q/2,ss-.05),i.add(F);const X=e((A+S)/2,ss-.05);t(X.x,X.z,S-A,.2)});const pf=nt(oc,q-2.1,.1,nd);pf.position.set(rc,2.1+(q-2.1)/2,ss-.05),i.add(pf),[-1,1].forEach(A=>{const S=nt(.07,2.1,.15,15262422);S.position.set(rc+A*(oc/2),1.05,ss-.05),i.add(S)});const mf=e(Eo-.05,aa);t(mf.x,mf.z,.2,or-ss),n(Eo,ra,ss,or,q);const sd=16250867,gf=nt(.26,.36,.4,sd);gf.position.set(.36,.3,-8.9),i.add(gf);const _f=nt(.36,.14,.44,sd);_f.position.set(.34,.47,-8.9),i.add(_f);const xf=nt(.4,.05,.46,16777215);xf.position.set(.34,.56,-8.9),i.add(xf);const vf=nt(.16,.52,.42,sd);vf.position.set(.52,.62,-8.9),i.add(vf);const wf=nt(.2,.04,.44,15526628);wf.position.set(.52,.9,-8.9),i.add(wf);const yf=nt(.62,.48,.42,9069112);yf.position.set(-1.9,.52,-9.55),i.add(yf);const Mf=nt(.68,.06,.46,15921386);Mf.position.set(-1.9,.79,-9.55),i.add(Mf);const Sf=nt(.44,.1,.3,16777215);Sf.position.set(-1.9,.87,-9.55),i.add(Sf);const bf=new g(new st(.022,.022,.22,10),wt(13159630,{metalness:.8,roughness:.25}));bf.position.set(-1.9,1,-9.72),i.add(bf);const Ef=nt(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Ef.position.set(-1.9,1.11,-9.64),i.add(Ef);const Tf=nt(.62,.82,.04,14149354,{metalness:.9,roughness:.08});Tf.position.set(-1.9,1.78,-9.76),i.add(Tf);const Af=nt(.7,.9,.03,12559484);Af.position.set(-1.9,1.78,-9.79),i.add(Af);const Rf=nt(1.1,.08,1,15659762);Rf.position.set(-2.05,.18,-7.5),i.add(Rf);const Cf=nt(.03,1.9,1,13360352);Cf.position.set(-2.56,1.35,-7.5),i.add(Cf);const Pf=new g(new U(.04,1.9,1),jr);Pf.position.set(-1.5,1.15,-7.5),i.add(Pf);const If=new g(new U(1.1,1.9,.04),jr);If.position.set(-2.05,1.15,-8),i.add(If);const Lf=nt(.3,.04,.04,13159630,{metalness:.8,roughness:.25});Lf.position.set(-2.42,2.1,-7.5),i.add(Lf);const Df=new g(new st(.09,.07,.06,14),wt(13159630,{metalness:.8,roughness:.25}));Df.position.set(-2.28,2.06,-7.5),i.add(Df);const od=new g(new st(.018,.018,.6,8),wt(13159630,{metalness:.8,roughness:.25}));od.rotation.x=Math.PI/2,od.position.set(-2.5,1.35,-8.9),i.add(od),[10467504,14205864].forEach((A,S)=>{const F=nt(.08,.5,.22,A);F.position.set(-2.5,1.1,-8.72-S*.26),i.add(F)});const Uf=new g(new st(.22,.22,.05,16),wt(16643810,{emissive:16773840,emissiveIntensity:.5}));Uf.position.set(ed,q-.04,aa),i.add(Uf);const Nf=new Te(15397631,7,6,2);Nf.position.set(ed,q-.35,aa),i.add(Nf),zu(1,Un+2,2.2,1.5,1.95),zu(-1,Je+2.65,1.4,1.4,1.95);const Ge=q+.15,ws=9.05,Ff=7031342,rd=14,ad=(Ge-.2)/rd,cd=(Ae-Ve)/rd;for(let A=0;A<rd;A++){const S=Ae-cd*(A+.5),F=.2+ad*(A+1),X=nt(1.5,.06,cd+.04,Ff);X.position.set(Me+.75,F,S),i.add(X);const tt=nt(1.5,ad,.04,5913894);tt.position.set(Me+.75,F-ad/2,S+cd/2),i.add(tt)}const ld=nt(.08,.22,Ae-Ve,5913894);ld.position.set(Me+.04,Ge/2+.1,(Ae+Ve)/2),ld.rotation.x=0,i.add(ld);for(let A=0;A<=4;A++){const S=A/4,F=Ae-(Ae-Ve)*S,X=.2+(Ge-.2)*S,tt=nt(.05,.95,.05,Ff);tt.position.set(Me+1.46,X+.5,F),i.add(tt)}const dd=nt(.05,.05,Math.hypot(Ae-Ve,Ge-.2),9069112);dd.position.set(Me+1.46,Ge/2+.95,(Ae+Ve)/2),dd.rotation.x=Math.atan2(Ge-.2,Ae-Ve),i.add(dd);const hd=nt(z*2,.3,7,13216124);hd.position.set(0,Ge-.15,-10.5),hd.receiveShadow=!0,i.add(hd);const Of=nt(2,.3,.9,13216124);Of.position.set(Me+.75,Ge-.15,-6.75),i.add(Of),n(-z,z,-14,-7,ws);const ii=.6,ys=z,ca=-14,ud=-7,ac=15260868,Bf=nt(ys-7.5,ws-Ge,.12,ac);Bf.position.set((7.5+ys)/2,(Ge+ws)/2,ud),i.add(Bf);const zf=nt(6.5-ii,ws-Ge,.12,ac);zf.position.set((ii+6.5)/2,(Ge+ws)/2,ud),i.add(zf);const kf=nt(1,ws-7,.12,ac);kf.position.set(7,7+(ws-7)/2,ud),i.add(kf);const Hf=nt(.12,ws-Ge,7,ac);Hf.position.set(ii,(Ge+ws)/2,-10.5),i.add(Hf);const Vf=new g(new U(ys-ii,.06,7),new Zt({map:Ht,roughness:.75}));Vf.position.set((ii+ys)/2,Ge+.03,-10.5),i.add(Vf);const la=1.9,da=1.5,ha=6,Gf=new g(new be(la,da),new ee({map:Pl}));Gf.position.set((ii+ys)/2+.6,ha,ca+.22),i.add(Gf);const Wf=new g(new U(la,da,.05),jr);Wf.position.set((ii+ys)/2+.6,ha,ca+.26),i.add(Wf),[[-1,0],[1,0]].forEach(([A])=>{const S=nt(.1,da+.2,.12,12559484);S.position.set((ii+ys)/2+.6+A*(la/2+.05),ha,ca+.3),i.add(S)}),[[0,-1],[0,1]].forEach(([,A])=>{const S=nt(la+.3,.1,.12,12559484);S.position.set((ii+ys)/2+.6,ha+A*(da/2+.05),ca+.3),i.add(S)});const Xf=nt(la+.3,.08,.26,15919314);Xf.position.set((ii+ys)/2+.6,ha-da/2-.05,ca+.32),i.add(Xf);const De=new Yt;De.position.y=Ge+.06,i.add(De);const To=new Yt;To.position.set(6.4,0,-12.6);const qf=nt(1.25,.3,2.1,9069112);qf.position.y=.18,To.add(qf);const Yf=nt(1.15,.22,1.98,16249316);Yf.position.y=.44,To.add(Yf);const $f=nt(1.2,.14,1.5,14196904);$f.position.set(0,.55,.2),To.add($f);const fd=nt(.7,.16,.36,16644334);fd.position.set(0,.6,-.78),fd.rotation.x=-.25,To.add(fd);const Zf=nt(1.35,.9,.1,9069112);Zf.position.set(0,.6,-1.05),To.add(Zf),De.add(To);const Kf=nt(1.5,.06,.6,8017203);Kf.position.set(2,.75,-13.55),De.add(Kf),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([A,S])=>{const F=nt(.07,.72,.07,5913894);F.position.set(2+A,.38,-13.55+S),De.add(F)});const Jf=nt(.46,.06,.46,10252352);Jf.position.set(2,.46,-12.9),De.add(Jf);const jf=nt(.46,.5,.06,10252352);jf.position.set(2,.72,-12.68),De.add(jf);const Qf=nt(1.1,2,.6,10252352);Qf.position.set(1.3,1,-7.6),De.add(Qf);const tp=nt(2.4,.03,1.8,12160378);tp.position.set(4.4,.03,-10.6),De.add(tp);const pd=nt(.6,.14,.32,15984342);pd.position.set(.1,.58,-.72),pd.rotation.x=-.22,De.add(pd);const ep=nt(1.24,.1,.42,3104090);ep.position.set(6.4,.62,-11.75),De.add(ep);const np=nt(1.28,.12,2.12,8017203);np.position.set(6.4,.09,-12.6),De.add(np);const ip=nt(.44,.5,.44,9069112);ip.position.set(7.6,.25,-11.9),De.add(ip);const sp=new g(new st(.06,.08,.2,10),wt(12559484,{metalness:.3,roughness:.5}));sp.position.set(7.6,.6,-11.9),De.add(sp);const op=new g(new st(.13,.16,.18,14,1,!0),wt(16179900,{side:Ce,emissive:16764820,emissiveIntensity:.55}));op.position.set(7.6,.8,-11.9),De.add(op),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([A,S])=>{const F=nt(.045,.44,.045,5913894);F.position.set(2+A,.22,-12.9+S),De.add(F)});const rp=new g(new st(.07,.09,.05,12),wt(3104090));rp.position.set(1.45,.8,-13.6),De.add(rp);const ap=new g(new st(.018,.018,.42,8),wt(3104090));ap.position.set(1.45,1,-13.6),De.add(ap);const md=new g(new Cn(.12,.16,12,1,!0),wt(3104090,{side:Ce}));md.position.set(1.45,1.2,-13.55),md.rotation.x=.5,De.add(md),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([A,S],F)=>{const X=nt(.24,.045,.17,A);X.position.set(2.35,.79+S+F*.045,-13.62),De.add(X)});const cp=new g(new st(.045,.04,.11,10),wt(12601404));cp.position.set(2.62,.83,-13.45),De.add(cp);const gd=nt(.22,.02,.28,15919314);gd.position.set(1.95,.79,-13.35),gd.rotation.y=.2,De.add(gd),[-1,1].forEach(A=>{const S=nt(.52,1.9,.03,9069112);S.position.set(1.3+A*.28,1,-7.6+.31),De.add(S);const F=new g(new Xt(.035,8,6),wt(12163672,{metalness:.3,roughness:.5}));F.position.set(1.3+A*.06,1,-7.6+.35),De.add(F)});const lp=nt(.22,.04,1.3,9069112);lp.position.set(.74,1.5,-10.4),De.add(lp);const dp=nt(.22,.04,1.3,9069112);dp.position.set(.74,2.05,-10.4),De.add(dp),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((A,S)=>{const F=.2+S%3*.05,X=nt(.16,F,.055,A);X.position.set(.74,1.52+F/2,-10.95+S*.16),De.add(X)}),[4020843,9259580,13216124].forEach((A,S)=>{const F=nt(.15,.18,.05,A);F.position.set(.74,2.07+.09,-10.2+S*.15),De.add(F)});const hp=nt(.03,.82,.62,15919314);hp.position.set(.68,2.5,-8.9),De.add(hp);const up=nt(.02,.62,.44,12601404);up.position.set(.7,2.5,-8.9),De.add(up),[-1,1].forEach(A=>{const S=nt(.34,1.9,.06,15919314);S.position.set(5.4+A*1.02,5.9,-13.72),De.add(S)});const fp=nt(2.7,.05,.05,5913894);fp.position.set(5.4,6.88,-13.72),De.add(fp);const pp=new g(new st(.2,.17,.26,12),wt(11896666,{roughness:.98}));pp.position.set(2.4,.13,-7.9),De.add(pp);const mp=new Te(16770752,9,8,2);mp.position.set(4.4,7.9,-10.5),i.add(mp);const gp=new g(new st(.22,.28,.24,16,1,!0),wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.3,roughness:.95}));gp.position.set(4.4,8.05,-10.5),i.add(gp);const _p=new g(new st(.015,.015,.9,6),wt(3813416));_p.position.set(4.4,8.6,-10.5),i.add(_p);const xp=r1(7,7,"rgb(206,168,124)","#9c7a52",12);xp.repeat.set((ii-qt)/2.1,(de-te)/2.1);const _d=new g(new U(ii-qt-.1,.04,de-te-.1),new Zt({map:xp,roughness:.8}));_d.position.set((qt+ii)/2,Ge+.02,(te+de)/2),_d.receiveShadow=!0,i.add(_d);const vp=(A,S,F,X)=>{const tt=nt(A,.08,S,15259828);tt.position.set(F,Ge+Vs+.04,X),i.add(tt)};vp(.5,de-te,qt+.08,(te+de)/2),vp(ii-qt,.5,(qt+ii)/2,te+.08),[[-5.6,-9],[-4.4,-9]].forEach(([A,S])=>{const F=nt(.6,.08,.6,10252352);F.position.set(A,Ge+.46,S),i.add(F);const X=nt(.52,.06,.52,9259580);X.position.set(A,Ge+.52,S),i.add(X);const tt=nt(.6,.5,.07,10252352);tt.position.set(A,Ge+.72,S-.3),i.add(tt),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([Tt,ie])=>{const ne=nt(.05,.46,.05,5913894);ne.position.set(A+Tt,Ge+.23,S+ie),i.add(ne)})});const wp=new g(new st(.34,.34,.05,18),wt(10252352));wp.position.set(-5,Ge+.56,-9.9),i.add(wp);const yp=new g(new st(.05,.09,.55,10),wt(5913894));yp.position.set(-5,Ge+.28,-9.9),i.add(yp);const Mp=new g(new st(.05,.04,.09,12),wt(15919314));Mp.position.set(-4.9,Ge+.63,-9.85),i.add(Mp);const Sp=new g(new st(.3,.23,.44,14),wt(11891279));Sp.position.set(-7,Ge+.22,-13.2),i.add(Sp);const bp=new g(new st(.045,.06,.7,8),wt(7031342));bp.position.set(-7,Ge+.78,-13.2),i.add(bp);for(let A=0;A<7;A++){const S=A*.9,F=nt(.46,.05,.16,5208646);F.position.set(-7+Math.cos(S)*.2,Ge+1.06+A%3*.12,-13.2+Math.sin(S)*.2),F.rotation.y=S,F.rotation.z=.35,i.add(F)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([A,S])=>{const F=new g(new st(.15,.11,.24,12),wt(11891279));F.position.set(A,Ge+Vs+.12,S),i.add(F);const X=new g(new Xt(.18,10,8),wt(5208646));X.position.set(A,Ge+Vs+.34,S),i.add(X);for(let tt=0;tt<4;tt++){const Tt=new g(new Xt(.045,6,5),wt(12601404));Tt.position.set(A+Math.cos(tt*1.6)*.12,Ge+Vs+.4+tt%2*.06,S+Math.sin(tt*1.6)*.12),i.add(Tt)}});const cc=(bt.x0+bt.x1)/2,os=et-.1,Y2=(()=>{const A=document.createElement("canvas");A.width=128,A.height=256;const S=A.getContext("2d");S.fillStyle="#8d4a3c",S.fillRect(0,0,128,256);for(let X=0;X<256;X+=32)S.fillStyle="rgba(232,214,180,0.85)",S.fillRect(10,X+6,108,5),S.fillStyle="rgba(46,74,72,0.8)",S.fillRect(10,X+17,108,4);S.strokeStyle="rgba(240,226,196,0.9)",S.lineWidth=5,S.strokeRect(6,6,116,244);const F=new tn(A);return F.colorSpace=ve,F})(),Ep=new g(new U(1.6,.05,3.4),new Zt({map:Y2,roughness:.96}));Ep.position.set(cc,.245,os-1.9),i.add(Ep);const Gs=-z+.42,rs=os-3.3,Tp=nt(.4,.07,1.7,8215096);Tp.position.set(Gs,.86,rs),i.add(Tp),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([A,S])=>{const F=nt(.07,.83,.07,5913894);F.position.set(Gs+A*.14,.415,rs+S),i.add(F)});const Ap=nt(.34,.05,1.5,8215096);Ap.position.set(Gs,.3,rs),i.add(Ap);const Rp=new g(new st(.19,.16,.24,12),wt(11896666,{roughness:.98}));Rp.position.set(Gs,.45,rs-.45),i.add(Rp);const Cp=new g(new Xt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),wt(10465448,{roughness:.4}));Cp.position.set(Gs,.97,rs+.5),i.add(Cp);const Pp=new g(new st(.08,.11,.3,12),wt(12559484,{metalness:.3,roughness:.5}));Pp.position.set(Gs,1.05,rs-.3),i.add(Pp);const Ip=new g(new st(.17,.21,.24,14,1,!0),wt(15918278,{side:Ce,emissive:16767392,emissiveIntensity:.25}));Ip.position.set(Gs,1.32,rs-.3),i.add(Ip);const Lp=e(Gs,rs);t(Lp.x,Lp.z,.5,1.8);const Dp=nt(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});Dp.position.set(-z+.2,1.85,rs),i.add(Dp);const Up=nt(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});Up.position.set(-z+.18,1.85,rs),i.add(Up);const lc=bt.x1+1,Np=nt(1.2,.09,.4,10252352);Np.position.set(lc,.44,os-.28),i.add(Np),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([A,S])=>{const F=nt(.07,.42,.07,5913894);F.position.set(lc+A,.21,os-.28+S*.13),i.add(F)}),[[-.22,7031342],[.16,7031342]].forEach(([A,S])=>{const F=nt(.12,.03,.3,S);F.position.set(lc+A,.24,os-.3),i.add(F)});const Fp=e(lc,os-.28);t(Fp.x,Fp.z,1.3,.5);const ua=-z+.6,fa=os-.7,Op=new g(new st(.055,.065,1.78,10),wt(4862240));Op.position.set(ua,.89,fa),i.add(Op);const Bp=new g(new st(.22,.24,.05,14),wt(4862240));Bp.position.set(ua,.03,fa),i.add(Bp);for(let A=0;A<4;A++){const S=A/4*Math.PI*2,F=nt(.07,.07,.3,4862240);F.position.set(ua+Math.cos(S)*.13,1.62,fa+Math.sin(S)*.13),F.rotation.y=-S,i.add(F)}const zp=nt(.16,.72,.05,9259580);zp.position.set(ua+.24,1.28,fa+.04),i.add(zp);const kp=e(ua,fa);t(kp.x,kp.z,.5,.5);const Hp=new Te(16766882,16,9,2);Hp.position.set(cc,q-.7,os-1.7),i.add(Hp);const Vp=new g(new st(.014,.014,.55,6),wt(3813416));Vp.position.set(cc,q-.28,os-1.7),i.add(Vp);const Gp=new g(new st(.13,.2,.2,14,1,!0),wt(15918278,{side:Ce,emissive:16767392,emissiveIntensity:.5}));Gp.position.set(cc,q-.62,os-1.7),i.add(Gp),i.updateMatrixWorld(!0);const $2=new Ne().copy(i.matrixWorld).invert(),pa=new Map,Wp=[];i.traverse(A=>{if(!A.isMesh||!A.geometry||A.userData.keepMesh)return;const S=A.material;if(!S||Array.isArray(S)||S.map||S.transparent||S.uniforms||!A.geometry.getAttribute("uv")||!A.geometry.getAttribute("normal"))return;pa.has(S.uuid)||pa.set(S.uuid,{mat:S,geos:[],meshes:[]});const F=A.geometry.clone();F.applyMatrix4(new Ne().multiplyMatrices($2,A.matrixWorld)),pa.get(S.uuid).geos.push(F),pa.get(S.uuid).meshes.push(A)});let Xp=0;return pa.forEach(({mat:A,geos:S,meshes:F})=>{if(S.length<2){S.forEach(Tt=>Tt.dispose());return}const X=ml(S,!1);if(S.forEach(Tt=>Tt.dispose()),!X)return;const tt=new g(X,A);tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt),Xp+=F.length,F.forEach(Tt=>Wp.push(Tt))}),Wp.forEach(A=>{A.parent&&A.parent.remove(A)}),i.userData.mergedFrom=Xp,{fan:es,roomLight:Xl}}const di=new Map,l1='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function tc(i,t){const e=new tn(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ye,e.repeat.set(t[0],t[1])),e}function w2(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(di.has(a))return di.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let u=Math.floor(n*.52);for(l.font=`700 ${u}px ${l1}`;l.measureText(i).width>e*.86&&u>14;)u-=2,l.font=`700 ${u}px ${l1}`;l.fillText(i,e/2,n/2+n*.04);const h=tc(c);return di.set(a,h),h}function NS(){const i="sand";if(di.has(i))return di.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=tc(t,[40,40]);return di.set(i,n),n}function d1(){const i="stone";if(di.has(i))return di.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=tc(t,[1,1]);return n.wrapS=n.wrapT=Ye,di.set(i,n),n}function h1(i="plain"){const t=`sidewin-${i}`;if(di.has(t))return di.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const h of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(h,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(h+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let h=-6;h<12;h+=1)o.beginPath(),o.moveTo(r+h*12,a+l*.42),o.lineTo(r+h*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+h*12,a+l),o.lineTo(r+h*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let h=0;h<7;h+=1){const f=r+4+h*11,_=12+h*7%20;o.fillRect(f,a+l+6,3+h%3,_)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const u=tc(s);return di.set(t,u),u}function rh(){const i="plaster";if(di.has(i))return di.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,u=n.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),u=n.createLinearGradient(0,d,0,d+l);u.addColorStop(0,"rgba(120,95,66,0.20)"),u.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=u,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=tc(e,[1,1]);return o.wrapS=o.wrapT=Ye,di.set(i,o),o}const FS={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},OS={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},u1=1,el=.15,zo=.22,Vc=.8/(1-el-zo),Fo=3.8,f1=3.1,p1=3,m1={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},BS={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},g1=.46,zS=.86,kS=new $a;let nl=0,Pu;const HS=new Promise(i=>{Pu=i});function Pa(i,t){nl+=1;const e=kS.load(i,()=>{nl-=1,t&&t(e),nl===0&&Pu()});return e.colorSpace=ve,e.anisotropy=4,e}const ah=new Map;function ke(i,t={}){const e=i+JSON.stringify(t);return ah.has(e)||ah.set(e,new Zt({color:i,roughness:.9,metalness:0,...t})),ah.get(e)}function ce(i,t,e,n,s){return new g(new U(i,t,e),ke(n,s))}const Ni={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},_1={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Ni.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function x1(i,t=6,e=1.5,n={}){const s=w2(i,n);return new g(new be(t,e),new ee({map:s,toneMapped:!1}))}function VS(i=5){const t=new Yt,e=new g(new st(.16,.26,i,6),ke(10122576));e.position.y=i/2,t.add(e);const n=ke(6261317,{side:Ce});for(let s=0;s<6;s++){const o=new g(new Cn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function GS(){const i=new Yt,t=ke(3354682),e=new g(new st(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new st(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new st(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new st(.075,.105,.2,6),new Zt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new _i(1.5,18),new ee({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new Cn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new Xt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function WS(i){const t=[],e=[],n=(E,Q,J,Z,at)=>e.push({minX:E,maxX:Q,minZ:J,maxZ:Z,ceilY:at}),s=[],o=new Map,r=[],a=new g(new be(900,900),new Zt({color:Ni.sand,map:NS(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(E,Q,J,Z)=>{t.push({minX:E-J/2,maxX:E+J/2,minZ:Q-Z/2,maxZ:Q+Z/2})},l=5.2,d=3,u=2.4,h={w:14,d:12,h:8,color:Ni.wall,kind:"generic"},f=(E,Q)=>Q.slot||(Q.h>0&&E.facade?Math.min(Q.h,Fo)*Vc:Q.w),_=[],y=[],p=[];po.forEach((E,Q)=>{const J=_1[E.id]||h,Z={pl:E,cf:J,w:f(E,J)};J.h>0?(Q%2===0?_:y).push(Z):p.push(Z)});const m=new Map,M=[];let v=0,b=0;function I(E,Q){let Z=-(E.reduce((at,mt)=>at+mt.w,0)+u*Math.max(0,E.length-1))/2;v=Math.min(v,Z);for(const at of E){const mt=Z+at.w/2,St=Q===0?-1:1;m.set(at.pl.id,{x:mt,z:St*(l+d+(at.cf.setback||0)+at.cf.d/2),facing:Q}),Z+=at.w+u,b=Math.max(b,Z)}}I(_,Math.PI),I(y,0),p.forEach((E,Q)=>{const J=Q%2===0?1:-1;m.set(E.pl.id,{x:-70+Q*42,z:J*(l+d+E.cf.d/2+46),facing:J>0?Math.PI:0})});for(const E of po){const Q=_1[E.id]||h,J=m.get(E.id)||{x:E.x*u1,z:E.z*u1,facing:0},Z=J.x,at=J.z,mt=J.facing,St=Math.cos(mt),P=Math.sin(mt),T=(it,Rt)=>({x:Z+it*St+Rt*P,z:at-it*P+Rt*St}),H=new Yt;if(H.position.set(Z,.12,at),H.rotation.y=mt,i.add(H),E.id==="villa"){US({group:H,addCollider:c,toWorld:T,addInterior:n}),M.push({x:Z,side:Math.sign(at)||1,gap:17.5}),M.push({x:Z,side:-(Math.sign(at)||1),gap:6.5});const it=T(0,22.5);o.set(E.id,{place:E,center:{x:Z,z:at},entrance:{x:it.x,z:it.z},group:H});continue}const ut=Q.w+6,yt=Q.d+6,gt=d1().clone();gt.needsUpdate=!0,gt.wrapS=gt.wrapT=Ye,gt.repeat.set(ut/2,yt/4);const kt=new g(new U(ut,.12,yt),new Zt({color:13349778,map:gt,roughness:1}));kt.position.set(Z,.06,at),i.add(kt),s.push({minX:Z-ut/2,maxX:Z+ut/2,minZ:at-yt/2,maxZ:at+yt/2,h:.12});const Ot=new g(new U(ut+.4,.18,yt+.4),ke(12889734));Ot.position.set(Z,.09,at),Ot.renderOrder=-1,i.add(Ot);const pt=Q.d,fe=E.facade?m1[E.id]:null,It=fe?f1*p1:0,vt=fe?Math.max(1,Math.min(3,Math.round((Q.h-Fo)/It))):0,ft=fe?Fo+vt*It+.5:Q.h;ft>0&&M.push({x:Z,side:Math.sign(at)||1});const Pt=ft>0&&E.facade?Pa("/emy-world-3d/"+E.facade):null,At=fe?Pa("/emy-world-3d/art/storeys/g_"+E.id+".webp"):null,Kt=E.facade?BS[E.id]:null,Gt=Kt?Pa("/emy-world-3d/art/storeys/"+Kt+".webp"):null,pe=Fo*(Q.band||1),$=Pt?Math.min(ft,pe):0,Lt=$*Vc,j=Q.slot||(Pt?Lt:Q.w);if(Pt&&(Pt.wrapS=Pt.wrapT=jn,Pt.repeat.set(1,1-el-zo),Pt.offset.set(0,zo)),ft>0){if(Pt){const it=rh().clone();it.needsUpdate=!0,it.wrapS=it.wrapT=Ye,it.repeat.set(Math.max(1,pt/9),Math.max(1,ft/9));const Rt=FS[E.id]||15786178,qt=[0,.16,.3,.09,.22][E.id.length%5],le=new oe(Rt).lerp(new oe(8019778),qt).getHex(),te=le,de=new Zt({color:le,map:it,roughness:.95}),on=ke(10125148),je=new g(new U(j,ft,pt),[de,de,on,de,de,de]);je.position.y=ft/2,je.castShadow=!0,je.receiveShadow=!0,H.add(je);const Hn=new g(new be(Lt,$),new ee({map:Pt,toneMapped:!1}));Hn.position.set(0,$/2,pt/2+.01),H.add(Hn),[-1,1].forEach(Re=>{for(let Pe=.7;Pe<ft-.3;Pe+=1.3){const Oe=ce(.28,1.05,.3,14271131);Oe.position.set(Re*(j/2-.04),Pe,pt/2-.15),H.add(Oe)}});const Xe=ce(j+.2,.8,pt+.2,new oe(le).multiplyScalar(.82).getHex());Xe.position.y=.4,H.add(Xe),[-1,1].forEach(Re=>{const Pe=ce(.32,.3,pt+.34,te);Pe.position.set(Re*(j/2+.05),ft-.15,0),H.add(Pe)});const rn=ft>12?5:4,Dn=Math.max(2,Math.round(pt/2.7)),Ci=14996142,He=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Re=>{for(let Ie=0;Ie<rn;Ie++){const R=2.4+Ie*((ft-3.4)/Math.max(1,rn-1));for(let z=0;z<Dn;z++){const K=-pt/2+pt/(Dn+1)*(z+1),et=(Ie*3+z)%5,q=ce(.12,1.66,1.26,Ci);q.position.set(Re*(j/2+.06),R,K),H.add(q);const Mt=new Zt({map:h1(et===0?"shutters":et===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ht=new g(new U(.08,1.4,1),Mt);Ht.position.set(Re*(j/2+.035),R,K),H.add(Ht);const $t=ce(.34,.12,1.42,14206108);if($t.position.set(Re*(j/2+.1),R-.9,K),H.add($t),et===2||et===3){const Jt=He[(Ie+z)%He.length];[-1,1].forEach(ae=>{const ue=ce(.07,1.4,.44,Jt);ue.position.set(Re*(j/2+.1),R,K+ae*.42),H.add(ue)})}if(et===4){const Jt=ce(.4,.42,.66,14078922);Jt.position.set(Re*(j/2+.26),R-.58,K),H.add(Jt);const ae=ce(.03,.34,.58,9407620);ae.position.set(Re*(j/2+.47),R-.58,K),H.add(ae)}}}const Pe=new g(new st(.07,.07,ft,6),ke(9274488));Pe.position.set(Re*(j/2+.1),ft/2,pt/2-.3),H.add(Pe);const Oe=ce(.02,2.2+ft%1.7,1.5,7034176,{transparent:!0,opacity:.1});Oe.position.set(Re*(j/2+.02),1.2,-pt/2+1.6),H.add(Oe)}),At){const Re=It*.8,Pe=Math.min(1,Lt/Re);for(let Oe=0;Oe<vt;Oe++){const Ie=Oe===0?At:At.clone();Ie.needsUpdate=!0,Ie.wrapS=Ie.wrapT=jn;const R=Oe%2===1;Ie.repeat.set(R?-Pe:Pe,1),Ie.offset.set(R?(1+Pe)/2:(1-Pe)/2,0);const z=new g(new be(Lt,It),new ee({map:Ie,toneMapped:!1}));z.position.set(0,$+It*(Oe+.5),pt/2+.012+Oe*.002),H.add(z)}}if(!At&&ft>$+1.4){const Re=Math.max(2,Math.round(j/2.2));for(let Pe=$+1.5;Pe+1.2<ft;Pe+=3)for(let Oe=0;Oe<Re;Oe++){const Ie=-j/2+j/(Re+1)*(Oe+1),R=(Math.round(Pe)+Oe)%3===1?"shutters":"plain",z=h1(R),K=new Zt({map:z,roughness:.55,metalness:.05}),et=new g(new U(1.15,1.55,.1),K);et.position.set(Ie,Pe,pt/2+.05),H.add(et);const q=ce(1.35,.12,.3,15258798);q.position.set(Ie,Pe-.84,pt/2+.09),H.add(q)}}if(Gt){Gt.wrapS=Gt.wrapT=jn;const Re=zS-g1;Gt.repeat.set(1,Re),Gt.offset.set(0,g1);const Pe=1.5/Re,Oe=Lt/Pe,Ie=new g(new be(Lt,Oe),new Zt({map:Gt,color:OS[E.id]||16777215,roughness:1,metalness:0}));Ie.position.set(0,ft-.1+Oe/2,pt/2+.02),H.add(Ie)}const Tn=ce(j-.24,.25,pt-.24,9137997);Tn.position.y=ft+.45,H.add(Tn);const Fe=ce(Lt+1.2,.3,1.6,14469540);Fe.position.set(0,.15,pt/2+.7),H.add(Fe);const qn=ce(Lt+1.2,.06,1.65,9270096);qn.position.set(0,.03,pt/2+.7),H.add(qn)}else{const it=rh().clone();it.needsUpdate=!0,it.wrapS=it.wrapT=Ye,it.repeat.set(Math.max(1,j/9),Math.max(1,ft/9));const Rt=new Zt({color:Q.color,map:it,roughness:.95}),qt=new g(new U(j,ft,pt),Rt);qt.position.y=ft/2,qt.castShadow=!0,qt.receiveShadow=!0,H.add(qt);const le=ce(j+.6,.5,pt+.6,15984328);le.position.y=ft+.2,H.add(le);const te=[...E.id].reduce((de,on)=>de+on.charCodeAt(0),7);CS(H,{w:j,h:ft,d:pt,kind:Q.kind,seed:te,mat:ke})}c(Z,at,j,pt)}if(ft===0&&E.facade){const it=Fo,Rt=5,qt=Fo*Vc,le=Pa("/emy-world-3d/"+E.facade);le.wrapS=le.wrapT=jn,le.repeat.set(.94,1-el-zo),le.offset.set(.03,zo);const te=at>0?Math.PI:0,de=new Yt;de.position.set(Z,.12,at-Math.sign(at)*(pt/2+3.2)),de.rotation.y=te,i.add(de);const on=rh().clone();on.needsUpdate=!0,on.wrapS=on.wrapT=Ye,on.repeat.set(Math.max(1,Rt/9),Math.max(1,it/9));const je=new Zt({color:15786178,map:on,roughness:.95}),Hn=ke(10125148),Xe=new g(new U(qt,it,Rt),[je,je,Hn,je,je,je]);Xe.position.y=it/2,Xe.castShadow=!0,Xe.receiveShadow=!0,de.add(Xe);const rn=new g(new be(qt*1.16,it*1.16),new ee({map:le,toneMapped:!1}));rn.position.set(0,it/2,Rt/2+.01),de.add(rn),[-1,1].forEach(Oe=>{for(let Ie=.7;Ie<it-.3;Ie+=1.3){const R=ce(.26,1.05,.28,14271131);R.position.set(Oe*(qt/2-.04),Ie,Rt/2-.14),de.add(R)}});const Dn=ce(qt+.1,.16,Rt+.1,14271648);Dn.position.y=it+.08,de.add(Dn);const Ci=ce(qt+.06,.18,Rt+.06,9137997);Ci.position.y=it+.25,de.add(Ci);const He=ce(qt+.5,.16,1,14469540);He.position.set(0,.08,Rt/2+.5),de.add(He);const Tn=1.15,Fe=2.15,qn=14205856,Re=ce(Tn,Fe,.26,2365970);Re.position.set(0,Fe/2,Rt/2+.02),de.add(Re),[-1,1].forEach(Oe=>{const Ie=ce(.14,Fe+.12,.34,qn);Ie.position.set(Oe*(Tn/2+.07),(Fe+.12)/2,Rt/2+.05),de.add(Ie)});const Pe=ce(Tn+.42,.2,.38,qn);Pe.position.set(0,Fe+.22,Rt/2+.05),de.add(Pe),c(de.position.x,de.position.z,qt,Rt)}if(!Pt){const it=Math.min(j*.2,2.6),Rt=x1(E.name,it,it*.26);Rt.position.set(0,ft>0?Math.min(ft*.62,ft-1.6):2.2,pt/2+.22),H.add(Rt);const qt=ce(it+.3,it*.26+.3,.12,Ni.ink);qt.position.set(0,Rt.position.y,pt/2+.06),H.add(qt),ft===0&&[-1,1].forEach(le=>{const te=ce(.1,Rt.position.y,.1,9071172);te.position.set(le*(it/2-.08),Rt.position.y/2,pt/2+.2),H.add(te)})}if(!Pt||Q.kind==="villa")switch(Q.kind){case"cinema":{const it=ce(j*.8,2.2,1.2,Ni.ink);it.position.set(0,3.4,pt/2+.7),H.add(it);const Rt=x1(E.name,Math.min(j*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Rt.position.set(0,3.4,pt/2+1.32),H.add(Rt);for(let le=0;le<4;le++){const te=ce(j*.16,.12,1.6,le%2?Ni.cream:Ni.rose);te.position.set(-j*.28+le*j*.19,2.1,pt/2+1),H.add(te)}const qt=ce(3.4,2.4,.2,3811908);qt.position.set(0,1.2,pt/2+.08),H.add(qt);break}case"museum":{for(let it=0;it<4;it++){const Rt=ce(j*.9-it*1.6,.3,1.4,15786950);Rt.position.set(0,.15+it*.3,pt/2+1.6-it*1.2),H.add(Rt)}for(let it=0;it<6;it++){const Rt=new g(new st(.45,.5,ft*.8,10),ke(15918794));Rt.position.set(-j*.36+it*(j*.72)/5,ft*.4,pt/2+.9),H.add(Rt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Rt,qt],le)=>{const te=new g(new Cn(Rt,qt,4),ke(14469020));te.rotation.y=Math.PI/4,te.position.set(-12+le*13,qt/2,-4+le*3),H.add(te)});break}case"mosque":{const it=new g(new Xt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),ke(15326400));it.position.set(0,ft,0),H.add(it);const Rt=new g(new Cn(.25,1.6,8),ke(Ni.gold));Rt.position.set(0,ft+4.7,0),H.add(Rt),[-1,1].forEach(qt=>{const le=new g(new st(.55,.75,16,8),ke(15524036));le.position.set(qt*(j/2+1.2),8,pt/2-1),H.add(le);const te=new g(new Cn(.8,1.8,8),ke(Ni.gold));te.position.set(qt*(j/2+1.2),16.8,pt/2-1),H.add(te)});break}case"arches":{for(let it=0;it<5;it++){const Rt=ce(1,ft*.7,1,15918794);Rt.position.set(-j*.36+it*(j*.72)/4,ft*.35,pt/2+1),H.add(Rt)}break}case"cairoTower":{const it=new g(new st(2.2,3.2,40,12),ke(15129021));it.position.y=20,H.add(it);const Rt=new g(new st(4.4,3.4,3.2,12),ke(15787208));Rt.position.y=33,H.add(Rt);const qt=new g(new st(.6,1.2,8,8),ke(Ni.gold));qt.position.y=39,H.add(qt);break}case"warehouse":{for(let it=0;it<3;it++){const Rt=new g(new st(.55,.55,1.2,10),ke([14048384,7317718,16767370][it]));Rt.position.set(-3+it*2.2,.6,pt/2+2.2),H.add(Rt)}break}case"villa":{const it=Q.setback||0,Rt=pt/2+it,qt=14207400,le=15260864,te=1.15,de=ce(j-.8,.12,it-.6,qt);de.position.set(0,.06,pt/2+it/2),H.add(de);const on=ce(3.2,.14,it-.4,le);on.position.set(0,.08,pt/2+it/2),H.add(on);const je=2.4,Hn=(j-2*je)/2;[-1,1].forEach(He=>{const Tn=ce(Hn,te,.45,le);Tn.position.set(He*(je+Hn/2),te/2,Rt-.3),H.add(Tn);const Fe=ce(Hn+.16,.14,.62,14470575);Fe.position.set(He*(je+Hn/2),te+.07,Rt-.3),H.add(Fe);const qn=T(He*(je+Hn/2),Rt-.3);c(qn.x,qn.z,Hn,.5);const Re=ce(.9,2.7,.9,le);Re.position.set(He*je,1.35,Rt-.3),H.add(Re);const Pe=ce(1.1,.16,1.1,14470575);Pe.position.set(He*je,2.76,Rt-.3),H.add(Pe);const Oe=new g(new Xt(.22,10,8),ke(15128762));Oe.position.set(He*je,3,Rt-.3),H.add(Oe);const Ie=T(He*je,Rt-.3);c(Ie.x,Ie.z,1,1);const R=new Yt;R.position.set(He*je,0,Rt-.35),R.rotation.y=He*1.15;for(let q=0;q<5;q++){const Mt=ce(.05,2.1,.05,2828848);Mt.position.set(He*(.25+q*.32),1.1,0),R.add(Mt)}[.25,2.05].forEach(q=>{const Mt=ce(1.7,.06,.05,2828848);Mt.position.set(He*1.05,q,0),R.add(Mt)}),H.add(R);const z=ce(.45,1.7,it,le);z.position.set(He*(j/2-.25),.85,pt/2+it/2),H.add(z);const K=ce(.6,.14,it,14470575);K.position.set(He*(j/2-.25),1.75,pt/2+it/2),H.add(K);const et=T(He*(j/2-.25),pt/2+it/2);c(et.x,et.z,.55,it)});const Xe=new Yt;Xe.position.set(6.6,0,pt/2+it*.55);const rn=ce(6.2,.1,4,6271186,{roughness:.15,metalness:.15});rn.position.y=.05,Xe.add(rn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([He,Tn,Fe,qn])=>{const Re=ce(Fe,.34,qn,14997434);Re.position.set(He,.17,Tn),Xe.add(Re)}),H.add(Xe);const Dn=T(6.6,pt/2+it*.55);c(Dn.x,Dn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([He,Tn])=>{const Fe=T(He,pt/2+it*Tn);Et(Fe.x,Fe.z,5)});const Ci=new g(new Xt(.18,10,8),ke(16769968,{emissive:16757575,emissiveIntensity:1.2}));Ci.position.set(2.6,2.9,pt/2+.3),H.add(Ci);break}case"cafe":{const it=ce(j*.9,.2,2.4,Ni.rose);it.position.set(0,3.2,pt/2+1.1),H.add(it);for(let Rt=0;Rt<3;Rt++){const qt=new g(new st(.55,.55,.1,12),ke(16182488));qt.position.set(-3.2+Rt*3.2,.85,pt/2+2.6),H.add(qt);const le=new g(new st(.08,.08,.85,6),ke(7034176));le.position.set(-3.2+Rt*3.2,.42,pt/2+2.6),H.add(le)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const it=ke(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Rt,qt,le,te])=>{const de=new g(new U(le||.4,1.2,te||.4),it);de.position.set(Rt,.6,qt),H.add(de)});break}case"gas":{const it=ce(12,.5,8,15918794);it.position.set(0,4.6,0),H.add(it),[-3,3].forEach(Rt=>{const qt=ce(.9,1.8,.6,14048384);qt.position.set(Rt,.9,0),H.add(qt)});break}case"garden":{const it=new g(new kn(2.6,.25,6,16,Math.PI),ke(Ni.rose));it.position.set(0,2.6,0),H.add(it);for(let Rt=0;Rt<4;Rt++){const qt=ce(.8,.1,.8,16182488);qt.position.set(-6+Rt*4,.55,5),H.add(qt)}break}case"hall":{const it=new g(new st(6,6,j*.9,16,1,!0,0,Math.PI),ke(15260864,{side:Ce}));it.rotation.z=Math.PI/2,it.position.set(0,ft*.8,0),H.add(it);break}}const ht=T(0,pt/2+2.5),bt={x:ht.x,z:ht.z};o.set(E.id,{place:E,center:{x:Z,z:at},entrance:bt,group:H})}const C=b-v+26+54*2,B=(v+b)/2,k=d1().clone();k.needsUpdate=!0,k.wrapS=k.wrapT=Ye,k.repeat.set(C/4,l*2/4);const x=new g(new U(C,.12,l*2),new Zt({color:10129539,map:k,roughness:1}));x.position.set(B,0,0),x.receiveShadow=!0,i.add(x),s.push({minX:B-C/2,maxX:B+C/2,minZ:-l,maxZ:l,h:.06});const w=1.15;[-1,1].forEach(E=>{const Q=[];for(let at=B-C/2;at<B+C/2;at+=w+.06){const mt=new U(w,.2,.36);mt.translate(at+w/2,.1,E*(l+.18)),Q.push(mt)}const J=ml(Q,!1),Z=new g(J,ke(13616038));Z.receiveShadow=!0,Z.castShadow=!0,i.add(Z)});const N=new Map;function L(E,Q,J,Z){const at=E.uuid+"|"+Q+"|"+J+"|"+Z;let mt=N.get(at);return mt||(mt=E.clone(),mt.needsUpdate=!0,mt.wrapS=Ye,mt.wrapT=jn,mt.repeat.set(Q,J),mt.offset.set(0,Z),N.set(at,mt)),mt}const O=new Map;function W(E,Q){let J=O.get(E);J||(J={done:!1,subs:[],tex:null},O.set(E,J),Pa(E,Z=>{J.tex=Z,J.done=!0,J.subs.forEach(at=>at(Z)),J.subs.length=0})),J.done?Q(J.tex):J.subs.push(Q)}const G=po.filter(E=>E.facade&&m1[E.id]);[1,-1].forEach(E=>{let Q=E>0?b+u:v-u;for(let J=0;J<15;J++){const Z=8+J*7%6,at=8+J*5%9+J%4*2,mt=10+J*3%5;[-1,1].forEach(St=>{const P=Q+E*Z/2,T=St*(l+d+mt/2+J%3*1.4),H=new Yt;H.position.set(P,.12,T),H.rotation.y=St>0?Math.PI:0,i.add(H);const ut=G[(J*5+(St>0?3:0)+(E>0?7:0))%G.length],yt="/emy-world-3d/"+ut.facade,gt="/emy-world-3d/art/storeys/g_"+ut.id+".webp",kt=[16777215,16182492,15391942,16643302,15720909,15918290],Ot=kt[(J+(St>0?2:0)+(E>0?4:0))%kt.length],pt=Math.min(Fo,Math.max(2.6,at-2.2)),fe=f1*p1,It=Math.max(1,Math.min(3,Math.round((at-pt)/fe))),vt=It*fe,ft=pt+vt,Pt=pt*Vc,At=ke(10125148),Kt=[{i:0,w:mt},{i:1,w:mt},{i:4,w:Z},{i:5,w:Z}],Gt=[At,At,At,At,At,At],pe=[At,At,At,At,At,At];Kt.forEach(j=>{Gt[j.i]=new ee({color:Ot,toneMapped:!1}),pe[j.i]=new ee({color:Ot,toneMapped:!1})});const $=new g(new U(Z,pt,mt),Gt);if($.position.y=pt/2,H.add($),vt>.4){const j=new g(new U(Z,vt,mt),pe);j.position.y=pt+vt/2,H.add(j)}W(yt,j=>{Kt.forEach(ht=>{const bt=Gt[ht.i];bt.map=L(j,Math.max(1,Math.round(ht.w/Pt)),1-el-zo,zo),bt.needsUpdate=!0})}),W(gt,j=>{Kt.forEach(ht=>{const bt=pe[ht.i];bt.map=L(j,Math.max(1,Math.round(ht.w/(fe*.8))),It,0),bt.needsUpdate=!0})});const Lt=ce(Z+.4,.42,mt+.4,11047290);Lt.position.set(P,ft+.21,T),i.add(Lt),c(P,T,Z,mt)}),Q+=E*(Z+u)}});const ot=9071172,Y=7032625;function lt(E,Q,J=.62,Z=0){const at=new Yt,mt=ce(J,J,J,ot);mt.position.y=J/2,at.add(mt),[-1,1].forEach(P=>{const T=ce(J*.08,J*.9,J*1.02,Y);T.position.set(P*J*.32,J/2,0),at.add(T)});const St=ce(J*1.02,J*.08,J*1.02,Y);return St.position.y=J*.96,at.add(St),at.position.set(E,.12,Q),at.rotation.y=Z,i.add(at),c(E,Q,J,J),at}function _t(E,Q,J){const Z=new Yt,at=ce(1.7,.09,.46,ot);at.position.y=.45,Z.add(at);const mt=ce(1.7,.42,.08,ot);return mt.position.set(0,.72,-.19),Z.add(mt),[-.72,.72].forEach(St=>{const P=ce(.1,.45,.42,Y);P.position.set(St,.22,0),Z.add(P)}),Z.position.set(E,.12,Q),Z.rotation.y=J,i.add(Z),c(E,Q,1.7,.6),Z}function rt(E,Q,J){const Z=new Yt,at=ce(2,.16,1.1,ot);at.position.y=.78,Z.add(at),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([St,P])=>{const T=ce(.08,.34,.08,Y);T.position.set(St*.92,.98,P*.48),Z.add(T)}),[-.72,.72].forEach(St=>{const P=new g(new st(.42,.42,.1,14),ke(4863268));P.rotation.z=Math.PI/2,P.position.set(St,.42,.6),Z.add(P)});const mt=ce(.08,.08,1.5,Y);return mt.position.set(0,.62,-1.2),mt.rotation.x=-.16,Z.add(mt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([St,P],T)=>{const H=new g(new Xt(.24,10,8),ke(T%2?13215864:14205850));H.scale.set(1,.8,.9),H.position.set(St,.98,P),Z.add(H)}),Z.position.set(E,.12,Q),Z.rotation.y=J,i.add(Z),c(E,Q,2,1.2),Z}function Et(E,Q,J=4.4){const Z=new Yt,at=new g(new st(.13,.2,J*.55,8),ke(8018490));at.position.y=J*.28,Z.add(at);const mt=ke(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([St,P,T,H])=>{const ut=new g(new Xt(1*H,10,8),mt);ut.position.set(St,J*P,T),ut.scale.set(1.1,.9,1.1),Z.add(ut)}),Z.position.set(E,.12,Q),i.add(Z),c(E,Q,.5,.5),Z}const Bt=(E,Q,J=2.4)=>{let Z=E;for(let at=0;at<12;at++){const mt=M.find(St=>St.side===Q&&Math.abs(St.x-Z)<(St.gap||J));if(!mt)break;Z=mt.x+(mt.gap||J)}return Z},ct=14,xt=Math.ceil((B-C/2+6)/ct)*ct;for(let E=xt;E<B+C/2-6;E+=ct)[-1,1].forEach(Q=>{const J=GS(),Z=Q*(l+.75);J.position.set(Bt(E+(Q>0?0:ct/2),Q),.12,Z),i.add(J),c(J.position.x,Z,.5,.5)});for(let E=xt-5;E<B+C/2-8;E+=27)[-1,1].forEach(Q=>{const J=VS(5.2),Z=Q*(l+.9);J.position.set(Bt(E+(Q>0?9:0),Q),.12,Z),i.add(J),c(J.position.x,Z,.6,.6)});const Dt=l+1,Nt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[E,Q,J,Z]of Nt){const at=J*Dt,mt=Bt(Q,J);E==="crate"?lt(mt,at,.6,Z):E==="bench"?_t(mt,at,J>0?Math.PI:0):E==="cart"?rt(mt,at,J>0?Math.PI:0):Et(mt,at,Z)}const Qt=(E,Q)=>{let J=0;for(const Z of s)E>Z.minX&&E<Z.maxX&&Q>Z.minZ&&Q<Z.maxZ&&(J=Math.max(J,Z.h));return J};i.updateMatrixWorld(!0);const jt=new Map;i.traverse(E=>{if(!E.isMesh||!E.geometry||E.userData.dynamic)return;const Q=E.material;if(!Q||Array.isArray(Q)||Q.transparent||Q.uniforms||Q.map||!E.geometry.getAttribute("uv")||!E.geometry.getAttribute("normal"))return;jt.has(Q.uuid)||jt.set(Q.uuid,{mat:Q,geos:[],meshes:[]});const J=jt.get(Q.uuid),Z=E.geometry.clone();Z.applyMatrix4(E.matrixWorld),J.geos.push(Z),J.meshes.push(E)});let Ct=0,Ut=0;jt.forEach(({mat:E,geos:Q,meshes:J})=>{if(Q.length<2){Q.forEach(mt=>mt.dispose());return}const Z=ml(Q,!1);if(!Z){Q.forEach(mt=>mt.dispose());return}Q.forEach(mt=>mt.dispose());const at=new g(Z,E);at.castShadow=!0,at.receiveShadow=!0,at.name="merged-static",i.add(at),J.forEach(mt=>{mt.parent&&mt.parent.remove(mt)}),Ct+=J.length,Ut+=J.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Ut};const dt=E=>r.forEach(Q=>Q(E));return nl===0&&Pu(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:Qt,update:dt,ready:HS}}const v1={skin:15779488,hair:7161134};function Gn(i,t={}){return new Zt({color:i,roughness:.85,metalness:0,...t})}function XS(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new tn(t);return o.wrapS=o.wrapT=Ye,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function As(i,t,e,n,s){const o=new Yt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Fn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function y2(i={}){const{height:t=1,skin:e=v1.skin,hair:n=v1.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Yt,u=new Yt;u.name="body",d.add(u);const h=Gn(e,{roughness:.72}),f=Gn(n,{roughness:.9}),_=XS(3),y=Gn(s,{roughness:.92,map:_}),p=Gn(o,{roughness:.92,map:_}),m=Gn(r,{roughness:.6}),M=Gn(new oe(s).multiplyScalar(.82).getHex(),{roughness:.9,map:_}),v=Gn(new oe(o).multiplyScalar(.84).getHex(),{roughness:.9,map:_}),b=As(u,"hips",0,.62,0),I=As(b,"torso",0,0,0),D=new g(new st(.08,.076,.12,16),y);D.position.y=.06,I.add(D);const C=new g(new st(.104,.08,.19,16),y);C.position.y=.195,C.scale.set(1,1,.7),I.add(C);for(const vt of[1,-1]){const ft=new g(new Xt(.03,12,10),y);ft.position.set(.088*vt,.262,0),ft.scale.set(1.1,.75,.85),I.add(ft)}const B=new g(new st(.04,.055,.045,14),y);B.position.y=.286,I.add(B);const k=new g(new kn(.041,.007,6,16),M);k.position.y=.306,k.rotation.x=Math.PI/2,I.add(k);const x=new g(new U(.012,.1,.008),M);x.position.set(0,.225,.07),I.add(x);const w=Gn(3090982,{roughness:.4});for(let vt=0;vt<3;vt++){const ft=new g(new Xt(.0055,10,8),w);ft.position.set(0,.19+vt*.033,.075),ft.scale.set(1,1,.55),I.add(ft)}const N=new g(new st(.085,.082,.026,16),M);if(N.position.y=.004,I.add(N),c){const vt=new st(.084,.168,.27,40,6,!0),ft=vt.attributes.position;for(let Gt=0;Gt<ft.count;Gt++){const pe=ft.getX(Gt),$=ft.getY(Gt),Lt=ft.getZ(Gt),j=Math.atan2(Lt,pe),ht=(.135-$)/.27,bt=1+.045*Math.sin(j*11)*ht+.02*Math.sin(j*23)*ht;ft.setX(Gt,pe*bt),ft.setZ(Gt,Lt*bt),ft.setY(Gt,$-.012*ht*ht)}vt.computeVertexNormals();const Pt=new g(vt,p);Pt.position.y=-.115,Pt.material.side=Ce,b.add(Pt);const At=new g(new st(.099,.096,.04,28),v);At.position.y=.014,b.add(At);const Kt=new g(new kn(.169,.006,6,28),v);Kt.rotation.x=Math.PI/2,Kt.position.y=-.252,b.add(Kt)}else{const vt=new g(new st(.079,.098,.17,14),p);vt.position.y=-.072,b.add(vt)}const L=As(I,"neck",0,.3,0);Fn(L,new st(.026,.03,.055,10),h,.018);const O=As(L,"head",0,.055,0),W=.075,G=W*.9;Fn(O,new Xt(W,22,18),h,G).scale.set(.9,1.06,.94);const Y=Math.PI/2,lt=1.5,_t=new g(new Xt(W*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);_t.position.y=G+.001,_t.scale.set(.94,1.06,.97),O.add(_t);const rt=new g(new Xt(W*1.045,30,20,Y+lt/2,Math.PI*2-lt,Math.PI*.26,Math.PI*.2),f);rt.position.y=G+.001,rt.scale.set(.94,1.06,.97),O.add(rt);const Et=new g(new Xt(W*1.045,30,20,Y+lt/2,Math.PI*2-lt,Math.PI*.4,Math.PI*.46),f);Et.position.y=G,Et.scale.set(.94,1.06,.97),O.add(Et);const Bt=new g(new Xt(W*.86,26,16),f);Bt.position.set(0,G+.029,.02),Bt.scale.set(1.06,.4,1),Bt.rotation.x=-.22,O.add(Bt);for(const vt of[1,-1]){const ft=new g(new Xt(.016,8,6),h);ft.position.set(.07*vt,G-.004,-.004),ft.scale.set(.5,1,.8),O.add(ft)}if(c){const vt=Math.PI*(.72+l*2.2),ft=new g(new Xt(W*.99,30,24,Y+lt/2,Math.PI*2-lt,0,vt),f);ft.position.set(0,G-.004,-.01),ft.scale.set(1,1.42,1.03),ft.material.side=Ce,O.add(ft)}const ct=(vt,ft)=>{const Pt=vt/.0675,At=(ft-G)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Pt*Pt-At*At))},xt=Gn(16183783,{roughness:.26}),Dt=Gn(4861724,{roughness:.22}),Nt=Gn(1707784,{roughness:.18}),Qt=Gn(16776696,{roughness:.08}),jt=Gn(2824720,{roughness:.5}),Ct=Gn(new oe(e).multiplyScalar(.9).getHex(),{roughness:.6}),Ut=Gn(new oe(e).multiplyScalar(.46).getHex(),{roughness:.65}),dt=Gn(new oe(e).multiplyScalar(.84).getHex(),{roughness:.8}),E=G+.009,Q=.027;for(const vt of[1,-1]){const ft=Q*vt,Pt=ct(Q,E)-.0075;Fn(O,new Xt(.0185,14,10),dt,E+.001,ft,Pt-.006).scale.set(1.05,.86,.5),Fn(O,new Xt(.0155,16,12),xt,E,ft,Pt).scale.set(1,.86,.56),Fn(O,new Xt(.009,14,12),Dt,E-4e-4,ft,Pt+.0145).scale.set(1,1,.35),Fn(O,new Xt(.005,12,10),Nt,E-4e-4,ft,Pt+.017).scale.set(1,1,.3),Fn(O,new Xt(.0022,8,8),Qt,E+.004,ft-.003,Pt+.0182).scale.set(1,1,.6);const Lt=Fn(O,new Xt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),h,E+.0016,ft,Pt+.0012);Lt.scale.set(1.08,.92,.74),Lt.rotation.x=-.44,Fn(O,new Xt(.0135,12,10),dt,E+.0135,ft,Pt+.002).scale.set(1.15,.34,.42);const ht=Fn(O,new kn(.0138,.0019,5,14,Math.PI*.95),jt,E+.0092,ft,Pt+.0062);ht.rotation.z=Math.PI*.04;const bt=Fn(O,new kn(.0114,.0024,5,12,Math.PI*.62),jt,E+.0182,ft,Pt+.0015);bt.scale.set(1.25,1,.55),bt.rotation.z=Math.PI*.19}const J=ct(0,G+.002);Fn(O,new Ei(.0055,.02,3,8),h,G-.004,0,J-.001).scale.set(.9,1,.8),Fn(O,new Xt(.0066,14,12),h,G-.0155,0,J+.0025).scale.set(1.3,.52,.85),Fn(O,new Xt(.0072,10,8),dt,G-.0225,0,J+.001).scale.set(1.15,.4,.6);const St=G-.0335,P=ct(0,St)-.001;Fn(O,new Xt(.0105,14,12),Ct,St+.0022,0,P+.001).scale.set(1.36,.21,.28),Fn(O,new Xt(.0105,14,12),Ct,St-.0026,0,P+.0015).scale.set(1.24,.26,.3),Fn(O,new U(.03,.0034,.005),Ut,St,0,P+.0026);for(const vt of[1,-1])Fn(O,new Xt(.0037,8,8),Ut,St+.0016,.0148*vt,P+.0015).scale.set(1,.7,.6);function ut(vt){const ft=vt==="L"?1:-1,Pt=As(I,`shoulder${vt}`,.086*ft,.252,0);Pt.rotation.z=.13*ft;const At=new g(new Xt(.032,16,12),y);At.position.set(0,.004,0),At.scale.set(1.15,.95,1.05),Pt.add(At);const Kt=new g(new Ei(.028,.085,3,10),y);Kt.position.y=-.062,Pt.add(Kt);const Gt=new g(new st(.0315,.0305,.028,14),M);Gt.position.y=-.114,Pt.add(Gt);const pe=As(Pt,`elbow${vt}`,0,-.126,0);pe.rotation.x=.16;const $=new g(new Ei(.0235,.105,3,10),h);$.position.y=-.078,pe.add($);const Lt=new Yt;Lt.name=`hand${vt}`,Lt.position.y=-.152;const j=new g(new Ei(.0195,.03,3,10),h);j.position.y=-.014,j.scale.set(1.05,1,.66),Lt.add(j);for(let bt=0;bt<4;bt++){const it=new g(new Ei(.0062,.032,2,6),h);it.position.set(-.0125+bt*.0086,-.05,.001),it.rotation.z=(bt-1.5)*.06,it.rotation.x=.1,Lt.add(it)}const ht=new g(new Ei(.0072,.024,2,6),h);return ht.position.set(.02,-.026,.007),ht.rotation.z=-.95,Lt.add(ht),pe.add(Lt),{shoulder:Pt,elbow:pe}}ut("L"),ut("R");function yt(vt){const ft=vt==="L"?1:-1,Pt=As(b,`hip${vt}`,.046*ft,-.02,0),At=new g(new Ei(.04,.2,3,9),c?h:p);if(At.position.y=-.12,Pt.add(At),!c){const Lt=new g(new st(.038,.036,.02,12),v);Lt.position.y=-.255,Pt.add(Lt)}const Kt=As(Pt,`knee${vt}`,0,-.28,0),Gt=new g(new Ei(.032,.2,3,9),h);Gt.position.y=-.11,Kt.add(Gt);const pe=As(Kt,`ankle${vt}`,0,-.28,0),$=new g(new U(.07,.045,.125),m);return $.position.set(0,-.014,.028),pe.add($),{hip:Pt,knee:Kt,ankle:pe}}if(yt("L"),yt("R"),a){const vt=Gn(a,{roughness:.7}),ft=new U(.036,.36,.018),Pt=new g(ft,vt);Pt.position.set(.046,.148,.061),Pt.rotation.z=-.6,Pt.rotation.x=.04,I.add(Pt);const At=new g(ft,vt);At.position.set(.046,.148,-.061),At.rotation.z=.6,At.rotation.x=-.04,I.add(At);const Kt=new g(new U(.036,.022,.15),vt);Kt.position.set(-.057,.297,0),Kt.rotation.z=.06,I.add(Kt);const Gt=new g(new U(.15,.13,.07),vt);Gt.position.set(.155,-.055,-.015),Gt.rotation.z=-.08,b.add(Gt);const pe=new g(new U(.155,.045,.075),vt);pe.position.set(.155,.008,-.015),pe.rotation.z=-.08,b.add(pe)}const gt=new g(new _i(.34,18),new ee({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));gt.rotation.x=-Math.PI/2,gt.position.y=.015,d.add(gt),d.scale.setScalar(t);const kt=new SS(u),Ot=qS(),pt={idle:kt.clipAction(Ot.idle),walk:kt.clipAction(Ot.walk),run:kt.clipAction(Ot.run)};pt.idle.play();let fe="idle";function It(vt,ft=.18){if(fe===vt)return;const Pt=pt[vt];if(!Pt)return;const At=pt[fe];Pt.reset(),Pt.setEffectiveWeight(1),Pt.play(),At&&At.crossFadeTo(Pt,ft,!1),fe=vt}return{root:d,mixer:kt,actions:pt,play:It,get current(){return fe},shadow:gt}}function Be(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Ya(`${i}.${t}`,e,s)}function qS(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),u=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],h=e(u),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],_=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],y=new za("walk",.95,[Be("hipL","rotation[x]",t,n),Be("hipR","rotation[x]",t,s),Be("kneeL","rotation[x]",t,o),Be("kneeR","rotation[x]",t,r),Be("ankleL","rotation[x]",t,a),Be("ankleR","rotation[x]",t,c),Be("shoulderL","rotation[x]",t,l),Be("shoulderR","rotation[x]",t,d),Be("elbowL","rotation[x]",t,u),Be("elbowR","rotation[x]",t,h),Be("hips","position[y]",t,f),Be("hips","rotation[z]",t,_),Be("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Be("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Be("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new za("run",.62,[Be("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Be("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Be("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Be("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Be("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Be("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Be("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Be("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Be("hips","position[y]",i,[.6,.65,.6,.65,.6]),Be("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Be("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Be("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new za("idle",3.6,[Be("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Be("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Be("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Be("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Be("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:y,run:p,idle:m}}function _s(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Zt({color:11969670,roughness:.95}),d=new Zt({color:9075296,roughness:.95});[-1,1].forEach(C=>{const B=new g(new U(.34,c,.42),d);B.position.set(C*(e/2+.17),c/2,o),i.add(B)});const u=new g(new U(e+.68,.34,.42),d);u.position.set(0,c-.17,o),i.add(u);const h=new Zt({color:13812644,roughness:.9});[-1,1].forEach(C=>{const B=new g(new U(.26,c+.3,.16),h);B.position.set(C*(e/2+.55),(c+.3)/2,o+.26),i.add(B)});const f=new g(new U(e+1.36,.3,.16),h);f.position.set(0,c+.15,o+.26),i.add(f);const _=new g(new U(a,.2,r+.4),new Zt({color:s,roughness:1}));_.position.set(0,-.1,o+r/2),i.add(_);const y=new g(new U(e+.3,.06,.24),d);y.position.set(0,.03,o+.1),i.add(y),[-1,1].forEach(C=>{const B=new g(new U(.3,c,r),l);B.position.set(C*(a/2),c/2,o+r/2),i.add(B)});const p=new g(new U(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new U(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const M=Math.min(a-1.2,3),v=new g(new be(M,2.4),new ee({color:16773327}));v.position.set(0,c*.5,o+r-.13),i.add(v);const b=new g(new U(.07,2.4,.05),d);b.position.set(0,c*.5,o+r-.12),i.add(b);const I=new g(new U(M+.3,.12,.24),d);I.position.set(0,c*.5-1.26,o+r-.2),i.add(I);const D=new Te(16768168,1.2,11,1.6);D.position.set(0,c*.7,o+r*.55),i.add(D)}const oi=18,wn=17,yn=6;function Se(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}let Qs=null;function YS(){if(Qs)return Qs;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return Qs=new tn(i),Qs.colorSpace=ve,Qs.wrapS=Qs.wrapT=Ye,Qs.repeat.set(3,3),Qs}function Gc(i,t,e){const n=new Yt;n.position.set(i,0,t);const s=new g(new U(1.1,1,1.1),Se(14998472));s.position.y=.5,n.add(s);const o=new g(new U(1.2,.06,1.2),Se(13352870));o.position.y=1.03,n.add(o);const r=new g(new U(1.04,1,1.04),new Zt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new U(1.08,.05,1.08),Se(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new U(.62,.02,.62),Se(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function $S(){const i=new Yt,t=new g(new st(.14,.1,.34,12),Se(11822394));t.position.y=.17,i.add(t);const e=new g(new st(.07,.12,.12,12),Se(11033138));return e.position.y=.38,i.add(e),i}function ZS(){const i=new Yt,t=new g(new st(.11,.15,.36,8),Se(3095108));t.position.y=.18,i.add(t);const e=new g(new Xt(.1,10,8),Se(3819088));return e.position.y=.42,i.add(e),i}function KS(){const i=new Yt,t=new g(new Xt(.16,12,10),Se(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function JS(){const i=new Yt,t=new g(new st(.2,.12,.14,14),Se(9071162));return t.position.y=.08,i.add(t),i}function w1(i,t,e,n){const s=new Yt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new U(.9,1.1,.9),Se(14208438));o.position.y=.55,s.add(o);const r=new g(new st(.22,.3,1.1,10),Se(e));r.position.y=1.65,s.add(r);const a=new g(new Xt(.2,12,10),Se(e));return a.position.y=2.32,s.add(a),s}function jS(i){const t=new ji;t.background=new oe(2760984),t.fog=new Ri(2760984,34,70);const e={minX:-oi/2+.6,maxX:oi/2-.6,minZ:-wn/2+.6,maxZ:wn/2-.6},n=new g(new U(oi,.2,wn),new Zt({map:YS(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new U(oi,.24,wn),Se(7035464));s.position.y=yn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new U(oi,.34,.4),Se(6048828));Ut.position.set(0,yn-.2,Ct*3.4),t.add(Ut)}for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new U(.4,.3,wn),Se(6048828));Ut.position.set(Ct*3.6,yn-.22,0),t.add(Ut)}const o=Se(12364428),r=Se(9402974),a=(Ct,Ut,dt,E,Q,J)=>{const Z=new g(new U(Ct,Ut,dt),o);return Z.position.set(E,Q,J),t.add(Z),Z};a(oi,yn,.3,0,yn/2,-wn/2),a(.3,yn,wn,-oi/2,yn/2,0),a(.3,yn,wn,oi/2,yn/2,0);const c=3;[[-10.5/2,0],[(oi/2+c/2)/2,0]].forEach(([Ct])=>{a(oi/2-c/2,yn,.3,Ct,yn/2,wn/2)});const l=new g(new U(c,yn-2.9,.3),o);l.position.set(0,yn-(yn-2.9)/2,wn/2),t.add(l),_s(t,{D:wn,doorW:3,H:yn}),[[-oi/2+.2,0],[oi/2-.2,0]].forEach(([Ct])=>{const Ut=new g(new U(.12,.5,wn),r);Ut.position.set(Ct,.25,0),t.add(Ut)});const d=new g(new U(oi,.5,.12),r);d.position.set(0,.25,-wn/2+.2),t.add(d);const u=new g(new U(oi/2-c/2,.5,.12),r);u.position.set(-10.5/2,.25,wn/2-.2),t.add(u);const h=u.clone();h.position.x=(oi/2+c/2)/2,t.add(h);const f=3.4,_=f*(1200/960),y=.85+_/2;if(i.interior){const Ct=new $a().load("/emy-world-3d/"+i.interior);Ct.colorSpace=ve;const Ut=new g(new be(f,_),new ee({map:Ct,toneMapped:!1}));Ut.position.set(0,y,-wn/2+.19),t.add(Ut);const dt=Se(3811868,{roughness:.6});[[0,_/2+.09,f+.36,.18],[0,-_/2-.09,f+.36,.18]].forEach(([Q,J,Z,at])=>{const mt=new g(new U(Z,at,.14),dt);mt.position.set(Q,y+J,-wn/2+.22),t.add(mt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Q])=>{const J=new g(new U(.18,_+.36,.14),dt);J.position.set(Q,y,-wn/2+.22),t.add(J)});const E=new g(new U(.7,.34,.05),Se(2761504));E.position.set(f/2+.9,1.9,-wn/2+.18),t.add(E)}t.add(Gc(-6.4,-4.6,$S())),t.add(Gc(-6.4,-1.2,ZS())),t.add(Gc(6.4,-4.6,KS())),t.add(Gc(6.4,-1.2,JS())),t.add(w1(-5.2,3.4,4871520,.5)),t.add(w1(5.2,3.4,5917244,-.5));const p=new Yt;p.position.set(0,0,1.6);const m=Se(7166526),M=Se(9270344),v=Se(13214812,{metalness:.45,roughness:.45}),b=new g(new U(1.4,.35,3),m);b.position.y=.18,p.add(b);const I=new g(new U(1.15,.85,2.7),M);I.position.y=.78,p.add(I);const D=new g(new U(1.24,.12,2.8),m);D.position.y=1.27,p.add(D);const C=new g(new U(1.06,.14,2.5),M);C.position.y=1.39,p.add(C),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Ut])=>{const dt=new g(new U(.1,.9,.1),v);dt.position.set(Ct,.8,Ut),p.add(dt)}),[.42,1.08].forEach(Ct=>{const Ut=new g(new U(1.19,.05,2.74),v);Ut.position.set(0,Ct,0),p.add(Ut)});const B=new g(new U(.86,.62,.06),v);B.position.set(0,1.1,-1.36),p.add(B),[-1,1].forEach(Ct=>{const Ut=new g(new U(.07,.03,.03),Se(1776152));Ut.position.set(Ct*.08,1.16,-1.41),p.add(Ut);const dt=new g(new U(.09,.02,.03),Se(2375790));dt.position.set(Ct*.08,1.2,-1.41),p.add(dt)});const k=new g(new U(.045,.1,.04),m);k.position.set(0,1.1,-1.41),p.add(k),t.add(p);const x=new Yt;x.position.set(0,0,-5.8);const w=new g(new st(.55,.65,1.1,12),Se(14208438));w.position.y=.55,x.add(w),x.scale.setScalar(1.4);const N=Se(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),L=Se(11041826,{metalness:.7,roughness:.4}),O=Se(2375790,{metalness:.25,roughness:.65}),W=new g(new st(.06,.08,.34,8),L);W.position.set(0,1.24,0),x.add(W);const G=new g(new U(.46,.54,.1),N);G.position.set(0,1.62,0),x.add(G);const ot=new g(new U(.54,.26,.16),O);ot.position.set(0,1.94,-.02),x.add(ot);for(let Ct=0;Ct<4;Ct++){const Ut=new g(new U(.055,.26,.02),L);Ut.position.set(-.19+Ct*.125,1.94,.07),x.add(Ut)}[-1,1].forEach(Ct=>{const Ut=new g(new U(.11,.06,.04),Se(1776152));Ut.position.set(Ct*.1,1.69,.06),x.add(Ut);const dt=new g(new U(.13,.03,.04),O);dt.position.set(Ct*.1,1.75,.06),x.add(dt)});const Y=new g(new U(.07,.14,.07),L);Y.position.set(0,1.6,.07),x.add(Y);const lt=new g(new U(.13,.03,.04),Se(7031326));lt.position.set(0,1.49,.06),x.add(lt);const _t=new g(new U(.1,.16,.07),O);_t.position.set(0,1.38,.05),x.add(_t),t.add(x);const rt=Se(3813416,{metalness:.5,roughness:.5}),Et=Se(8003368);for(let Ct=0;Ct<5;Ct++){const Ut=new g(new st(.05,.06,.95,8),rt);Ut.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Ut);const dt=new g(new Xt(.08,8,6),Se(13214812,{metalness:.6,roughness:.4}));if(dt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(dt),Ct<4){const E=new g(new st(.03,.03,1.6,6),Et);E.rotation.z=Math.PI/2,E.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(E)}}[-1,1].forEach(Ct=>{const Ut=new Yt;Ut.position.set(Ct*7.4,0,5.6);const dt=new g(new U(.6,.14,2.4),Se(7031344));dt.position.y=.46,Ut.add(dt),[-.9,.9].forEach(E=>{const Q=new g(new U(.5,.44,.16),Se(4862752));Q.position.set(0,.22,E),Ut.add(Q)}),t.add(Ut)});const Bt=new Qi(16771532,6969930,1.15);t.add(Bt),[-5.2,0,5.2].forEach(Ct=>{const Ut=new Te(16769720,26,20,2);Ut.position.set(0,yn-.9,Ct),t.add(Ut);const dt=new g(new st(.42,.3,.16,12),Se(3813416));dt.position.set(0,yn-.62,Ct),t.add(dt);const E=new g(new Xt(.16,10,8),Se(16773328,{emissive:16767392,emissiveIntensity:1.8}));E.position.set(0,yn-.78,Ct),t.add(E)});const ct=new su(16770752,40,12,.62,.7,1.6);ct.position.set(0,yn-.7,-4.6),ct.target.position.set(0,y,-wn/2),t.add(ct),t.add(ct.target);const xt=new su(16768160,34,10,.5,.75,1.6);xt.position.set(0,yn-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Dt=new Yt;Dt.position.set(0,0,-4);const Nt=new g(new kn(1,.07,8,26),Se(16767370,{emissive:16767370,emissiveIntensity:.5}));Nt.rotation.x=-Math.PI/2,Nt.position.y=.05,Dt.add(Nt),t.add(Dt);let Qt=0;const jt=Ct=>{Qt+=Ct,Nt.scale.setScalar(1+Math.sin(Qt*3)*.04),x.rotation.y=Math.sin(Qt*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:wn/2-1.2,r:1.6},update:jt}}const Vi=18,pn=22,Kn=8.4;function Rs(i,t={}){return new Zt({color:i,roughness:.92,metalness:.02,...t})}let to=null;function QS(){if(to)return to;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return to=new tn(i),to.colorSpace=ve,to.wrapS=to.wrapT=Ye,to.repeat.set(2,3),to}function tb(i){const t=new ji;t.background=new oe(2759958),t.fog=new Ri(2759958,30,60),t.add(new wo(16773336,.85));const e=new Qi(16771528,6965812,.7);t.add(e);const n=new Zo(16769712,.55);n.position.set(4,9,6),t.add(n);const s=Rs(13351060),o=Rs(10259050),r=Rs(5913126),a=Rs(13214812,{metalness:.5,roughness:.45}),c=new g(new U(Vi,.2,pn),o);c.position.y=-.1,t.add(c);const l=new g(new be(Vi-4.6,pn-4),new Zt({map:QS(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(W,G,ot,Y,lt,_t)=>{const rt=new g(new U(Y,lt,_t),s);return rt.position.set(W,G,ot),t.add(rt),rt};d(0,Kn/2,-pn/2,Vi,Kn,.4),d(-Vi/2,Kn/2,0,.4,Kn,pn),d(Vi/2,Kn/2,0,.4,Kn,pn);const u=3.4;[-1,1].forEach(W=>{d(W*(Vi/2+u/2)/2,Kn/2,pn/2,Vi/2-u/2,Kn,.4)}),d(0,Kn-.5,pn/2,u,1,.4),_s(t,{D:pn,doorW:u,H:Kn});const h=new g(new U(Vi,.3,pn),Rs(9271900));h.position.y=Kn,t.add(h);for(let W=-4;W<=4;W++){const G=new g(new U(Vi-.6,.34,.5),r);G.position.set(0,Kn-.3,W*2.4),t.add(G)}const f=[-7.6,-3.2,1.2,5.6],_=4.6;[-1,1].forEach(W=>{const G=W*6.4;f.forEach(ot=>{const Y=new g(new U(.8,_,.8),s);Y.position.set(G,_/2,ot),t.add(Y);const lt=new g(new U(1.05,.22,1.05),o);lt.position.set(G,_+.11,ot),t.add(lt)});for(let ot=0;ot<f.length-1;ot++){const Y=(f[ot+1]-f[ot])/2-.4,lt=new g(new kn(Y,.22,8,14,Math.PI),s);lt.position.set(G,_+.22,(f[ot]+f[ot+1])/2),lt.rotation.y=Math.PI/2,t.add(lt);const _t=new g(new U(.36,.5,Y*2+.8),s);_t.position.set(G,_+Y+.4,(f[ot]+f[ot+1])/2),t.add(_t)}});const y=new g(new U(2.2,3.6,.5),Rs(3099196));y.position.set(0,1.8,-pn/2+.3),t.add(y);const p=new g(new _i(1.1,22,0,Math.PI),Rs(3099196));p.position.set(0,3.6,-pn/2+.52),t.add(p);const m=new g(new U(2.4,.18,.7),o);m.position.set(0,.09,-pn/2+.85),t.add(m);const M=new g(new U(.24,3.6,.3),a);M.position.set(-1.2,1.8,-pn/2+.5),t.add(M);const v=M.clone();v.position.x=1.2,t.add(v);const b=new g(new kn(1.2,.13,8,16,Math.PI),a);b.position.set(0,3.6,-pn/2+.5),t.add(b);for(let W=0;W<3;W++){const G=new g(new U(1.9,.26,.7),r);G.position.set(3.1,.13+W*.26,-pn/2+1.2+W*.7),t.add(G)}const I=new g(new U(1.9,1.5,1.4),r);I.position.set(3.1,.78+.75,-pn/2+3.4),t.add(I);const D=new Zt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),C=[];[-6,0,6].forEach(W=>{const G=new g(new st(.03,.03,2.2,6),Rs(3025444));G.position.set(0,Kn-1.1,W),t.add(G);const ot=new g(new Xt(.3,12,10),D);ot.position.set(0,Kn-2.5,W),ot.scale.set(1,1.25,1),t.add(ot);const Y=new g(new st(.16,.22,.18,8),Rs(9071162,{metalness:.6,roughness:.4}));Y.position.set(0,Kn-2.18,W),t.add(Y),C.push(ot)});const B=new Te(16761466,1.6,30,1.5);B.position.set(0,Kn-2.6,0),t.add(B);const k=new Te(16766880,1.1,22,1.6);k.position.set(0,3.2,-pn/2+2.2),t.add(k);const x=new Yt;x.position.set(0,0,-pn/2+4.2);const w=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.55,side:Ce}));w.rotation.x=-Math.PI/2,w.position.y=.06,x.add(w),t.add(x);const N={minX:-Vi/2+.7,maxX:Vi/2-.7,minZ:-pn/2+.7,maxZ:pn/2-.7};let L=0;const O=W=>{L+=W,w.scale.setScalar(1+Math.sin(L*2.4)*.05),C.forEach((G,ot)=>{G.material.emissiveIntensity=1+Math.sin(L*1.7+ot)*.12})};return{scene:t,bounds:N,camDist:10,hotspot:{x:0,z:-pn/2+4.2,r:2.4},door:{x:0,z:pn/2-1.4,r:1.8},update:O}}const hi=15,ui=28,fi=10;function Di(i,t={}){return new Zt({color:i,roughness:.95,metalness:.02,...t})}let eo=null;function eb(){if(eo)return eo;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return eo=new tn(i),eo.colorSpace=ve,eo.wrapS=eo.wrapT=Ye,eo.repeat.set(3,2),eo}function nb(i){const t=new ji;t.background=new oe(1905934),t.fog=new Ri(1905934,34,62),t.add(new wo(16769976,.8));const e=new Qi(16769200,4863520,.45);t.add(e);const n=new Zt({map:eb(),roughness:.95}),s=Di(11770478),o=Di(9271376),r=Di(4866104),a=new g(new U(hi,.2,ui),s);a.position.y=-.1,t.add(a);for(let x=0;x<7;x++){const w=new g(new U(hi,.02,.06),o);w.position.set(0,.01,-ui/2+2+x*4),t.add(w)}const c=(x,w,N,L,O,W)=>{const G=new g(new U(L,O,W),n);G.position.set(x,w,N),t.add(G)};c(0,fi/2,-ui/2,hi,fi,.6),c(-hi/2,fi/2,0,.6,fi,ui),c(hi/2,fi/2,0,.6,fi,ui);const l=3.2;[-1,1].forEach(x=>{c(x*(hi/2+l/2)/2,fi/2,ui/2,hi/2-l/2,fi,.6)}),c(0,fi-.6,ui/2,l,1.2,.6);for(let x=0;x<4;x++){const w=x*.5;[-1,1].forEach(N=>{const L=new g(new U(.7,.5,ui-.6),s);L.position.set(N*(hi/2-.35-w),fi-.25-x*.5,0),t.add(L);const O=new g(new U(.12,.1,ui-.6),o);O.position.set(N*(hi/2-.7-w),fi-.5-x*.5,0),t.add(O)})}const d=new g(new U(hi-4.4,.4,ui-.6),Di(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,fi-2.2,0),t.add(d);const u=new Te(16767400,1.1,28,1.4);u.position.set(0,fi-4.6,2),t.add(u);const h=new g(new _i(2,26),new ee({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(0,.02,-2.5),t.add(h);const f=new su(16773328,2.2,26,.55,.6,1.2);f.position.set(0,fi-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const _=new Zt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),y=[];[-8,0,8].forEach(x=>{[-1,1].forEach(w=>{const N=new g(new st(.34,.2,.34,10),Di(7033394,{metalness:.4}));N.position.set(w*5.4,1.1,x),t.add(N);const L=new g(new st(.1,.14,1,8),Di(5915944));L.position.set(w*5.4,.5,x),t.add(L);const O=new g(new Cn(.2,.5,8),_.clone());O.position.set(w*5.4,1.5,x),t.add(O),y.push(O)})}),[-6.5,0,6.5].forEach(x=>{[-1,1].forEach(w=>{const N=new g(new st(.42,.48,5.4,10),s);N.position.set(w*4.4,2.7,x),t.add(N);const L=new g(new U(1.1,.3,1.1),o);L.position.set(w*4.4,.15,x),t.add(L)})}),[-5,5].forEach(x=>{const w=new Te(16764820,.9,20,1.5);w.position.set(0,3.2,x),t.add(w)}),[-1,1].forEach(x=>{[-6,2].forEach(w=>{const N=new g(new U(.12,2.4,4.2),Di(9333564));N.position.set(x*(hi/2-.36),3.2,w),t.add(N);for(let L=0;L<3;L++)for(let O=0;O<7;O++){const W=new g(new U(.06,.16+(L+O)%3*.06,.3),Di(5125664));W.position.set(x*(hi/2-.42),2.4+L*.62,w-1.6+O*.54),t.add(W)}})});const p=new g(new U(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new U(6.2,.08,7.2),Di(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const M=new g(new U(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const v=new g(new U(2.02,.18,3.52),Di(3879724));v.position.set(0,1.5,-10.2),t.add(v);const b=new g(new U(1.96,.1,3.46),Di(7167820));b.position.set(0,1.42,-10.2),t.add(b),[-2,2].forEach(x=>{const w=new g(new st(.22,.3,.7,10),Di(14208436));w.position.set(x,.35+.35,-9.4),t.add(w)}),_s(t,{D:ui,doorW:l,H:7});const I=new Yt;I.position.set(0,0,-6.6);const D=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.5,side:Ce}));D.rotation.x=-Math.PI/2,D.position.y=.06,I.add(D),t.add(I);const C={minX:-hi/2+.9,maxX:hi/2-.9,minZ:-ui/2+.9,maxZ:ui/2-.9};let B=0;const k=x=>{B+=x,D.scale.setScalar(1+Math.sin(B*2.6)*.05),y.forEach((w,N)=>{w.scale.set(1,1+Math.sin(B*6+N)*.12,1),w.material.emissiveIntensity=1.2+Math.sin(B*7+N*2)*.25})};return{scene:t,bounds:C,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:ui/2-1.6,r:1.8},update:k}}const Mi=17,mn=21,Gi=8.5;function Wi(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function ib(i){const t=new ji;t.background=new oe(2828838),t.fog=new Ri(2828838,34,60),t.add(new wo(16774109,.85));const e=new Qi(16777215,6971472,.55);t.add(e);const n=new Zo(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=Wi(14274488),o=Wi(8016434),r=Wi(6044706),a=Wi(10126436),c=new g(new U(Mi,.2,mn),a);c.position.y=-.1,t.add(c);const l=(k,x,w,N,L,O)=>{const W=new g(new U(N,L,O),s);W.position.set(k,x,w),t.add(W)};l(0,Gi/2,-mn/2,Mi,Gi,.4),l(-Mi/2,Gi/2,0,.4,Gi,mn),l(Mi/2,Gi/2,0,.4,Gi,mn);const d=3.2;[-1,1].forEach(k=>{l(k*(Mi/2+d/2)/2,Gi/2,mn/2,Mi/2-d/2,Gi,.4)}),l(0,Gi-.5,mn/2,d,1,.4);const u=new g(new U(Mi,.3,mn),Wi(14998731));u.position.y=Gi,t.add(u);const h=new ee({color:16049864});for(let k=0;k<4;k++){const x=new g(new be(2.2,3.4),h);x.position.set(-Mi/2+.22,4.6,-6+k*4.4),x.rotation.y=Math.PI/2,t.add(x);const w=new g(new U(.06,3.4,.1),s);w.position.set(-Mi/2+.24,4.6,-6+k*4.4),t.add(w)}[-4,4].forEach(k=>{const x=new Te(16771524,.75,22,1.5);x.position.set(-2,6.4,k),t.add(x)});const f=new g(new U(Mi-2,.4,4.2),o);f.position.set(0,.2,-mn/2+2.6),t.add(f);const _=new g(new U(7.4,2.6,.14),Wi(2240552));_.position.set(0,3,-mn/2+.35),t.add(_);const y=new g(new U(7.9,3,.1),r);y.position.set(0,3,-mn/2+.26),t.add(y);for(let k=0;k<5;k++){const x=new g(new U(1.2+k%3*1.1,.05,.02),Wi(15262934));x.position.set(-2.6+k*1.3,3.7-k*.42,-mn/2+.44),t.add(x)}const p=new g(new U(7.6,.1,.3),r);p.position.set(0,1.66,-mn/2+.42),t.add(p);const m=new g(new U(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-mn/2+2.4),t.add(m);const M=new g(new U(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-mn/2+2.4),M.rotation.x=-.2,t.add(M);const v=6;for(let k=0;k<v;k++){const x=-mn/2+6.6+k*1.85,w=k*.36,N=new g(new U(Mi-2.4,w+.36,1.85),Wi(11575944));N.position.set(0,(w+.36)/2-.18,x),t.add(N);for(let L=-2;L<=2;L++){const O=L*3.1,W=new g(new U(1.9,.09,.6),o);W.position.set(O,w+.72,x-.45),t.add(W);const G=new g(new U(1.9,.42,.06),o);G.position.set(O,w+.48,x-.73),t.add(G),[-.8,.8].forEach(_t=>{const rt=new g(new U(.08,.7,.5),r);rt.position.set(O+_t,w+.36,x-.45),t.add(rt)});const ot=new g(new U(.5,.09,.46),Wi(4872810));ot.position.set(O,w+.44,x+.16),t.add(ot);const Y=new g(new U(.5,.46,.07),Wi(4872810));Y.position.set(O,w+.68,x+.37),t.add(Y);const lt=new g(new U(.07,.4,.07),Wi(3819088));lt.position.set(O,w+.25,x+.16),t.add(lt)}}_s(t,{D:mn,doorW:d,H:Gi});const b=new Yt;b.position.set(0,0,-mn/2+5.4);const I=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.5,side:Ce}));I.rotation.x=-Math.PI/2,I.position.y=.06,b.add(I),t.add(b);const D={minX:-Mi/2+.8,maxX:Mi/2-.8,minZ:-mn/2+.8,maxZ:mn/2-.8};let C=0;const B=k=>{C+=k,I.scale.setScalar(1+Math.sin(C*2.5)*.05)};return{scene:t,bounds:D,camDist:10,hotspot:{x:0,z:-mn/2+5.4,r:2.4},door:{x:0,z:mn/2-1.5,r:1.8},update:B}}const Mn=20,hn=26,Cs=11,pi=4.4;function On(i,t={}){return new Zt({color:i,roughness:.85,metalness:.03,...t})}let no=null;function sb(){if(no)return no;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return no=new tn(i),no.colorSpace=ve,no.wrapS=no.wrapT=Ye,no.repeat.set(6,8),no}function ob(i){const t=new ji;t.background=new oe(3354668),t.fog=new Ri(3354668,40,70),t.add(new wo(16774370,.95));const e=new Qi(16777215,9077362,.6);t.add(e);const n=new Zt({map:sb(),roughness:.7}),s=On(15130576),o=On(9080726,{metalness:.6,roughness:.35}),r=new Zt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new U(Mn,.2,hn),n);a.position.y=-.1,t.add(a);const c=(k,x,w,N,L,O,W=s)=>{const G=new g(new U(N,L,O),W);G.position.set(k,x,w),t.add(G)};c(0,Cs/2,-hn/2,Mn,Cs,.4);const l=3.4;[-1,1].forEach(k=>{c(k*(Mn/2+l/2)/2,Cs/2,hn/2,Mn/2-l/2,Cs,.4)}),c(0,Cs-.6,hn/2,l,1.2,.4);const d=new g(new U(Mn-3.6,.1,hn-6),new ee({color:16183520}));d.position.set(0,Cs-.6,-1),t.add(d);for(let k=-3;k<=3;k++){const x=new g(new U(Mn-3.4,.14,.12),o);x.position.set(0,Cs-.65,k*3.2-1),t.add(x)}for(let k=-1;k<=1;k++){const x=new Te(16773332,.9,26,1.4);x.position.set(0,Cs-2.4,k*7),t.add(x)}[-1,1].forEach(k=>{const x=new g(new U(6.2,.3,hn-2),On(14208956));x.position.set(k*(Mn/2-3.1),pi,0),t.add(x);for(let L=-hn/2+2;L<=hn/2-2;L+=2.2){const O=new g(new U(.08,1,.08),o);O.position.set(k*(Mn/2-6.2),pi+.65,L),t.add(O)}const w=new g(new U(.1,.1,hn-2),o);w.position.set(k*(Mn/2-6.2),pi+1.15,0),t.add(w);const N=new g(new U(.06,.06,hn-2),o);N.position.set(k*(Mn/2-6.2),pi+.65,0),t.add(N)});const u=[9059124,3103338,6969903,4155978,5914474],h=[];for(let k=-hn/2+3.6;k<=hn/2-3.6;k+=4.4)h.push(k);const f=3.6,_=2.2,y=[{y0:.15,y1:3.35,top:pi},{y0:pi+.15,y1:pi+2.95,top:Cs}],p=(k,x,w,N,L,O,W=s)=>{const G=new g(new U(N,L,O),W);G.position.set(k,x,w),t.add(G)};[-1,1].forEach(k=>{const x=k*(Mn/2+.2);y.forEach((w,N)=>{let L=-hn/2;h.forEach(O=>{const W=O-f/2;W>L&&p(x,(w.y0+w.top)/2,(L+W)/2,.4,w.top-w.y0,W-L),p(x,(w.y1+w.top)/2,O,.4,w.top-w.y1,f),L=O+f/2}),L<hn/2&&p(x,(w.y0+w.top)/2,(L+hn/2)/2,.4,w.top-w.y0,hn/2-L),N===0&&p(x,.075,0,.4,.15,hn)}),h.forEach((w,N)=>{y.forEach(L=>{const O=k*(Mn/2-.2),W=k*(Mn/2-_);p(W,L.y0+1.6,w,.12,3.2,f,On(14208956)),[-1,1].forEach(rt=>{p(k*(Mn/2-_/2),L.y0+1.6,w+rt*(f/2),_,3.2,.12,On(13616562))}),p(k*(Mn/2-_/2),L.y0-.06,w,_,.12,f,On(12168857)),p(k*(Mn/2-_/2),L.y0+3.2,w,_,.1,f,On(14208956));const G=new g(new U(_-.3,.08,.5),new ee({color:16773324}));G.position.set(k*(Mn/2-_/2),L.y0+3.1,w),t.add(G),[1,1.9].forEach(rt=>{p(W-k*.35,L.y0+rt,w,.6,.07,f-.6,On(9076589))});for(let rt=-1;rt<=1;rt++){const Et=new g(new U(.35,.38,.45),On([11687498,4876938,11573850][rt+1]));Et.position.set(W-k*.35,L.y0+1.26,w+rt*1.1),t.add(Et);const Bt=new g(new U(.35,.3,.4),On([6982234,9067130,10517066][rt+1]));Bt.position.set(W-k*.35,L.y0+.62,w+rt*1.1),t.add(Bt)}const ot=new g(new U(.08,3,f-.2),r);ot.position.set(O-k*.04,L.y0+1.55,w),t.add(ot),[-.9,.9].forEach(rt=>{const Et=new g(new U(.1,3,.09),o);Et.position.set(O-k*.05,L.y0+1.55,w+rt),t.add(Et)});const Y=new g(new U(.09,2.3,.9),On(3093560));Y.position.set(O-k*.05,L.y0+1.15,w+1),t.add(Y);const lt=new g(new U(.14,.62,f-.4),On(u[(N+(L.y0>1?2:0))%u.length]));lt.position.set(O-k*.08,L.y1+.42,w),t.add(lt);const _t=new g(new U(.18,.1,f),o);_t.position.set(O-k*.06,L.y1+.06,w),t.add(_t)})})});const m=new Yt;m.position.set(-Mn/2+5.6,0,-2);const M=8,v=new g(new U(2.2,.14,M),On(10133670,{metalness:.4}));v.position.set(0,pi/2,M/2),v.rotation.x=-Math.atan2(pi,M),m.add(v);for(let k=0;k<12;k++){const x=new g(new U(2,.12,.42),o),w=k/11;x.position.set(0,.2+w*pi,.4+w*(M-.8)),m.add(x)}[-1,1].forEach(k=>{const x=new g(new U(.1,.12,M+.6),o);x.position.set(k*1.1,pi/2+1,M/2),x.rotation.x=-Math.atan2(pi,M),m.add(x);const w=new g(new U(.06,.85,M+.6),On(3815994));w.position.set(k*1.12,pi/2+.55,M/2),w.rotation.x=-Math.atan2(pi,M),m.add(w)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([k,x])=>{const w=new g(new st(.85,.7,.7,12),On(11577490));w.position.set(k,.35,x),t.add(w);const N=new g(new st(.75,.75,.08,12),On(4141606));N.position.set(k,.72,x),t.add(N);const L=new g(new Xt(.72,10,8),On(4155962));L.position.set(k,1.15,x),L.scale.set(1,.85,1),t.add(L)}),[3,-3].forEach(k=>{const x=new g(new U(2.6,.14,.6),On(9071172));x.position.set(2.4,.45,k),t.add(x),[-1,1].forEach(w=>{const N=new g(new U(.12,.45,.5),o);N.position.set(2.4+w*1.1,.22,k),t.add(N)})}),_s(t,{D:hn,doorW:l,H:7});const b=new Yt;b.position.set(0,0,-hn/2+7);const I=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.5,side:Ce}));I.rotation.x=-Math.PI/2,I.position.y=.06,b.add(I),t.add(b);const D={minX:-Mn/2+.9,maxX:Mn/2-.9,minZ:-hn/2+.9,maxZ:hn/2-.9};let C=0;const B=k=>{C+=k,I.scale.setScalar(1+Math.sin(C*2.4)*.05)};return{scene:t,bounds:D,camDist:11,hotspot:{x:0,z:-hn/2+7,r:2.4},door:{x:0,z:hn/2-1.6,r:1.8},update:B}}const Si=16,An=24,Ui=9;function Oo(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function rb(i){const t=new ji;t.background=new oe(1841689),t.fog=new Ri(1841689,30,52),t.add(new wo(16773340,1.05)),t.add(new Qi(12373468,3813418,.55));const e=Oo(3814703),n=Oo(4867132),s=Oo(5918788),o=Oo(1710103),r=new g(new U(Si,.2,An),e);r.position.y=-.1,t.add(r);const a=(Y,lt,_t,rt,Et,Bt,ct)=>{const xt=new g(new U(rt,Et,Bt),ct);return xt.position.set(Y,lt,_t),t.add(xt),xt};a(0,Ui/2,-An/2,Si,Ui,.4,n),a(-Si/2,Ui/2,0,.4,Ui,An,n),a(Si/2,Ui/2,0,.4,Ui,An,n);const c=3;[-1,1].forEach(Y=>{a(Y*(Si/2+c/2)/2,Ui/2,An/2,Si/2-c/2,Ui,.4,n)}),a(0,Ui-.5,An/2,c,1,.4,n),a(0,Ui,0,Si,.3,An,Oo(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),u=d.createLinearGradient(0,0,0,72);u.addColorStop(0,"#3d5a72"),u.addColorStop(.55,"#8fa6b4"),u.addColorStop(1,"#d8c9a8"),d.fillStyle=u,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const h=new tn(l);h.colorSpace=ve;const f=new g(new be(10.4,5.4),new ee({map:h}));f.position.set(0,3.5,-An/2+.55),t.add(f),a(0,3.5,-An/2+.42,11.2,6.2,.2,o),a(0,.55,-An/2+.5,11.2,.9,.6,o);const _=new Te(12572906,1.5,30,1.6);_.position.set(0,3.6,-An/2+2.2),t.add(_),[-1,1].forEach(Y=>{for(let lt=0;lt<4;lt++){const _t=new g(new st(.22,.22,6.4,8),Oo(8006196));_t.position.set(Y*(5.4+lt*.42),3.4,-An/2+.75),t.add(_t)}});const y=9,p=1.9,m=.3,M=-An/2+6.2;for(let Y=0;Y<y;Y++){const lt=Y*m,_t=M+Y*p,rt=new g(new U(Si-1.2,lt+.4,p),e);rt.position.set(0,(lt+.4)/2-.2,_t),t.add(rt);const Et=new g(new U(Si-1.4,.05,.1),new ee({color:6969924}));Et.position.set(0,lt+.2,_t-p/2+.06),t.add(Et)}const v=10,b=Oo(9056058,{roughness:.95}),I=new U(.58,.14,.5),D=new U(.58,.62,.12),C=new U(.5,.18,.1),B=new Jd(I,b,y*v),k=new Jd(D,b,y*v),x=new Jd(C,b,y*v),w=new Ne;let N=0;for(let Y=0;Y<y;Y++){const lt=Y*m,_t=M+Y*p+.35;for(let rt=0;rt<v;rt++){const Et=(rt-(v-1)/2)*.86;w.makeTranslation(Et,lt+.55,_t),B.setMatrixAt(N,w),w.makeTranslation(Et,lt+.9,_t+.26),k.setMatrixAt(N,w),w.makeTranslation(Et,lt+1.24,_t+.28),x.setMatrixAt(N,w),N++}}[B,k,x].forEach(Y=>{Y.instanceMatrix.needsUpdate=!0,t.add(Y)}),[-1,1].forEach(Y=>{for(let lt=0;lt<7;lt++){const _t=-An/2+2.4+lt*3.1;a(Y*(Si/2-.35),3.4,_t,.3,4.4,2.2,s)}for(let lt=0;lt<8;lt++){const _t=-An/2+1.6+lt*3;a(Y*(Si/2-.2),3.4,_t,.18,6.4,.3,o)}}),[-6,0,6].forEach(Y=>{[-3.4,3.4].forEach(_t=>{const rt=new g(new _i(.28,12),new ee({color:16771520}));rt.rotation.x=Math.PI/2,rt.position.set(_t,Ui-.18,Y),t.add(rt)});const lt=new Te(16768174,.5,18,1.6);lt.position.set(0,Ui-.8,Y),t.add(lt)}),_s(t,{D:An,doorW:c,H:6.5});const L=new Yt;L.position.set(0,0,M-1.7);const O=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.45,side:Ce}));O.rotation.x=-Math.PI/2,O.position.y=.06,L.add(O),t.add(L);const W={minX:-Si/2+.9,maxX:Si/2-.9,minZ:-An/2+.9,maxZ:An/2-.9};let G=0;const ot=Y=>{G+=Y,O.scale.setScalar(1+Math.sin(G*2.2)*.05)};return{scene:t,bounds:W,camDist:12,hotspot:{x:0,z:M-1.7,r:2.4},door:{x:0,z:An/2-1.6,r:1.8},update:ot}}const mi=18,ze=22,as=8;function Wn(i,t={}){return new Zt({color:i,roughness:.85,metalness:.05,...t})}function ab(i){const t=new ji;t.background=new oe(1446681),t.fog=new Ri(1446681,28,48),t.add(new wo(11577032,1)),t.add(new Qi(10127040,2760744,.8));const e=Wn(4274764),n=Wn(1315350),s=Wn(9080726,{metalness:.6,roughness:.35}),o=(p,m,M,v,b,I,D)=>{const C=new g(new U(v,b,I),D);return C.position.set(p,m,M),t.add(C),C};o(0,0,0,mi,.2,ze,n).position.y=-.1,o(0,as/2,-ze/2,mi,as,.4,e),o(-mi/2,as/2,0,.4,as,ze,e),o(mi/2,as/2,0,.4,as,ze,e);const r=3.2;[-1,1].forEach(p=>{o(p*(mi/2+r/2)/2,as/2,ze/2,mi/2-r/2,as,.4,e)}),o(0,as-.5,ze/2,r,1,.4,e),o(0,as,0,mi,.3,ze,Wn(1972770)),o(0,.45,-ze/2+2.8,11.5,.9,5,Wn(5326430)),o(0,.92,-ze/2+5.2,11.5,.08,.3,s),o(0,4,-ze/2+.62,11.6,6.6,.1,Wn(6036522));for(let p=0;p<12;p++){const m=new g(new st(.48,.48,6.6,10),Wn(8004664));m.position.set(-5.2+p*.95,4,-ze/2+.85),m.scale.z=.55,t.add(m)}const a=new Te(16769728,1,18,1.4);a.position.set(0,5,-ze/2+3.2),t.add(a),o(0,6.2,-ze/2+1.4,12.4,.18,.18,s),o(0,6.2,-ze/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((p,m)=>{const M=-4.6+m*2.3,v=new g(new st(.24,.3,.5,10),n);v.position.set(M,6,-ze/2+2.4),v.rotation.x=.45,t.add(v);const b=new g(new _i(.22,10),new ee({color:p}));b.position.set(M,5.75,-ze/2+2.28),b.rotation.x=-Math.PI/2+.45,t.add(b);const I=new Te(p,.75,16,1.6);I.position.set(M,5.4,-ze/2+3.6),t.add(I)}),o(0,1.45,-ze/2+2.4,3.2,1.1,.9,Wn(3024947)),o(0,2.05,-ze/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(p=>{o(p,2.15,-ze/2+2.4,.9,.12,.7,Wn(3816004));const m=new g(new st(.16,.16,.05,12),s);m.position.set(p,2.24,-ze/2+2.4),t.add(m)}),[-6.4,6.4].forEach(p=>{o(p,1.6,-ze/2+2.6,1.1,3.2,1,Wn(4537424)),[-.7,0,.7].forEach(m=>{const M=new g(new st(.3,.3,.08,12),Wn(4868690));M.rotation.z=Math.PI/2,M.position.set(p-Math.sign(p)*.58,1.6+m,-ze/2+2.6),t.add(M)})});const l=[16732064,5227775,16765519,9395455,5242800];for(let p=0;p<6;p++)for(let m=0;m<6;m++){const M=(p*7+m*3)%4!==0,v=new g(new U(1.05,.06,1.05),new ee({color:M?l[(p+m)%l.length]:2762032}));v.position.set((p-2.5)*1.1,.04,-ze/2+8.2+m*1.1),t.add(v)}o(-mi/2+1,.55,2,1.4,1.1,9,Wn(3813176)),o(-mi/2+1,1.14,2,1.6,.08,9.2,s);for(let p=0;p<12;p++){const m=new g(new st(.07,.09,.34,8),Wn([6982234,9067066,5925514][p%3]));m.position.set(-mi/2+1,1.35,-2.2+p*.72),t.add(m)}for(let p=0;p<4;p++){const m=new g(new st(.26,.26,.1,10),Wn(9058890));m.position.set(-mi/2+2.4,.75,-1.6+p*1.9),t.add(m);const M=new g(new st(.05,.05,.75,8),s);M.position.set(-mi/2+2.4,.37,-1.6+p*1.9),t.add(M)}const d=[16732064,16765519,5227775,5242800,9395455];for(let p=0;p<16;p++){const m=new g(new Xt(.34,10,8),Wn(d[p%d.length],{roughness:.35}));m.position.set(-6+p%8*1.7,6.6+p%3*.4,-ze/2+1.2+Math.floor(p/8)*.7),m.scale.set(1,1.15,1),t.add(m);const M=new g(new U(.015,1.6,.015),Wn(14209728));M.position.set(m.position.x,m.position.y-1.2,m.position.z),t.add(M)}[[-3,4],[3,4],[0,8]].forEach(([p,m])=>{const M=new g(new Cn(.55,.5,12,1,!0),Wn(2762032));M.position.set(p,5.6,m),t.add(M);const v=new g(new Xt(.18,10,8),new ee({color:16769192}));v.position.set(p,5.35,m),t.add(v);const b=new Te(16767392,.6,16,1.5);b.position.set(p,5.2,m),t.add(b)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([p,m,M])=>{const v=new Te(m,M,26,1.3);v.position.set(p,5,-ze/2+6),t.add(v)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([p,m,M])=>{const v=new Te(m,M,22,1.3);v.position.set(p,4.4,3.5),t.add(v)}),_s(t,{D:ze,doorW:r,H:6.5});const u=new Yt;u.position.set(0,0,-ze/2+7.4);const h=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.5,side:Ce}));h.rotation.x=-Math.PI/2,h.position.y=.1,u.add(h),t.add(u);const f={minX:-mi/2+.9,maxX:mi/2-.9,minZ:-ze/2+.9,maxZ:ze/2-.9};let _=0;const y=p=>{_+=p,h.scale.setScalar(1+Math.sin(_*3)*.06)};return{scene:t,bounds:f,camDist:11,hotspot:{x:0,z:-ze/2+7.4,r:2.4},door:{x:0,z:ze/2-1.6,r:1.8},update:y}}const Sn=22,Jn=20,Tr=8;function Rn(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function cb(i){const t=new ji;t.background=new oe(12374754),t.fog=new Ri(12374754,46,74),t.add(new wo(16777215,.95)),t.add(new Qi(14478591,10130564,.85));const e=new Zo(16773848,.75);e.position.set(-9,14,8),t.add(e);const n=Rn(9407361),s=Rn(15262938),o=Rn(11549236),r=Rn(3355962),a=(v,b,I,D,C,B,k)=>{const x=new g(new U(D,C,B),k);return x.position.set(v,b,I),t.add(x),x};a(0,-.1,0,Sn,.2,Jn,n),[-3.3,3.3].forEach(v=>{const b=new g(new U(.16,.02,Jn-2),new ee({color:15262412}));b.position.set(v,.02,0),t.add(b)}),[-6.6,0,6.6].forEach(v=>{const b=new g(new U(4.6,.02,.16),new ee({color:14202954}));b.position.set(v+2.3,.02,-6.6),t.add(b)}),a(0,Tr/2,-Jn/2,Sn,Tr,.4,Rn(14209732)),a(-Sn/2,1.4,0,.4,2.8,Jn,Rn(14209732)),a(Sn/2,1.4,0,.4,2.8,Jn,Rn(14209732));const c=3.4;[-1,1].forEach(v=>{a(v*(Sn/2+c/2)/2,Tr/2,Jn/2,Sn/2-c/2,Tr,.4,Rn(14209732))}),a(0,Tr-.5,Jn/2,c,1,.4,Rn(14209732));const l=new g(new be(Sn,Jn),new ee({color:14215412}));l.rotation.x=Math.PI/2,l.position.y=Tr-.02,t.add(l);const d=5.4;a(0,d,-2,Sn-2.4,.5,12,Rn(13815232)),a(0,d-.1,4,Sn-2.4,.7,.25,o),a(0,d-.1,-8,Sn-2.4,.7,.25,o),[-1,1].forEach(v=>{a(v*(Sn/2-1.6),d-.1,-2,.25,.7,12,o),[-6.5,2.5].forEach(b=>{const I=new g(new st(.28,.28,d,10),s);I.position.set(v*(Sn/2-1.6),d/2,b),t.add(I)})});for(let v=0;v<4;v++){const b=new g(new U(Sn-4,.1,.34),new ee({color:16774882}));b.position.set(0,d-.3,-6.6+v*3.2),t.add(b)}[[-5,-3],[5,-3],[0,4]].forEach(([v,b])=>{const I=new Te(16773334,.65,20,1.4);I.position.set(v,d-.8,b),t.add(I)}),[-6.6,0,6.6].forEach((v,b)=>{a(v,.09,-3,1.4,.18,6.4,Rn(13157562)),a(v,1.05,-3.6,.9,1.9,.75,s),a(v,1.55,-3.6+.4,.62,.5,.06,new ee({color:2767432})),a(v,2.1,-3.6,1,.5,.85,o);const I=new g(new st(.05,.05,.9,8),r);I.position.set(v+.5,1.6,-3.5),t.add(I),a(v+.5,1.1,-3.5,.12,.3,.14,r);const D=new g(new st(.22,.2,.7,10),Rn(4155978));D.position.set(v+.9,.35,-1),t.add(D),b===1&&(a(v+2.3,.75,-3.4,1.9,.7,4.4,Rn(9056052)),a(v+2.3,1.35,-3.9,1.75,.55,2.2,Rn(6956072)),a(v+2.3,1.42,-3.9,1.86,.42,2.3,new ee({color:10469580})),a(v+2.3,1.4,-3.4+1.15,1.5,.36,.1,new ee({color:9417924})),a(v+2.3,1.4,-3.4-1.15,1.5,.36,.1,new ee({color:9417924})),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([C,B])=>{const k=new g(new st(.34,.34,.24,12),r);k.rotation.z=Math.PI/2,k.position.set(v+2.3+C*.95,.34,-3.4+B*1.5),t.add(k)}))});const u=-Sn/2+3.4,h=-Jn/2+3.2;a(u,1.4,h,5.2,2.8,4.4,s),a(u,1.6,h+2.15,4.6,1.6,.1,new ee({color:9417924})),a(u-2.55,1.6,h,.1,1.6,3.8,new ee({color:9417924})),a(u,.55,h-1.6,4.6,1.1,.5,Rn(9071172)),a(u,1.14,h-1.6,4.8,.08,.6,Rn(10123860));for(let v=0;v<3;v++){a(u,1.5+v*.5,h-2,4.2,.06,.35,Rn(12630180));for(let b=0;b<7;b++){const I=new g(new st(.07,.07,.22,8),Rn([11553338,3828400,4889178,11573818][b%4]));I.position.set(u-1.8+b*.6,1.66+v*.5,h-2),t.add(I)}}const f=new Te(16773848,.6,12,1.4);f.position.set(u,2.6,h),t.add(f),a(Sn/2-1.6,2.6,-Jn/2+2,.3,5.2,1.6,s),a(Sn/2-1.75,4.4,-Jn/2+2,.12,1.6,1.4,new ee({color:2771578})),a(Sn/2-1.75,3,-Jn/2+2,.12,.9,1.3,new ee({color:15262938})),a(-Sn/2+1.2,.8,2.6,.8,1.6,.7,Rn(4872810)),_s(t,{D:Jn,doorW:c,H:6.5});const _=new Yt;_.position.set(2.6,0,-3);const y=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.5,side:Ce}));y.rotation.x=-Math.PI/2,y.position.y=.06,_.add(y),t.add(_);const p={minX:-Sn/2+.9,maxX:Sn/2-.9,minZ:-Jn/2+.9,maxZ:Jn/2-.9};let m=0;const M=v=>{m+=v,y.scale.setScalar(1+Math.sin(m*2.4)*.05)};return{scene:t,bounds:p,camDist:12,hotspot:{x:2.6,z:-3,r:2.4},door:{x:0,z:Jn/2-1.6,r:1.8},update:M}}const Bn=26,bn=22,bi=9;function Ue(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function lb(i){const t=new ji;t.background=new oe(13622760),t.fog=new Ri(13622760,90,160),t.add(new wo(16777215,.95)),t.add(new Qi(15003903,10130568,.8));const e=new Zo(16774368,.6);e.position.set(-10,12,6),t.add(e);const n=Ue(13617597),s=Ue(14999250);Ue(3817286);const o=Ue(10133670,{metalness:.6,roughness:.35}),r=(rt,Et,Bt,ct,xt,Dt,Nt)=>{const Qt=new g(new U(ct,xt,Dt),Nt);return Qt.position.set(rt,Et,Bt),t.add(Qt),Qt};r(0,-.1,0,Bn,.2,bn,n),r(0,bi/2,-bn/2,Bn,bi,.4,s),r(Bn/2,bi/2,0,.4,bi,bn,s);const a=3.6;[-1,1].forEach(rt=>{r(rt*(Bn/2+a/2)/2,bi/2,bn/2,Bn/2-a/2,bi,.4,s)}),r(0,bi-.6,bn/2,a,1.2,.4,s),r(0,bi,0,Bn,.3,bn,Ue(15525852));const c=new ee({color:14478068}),l=new g(new be(60,26),c);l.rotation.y=Math.PI/2,l.position.set(-Bn/2-26,7,0),t.add(l);const d=new g(new U(24,.2,40),Ue(10263702));d.position.set(-Bn/2-12,-.1,0),t.add(d);for(let rt=0;rt<8;rt++){const Et=new g(new U(.24,bi-1.4,.18),Ue(12104358));Et.position.set(-Bn/2+.3,bi/2+.2,-bn/2+1.6+rt*2.6),t.add(Et)}r(-Bn/2+.4,.7,0,.5,1.4,bn-1.6,Ue(13157044)),r(-Bn/2+.4,bi-.5,0,.5,.6,bn-1.6,Ue(13157044));const u=new g(new U(11,.2,22),Ue(9145222));u.position.set(-Bn/2-5.2,.4,-2),t.add(u);for(let rt=0;rt<5;rt++){const Et=new g(new U(.18,.04,3.2),Ue(15131346));Et.position.set(-Bn/2-2.6,.52,-8+rt*3.6),t.add(Et)}const h=-Bn/2-3.4,f=new g(new st(2,2,15,18),Ue(15921906));f.rotation.x=Math.PI/2,f.position.set(h,3.4,1),t.add(f);const _=new g(new st(2.02,2.02,15,18,1,!0,Math.PI,Math.PI),Ue(11120307));_.rotation.x=Math.PI/2,_.position.set(h,3.4,1),t.add(_);const y=new g(new U(.16,.34,12.6),Ue(2765112));y.position.set(h+1.95,4,1),t.add(y);for(let rt=0;rt<16;rt++){const Et=new g(new U(.1,.26,.26),Ue(1909801));Et.position.set(h+2.02,4,-4.6+rt*.78),t.add(Et)}const p=new g(new U(.1,.16,13.4),Ue(11549236));p.position.set(h+1.96,2.9,1),t.add(p);const m=new g(new Cn(2,3.2,18),Ue(15921906));m.rotation.x=Math.PI/2,m.position.set(h,3.4,-8.6),t.add(m);const M=new eu;M.moveTo(0,0),M.lineTo(0,4.6),M.lineTo(3,0),M.closePath();const v=new fl(M,{depth:.3,bevelEnabled:!1}),b=new g(v,Ue(11549236));b.rotation.y=Math.PI/2,b.position.set(h+.15,4.6,-6.9),t.add(b);const I=new eu;I.moveTo(.1,1.9),I.lineTo(.1,2.7),I.lineTo(1.35,1.9),I.closePath();const D=new fl(I,{depth:.34,bevelEnabled:!1}),C=new g(D,Ue(15921906));C.rotation.y=Math.PI/2,C.position.set(h+.13,4.6,-6.9),t.add(C);const B=new g(new U(.3,.3,5.4),Ue(15263978));B.position.set(h,3.6,-8.4),t.add(B);const k=new g(new Cn(2,3,18),Ue(15921906));k.rotation.x=-Math.PI/2,k.position.set(h,3.4,9.8),t.add(k);const x=new g(new st(.9,.9,3.4,14),Ue(14211290));x.rotation.x=Math.PI/2,x.position.set(h+2.4,1.7,2.6),t.add(x);const w=new g(new _i(.82,14),Ue(2304560));w.rotation.y=Math.PI/2,w.position.set(h+2.42,1.7,4.32),t.add(w);const N=new g(new U(.26,.3,6),Ue(15000806));N.position.set(h+1,2.6,1),N.rotation.z=-.06,t.add(N),[[-5.2],[3.6]].forEach(([rt])=>{const Et=new g(new st(.1,.1,1.5,8),Ue(9212310));Et.position.set(h+.6,1.6,rt),t.add(Et);const Bt=new g(new st(.55,.55,.3,12),Ue(2369580));Bt.rotation.z=Math.PI/2,Bt.position.set(h+.6,.85,rt),t.add(Bt)});const L=new g(new U(2.6,1.5,1.6),Ue(13157560));L.position.set(-Bn/2-1.3,2.6,6.2),t.add(L);const O=new g(new be(80,30),new ee({color:14478068}));O.rotation.y=Math.PI/2,O.position.set(-Bn/2-40,8,0),t.add(O);for(let rt=0;rt<6;rt++){const Et=-9.5+rt*3.8;r(Et,.55,-bn/2+1.5,3,1.1,.9,Ue(12104358)),r(Et,1.14,-bn/2+1.5,3.2,.08,1.1,Ue(14209734)),r(Et,1.75,-bn/2+1.05,.5,.5,.1,new ee({color:2767432})),r(Et,2.35,-bn/2+.7,3.4,.5,.1,new ee({color:2050666})),r(Et,2.05,-bn/2+.8,.12,1,.12,o)}const W=6.4;r(0,W,-2,8,2,.25,Ue(1712688)),[-.6,-.15,.3,.75].forEach(rt=>{r(0,W+rt,-1.86,7.4,.18,.04,new ee({color:14214304}))}),r(-2.4,W+1.15,-2,.06,.5,.06,o),r(2.4,W+1.15,-2,.06,.5,.06,o),[-1,1].forEach(rt=>{for(let Et=0;Et<3;Et++){const Bt=2+Et*2.2;for(let ct=0;ct<4;ct++){const xt=rt*(2.2+ct*.62);r(xt,.45,Bt,.56,.1,1.7,Ue(3820122)),r(xt,.72,Bt-.75,.56,.5,.1,Ue(3820122))}}});for(let rt=0;rt<4;rt++){const Et=-8+rt*1.8,Bt=new g(new st(.06,.06,1,8),o);Bt.position.set(Et,.5,4.4),t.add(Bt);const ct=new g(new st(.18,.18,.06,10),o);if(ct.position.set(Et,.03,4.4),t.add(ct),rt<3){const xt=new g(new U(1.8,.07,.02),Ue(9058890));xt.position.set(Et+.9,.9,4.4),t.add(xt)}}[[-6,2],[0,2],[6,2],[-6,-6],[6,-6]].forEach(([rt,Et])=>{const Bt=new g(new U(3,.08,1),new ee({color:16775400}));Bt.position.set(rt,bi-.22,Et),t.add(Bt)}),[[-6,0],[6,0]].forEach(([rt,Et])=>{const Bt=new Te(16773848,.6,24,1.4);Bt.position.set(rt,bi-1,Et),t.add(Bt)}),_s(t,{D:bn,doorW:a,H:6.5});const G=new Yt;G.position.set(0,0,-bn/2+5);const ot=new g(new ms(1.5,1.85,28),new ee({color:16767370,transparent:!0,opacity:.5,side:Ce}));ot.rotation.x=-Math.PI/2,ot.position.y=.06,G.add(ot),t.add(G);const Y={minX:-Bn/2+.9,maxX:Bn/2-.9,minZ:-bn/2+.9,maxZ:bn/2-.9};let lt=0;const _t=rt=>{lt+=rt,ot.scale.setScalar(1+Math.sin(lt*2.3)*.05)};return{scene:t,bounds:Y,camDist:13,hotspot:{x:0,z:-bn/2+5,r:2.4},door:{x:0,z:bn/2-1.6,r:1.8},update:_t}}const db={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function _e(i,t={}){return new Zt({color:i,roughness:.9,metalness:0,...t})}let io=null;function hb(){if(io)return io;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return io=new tn(i),io.colorSpace=ve,io.wrapS=io.wrapT=Ye,io.repeat.set(5,12),io}let so=null;function ub(){if(so)return so;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return so=new tn(i),so.colorSpace=ve,so.wrapS=so.wrapT=Ye,so.repeat.set(4,14),so}let oo=null;function fb(){if(oo)return oo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return oo=new tn(i),oo.colorSpace=ve,oo.wrapS=oo.wrapT=Ye,oo.repeat.set(4,14),oo}let ro=null;function pb(){if(ro)return ro;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return ro=new tn(i),ro.colorSpace=ve,ro.wrapS=ro.wrapT=Ye,ro.repeat.set(1,6),ro}function mb(i){if(i.id==="gem")return jS(i);if(i.id==="mosque")return tb();if(i.id==="pyramids")return nb();if(i.id==="uni")return ib();if(i.id==="mall")return ob();if(i.id==="cinema")return rb();if(i.id==="party")return ab();if(i.id==="station")return cb();if(i.id==="airport")return lb();const t=new ji;t.background=new oe(2365478),t.fog=new Ri(2365478,26,48);const e=db[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},u=new g(new U(a,.2,c),_e(5521978)),h=new g(new U(2.4,.04,c-1),_e(6235185));h.position.y=.02,u.position.y=-.1,t.add(u),(!r||o)&&(o&&(h.material=new Zt({map:pb(),roughness:1})),t.add(h));const f=_e(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([L,O,W,G,ot,Y])=>{const lt=new g(new U(G,ot,Y),f);lt.position.set(L,O,W),t.add(lt)});const _=3;[[-7/2,c/2],[(a/2+_/2)/2,c/2]].forEach(([N,L])=>{const O=new g(new U(a/2-_/2,l,.3),f);O.position.set(N,l/2,L),t.add(O)});const y=new g(new U(_,.8,.3),f);y.position.set(0,l-.4,c/2),t.add(y),_s(t,{D:c,doorW:_,H:l});const p=new g(new U(a,.2,c),_e(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let N=0;N<5;N++){const L=new g(new U(a,.22,.3),_e(2760218));L.position.set(0,l-.16,-c/2+2.6+N*5.2),t.add(L)}[6,-2,-9].forEach(N=>{const L=new Te(16763274,7,14,2);L.position.set(0,l-.8,N),t.add(L)}),[-1,1].forEach(N=>{for(let L=0;L<9;L++){const O=new g(new Xt(.07,6,5),_e(16767392,{emissive:16757575,emissiveIntensity:1.6}));O.position.set(N*(a/2-1.9),l-.7,-c/2+2+L*2.8),t.add(O)}})}if(i.interior){const N=new $a().load("/emy-world-3d/"+i.interior);N.colorSpace=ve;const L=960/1200,O=a/l;o?(N.repeat.set(1,l/a*L),N.offset.set(0,.22)):s?(N.repeat.set(1,l/a*L),N.offset.set(0,.3)):n?(N.repeat.set(1,l/a*L),N.offset.set(0,.47)):O>L?(N.repeat.set(L/O,1),N.offset.set((1-L/O)/2,0)):(N.repeat.set(1,O/L),N.offset.set(0,(1-O/L)/2));const W=new g(new be(a-.3,l-.2),new ee({map:N,toneMapped:!1}));W.position.set(0,(l-.2)/2,-c/2+.19),t.add(W)}const m=new g(new be(6,1.7),new ee({map:w2(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const _t=new g(new be(11,5.4),new ee({color:16773839}));_t.position.set(0,2.6,-c/2+.3),t.add(_t);const rt=new g(new U(11.8,6.2,.3),_e(1774112));rt.position.set(0,2.6,-c/2+.05),t.add(rt)}const N=_e(6039090),L=_e(6958138),O=_e(2756632),W=5,G=4,ot=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),Y=_e(2831696),lt=_e(9068357);for(let _t=0;_t<W;_t++)for(const rt of[-1,1])for(let Et=0;Et<G;Et++){const Bt=rt*(1.7+Et*.92),ct=-4.9+_t*1.5,xt=.06+_t*.13,Dt=new Yt;Dt.position.set(Bt,xt,ct),t.add(Dt);const Nt=new g(new U(.66,xt+.06,.7),O);Nt.position.y=-(xt+.06)/2+.02,Dt.add(Nt);const Qt=new g(new U(.64,.16,.6),N);Qt.position.set(0,.3,.02),Dt.add(Qt);const jt=new g(new U(.64,.62,.13),L);jt.position.set(0,.6,-.24),jt.rotation.x=-.14,Dt.add(jt);const Ct=new g(new U(.5,.16,.14),N);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Dt.add(Ct);for(const Ut of[-1,1]){const dt=new g(new U(.09,.12,.58),O);dt.position.set(Ut*.365,.44,0),Dt.add(dt)}if(ot.has(`${_t}-${rt>0?1:0}-${Et}`)){const Ut=new g(new Ei(.16,.22,3,10),Y);Ut.position.set(0,.62,-.06),Ut.scale.set(1,1,.7),Dt.add(Ut);const dt=new g(new Xt(.095,12,10),lt);dt.position.set(0,.94,-.08),Dt.add(dt);const E=new g(new Xt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),_e(2759700));E.position.set(0,.95,-.09),Dt.add(E);for(const Q of[-1,1]){const J=new g(new Ei(.075,.22,3,8),Y);J.position.set(Q*.1,.4,.2),J.rotation.x=Math.PI*.42,Dt.add(J)}}}}else if(r){u.material=new Zt({map:o?fb():s?ub():hb(),roughness:1});const N=_e(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(W=>{[-1,1].forEach(G=>{const ot=W.z0-W.z1,Y=new g(new U(.4,l,ot),N);if(Y.position.set(G*W.x,l/2,(W.z0+W.z1)/2),t.add(Y),W.x>a/2-2.5){const lt=new g(new U(.1,.5,ot-.4),_e(o?9187130:s?3108730:12077119));lt.position.set(G*(W.x-.24),2.9,(W.z0+W.z1)/2),t.add(lt)}})});const O=new g(new U(a,l,.4),N);if(O.position.set(0,l/2,-c/2-.1),t.add(O),n){const W=new Yt;W.position.set(-3.1,0,7.5);const G=new g(new U(2.6,2.5,2.2),_e(15786696));G.position.y=1.25,W.add(G);for(let Et=0;Et<5;Et++){const Bt=new g(new U(.5,2.5,2.22),_e(Et%2?12077119:15786696));Bt.position.set(-1.04+Et*.52,1.25,0),W.add(Bt)}const ot=new g(new U(2.8,.14,2.4),_e(15258798));ot.position.y=1.05,W.add(ot);const Y=new g(new U(2.9,.12,1.1),_e(12077119));Y.position.set(0,2.7,1.5),Y.rotation.x=-.22,W.add(Y),t.add(W);const lt=new Yt;lt.position.set(3.2,0,5.5);const _t=new g(new U(1.8,.1,.5),_e(9071172));_t.position.y=.45,lt.add(_t);const rt=new g(new U(1.8,.45,.1),_e(9071172));rt.position.set(0,.75,-.2),lt.add(rt),[-.7,.7].forEach(Et=>{const Bt=new g(new U(.12,.45,.42),_e(7032625));Bt.position.set(Et,.22,0),lt.add(Bt)}),t.add(lt)}(s||o)&&([-2.6,2.6].forEach((W,G)=>{const ot=new Yt;ot.position.set(W,0,o?G?.4:3.8:G?4.6:8.4);const Y=new g(new st(.72,.72,.08,20),_e(15127472));Y.position.y=.74,ot.add(Y);const lt=new g(new st(.07,.09,.74,8),_e(4864556));lt.position.y=.37,ot.add(lt);const _t=new g(new st(.34,.34,.06,12),_e(3812900));_t.position.y=.03,ot.add(_t),[-1,1].forEach(rt=>{const Et=new g(new U(.5,.06,.5),_e(9071172));Et.position.set(rt*.95,.46,0),ot.add(Et);const Bt=new g(new U(.06,.5,.5),_e(9071172));Bt.position.set(rt*1.18,.72,0),ot.add(Bt);const ct=new g(new U(.44,.44,.06),_e(7032625));ct.position.set(rt*.95,.22,0),ot.add(ct)}),t.add(ot)}),[-1,1].forEach(W=>{const G=new g(new st(.42,.32,.7,10),_e(11037002));G.position.set(W*(a/2-1.6),.35,2.2),t.add(G);const ot=new g(new Xt(.55,10,8),_e(4156218));ot.position.set(W*(a/2-1.6),1.05,2.2),t.add(ot)})),[8,1,-6].forEach(W=>{[-1,1].forEach(G=>{const ot=new g(new st(.07,.09,3.2,8),_e(3813414));ot.position.set(G*(a/2-.9),1.6,W),t.add(ot);const Y=new g(new Xt(.16,10,8),_e(16767392,{emissive:16757575,emissiveIntensity:1.4}));Y.position.set(G*(a/2-.9),3.3,W),t.add(Y);const lt=new Te(16760954,5,11,2);lt.position.set(G*(a/2-.9),3.2,W),t.add(lt)})})}else if(e==="gallery"){for(let N=0;N<4;N++){const L=new g(new U(1.6,1.1,1.6),_e(15128248));L.position.set(-3.9+N*2.6,.55,-4.6),t.add(L);const O=new g(new U(1.2,1.2,1.2),_e(10475240,{transparent:!0,opacity:.35,roughness:.1}));O.position.set(-3.9+N*2.6,1.8,-4.6),t.add(O);const W=new g(new bl(.32,0),_e(16767370,{emissive:6967840}));W.position.set(-3.9+N*2.6,1.8,-4.6),t.add(W)}[-1,1].forEach(N=>{const L=new g(new st(.5,.55,l,10),_e(15128248));L.position.set(N*(a/2-.8),l/2,2),t.add(L)})}else{const N=new g(new st(1.4,1.4,.15,16),_e(15128248));N.position.set(0,.9,-4.5),t.add(N);const L=new g(new st(.16,.16,.9,8),_e(7034176));L.position.set(0,.45,-4.5),t.add(L);const O=new g(new U(5,2.4,.5),_e(9136970));O.position.set(-5,1.2,-c/2+.5),t.add(O);const W=new g(new _i(2.4,20),_e(14048384));W.rotation.x=-Math.PI/2,W.position.set(0,.02,-2.5),t.add(W)}const M=new Yt;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const v=new g(new kn(r?.9:1.2,r?.07:.09,8,24),_e(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));v.rotation.x=-Math.PI/2,v.position.y=.06,M.add(v);const b=new g(new _i(r?.55:.75,20),_e(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));b.rotation.x=-Math.PI/2,b.position.y=.03,M.add(b);const I=new Te(16763274,n?2.5:5,6,2);if(I.position.set(0,1.2,0),M.add(I),r){const N=new g(new st(.02,.02,2.2,6),_e(2761504));N.position.y=l-1.1,M.add(N);const L=new g(new Cn(.5,.42,12,1,!0),_e(9071162,{side:Ce}));L.position.y=l-2.3,M.add(L);const O=new g(new Xt(.15,10,8),_e(16769968,{emissive:16760944,emissiveIntensity:1.6}));O.position.y=l-2.45,M.add(O)}t.add(M);const D=new Qi(16770756,4864564,1.25);t.add(D);const C=new Te(16763274,15,r?22:20,2);if(C.position.set(0,l-.6,r?6:1),t.add(C),!r){const N=new Te(16765600,12,16,2);N.position.set(0,l-1.4,c/2-3.2),t.add(N)}const B=new Te(11059455,40,20,2);B.position.set(0,3,-c/2+1.4),t.add(B);const k=new Te(16752320,24,18,2);k.position.set(-5,2.6,-4),t.add(k);let x=0;const w=N=>{x+=N,b.scale.setScalar(1+Math.sin(x*2.2)*.08),v.scale.setScalar(1+Math.sin(x*3)*.04),I.intensity=11+Math.sin(x*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:w}}const il=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Za=il.length;let Wc=null;function y1(){if(Wc)return Wc;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Wc=new tn(i),Wc}function Ps(i,t={}){return new Zt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function gb(i,t){const e=new Yt,n=Ps(t),s=Ps(new oe(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Ps(1781611),r=Ps(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new st(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new Xt(.055,8,6),Ps(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const _=f/8*Math.PI*2,y=new g(new U(.014,.3,.014),o);y.position.set(Math.sin(_)*.128,.2,Math.cos(_)*.128),e.add(y)}const l=new g(new Cn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new Xt(.03,8,6),o);d.position.y=.47,e.add(d);const u=new g(new st(.16,.17,.04,8),o);u.position.y=.03,e.add(u);const h=new g(new kn(.05,.012,6,12),o);h.position.y=.53,e.add(h)}else if(i==="tea"){const o=new g(new st(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new st(.078,.078,.06,14),Ps(8004624));r.position.y=.12,e.add(r);const a=new g(new st(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new st(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new st(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new st(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new Xt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new st(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new st(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new Xt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Ps(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const u=new g(new bl(.072,0),r),h=new V(c,l,d).normalize().multiplyScalar(.175);u.position.set(h.x,.19+h.y,h.z),e.add(u)})}else if(i==="cat"){const o=new g(new Ei(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new Xt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new Cn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new kn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new U(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new st(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new st(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new st(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new _i(.105,20),Ps(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new Xt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new st(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new st(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new U(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new Xt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new kn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new st(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new st(.155,.155,.012,16),Ps(16250086));r.position.y=.265,e.add(r);const a=new g(new kn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new st(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new st(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new U(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let ao=null;function _b(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;ao=ao||new t,ao.state==="suspended"&&ao.resume();const e=ao.currentTime;[880,1320].forEach((n,s)=>{const o=ao.createOscillator(),r=ao.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(ao.destination),o.start(a),o.stop(a+.36)})}catch{}}function xb({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(y,p,m,M,v){const b=new Yt;b.position.set(p,m,M);const I=gb(y.kind,y.color);I.scale.setScalar(.75),b.add(I);const D=[];I.traverse(k=>{k.isMesh&&k.material&&k.material.emissiveIntensity!==void 0&&D.push(k.material)});const C=new Wm(new jh({map:y1(),color:y.color,transparent:!0,blending:Fr,depthWrite:!1,opacity:.32}));C.scale.setScalar(.8),C.position.y=.18,b.add(C),v.add(b);const B={def:y,group:b,glow:C,mats:D,baseY:m,phase:Math.random()*6.28,scene:v};return n.push(B),B}function c(y){y.scene.remove(y.group),y.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(y);p>=0&&n.splice(p,1)}function l(y,p,m){const M=[];for(let v=0;v<14;v++){const b=new Wm(new jh({map:y1(),color:m,transparent:!0,blending:Fr,depthWrite:!1,opacity:1})),I=Math.random()*Math.PI*2,D=.6+Math.random()*1.4;b.position.copy(p),b.scale.setScalar(.14+Math.random()*.1),b.userData.v=new V(Math.cos(I)*(.6+Math.random()),D,Math.sin(I)*(.6+Math.random())),y.add(b),M.push(b)}s.push({sprites:M,life:0})}function d(y){const p=y.group.position.clone();p.y+=.25;const m=y.scene,M=y.def.color;c(y),l(m,p,M),_b(e.size),e.has(y.def.id)||e.add(y.def.id),i&&i(y.def,e.size),e.size>=Za&&!r&&(r=!0,t&&t())}function u(y,p){il.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const M=p.places.get(m.street.near);if(!M)return;const v=M.entrance.x-M.center.x,b=M.entrance.z-M.center.z,I=Math.hypot(v,b)||1,D=v/I,C=b/I,B=M.entrance.x+D*2.6-C*m.street.side*3.4,k=M.entrance.z+C*2.6+D*m.street.side*3.4,x=(p.heightAt(B,k)||0)+.78;a(m,B,x,k,y)})}function h(y,p){il.filter(m=>m.place===y).forEach(m=>{if(e.has(m.id)||n.some(I=>I.def.id===m.id))return;const M=p.bounds,v=m.side*Math.max(1.2,M.maxX-1.9),b=M.minZ+m.depth*(M.maxZ-M.minZ);a(m,v,.78,b,p.scene)})}function f(y,p,m){o+=y;for(let M=n.length-1;M>=0;M--){const v=n[M];if(!(v.scene===m))continue;v.group.position.y=v.baseY+Math.sin(o*1.7+v.phase)*.07,v.group.rotation.y+=y*.9;const I=.55+.45*Math.sin(o*2.4+v.phase);v.glow.scale.setScalar(.72+I*.3),v.glow.material.opacity=.22+I*.22;for(const B of v.mats)B.emissiveIntensity=.34+I*.42;const D=v.group.position.x-p.x,C=v.group.position.z-p.z;D*D+C*C<1.15*1.15&&d(v)}for(let M=s.length-1;M>=0;M--){const v=s[M];v.life+=y;const b=v.life/.85;for(const I of v.sprites)I.position.addScaledVector(I.userData.v,y),I.userData.v.y-=y*2.2,I.material.opacity=Math.max(0,1-b);if(b>=1){for(const I of v.sprites)I.parent&&I.parent.remove(I),I.material.dispose();s.splice(M,1)}}}function _(y){e.clear(),(y||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Za}return{addStreet:u,addInterior:h,update:f,setFound:_,get found(){return e},get count(){return e.size},get items(){return il},live:n}}function vb(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new tn(i);return n.colorSpace=ve,n.wrapS=n.wrapT=Ye,n.repeat.set(18,18),n}function wb(){const i=new Yt,t=new Zt({color:7031342,roughness:.85}),e=new Zt({color:14272676,roughness:.8}),n=new Zt({color:15918797,roughness:.95,side:Ce,emissive:16767392,emissiveIntensity:.12}),s=new g(new U(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const _=new g(new Cn(1.05,1.6,8,1,!1,0,Math.PI),t);_.rotation.x=-Math.PI/2,_.rotation.y=Math.PI/2,_.position.set(0,.2,f*3.4),i.add(_)});const o=new g(new U(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const _=new g(new U(.1,.16,5.2),e);_.position.set(f*1.1,.6,0),i.add(_)});const r=new g(new st(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new st(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new Pn,n),l=new Pn;l.setAttribute("position",new We([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new Xt(.14,10,8),new Zt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const u=new g(new st(.04,.04,.9,6),t);u.position.set(0,1,-3),i.add(u);const h=new Te(16763274,8,9,2);return h.position.set(0,1.6,-3),i.add(h),i}function yb({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new be(300,340),new Zt({map:vb(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Zt({color:12428926,roughness:1}),o=new g(new U(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Zt({color:8018490,roughness:.95}),a=new g(new U(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let y=0;y<4;y++)[-1,1].forEach(p=>{const m=new g(new st(.13,.13,1.6,7),r);m.position.set(t+1.5+y*4,e+.1,p*1.5),i.add(m)});const c=wb();c.visible=!1,i.add(c);const l=new l2([new V(t+8,0,0),new V(t+26,0,6),new V(t+48,0,-18),new V(t+40,0,-52),new V(t+10,0,-46),new V(t+2,0,-8),new V(t+8,0,0)]);let d=0,u=!1;const h=42,f=new V,_=new V;return{get active(){return u},get dock(){return{x:t+5,z:0}},start(){u=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){u=!1,c.visible=!1},update(y,p,m){if(!u)return null;d=Math.min(1,d+y/h),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),_),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(_.x-f.x,_.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const v=new V(Math.sin(M),0,Math.cos(M)),b=c.position.y+.56;return p.position.set(f.x+v.x*.6,b,f.z+v.z*.6),p.rotation.y=M,m&&(m.position.set(f.x-v.x*1.1+v.z*.5,b,f.z-v.z*1.1-v.x*.5),m.rotation.y=M),d>=1?(u=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const sn=i=>document.getElementById(i),M2="emyworld3d.save.v1",Us=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),me={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Da=!1;const Wr=sn("game"),xs=new gM({canvas:Wr,antialias:!0,powerPreference:"high-performance"});xs.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));xs.setSize(window.innerWidth,window.innerHeight);xs.outputColorSpace=ve;xs.toneMapping=I1;xs.toneMappingExposure=1.12;xs.shadowMap.enabled=!0;xs.shadowMap.type=C1;const ci=new ai(58,window.innerWidth/window.innerHeight,.1,500),en=new ji;en.background=new oe(16238224);en.fog=new Ri(16238224,110,420);const ka=new V(-.62,.3,-.72).normalize(),S2=new g(new Xt(320,32,20),new fs({side:li,depthWrite:!1,uniforms:{top:{value:new oe(3878758)},mid:{value:new oe(13197662)},low:{value:new oe(16758906)},bot:{value:new oe(16769200)},sunDir:{value:ka}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));en.add(S2);const gl=new g(new _i(7,32),new ee({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),_l=new g(new _i(15,32),new ee({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Fr}));gl.renderOrder=-2;_l.renderOrder=-3;en.add(_l);en.add(gl);const Mb=new Qi(16769725,11044703,1.75);en.add(Mb);const Qn=new Zo(16761466,2.4);Qn.position.copy(ka).multiplyScalar(90);Qn.castShadow=!0;Qn.shadow.mapSize.set(1024,1024);Qn.shadow.camera.left=-42;Qn.shadow.camera.right=42;Qn.shadow.camera.top=42;Qn.shadow.camera.bottom=-42;Qn.shadow.camera.near=1;Qn.shadow.camera.far=220;Qn.shadow.bias=-8e-4;Qn.shadow.normalBias=.04;en.add(Qn);en.add(Qn.target);const b2=new Zo(10467040,.5);b2.position.set(30,18,40);en.add(b2);const E2=new Zo(16760970,.95);E2.position.set(34,26,88);en.add(E2);const ou=new Yt,Sb=new ee({color:8215122,fog:!0}),M1=new ee({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new U(s,n,s),i%3===0?M1:Sb);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,ou.add(o),i%7===0){const r=new g(new st(.9,1.5,n+14,8),M1);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),ou.add(r)}}en.add(ou);const ln=WS(en),Ko=xb({onPick:(i,t)=>{me.found.push(i.id),xo(),Ai(),Bs(`وجدت ${i.name} — ${Us(t)} من ${Us(Za)}`,3e3)},onAllFound:()=>{me.unlockedRide=!0,Ai(),Bs("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Iu(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Iu(en);await Promise.race([ln.ready,new Promise(i=>setTimeout(i,5e3))]);Ko.addStreet(en,ln);let ru=-1/0;ln.places.forEach(i=>{ru=Math.max(ru,i.center.x)});const Ka=yb({scene:en,dockX:ru+18}),Wt=y2({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=y2({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});en.add(Wt.root);en.add(ge.root);Iu(Wt.root);Iu(ge.root);const xl=Math.PI/2,ds=new V(-20,.06,0);Wt.root.position.copy(ds);Wt.root.rotation.y=xl;ge.root.position.set(ds.x+1.2,.12,ds.z+1.6);const Go=new Yt,Rl=new g(new kn(1.6,.1,8,30),new ee({color:16767370,transparent:!0,opacity:.95}));Rl.rotation.x=-Math.PI/2;Rl.position.y=.16;const Lu=new g(new st(.8,.8,8,14,1,!0),new ee({color:16767370,transparent:!0,opacity:.14,side:Ce,depthWrite:!1}));Lu.position.y=4;Go.add(Rl,Lu);en.add(Go);const Ee={yaw:xl+Math.PI,pitch:.33,dist:10.5},gn=new V(ds.x,1.2,ds.z);let T2=-10,Ur="third";const Xi=new URLSearchParams(location.search);if(Xi.has("px")){const i=parseFloat(Xi.get("px")),t=parseFloat(Xi.get("pz")),e=ln.heightAt(i,t);Wt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),Ee.yaw=parseFloat(Xi.get("yaw")||"0"),Ee.pitch=parseFloat(Xi.get("pitch")||"0.33"),Ee.dist=parseFloat(Xi.get("dist")||"10.5"),gn.set(i,1.2,t),Xi.has("pyaw")&&(Wt.root.rotation.y=parseFloat(Xi.get("pyaw")))}const S1=Xi.has("pyaw")?parseFloat(Xi.get("pyaw")):null;function ch(i){for(const t of ln.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const Xc={x:-14.45,z:-28.2},bb={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(bb).map(([i,t])=>[i,{pos:[t.pos[0]+Xc.x,t.pos[1],t.pos[2]+Xc.z],target:[t.target[0]+Xc.x,t.target[1],t.target[2]+Xc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function Eb(i){if(window.__freeCam){const r=window.__freeCam;ci.position.set(r.pos[0],r.pos[1],r.pos[2]),ci.lookAt(r.target[0],r.target[1],r.target[2]),Wt.root.visible=!1,ge.root.visible=!1;return}if(Ur==="first"){const r=Wt.root.position.clone();r.y+=1.62;const a=new V(Math.sin(Wt.root.rotation.y),0,Math.cos(Wt.root.rotation.y));r.addScaledVector(a,.14),ci.position.copy(r);const c=new V(-Math.sin(Ee.yaw)*Math.cos(Ee.pitch),-Math.sin(Ee.pitch),-Math.cos(Ee.yaw)*Math.cos(Ee.pitch));ci.lookAt(r.clone().add(c)),Wt.root.visible=!1;return}Wt.root.visible=!0;const t=(ln.interiors||[]).find(r=>gn.x>r.minX&&gn.x<r.maxX&&gn.z>r.minZ&&gn.z<r.maxZ),e=t?Math.min(Ee.dist,4.4):Ee.dist,n=new V(Math.sin(Ee.yaw)*Math.cos(Ee.pitch),Math.sin(Ee.pitch),Math.cos(Ee.yaw)*Math.cos(Ee.pitch)).multiplyScalar(e);let s=gn.clone().add(n);if(qo==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=gn.clone().add(r.clone().multiplyScalar(e*c));if(ch(l))break;a=l}a?s=a:(s=gn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=gn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Ds.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Ds.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),qo==="interior"&&Ki){const r=Ki.bounds,a=Ds.clamp(s.x,r.minX+.4,r.maxX-.4),c=Ds.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(ch(s)){const r=s.clone().sub(gn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=gn.clone().add(r.clone().multiplyScalar(c));if(!ch(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);ci.position.lerp(s,o),ci.lookAt(gn)}const Fs={x:0,y:0,active:!1},qi=new Set,Nr=sn("joyBase"),Tb=sn("joyKnob");let vl=null,au={x:0,y:0};const Ia=46;function A2(i,t){Tb.style.transform=`translate(${i}px, ${t}px)`}Nr.addEventListener("pointerdown",i=>{vl=i.pointerId;const t=Nr.getBoundingClientRect();au={x:t.left+t.width/2,y:t.top+t.height/2},Nr.setPointerCapture(i.pointerId),C2(i),i.preventDefault()});Nr.addEventListener("pointermove",i=>{i.pointerId===vl&&C2(i)});function R2(i){i.pointerId===vl&&(vl=null,Fs.x=0,Fs.y=0,Fs.active=!1,A2(0,0))}Nr.addEventListener("pointerup",R2);Nr.addEventListener("pointercancel",R2);function C2(i){let t=i.clientX-au.x,e=i.clientY-au.y;const n=Math.hypot(t,e);n>Ia&&(t=t/n*Ia,e=e/n*Ia),A2(t,e),Fs.x=t/Ia,Fs.y=-e/Ia,Fs.active=!0}let Ja=null,sl={x:0,y:0};Wr.addEventListener("pointerdown",i=>{Ja=i.pointerId,sl={x:i.clientX,y:i.clientY},Wr.setPointerCapture(i.pointerId)});Wr.addEventListener("pointermove",i=>{if(i.pointerId!==Ja)return;const t=i.clientX-sl.x,e=i.clientY-sl.y;sl={x:i.clientX,y:i.clientY},Ee.yaw-=t*.006,Ee.pitch=Ds.clamp(Ee.pitch+e*.004,.08,1),T2=performance.now()/1e3});Wr.addEventListener("pointerup",i=>{i.pointerId===Ja&&(Ja=null)});Wr.addEventListener("pointercancel",()=>{Ja=null});window.addEventListener("keydown",i=>qi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>qi.delete(i.key.toLowerCase()));function Ab(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,u=a-i.z,h=Math.min(c,l,d,u);h===c?i.x=s:h===l?i.x=o:h===d?i.z=r:i.z=a}}}let b1=null;function Bs(i,t=3600){const e=sn("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(b1),b1=setTimeout(()=>e.classList.add("hidden"),t)}function xo(){sn("coins").textContent=Us(me.coins),sn("stops").textContent=`محطة ${Us(me.stopsDone)} / ١٣`;const i=me.love>=15?3:me.love>=10?2:me.love>=5?1:0;sn("love").textContent=`القرب: ${ls.loveTiers[i]}`,sn("found").textContent=`${Us(me.found.length)} / ${Us(Za)}`}function mo(i,t){const e=sn("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Ai(){if(Da)try{localStorage.setItem(M2,JSON.stringify({v:1,coins:me.coins,love:me.love,stopsDone:me.stopsDone,visited:me.visited,found:me.found,x:Wt.root.position.x,z:Wt.root.position.z,inside:me.inside,cam:Ur,introSeen:me.introSeen,savedAt:Date.now()}))}catch{}}function Rb(){try{const i=localStorage.getItem(M2);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function Cb(i){me.coins=i.coins||0,me.love=i.love||0,me.stopsDone=i.stopsDone||0,me.visited=Array.isArray(i.visited)?i.visited.slice():[],me.found=Array.isArray(i.found)?i.found.slice():[],Ko.setFound(me.found),me.introSeen=!!i.introSeen,i.cam&&I2(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Wt.root.position.set(i.x,ln.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,ln.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),gn.set(i.x,1.2,i.z)),xo(),i.inside&&Cu(i.inside)&&Uu(i.inside,!0)}function Pb(){me.coins=0,me.love=0,me.stopsDone=0,me.visited=[],me.found=[],Ko.setFound([]),Wt.root.position.copy(ds),ge.root.position.set(ds.x+1.2,.12,ds.z+1.6),gn.set(ds.x,1.2,ds.z),Wt.root.rotation.y=xl,Ee.yaw=xl+Math.PI,xo()}function E1({title:i,lines:t=[],buttons:e=[]}){sn("ovTitle").textContent=i;const n=sn("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=sn("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),sn("overlay").classList.remove("hidden")}function qc(){sn("overlay").classList.add("hidden")}function Ib(){const i=sn("placesList");i.innerHTML="";let t=null,e=null;if(me.inside)t=me.inside,e="in";else{let s=1/0;po.forEach(o=>{const r=ln.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Wt.root.position.x,r.entrance.z-Wt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(po.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(me.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Us(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{sn("placesPanel").classList.add("hidden"),me.inside&&Cl(!0);const l=ln.places.get(s.id);Wt.root.position.set(l.entrance.x,ln.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),gn.set(l.entrance.x,1.2,l.entrance.z),Du(l,l.entrance.x,l.entrance.z),Bs(s.blurb,5200),Ai()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}sn("placesBtn").onclick=()=>{sn("placesPanel").classList.remove("hidden"),Ib()};sn("closePlaces").onclick=()=>sn("placesPanel").classList.add("hidden");const lh=new Map;let Ki=null,qo="street";function Du(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Wt.root.rotation.y=Math.atan2(n,s),Ee.yaw=Math.atan2(-n,-s))}function Uu(i,t=!1){const e=Cu(i);if(!e)return;if(!lh.has(i)){const s=mb(e);Ko.addInterior(i,s),lh.set(i,s)}const n=lh.get(i);Ki=n,qo="interior",me.inside=i,en.remove(Wt.root),en.remove(ge.root),en.remove(Go),n.scene.add(Wt.root),n.scene.add(ge.root),Wt.root.position.set(0,0,1.6),Wt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),gn.set(0,1.6,1.6),Ee.dist=n.camDist||11,Ee.yaw=0,Ee.pitch=.33,sn("exitBtn").classList.remove("hidden"),mo(null),t||Bs(e.blurb,4200),Ai()}function Cl(i=!1){const t=me.inside;if(!t)return;const e=ln.places.get(t);Ki.scene.remove(Wt.root),Ki.scene.remove(ge.root),en.add(Wt.root),en.add(ge.root),en.add(Go),Wt.root.position.set(e.entrance.x,ln.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),gn.set(e.entrance.x,1.2,e.entrance.z),Du(e,e.entrance.x,e.entrance.z+2.2),Ee.dist=11,qo="street",me.inside=null,Ki=null,sn("exitBtn").classList.add("hidden"),mo(null),i||Ai()}sn("exitBtn").onclick=()=>Cl(!1);function P2(){Ka.active||(qo==="interior"&&Cl(!0),Ka.start(),Ee.yaw=-Math.PI/2,Ee.pitch=.26,Ee.dist=9.5,Bs("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function Lb(){const i=ln.places.get("nile");i&&(Wt.root.position.set(i.entrance.x,ln.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),gn.set(i.entrance.x,1.2,i.entrance.z),Du(i,i.entrance.x,i.entrance.z+2.2),Ee.dist=11,Bs("وصلنا المرسى تاني",3600),Ai())}function I2(i,t){Ur=i==="first"?"first":"third",Wt.root.visible=Ur==="third",sn("camBtn").textContent=Ur==="third"?"أول شخص":"خلف الشخص",t||Ai()}sn("camBtn").onclick=()=>I2(Ur==="third"?"first":"third",!1);function Db(){return bS.find(i=>!me.visited.includes(i.id))||null}function Ub(i){if(me.visited.includes(i.id))return;me.visited.push(i.id),me.stopsDone=me.visited.length,me.coins+=5,xo();const t=13-me.stopsDone;Bs(`محطة ${Us(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Us(t)}`:" · خلصت الجولة!"}`,4200),Ai()}const lo=new V;let T1=0,Yc=0,dh=0;function L2(){let i=Fs.x,t=Fs.y,e=Math.hypot(i,t);return e<.12&&(i=(qi.has("d")||qi.has("arrowright")?1:0)-(qi.has("a")||qi.has("arrowleft")?1:0),t=(qi.has("w")||qi.has("arrowup")?1:0)-(qi.has("s")||qi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Ha(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function ol(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,Ab(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Ha(i.root.rotation.y,r,Math.min(1,n*12))}function Nb(i){const{ix:t,iy:e,mag:n}=L2(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,u=new V(-Math.sin(Ee.yaw),0,-Math.cos(Ee.yaw)),h=new V(Math.cos(Ee.yaw),0,-Math.sin(Ee.yaw));lo.copy(u).multiplyScalar(d).add(h.clone().multiplyScalar(l)).normalize(),o=n>.86||qi.has("shift");const f=o?5.2:2.3;ol(Wt,lo,f,i,ln.colliders,ln.heightAt),Wt.play(o?"run":"walk"),Wt.mixer.timeScale=Ds.clamp(f/(o?3.23:1.6),.7,1.9),dh+=f*i,performance.now()/1e3-T2>1.1&&(Ee.yaw=Ha(Ee.yaw,Wt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const _=new V(-lo.x,0,-lo.z).multiplyScalar(.35),y=new V(lo.z,0,-lo.x).multiplyScalar(.5),p=Wt.root.position.clone().add(_).add(y),m=p.clone().sub(ge.root.position);m.y=0;const M=m.length();if(M>14)ge.root.position.set(p.x,Wt.root.position.y,p.z),ge.play("idle");else if(M>.35){const v=m.normalize(),b=Math.min(f*1.15,6.2);ol(ge,v,b,i,ln.colliders,ln.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=Ha(ge.root.rotation.y,Wt.root.rotation.y,Math.min(1,i*4));Yc+=i,Yc>17&&(Yc=0,Bs(ls.emyLines[T1%ls.emyLines.length],4200),T1+=1)}else{Wt.play("idle");const l=new V(Math.sin(Wt.root.rotation.y),0,Math.cos(Wt.root.rotation.y)),d=Wt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new V(l.z,0,-l.x).multiplyScalar(.5)),u=d.clone().sub(ge.root.position);u.y=0;const h=u.length();if(h>8)ge.root.position.set(d.x,Wt.root.position.y,d.z),ge.root.rotation.y=Wt.root.rotation.y,ge.play("idle");else if(h>.26){const f=u.normalize();ol(ge,f,1.9,i,ln.colliders,ln.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=Ha(ge.root.rotation.y,Wt.root.rotation.y,Math.min(1,i*4));Yc=0}gn.lerp(new V(Wt.root.position.x,Wt.root.position.y+1.25,Wt.root.position.z),Math.min(1,i*8));const r=Db();if(r){const l=ln.places.get(r.id);Go.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(dh*1.6)*.06;Rl.scale.setScalar(d),Lu.material.opacity=.1+Math.sin(dh*1.6)*.03,Go.visible=!0}else Go.visible=!1;let a=null,c=1e9;for(const l of po){const d=ln.places.get(l.id),u=Math.hypot(d.entrance.x-Wt.root.position.x,d.entrance.z-Wt.root.position.z);u<12&&u<c&&(c=u,a={place:l,spot:d})}a?(c<9&&Ub(a.place),a.place.id==="villa"?mo(null):mo(a.place.enterLabel,()=>Uu(a.place.id))):mo(null),Ko.update(i,Wt.root.position,en),ln.update(i)}function Fb(i){const{ix:t,iy:e,mag:n}=L2();if(n>.12){const c=t/n,l=e/n,d=new V(-Math.sin(Ee.yaw),0,-Math.cos(Ee.yaw)),u=new V(Math.cos(Ee.yaw),0,-Math.sin(Ee.yaw));lo.copy(d).multiplyScalar(l).add(u.clone().multiplyScalar(c)).normalize();const h=2.4,f=Wt.root.position.clone();ol(Wt,lo,h,i,[],()=>0);const _=Ki.bounds;Wt.root.position.x=Ds.clamp(Wt.root.position.x,_.minX,_.maxX),Wt.root.position.z=Ds.clamp(Wt.root.position.z,_.minZ,_.maxZ-1.6),Wt.play("walk"),Wt.mixer.timeScale=Ds.clamp(h/1.6,.7,1.9);const y=f.clone().sub(ge.root.position);if(y.y=0,y.length()>.5){const p=y.normalize();ge.root.position.addScaledVector(p,Math.min(h*1.1,4)*i),ge.root.rotation.y=Ha(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Wt.play("idle"),ge.play("idle");gn.lerp(new V(Wt.root.position.x,Wt.root.position.y+1.15,Wt.root.position.z),Math.min(1,i*8));const o=Ki.hotspot,r=Math.hypot(Wt.root.position.x-o.x,Wt.root.position.z-o.z),a=Cu(me.inside);r<o.r+.8?me.inside==="nile"&&me.found.length>=Za?mo("اركب الفلوكة",()=>P2()):mo(a.hotspotLabel,()=>{me.coins+=2,me.love+=1,xo(),Bs(`${a.hotspotLabel} — +٢ عملة`,3200),Ai()}):mo(ls.exit,()=>Cl(!1)),Ko.update(i,Wt.root.position,Ki.scene),Ki.update(i)}const Ob=new dS;let A1=!1;function D2(){const i=Math.min(Ob.getDelta(),.05);if(Ka.active){const e=Ka.update(i,Wt.root,ge.root);gn.lerp(new V(Wt.root.position.x,Wt.root.position.y+1.15,Wt.root.position.z),Math.min(1,i*8)),Wt.play("idle"),ge.play("idle"),e&&e.done&&Lb()}else qo==="street"?Nb(i):Fb(i);S1!==null&&(Wt.root.rotation.y=S1),Eb(i),Wt.mixer.update(i),ge.mixer.update(i);const t=Wt.root.position;Qn.position.copy(t).addScaledVector(ka,90),Qn.target.position.copy(t),Qn.target.updateMatrixWorld(),S2.position.copy(ci.position),_l.position.copy(ci.position).addScaledVector(ka,300),gl.position.copy(ci.position).addScaledVector(ka,300),_l.lookAt(ci.position),gl.lookAt(ci.position),xs.render(qo==="street"?en:Ki.scene,ci),A1||(A1=!0,sn("loading").classList.add("hidden"),Bb()),requestAnimationFrame(D2)}function Bb(){if(Xi.has("px")){qc(),me.introSeen=!0,Da=!0,xo();return}const i=Rb();i&&i.introSeen?E1({title:ls.resume,lines:[],buttons:[{label:ls.resumeYes,cls:"primary",onClick:()=>{qc(),Da=!0,Cb(i)}},{label:ls.resumeNo,cls:"ghost",onClick:()=>{qc(),Pb(),me.introSeen=!0,Da=!0,Ai()}}]}):E1({title:ls.title,lines:ls.intro,buttons:[{label:ls.start,cls:"primary",onClick:()=>{qc(),me.introSeen=!0,Da=!0,Ai()}}]}),xo()}window.__dbg={player:Wt,emy:ge,cam:Ee,camera:ci,scene:en,renderer:xs,input:Fs,enterPlace:Uu,collectibles:Ko,ride:Ka,startRide:P2,state:me,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{ci.aspect=window.innerWidth/window.innerHeight,ci.updateProjectionMatrix(),xs.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Ai()});window.addEventListener("pagehide",Ai);xo();D2();
