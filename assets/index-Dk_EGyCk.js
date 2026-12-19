(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const u0="169",ng=0,Qp=1,ig=2,L1=1,D1=2,Ns=3,yo=0,pi=1,Ce=2,_o=0,Nr=1,kr=2,tm=3,em=4,sg=5,Xo=100,og=101,rg=102,ag=103,cg=104,lg=200,dg=201,hg=202,ug=203,mh=204,gh=205,fg=206,pg=207,mg=208,gg=209,_g=210,xg=211,vg=212,wg=213,yg=214,_h=0,xh=1,vh=2,Hr=3,wh=4,yh=5,Mh=6,Sh=7,U1=0,Mg=1,Sg=2,xo=0,bg=1,Eg=2,Tg=3,N1=4,Ag=5,Rg=6,Cg=7,F1=300,Vr=301,Gr=302,bh=303,Eh=304,bl=306,$e=1e3,ni=1001,Th=1002,yi=1003,Pg=1004,gc=1005,Qi=1006,bd=1007,Yo=1008,Hs=1009,O1=1010,B1=1011,qa=1012,f0=1013,Zo=1014,_s=1015,Zr=1016,p0=1017,m0=1018,Wr=1020,z1=35902,k1=1021,H1=1022,es=1023,V1=1024,G1=1025,Fr=1026,Xr=1027,g0=1028,_0=1029,W1=1030,x0=1031,v0=1033,jc=33776,Qc=33777,tl=33778,el=33779,Ah=35840,Rh=35841,Ch=35842,Ph=35843,Ih=36196,Lh=37492,Dh=37496,Uh=37808,Nh=37809,Fh=37810,Oh=37811,Bh=37812,zh=37813,kh=37814,Hh=37815,Vh=37816,Gh=37817,Wh=37818,Xh=37819,qh=37820,Yh=37821,nl=36492,$h=36494,Zh=36495,X1=36283,Kh=36284,Jh=36285,jh=36286,Ig=2200,Lg=2201,Dg=2202,dl=2300,Qh=2301,Ed=2302,Ir=2400,Lr=2401,hl=2402,w0=2500,Ug=2501,Ng=3200,Fg=3201,q1=0,Og=1,go="",ve="srgb",bo="srgb-linear",y0="display-p3",El="display-p3-linear",ul="linear",cn="srgb",fl="rec709",pl="p3",hr=7680,nm=519,Bg=512,zg=513,kg=514,Y1=515,Hg=516,Vg=517,Gg=518,Wg=519,t0=35044,im="300 es",Fs=2e3,ml=2001;class jo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sm=1234567;const Ba=Math.PI/180,qr=180/Math.PI;function is(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function M0(i,t){return(i%t+t)%t}function Xg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qg(i,t,e){return i!==t?(e-i)/(t-i):0}function za(i,t,e){return(1-e)*i+e*t}function Yg(i,t,e,n){return za(i,t,1-Math.exp(-e*n))}function $g(i,t=1){return t-Math.abs(M0(i,t*2)-t)}function Zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jg(i,t){return i+Math.random()*(t-i)}function Qg(i){return i*(.5-Math.random())}function t_(i){i!==void 0&&(sm=i);let t=sm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e_(i){return i*Ba}function n_(i){return i*qr}function i_(i){return(i&i-1)===0&&i!==0}function s_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function o_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r_(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Os={DEG2RAD:Ba,RAD2DEG:qr,generateUUID:is,clamp:Hn,euclideanModulo:M0,mapLinear:Xg,inverseLerp:qg,lerp:za,damp:Yg,pingpong:$g,smoothstep:Zg,smootherstep:Kg,randInt:Jg,randFloat:jg,randFloatSpread:Qg,seededRandom:t_,degToRad:e_,radToDeg:n_,isPowerOfTwo:i_,ceilPowerOfTwo:s_,floorPowerOfTwo:o_,setQuaternionFromProperEuler:r_,normalize:Ke,denormalize:ts};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Me{constructor(t,e,n,s,o,r,a,c,l){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],y=s[0],p=s[3],m=s[6],M=s[1],v=s[4],S=s[7],L=s[2],U=s[5],P=s[8];return o[0]=r*y+a*M+c*L,o[3]=r*p+a*v+c*U,o[6]=r*m+a*S+c*P,o[1]=l*y+d*M+h*L,o[4]=l*p+d*v+h*U,o[7]=l*m+d*S+h*P,o[2]=u*y+f*M+x*L,o[5]=u*p+f*v+x*U,o[8]=u*m+f*S+x*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,x=e*h+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return t[0]=h*y,t[1]=(s*l-d*n)*y,t[2]=(a*n-s*r)*y,t[3]=u*y,t[4]=(d*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Td.makeScale(t,e)),this}rotate(t){return this.premultiply(Td.makeRotation(-t)),this}translate(t,e){return this.premultiply(Td.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Td=new Me;function $1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function a_(){const i=Ya("canvas");return i.style.display="block",i}const om={};function il(i){i in om||(om[i]=!0,console.warn(i))}function c_(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function l_(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function d_(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const rm=new Me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),am=new Me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ma={[bo]:{transfer:ul,primaries:fl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:cn,primaries:fl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[El]:{transfer:ul,primaries:pl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(am),fromReference:i=>i.applyMatrix3(rm)},[y0]:{transfer:cn,primaries:pl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(am),fromReference:i=>i.applyMatrix3(rm).convertLinearToSRGB()}},h_=new Set([bo,El]),Ye={enabled:!0,_workingColorSpace:bo,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!h_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ma[t].toReference,s=Ma[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ma[i].primaries},getTransfer:function(i){return i===go?ul:Ma[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ma[t].luminanceCoefficients)}};function Or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ad(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ur;class u_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ur===void 0&&(ur=Ya("canvas")),ur.width=t.width,ur.height=t.height;const n=ur.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ur}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ya("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Or(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Or(e[n]/255)*255):e[n]=Or(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let f_=0;class Z1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Rd(s[r].image)):o.push(Rd(s[r]))}else o=Rd(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Rd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?u_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let p_=0;class Yn extends jo{constructor(t=Yn.DEFAULT_IMAGE,e=Yn.DEFAULT_MAPPING,n=ni,s=ni,o=Qi,r=Yo,a=es,c=Hs,l=Yn.DEFAULT_ANISOTROPY,d=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=is(),this.name="",this.source=new Z1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==F1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Th:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Th:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=F1;Yn.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,n=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,S=(f+1)/2,L=(m+1)/2,U=(d+u)/4,P=(h+y)/4,k=(x+p)/4;return v>S&&v>L?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=U/n,o=P/n):S>L?S<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),n=U/s,o=k/s):L<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),n=P/o,s=k/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-x)*(p-x)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-y)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class m_ extends jo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Z1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mo extends m_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class K1 extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class g_ extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],x=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=y;return}if(h!==y||c!==u||l!==f||d!==x){let p=1-a;const m=c*u+l*f+d*x+h*y,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const L=Math.sqrt(v),U=Math.atan2(L,m*M);p=Math.sin(p*U)/L,a=Math.sin(a*U)/L}const S=a*M;if(c=c*p+u*S,l=l*p+f*S,d=d*p+x*S,h=h*p+y*S,p===1-a){const L=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=L,l*=L,d*=L,h*=L}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*f-l*u,t[e+1]=c*x+d*u+l*h-a*f,t[e+2]=l*x+d*f+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cm.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cd.copy(this).projectOnVector(t),this.sub(Cd)}reflect(t){return this.sub(Cd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cd=new G,cm=new zs;class Qo{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Xi):Xi.fromBufferAttribute(o,r),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_c.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_c.copy(n.boundingBox)),_c.applyMatrix4(t.matrixWorld),this.union(_c)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sa),xc.subVectors(this.max,Sa),fr.subVectors(t.a,Sa),pr.subVectors(t.b,Sa),mr.subVectors(t.c,Sa),Zs.subVectors(pr,fr),Ks.subVectors(mr,pr),Do.subVectors(fr,mr);let e=[0,-Zs.z,Zs.y,0,-Ks.z,Ks.y,0,-Do.z,Do.y,Zs.z,0,-Zs.x,Ks.z,0,-Ks.x,Do.z,0,-Do.x,-Zs.y,Zs.x,0,-Ks.y,Ks.x,0,-Do.y,Do.x,0];return!Pd(e,fr,pr,mr,xc)||(e=[1,0,0,0,1,0,0,0,1],!Pd(e,fr,pr,mr,xc))?!1:(vc.crossVectors(Zs,Ks),e=[vc.x,vc.y,vc.z],Pd(e,fr,pr,mr,xc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ts=[new G,new G,new G,new G,new G,new G,new G,new G],Xi=new G,_c=new Qo,fr=new G,pr=new G,mr=new G,Zs=new G,Ks=new G,Do=new G,Sa=new G,xc=new G,vc=new G,Uo=new G;function Pd(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Uo.fromArray(i,o);const a=s.x*Math.abs(Uo.x)+s.y*Math.abs(Uo.y)+s.z*Math.abs(Uo.z),c=t.dot(Uo),l=e.dot(Uo),d=n.dot(Uo);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const __=new Qo,ba=new G,Id=new G;class nc{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):__.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);const e=ba.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Id)),this.expandByPoint(ba.copy(t.center).sub(Id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const As=new G,Ld=new G,wc=new G,Js=new G,Dd=new G,yc=new G,Ud=new G;class x_{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ld.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Js.copy(this.origin).sub(Ld);const o=t.distanceTo(e)*.5,r=-this.direction.dot(wc),a=Js.dot(this.direction),c=-Js.dot(wc),l=Js.lengthSq(),d=Math.abs(1-r*r);let h,u,f,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const y=1/d;h*=y,u*=y,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ld).addScaledVector(wc,u),f}intersectSphere(t,e){As.subVectors(t.center,this.origin);const n=As.dot(this.direction),s=As.dot(As)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,n,s,o){Dd.subVectors(e,t),yc.subVectors(n,t),Ud.crossVectors(Dd,yc);let r=this.direction.dot(Ud),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Js.subVectors(this.origin,t);const c=a*this.direction.dot(yc.crossVectors(Js,yc));if(c<0)return null;const l=a*this.direction.dot(Dd.cross(Js));if(l<0||c+l>r)return null;const d=-a*Js.dot(Ud);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),o=1/gr.setFromMatrixColumn(t,1).length(),r=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u+y*a,e[4]=x*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-x,e[6]=y+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u-y*a,e[4]=-r*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*d,e[9]=y-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=x*l-f,e[8]=u*l+y,e[1]=c*h,e[5]=y*l+u,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=y-u*h,e[8]=x*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+x,e[10]=u-y*h}else if(t.order==="XZY"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+y,e[5]=r*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v_,t,w_)}lookAt(t,e,n){const s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),js.crossVectors(n,Ei),js.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),js.crossVectors(n,Ei)),js.normalize(),Mc.crossVectors(Ei,js),s[0]=js.x,s[4]=Mc.x,s[8]=Ei.x,s[1]=js.y,s[5]=Mc.y,s[9]=Ei.y,s[2]=js.z,s[6]=Mc.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],y=n[6],p=n[10],m=n[14],M=n[3],v=n[7],S=n[11],L=n[15],U=s[0],P=s[4],k=s[8],C=s[12],_=s[1],w=s[5],N=s[9],D=s[13],B=s[2],W=s[6],H=s[10],st=s[14],Y=s[3],lt=s[7],_t=s[11],rt=s[15];return o[0]=r*U+a*_+c*B+l*Y,o[4]=r*P+a*w+c*W+l*lt,o[8]=r*k+a*N+c*H+l*_t,o[12]=r*C+a*D+c*st+l*rt,o[1]=d*U+h*_+u*B+f*Y,o[5]=d*P+h*w+u*W+f*lt,o[9]=d*k+h*N+u*H+f*_t,o[13]=d*C+h*D+u*st+f*rt,o[2]=x*U+y*_+p*B+m*Y,o[6]=x*P+y*w+p*W+m*lt,o[10]=x*k+y*N+p*H+m*_t,o[14]=x*C+y*D+p*st+m*rt,o[3]=M*U+v*_+S*B+L*Y,o[7]=M*P+v*w+S*W+L*lt,o[11]=M*k+v*N+S*H+L*_t,o[15]=M*C+v*D+S*st+L*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],y=t[7],p=t[11],m=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+y*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],y=t[13],p=t[14],m=t[15],M=h*p*l-y*u*l+y*c*f-a*p*f-h*c*m+a*u*m,v=x*u*l-d*p*l-x*c*f+r*p*f+d*c*m-r*u*m,S=d*y*l-x*h*l+x*a*f-r*y*f-d*a*m+r*h*m,L=x*h*c-d*y*c-x*a*u+r*y*u+d*a*p-r*h*p,U=e*M+n*v+s*S+o*L;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/U;return t[0]=M*P,t[1]=(y*u*o-h*p*o-y*s*f+n*p*f+h*s*m-n*u*m)*P,t[2]=(a*p*o-y*c*o+y*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*P,t[4]=v*P,t[5]=(d*p*o-x*u*o+x*s*f-e*p*f-d*s*m+e*u*m)*P,t[6]=(x*c*o-r*p*o-x*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*P,t[8]=S*P,t[9]=(x*h*o-d*y*o-x*n*f+e*y*f+d*n*m-e*h*m)*P,t[10]=(r*y*o-x*a*o+x*n*l-e*y*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*P,t[12]=L*P,t[13]=(d*y*s-x*h*s+x*n*u-e*y*u-d*n*p+e*h*p)*P,t[14]=(x*a*s-r*y*s-x*n*c+e*y*c+r*n*p-e*a*p)*P,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,x=o*h,y=r*d,p=r*h,m=a*h,M=c*l,v=c*d,S=c*h,L=n.x,U=n.y,P=n.z;return s[0]=(1-(y+m))*L,s[1]=(f+S)*L,s[2]=(x-v)*L,s[3]=0,s[4]=(f-S)*U,s[5]=(1-(u+m))*U,s[6]=(p+M)*U,s[7]=0,s[8]=(x+v)*P,s[9]=(p-M)*P,s[10]=(1-(u+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=gr.set(s[0],s[1],s[2]).length();const r=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],qi.copy(this);const l=1/o,d=1/r,h=1/a;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=d,qi.elements[5]*=d,qi.elements[6]*=d,qi.elements[8]*=h,qi.elements[9]*=h,qi.elements[10]*=h,e.setFromRotationMatrix(qi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Fs){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,x;if(a===Fs)f=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===ml)f=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Fs){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let x,y;if(a===Fs)x=(r+o)*h,y=-2*h;else if(a===ml)x=o*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gr=new G,qi=new Fe,v_=new G(0,0,0),w_=new G(1,1,1),js=new G,Mc=new G,Ei=new G,lm=new Fe,dm=new zs;class xs{constructor(t=0,e=0,n=0,s=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Hn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dm.setFromEuler(this),this.setFromQuaternion(dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class J1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let y_=0;const hm=new G,_r=new zs,Rs=new Fe,Sc=new G,Ea=new G,M_=new G,S_=new zs,um=new G(1,0,0),fm=new G(0,1,0),pm=new G(0,0,1),mm={type:"added"},b_={type:"removed"},xr={type:"childadded",child:null},Nd={type:"childremoved",child:null};class An extends jo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const t=new G,e=new xs,n=new zs,s=new G(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Me}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new J1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(um,t)}rotateY(t){return this.rotateOnAxis(fm,t)}rotateZ(t){return this.rotateOnAxis(pm,t)}translateOnAxis(t,e){return hm.copy(t).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(um,t)}translateY(t){return this.translateOnAxis(fm,t)}translateZ(t){return this.translateOnAxis(pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sc.copy(t):Sc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Ea,Sc,this.up):Rs.lookAt(Sc,Ea,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Rs),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mm),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b_),Nd.child=t,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mm),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,M_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,S_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}An.DEFAULT_UP=new G(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new G,Cs=new G,Fd=new G,Ps=new G,vr=new G,wr=new G,gm=new G,Od=new G,Bd=new G,zd=new G,kd=new Ze,Hd=new Ze,Vd=new Ze;class ki{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yi.subVectors(t,e),s.cross(Yi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Yi.subVectors(s,e),Cs.subVectors(n,e),Fd.subVectors(t,e);const r=Yi.dot(Yi),a=Yi.dot(Cs),c=Yi.dot(Fd),l=Cs.dot(Cs),d=Cs.dot(Fd),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ps.x),c.addScaledVector(r,Ps.y),c.addScaledVector(a,Ps.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return kd.setScalar(0),Hd.setScalar(0),Vd.setScalar(0),kd.fromBufferAttribute(t,e),Hd.fromBufferAttribute(t,n),Vd.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(kd,o.x),r.addScaledVector(Hd,o.y),r.addScaledVector(Vd,o.z),r}static isFrontFacing(t,e,n,s){return Yi.subVectors(n,e),Cs.subVectors(t,e),Yi.cross(Cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Yi.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ki.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ki.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;vr.subVectors(s,n),wr.subVectors(o,n),Od.subVectors(t,n);const c=vr.dot(Od),l=wr.dot(Od);if(c<=0&&l<=0)return e.copy(n);Bd.subVectors(t,s);const d=vr.dot(Bd),h=wr.dot(Bd);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(vr,r);zd.subVectors(t,o);const f=vr.dot(zd),x=wr.dot(zd);if(x>=0&&f<=x)return e.copy(o);const y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(wr,a);const p=d*x-f*h;if(p<=0&&h-d>=0&&f-x>=0)return gm.subVectors(o,s),a=(h-d)/(h-d+(f-x)),e.copy(s).addScaledVector(gm,a);const m=1/(p+y+u);return r=y*m,a=u*m,e.copy(n).addScaledVector(vr,r).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const j1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Gd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=M0(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Gd(r,o,t+1/3),this.g=Gd(r,o,t),this.b=Gd(r,o,t-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=j1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}copyLinearToSRGB(t){return this.r=Ad(t.r),this.g=Ad(t.g),this.b=Ad(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Ye.fromWorkingColorSpace(Jn.copy(this),t),Math.round(Hn(Jn.r*255,0,255))*65536+Math.round(Hn(Jn.g*255,0,255))*256+Math.round(Hn(Jn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Jn.copy(this),e);const n=Jn.r,s=Jn.g,o=Jn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=ve){Ye.fromWorkingColorSpace(Jn.copy(this),t);const e=Jn.r,n=Jn.g,s=Jn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qs),this.setHSL(Qs.h+t,Qs.s+e,Qs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qs),t.getHSL(bc);const n=za(Qs.h,bc.h,e),s=za(Qs.s,bc.s,e),o=za(Qs.l,bc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jn=new se;se.NAMES=j1;let E_=0;class Kr extends jo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Nr,this.side=yo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(n.blending=this.blending),this.side!==yo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mh&&(n.blendSrc=this.blendSrc),this.blendDst!==gh&&(n.blendDst=this.blendDst),this.blendEquation!==Xo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kt extends Kr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=U1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wn=new G,Ec=new Ft;class Ii{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=t0,this.updateRanges=[],this.gpuType=_s,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ec.fromBufferAttribute(this,e),Ec.applyMatrix3(t),this.setXY(e,Ec.x,Ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),o=Ke(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==t0&&(t.usage=this.usage),t}}class Q1 extends Ii{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class t2 extends Ii{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends Ii{constructor(t,e,n){super(new Float32Array(t),e,n)}}let T_=0;const Fi=new Fe,Wd=new An,yr=new G,Ti=new Qo,Ta=new Qo,On=new G;class Ln extends jo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($1(t)?t2:Q1)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Me().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,n){return Fi.makeTranslation(t,e,n),this.applyMatrix4(Fi),this}scale(t,e,n){return Fi.makeScale(t,e,n),this.applyMatrix4(Fi),this}lookAt(t){return Wd.lookAt(t),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ti.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(Ti.min,Ta.min),Ti.expandByPoint(On),On.addVectors(Ti.max,Ta.max),Ti.expandByPoint(On)):(Ti.expandByPoint(Ta.min),Ti.expandByPoint(Ta.max))}Ti.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)On.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(On));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)On.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),On.add(yr)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ii(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new G,c[k]=new G;const l=new G,d=new G,h=new G,u=new Ft,f=new Ft,x=new Ft,y=new G,p=new G;function m(k,C,_){l.fromBufferAttribute(n,k),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,k),f.fromBufferAttribute(o,C),x.fromBufferAttribute(o,_),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(y.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(w),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(w),a[k].add(y),a[C].add(y),a[_].add(y),c[k].add(p),c[C].add(p),c[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let k=0,C=M.length;k<C;++k){const _=M[k],w=_.start,N=_.count;for(let D=w,B=w+N;D<B;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const v=new G,S=new G,L=new G,U=new G;function P(k){L.fromBufferAttribute(s,k),U.copy(L);const C=a[k];v.copy(C),v.sub(L.multiplyScalar(L.dot(C))).normalize(),S.crossVectors(U,C);const w=S.dot(c[k])<0?-1:1;r.setXYZW(k,v.x,v.y,v.z,w)}for(let k=0,C=M.length;k<C;++k){const _=M[k],w=_.start,N=_.count;for(let D=w,B=w+N;D<B;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ii(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new G,o=new G,r=new G,a=new G,c=new G,l=new G,d=new G,h=new G;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*d;for(let m=0;m<d;m++)u[x++]=l[f++]}return new Ii(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ln,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _m=new Fe,No=new x_,Tc=new nc,xm=new G,Ac=new G,Rc=new G,Cc=new G,Xd=new G,Pc=new G,vm=new G,Ic=new G;class g extends An{constructor(t=new Ln,e=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Pc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(Xd.fromBufferAttribute(h,t),r?Pc.addScaledVector(Xd,d):Pc.addScaledVector(Xd.sub(e),d))}e.add(Pc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(o),No.copy(t.ray).recast(t.near),!(Tc.containsPoint(No.origin)===!1&&(No.intersectSphere(Tc,xm)===null||No.origin.distanceToSquared(xm)>(t.far-t.near)**2))&&(_m.copy(o).invert(),No.copy(t.ray).applyMatrix4(_m),!(n.boundingBox!==null&&No.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,No)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,L=v;S<L;S+=3){const U=a.getX(S),P=a.getX(S+1),k=a.getX(S+2);s=Lc(this,m,t,n,l,d,h,U,P,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){const M=a.getX(p),v=a.getX(p+1),S=a.getX(p+2);s=Lc(this,r,t,n,l,d,h,M,v,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,L=v;S<L;S+=3){const U=S,P=S+1,k=S+2;s=Lc(this,m,t,n,l,d,h,U,P,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){const M=p,v=p+1,S=p+2;s=Lc(this,r,t,n,l,d,h,M,v,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function A_(i,t,e,n,s,o,r,a){let c;if(t.side===pi?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===yo,a),c===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ic);return l<e.near||l>e.far?null:{distance:l,point:Ic.clone(),object:i}}function Lc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Ac),i.getVertexPosition(c,Rc),i.getVertexPosition(l,Cc);const d=A_(i,t,e,n,Ac,Rc,Cc,vm);if(d){const h=new G;ki.getBarycoord(vm,Ac,Rc,Cc,h),s&&(d.uv=ki.getInterpolatedAttribute(s,a,c,l,h,new Ft)),o&&(d.uv1=ki.getInterpolatedAttribute(o,a,c,l,h,new Ft)),r&&(d.normal=ki.getInterpolatedAttribute(r,a,c,l,h,new G),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new G,materialIndex:0};ki.getNormal(Ac,Rc,Cc,u.normal),d.face=u,d.barycoord=h}return d}class F extends Ln{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(h,2));function x(y,p,m,M,v,S,L,U,P,k,C){const _=S/P,w=L/k,N=S/2,D=L/2,B=U/2,W=P+1,H=k+1;let st=0,Y=0;const lt=new G;for(let _t=0;_t<H;_t++){const rt=_t*w-D;for(let Et=0;Et<W;Et++){const Bt=Et*_-N;lt[y]=Bt*M,lt[p]=rt*v,lt[m]=B,l.push(lt.x,lt.y,lt.z),lt[y]=0,lt[p]=0,lt[m]=U>0?1:-1,d.push(lt.x,lt.y,lt.z),h.push(Et/P),h.push(1-_t/k),st+=1}}for(let _t=0;_t<k;_t++)for(let rt=0;rt<P;rt++){const Et=u+rt+W*_t,Bt=u+rt+W*(_t+1),ct=u+(rt+1)+W*(_t+1),xt=u+(rt+1)+W*_t;c.push(Et,Bt,xt),c.push(Bt,ct,xt),Y+=6}a.addGroup(f,Y,C),f+=Y,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new F(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hi(i){const t={};for(let e=0;e<i.length;e++){const n=Yr(i[e]);for(const s in n)t[s]=n[s]}return t}function R_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function e2(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}const n2={clone:Yr,merge:hi};var C_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends Kr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C_,this.fragmentShader=P_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=R_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class i2 extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const to=new G,wm=new Ft,ym=new Ft;class ui extends i2{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){to.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(to.x,to.y).multiplyScalar(-t/to.z),to.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(to.x,to.y).multiplyScalar(-t/to.z)}getViewSize(t,e){return this.getViewBounds(t,wm,ym),e.subVectors(ym,wm)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Mr=-90,Sr=1;class I_ extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ui(Mr,Sr,t,e);s.layers=this.layers,this.add(s);const o=new ui(Mr,Sr,t,e);o.layers=this.layers,this.add(o);const r=new ui(Mr,Sr,t,e);r.layers=this.layers,this.add(r);const a=new ui(Mr,Sr,t,e);a.layers=this.layers,this.add(a);const c=new ui(Mr,Sr,t,e);c.layers=this.layers,this.add(c);const l=new ui(Mr,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ml)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class s2 extends Yn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Vr,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class L_ extends Mo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new s2(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new F(5,5,5),o=new vs({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:_o});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===Yo&&(e.minFilter=Qi),new I_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const qd=new G,D_=new G,U_=new Me;class po{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qd.subVectors(n,e).cross(D_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||U_.getNormalMatrix(t),s=this.coplanarPoint(qd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fo=new nc,Dc=new G;class S0{constructor(t=new po,e=new po,n=new po,s=new po,o=new po,r=new po){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fs){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],x=s[9],y=s[10],p=s[11],m=s[12],M=s[13],v=s[14],S=s[15];if(n[0].setComponents(c-o,u-l,p-f,S-m).normalize(),n[1].setComponents(c+o,u+l,p+f,S+m).normalize(),n[2].setComponents(c+r,u+d,p+x,S+M).normalize(),n[3].setComponents(c-r,u-d,p-x,S-M).normalize(),n[4].setComponents(c-a,u-h,p-y,S-v).normalize(),e===Fs)n[5].setComponents(c+a,u+h,p+y,S+v).normalize();else if(e===ml)n[5].setComponents(a,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fo)}intersectsSprite(t){return Fo.center.set(0,0,0),Fo.radius=.7071067811865476,Fo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Dc.x=s.normal.x>0?t.max.x:t.min.x,Dc.y=s.normal.y>0?t.max.y:t.min.y,Dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function o2(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function N_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],y=h[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const y=h[f];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Se extends Ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],x=[],y=[],p=[];for(let m=0;m<d;m++){const M=m*u-r;for(let v=0;v<l;v++){const S=v*h-o;x.push(S,-M,0),y.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,S=M+l*(m+1),L=M+1+l*(m+1),U=M+1+l*m;f.push(v,S,U),f.push(S,L,U)}this.setIndex(f),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.width,t.height,t.widthSegments,t.heightSegments)}}var F_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O_=`#ifdef USE_ALPHAHASH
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
#endif`,B_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V_=`#ifdef USE_AOMAP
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
#endif`,G_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W_=`#ifdef USE_BATCHING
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
#endif`,X_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z_=`#ifdef USE_IRIDESCENCE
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
#endif`,K_=`#ifdef USE_BUMPMAP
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
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`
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
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Ux=`struct PhysicalMaterial {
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
}`,Nx=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`#ifdef USE_MORPHTARGETS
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
#endif`,jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sv=`#ifdef USE_NORMALMAP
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
#endif`,ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wv=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Gv=`#define DISTANCE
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
}`,Wv=`#define DISTANCE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,$v=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#define LAMBERT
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
}`,jv=`#define LAMBERT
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
}`,Qv=`#define MATCAP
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
}`,tw=`#define MATCAP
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
}`,ew=`#define NORMAL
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
}`,nw=`#define NORMAL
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
}`,iw=`#define PHONG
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
}`,sw=`#define PHONG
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
}`,ow=`#define STANDARD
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
}`,rw=`#define STANDARD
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
}`,aw=`#define TOON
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
}`,cw=`#define TOON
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
}`,lw=`uniform float size;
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
}`,dw=`uniform vec3 diffuse;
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
}`,hw=`#include <common>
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
}`,uw=`uniform vec3 color;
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
}`,fw=`uniform float rotation;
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
}`,pw=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:F_,alphahash_pars_fragment:O_,alphamap_fragment:B_,alphamap_pars_fragment:z_,alphatest_fragment:k_,alphatest_pars_fragment:H_,aomap_fragment:V_,aomap_pars_fragment:G_,batching_pars_vertex:W_,batching_vertex:X_,begin_vertex:q_,beginnormal_vertex:Y_,bsdfs:$_,iridescence_fragment:Z_,bumpmap_pars_fragment:K_,clipping_planes_fragment:J_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:tx,color_fragment:ex,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:ox,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ax,displacementmap_pars_vertex:cx,displacementmap_vertex:lx,emissivemap_fragment:dx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Rx,envmap_vertex:xx,fog_vertex:vx,fog_pars_vertex:wx,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:bx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Tx,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Lx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Nx,lights_fragment_maps:Fx,lights_fragment_end:Ox,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Hx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Wx,map_particle_pars_fragment:Xx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:$x,morphcolor_vertex:Zx,morphnormal_vertex:Kx,morphtarget_pars_vertex:Jx,morphtarget_vertex:jx,normal_fragment_begin:Qx,normal_fragment_maps:tv,normal_pars_fragment:ev,normal_pars_vertex:nv,normal_vertex:iv,normalmap_pars_fragment:sv,clearcoat_normal_fragment_begin:ov,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:av,iridescence_pars_fragment:cv,opaque_fragment:lv,packing:dv,premultiplied_alpha_fragment:hv,project_vertex:uv,dithering_fragment:fv,dithering_pars_fragment:pv,roughnessmap_fragment:mv,roughnessmap_pars_fragment:gv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:xv,shadowmap_vertex:vv,shadowmask_pars_fragment:wv,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:Sv,skinnormal_vertex:bv,specularmap_fragment:Ev,specularmap_pars_fragment:Tv,tonemapping_fragment:Av,tonemapping_pars_fragment:Rv,transmission_fragment:Cv,transmission_pars_fragment:Pv,uv_pars_fragment:Iv,uv_pars_vertex:Lv,uv_vertex:Dv,worldpos_vertex:Uv,background_vert:Nv,background_frag:Fv,backgroundCube_vert:Ov,backgroundCube_frag:Bv,cube_vert:zv,cube_frag:kv,depth_vert:Hv,depth_frag:Vv,distanceRGBA_vert:Gv,distanceRGBA_frag:Wv,equirect_vert:Xv,equirect_frag:qv,linedashed_vert:Yv,linedashed_frag:$v,meshbasic_vert:Zv,meshbasic_frag:Kv,meshlambert_vert:Jv,meshlambert_frag:jv,meshmatcap_vert:Qv,meshmatcap_frag:tw,meshnormal_vert:ew,meshnormal_frag:nw,meshphong_vert:iw,meshphong_frag:sw,meshphysical_vert:ow,meshphysical_frag:rw,meshtoon_vert:aw,meshtoon_frag:cw,points_vert:lw,points_frag:dw,shadow_vert:hw,shadow_frag:uw,sprite_vert:fw,sprite_frag:pw},Gt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},ps={basic:{uniforms:hi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:hi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:hi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:hi([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:hi([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:hi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:hi([Gt.points,Gt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:hi([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:hi([Gt.common,Gt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:hi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:hi([Gt.sprite,Gt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:hi([Gt.common,Gt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:hi([Gt.lights,Gt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};ps.physical={uniforms:hi([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Uc={r:0,b:0,g:0},Oo=new xs,mw=new Fe;function gw(i,t,e,n,s,o,r){const a=new se(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function x(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function y(M){let v=!1;const S=x(M);S===null?m(a,c):S&&S.isColor&&(m(S,1),v=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,v){const S=x(v);S&&(S.isCubeTexture||S.mapping===bl)?(d===void 0&&(d=new g(new F(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:Yr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Oo.copy(v.backgroundRotation),Oo.x*=-1,Oo.y*=-1,Oo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Oo.y*=-1,Oo.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(mw.makeRotationFromEuler(Oo)),d.material.toneMapped=Ye.getTransfer(S.colorSpace)!==cn,(h!==S||u!==S.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new g(new Se(2,2),new vs({name:"BackgroundMaterial",uniforms:Yr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:yo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(S.colorSpace)!==cn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(Uc,e2(i)),n.buffers.color.setClear(Uc.r,Uc.g,Uc.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:y,addToRenderList:p}}function _w(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,w,N,D,B){let W=!1;const H=h(D,N,w);o!==H&&(o=H,l(o.object)),W=f(_,D,N,B),W&&x(_,D,N,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,S(_,w,N,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,w,N){const D=N.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let W=B[w.id];W===void 0&&(W={},B[w.id]=W);let H=W[D];return H===void 0&&(H=u(c()),W[D]=H),H}function u(_){const w=[],N=[],D=[];for(let B=0;B<e;B++)w[B]=0,N[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:D,object:_,attributes:{},index:null}}function f(_,w,N,D){const B=o.attributes,W=w.attributes;let H=0;const st=N.getAttributes();for(const Y in st)if(st[Y].location>=0){const _t=B[Y];let rt=W[Y];if(rt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),_t===void 0||_t.attribute!==rt||rt&&_t.data!==rt.data)return!0;H++}return o.attributesNum!==H||o.index!==D}function x(_,w,N,D){const B={},W=w.attributes;let H=0;const st=N.getAttributes();for(const Y in st)if(st[Y].location>=0){let _t=W[Y];_t===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor));const rt={};rt.attribute=_t,_t&&_t.data&&(rt.data=_t.data),B[Y]=rt,H++}o.attributes=B,o.attributesNum=H,o.index=D}function y(){const _=o.newAttributes;for(let w=0,N=_.length;w<N;w++)_[w]=0}function p(_){m(_,0)}function m(_,w){const N=o.newAttributes,D=o.enabledAttributes,B=o.attributeDivisors;N[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),B[_]!==w&&(i.vertexAttribDivisor(_,w),B[_]=w)}function M(){const _=o.newAttributes,w=o.enabledAttributes;for(let N=0,D=w.length;N<D;N++)w[N]!==_[N]&&(i.disableVertexAttribArray(N),w[N]=0)}function v(_,w,N,D,B,W,H){H===!0?i.vertexAttribIPointer(_,w,N,B,W):i.vertexAttribPointer(_,w,N,D,B,W)}function S(_,w,N,D){y();const B=D.attributes,W=N.getAttributes(),H=w.defaultAttributeValues;for(const st in W){const Y=W[st];if(Y.location>=0){let lt=B[st];if(lt===void 0&&(st==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),st==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),lt!==void 0){const _t=lt.normalized,rt=lt.itemSize,Et=t.get(lt);if(Et===void 0)continue;const Bt=Et.buffer,ct=Et.type,xt=Et.bytesPerElement,Dt=ct===i.INT||ct===i.UNSIGNED_INT||lt.gpuType===f0;if(lt.isInterleavedBufferAttribute){const Nt=lt.data,te=Nt.stride,Qt=lt.offset;if(Nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Y.locationSize;Ct++)m(Y.location+Ct,Nt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Ct=0;Ct<Y.locationSize;Ct++)p(Y.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Ct=0;Ct<Y.locationSize;Ct++)v(Y.location+Ct,rt/Y.locationSize,ct,_t,te*xt,(Qt+rt/Y.locationSize*Ct)*xt,Dt)}else{if(lt.isInstancedBufferAttribute){for(let Nt=0;Nt<Y.locationSize;Nt++)m(Y.location+Nt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)p(Y.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Nt=0;Nt<Y.locationSize;Nt++)v(Y.location+Nt,rt/Y.locationSize,ct,_t,rt*xt,rt/Y.locationSize*Nt*xt,Dt)}}else if(H!==void 0){const _t=H[st];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(Y.location,_t);break;case 3:i.vertexAttrib3fv(Y.location,_t);break;case 4:i.vertexAttrib4fv(Y.location,_t);break;default:i.vertexAttrib1fv(Y.location,_t)}}}}M()}function L(){k();for(const _ in n){const w=n[_];for(const N in w){const D=w[N];for(const B in D)d(D[B].object),delete D[B];delete w[N]}delete n[_]}}function U(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const N in w){const D=w[N];for(const B in D)d(D[B].object),delete D[B];delete w[N]}delete n[_.id]}function P(_){for(const w in n){const N=n[w];if(N[_.id]===void 0)continue;const D=N[_.id];for(const B in D)d(D[B].object),delete D[B];delete N[_.id]}}function k(){C(),r=!0,o!==s&&(o=s,l(o.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:C,dispose:L,releaseStatesOfGeometry:U,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function xw(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let y=0;y<h;y++)x+=d[y];for(let y=0;y<u.length;y++)e.update(x,n,u[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vw(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==es&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const k=P===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Hs&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==_s&&!k)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:L,maxSamples:U}}function ww(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new po,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||o&&!p)o?d(null):l();else{const M=o?0:n,v=M*4;let S=m.clippingState||null;c.value=S,S=d(x,u,v,f);for(let L=0;L!==v;++L)S[L]=e[L];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,x){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=c.value,x!==!0||p===null){const m=f+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,S=f;v!==y;++v,S+=4)r.copy(h[v]).applyMatrix4(M,a),r.normal.toArray(p,S),p[S+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function yw(i){let t=new WeakMap;function e(r,a){return a===bh?r.mapping=Vr:a===Eh&&(r.mapping=Gr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===bh||a===Eh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new L_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class r2 extends i2{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Dr=4,Mm=[.125,.215,.35,.446,.526,.582],qo=20,Yd=new r2,Sm=new se;let $d=null,Zd=0,Kd=0,Jd=!1;const Go=(1+Math.sqrt(5))/2,br=1/Go,bm=[new G(-Go,br,0),new G(Go,br,0),new G(-br,0,Go),new G(br,0,Go),new G(0,Go,-br),new G(0,Go,br),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Em{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$d=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($d,Zd,Kd),this._renderer.xr.enabled=Jd,t.scissorTest=!1,Nc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vr||t.mapping===Gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$d=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Zr,format:es,colorSpace:bo,depthBuffer:!1},s=Tm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mw(o)),this._blurMaterial=Sw(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,Yd)}_sceneToCubeUV(t,e,n,s){const a=new ui(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Sm),d.toneMapping=xo,d.autoClear=!1;const f=new kt({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),x=new g(new F,f);let y=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,y=!0):(f.color.copy(Sm),y=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const v=this._cubeSize;Nc(s,M*v,m>2?v:0,v,v),d.setRenderTarget(s),y&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Vr||t.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Nc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Yd)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=bm[(s-o-1)%bm.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*qo-1),y=o/x,p=isFinite(o)?1+Math.floor(d*y):qo;p>qo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qo}`);const m=[];let M=0;for(let P=0;P<qo;++P){const k=P/y,C=Math.exp(-k*k/2);m.push(C),P===0?M+=C:P<p&&(M+=2*C)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;const S=this._sizeLods[s],L=3*S*(s>v-Dr?s-v+Dr:0),U=4*(this._cubeSize-S);Nc(e,L,U,3*S,2*S),c.setRenderTarget(e),c.render(h,Yd)}}function Mw(i){const t=[],e=[],n=[];let s=i;const o=i-Dr+1+Mm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Dr?c=Mm[r-i+Dr-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,y=3,p=2,m=1,M=new Float32Array(y*x*f),v=new Float32Array(p*x*f),S=new Float32Array(m*x*f);for(let U=0;U<f;U++){const P=U%3*2/3-1,k=U>2?0:-1,C=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];M.set(C,y*x*U),v.set(u,p*x*U);const _=[U,U,U,U,U,U];S.set(_,m*x*U)}const L=new Ln;L.setAttribute("position",new Ii(M,y)),L.setAttribute("uv",new Ii(v,p)),L.setAttribute("faceIndex",new Ii(S,m)),t.push(L),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tm(i,t,e){const n=new Mo(i,t,e);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sw(i,t,e){const n=new Float32Array(qo),s=new G(0,1,0);return new vs({name:"SphericalGaussianBlur",defines:{n:qo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:b0(),fragmentShader:`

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
		`,blending:_o,depthTest:!1,depthWrite:!1})}function Am(){return new vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:b0(),fragmentShader:`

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
		`,blending:_o,depthTest:!1,depthWrite:!1})}function Rm(){return new vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:b0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_o,depthTest:!1,depthWrite:!1})}function b0(){return`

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
	`}function bw(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===bh||c===Eh,d=c===Vr||c===Gr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Em(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Em(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ew(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&il("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tw(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const y=u.morphAttributes[x];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const y=f[x];for(let p=0,m=y.length;p<m;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,x=h.attributes.position;let y=0;if(f!==null){const M=f.array;y=f.version;for(let v=0,S=M.length;v<S;v+=3){const L=M[v+0],U=M[v+1],P=M[v+2];u.push(L,U,U,P,P,L)}}else if(x!==void 0){const M=x.array;y=x.version;for(let v=0,S=M.length/3-1;v<S;v+=3){const L=v+0,U=v+1,P=v+2;u.push(L,U,U,P,P,L)}}else return;const p=new($1(u)?t2:Q1)(u,1);p.version=y;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Aw(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,u*r,x),e.update(f,n,x))}function d(u,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];e.update(p,n,1)}function h(u,f,x,y){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,y,0,x);let m=0;for(let M=0;M<x;M++)m+=f[M];for(let M=0;M<y.length;M++)e.update(m,n,y[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Rw(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cw(i,t,e){const n=new WeakMap,s=new Ze;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let C=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let S=a.attributes.position.count*v,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const U=new Float32Array(S*L*4*h),P=new K1(U,S,L,h);P.type=_s,P.needsUpdate=!0;const k=v*4;for(let _=0;_<h;_++){const w=p[_],N=m[_],D=M[_],B=S*L*4*_;for(let W=0;W<w.count;W++){const H=W*k;f===!0&&(s.fromBufferAttribute(w,W),U[B+H+0]=s.x,U[B+H+1]=s.y,U[B+H+2]=s.z,U[B+H+3]=0),x===!0&&(s.fromBufferAttribute(N,W),U[B+H+4]=s.x,U[B+H+5]=s.y,U[B+H+6]=s.z,U[B+H+7]=0),y===!0&&(s.fromBufferAttribute(D,W),U[B+H+8]=s.x,U[B+H+9]=s.y,U[B+H+10]=s.z,U[B+H+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:P,size:new Ft(S,L)},n.set(a,u),a.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Pw(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class a2 extends Yn{constructor(t,e,n,s,o,r,a,c,l,d=Fr){if(d!==Fr&&d!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Fr&&(n=Zo),n===void 0&&d===Xr&&(n=Wr),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yi,this.minFilter=c!==void 0?c:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const c2=new Yn,Cm=new a2(1,1),l2=new K1,d2=new g_,h2=new s2,Pm=[],Im=[],Lm=new Float32Array(16),Dm=new Float32Array(9),Um=new Float32Array(4);function Jr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Pm[s];if(o===void 0&&(o=new Float32Array(s),Pm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tl(i,t){let e=Im[t];e===void 0&&(e=new Int32Array(t),Im[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Iw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function Dw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function Uw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function Nw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;Um.set(n),i.uniformMatrix2fv(this.addr,!1,Um),Un(e,n)}}function Fw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;Dm.set(n),i.uniformMatrix3fv(this.addr,!1,Dm),Un(e,n)}}function Ow(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;Lm.set(n),i.uniformMatrix4fv(this.addr,!1,Lm),Un(e,n)}}function Bw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function kw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function Hw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function Vw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Ww(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Xw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function qw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Cm.compareFunction=Y1,o=Cm):o=c2,e.setTexture2D(t||o,s)}function Yw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||d2,s)}function $w(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||h2,s)}function Zw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||l2,s)}function Kw(i){switch(i){case 5126:return Iw;case 35664:return Lw;case 35665:return Dw;case 35666:return Uw;case 35674:return Nw;case 35675:return Fw;case 35676:return Ow;case 5124:case 35670:return Bw;case 35667:case 35671:return zw;case 35668:case 35672:return kw;case 35669:case 35673:return Hw;case 5125:return Vw;case 36294:return Gw;case 36295:return Ww;case 36296:return Xw;case 35678:case 36198:case 36298:case 36306:case 35682:return qw;case 35679:case 36299:case 36307:return Yw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return Zw}}function Jw(i,t){i.uniform1fv(this.addr,t)}function jw(i,t){const e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qw(i,t){const e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function ty(i,t){const e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function ey(i,t){const e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ny(i,t){const e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iy(i,t){const e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sy(i,t){i.uniform1iv(this.addr,t)}function oy(i,t){i.uniform2iv(this.addr,t)}function ry(i,t){i.uniform3iv(this.addr,t)}function ay(i,t){i.uniform4iv(this.addr,t)}function cy(i,t){i.uniform1uiv(this.addr,t)}function ly(i,t){i.uniform2uiv(this.addr,t)}function dy(i,t){i.uniform3uiv(this.addr,t)}function hy(i,t){i.uniform4uiv(this.addr,t)}function uy(i,t,e){const n=this.cache,s=t.length,o=Tl(e,s);Dn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||c2,o[r])}function fy(i,t,e){const n=this.cache,s=t.length,o=Tl(e,s);Dn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||d2,o[r])}function py(i,t,e){const n=this.cache,s=t.length,o=Tl(e,s);Dn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||h2,o[r])}function my(i,t,e){const n=this.cache,s=t.length,o=Tl(e,s);Dn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||l2,o[r])}function gy(i){switch(i){case 5126:return Jw;case 35664:return jw;case 35665:return Qw;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return oy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return cy;case 36294:return ly;case 36295:return dy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}class _y{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kw(e.type)}}class xy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}}class vy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function Nm(i,t){i.seq.push(t),i.map[t.id]=t}function wy(i,t,e){const n=i.name,s=n.length;for(jd.lastIndex=0;;){const o=jd.exec(n),r=jd.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Nm(e,l===void 0?new _y(a,i,t):new xy(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new vy(a),Nm(e,h)),e=h}}}class sl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);wy(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Fm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const yy=37297;let My=0;function Sy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function by(i){const t=Ye.getPrimaries(Ye.workingColorSpace),e=Ye.getPrimaries(i);let n;switch(t===e?n="":t===pl&&e===fl?n="LinearDisplayP3ToLinearSRGB":t===fl&&e===pl&&(n="LinearSRGBToLinearDisplayP3"),i){case bo:case El:return[n,"LinearTransferOETF"];case ve:case y0:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Om(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Sy(i.getShaderSource(t),r)}else return s}function Ey(i,t){const e=by(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ty(i,t){let e;switch(t){case bg:e="Linear";break;case Eg:e="Reinhard";break;case Tg:e="Cineon";break;case N1:e="ACESFilmic";break;case Rg:e="AgX";break;case Cg:e="Neutral";break;case Ag:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fc=new G;function Ay(){Ye.getLuminanceCoefficients(Fc);const i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Cy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Py(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Fa(i){return i!==""}function Bm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function e0(i){return i.replace(Iy,Dy)}const Ly=new Map;function Dy(i,t){let e=ye[t];if(e===void 0){const n=Ly.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return e0(e)}const Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(i){return i.replace(Uy,Ny)}function Ny(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Hm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===L1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===D1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ns&&(t="SHADOWMAP_TYPE_VSM"),t}function Oy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vr:case Gr:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function By(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gr:t="ENVMAP_MODE_REFRACTION";break}return t}function zy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case U1:t="ENVMAP_BLENDING_MULTIPLY";break;case Mg:t="ENVMAP_BLENDING_MIX";break;case Sg:t="ENVMAP_BLENDING_ADD";break}return t}function ky(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Hy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Fy(e),l=Oy(e),d=By(e),h=zy(e),u=ky(e),f=Ry(e),x=Cy(o),y=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(p=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xo?"#define TONE_MAPPING":"",e.toneMapping!==xo?ye.tonemapping_pars_fragment:"",e.toneMapping!==xo?Ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Ey("linearToOutputTexel",e.outputColorSpace),Ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),r=e0(r),r=Bm(r,e),r=zm(r,e),a=e0(a),a=Bm(a,e),a=zm(a,e),r=km(r),a=km(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+r,S=M+m+a,L=Fm(s,s.VERTEX_SHADER,v),U=Fm(s,s.FRAGMENT_SHADER,S);s.attachShader(y,L),s.attachShader(y,U),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(w){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(L).trim(),B=s.getShaderInfoLog(U).trim();let W=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,U);else{const st=Om(s,L,"vertex"),Y=Om(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+st+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||B==="")&&(H=!1);H&&(w.diagnostics={runnable:W,programLog:N,vertexShader:{log:D,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(L),s.deleteShader(U),k=new sl(s,y),C=Py(s,y)}let k;this.getUniforms=function(){return k===void 0&&P(this),k};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,yy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=My++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=U,this}let Vy=0;class Gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wy(t),e.set(t,n)),n}}class Wy{constructor(t){this.id=Vy++,this.code=t,this.usedTimes=0}}function Xy(i,t,e,n,s,o,r){const a=new J1,c=new Gy,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let x=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,N,D,B){const W=D.fog,H=B.geometry,st=_.isMeshStandardMaterial?D.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||st),lt=Y&&Y.mapping===bl?Y.image.height:null,_t=y[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));const rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Et=rt!==void 0?rt.length:0;let Bt=0;H.morphAttributes.position!==void 0&&(Bt=1),H.morphAttributes.normal!==void 0&&(Bt=2),H.morphAttributes.color!==void 0&&(Bt=3);let ct,xt,Dt,Nt;if(_t){const de=ps[_t];ct=de.vertexShader,xt=de.fragmentShader}else ct=_.vertexShader,xt=_.fragmentShader,c.update(_),Dt=c.getVertexShaderID(_),Nt=c.getFragmentShaderID(_);const te=i.getRenderTarget(),Qt=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,Ut=!!_.map,dt=!!_.matcap,E=!!Y,Q=!!_.aoMap,J=!!_.lightMap,Z=!!_.bumpMap,at=!!_.normalMap,mt=!!_.displacementMap,St=!!_.emissiveMap,I=!!_.metalnessMap,T=!!_.roughnessMap,V=_.anisotropy>0,ut=_.clearcoat>0,yt=_.dispersion>0,gt=_.iridescence>0,Ht=_.sheen>0,Ot=_.transmission>0,pt=V&&!!_.anisotropyMap,fe=ut&&!!_.clearcoatMap,It=ut&&!!_.clearcoatNormalMap,vt=ut&&!!_.clearcoatRoughnessMap,ft=gt&&!!_.iridescenceMap,Pt=gt&&!!_.iridescenceThicknessMap,At=Ht&&!!_.sheenColorMap,Jt=Ht&&!!_.sheenRoughnessMap,Wt=!!_.specularMap,pe=!!_.specularColorMap,$=!!_.specularIntensityMap,Lt=Ot&&!!_.transmissionMap,j=Ot&&!!_.thicknessMap,ht=!!_.gradientMap,bt=!!_.alphaMap,it=_.alphaTest>0,Rt=!!_.alphaHash,$t=!!_.extensions;let le=xo;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(le=i.toneMapping);const ee={shaderID:_t,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:xt,defines:_.defines,customVertexShaderID:Dt,customFragmentShaderID:Nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&B.instanceColor!==null,instancingMorph:Qt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:bo,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:dt,envMap:E,envMapMode:E&&Y.mapping,envMapCubeUVHeight:lt,aoMap:Q,lightMap:J,bumpMap:Z,normalMap:at,displacementMap:f&&mt,emissiveMap:St,normalMapObjectSpace:at&&_.normalMapType===Og,normalMapTangentSpace:at&&_.normalMapType===q1,metalnessMap:I,roughnessMap:T,anisotropy:V,anisotropyMap:pt,clearcoat:ut,clearcoatMap:fe,clearcoatNormalMap:It,clearcoatRoughnessMap:vt,dispersion:yt,iridescence:gt,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:Ht,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:Wt,specularColorMap:pe,specularIntensityMap:$,transmission:Ot,transmissionMap:Lt,thicknessMap:j,gradientMap:ht,opaque:_.transparent===!1&&_.blending===Nr&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:it,alphaHash:Rt,combine:_.combine,mapUv:Ut&&p(_.map.channel),aoMapUv:Q&&p(_.aoMap.channel),lightMapUv:J&&p(_.lightMap.channel),bumpMapUv:Z&&p(_.bumpMap.channel),normalMapUv:at&&p(_.normalMap.channel),displacementMapUv:mt&&p(_.displacementMap.channel),emissiveMapUv:St&&p(_.emissiveMap.channel),metalnessMapUv:I&&p(_.metalnessMap.channel),roughnessMapUv:T&&p(_.roughnessMap.channel),anisotropyMapUv:pt&&p(_.anisotropyMap.channel),clearcoatMapUv:fe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:It&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&p(_.sheenRoughnessMap.channel),specularMapUv:Wt&&p(_.specularMap.channel),specularColorMapUv:pe&&p(_.specularColorMap.channel),specularIntensityMapUv:$&&p(_.specularIntensityMap.channel),transmissionMapUv:Lt&&p(_.transmissionMap.channel),thicknessMapUv:j&&p(_.thicknessMap.channel),alphaMapUv:bt&&p(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(at||V),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Ut||bt),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Bt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&Ye.getTransfer(_.map.colorSpace)===cn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ce,flipSided:_.side===pi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function M(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)w.push(N),w.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(v(w,_),S(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function v(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function S(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),_.push(a.mask)}function L(_){const w=y[_.type];let N;if(w){const D=ps[w];N=n2.clone(D.uniforms)}else N=_.uniforms;return N}function U(_,w){let N;for(let D=0,B=d.length;D<B;D++){const W=d[D];if(W.cacheKey===w){N=W,++N.usedTimes;break}}return N===void 0&&(N=new Hy(i,w,_,o),d.push(N)),N}function P(_){if(--_.usedTimes===0){const w=d.indexOf(_);d[w]=d[d.length-1],d.pop(),_.destroy()}}function k(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:L,acquireProgram:U,releaseProgram:P,releaseShaderCache:k,programs:d,dispose:C}}function qy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Yy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,x,y,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:y,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=y,m.group=p),t++,m}function a(h,u,f,x,y,p){const m=r(h,u,f,x,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,x,y,p){const m=r(h,u,f,x,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||Yy),n.length>1&&n.sort(u||Vm),s.length>1&&s.sort(u||Vm)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function $y(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Gm,i.set(n,[r])):s>=o.length?(r=new Gm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new se};break;case"SpotLight":e={position:new G,direction:new G,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Ky(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Jy=0;function jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qy(i){const t=new Zy,e=Ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const s=new G,o=new Fe,r=new Fe;function a(l){let d=0,h=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,x=0,y=0,p=0,m=0,M=0,v=0,S=0,L=0,U=0,P=0;l.sort(jy);for(let C=0,_=l.length;C<_;C++){const w=l[C],N=w.color,D=w.intensity,B=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=N.r*D,h+=N.g*D,u+=N.b*D;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],D);P++}else if(w.isDirectionalLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const st=w.shadow,Y=e.get(w);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=H,f++}else if(w.isSpotLight){const H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(N).multiplyScalar(D),H.distance=B,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[y]=H;const st=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,st.updateMatrices(w),w.castShadow&&U++),n.spotLightMatrix[y]=st.matrix,w.castShadow){const Y=e.get(w);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=W,S++}y++}else if(w.isRectAreaLight){const H=t.get(w);H.color.copy(N).multiplyScalar(D),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=H,p++}else if(w.isPointLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){const st=w.shadow,Y=e.get(w);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,Y.shadowCameraNear=st.camera.near,Y.shadowCameraFar=st.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=w.shadow.matrix,v++}n.point[x]=H,x++}else if(w.isHemisphereLight){const H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(D),H.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const k=n.hash;(k.directionalLength!==f||k.pointLength!==x||k.spotLength!==y||k.rectAreaLength!==p||k.hemiLength!==m||k.numDirectionalShadows!==M||k.numPointShadows!==v||k.numSpotShadows!==S||k.numSpotMaps!==L||k.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+L-U,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,k.directionalLength=f,k.pointLength=x,k.spotLength=y,k.rectAreaLength=p,k.hemiLength=m,k.numDirectionalShadows=M,k.numPointShadows=v,k.numSpotShadows=S,k.numSpotMaps=L,k.numLightProbes=P,n.version=Jy++)}function c(l,d){let h=0,u=0,f=0,x=0,y=0;const p=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),h++}else if(v.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),r.identity(),o.copy(v.matrixWorld),o.premultiply(p),r.extractRotation(o),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){const S=n.hemi[y];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),y++}}}return{setup:a,setupView:c,state:n}}function Wm(i){const t=new Qy(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function tM(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Wm(i),t.set(s,[a])):o>=r.length?(a=new Wm(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class eM extends Kr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nM extends Kr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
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
}`;function oM(i,t,e){let n=new S0;const s=new Ft,o=new Ft,r=new Ze,a=new eM({depthPacking:Fg}),c=new nM,l={},d=e.maxTextureSize,h={[yo]:pi,[pi]:yo,[Ce]:Ce},u=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:iM,fragmentShader:sM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Ln;x.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new g(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L1;let m=this.type;this.render=function(U,P,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||U.length===0)return;const C=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_o),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=m!==Ns&&this.type===Ns,B=m===Ns&&this.type!==Ns;for(let W=0,H=U.length;W<H;W++){const st=U[W],Y=st.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const lt=Y.getFrameExtents();if(s.multiply(lt),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/lt.x),s.x=o.x*lt.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/lt.y),s.y=o.y*lt.y,Y.mapSize.y=o.y)),Y.map===null||D===!0||B===!0){const rt=this.type!==Ns?{minFilter:yi,magFilter:yi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Mo(s.x,s.y,rt),Y.map.texture.name=st.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const _t=Y.getViewportCount();for(let rt=0;rt<_t;rt++){const Et=Y.getViewport(rt);r.set(o.x*Et.x,o.y*Et.y,o.x*Et.z,o.y*Et.w),N.viewport(r),Y.updateMatrices(st,rt),n=Y.getFrustum(),S(P,k,Y.camera,st,this.type)}Y.isPointLightShadow!==!0&&this.type===Ns&&M(Y,k),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,_,w)};function M(U,P){const k=t.update(y);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Mo(s.x,s.y)),u.uniforms.shadow_pass.value=U.map.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(P,null,k,u,y,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(P,null,k,f,y,null)}function v(U,P,k,C){let _=null;const w=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(w!==void 0)_=w;else if(_=k.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const N=_.uuid,D=P.uuid;let B=l[N];B===void 0&&(B={},l[N]=B);let W=B[D];W===void 0&&(W=_.clone(),B[D]=W,P.addEventListener("dispose",L)),_=W}if(_.visible=P.visible,_.wireframe=P.wireframe,C===Ns?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,k.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=i.properties.get(_);N.light=k}return _}function S(U,P,k,C,_){if(U.visible===!1)return;if(U.layers.test(P.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&_===Ns)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const D=t.update(U),B=U.material;if(Array.isArray(B)){const W=D.groups;for(let H=0,st=W.length;H<st;H++){const Y=W[H],lt=B[Y.materialIndex];if(lt&&lt.visible){const _t=v(U,lt,C,_);U.onBeforeShadow(i,U,P,k,D,_t,Y),i.renderBufferDirect(k,null,D,_t,U,Y),U.onAfterShadow(i,U,P,k,D,_t,Y)}}}else if(B.visible){const W=v(U,B,C,_);U.onBeforeShadow(i,U,P,k,D,W,null),i.renderBufferDirect(k,null,D,W,U,null),U.onAfterShadow(i,U,P,k,D,W,null)}}const N=U.children;for(let D=0,B=N.length;D<B;D++)S(N[D],P,k,C,_)}function L(U){U.target.removeEventListener("dispose",L);for(const k in l){const C=l[k],_=U.target.uuid;_ in C&&(C[_].dispose(),delete C[_])}}}const rM={[_h]:xh,[vh]:Mh,[wh]:Sh,[Hr]:yh,[xh]:_h,[Mh]:vh,[Sh]:wh,[yh]:Hr};function aM(i){function t(){let $=!1;const Lt=new Ze;let j=null;const ht=new Ze(0,0,0,0);return{setMask:function(bt){j!==bt&&!$&&(i.colorMask(bt,bt,bt,bt),j=bt)},setLocked:function(bt){$=bt},setClear:function(bt,it,Rt,$t,le){le===!0&&(bt*=$t,it*=$t,Rt*=$t),Lt.set(bt,it,Rt,$t),ht.equals(Lt)===!1&&(i.clearColor(bt,it,Rt,$t),ht.copy(Lt))},reset:function(){$=!1,j=null,ht.set(-1,0,0,0)}}}function e(){let $=!1,Lt=!1,j=null,ht=null,bt=null;return{setReversed:function(it){Lt=it},setTest:function(it){it?Dt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(it){j!==it&&!$&&(i.depthMask(it),j=it)},setFunc:function(it){if(Lt&&(it=rM[it]),ht!==it){switch(it){case _h:i.depthFunc(i.NEVER);break;case xh:i.depthFunc(i.ALWAYS);break;case vh:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case wh:i.depthFunc(i.EQUAL);break;case yh:i.depthFunc(i.GEQUAL);break;case Mh:i.depthFunc(i.GREATER);break;case Sh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=it}},setLocked:function(it){$=it},setClear:function(it){bt!==it&&(i.clearDepth(it),bt=it)},reset:function(){$=!1,j=null,ht=null,bt=null}}}function n(){let $=!1,Lt=null,j=null,ht=null,bt=null,it=null,Rt=null,$t=null,le=null;return{setTest:function(ee){$||(ee?Dt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(ee){Lt!==ee&&!$&&(i.stencilMask(ee),Lt=ee)},setFunc:function(ee,de,rn){(j!==ee||ht!==de||bt!==rn)&&(i.stencilFunc(ee,de,rn),j=ee,ht=de,bt=rn)},setOp:function(ee,de,rn){(it!==ee||Rt!==de||$t!==rn)&&(i.stencilOp(ee,de,rn),it=ee,Rt=de,$t=rn)},setLocked:function(ee){$=ee},setClear:function(ee){le!==ee&&(i.clearStencil(ee),le=ee)},reset:function(){$=!1,Lt=null,j=null,ht=null,bt=null,it=null,Rt=null,$t=null,le=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,p=null,m=null,M=null,v=null,S=null,L=null,U=new se(0,0,0),P=0,k=!1,C=null,_=null,w=null,N=null,D=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,H=0;const st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(st)[1]),W=H>=1):st.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),W=H>=2);let Y=null,lt={};const _t=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Et=new Ze().fromArray(_t),Bt=new Ze().fromArray(rt);function ct($,Lt,j,ht){const bt=new Uint8Array(4),it=i.createTexture();i.bindTexture($,it),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<j;Rt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Lt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return it}const xt={};xt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Hr),J(!1),Z(Qp),Dt(i.CULL_FACE),E(_o);function Dt($){l[$]!==!0&&(i.enable($),l[$]=!0)}function Nt($){l[$]!==!1&&(i.disable($),l[$]=!1)}function te($,Lt){return d[$]!==Lt?(i.bindFramebuffer($,Lt),d[$]=Lt,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Qt($,Lt){let j=u,ht=!1;if($){j=h.get(Lt),j===void 0&&(j=[],h.set(Lt,j));const bt=$.textures;if(j.length!==bt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Rt=bt.length;it<Rt;it++)j[it]=i.COLOR_ATTACHMENT0+it;j.length=bt.length,ht=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ht=!0);ht&&i.drawBuffers(j)}function Ct($){return f!==$?(i.useProgram($),f=$,!0):!1}const Ut={[Xo]:i.FUNC_ADD,[og]:i.FUNC_SUBTRACT,[rg]:i.FUNC_REVERSE_SUBTRACT};Ut[ag]=i.MIN,Ut[cg]=i.MAX;const dt={[lg]:i.ZERO,[dg]:i.ONE,[hg]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[_g]:i.SRC_ALPHA_SATURATE,[mg]:i.DST_COLOR,[fg]:i.DST_ALPHA,[ug]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[gg]:i.ONE_MINUS_DST_COLOR,[pg]:i.ONE_MINUS_DST_ALPHA,[xg]:i.CONSTANT_COLOR,[vg]:i.ONE_MINUS_CONSTANT_COLOR,[wg]:i.CONSTANT_ALPHA,[yg]:i.ONE_MINUS_CONSTANT_ALPHA};function E($,Lt,j,ht,bt,it,Rt,$t,le,ee){if($===_o){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(Dt(i.BLEND),x=!0),$!==sg){if($!==y||ee!==k){if((p!==Xo||v!==Xo)&&(i.blendEquation(i.FUNC_ADD),p=Xo,v=Xo),ee)switch($){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.ONE,i.ONE);break;case tm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case em:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case em:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}m=null,M=null,S=null,L=null,U.set(0,0,0),P=0,y=$,k=ee}return}bt=bt||Lt,it=it||j,Rt=Rt||ht,(Lt!==p||bt!==v)&&(i.blendEquationSeparate(Ut[Lt],Ut[bt]),p=Lt,v=bt),(j!==m||ht!==M||it!==S||Rt!==L)&&(i.blendFuncSeparate(dt[j],dt[ht],dt[it],dt[Rt]),m=j,M=ht,S=it,L=Rt),($t.equals(U)===!1||le!==P)&&(i.blendColor($t.r,$t.g,$t.b,le),U.copy($t),P=le),y=$,k=!1}function Q($,Lt){$.side===Ce?Nt(i.CULL_FACE):Dt(i.CULL_FACE);let j=$.side===pi;Lt&&(j=!j),J(j),$.blending===Nr&&$.transparent===!1?E(_o):E($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);const ht=$.stencilWrite;r.setTest(ht),ht&&(r.setMask($.stencilWriteMask),r.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),r.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),mt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J($){C!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),C=$)}function Z($){$!==ng?(Dt(i.CULL_FACE),$!==_&&($===Qp?i.cullFace(i.BACK):$===ig?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),_=$}function at($){$!==w&&(W&&i.lineWidth($),w=$)}function mt($,Lt,j){$?(Dt(i.POLYGON_OFFSET_FILL),(N!==Lt||D!==j)&&(i.polygonOffset(Lt,j),N=Lt,D=j)):Nt(i.POLYGON_OFFSET_FILL)}function St($){$?Dt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function I($){$===void 0&&($=i.TEXTURE0+B-1),Y!==$&&(i.activeTexture($),Y=$)}function T($,Lt,j){j===void 0&&(Y===null?j=i.TEXTURE0+B-1:j=Y);let ht=lt[j];ht===void 0&&(ht={type:void 0,texture:void 0},lt[j]=ht),(ht.type!==$||ht.texture!==Lt)&&(Y!==j&&(i.activeTexture(j),Y=j),i.bindTexture($,Lt||xt[$]),ht.type=$,ht.texture=Lt)}function V(){const $=lt[Y];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){Et.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Et.copy($))}function At($){Bt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),Bt.copy($))}function Jt($,Lt){let j=c.get(Lt);j===void 0&&(j=new WeakMap,c.set(Lt,j));let ht=j.get($);ht===void 0&&(ht=i.getUniformBlockIndex(Lt,$.name),j.set($,ht))}function Wt($,Lt){const ht=c.get(Lt).get($);a.get(Lt)!==ht&&(i.uniformBlockBinding(Lt,ht,$.__bindingPointIndex),a.set(Lt,ht))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Y=null,lt={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,p=null,m=null,M=null,v=null,S=null,L=null,U=new se(0,0,0),P=0,k=!1,C=null,_=null,w=null,N=null,D=null,Et.set(0,0,i.canvas.width,i.canvas.height),Bt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Dt,disable:Nt,bindFramebuffer:te,drawBuffers:Qt,useProgram:Ct,setBlending:E,setMaterial:Q,setFlipSided:J,setCullFace:Z,setLineWidth:at,setPolygonOffset:mt,setScissorTest:St,activeTexture:I,bindTexture:T,unbindTexture:V,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:vt,texImage3D:ft,updateUBOMapping:Jt,uniformBlockBinding:Wt,texStorage2D:fe,texStorage3D:It,texSubImage2D:gt,texSubImage3D:Ht,compressedTexSubImage2D:Ot,compressedTexSubImage3D:pt,scissor:Pt,viewport:At,reset:pe}}function Xm(i,t,e,n){const s=cM(n);switch(e){case k1:return i*t;case V1:return i*t;case G1:return i*t*2;case g0:return i*t/s.components*s.byteLength;case _0:return i*t/s.components*s.byteLength;case W1:return i*t*2/s.components*s.byteLength;case x0:return i*t*2/s.components*s.byteLength;case H1:return i*t*3/s.components*s.byteLength;case es:return i*t*4/s.components*s.byteLength;case v0:return i*t*4/s.components*s.byteLength;case jc:case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:case Ph:return Math.max(i,16)*Math.max(t,8)/4;case Ah:case Ch:return Math.max(i,8)*Math.max(t,8)/2;case Ih:case Lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nl:case $h:case Zh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case X1:case Kh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jh:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cM(i){switch(i){case Hs:case O1:return{byteLength:1,components:1};case qa:case B1:case Zr:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case Zo:case f0:case _s:return{byteLength:4,components:1};case z1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lM(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return f?new OffscreenCanvas(I,T):Ya("canvas")}function y(I,T,V){let ut=1;const yt=St(I);if((yt.width>V||yt.height>V)&&(ut=V/Math.max(yt.width,yt.height)),ut<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const gt=Math.floor(ut*yt.width),Ht=Math.floor(ut*yt.height);h===void 0&&(h=x(gt,Ht));const Ot=T?x(gt,Ht):h;return Ot.width=gt,Ot.height=Ht,Ot.getContext("2d").drawImage(I,0,0,gt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+gt+"x"+Ht+")."),Ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==yi&&I.minFilter!==Qi}function m(I){i.generateMipmap(I)}function M(I,T,V,ut,yt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt=T;if(T===i.RED&&(V===i.FLOAT&&(gt=i.R32F),V===i.HALF_FLOAT&&(gt=i.R16F),V===i.UNSIGNED_BYTE&&(gt=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.R8UI),V===i.UNSIGNED_SHORT&&(gt=i.R16UI),V===i.UNSIGNED_INT&&(gt=i.R32UI),V===i.BYTE&&(gt=i.R8I),V===i.SHORT&&(gt=i.R16I),V===i.INT&&(gt=i.R32I)),T===i.RG&&(V===i.FLOAT&&(gt=i.RG32F),V===i.HALF_FLOAT&&(gt=i.RG16F),V===i.UNSIGNED_BYTE&&(gt=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.RG8UI),V===i.UNSIGNED_SHORT&&(gt=i.RG16UI),V===i.UNSIGNED_INT&&(gt=i.RG32UI),V===i.BYTE&&(gt=i.RG8I),V===i.SHORT&&(gt=i.RG16I),V===i.INT&&(gt=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),V===i.UNSIGNED_INT&&(gt=i.RGB32UI),V===i.BYTE&&(gt=i.RGB8I),V===i.SHORT&&(gt=i.RGB16I),V===i.INT&&(gt=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),V===i.UNSIGNED_INT&&(gt=i.RGBA32UI),V===i.BYTE&&(gt=i.RGBA8I),V===i.SHORT&&(gt=i.RGBA16I),V===i.INT&&(gt=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),T===i.RGBA){const Ht=yt?ul:Ye.getTransfer(ut);V===i.FLOAT&&(gt=i.RGBA32F),V===i.HALF_FLOAT&&(gt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(gt=Ht===cn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function v(I,T){let V;return I?T===null||T===Zo||T===Wr?V=i.DEPTH24_STENCIL8:T===_s?V=i.DEPTH32F_STENCIL8:T===qa&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zo||T===Wr?V=i.DEPTH_COMPONENT24:T===_s?V=i.DEPTH_COMPONENT32F:T===qa&&(V=i.DEPTH_COMPONENT16),V}function S(I,T){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==yi&&I.minFilter!==Qi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){const T=I.target;T.removeEventListener("dispose",L),P(T),T.isVideoTexture&&d.delete(T)}function U(I){const T=I.target;T.removeEventListener("dispose",U),C(T)}function P(I){const T=n.get(I);if(T.__webglInit===void 0)return;const V=I.source,ut=u.get(V);if(ut){const yt=ut[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&k(I),Object.keys(ut).length===0&&u.delete(V)}n.remove(I)}function k(I){const T=n.get(I);i.deleteTexture(T.__webglTexture);const V=I.source,ut=u.get(V);delete ut[T.__cacheKey],r.memory.textures--}function C(I){const T=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let yt=0;yt<T.__webglFramebuffer[ut].length;yt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][yt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=I.textures;for(let ut=0,yt=V.length;ut<yt;ut++){const gt=n.get(V[ut]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(V[ut])}n.remove(I)}let _=0;function w(){_=0}function N(){const I=_;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),_+=1,I}function D(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function B(I,T){const V=n.get(I);if(I.isVideoTexture&&at(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){const ut=I.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(V,I,T);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function W(I,T){const V=n.get(I);if(I.version>0&&V.__version!==I.version){Bt(V,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function H(I,T){const V=n.get(I);if(I.version>0&&V.__version!==I.version){Bt(V,I,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function st(I,T){const V=n.get(I);if(I.version>0&&V.__version!==I.version){ct(V,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const Y={[$e]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Th]:i.MIRRORED_REPEAT},lt={[yi]:i.NEAREST,[Pg]:i.NEAREST_MIPMAP_NEAREST,[gc]:i.NEAREST_MIPMAP_LINEAR,[Qi]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[Yo]:i.LINEAR_MIPMAP_LINEAR},_t={[Bg]:i.NEVER,[Wg]:i.ALWAYS,[zg]:i.LESS,[Y1]:i.LEQUAL,[kg]:i.EQUAL,[Gg]:i.GEQUAL,[Hg]:i.GREATER,[Vg]:i.NOTEQUAL};function rt(I,T){if(T.type===_s&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qi||T.magFilter===bd||T.magFilter===gc||T.magFilter===Yo||T.minFilter===Qi||T.minFilter===bd||T.minFilter===gc||T.minFilter===Yo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,lt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,lt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yi||T.minFilter!==gc&&T.minFilter!==Yo||T.type===_s&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Et(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L));const ut=T.source;let yt=u.get(ut);yt===void 0&&(yt={},u.set(ut,yt));const gt=D(T);if(gt!==I.__cacheKey){yt[gt]===void 0&&(yt[gt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),yt[gt].usedTimes++;const Ht=yt[I.__cacheKey];Ht!==void 0&&(yt[I.__cacheKey].usedTimes--,Ht.usedTimes===0&&k(T)),I.__cacheKey=gt,I.__webglTexture=yt[gt].texture}return V}function Bt(I,T,V){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);const yt=Et(I,T),gt=T.source;e.bindTexture(ut,I.__webglTexture,i.TEXTURE0+V);const Ht=n.get(gt);if(gt.version!==Ht.__version||yt===!0){e.activeTexture(i.TEXTURE0+V);const Ot=Ye.getPrimaries(Ye.workingColorSpace),pt=T.colorSpace===go?null:Ye.getPrimaries(T.colorSpace),fe=T.colorSpace===go||Ot===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let It=y(T.image,!1,s.maxTextureSize);It=mt(T,It);const vt=o.convert(T.format,T.colorSpace),ft=o.convert(T.type);let Pt=M(T.internalFormat,vt,ft,T.colorSpace,T.isVideoTexture);rt(ut,T);let At;const Jt=T.mipmaps,Wt=T.isVideoTexture!==!0,pe=Ht.__version===void 0||yt===!0,$=gt.dataReady,Lt=S(T,It);if(T.isDepthTexture)Pt=v(T.format===Xr,T.type),pe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Pt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,vt,ft,null));else if(T.isDataTexture)if(Jt.length>0){Wt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Jt[0].width,Jt[0].height);for(let j=0,ht=Jt.length;j<ht;j++)At=Jt[j],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,vt,ft,At.data):e.texImage2D(i.TEXTURE_2D,j,Pt,At.width,At.height,0,vt,ft,At.data);T.generateMipmaps=!1}else Wt?(pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,vt,ft,It.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,vt,ft,It.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,Jt[0].width,Jt[0].height,It.depth);for(let j=0,ht=Jt.length;j<ht;j++)if(At=Jt[j],T.format!==es)if(vt!==null)if(Wt){if($)if(T.layerUpdates.size>0){const bt=Xm(At.width,At.height,T.format,T.type);for(const it of T.layerUpdates){const Rt=At.data.subarray(it*bt/At.data.BYTES_PER_ELEMENT,(it+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,it,At.width,At.height,1,vt,Rt,0,0)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,It.depth,vt,At.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Pt,At.width,At.height,It.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,It.depth,vt,ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Pt,At.width,At.height,It.depth,0,vt,ft,At.data)}else{Wt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Jt[0].width,Jt[0].height);for(let j=0,ht=Jt.length;j<ht;j++)At=Jt[j],T.format!==es?vt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,vt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?$&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,vt,ft,At.data):e.texImage2D(i.TEXTURE_2D,j,Pt,At.width,At.height,0,vt,ft,At.data)}else if(T.isDataArrayTexture)if(Wt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,It.width,It.height,It.depth),$)if(T.layerUpdates.size>0){const j=Xm(It.width,It.height,T.format,T.type);for(const ht of T.layerUpdates){const bt=It.data.subarray(ht*j/It.data.BYTES_PER_ELEMENT,(ht+1)*j/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,It.width,It.height,1,vt,ft,bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,vt,ft,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,It.width,It.height,It.depth,0,vt,ft,It.data);else if(T.isData3DTexture)Wt?(pe&&e.texStorage3D(i.TEXTURE_3D,Lt,Pt,It.width,It.height,It.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,vt,ft,It.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,It.width,It.height,It.depth,0,vt,ft,It.data);else if(T.isFramebufferTexture){if(pe)if(Wt)e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height);else{let j=It.width,ht=It.height;for(let bt=0;bt<Lt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Pt,j,ht,0,vt,ft,null),j>>=1,ht>>=1}}else if(Jt.length>0){if(Wt&&pe){const j=St(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,j.width,j.height)}for(let j=0,ht=Jt.length;j<ht;j++)At=Jt[j],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,vt,ft,At):e.texImage2D(i.TEXTURE_2D,j,Pt,vt,ft,At);T.generateMipmaps=!1}else if(Wt){if(pe){const j=St(It);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,j.width,j.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,ft,It)}else e.texImage2D(i.TEXTURE_2D,0,Pt,vt,ft,It);p(T)&&m(ut),Ht.__version=gt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ct(I,T,V){if(T.image.length!==6)return;const ut=Et(I,T),yt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);const gt=n.get(yt);if(yt.version!==gt.__version||ut===!0){e.activeTexture(i.TEXTURE0+V);const Ht=Ye.getPrimaries(Ye.workingColorSpace),Ot=T.colorSpace===go?null:Ye.getPrimaries(T.colorSpace),pt=T.colorSpace===go||Ht===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const fe=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let ht=0;ht<6;ht++)!fe&&!It?vt[ht]=y(T.image[ht],!0,s.maxCubemapSize):vt[ht]=It?T.image[ht].image:T.image[ht],vt[ht]=mt(T,vt[ht]);const ft=vt[0],Pt=o.convert(T.format,T.colorSpace),At=o.convert(T.type),Jt=M(T.internalFormat,Pt,At,T.colorSpace),Wt=T.isVideoTexture!==!0,pe=gt.__version===void 0||ut===!0,$=yt.dataReady;let Lt=S(T,ft);rt(i.TEXTURE_CUBE_MAP,T);let j;if(fe){Wt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ft.width,ft.height);for(let ht=0;ht<6;ht++){j=vt[ht].mipmaps;for(let bt=0;bt<j.length;bt++){const it=j[bt];T.format!==es?Pt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,0,0,it.width,it.height,Pt,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,Jt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,0,0,it.width,it.height,Pt,At,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt,Jt,it.width,it.height,0,Pt,At,it.data)}}}else{if(j=T.mipmaps,Wt&&pe){j.length>0&&Lt++;const ht=St(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(It){Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,vt[ht].width,vt[ht].height,Pt,At,vt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,vt[ht].width,vt[ht].height,0,Pt,At,vt[ht].data);for(let bt=0;bt<j.length;bt++){const Rt=j[bt].image[ht].image;Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,0,0,Rt.width,Rt.height,Pt,At,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,Jt,Rt.width,Rt.height,0,Pt,At,Rt.data)}}else{Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Pt,At,vt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,Pt,At,vt[ht]);for(let bt=0;bt<j.length;bt++){const it=j[bt];Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,0,0,Pt,At,it.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,bt+1,Jt,Pt,At,it.image[ht])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),gt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function xt(I,T,V,ut,yt,gt){const Ht=o.convert(V.format,V.colorSpace),Ot=o.convert(V.type),pt=M(V.internalFormat,Ht,Ot,V.colorSpace);if(!n.get(T).__hasExternalTextures){const It=Math.max(1,T.width>>gt),vt=Math.max(1,T.height>>gt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,gt,pt,It,vt,T.depth,0,Ht,Ot,null):e.texImage2D(yt,gt,pt,It,vt,0,Ht,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,yt,n.get(V).__webglTexture,0,J(T)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,yt,n.get(V).__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(I,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){const ut=T.depthTexture,yt=ut&&ut.isDepthTexture?ut.type:null,gt=v(T.stencilBuffer,yt),Ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=J(T);Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,gt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,I)}else{const ut=T.textures;for(let yt=0;yt<ut.length;yt++){const gt=ut[yt],Ht=o.convert(gt.format,gt.colorSpace),Ot=o.convert(gt.type),pt=M(gt.internalFormat,Ht,Ot,gt.colorSpace),fe=J(T);V&&Z(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,pt,T.width,T.height):Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const ut=n.get(T.depthTexture).__webglTexture,yt=J(T);if(T.depthTexture.format===Fr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(T.depthTexture.format===Xr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function te(I){const T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const ut=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",yt)};ut.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=ut}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Nt(T.__webglFramebuffer,I)}else if(V){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[ut],I,!1);else{const yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,gt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,I,!1);else{const ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,T,V){const ut=n.get(I);T!==void 0&&xt(ut.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&te(I)}function Ct(I){const T=I.texture,V=n.get(I),ut=n.get(T);I.addEventListener("dispose",U);const yt=I.textures,gt=I.isWebGLCubeRenderTarget===!0,Ht=yt.length>1;if(Ht||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,r.memory.textures++),gt){V.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Ot]=[];for(let pt=0;pt<T.mipmaps.length;pt++)V.__webglFramebuffer[Ot][pt]=i.createFramebuffer()}else V.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)V.__webglFramebuffer[Ot]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Ot=0,pt=yt.length;Ot<pt;Ot++){const fe=n.get(yt[Ot]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Z(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){const pt=yt[Ot];V.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Ot]);const fe=o.convert(pt.format,pt.colorSpace),It=o.convert(pt.type),vt=M(pt.internalFormat,fe,It,pt.colorSpace,I.isXRRenderTarget===!0),ft=J(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,vt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,V.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)xt(V.__webglFramebuffer[Ot][pt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pt);else xt(V.__webglFramebuffer[Ot],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);p(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Ot=0,pt=yt.length;Ot<pt;Ot++){const fe=yt[Ot],It=n.get(fe);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),rt(i.TEXTURE_2D,fe),xt(V.__webglFramebuffer,I,fe,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),p(fe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,ut.__webglTexture),rt(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)xt(V.__webglFramebuffer[pt],I,T,i.COLOR_ATTACHMENT0,Ot,pt);else xt(V.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Ot,0);p(T)&&m(Ot),e.unbindTexture()}I.depthBuffer&&te(I)}function Ut(I){const T=I.textures;for(let V=0,ut=T.length;V<ut;V++){const yt=T[V];if(p(yt)){const gt=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ht=n.get(yt).__webglTexture;e.bindTexture(gt,Ht),m(gt),e.unbindTexture()}}}const dt=[],E=[];function Q(I){if(I.samples>0){if(Z(I)===!1){const T=I.textures,V=I.width,ut=I.height;let yt=i.COLOR_BUFFER_BIT;const gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(I),Ot=T.length>1;if(Ot)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[pt]);const fe=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,V,ut,0,0,V,ut,yt,i.NEAREST),c===!0&&(dt.length=0,E.length=0,dt.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(dt.push(gt),E.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[pt]);const fe=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function J(I){return Math.min(s.maxSamples,I.samples)}function Z(I){const T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(I){const T=r.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function mt(I,T){const V=I.colorSpace,ut=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==bo&&V!==go&&(Ye.getTransfer(V)===cn?(ut!==es||yt!==Hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function St(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=w,this.setTexture2D=B,this.setTexture2DArray=W,this.setTexture3D=H,this.setTextureCube=st,this.rebindTextures=Qt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Z}function dM(i,t){function e(n,s=go){let o;const r=Ye.getTransfer(s);if(n===Hs)return i.UNSIGNED_BYTE;if(n===p0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===m0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===z1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===O1)return i.BYTE;if(n===B1)return i.SHORT;if(n===qa)return i.UNSIGNED_SHORT;if(n===f0)return i.INT;if(n===Zo)return i.UNSIGNED_INT;if(n===_s)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===k1)return i.ALPHA;if(n===H1)return i.RGB;if(n===es)return i.RGBA;if(n===V1)return i.LUMINANCE;if(n===G1)return i.LUMINANCE_ALPHA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===g0)return i.RED;if(n===_0)return i.RED_INTEGER;if(n===W1)return i.RG;if(n===x0)return i.RG_INTEGER;if(n===v0)return i.RGBA_INTEGER;if(n===jc||n===Qc||n===tl||n===el)if(r===cn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===jc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===jc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ah||n===Rh||n===Ch||n===Ph)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ah)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ch)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ph)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ih||n===Lh||n===Dh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ih||n===Lh)return r===cn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Dh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uh||n===Nh||n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Uh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===$h||n===Zh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===nl)return r===cn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$h)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===X1||n===Kh||n===Jh||n===jh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===nl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Kh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class hM extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uM={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const fM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pM=`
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

}`;class mM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Yn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vs({vertexShader:fM,fragmentShader:pM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gM extends jo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const y=new mM,p=e.getContextAttributes();let m=null,M=null;const v=[],S=[],L=new Ft;let U=null;const P=new ui;P.layers.enable(1),P.viewport=new Ze;const k=new ui;k.layers.enable(2),k.viewport=new Ze;const C=[P,k],_=new hM;_.layers.enable(1),_.layers.enable(2);let w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=v[ct];return xt===void 0&&(xt=new Qd,v[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=v[ct];return xt===void 0&&(xt=new Qd,v[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=v[ct];return xt===void 0&&(xt=new Qd,v[ct]=xt),xt.getHandSpace()};function D(ct){const xt=S.indexOf(ct.inputSource);if(xt===-1)return;const Dt=v[xt];Dt!==void 0&&(Dt.update(ct.inputSource,ct.frame,l||r),Dt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let ct=0;ct<v.length;ct++){const xt=S[ct];xt!==null&&(S[ct]=null,v[ct].disconnect(xt))}w=null,N=null,y.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){o=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mo(f.framebufferWidth,f.framebufferHeight,{format:es,type:Hs,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Dt=null,Nt=null;p.depth&&(Nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?Xr:Fr,Dt=p.stencil?Wr:Zo);const te={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(te),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mo(u.textureWidth,u.textureHeight,{format:es,type:Hs,depthTexture:new a2(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(ct){for(let xt=0;xt<ct.removed.length;xt++){const Dt=ct.removed[xt],Nt=S.indexOf(Dt);Nt>=0&&(S[Nt]=null,v[Nt].disconnect(Dt))}for(let xt=0;xt<ct.added.length;xt++){const Dt=ct.added[xt];let Nt=S.indexOf(Dt);if(Nt===-1){for(let Qt=0;Qt<v.length;Qt++)if(Qt>=S.length){S.push(Dt),Nt=Qt;break}else if(S[Qt]===null){S[Qt]=Dt,Nt=Qt;break}if(Nt===-1)break}const te=v[Nt];te&&te.connect(Dt)}}const H=new G,st=new G;function Y(ct,xt,Dt){H.setFromMatrixPosition(xt.matrixWorld),st.setFromMatrixPosition(Dt.matrixWorld);const Nt=H.distanceTo(st),te=xt.projectionMatrix.elements,Qt=Dt.projectionMatrix.elements,Ct=te[14]/(te[10]-1),Ut=te[14]/(te[10]+1),dt=(te[9]+1)/te[5],E=(te[9]-1)/te[5],Q=(te[8]-1)/te[0],J=(Qt[8]+1)/Qt[0],Z=Ct*Q,at=Ct*J,mt=Nt/(-Q+J),St=mt*-Q;if(xt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(St),ct.translateZ(mt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),te[10]===-1)ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const I=Ct+mt,T=Ut+mt,V=Z-St,ut=at+(Nt-St),yt=dt*Ut/T*I,gt=E*Ut/T*I;ct.projectionMatrix.makePerspective(V,ut,yt,gt,I,T),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function lt(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let xt=ct.near,Dt=ct.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(Dt=y.depthFar)),_.near=k.near=P.near=xt,_.far=k.far=P.far=Dt,(w!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,N=_.far);const Nt=ct.parent,te=_.cameras;lt(_,Nt);for(let Qt=0;Qt<te.length;Qt++)lt(te[Qt],Nt);te.length===2?Y(_,P,k):_.projectionMatrix.copy(P.projectionMatrix),_t(ct,_,Nt)};function _t(ct,xt,Dt){Dt===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(Dt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=qr*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(ct){c=ct,u!==null&&(u.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let rt=null;function Et(ct,xt){if(d=xt.getViewerPose(l||r),x=xt,d!==null){const Dt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;Dt.length!==_.cameras.length&&(_.cameras.length=0,Nt=!0);for(let Qt=0;Qt<Dt.length;Qt++){const Ct=Dt[Qt];let Ut=null;if(f!==null)Ut=f.getViewport(Ct);else{const E=h.getViewSubImage(u,Ct);Ut=E.viewport,Qt===0&&(t.setRenderTargetTextures(M,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(M))}let dt=C[Qt];dt===void 0&&(dt=new ui,dt.layers.enable(Qt),dt.viewport=new Ze,C[Qt]=dt),dt.matrix.fromArray(Ct.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ct.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Qt===0&&(_.matrix.copy(dt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Nt===!0&&_.cameras.push(dt)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const Qt=h.getDepthInformation(Dt[0]);Qt&&Qt.isValid&&Qt.texture&&y.init(t,Qt,s.renderState)}}for(let Dt=0;Dt<v.length;Dt++){const Nt=S[Dt],te=v[Dt];Nt!==null&&te!==void 0&&te.update(Nt,xt,l||r)}rt&&rt(ct,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}const Bt=new o2;Bt.setAnimationLoop(Et),this.setAnimationLoop=function(ct){rt=ct},this.dispose=function(){}}}const Bo=new xs,_M=new Fe;function xM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,e2(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),y(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,S=M.envMapRotation;v&&(p.envMap.value=v,Bo.copy(S),Bo.x*=-1,Bo.y*=-1,Bo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bo.y*=-1,Bo.z*=-1),p.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(Bo)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vM(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const S=v.program;n.uniformBlockBinding(M,S)}function l(M,v){let S=s[M.id];S===void 0&&(x(M),S=d(M),s[M.id]=S,M.addEventListener("dispose",p));const L=v.program;n.updateUBOMapping(M,L);const U=t.render.frame;o[M.id]!==U&&(u(M),o[M.id]=U)}function d(M){const v=h();M.__bindingPointIndex=v;const S=i.createBuffer(),L=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=s[M.id],S=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let U=0,P=S.length;U<P;U++){const k=Array.isArray(S[U])?S[U]:[S[U]];for(let C=0,_=k.length;C<_;C++){const w=k[C];if(f(w,U,C,L)===!0){const N=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let B=0;for(let W=0;W<D.length;W++){const H=D[W],st=y(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+B,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,B),B+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,S,L){const U=M.value,P=v+"_"+S;if(L[P]===void 0)return typeof U=="number"||typeof U=="boolean"?L[P]=U:L[P]=U.clone(),!0;{const k=L[P];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return L[P]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function x(M){const v=M.uniforms;let S=0;const L=16;for(let P=0,k=v.length;P<k;P++){const C=Array.isArray(v[P])?v[P]:[v[P]];for(let _=0,w=C.length;_<w;_++){const N=C[_],D=Array.isArray(N.value)?N.value:[N.value];for(let B=0,W=D.length;B<W;B++){const H=D[B],st=y(H),Y=S%L,lt=Y%st.boundary,_t=Y+lt;S+=lt,_t!==0&&L-_t<st.storage&&(S+=L-_t),N.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=st.storage}}}const U=S%L;return U>0&&(S+=L-U),M.__size=S,M.__cache={},this}function y(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const S=r.indexOf(v.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class wM{constructor(t={}){const{canvas:e=a_(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),x=new Int32Array(4);let y=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=xo,this.toneMappingExposure=1;const v=this;let S=!1,L=0,U=0,P=null,k=-1,C=null;const _=new Ze,w=new Ze;let N=null;const D=new se(0);let B=0,W=e.width,H=e.height,st=1,Y=null,lt=null;const _t=new Ze(0,0,W,H),rt=new Ze(0,0,W,H);let Et=!1;const Bt=new S0;let ct=!1,xt=!1;const Dt=new Fe,Nt=new Fe,te=new G,Qt=new Ze,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function dt(){return P===null?st:1}let E=n;function Q(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${u0}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",it,!1),E===null){const z="webgl2";if(E=Q(z,R),E===null)throw Q(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let J,Z,at,mt,St,I,T,V,ut,yt,gt,Ht,Ot,pt,fe,It,vt,ft,Pt,At,Jt,Wt,pe,$;function Lt(){J=new Ew(E),J.init(),Wt=new dM(E,J),Z=new vw(E,J,t,Wt),at=new aM(E),Z.reverseDepthBuffer&&at.buffers.depth.setReversed(!0),mt=new Rw(E),St=new qy,I=new lM(E,J,at,St,Z,Wt,mt),T=new yw(v),V=new bw(v),ut=new N_(E),pe=new _w(E,ut),yt=new Tw(E,ut,mt,pe),gt=new Pw(E,yt,ut,mt),Pt=new Cw(E,Z,I),It=new ww(St),Ht=new Xy(v,T,V,J,Z,pe,It),Ot=new xM(v,St),pt=new $y,fe=new tM(J),ft=new gw(v,T,V,at,gt,u,c),vt=new oM(v,gt,Z),$=new vM(E,mt,Z,at),At=new xw(E,J,mt),Jt=new Aw(E,J,mt),mt.programs=Ht.programs,v.capabilities=Z,v.extensions=J,v.properties=St,v.renderLists=pt,v.shadowMap=vt,v.state=at,v.info=mt}Lt();const j=new gM(v,E);this.xr=j,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R!==void 0&&(st=R,this.setSize(W,H,!1))},this.getSize=function(R){return R.set(W,H)},this.setSize=function(R,z,K=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,H=z,e.width=Math.floor(R*st),e.height=Math.floor(z*st),K===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(W*st,H*st).floor()},this.setDrawingBufferSize=function(R,z,K){W=R,H=z,st=K,e.width=Math.floor(R*K),e.height=Math.floor(z*K),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,z,K,et){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,z,K,et),at.viewport(_.copy(_t).multiplyScalar(st).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,z,K,et){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,z,K,et),at.scissor(w.copy(rt).multiplyScalar(st).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){at.setScissorTest(Et=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,z=!0,K=!0){let et=0;if(R){let q=!1;if(P!==null){const Mt=P.texture.format;q=Mt===v0||Mt===x0||Mt===_0}if(q){const Mt=P.texture.type,Vt=Mt===Hs||Mt===Zo||Mt===qa||Mt===Wr||Mt===p0||Mt===m0,Kt=ft.getClearColor(),jt=ft.getClearAlpha(),ae=Kt.r,ue=Kt.g,re=Kt.b;Vt?(f[0]=ae,f[1]=ue,f[2]=re,f[3]=jt,E.clearBufferuiv(E.COLOR,0,f)):(x[0]=ae,x[1]=ue,x[2]=re,x[3]=jt,E.clearBufferiv(E.COLOR,0,x))}else et|=E.COLOR_BUFFER_BIT}z&&(et|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),K&&(et|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),pt.dispose(),fe.dispose(),St.dispose(),T.dispose(),V.dispose(),gt.dispose(),pe.dispose(),$.dispose(),Ht.dispose(),j.dispose(),j.removeEventListener("sessionstart",Qe),j.removeEventListener("sessionend",Vn),qe.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=mt.autoReset,z=vt.enabled,K=vt.autoUpdate,et=vt.needsUpdate,q=vt.type;Lt(),mt.autoReset=R,vt.enabled=z,vt.autoUpdate=K,vt.needsUpdate=et,vt.type=q}function it(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Rt(R){const z=R.target;z.removeEventListener("dispose",Rt),$t(z)}function $t(R){le(R),St.remove(R)}function le(R){const z=St.get(R).programs;z!==void 0&&(z.forEach(function(K){Ht.releaseProgram(K)}),R.isShaderMaterial&&Ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,K,et,q,Mt){z===null&&(z=Ct);const Vt=q.isMesh&&q.matrixWorld.determinant()<0,Kt=Ie(R,z,K,et,q);at.setMaterial(et,Vt);let jt=K.index,ae=1;if(et.wireframe===!0){if(jt=yt.getWireframeAttribute(K),jt===void 0)return;ae=2}const ue=K.drawRange,re=K.attributes.position;let be=ue.start*ae,Re=(ue.start+ue.count)*ae;Mt!==null&&(be=Math.max(be,Mt.start*ae),Re=Math.min(Re,(Mt.start+Mt.count)*ae)),jt!==null?(be=Math.max(be,0),Re=Math.min(Re,jt.count)):re!=null&&(be=Math.max(be,0),Re=Math.min(Re,re.count));const Ge=Re-be;if(Ge<0||Ge===1/0)return;pe.setup(q,et,Kt,K,jt);let Gn,De=At;if(jt!==null&&(Gn=ut.get(jt),De=Jt,De.setIndex(Gn)),q.isMesh)et.wireframe===!0?(at.setLineWidth(et.wireframeLinewidth*dt()),De.setMode(E.LINES)):De.setMode(E.TRIANGLES);else if(q.isLine){let oe=et.linewidth;oe===void 0&&(oe=1),at.setLineWidth(oe*dt()),q.isLineSegments?De.setMode(E.LINES):q.isLineLoop?De.setMode(E.LINE_LOOP):De.setMode(E.LINE_STRIP)}else q.isPoints?De.setMode(E.POINTS):q.isSprite&&De.setMode(E.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)De.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))De.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const oe=q._multiDrawStarts,ln=q._multiDrawCounts,xe=q._multiDrawCount,xn=jt?ut.get(jt).bytesPerElement:1,oi=St.get(et).currentProgram.getUniforms();for(let pn=0;pn<xe;pn++)oi.setValue(E,"_gl_DrawID",pn),De.render(oe[pn]/xn,ln[pn])}else if(q.isInstancedMesh)De.renderInstances(be,Ge,q.count);else if(K.isInstancedBufferGeometry){const oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ln=Math.min(K.instanceCount,oe);De.renderInstances(be,Ge,ln)}else De.render(be,Ge)};function ee(R,z,K){R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=pi,R.needsUpdate=!0,Oe(R,z,K),R.side=yo,R.needsUpdate=!0,Oe(R,z,K),R.side=Ce):Oe(R,z,K)}this.compile=function(R,z,K=null){K===null&&(K=R),p=fe.get(K),p.init(z),M.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==K&&R.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const et=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Vt=0;Vt<Mt.length;Vt++){const Kt=Mt[Vt];ee(Kt,K,q),et.add(Kt)}else ee(Mt,K,q),et.add(Mt)}),M.pop(),p=null,et},this.compileAsync=function(R,z,K=null){const et=this.compile(R,z,K);return new Promise(q=>{function Mt(){if(et.forEach(function(Vt){St.get(Vt).currentProgram.isReady()&&et.delete(Vt)}),et.size===0){q(R);return}setTimeout(Mt,10)}J.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let de=null;function rn(R){de&&de(R)}function Qe(){qe.stop()}function Vn(){qe.start()}const qe=new o2;qe.setAnimationLoop(rn),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(R){de=R,j.setAnimationLoop(R),R===null?qe.stop():qe.start()},j.addEventListener("sessionstart",Qe),j.addEventListener("sessionend",Vn),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,P),p=fe.get(R,M.length),p.init(z),M.push(p),Nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Bt.setFromProjectionMatrix(Nt),xt=this.localClippingEnabled,ct=It.init(this.clippingPlanes,xt),y=pt.get(R,m.length),y.init(),m.push(y),j.enabled===!0&&j.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&an(Mt,z,-1/0,v.sortObjects)}an(R,z,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(Y,lt),Ut=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ut&&ft.addToRenderList(y,R),this.info.render.frame++,ct===!0&&It.beginShadows();const K=p.state.shadowsArray;vt.render(K,R,z),ct===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=y.opaque,q=y.transmissive;if(p.setupLights(),z.isArrayCamera){const Mt=z.cameras;if(q.length>0)for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++){const jt=Mt[Vt];Di(et,q,R,jt)}Ut&&ft.render(R);for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++){const jt=Mt[Vt];Nn(y,R,jt,jt.viewport)}}else q.length>0&&Di(et,q,R,z),Ut&&ft.render(R),Nn(y,R,z);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,z),pe.resetDefaultState(),k=-1,C=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&It.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function an(R,z,K,et){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Bt.intersectsSprite(R)){et&&Qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);const Vt=gt.update(R),Kt=R.material;Kt.visible&&y.push(R,Vt,Kt,K,Qt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Bt.intersectsObject(R))){const Vt=gt.update(R),Kt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qt.copy(R.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Qt.copy(Vt.boundingSphere.center)),Qt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(Kt)){const jt=Vt.groups;for(let ae=0,ue=jt.length;ae<ue;ae++){const re=jt[ae],be=Kt[re.materialIndex];be&&be.visible&&y.push(R,Vt,be,K,Qt.z,re)}}else Kt.visible&&y.push(R,Vt,Kt,K,Qt.z,null)}}const Mt=R.children;for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++)an(Mt[Vt],z,K,et)}function Nn(R,z,K,et){const q=R.opaque,Mt=R.transmissive,Vt=R.transparent;p.setupLightsView(K),ct===!0&&It.setGlobalState(v.clippingPlanes,K),et&&at.viewport(_.copy(et)),q.length>0&&Ve(q,z,K),Mt.length>0&&Ve(Mt,z,K),Vt.length>0&&Ve(Vt,z,K),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Di(R,z,K,et){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Mo(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Zr:Hs,minFilter:Yo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[et.id],Vt=et.viewport||_;Mt.setSize(Vt.z,Vt.w);const Kt=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(D),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Ut&&ft.render(K);const jt=v.toneMapping;v.toneMapping=xo;const ae=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),ct===!0&&It.setGlobalState(v.clippingPlanes,et),Ve(R,K,et),I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt),J.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let re=0,be=z.length;re<be;re++){const Re=z[re],Ge=Re.object,Gn=Re.geometry,De=Re.material,oe=Re.group;if(De.side===Ce&&Ge.layers.test(et.layers)){const ln=De.side;De.side=pi,De.needsUpdate=!0,Rn(Ge,K,et,Gn,De,oe),De.side=ln,De.needsUpdate=!0,ue=!0}}ue===!0&&(I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Kt),v.setClearColor(D,B),ae!==void 0&&(et.viewport=ae),v.toneMapping=jt}function Ve(R,z,K){const et=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Mt=R.length;q<Mt;q++){const Vt=R[q],Kt=Vt.object,jt=Vt.geometry,ae=et===null?Vt.material:et,ue=Vt.group;Kt.layers.test(K.layers)&&Rn(Kt,z,K,jt,ae,ue)}}function Rn(R,z,K,et,q,Mt){R.onBeforeRender(v,z,K,et,q,Mt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(v,z,K,et,R,Mt),q.transparent===!0&&q.side===Ce&&q.forceSinglePass===!1?(q.side=pi,q.needsUpdate=!0,v.renderBufferDirect(K,z,et,q,R,Mt),q.side=yo,q.needsUpdate=!0,v.renderBufferDirect(K,z,et,q,R,Mt),q.side=Ce):v.renderBufferDirect(K,z,et,q,R,Mt),R.onAfterRender(v,z,K,et,q,Mt)}function Oe(R,z,K){z.isScene!==!0&&(z=Ct);const et=St.get(R),q=p.state.lights,Mt=p.state.shadowsArray,Vt=q.state.version,Kt=Ht.getParameters(R,q.state,Mt,z,K),jt=Ht.getProgramCacheKey(Kt);let ae=et.programs;et.environment=R.isMeshStandardMaterial?z.environment:null,et.fog=z.fog,et.envMap=(R.isMeshStandardMaterial?V:T).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,ae===void 0&&(R.addEventListener("dispose",Rt),ae=new Map,et.programs=ae);let ue=ae.get(jt);if(ue!==void 0){if(et.currentProgram===ue&&et.lightsStateVersion===Vt)return Pe(R,Kt),ue}else Kt.uniforms=Ht.getUniforms(R),R.onBeforeCompile(Kt,v),ue=Ht.acquireProgram(Kt,jt),ae.set(jt,ue),et.uniforms=Kt.uniforms;const re=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(re.clippingPlanes=It.uniform),Pe(R,Kt),et.needsLights=Le(R),et.lightsStateVersion=Vt,et.needsLights&&(re.ambientLightColor.value=q.state.ambient,re.lightProbe.value=q.state.probe,re.directionalLights.value=q.state.directional,re.directionalLightShadows.value=q.state.directionalShadow,re.spotLights.value=q.state.spot,re.spotLightShadows.value=q.state.spotShadow,re.rectAreaLights.value=q.state.rectArea,re.ltc_1.value=q.state.rectAreaLTC1,re.ltc_2.value=q.state.rectAreaLTC2,re.pointLights.value=q.state.point,re.pointLightShadows.value=q.state.pointShadow,re.hemisphereLights.value=q.state.hemi,re.directionalShadowMap.value=q.state.directionalShadowMap,re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,re.spotShadowMap.value=q.state.spotShadowMap,re.spotLightMatrix.value=q.state.spotLightMatrix,re.spotLightMap.value=q.state.spotLightMap,re.pointShadowMap.value=q.state.pointShadowMap,re.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=ue,et.uniformsList=null,ue}function $n(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=sl.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Pe(R,z){const K=St.get(R);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Ie(R,z,K,et,q){z.isScene!==!0&&(z=Ct),I.resetTextureUnits();const Mt=z.fog,Vt=et.isMeshStandardMaterial?z.environment:null,Kt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bo,jt=(et.isMeshStandardMaterial?V:T).get(et.envMap||Vt),ae=et.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),re=!!K.morphAttributes.position,be=!!K.morphAttributes.normal,Re=!!K.morphAttributes.color;let Ge=xo;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ge=v.toneMapping);const Gn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,De=Gn!==void 0?Gn.length:0,oe=St.get(et),ln=p.state.lights;if(ct===!0&&(xt===!0||R!==C)){const ri=R===C&&et.id===k;It.setState(et,R,ri)}let xe=!1;et.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==ln.state.version||oe.outputColorSpace!==Kt||q.isBatchedMesh&&oe.batching===!1||!q.isBatchedMesh&&oe.batching===!0||q.isBatchedMesh&&oe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&oe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&oe.instancing===!1||!q.isInstancedMesh&&oe.instancing===!0||q.isSkinnedMesh&&oe.skinning===!1||!q.isSkinnedMesh&&oe.skinning===!0||q.isInstancedMesh&&oe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&oe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&oe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&oe.instancingMorph===!1&&q.morphTexture!==null||oe.envMap!==jt||et.fog===!0&&oe.fog!==Mt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==It.numPlanes||oe.numIntersection!==It.numIntersection)||oe.vertexAlphas!==ae||oe.vertexTangents!==ue||oe.morphTargets!==re||oe.morphNormals!==be||oe.morphColors!==Re||oe.toneMapping!==Ge||oe.morphTargetsCount!==De)&&(xe=!0):(xe=!0,oe.__version=et.version);let xn=oe.currentProgram;xe===!0&&(xn=Oe(et,z,q));let oi=!1,pn=!1,ta=!1;const hn=xn.getUniforms(),Ui=oe.uniforms;if(at.useProgram(xn.program)&&(oi=!0,pn=!0,ta=!0),et.id!==k&&(k=et.id,pn=!0),oi||C!==R){Z.reverseDepthBuffer?(Dt.copy(R.projectionMatrix),l_(Dt),d_(Dt),hn.setValue(E,"projectionMatrix",Dt)):hn.setValue(E,"projectionMatrix",R.projectionMatrix),hn.setValue(E,"viewMatrix",R.matrixWorldInverse);const ri=hn.map.cameraPosition;ri!==void 0&&ri.setValue(E,te.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&hn.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&hn.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,pn=!0,ta=!0)}if(q.isSkinnedMesh){hn.setOptional(E,q,"bindMatrix"),hn.setOptional(E,q,"bindMatrixInverse");const ri=q.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),hn.setValue(E,"boneTexture",ri.boneTexture,I))}q.isBatchedMesh&&(hn.setOptional(E,q,"batchingTexture"),hn.setValue(E,"batchingTexture",q._matricesTexture,I),hn.setOptional(E,q,"batchingIdTexture"),hn.setValue(E,"batchingIdTexture",q._indirectTexture,I),hn.setOptional(E,q,"batchingColorTexture"),q._colorsTexture!==null&&hn.setValue(E,"batchingColorTexture",q._colorsTexture,I));const er=K.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&Pt.update(q,K,xn),(pn||oe.receiveShadow!==q.receiveShadow)&&(oe.receiveShadow=q.receiveShadow,hn.setValue(E,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ui.envMap.value=jt,Ui.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&z.environment!==null&&(Ui.envMapIntensity.value=z.environmentIntensity),pn&&(hn.setValue(E,"toneMappingExposure",v.toneMappingExposure),oe.needsLights&&Be(Ui,ta),Mt&&et.fog===!0&&Ot.refreshFogUniforms(Ui,Mt),Ot.refreshMaterialUniforms(Ui,et,st,H,p.state.transmissionRenderTarget[R.id]),sl.upload(E,$n(oe),Ui,I)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(sl.upload(E,$n(oe),Ui,I),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&hn.setValue(E,"center",q.center),hn.setValue(E,"modelViewMatrix",q.modelViewMatrix),hn.setValue(E,"normalMatrix",q.normalMatrix),hn.setValue(E,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const ri=et.uniformsGroups;for(let nr=0,oc=ri.length;nr<oc;nr++){const ea=ri[nr];$.update(ea,xn),$.bind(ea,xn)}}return xn}function Be(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Le(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,z,K){St.get(R.texture).__webglTexture=z,St.get(R.depthTexture).__webglTexture=K;const et=St.get(R);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=K===void 0,et.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){const K=St.get(R);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,K=0){P=R,L=z,U=K;let et=!0,q=null,Mt=!1,Vt=!1;if(R){const jt=St.get(R);if(jt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(E.FRAMEBUFFER,null),et=!1;else if(jt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(jt.__hasExternalTextures)I.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const re=R.depthTexture;if(jt.__boundDepthTexture!==re){if(re!==null&&St.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const ae=R.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Vt=!0);const ue=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[z])?q=ue[z][K]:q=ue[z],Mt=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?q=St.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?q=ue[K]:q=ue,_.copy(R.viewport),w.copy(R.scissor),N=R.scissorTest}else _.copy(_t).multiplyScalar(st).floor(),w.copy(rt).multiplyScalar(st).floor(),N=Et;if(at.bindFramebuffer(E.FRAMEBUFFER,q)&&et&&at.drawBuffers(R,q),at.viewport(_),at.scissor(w),at.setScissorTest(N),Mt){const jt=St.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+z,jt.__webglTexture,K)}else if(Vt){const jt=St.get(R.texture),ae=z||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,jt.__webglTexture,K||0,ae)}k=-1},this.readRenderTargetPixels=function(R,z,K,et,q,Mt,Vt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){at.bindFramebuffer(E.FRAMEBUFFER,Kt);try{const jt=R.texture,ae=jt.format,ue=jt.type;if(!Z.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-et&&K>=0&&K<=R.height-q&&E.readPixels(z,K,et,q,Wt.convert(ae),Wt.convert(ue),Mt)}finally{const jt=P!==null?St.get(P).__webglFramebuffer:null;at.bindFramebuffer(E.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(R,z,K,et,q,Mt,Vt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){const jt=R.texture,ae=jt.format,ue=jt.type;if(!Z.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-et&&K>=0&&K<=R.height-q){at.bindFramebuffer(E.FRAMEBUFFER,Kt);const re=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.bufferData(E.PIXEL_PACK_BUFFER,Mt.byteLength,E.STREAM_READ),E.readPixels(z,K,et,q,Wt.convert(ae),Wt.convert(ue),0);const be=P!==null?St.get(P).__webglFramebuffer:null;at.bindFramebuffer(E.FRAMEBUFFER,be);const Re=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await c_(E,Re,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Mt),E.deleteBuffer(re),E.deleteSync(Re),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,K=0){R.isTexture!==!0&&(il("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);const et=Math.pow(2,-K),q=Math.floor(R.image.width*et),Mt=Math.floor(R.image.height*et),Vt=z!==null?z.x:0,Kt=z!==null?z.y:0;I.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,K,0,0,Vt,Kt,q,Mt),at.unbindTexture()},this.copyTextureToTexture=function(R,z,K=null,et=null,q=0){R.isTexture!==!0&&(il("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,R=arguments[1],z=arguments[2],q=arguments[3]||0,K=null);let Mt,Vt,Kt,jt,ae,ue;K!==null?(Mt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Kt=K.min.x,jt=K.min.y):(Mt=R.image.width,Vt=R.image.height,Kt=0,jt=0),et!==null?(ae=et.x,ue=et.y):(ae=0,ue=0);const re=Wt.convert(z.format),be=Wt.convert(z.type);I.setTexture2D(z,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);const Re=E.getParameter(E.UNPACK_ROW_LENGTH),Ge=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Gn=E.getParameter(E.UNPACK_SKIP_PIXELS),De=E.getParameter(E.UNPACK_SKIP_ROWS),oe=E.getParameter(E.UNPACK_SKIP_IMAGES),ln=R.isCompressedTexture?R.mipmaps[q]:R.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,ln.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ln.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Kt),E.pixelStorei(E.UNPACK_SKIP_ROWS,jt),R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,q,ae,ue,Mt,Vt,re,be,ln.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,q,ae,ue,ln.width,ln.height,re,ln.data):E.texSubImage2D(E.TEXTURE_2D,q,ae,ue,Mt,Vt,re,be,ln),E.pixelStorei(E.UNPACK_ROW_LENGTH,Re),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Gn),E.pixelStorei(E.UNPACK_SKIP_ROWS,De),E.pixelStorei(E.UNPACK_SKIP_IMAGES,oe),q===0&&z.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),at.unbindTexture()},this.copyTextureToTexture3D=function(R,z,K=null,et=null,q=0){R.isTexture!==!0&&(il("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,et=arguments[1]||null,R=arguments[2],z=arguments[3],q=arguments[4]||0);let Mt,Vt,Kt,jt,ae,ue,re,be,Re;const Ge=R.isCompressedTexture?R.mipmaps[q]:R.image;K!==null?(Mt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Kt=K.max.z-K.min.z,jt=K.min.x,ae=K.min.y,ue=K.min.z):(Mt=Ge.width,Vt=Ge.height,Kt=Ge.depth,jt=0,ae=0,ue=0),et!==null?(re=et.x,be=et.y,Re=et.z):(re=0,be=0,Re=0);const Gn=Wt.convert(z.format),De=Wt.convert(z.type);let oe;if(z.isData3DTexture)I.setTexture3D(z,0),oe=E.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)I.setTexture2DArray(z,0),oe=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);const ln=E.getParameter(E.UNPACK_ROW_LENGTH),xe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),xn=E.getParameter(E.UNPACK_SKIP_PIXELS),oi=E.getParameter(E.UNPACK_SKIP_ROWS),pn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ge.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,jt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ae),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ue),R.isDataTexture||R.isData3DTexture?E.texSubImage3D(oe,q,re,be,Re,Mt,Vt,Kt,Gn,De,Ge.data):z.isCompressedArrayTexture?E.compressedTexSubImage3D(oe,q,re,be,Re,Mt,Vt,Kt,Gn,Ge.data):E.texSubImage3D(oe,q,re,be,Re,Mt,Vt,Kt,Gn,De,Ge),E.pixelStorei(E.UNPACK_ROW_LENGTH,ln),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,xn),E.pixelStorei(E.UNPACK_SKIP_ROWS,oi),E.pixelStorei(E.UNPACK_SKIP_IMAGES,pn),q===0&&z.generateMipmaps&&E.generateMipmap(oe),at.unbindTexture()},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),at.unbindTexture()},this.resetState=function(){L=0,U=0,P=null,at.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===y0?"display-p3":"srgb",e.unpackColorSpace=Ye.workingColorSpace===El?"display-p3":"srgb"}}class Mi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new Mi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hi extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class yM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=t0,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const li=new G;class gl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ts(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ts(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ts(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ts(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),o=Ke(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ii(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new gl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class n0 extends Kr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Er;const Aa=new G,Tr=new G,Ar=new G,Rr=new Ft,Ra=new Ft,u2=new Fe,Oc=new G,Ca=new G,Bc=new G,qm=new Ft,th=new Ft,Ym=new Ft;class $m extends An{constructor(t=new n0){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Ln;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yM(e,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new gl(n,3,0,!1)),Er.setAttribute("uv",new gl(n,2,3,!1))}this.geometry=Er,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),u2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;zc(Oc.set(-.5,-.5,0),Ar,r,Tr,s,o),zc(Ca.set(.5,-.5,0),Ar,r,Tr,s,o),zc(Bc.set(.5,.5,0),Ar,r,Tr,s,o),qm.set(0,0),th.set(1,0),Ym.set(1,1);let a=t.ray.intersectTriangle(Oc,Ca,Bc,!1,Aa);if(a===null&&(zc(Ca.set(-.5,.5,0),Ar,r,Tr,s,o),th.set(0,1),a=t.ray.intersectTriangle(Oc,Bc,Ca,!1,Aa),a===null))return;const c=t.ray.origin.distanceTo(Aa);c<t.near||c>t.far||e.push({distance:c,point:Aa.clone(),uv:ki.getInterpolation(Aa,Oc,Ca,Bc,qm,th,Ym,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zc(i,t,e,n,s,o){Rr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ra.x=o*Rr.x-s*Rr.y,Ra.y=s*Rr.x+o*Rr.y):Ra.copy(Rr),i.copy(t),i.x+=Ra.x,i.y+=Ra.y,i.applyMatrix4(u2)}class MM extends Yn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=yi,d=yi,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zm extends Ii{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cr=new Fe,Km=new Fe,kc=[],Jm=new Qo,SM=new Fe,Pa=new g,Ia=new nc;class eh extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,SM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Jm.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Jm)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nc),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Ia.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Cr),Km.multiplyMatrices(n,Cr),Pa.matrixWorld=Km,Pa.raycast(t,kc);for(let r=0,a=kc.length;r<a;r++){const c=kc[r];c.instanceId=o,c.object=this,e.push(c)}kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new MM(new Float32Array(s*this.count),s,this.count,g0,_s));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class en extends Yn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ws{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ft:new G);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new G,s=[],o=[],r=[],a=new G,c=new Fe;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new G)}o[0]=new G,r[0]=new G;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Hn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Hn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class E0 extends ws{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bM extends E0{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function T0(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Hc=new G,nh=new T0,ih=new T0,sh=new T0;class f2 extends ws{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Hc.subVectors(s[0],s[1]).add(s[0]),l=Hc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Hc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),nh.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,y,p),ih.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,y,p),sh.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,y,p)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),ih.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),sh.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(nh.calc(c),ih.calc(c),sh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jm(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function EM(i,t){const e=1-i;return e*e*t}function TM(i,t){return 2*(1-i)*i*t}function AM(i,t){return i*i*t}function ka(i,t,e,n){return EM(i,t)+TM(i,e)+AM(i,n)}function RM(i,t){const e=1-i;return e*e*e*t}function CM(i,t){const e=1-i;return 3*e*e*i*t}function PM(i,t){return 3*(1-i)*i*i*t}function IM(i,t){return i*i*i*t}function Ha(i,t,e,n,s){return RM(i,t)+CM(i,e)+PM(i,n)+IM(i,s)}class p2 extends ws{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ha(t,s.x,o.x,r.x,a.x),Ha(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class LM extends ws{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ha(t,s.x,o.x,r.x,a.x),Ha(t,s.y,o.y,r.y,a.y),Ha(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m2 extends ws{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class DM extends ws{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g2 extends ws{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ka(t,s.x,o.x,r.x),ka(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class UM extends ws{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ka(t,s.x,o.x,r.x),ka(t,s.y,o.y,r.y),ka(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _2 extends ws{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(jm(a,c.x,l.x,d.x,h.x),jm(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var i0=Object.freeze({__proto__:null,ArcCurve:bM,CatmullRomCurve3:f2,CubicBezierCurve:p2,CubicBezierCurve3:LM,EllipseCurve:E0,LineCurve:m2,LineCurve3:DM,QuadraticBezierCurve:g2,QuadraticBezierCurve3:UM,SplineCurve:_2});class NM extends ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new i0[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new i0[s.type]().fromJSON(s))}return this}}class s0 extends NM{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new m2(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new g2(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new p2(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _2(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new E0(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class A0 extends Ln{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Hn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new G,u=new Ft,f=new G,x=new G,y=new G;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let M=0;M<=e;M++){const v=n+M*d*s,S=Math.sin(v),L=Math.cos(v);for(let U=0;U<=t.length-1;U++){h.x=t[U].x*S,h.y=t[U].y,h.z=t[U].x*L,r.push(h.x,h.y,h.z),u.x=M/e,u.y=U/(t.length-1),a.push(u.x,u.y);const P=c[3*U+0]*S,k=c[3*U+1],C=c[3*U+0]*L;l.push(P,k,C)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const S=v+M*t.length,L=S,U=S+t.length,P=S+t.length+1,k=S+1;o.push(L,U,k),o.push(P,k,U)}this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A0(t.points,t.segments,t.phiStart,t.phiLength)}}class Pi extends A0{constructor(t=1,e=1,n=4,s=8){const o=new s0;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Pi(t.radius,t.length,t.capSegments,t.radialSegments)}}class si extends Ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new G,d=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ot extends Ln{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const y=[],p=n/2;let m=0;M(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function M(){const S=new G,L=new G;let U=0;const P=(e-t)/n;for(let k=0;k<=o;k++){const C=[],_=k/o,w=_*(e-t)+t;for(let N=0;N<=s;N++){const D=N/s,B=D*c+a,W=Math.sin(B),H=Math.cos(B);L.x=w*W,L.y=-_*n+p,L.z=w*H,h.push(L.x,L.y,L.z),S.set(W,P,H).normalize(),u.push(S.x,S.y,S.z),f.push(D,1-_),C.push(x++)}y.push(C)}for(let k=0;k<s;k++)for(let C=0;C<o;C++){const _=y[C][k],w=y[C+1][k],N=y[C+1][k+1],D=y[C][k+1];t>0&&(d.push(_,w,D),U+=3),e>0&&(d.push(w,N,D),U+=3)}l.addGroup(m,U,0),m+=U}function v(S){const L=x,U=new Ft,P=new G;let k=0;const C=S===!0?t:e,_=S===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),x++;const w=x;for(let N=0;N<=s;N++){const B=N/s*c+a,W=Math.cos(B),H=Math.sin(B);P.x=C*H,P.y=p*_,P.z=C*W,h.push(P.x,P.y,P.z),u.push(0,_,0),U.x=W*.5+.5,U.y=H*.5*_+.5,f.push(U.x,U.y),x++}for(let N=0;N<s;N++){const D=L+N,B=w+N;S===!0?d.push(B,B+1,D):d.push(B+1,B,D),k+=3}l.addGroup(m,k,S===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tn extends ot{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class R0 extends Ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(o.slice(),3)),this.setAttribute("uv",new Xe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new G,S=new G,L=new G;for(let U=0;U<e.length;U+=3)f(e[U+0],v),f(e[U+1],S),f(e[U+2],L),c(v,S,L,M)}function c(M,v,S,L){const U=L+1,P=[];for(let k=0;k<=U;k++){P[k]=[];const C=M.clone().lerp(S,k/U),_=v.clone().lerp(S,k/U),w=U-k;for(let N=0;N<=w;N++)N===0&&k===U?P[k][N]=C:P[k][N]=C.clone().lerp(_,N/w)}for(let k=0;k<U;k++)for(let C=0;C<2*(U-k)-1;C++){const _=Math.floor(C/2);C%2===0?(u(P[k][_+1]),u(P[k+1][_]),u(P[k][_])):(u(P[k][_+1]),u(P[k+1][_+1]),u(P[k+1][_]))}}function l(M){const v=new G;for(let S=0;S<o.length;S+=3)v.x=o[S+0],v.y=o[S+1],v.z=o[S+2],v.normalize().multiplyScalar(M),o[S+0]=v.x,o[S+1]=v.y,o[S+2]=v.z}function d(){const M=new G;for(let v=0;v<o.length;v+=3){M.x=o[v+0],M.y=o[v+1],M.z=o[v+2];const S=p(M)/2/Math.PI+.5,L=m(M)/Math.PI+.5;r.push(S,1-L)}x(),h()}function h(){for(let M=0;M<r.length;M+=6){const v=r[M+0],S=r[M+2],L=r[M+4],U=Math.max(v,S,L),P=Math.min(v,S,L);U>.9&&P<.1&&(v<.2&&(r[M+0]+=1),S<.2&&(r[M+2]+=1),L<.2&&(r[M+4]+=1))}}function u(M){o.push(M.x,M.y,M.z)}function f(M,v){const S=M*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function x(){const M=new G,v=new G,S=new G,L=new G,U=new Ft,P=new Ft,k=new Ft;for(let C=0,_=0;C<o.length;C+=9,_+=6){M.set(o[C+0],o[C+1],o[C+2]),v.set(o[C+3],o[C+4],o[C+5]),S.set(o[C+6],o[C+7],o[C+8]),U.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),k.set(r[_+4],r[_+5]),L.copy(M).add(v).add(S).divideScalar(3);const w=p(L);y(U,_+0,M,w),y(P,_+2,v,w),y(k,_+4,S,w)}}function y(M,v,S,L){L<0&&M.x===1&&(r[v]=M.x-1),S.x===0&&S.z===0&&(r[v]=L/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new R0(t.vertices,t.indices,t.radius,t.details)}}class o0 extends s0{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new s0().fromJSON(s))}return this}}const FM={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=x2(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,h,u,f;if(n&&(o=HM(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let x=e;x<s;x+=e)h=i[x],u=i[x+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>d&&(d=u);f=Math.max(l-a,d-c),f=f!==0?32767/f:0}return $a(o,r,e,a,c,f,0),r}};function x2(i,t,e,n,s){let o,r;if(s===jM(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Qm(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Qm(o,i[o],i[o+1],r);return r&&Al(r,r.next)&&(Ka(r),r=r.next),r}function Ko(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Al(e,e.next)||fn(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(i,t,e,n,s,o,r){if(!i)return;!r&&o&&qM(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?BM(i,n,s,o):OM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ka(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=zM(Ko(i),t,e),$a(i,t,e,n,s,o,2)):r===2&&kM(i,t,e,n,s,o):$a(Ko(i),t,e,n,s,o,1);break}}}function OM(i){const t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=h&&x.y<=f&&Ur(s,a,o,c,r,l,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function BM(i,t,e,n){const s=i.prev,o=i,r=i.next;if(fn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,h=o.y,u=r.y,f=a<c?a<l?a:l:c<l?c:l,x=d<h?d<u?d:u:h<u?h:u,y=a>c?a>l?a:l:c>l?c:l,p=d>h?d>u?d:u:h>u?h:u,m=r0(f,x,t,e,n),M=r0(y,p,t,e,n);let v=i.prevZ,S=i.nextZ;for(;v&&v.z>=m&&S&&S.z<=M;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=p&&v!==s&&v!==r&&Ur(a,d,c,h,l,u,v.x,v.y)&&fn(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==r&&Ur(a,d,c,h,l,u,S.x,S.y)&&fn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=p&&v!==s&&v!==r&&Ur(a,d,c,h,l,u,v.x,v.y)&&fn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==r&&Ur(a,d,c,h,l,u,S.x,S.y)&&fn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zM(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Al(s,o)&&v2(s,n,n.next,o)&&Za(s,o)&&Za(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ka(n),Ka(n.next),n=i=o),n=n.next}while(n!==i);return Ko(n)}function kM(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ZM(r,a)){let c=w2(r,a);r=Ko(r,r.next),c=Ko(c,c.next),$a(r,t,e,n,s,o,0),$a(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function HM(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=x2(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push($M(l));for(s.sort(VM),o=0;o<s.length;o++)e=GM(s[o],e);return e}function VM(i,t){return i.x-t.x}function GM(i,t){const e=WM(i,t);if(!e)return t;const n=w2(e,i);return Ko(n,n.next),Ko(e,e.next)}function WM(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Ur(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),Za(e,i)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&XM(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function XM(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function qM(i,t,e,n){let s=i;do s.z===0&&(s.z=r0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,YM(s)}function YM(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function r0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $M(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ur(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function ZM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!KM(i,t)&&(Za(i,t)&&Za(t,i)&&JM(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||Al(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Al(i,t){return i.x===t.x&&i.y===t.y}function v2(i,t,e,n){const s=Gc(fn(i,t,e)),o=Gc(fn(i,t,n)),r=Gc(fn(e,n,i)),a=Gc(fn(e,n,t));return!!(s!==o&&r!==a||s===0&&Vc(i,e,t)||o===0&&Vc(i,n,t)||r===0&&Vc(e,i,n)||a===0&&Vc(e,t,n))}function Vc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gc(i){return i>0?1:i<0?-1:0}function KM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&v2(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Za(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function JM(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function w2(i,t){const e=new a0(i.i,i.x,i.y),n=new a0(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Qm(i,t,e,n){const s=new a0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function a0(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jM(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Va{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Va.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];t1(t),e1(n,t);let r=t.length;e.forEach(t1);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,e1(n,e[c]);const a=FM.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function t1(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function e1(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class _l extends Ln{constructor(t=new o0([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:QM;let v,S=!1,L,U,P,k;m&&(v=m.getSpacedPoints(d),S=!0,u=!1,L=m.computeFrenetFrames(d,!1),U=new G,P=new G,k=new G),u||(p=0,f=0,x=0,y=0);const C=a.extractPoints(l);let _=C.shape;const w=C.holes;if(!Va.isClockWise(_)){_=_.reverse();for(let dt=0,E=w.length;dt<E;dt++){const Q=w[dt];Va.isClockWise(Q)&&(w[dt]=Q.reverse())}}const D=Va.triangulateShape(_,w),B=_;for(let dt=0,E=w.length;dt<E;dt++){const Q=w[dt];_=_.concat(Q)}function W(dt,E,Q){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(E,Q)}const H=_.length,st=D.length;function Y(dt,E,Q){let J,Z,at;const mt=dt.x-E.x,St=dt.y-E.y,I=Q.x-dt.x,T=Q.y-dt.y,V=mt*mt+St*St,ut=mt*T-St*I;if(Math.abs(ut)>Number.EPSILON){const yt=Math.sqrt(V),gt=Math.sqrt(I*I+T*T),Ht=E.x-St/yt,Ot=E.y+mt/yt,pt=Q.x-T/gt,fe=Q.y+I/gt,It=((pt-Ht)*T-(fe-Ot)*I)/(mt*T-St*I);J=Ht+mt*It-dt.x,Z=Ot+St*It-dt.y;const vt=J*J+Z*Z;if(vt<=2)return new Ft(J,Z);at=Math.sqrt(vt/2)}else{let yt=!1;mt>Number.EPSILON?I>Number.EPSILON&&(yt=!0):mt<-Number.EPSILON?I<-Number.EPSILON&&(yt=!0):Math.sign(St)===Math.sign(T)&&(yt=!0),yt?(J=-St,Z=mt,at=Math.sqrt(V)):(J=mt,Z=St,at=Math.sqrt(V/2))}return new Ft(J/at,Z/at)}const lt=[];for(let dt=0,E=B.length,Q=E-1,J=dt+1;dt<E;dt++,Q++,J++)Q===E&&(Q=0),J===E&&(J=0),lt[dt]=Y(B[dt],B[Q],B[J]);const _t=[];let rt,Et=lt.concat();for(let dt=0,E=w.length;dt<E;dt++){const Q=w[dt];rt=[];for(let J=0,Z=Q.length,at=Z-1,mt=J+1;J<Z;J++,at++,mt++)at===Z&&(at=0),mt===Z&&(mt=0),rt[J]=Y(Q[J],Q[at],Q[mt]);_t.push(rt),Et=Et.concat(rt)}for(let dt=0;dt<p;dt++){const E=dt/p,Q=f*Math.cos(E*Math.PI/2),J=x*Math.sin(E*Math.PI/2)+y;for(let Z=0,at=B.length;Z<at;Z++){const mt=W(B[Z],lt[Z],J);Nt(mt.x,mt.y,-Q)}for(let Z=0,at=w.length;Z<at;Z++){const mt=w[Z];rt=_t[Z];for(let St=0,I=mt.length;St<I;St++){const T=W(mt[St],rt[St],J);Nt(T.x,T.y,-Q)}}}const Bt=x+y;for(let dt=0;dt<H;dt++){const E=u?W(_[dt],Et[dt],Bt):_[dt];S?(P.copy(L.normals[0]).multiplyScalar(E.x),U.copy(L.binormals[0]).multiplyScalar(E.y),k.copy(v[0]).add(P).add(U),Nt(k.x,k.y,k.z)):Nt(E.x,E.y,0)}for(let dt=1;dt<=d;dt++)for(let E=0;E<H;E++){const Q=u?W(_[E],Et[E],Bt):_[E];S?(P.copy(L.normals[dt]).multiplyScalar(Q.x),U.copy(L.binormals[dt]).multiplyScalar(Q.y),k.copy(v[dt]).add(P).add(U),Nt(k.x,k.y,k.z)):Nt(Q.x,Q.y,h/d*dt)}for(let dt=p-1;dt>=0;dt--){const E=dt/p,Q=f*Math.cos(E*Math.PI/2),J=x*Math.sin(E*Math.PI/2)+y;for(let Z=0,at=B.length;Z<at;Z++){const mt=W(B[Z],lt[Z],J);Nt(mt.x,mt.y,h+Q)}for(let Z=0,at=w.length;Z<at;Z++){const mt=w[Z];rt=_t[Z];for(let St=0,I=mt.length;St<I;St++){const T=W(mt[St],rt[St],J);S?Nt(T.x,T.y+v[d-1].y,v[d-1].x+Q):Nt(T.x,T.y,h+Q)}}}ct(),xt();function ct(){const dt=s.length/3;if(u){let E=0,Q=H*E;for(let J=0;J<st;J++){const Z=D[J];te(Z[2]+Q,Z[1]+Q,Z[0]+Q)}E=d+p*2,Q=H*E;for(let J=0;J<st;J++){const Z=D[J];te(Z[0]+Q,Z[1]+Q,Z[2]+Q)}}else{for(let E=0;E<st;E++){const Q=D[E];te(Q[2],Q[1],Q[0])}for(let E=0;E<st;E++){const Q=D[E];te(Q[0]+H*d,Q[1]+H*d,Q[2]+H*d)}}n.addGroup(dt,s.length/3-dt,0)}function xt(){const dt=s.length/3;let E=0;Dt(B,E),E+=B.length;for(let Q=0,J=w.length;Q<J;Q++){const Z=w[Q];Dt(Z,E),E+=Z.length}n.addGroup(dt,s.length/3-dt,1)}function Dt(dt,E){let Q=dt.length;for(;--Q>=0;){const J=Q;let Z=Q-1;Z<0&&(Z=dt.length-1);for(let at=0,mt=d+p*2;at<mt;at++){const St=H*at,I=H*(at+1),T=E+J+St,V=E+Z+St,ut=E+Z+I,yt=E+J+I;Qt(T,V,ut,yt)}}}function Nt(dt,E,Q){c.push(dt),c.push(E),c.push(Q)}function te(dt,E,Q){Ct(dt),Ct(E),Ct(Q);const J=s.length/3,Z=M.generateTopUV(n,s,J-3,J-2,J-1);Ut(Z[0]),Ut(Z[1]),Ut(Z[2])}function Qt(dt,E,Q,J){Ct(dt),Ct(E),Ct(J),Ct(E),Ct(Q),Ct(J);const Z=s.length/3,at=M.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);Ut(at[0]),Ut(at[1]),Ut(at[3]),Ut(at[1]),Ut(at[2]),Ut(at[3])}function Ct(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function Ut(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tS(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new i0[s.type]().fromJSON(s)),new _l(n,t.options)}}const QM={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new Ft(o,r),new Ft(a,c),new Ft(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new Ft(r,1-c),new Ft(l,1-h),new Ft(u,1-x),new Ft(y,1-m)]:[new Ft(a,1-c),new Ft(d,1-h),new Ft(f,1-x),new Ft(p,1-m)]}};function tS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Rl extends R0{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rl(t.radius,t.detail)}}class ss extends Ln{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new G,x=new Ft;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let y=0;y<s;y++){const p=y*(n+1);for(let m=0;m<n;m++){const M=m+p,v=M,S=M+n+1,L=M+n+2,U=M+1;a.push(v,S,U),a.push(S,L,U)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qt extends Ln{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new G,u=new G,f=[],x=[],y=[],p=[];for(let m=0;m<=n;m++){const M=[],v=m/n;let S=0;m===0&&r===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){const U=L/e;h.x=-t*Math.cos(s+U*o)*Math.sin(r+v*a),h.y=t*Math.cos(r+v*a),h.z=t*Math.sin(s+U*o)*Math.sin(r+v*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),p.push(U+S,1-v),M.push(l++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const v=d[m][M+1],S=d[m][M],L=d[m+1][M],U=d[m+1][M+1];(m!==0||r>0)&&f.push(v,S,U),(m!==n-1||c<Math.PI)&&f.push(S,L,U)}this.setIndex(f),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Ln{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new G,h=new G,u=new G;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const y=x/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(y),h.y=(t+e*Math.cos(p))*Math.sin(y),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const y=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,M=(s+1)*f+x;r.push(y,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zt extends Kr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=q1,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Wc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nS(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function n1(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function y2(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Cl{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class iS extends Cl{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ir,endingEnd:Ir}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Lr:o=t,a=2*e-n;break;case hl:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lr:r=t,c=2*n-e;break;case hl:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,m=-u*p+2*u*y-u*x,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*x+1,v=(-1-f)*p+(1.5+f)*y+.5*x,S=f*p-f*y;for(let L=0;L!==a;++L)o[L]=m*r[d+L]+M*r[l+L]+v*r[c+L]+S*r[h+L];return o}}class M2 extends Cl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class sS extends Cl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class ys{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wc(e,this.TimeBufferType),this.values=Wc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wc(t.times,Array),values:Wc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new M2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new iS(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dl:e=this.InterpolantFactoryMethodDiscrete;break;case Qh:e=this.InterpolantFactoryMethodLinear;break;case Ed:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dl;case this.InterpolantFactoryMethodLinear:return Qh;case this.InterpolantFactoryMethodSmooth:return Ed}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&eS(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ed,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const y=e[h+x];if(y!==e[u+x]||y!==e[f+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}ys.prototype.TimeBufferType=Float32Array;ys.prototype.ValueBufferType=Float32Array;ys.prototype.DefaultInterpolation=Qh;class jr extends ys{constructor(t,e,n){super(t,e,n)}}jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=dl;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;class S2 extends ys{}S2.prototype.ValueTypeName="color";class Ja extends ys{}Ja.prototype.ValueTypeName="number";class oS extends Cl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)zs.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Pl extends ys{InterpolantFactoryMethodLinear(t){return new oS(this.times,this.values,this.getValueSize(),t)}}Pl.prototype.ValueTypeName="quaternion";Pl.prototype.InterpolantFactoryMethodSmooth=void 0;class Qr extends ys{constructor(t,e,n){super(t,e,n)}}Qr.prototype.ValueTypeName="string";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=dl;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;class xl extends ys{}xl.prototype.ValueTypeName="vector";class Ga{constructor(t="",e=-1,n=[],s=w0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=is(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(aS(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(ys.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=nS(c);c=n1(c,1,d),l=n1(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Ja(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,y){if(f.length!==0){const p=[],m=[];y2(f,p,m,x),p.length!==0&&y.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let y=0;y<u[x].morphTargets.length;y++)f[u[x].morphTargets[y]]=-1;for(const y in f){const p=[],m=[];for(let M=0;M!==u[x].morphTargets.length;++M){const v=u[x];p.push(v.time),m.push(v.morphTarget===y?1:0)}s.push(new Ja(".morphTargetInfluence["+y+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(xl,f+".position",u,"pos",s),n(Pl,f+".quaternion",u,"rot",s),n(xl,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function rS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ja;case"vector":case"vector2":case"vector3":case"vector4":return xl;case"color":return S2;case"quaternion":return Pl;case"bool":case"boolean":return jr;case"string":return Qr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function aS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=rS(i.type);if(i.times===void 0){const e=[],n=[];y2(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const i1={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class cS{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null}}}const lS=new cS;class C0{constructor(t){this.manager=t!==void 0?t:lS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}C0.DEFAULT_MATERIAL_NAME="__DEFAULT";class dS extends C0{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=i1.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ya("img");function c(){d(),i1.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class ja extends C0{constructor(t){super(t)}load(t,e,n,s){const o=new Yn,r=new dS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class ic extends An{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vi extends ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oh=new Fe,s1=new G,o1=new G;class P0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new S0,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;s1.setFromMatrixPosition(t.matrixWorld),e.position.copy(s1),o1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(o1),e.updateMatrixWorld(),oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class hS extends P0{constructor(){super(new ui(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=qr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class c0 extends ic{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new hS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const r1=new Fe,La=new G,rh=new G;class uS extends P0{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),La.setFromMatrixPosition(t.matrixWorld),n.position.copy(La),rh.copy(n.position),rh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(rh),n.updateMatrixWorld(),s.makeTranslation(-La.x,-La.y,-La.z),r1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r1)}}class Ae extends ic{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class fS extends P0{constructor(){super(new r2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eo extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new fS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gs extends ic{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class pS{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=a1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=a1();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function a1(){return performance.now()}class mS{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){zs.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;zs.multiplyQuaternionsFlat(t,r,t,e,t,n),zs.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const I0="\\[\\]\\.:\\/",gS=new RegExp("["+I0+"]","g"),L0="[^"+I0+"]",_S="[^"+I0.replace("\\.","")+"]",xS=/((?:WC+[\/:])*)/.source.replace("WC",L0),vS=/(WCOD+)?/.source.replace("WCOD",_S),wS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",L0),yS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",L0),MS=new RegExp("^"+xS+vS+wS+yS+"$"),SS=["material","materials","bones","map"];class bS{constructor(t,e,n){const s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Je{constructor(t,e,n){this.path=e,this.parsedPath=n||Je.parseTrackName(e),this.node=Je.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Je.Composite(t,e,n):new Je(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gS,"")}static parseTrackName(t){const e=MS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);SS.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Je.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Je.Composite=bS;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ES{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:Ir,endingEnd:Ir};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Lg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Ug:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case w0:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Dg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===Ig){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Lr,s.endingEnd=Lr):(t?s.endingStart=this.zeroSlopeAtStart?Lr:Ir:s.endingStart=hl,e?s.endingEnd=this.zeroSlopeAtEnd?Lr:Ir:s.endingEnd=hl)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const TS=new Float32Array(1);class AS extends jo{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let x=d[f];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const y=e&&e._propertyBindings[h].binding.parsedPath;x=new mS(Je.create(n,f,y),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new M2(new Float32Array(2),new Float32Array(2),1,TS),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?Ga.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=w0),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new ES(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?Ga.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:u0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=u0);const vo=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],RS=vo.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),D0=i=>vo.find(t=>t.id===i),ms={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function vl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Ln;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=c1(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let y=0;y<r[d].length;++y)f.push(r[d][y][u]);const x=c1(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function c1(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new Ii(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){const y=d.getComponent(u,x);a.setComponent(u+h,x,y)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const zo=14995624,ah=12757118,CS=12428156,PS=2832194,ch=7030054,Xc=3813414,l1=[4156248,3104122,7162671,9062970,4873579];let Da=null;function IS(){if(Da)return Da;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Da=new en(i),Da.colorSpace=ve,Da}function LS(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function DS(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=LS(r),d=new Map,h=(w,N)=>{d.has(N)||d.set(N,[]),d.get(N).push(w)},u=(w,N,D,B,W,H,st)=>{const Y=new F(w,N,D);Y.translate(W,H,st),h(Y,B)},f=l1[Math.floor(l()*l1.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),y=n>=10;u(e+.24,1,s+.24,CS,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,M,m/2+.12,c-.12),u(p*.46,m-.12,.09,ch,M-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,ch,M+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,zo,M-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,zo,M+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,zo,M,m+.3,c-.04),u(p+.9,.16,.55,ah,M,.25,c+.2),u(p+1.3,.15,.95,zo,M,.13,c+.5);function v(w,N,D,B,W){u(D,B,.14,PS,w,N,c-.11),u(D+.34,.15,.34,zo,w,N-B/2-.075,c-.02),u(D+.26,.18,.28,zo,w,N+B/2+.09,c-.02),W&&(u(D*.48,B*.98,.07,f,w-D*.73,N,c+.07),u(D*.48,B*.98,.07,f,w+D*.73,N,c+.07))}const S=Math.max(1,Math.floor((n-3.6)/3)),L=1,U=1.45;for(let w=0;w<S;w++){const N=1.75+w*3;if(N+U/2>n-1)break;const D=e-1.4,B=Math.max(2,Math.round(D/2.9));for(let W=0;W<B;W++){const H=-D/2+D/(B-1||1)*W;w===0&&Math.abs(H-M)<p*.5+L*.9||x&&w===0||v(H,N,L,U,l()>.35)}}if(x){const w=Math.min(e*.72,9);u(w,2,.12,2042419,0,1.35,c-.08),u(w+.4,.24,.34,ch,0,2.5,c+.04);const N=Math.min(e*.84,11);u(N,.12,1.7,10115658,0,2.95,c+.85);for(let D=0;D<5;D++){const B=N/5;u(B*.5,.13,1.72,15260092,-N/2+B*(D+.5),2.95,c+.85)}}if(y){const N=Math.min(e*.52,5.2);u(N,.18,1.25,zo,0,4.6,c+.62),u(N,.1,.12,Xc,0,4.6+1.02,c+1.2);for(let D=-2;D<=2;D++)u(.07,.9,.07,Xc,D*N/5,4.6+.56,c+1.2);u(.2,.5,1.2,ah,-N/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,ah,N/2-.3,4.6-.3,c+.5)}const P=M+(M>0?-1:1)*(p/2+.95);u(.1,.1,.34,Xc,P,3.02,c+.16),u(.26,.06,.26,Xc,P,3.24,c+.34);const k=new g(new F(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));k.position.set(P,3.08,c+.34),i.add(k);const C=IS(),_=new g(new Se(2.9,3.4),new kt({map:C,color:16758903,transparent:!0,opacity:.55,blending:kr,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[w,N]of d){const D=vl(N,!1);if(!D)continue;const B=new g(D,a(w));B.castShadow=!0,B.receiveShadow=!0,i.add(B)}}class Il extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ui;const n=this,s=e.color!==void 0?new se(e.color):new se(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Il.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new po,h=new G,u=new G,f=new G,x=new Fe,y=new G(0,0,-1),p=new Ze,m=new G,M=new G,v=new Ze,S=new Fe,L=this.camera,U=new Mo(o,r,{samples:l,type:Zr}),P=new vs({name:c.name!==void 0?c.name:"unspecified",uniforms:n2.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=U.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=S,this.material=P,this.onBeforeRender=function(k,C,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),x.extractRotation(_.matrixWorld),y.set(0,0,-1),y.applyMatrix4(x),y.add(f),M.subVectors(u,y),M.reflect(h).negate(),M.add(u),L.position.copy(m),L.up.set(0,1,0),L.up.applyMatrix4(x),L.up.reflect(h),L.lookAt(M),L.far=_.far,L.updateMatrixWorld(),L.projectionMatrix.copy(_.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(L.projectionMatrix),S.multiply(L.matrixWorldInverse),S.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(L.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const w=L.projectionMatrix;v.x=(Math.sign(p.x)+w.elements[8])/w.elements[0],v.y=(Math.sign(p.y)+w.elements[9])/w.elements[5],v.z=-1,v.w=(1+w.elements[10])/w.elements[14],p.multiplyScalar(2/p.dot(v)),w.elements[2]=p.x,w.elements[6]=p.y,w.elements[10]=p.z+1-a,w.elements[14]=p.w,n.visible=!1;const N=k.getRenderTarget(),D=k.xr.enabled,B=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(U),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(C,L),k.xr.enabled=D,k.shadowMap.autoUpdate=B,k.setRenderTarget(N);const W=_.viewport;W!==void 0&&k.state.viewport(W),n.visible=!0},this.getRenderTarget=function(){return U},this.dispose=function(){U.dispose(),n.material.dispose()}}}Il.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const lh={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function wt(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function nt(i,t,e,n,s){const o=new g(new F(i,t,e),wt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function d1(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new en(o);return l.colorSpace=ve,l.wrapS=l.wrapT=$e,l}let ko=null;function h1(){if(ko)return ko;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return ko=new en(t),ko.colorSpace=ve,ko.wrapS=ko.wrapT=$e,ko}let eo=null;function US(){if(eo)return eo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return eo=new en(i),eo.colorSpace=ve,eo.wrapS=eo.wrapT=$e,eo.repeat.set(9,7),eo}let no=null;function NS(){if(no)return no;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return no=new en(i),no.colorSpace=ve,no.wrapS=no.wrapT=$e,no.repeat.set(16,3),no}function FS(i=2.5,t=.62){const n=new Se(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function u1(i,t,e=6){const n=new Yt;n.position.set(i,0,t);const s=new g(new ot(.17,.3,e,8),wt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=wt(4156218,{side:Ce}),r=new g(new qt(.34,8,6),wt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Yt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new g(FS(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let io=null;function OS(){if(io)return io;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return io=new en(i),io.colorSpace=ve,io.wrapS=io.wrapT=$e,io.repeat.set(2.5,3.5),io}function BS({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=lh,a=s/2,c=s/1.5,l=lh.plateCropBottom,d=c*(1-l),h=lh.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,y=(h.vTop-l)*c,p=-a+u,m=a+u,M=.6,v=new ja().load("/emy-world-3d/art/villa_front_wide.webp");v.colorSpace=ve,v.wrapS=v.wrapT=ni;const S=wt(10980454),L=(A,b,O,X,tt,Tt,ie,ne,zt,he)=>{const sn=new Se(b-A,X-O);let tn;if(he)tn=new g(sn,S),tn.rotation.y=Math.PI;else{const vn=v.clone();vn.needsUpdate=!0,vn.wrapS=vn.wrapT=ni,vn.repeat.set(Tt-tt,ne-ie),vn.offset.set(tt,ie),tn=new g(sn,new kt({map:vn,toneMapped:!1}))}tn.position.set((A+b)/2,(O+X)/2,zt),tn.receiveShadow=!he,i.add(tn)};L(p,f,0,d,0,h.u0,l,1,o),L(x,m,0,d,h.u1,1,l,1,o),L(f,x,y,d,h.u0,h.u1,h.vTop,1,o),L(p,f,0,d,0,1,0,1,o-M,!0),L(x,m,0,d,0,1,0,1,o-M,!0),L(f,x,y,d,0,1,0,1,o-M,!0);const U=(A,b,O,X,tt)=>{const Tt=new g(new Se(A,b),S);Tt.rotation.y=tt,Tt.position.set(O,X,o-M/2),i.add(Tt)};U(M,y,f,y/2,Math.PI/2),U(M,y,x,y/2,-Math.PI/2);const P=new g(new Se(x-f,M),S);P.rotation.x=Math.PI/2,P.position.set((f+x)/2,y,o-M/2),i.add(P),[[p,f],[x,m]].forEach(([A,b])=>{const O=e((A+b)/2,o-M/2);t(O.x,O.z,b-A,M+.2)});const k=wt(2369068,{metalness:.5,roughness:.5}),C=y-.1,_=(x-f)/2;[-1,1].forEach(A=>{const b=new Yt;b.position.set(A<0?f+.05:x-.05,0,o-.16),b.rotation.y=-A*1.18;for(let O=0;O<7;O++){const X=new g(new F(.05,C,.05),k);X.position.set(-A*(.14+O*(_-.28)/6),C/2+.04,0),X.castShadow=!0,b.add(X)}[.3,C*.55,C-.16].forEach(O=>{const X=new g(new F(_-.14,.06,.05),k);X.position.set(-A*_/2,O,0),b.add(X)}),i.add(b)});const w=o-r,N=new g(new F(s-1.2,.16,w),new Zt({map:US(),roughness:1}));N.position.set(0,.08,(o+r)/2),N.receiveShadow=!0,i.add(N);const D=-4.35,B=wt(14074266,{roughness:.9}),W=wt(5128233,{roughness:.97}),H=o-M,st=new g(new Se(1.7,2),W);st.position.set(D,1.05,H+.02),i.add(st),[-1,1].forEach(A=>{const b=nt(.22,2.15,.14,12560256);b.position.set(D+A*.96,1.075,H-.05),i.add(b);const O=nt(.3,.22,.2,11573874);O.position.set(D+A*.96,.11,H-.08),i.add(O)});const Y=new g(new ot(1.07,1.07,.14,22,1,!1,0,Math.PI),B);Y.rotation.x=Math.PI/2,Y.position.set(D,2.15,H-.05),i.add(Y);const lt=new g(new ot(.86,.86,.1,20,1,!1,0,Math.PI),W);lt.rotation.x=Math.PI/2,lt.position.set(D,2.15,H+.02),i.add(lt);const _t=wt(3498031,{roughness:.9}),rt=wt(4485178,{roughness:.9}),Et=wt(5340485,{roughness:.9});for(let A=0;A<76;A++){const b=A/75,O=.4+b*2.7,X=1.25*(1-b*.72),tt=Math.sin(A*2.3)*X+Math.sin(A*.7)*.25,Tt=.062+A*7%6*.015,ie=new g(new qt(Tt,6,4),[_t,rt,Et][A%3]);ie.position.set(-5.9+tt,O,H-.14-A*3%5*.055),ie.scale.set(1,.72,.5),ie.rotation.set(.3*Math.sin(A),A*.7,.4*Math.cos(A*1.3)),i.add(ie)}const Bt=nt(1.7,.09,.46,13087114);Bt.position.set(D,.45,H-.62),i.add(Bt),[-.62,.62].forEach(A=>{const b=nt(.16,.42,.4,11771256);b.position.set(D+A,.21,H-.62),i.add(b)});const ct=D+1.12,xt=H-.34,Dt=3092276,Nt=nt(.05,.44,.3,Dt);Nt.position.set(ct,2.36,H-.14),i.add(Nt);const te=nt(.05,.05,.32,Dt);te.position.set(ct,2.6,H-.26),i.add(te);const Qt=new g(new Tn(.2,.14,4),wt(Dt,{metalness:.5,roughness:.6}));Qt.rotation.y=Math.PI/4,Qt.position.set(ct,2.53,xt),i.add(Qt);const Ct=nt(.26,.04,.26,Dt);Ct.position.set(ct,2.17,xt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([A,b])=>{const O=nt(.024,.34,.024,Dt);O.position.set(ct+A*.1,2.35,xt+b*.1),i.add(O)});const Ut=new g(new F(.16,.3,.16),new Zt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Ut.position.set(ct,2.35,xt),i.add(Ut);const dt=new g(new qt(.028,8,6),wt(Dt));dt.position.set(ct,2.62,xt),i.add(dt);const E=new Ae(16761478,2.6,6,2);E.position.set(ct,2.3,xt-.18),i.add(E);const Q=h1();Q.repeat.set(1.35,.62);const J=new Zt({map:Q,roughness:.95}),Z={"-1":3.5,1:1.45};[-1,1].forEach(A=>{const b=Z[String(A)],O=new g(new F(.5,b,w),J);O.position.set(A*(a-.9),b/2,(o+r)/2),O.castShadow=!0,O.receiveShadow=!0,i.add(O);const X=nt(.6,.26,w,10125401);X.position.set(A*(a-.9),.13,(o+r)/2),i.add(X);const tt=nt(.66,.12,w,12757892);tt.position.set(A*(a-.9),b+.06,(o+r)/2),i.add(tt);const Tt=e(A*(a-.9),(o+r)/2);t(Tt.x,Tt.z,.6,w)});const at=new Yt;at.position.set(0,0,14.4);const mt=3.6,St=5,I=.45,T=new Il(new Se(mt,St),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});T.rotation.x=-Math.PI/2,T.position.y=.26,at.add(T);const V=new g(new Se(mt,St),new kt({map:OS(),transparent:!0,opacity:.34,depthWrite:!1}));V.rotation.x=-Math.PI/2,V.position.y=.272,at.add(V);const ut=V.material.map,yt=()=>{const A=performance.now();ut.offset.x=A*45e-6%1,ut.offset.y=A*28e-6%1,V.material.opacity=.3+Math.sin(A*7e-4)*.08,requestAnimationFrame(yt)};requestAnimationFrame(yt);const gt=new Zt({map:NS(),roughness:.85}),Ht=.34;[[I,Ht,St+I*2,-2.025,0],[I,Ht,St+I*2,mt/2+I/2,0],[mt,Ht,I,0,St/2+I/2],[mt,Ht,I,0,-2.725]].forEach(([A,b,O,X,tt])=>{const Tt=new g(new F(A,b,O),gt);Tt.position.set(X,b/2,tt),Tt.castShadow=!0,Tt.receiveShadow=!0,at.add(Tt)});const pt=new kt({color:3099216});[[mt+.1,.06,0,-2.53],[mt+.1,.06,0,St/2+.03],[.06,St,-1.83,0],[.06,St,mt/2+.03,0]].forEach(([A,b,O,X])=>{const tt=new g(new F(A,.04,b),pt);tt.position.set(O,Ht-.01,X),at.add(tt)}),i.add(at);const fe=e(0,14.4);t(fe.x,fe.z,mt+I*2,St+I*2),[-1,1].forEach(A=>{const b=nt(1.9,.06,w-.6,13218959);b.position.set(A*3.35,.19,(o+r)/2),i.add(b)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([A,b])=>{const O=u1(A,b,6.5);i.add(O);const X=e(A,b);t(X.x,X.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([A,b])=>{const O=new g(new ot(.5,.36,.8,10),wt(11036490));O.position.set(A,.4,b),O.castShadow=!0,i.add(O);const X=[4156216,4880962,3498031,5340485];for(let tt=0;tt<9;tt++){const Tt=tt/9*Math.PI*2+tt%3*.3,ie=.28+tt*5%4*.045,ne=new g(new qt(ie,8,6),wt(X[tt%4]));ne.position.set(A+Math.cos(Tt)*.22,1.05+tt*3%5*.055,b+Math.sin(Tt)*.22),ne.scale.set(1,.72,1),ne.rotation.set(.4*Math.sin(Tt),Tt,.3*Math.cos(Tt)),ne.castShadow=!0,i.add(ne)}});const It=wt(11036490),vt=wt(5208644);wt(11023710);const ft=(A,b,O=1)=>{const X=new Yt;X.position.set(A,0,b);const tt=new g(new ot(.42*O,.3*O,.72*O,12),It);tt.position.y=.36*O,tt.castShadow=!0,X.add(tt);const Tt=[4156216,4880962,3498031];for(let ne=0;ne<11;ne++){const zt=new g(new qt(.22*O,8,6),wt(Tt[ne%3])),he=ne/11*Math.PI*2+ne%4*.2,sn=(.78+ne*7%6/10*.5)*O;zt.position.set(Math.cos(he)*(.16+ne*3%5/40)*O,sn,Math.sin(he)*(.16+ne*5%5/40)*O),zt.scale.set(1,.55,.8),zt.rotation.set(.5*Math.sin(he),-he,.4*Math.cos(he)),zt.castShadow=!0,X.add(zt)}for(let ne=0;ne<3;ne++){const zt=new g(new qt(.2*O,8,6),vt),he=ne/3*Math.PI*2+.6;zt.position.set(Math.cos(he)*.13*O,(1.05+ne%2*.14)*O,Math.sin(he)*.13*O),zt.scale.set(1,.75,1),X.add(zt)}i.add(X);const ie=e(A,b);t(ie.x,ie.z,.9*O,.9*O)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([A,b,O])=>ft(A,b,O));const Pt=13877408,At=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([A,b])=>{const O=new Yt;O.position.set(A,0,b),O.rotation.y=-.06;const X=nt(.76,.09,2,At);X.position.y=.34,O.add(X);const tt=nt(.66,.1,1.3,Pt,{roughness:.95});tt.position.set(0,.44,.32),O.add(tt);const Tt=nt(.66,.1,.82,Pt,{roughness:.95});Tt.position.set(0,.66,-.66),Tt.rotation.x=.62,O.add(Tt),[-1,1].forEach(ie=>{const ne=nt(.06,.06,2,At);ne.position.set(ie*.36,.44,0),O.add(ne)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([ie,ne])=>{const zt=nt(.07,.34,.07,At);zt.position.set(ie,.17,ne),O.add(zt)}),i.add(O)});const Jt=8,pe=r-15,$={uA:.4362,uB:1,vA:.5166,vB:1},ht=Jt*2*($.vB-$.vA)*1024/(($.uB-$.uA)*1536),bt={x0:-5.23,x1:-3.47,top:2.9},it=new ja().load("/emy-world-3d/art/villa_courtyard.webp");it.colorSpace=ve,it.wrapS=it.wrapT=ni,((A,b,O,X,tt,Tt,ie,ne,zt,he,sn,tn,vn)=>{const Gi=Zn=>ie+(Zn-b)/(O-b)*(ne-ie),Md=Zn=>zt+Zn/X*(he-zt),va=(Zn,Wi,Lo,pc,mc,wa,Jp,Q2,tg,eg)=>{const jp=new Se(Wi-Zn,pc-Lo);let ya;if(eg)ya=new g(jp,S),ya.rotation.y=Math.PI;else{const dr=A.clone();dr.needsUpdate=!0,dr.wrapS=dr.wrapT=ni,dr.repeat.set(wa-mc,Q2-Jp),dr.offset.set(mc,Jp),ya=new g(jp,new kt({map:dr,toneMapped:!1}))}ya.position.set((Zn+Wi)/2,(Lo+pc)/2,tg),i.add(ya)};[!1,!0].forEach(Zn=>{const Wi=Zn?tt-Tt:tt;va(b,sn,0,X,ie,Gi(sn),zt,he,Wi,Zn),va(tn,O,0,X,Gi(tn),ne,zt,he,Wi,Zn),va(sn,tn,vn,X,Gi(sn),Gi(tn),Md(vn),he,Wi,Zn)});const Kp=(Zn,Wi,Lo,pc,mc)=>{const wa=new g(new Se(Zn,Wi),S);wa.rotation.y=mc,wa.position.set(Lo,pc,tt-Tt/2),i.add(wa)};Kp(Tt,vn,sn,vn/2,Math.PI/2),Kp(Tt,vn,tn,vn/2,-Math.PI/2);const Sd=new g(new Se(tn-sn,Tt),S);Sd.rotation.x=Math.PI/2,Sd.position.set((sn+tn)/2,vn,tt-Tt/2),i.add(Sd),[[b,sn],[tn,O]].forEach(([Zn,Wi])=>{const Lo=e((Zn+Wi)/2,tt-Tt/2);t(Lo.x,Lo.z,Wi-Zn,Tt+.2)})})(it,-Jt,Jt,ht,r,.4,$.uA,$.uB,$.vA,$.vB,bt.x0,bt.x1,bt.top);const $t=-Jt,le=.6,ee=-14,de=-7,rn=(A,b,O,X)=>{const tt=nt(Jt*2+O,b,r+.35-de+O/2,X);tt.position.set(0,A,(r+.35+de)/2+O/4),i.add(tt);const Tt=nt(Jt-le+O/2,b,de-ee+.35+O/2,X);Tt.position.set((le+Jt)/2+O/4,A,(de+ee-.35)/2),i.add(Tt)};rn(ht+.15,.35,0,10125148),rn(ht-.25,.4,.1,15259828);const Qe=nt(Jt*2-.4,.2,1.8,14205856);Qe.position.set(0,.1,r+.9),Qe.receiveShadow=!0,i.add(Qe),[-1,1].forEach(A=>{const b=nt(.14,bt.top,.56,12559484);b.position.set(A<0?bt.x0+.07:bt.x1-.07,bt.top/2,r-.2),i.add(b)});const Vn=nt(bt.x1-bt.x0,.16,.56,12559484);Vn.position.set((bt.x0+bt.x1)/2,bt.top-.08,r-.2),i.add(Vn);const qe=bt.x1-bt.x0-.14,an=bt.top-.26,Nn=.07,Di=6965803,Ve=9069112,Rn={roughness:.32,metalness:.72},Oe=new Yt;Oe.position.set(bt.x0+.07,.02,r-.12),Oe.rotation.y=-1.02;const $n=nt(qe,an,Nn,Di,{roughness:.74});$n.position.set(-qe/2,an/2,0),Oe.add($n),[[qe*.6,an*.3,-qe/2,an*.3],[qe*.6,an*.4,-qe/2,an*.72]].forEach(([A,b,O,X])=>{[-1,1].forEach(tt=>{const Tt=nt(A,b,.022,Ve,{roughness:.8});Tt.position.set(O,X,tt*(Nn/2+.004)),Oe.add(Tt)})}),[-1,1].forEach(A=>{const b=A*(Nn/2+.008),O=10516549;[-1,1].forEach(X=>{const tt=nt(.075,an,.016,O);tt.position.set(X<0?-.037:-1.5830000000000002,an/2,b),Oe.add(tt)}),[.06,an*.52,an-.05].forEach(X=>{const tt=nt(qe,.07,.016,O);tt.position.set(-qe/2,X,b),Oe.add(tt)})});const Pe=nt(.014,an-.06,Nn+.02,11569746);Pe.position.set(-qe,an/2,0),Oe.add(Pe),[-1,1].forEach(A=>{const b=nt(.1,.24,.014,11569982,Rn);b.position.set(-1.4700000000000002,1.04,A*(Nn/2+.018)),Oe.add(b);const O=nt(.13,.032,.032,11569982,Rn);O.position.set(-1.4100000000000001,1.04,A*(Nn/2+.048)),Oe.add(O)}),i.add(Oe);const Ie=(bt.x0+bt.x1)/2,Be=new Ae(16770236,42,24,2);Be.position.set(Ie,4.2,r+6),i.add(Be);const Le=new Ae(16767398,12,18,2);Le.position.set(Ie,1.9,r+3.2),i.add(Le);const R=new Ae(16765602,3,9,2);R.position.set(Ie,2.6,r-2.2),i.add(R);const z=Jt,K=pe,et=r,q=3.9,Mt=.35;if(n){const A=e(-z,K),b=e(z,et);n(Math.min(A.x,b.x),Math.max(A.x,b.x),Math.min(A.z,b.z),Math.max(A.z,b.z),3.9)}const Vt=(()=>{const A=document.createElement("canvas");A.width=A.height=512;const b=A.getContext("2d"),O=7,X=512/O;for(let Tt=0;Tt<O;Tt++){const ie=.88+Math.random()*.24;b.fillStyle=`rgb(${Math.round(150*ie)},${Math.round(104*ie)},${Math.round(66*ie)})`,b.fillRect(0,Tt*X,512,X);for(let ne=0;ne<26;ne++){b.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,b.lineWidth=1;const zt=Tt*X+Math.random()*X;b.beginPath(),b.moveTo(0,zt);for(let he=0;he<=512;he+=32)b.lineTo(he,zt+Math.sin(he*.014+Tt*2)*1.6);b.stroke()}b.fillStyle="rgba(58,36,20,0.5)",b.fillRect(Tt*.29%1*512,Tt*X,2,X),b.fillStyle="rgba(52,32,18,0.45)",b.fillRect(0,Tt*X,512,2)}const tt=new en(A);return tt.colorSpace=ve,tt.wrapS=tt.wrapT=$e,tt.repeat.set(z*2/1.4,(et-K)/3),tt})(),Kt=new g(new F(z*2,.2,et-K),new Zt({map:Vt,roughness:.72}));Kt.position.set(0,.1,(et+K)/2-.3),Kt.receiveShadow=!0,i.add(Kt);const jt=(()=>{const A=document.createElement("canvas");A.width=A.height=256;const b=A.getContext("2d"),O=b.createRadialGradient(128,128,10,128,128,176);O.addColorStop(0,"#efe0c2"),O.addColorStop(.55,"#d9c6a4"),O.addColorStop(1,"#b39a78"),b.fillStyle=O,b.fillRect(0,0,256,256);const X=new en(A);return X.colorSpace=ve,X})(),ae=new Zt({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),ue=(et+K)/2-.45+(et-K-.9)/2,re=(et+K)/2-.45-(et-K-.9)/2,be=6.5,Re=-1.9,Ge=-6.6,Gn=(A,b,O,X)=>{const tt=new g(new F(b-A,.24,O-X),ae);tt.position.set((A+b)/2,q,(O+X)/2),i.add(tt)};Gn(-z-.2,be,ue,re),Gn(be,z+.2,ue,Re),Gn(be,z+.2,Ge,re);const De=et-K,oe=(et+K)/2,ln=h1().clone();ln.needsUpdate=!0,ln.wrapS=ln.wrapT=$e,ln.repeat.set(1.1,.9);const xe=new Zt({map:ln,bumpMap:ln,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(A=>{const b=new g(new F(Mt,ht,De),xe);b.position.set(A*z,ht/2,oe),b.receiveShadow=!0,i.add(b);const O=e(A*z,oe);t(O.x,O.z,Mt+.1,De)});const xn=5.7,oi=1.4,pn=2.3,ta=xn-oi/2,hn=xn+oi/2;for(const[A,b]of[[-z,ta],[hn,z]]){const O=b-A,X=new g(new F(O,ht,Mt),xe);X.position.set((A+b)/2,ht/2,K),X.receiveShadow=!0,i.add(X);const tt=e((A+b)/2,K);t(tt.x,tt.z,O,Mt+.1)}const Ui=new g(new F(oi,ht-pn,Mt),xe);Ui.position.set(xn,(ht+pn)/2,K),Ui.receiveShadow=!0,i.add(Ui);const er=wt(13349261,{roughness:.95});[-1,1].forEach(A=>{const b=new g(new F(.05,pn,Mt+.04),er);b.position.set(xn+A*(oi/2-.025),pn/2,K),i.add(b)});const ri=new g(new F(oi,.05,Mt+.04),er);ri.position.set(xn,pn-.025,K),i.add(ri);const nr=wt(7031342,{roughness:.7});[-1,1].forEach(A=>{const b=new g(new F(.09,pn+.09,.06),nr);b.position.set(xn+A*(oi/2+.045),(pn+.09)/2,K+Mt/2+.03),i.add(b)});const oc=new g(new F(oi+.18,.09,.06),nr);oc.position.set(xn,pn+.045,K+Mt/2+.03),i.add(oc);const ea=new g(new F(oi+.1,.03,Mt+.16),wt(9069112,{roughness:.6}));ea.position.set(xn,.215,K),i.add(ea);const rs=2.6,Ws=1.7,Xs=1.9,na=new Zt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),z0=new g(new F(.06,Ws,rs),na);z0.position.set(-z+.235,Xs,1.2),i.add(z0),[-1,1].forEach(A=>{const b=nt(.1,Ws,.1,12559484);b.position.set(-z+.26,Xs,1.2+A*rs/2),i.add(b)});const k0=nt(.28,.09,rs+.3,15919314);k0.position.set(-z+.16,Xs-Ws/2-.05,1.2),i.add(k0);const Ul=(()=>{const A=document.createElement("canvas");A.width=512,A.height=336;const b=A.getContext("2d"),O=b.createLinearGradient(0,0,0,150);O.addColorStop(0,"#efb768"),O.addColorStop(.55,"#f6cf95"),O.addColorStop(1,"#f3d6a6"),b.fillStyle=O,b.fillRect(0,0,512,150),b.fillStyle="#c8a678",b.fillRect(0,132,512,34),b.fillStyle="#a98a60",b.fillRect(0,162,512,6);for(let zt=0;zt<30;zt++){const he=zt*43%540-14,sn=120+zt*31%18;b.fillStyle="rgba(112,142,92,0.75)",b.beginPath(),b.ellipse(he,sn,30+zt%3*10,14+zt%4*4,0,0,Math.PI*2),b.fill()}for(let zt=0;zt<22;zt++){const he=zt*61%560-24,sn=150+zt*47%22;b.fillStyle=zt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",b.beginPath(),b.ellipse(he,sn,34+zt%4*9,17+zt%3*5,0,0,Math.PI*2),b.fill()}b.strokeStyle="rgba(226,214,150,0.45)",b.lineWidth=3,b.beginPath(),b.moveTo(0,152);for(let zt=0;zt<=512;zt+=32)b.lineTo(zt,150+Math.sin(zt*.05)*5);b.stroke(),b.fillStyle="#d9c9a6",b.fillRect(0,176,512,10);const X=b.createLinearGradient(0,186,0,336);X.addColorStop(0,"#7fb0a8"),X.addColorStop(.5,"#5e9490"),X.addColorStop(1,"#3d6f74"),b.fillStyle=X,b.fillRect(0,186,512,150);const tt=b.createLinearGradient(0,186,0,280);tt.addColorStop(0,"rgba(247,214,164,0.45)"),tt.addColorStop(1,"rgba(247,214,164,0)"),b.fillStyle=tt,b.fillRect(0,186,512,94);for(let zt=0;zt<9;zt++){const he=196+zt*15,sn=.3-zt*.022;for(let tn=0;tn<7;tn++){const vn=26+zt*6,Gi=(tn*79+zt*37)%512-20;b.fillStyle=`rgba(250,240,220,${sn})`,b.fillRect(Gi,he+tn*13%7,vn,2+zt*.4)}}const Tt=b.createLinearGradient(0,0,512,0);Tt.addColorStop(0,"rgba(40,26,14,0.34)"),Tt.addColorStop(.14,"rgba(40,26,14,0)"),Tt.addColorStop(.86,"rgba(40,26,14,0)"),Tt.addColorStop(1,"rgba(40,26,14,0.34)"),b.fillStyle=Tt,b.fillRect(0,0,512,336);const ie=b.createLinearGradient(0,0,0,336);ie.addColorStop(0,"rgba(40,26,14,0.30)"),ie.addColorStop(.18,"rgba(40,26,14,0)"),ie.addColorStop(.84,"rgba(40,26,14,0)"),ie.addColorStop(1,"rgba(40,26,14,0.28)"),b.fillStyle=ie,b.fillRect(0,0,512,336);const ne=new en(A);return ne.colorSpace=ve,ne})(),Nl=new g(new Se(rs,Ws),new kt({map:Ul}));Nl.rotation.y=Math.PI/2,Nl.position.set(-z+.215,Xs,1.2),i.add(Nl),[[0,Ws/2+.05,rs+.3,.1],[0,-Ws/2-.05,rs+.3,.1]].forEach(([A,b,O,X])=>{const tt=nt(.12,X,O,12559484);tt.position.set(-z+.25,Xs+A,1.2+b),i.add(tt)}),[-1,1].forEach(A=>{const b=nt(.12,Ws+.2,.1,12559484);b.position.set(-z+.25,Xs,1.2+A*(rs/2+.05)),i.add(b)});const H0=nt(.08,.07,rs,12559484);H0.position.set(-z+.265,Xs+Ws/2-.22,1.2),i.add(H0);const V0=new g(new F(.05,.04,.12),wt(12163672,{metalness:.25,roughness:.55}));V0.position.set(-z+.25,Xs-.1,1.2),i.add(V0);const G0=(A,b,O,X,tt)=>{const Tt=new g(new Se(O,X),new kt({map:Ul}));Tt.rotation.y=A>0?Math.PI/2:-Math.PI/2,Tt.position.set(A*(-z+.215),tt,b),i.add(Tt);const ie=new g(new F(.05,X,O),na);ie.position.set(A*(-z+.235),tt,b),i.add(ie),[-1,1].forEach(zt=>{const he=nt(.12,X+.2,.1,12559484);he.position.set(A*(-z+.25),tt,b+zt*(O/2+.05)),i.add(he)}),[-1,1].forEach(zt=>{const he=nt(.12,.1,O+.3,12559484);he.position.set(A*(-z+.25),tt+zt*(X/2+.05),b),i.add(he)});const ne=nt(.3,.09,O+.3,15919314);ne.position.set(A*(-z+.16),tt-X/2-.05,b),i.add(ne)},B2=(()=>{const O=document.createElement("canvas");O.width=768,O.height=512;const X=O.getContext("2d"),tt=X.createLinearGradient(0,0,0,512*.72);tt.addColorStop(0,"#8c5f74"),tt.addColorStop(.42,"#e08a4e"),tt.addColorStop(.72,"#f6c884"),tt.addColorStop(1,"#f3d9a8"),X.fillStyle=tt,X.fillRect(0,0,768,512*.72);const Tt=X.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Tt.addColorStop(0,"rgba(255,244,208,0.95)"),Tt.addColorStop(.25,"rgba(255,206,130,0.55)"),Tt.addColorStop(1,"rgba(255,190,120,0)"),X.fillStyle=Tt,X.fillRect(0,0,768,512),X.fillStyle="rgba(126,86,84,0.55)",X.beginPath(),X.moveTo(0,512*.7);for(let zt=0;zt<=768;zt+=24)X.lineTo(zt,512*.7-Math.sin(zt*.006)*26-Math.sin(zt*.017)*12);X.lineTo(768,512),X.lineTo(0,512),X.closePath(),X.fill(),X.fillStyle="#6f5a44",X.fillRect(0,512*.78,768,512*.22);const ie=X.createLinearGradient(0,512*.78,0,512);ie.addColorStop(0,"rgba(240,196,132,0.85)"),ie.addColorStop(1,"rgba(150,120,96,0.6)"),X.fillStyle=ie,X.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([zt,he])=>{const sn=768*zt,tn=512*.79;X.strokeStyle="#4a3524",X.lineWidth=5*he,X.beginPath(),X.moveTo(sn,tn),X.quadraticCurveTo(sn+8*he,tn-90*he,sn+2*he,tn-170*he),X.stroke();for(let vn=0;vn<7;vn++){const Gi=-Math.PI*.9+vn/6*Math.PI*1.8,Md=sn+2*he+Math.cos(Gi)*70*he,va=tn-170*he+Math.sin(Gi)*46*he+26*he;X.strokeStyle="#3f5b3a",X.lineWidth=3*he,X.beginPath(),X.moveTo(sn+2*he,tn-170*he),X.quadraticCurveTo(sn+Math.cos(Gi)*40*he,tn-180*he+Math.sin(Gi)*24*he,Md,va),X.stroke()}});const ne=new en(O);return ne.colorSpace=ve,ne})(),ir=2.9,ia=ir*512/768,W0=new g(new Se(ir,ia),new Zt({map:B2,roughness:.9,metalness:0}));W0.position.set(0,2.15,K+.2),i.add(W0);const z2=wt(7031342);[[0,ia/2+.07,ir+.3,.14],[0,-ia/2-.07,ir+.3,.14],[ir/2+.07,0,.14,ia+.28],[-ir/2-.07,0,.14,ia+.28]].forEach(([A,b,O,X])=>{const tt=new g(new F(O,X,.1),z2);tt.position.set(A,2.15+b,K+.22),i.add(tt)});const To=new Yt;To.position.set(0,0,K+.55);const X0=nt(2.6,.82,.62,7031342);X0.position.y=.55,To.add(X0);const q0=nt(2.72,.07,.68,8215096);q0.position.y=.99,To.add(q0),[-1,1].forEach(A=>{const b=new g(new qt(.045,8,6),wt(12163672,{metalness:.25,roughness:.55}));b.position.set(A*.32,.6,.33),To.add(b)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([A,b,O])=>{const X=nt(.1,O,.22,b);X.position.set(A,1.06+O/2,0),To.add(X)});const Y0=new g(new ot(.13,.09,.34,10),wt(10465448,{roughness:.5}));Y0.position.set(.25,1.2,0),To.add(Y0),i.add(To);const $0=e(0,K+.55);t($0.x,$0.z,2.7,.7);const Si=new Yt;Si.position.set(.4,0,-4.6);const Fl=13208212,Z0=nt(3.4,.5,1.1,Fl);Z0.position.y=.45,Si.add(Z0);const K0=nt(3.4,1.05,.3,Fl);K0.position.set(0,1.02,-.4),Si.add(K0),[-.82,.82].forEach(A=>{const b=nt(1.5,.72,.2,14262438);b.position.set(A,1.02,-.24),b.rotation.x=-.06,Si.add(b)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([A,b])=>{const O=nt(.44,.44,.16,b);O.position.set(A,.86,-.1),O.rotation.z=.12*Math.sign(A),Si.add(O)}),wt(12090243),[-.82,.82].forEach(A=>{const b=nt(1.52,.16,1,14262438);b.position.set(A,.76,.02),Si.add(b),[[0,.505],[0,-.505]].forEach(([,O])=>{const X=nt(1.52,.018,.018,12090243);X.position.set(A,.845,.02+O),Si.add(X)}),[-.76,.76].forEach(O=>{const X=nt(.018,.018,1,12090243);X.position.set(A+O,.845,.02),Si.add(X)})}),[-1,1].forEach(A=>{const b=nt(.32,.74,1.1,Fl);b.position.set(A*1.65,.7,0);const O=nt(.38,.1,1.16,14262438);O.position.set(A*1.65,1.06,0),Si.add(O),Si.add(b);const X=nt(.7,.18,.8,15255236);X.position.set(A*.75,.78,.05),Si.add(X)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([A,b])=>{const O=nt(.12,.2,.12,5914406);O.position.set(A,.1,b),Si.add(O)}),i.add(Si);const k2=(()=>{const A=document.createElement("canvas");A.width=384,A.height=256;const b=A.getContext("2d");b.fillStyle="#8a3a3a",b.fillRect(0,0,384,256),b.fillStyle="#2f5a6a",b.fillRect(0,0,384,26),b.fillRect(0,230,384,26),b.fillStyle="#d8b878",b.fillRect(0,26,384,5),b.fillRect(0,225,384,5);for(let X=0;X<5;X++){const tt=44+X*74;b.beginPath(),b.moveTo(tt,128),b.lineTo(tt+26,92),b.lineTo(tt+52,128),b.lineTo(tt+26,164),b.closePath(),b.fill(),b.fillStyle="#8a3a3a",b.beginPath(),b.moveTo(tt+13,128),b.lineTo(tt+26,110),b.lineTo(tt+39,128),b.lineTo(tt+26,146),b.closePath(),b.fill(),b.fillStyle="#d8b878"}for(let X=0;X<2600;X++)b.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,b.fillRect(Math.random()*384,Math.random()*256,2,1);const O=new en(A);return O.colorSpace=ve,O})(),J0=new g(new F(5.4,.05,3.6),new Zt({map:k2,roughness:.95}));J0.position.set(0,.245,-2.4),i.add(J0);const j0=new g(new F(5.52,.03,3.72),wt(7286575));j0.position.set(0,.225,-2.4),i.add(j0);const rc=wt(15524038);[[0,z-.19,z*2,.06],[0,-z+.19,z*2,.06]].forEach(([A,b,O,X])=>{const tt=new g(new F(O,.14,X),rc);tt.position.set(A,.24,b),i.add(tt)}),[-1,1].forEach(A=>{const b=new g(new F(.06,.14,et-K-.4),rc);b.position.set(A*(z-.19),.24,oe),i.add(b)});const H2=wt(14272932);[-1,1].forEach(A=>{const b=new g(new F(.14,2.5,.6),H2);b.position.set(-z+.32,1.55,1.2+A*(rs/2+.28)),i.add(b)});const Ol=new g(new ot(.035,.035,rs+1.5,8),wt(7031342));Ol.rotation.x=Math.PI/2,Ol.position.set(-z+.32,2.88,1.2),i.add(Ol);const sr=new Yt;sr.position.set(0,0,-2.2);const Q0=nt(1.8,.08,.95,8017462);Q0.position.y=.44,sr.add(Q0),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([A,b])=>{const O=nt(.08,.42,.08,5914406);O.position.set(A,.21,b),sr.add(O)});const Bl=nt(.42,.05,.3,3829642);Bl.position.set(-.35,.5,.05),Bl.rotation.y=.2,sr.add(Bl);const tu=new g(new ot(.17,.1,.09,12),wt(13214812,{metalness:.6,roughness:.4}));tu.position.set(.4,.51,-.05),sr.add(tu),i.add(sr);const zl=K+.9,eu=u1(-z+.9,zl,2.1);eu.position.set(-z+.95,.2,zl),i.add(eu);const nu=new g(new ot(.42,.32,.62,12),wt(11036490));nu.position.set(-z+.95,.51,zl),i.add(nu);const sa=new Yt;sa.position.set(z-.55,0,-3.2),[-1.4,0,1.4].forEach(A=>{const b=nt(.35,2,.08,7031342);b.position.set(0,1,A),sa.add(b)}),[.6,1.2,1.8].forEach(A=>{const b=nt(.42,.07,3,8018488);b.position.set(0,A,0),sa.add(b)}),[3829642,9058890,14203e3,4880962].forEach((A,b)=>{const O=nt(.26,.3,.2,A);O.position.set(0,.78+b%2*.6,-1.2+b*.6),sa.add(O)}),i.add(sa);const iu=e(z-.55,-3.2);t(iu.x,iu.z,.5,3);const V2=8017203,oa=6045478,G2=(()=>{const A=document.createElement("canvas");A.width=256,A.height=256;const b=A.getContext("2d");b.fillStyle="#8a6238",b.fillRect(0,0,256,256);for(let X=0;X<90;X++){const tt=Math.random()*256;b.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,b.lineWidth=.6+Math.random()*1.6,b.beginPath(),b.moveTo(0,tt);for(let Tt=0;Tt<=256;Tt+=24)b.lineTo(Tt,tt+Math.sin(Tt*.03+X)*2.4);b.stroke()}for(let X=0;X<5;X++){const tt=Math.random()*256;b.strokeStyle="rgba(60,36,18,0.18)",b.lineWidth=2,b.beginPath(),b.moveTo(tt,0);for(let Tt=0;Tt<=256;Tt+=24)b.lineTo(tt+Math.sin(Tt*.04+X)*3,Tt);b.stroke()}const O=new en(A);return O.colorSpace=ve,O.wrapS=O.wrapT=$e,O})(),W2=new Zt({color:16777215,map:G2,roughness:.62}),ai=new Yt;ai.position.set(-z+1.1,0,1.2);const ac=new g(new F(1.18,.055,1.9),W2);ac.position.y=.76,ac.castShadow=!0,ac.receiveShadow=!0,ai.add(ac);const su=new g(new F(1.24,.03,1.96),wt(oa,{roughness:.7}));su.position.y=.727,ai.add(su);const ou=nt(.05,.11,1.86,oa);ou.position.set(.575,.665,0),ai.add(ou),[-1,1].forEach(A=>{const b=nt(1.14,.11,.05,oa);b.position.set(0,.665,A*.905),ai.add(b)});const ru=nt(.04,.15,.62,V2);ru.position.set(.6,.66,.34),ai.add(ru);const au=new g(new qt(.016,12,10),wt(11569982,{metalness:.72,roughness:.3}));au.position.set(.635,.66,.34),ai.add(au),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([A,b])=>{const O=nt(.065,.7,.065,oa);O.position.set(A,.35,b),ai.add(O);const X=nt(.085,.05,.085,oa);X.position.set(A,.025,b),ai.add(X)});const kl=nt(.24,.035,.32,9383724);kl.position.set(-.05,.805,-.52),kl.rotation.y=.18,ai.add(kl);const Hl=nt(.22,.03,.3,3099243);Hl.position.set(-.03,.838,-.5),Hl.rotation.y=-.12,ai.add(Hl);const cu=new g(new ot(.075,.09,.03,16),wt(11569982,{metalness:.7,roughness:.35}));cu.position.set(-.28,.8,.55),ai.add(cu);const lu=new g(new ot(.012,.014,.34,10),wt(11569982,{metalness:.7,roughness:.35}));lu.position.set(-.28,.98,.55),ai.add(lu);const Vl=new g(new Tn(.15,.16,18,1,!0),wt(3104082,{roughness:.8,side:Ce}));Vl.position.set(-.28,1.2,.55),Vl.rotation.x=Math.PI,ai.add(Vl),i.add(ai);const du=e(-z+1.1,1.2);t(du.x,du.z,1.3,2.1);const Ao=new Yt;Ao.position.set(-z+2.15,0,1.2),Ao.rotation.y=-Math.PI/2;const hu=nt(.44,.05,.42,7031342);hu.position.y=.45,Ao.add(hu),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([A,b])=>{const O=nt(.045,.45,.045,6045478);O.position.set(A,.225,b),Ao.add(O)}),[-1,1].forEach(A=>{const b=nt(.045,.55,.045,6045478);b.position.set(A*.19,.72,-.185),Ao.add(b)}),[.86,1.02].forEach((A,b)=>{const O=nt(.34,b===0?.09:.07,.03,7031342);O.position.set(0,A,-.185),Ao.add(O)}),i.add(Ao);const uu=e(-z+2.15,1.2);t(uu.x,uu.z,.6,.6);const Ro=new Yt;Ro.position.set(z-.66,0,1.9);const fu=11043663,pu=nt(.08,2.2,1.7,7032624);pu.position.set(.21,1.1,0),Ro.add(pu),[-1,1].forEach(A=>{const b=nt(.5,2.2,.06,fu);b.position.set(0,1.1,A*.82),Ro.add(b)}),[.04,2.16].forEach(A=>{const b=nt(.5,.08,1.7,fu);b.position.set(0,A,0),Ro.add(b)});const mu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let A=0;A<4;A++){const b=.42+A*.52,O=nt(.46,.05,1.6,9399362);O.position.set(0,b,0),Ro.add(O);let X=-.66,tt=0;for(;X<.6;){const Tt=.26+(A*7+tt*3)%5*.03,ie=.06+(A+tt)%3*.02,ne=nt(.26,Tt,ie,mu[(A*3+tt)%mu.length]);ne.position.set(-.07,b+.03+Tt/2,X+ie/2),Ro.add(ne),X+=ie+.02,tt+=1}}i.add(Ro);const gu=e(z-.66,1.9);t(gu.x,gu.z,.6,1.8);const Co=new Yt;Co.position.set(z-.95,.2,3.6);const _u=new g(new ot(.26,.19,.42,14),wt(11565650));_u.position.y=.21,Co.add(_u);const xu=new g(new ot(.28,.27,.06,14),wt(10250821));xu.position.y=.42,Co.add(xu);const vu=new g(new ot(.24,.24,.04,12),wt(4863526));vu.position.y=.43,Co.add(vu);const X2=[4156218,4880962,3498031],q2=new qt(1,8,6);for(let A=0;A<16;A++){const b=A/16*Math.PI*2+A%3*.2,O=.55+A*7%10/10*.75,X=new g(q2,wt(X2[A%3]));X.scale.set(.1,.03,.19),X.position.set(Math.cos(b)*(.1+A*3%7/20),O,Math.sin(b)*(.1+A*5%7/20)),X.rotation.set(.5*Math.sin(b),-b,.35),X.castShadow=!0,Co.add(X)}const wu=new g(new ot(.035,.05,.9,6),wt(5925690));wu.position.y=.85,Co.add(wu),i.add(Co);const qs=new Yt;qs.position.set(3.5,0,-1.4),qs.rotation.y=-1.9;const yu=nt(.95,.42,.9,3103338);yu.position.y=.46,qs.add(yu);const Gl=nt(.95,.85,.22,3103338);Gl.position.set(0,.92,-.36),Gl.rotation.x=-.1,qs.add(Gl),[-1,1].forEach(A=>{const b=nt(.18,.3,.9,3103338);b.position.set(A*.47,.66,0),qs.add(b)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([A,b])=>{const O=nt(.09,.26,.09,5914406);O.position.set(A,.13,b),qs.add(O)});const Wl=nt(.4,.4,.14,14203e3);Wl.position.set(.1,.78,-.18),Wl.rotation.z=.16,qs.add(Wl),i.add(qs);const Mu=e(3.5,-1.4);t(Mu.x,Mu.z,1,1);const or=new Yt;or.position.set(3.6,0,-2.6);const Su=new g(new ot(.38,.38,.06,16),wt(8215096));Su.position.y=.56,or.add(Su);const bu=new g(new ot(.06,.08,.56,10),wt(5914406));bu.position.y=.28,or.add(bu);const Eu=new g(new ot(.26,.3,.05,12),wt(5914406));Eu.position.y=.03,or.add(Eu);const Tu=new g(new ot(.07,.06,.11,10),wt(15261128));Tu.position.set(.12,.65,.05),or.add(Tu),i.add(or);const Au=new g(new ot(.22,.28,.06,12),wt(12163672,{metalness:.25,roughness:.55}));Au.position.set(2.9,.24,-4.9),i.add(Au);const Ru=new g(new ot(.04,.04,1.5,8),wt(12163672,{metalness:.25,roughness:.55}));Ru.position.set(2.9,1,-4.9),i.add(Ru);const Y2=wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Cu=new g(new ot(.27,.42,.36,24,1,!0),Y2);Cu.position.set(2.9,1.85,-4.9),i.add(Cu);const Xl=new g(new In(.27,.012,6,24),wt(12163672,{metalness:.25,roughness:.55}));Xl.rotation.x=Math.PI/2,Xl.position.set(2.9,2.03,-4.9),i.add(Xl);const ql=new g(new In(.42,.012,6,28),wt(12163672,{metalness:.25,roughness:.55}));ql.rotation.x=Math.PI/2,ql.position.set(2.9,1.67,-4.9),i.add(ql);const Pu=new g(new qt(.07,10,8),new Zt({color:16774096,emissive:16764810,emissiveIntensity:.85}));Pu.position.set(2.9,1.78,-4.9),i.add(Pu);const Iu=new Ae(16763274,9,9,2);Iu.position.set(2.9,1.8,-4.9),i.add(Iu);const as=new Yt,Yl=q-.62;as.position.set(0,Yl,-1.6);const cc=3813416,Lu=new g(new ot(.11,.14,.07,12),wt(cc));Lu.position.y=q-.16-Yl,as.add(Lu);const Du=new g(new ot(.028,.028,.42,8),wt(cc));Du.position.y=q-.36-Yl,as.add(Du);const Uu=new g(new ot(.135,.115,.2,16),wt(cc));Uu.position.y=0,as.add(Uu);const Nu=new g(new ot(.06,.1,.06,14),wt(cc));Nu.position.y=-.13,as.add(Nu);for(let A=0;A<4;A++){const b=A/4*Math.PI*2,O=nt(.24,.022,.05,4864556);O.position.set(Math.cos(b)*.2,-.04,Math.sin(b)*.2),O.rotation.y=-b,as.add(O);const X=nt(.86,.024,.2,8017462);X.position.set(Math.cos(b)*.66,-.04,Math.sin(b)*.66),X.rotation.y=-b,X.rotation.z=.08,as.add(X)}const $l=new g(new qt(.11,14,10),new Zt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));$l.position.y=-.2,$l.scale.set(1,.8,1),as.add($l),i.add(as);const Zl=new Ae(16768176,19,13,2);Zl.position.set(0,q-.5,.5),i.add(Zl);const Fu=new g(new ot(.3,.22,.14,12),wt(3813416));Fu.position.set(0,q-.55,.5),i.add(Fu);const ra=wt(15260866,{roughness:.92});[-1,1].forEach(A=>{const b=new g(new F(.14,.16,et-K-.1),ra);b.position.set(A*(z-.07),q-.22,oe),i.add(b)}),[K+.07,et-.07].forEach(A=>{const b=new g(new F(z*2-.1,.16,.14),ra);b.position.set(0,q-.22,A),i.add(b)});const Ou=new g(new ot(.42,.46,.06,20),ra);Ou.position.set(0,q-.145,.5),i.add(Ou);const Bu=(A,b,O)=>{const X=document.createElement("canvas");X.width=160,X.height=210;const tt=X.getContext("2d"),Tt=tt.createLinearGradient(0,0,0,150);Tt.addColorStop(0,A),Tt.addColorStop(1,b),tt.fillStyle=Tt,tt.fillRect(0,0,160,150),tt.fillStyle="rgba(255,238,200,0.85)",tt.beginPath(),tt.arc(104,96,15,0,Math.PI*2),tt.fill(),tt.fillStyle=O,tt.beginPath(),tt.moveTo(0,150),tt.bezierCurveTo(40,132,92,156,160,138),tt.lineTo(160,210),tt.lineTo(0,210),tt.closePath(),tt.fill(),tt.fillStyle="rgba(60,40,24,0.55)",tt.beginPath(),tt.moveTo(0,168),tt.bezierCurveTo(50,158,100,178,160,164),tt.lineTo(160,210),tt.lineTo(0,210),tt.closePath(),tt.fill(),tt.strokeStyle="rgba(48,32,20,0.8)",tt.lineWidth=3,tt.beginPath(),tt.moveTo(44,168),tt.quadraticCurveTo(40,140,46,122),tt.stroke(),tt.lineWidth=2;for(let ne=0;ne<6;ne++){const zt=-.35-ne*.42;tt.beginPath(),tt.moveTo(46,122),tt.quadraticCurveTo(46+Math.cos(zt)*16,122+Math.sin(zt)*16,46+Math.cos(zt)*26,122+Math.sin(zt)*26+7),tt.stroke()}const ie=new en(X);return ie.colorSpace=ve,ie};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([A,b,O,X,tt])=>{const Tt=.9*b,ie=1.18*b,ne=new g(new F(Tt,ie,.06),wt(11569982,{metalness:.45,roughness:.45}));ne.position.set(A,2.12,K+.21),i.add(ne);const zt=new g(new Se(Tt-.14,ie-.14),new Zt({map:Bu(O,X,tt),roughness:.9}));zt.position.set(A,2.12,K+.245),i.add(zt)});const Ss=7,cs=K-Ss,Fn=(K+cs)/2,Kl=new g(new F(z*2,.2,Ss),new Zt({map:Vt,roughness:.72}));Kl.position.set(0,.1,Fn),Kl.receiveShadow=!0,i.add(Kl);const zu=new g(new F(z*2+.4,.24,Ss),new Zt({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));zu.position.set(0,q,Fn),i.add(zu);const aa=q+.15,Ys=1.05;[-1,1].forEach(A=>{if(A<0){const O=new g(new F(Mt,aa,Ss),xe);O.position.set(A*z,aa/2,Fn),O.receiveShadow=!0,i.add(O);const X=new g(new F(Mt,Ys,Ss),xe);X.position.set(A*z,aa+Ys/2,Fn),X.receiveShadow=!0,i.add(X)}else{const O=new g(new F(Mt,ht,Ss),xe);O.position.set(A*z,ht/2,Fn),O.receiveShadow=!0,i.add(O)}const b=e(A*z,Fn);t(b.x,b.z,Mt+.1,Ss)});const Jl=new g(new F(z-.6,ht,Mt),xe);Jl.position.set((.6+z)/2,ht/2,cs),Jl.receiveShadow=!0,i.add(Jl);const jl=new g(new F(z+.6,aa+Ys,Mt),xe);jl.position.set((-z+.6)/2,(aa+Ys)/2,cs),jl.receiveShadow=!0,i.add(jl);const ku=e(0,cs);if(t(ku.x,ku.z,z*2,Mt+.1),[[0,K-.19,z*2,.06],[0,cs+.19,z*2,.06]].forEach(([A,b,O,X])=>{const tt=new g(new F(O,.14,X),rc);tt.position.set(A,.07,b),i.add(tt)}),[-1,1].forEach(A=>{const b=new g(new F(.06,.14,Ss),rc);b.position.set(A*(z-.19),.07,Fn),i.add(b)}),n){const A=e(-z,cs),b=e(z,K);n(Math.min(A.x,b.x),Math.max(A.x,b.x),Math.min(A.z,b.z),Math.max(A.z,b.z),3.9)}const Hu=7031342,Ni=new Yt;Ni.position.set(-4.4,0,Fn-.6);const Vu=nt(2,.34,2.3,Hu);Vu.position.y=.2,Ni.add(Vu);const Gu=nt(2.14,1.05,.12,Hu);Gu.position.set(0,.75,-1.16),Ni.add(Gu);const Wu=nt(1.9,.24,2.16,15919832);Wu.position.y=.48,Ni.add(Wu);const Xu=nt(2.02,.2,1.62,13208163);Xu.position.set(0,.62,.34),Ni.add(Xu);const qu=nt(2.02,.3,.06,12089941);qu.position.set(0,.52,1.16),Ni.add(qu);const Yu=nt(1.98,.1,.34,16249316);Yu.position.set(0,.73,-.5),Ni.add(Yu);const $u=nt(2.04,.08,.5,3104090);$u.position.set(0,.73,.86),Ni.add($u),[-.46,.46].forEach(A=>{const b=nt(.8,.22,.44,16249316);b.position.set(A,.74,-.92),b.rotation.x=-.3,Ni.add(b)});const Ql=nt(.52,.3,.14,11891279);Ql.position.set(.02,.79,-.62),Ql.rotation.x=-.22,Ni.add(Ql),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([A,b])=>{const O=nt(.12,.2,.12,4862496);O.position.set(A,.1,b),Ni.add(O)}),i.add(Ni);const Zu=e(-4.4,Fn-.6);t(Zu.x,Zu.z,2.1,2.4);const $2=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([A,b])=>{const O=nt(.48,.52,.42,$2);O.position.set(A,.26,b),i.add(O);const X=new g(new qt(.025,8,6),wt(12163672,{metalness:.3,roughness:.5}));X.position.set(A,.34,b+.22),i.add(X);const tt=new g(new ot(.09,.11,.04,12),wt(12163672,{metalness:.3,roughness:.5}));tt.position.set(A,.54,b),i.add(tt);const Tt=new g(new ot(.018,.018,.26,8),wt(12163672,{metalness:.3,roughness:.5}));Tt.position.set(A,.68,b),i.add(Tt);const ie=new g(new ot(.13,.17,.18,16,1,!0),wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.25,roughness:.95}));ie.position.set(A,.86,b),i.add(ie);const ne=e(A,b);t(ne.x,ne.z,.5,.45)});const rr=new Yt;rr.position.set(-z+.42,0,Fn-1.6);const Ku=nt(.72,2.3,2.2,9069112);Ku.position.y=1.15,rr.add(Ku),[-.54,.54].forEach(A=>{const b=nt(.06,2.14,1,10252352);b.position.set(.38,1.15,A),rr.add(b);const O=new g(new ot(.016,.016,.16,8),wt(12163672,{metalness:.5,roughness:.4}));O.position.set(.44,1.15,A+(A<0?.42:-.42)),rr.add(O)});const Ju=nt(.8,.06,2.26,8017203);Ju.position.y=2.33,rr.add(Ju),i.add(rr);const ju=e(-z+.42,Fn-1.6);t(ju.x,ju.z,.8,2.3);const Qu=new g(new F(3.4,.03,3),new Zt({color:9067082,roughness:.95}));Qu.position.set(-4.4,.225,Fn-.4),i.add(Qu);const tf=nt(1.5,.36,.46,7031342);tf.position.set(-4.4,.34,Fn+1.15),i.add(tf);const ef=new Ae(16768176,13,11,2);ef.position.set(-4.4,q-.6,Fn-.4),i.add(ef);const nf=new g(new ot(.02,.02,.5,6),wt(3813416));nf.position.set(-4.4,q-.3,Fn-.4),i.add(nf);const sf=new g(new ot(.24,.3,.26,18,1,!0),wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.3,roughness:.95}));sf.position.set(-4.4,q-.62,Fn-.4),i.add(sf),[-1,1].forEach(A=>{const b=new g(new F(.14,.16,Ss-.1),ra);b.position.set(A*(z-.07),q-.22,Fn),i.add(b)}),[cs+.07,K-.07].forEach(A=>{const b=new g(new F(z*2-.1,.16,.14),ra);b.position.set(0,q-.22,A),i.add(b)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([A,b,O,X,tt])=>{const Tt=.9*b,ie=1.18*b,ne=new g(new F(Tt,ie,.06),wt(11569982,{metalness:.45,roughness:.45}));ne.position.set(A,2.05,cs+.21),i.add(ne);const zt=new g(new Se(Tt-.14,ie-.14),new Zt({map:Bu(O,X,tt),roughness:.9}));zt.position.set(A,2.05,cs+.245),i.add(zt)});const ar=.6,cr=z,of=cs,rf=K,ls=(ar+cr)/2,je=(of+rf)/2,ca=je-.2,la=1.15;{const A=ca-la/2,b=ca+la/2;for(const[Tt,ie]of[[of,A],[b,rf]]){const ne=ie-Tt,zt=new g(new F(Mt,ht,ne),xe);zt.position.set(ar,ht/2,(Tt+ie)/2),zt.receiveShadow=!0,i.add(zt);const he=e(ar,(Tt+ie)/2);t(he.x,he.z,Mt+.1,ne)}const O=new g(new F(Mt,ht-2.3,la),xe);O.position.set(ar,(ht+2.3)/2,ca),O.receiveShadow=!0,i.add(O);const X=wt(13349261,{roughness:.95});[-1,1].forEach(Tt=>{const ie=new g(new F(Mt+.04,2.3,.05),X);ie.position.set(ar,1.15,ca+Tt*(la/2-.025)),i.add(ie)});const tt=new g(new F(Mt+.04,.05,la),X);tt.position.set(ar,2.275,ca),i.add(tt)}const af=wt(8215100,{roughness:.7}),Z2=wt(14275268,{roughness:.5}),K2=wt(15393750,{roughness:.45}),bi=cr-.35,td=new g(new F(.6,.82,4.4),af);td.position.set(bi,.41,je-.3),td.castShadow=!0,i.add(td);const ed=new g(new F(.66,.06,4.5),Z2);ed.position.set(bi,.85,je-.3),ed.receiveShadow=!0,i.add(ed);const cf=new g(new F(.04,.55,4.4),K2);cf.position.set(cr-.08,1.16,je-.3),i.add(cf);{const A=e(bi,je-.3);t(A.x,A.z,.7,4.5)}for(let A=0;A<5;A++){const b=je-2.4+A*.9,O=new g(new F(.03,.72,.8),wt(9069892,{roughness:.6}));O.position.set(bi-.31,.43,b),i.add(O);const X=new g(new F(.03,.03,.12),wt(4011568,{metalness:.5,roughness:.4}));X.position.set(bi-.34,.62,b+.3),i.add(X)}const lf=new g(new F(.42,.04,.5),wt(12172994,{metalness:.6,roughness:.35}));lf.position.set(bi,.83,je-1.5),i.add(lf);const df=new g(new ot(.018,.018,.26,8),wt(13225682,{metalness:.7,roughness:.3}));df.position.set(cr-.2,.98,je-1.5),i.add(df);const hf=new g(new F(.55,.04,.55),wt(3025962,{roughness:.4}));hf.position.set(bi,.88,je+.7),i.add(hf);for(const[A,b]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const O=new g(new ot(.075,.075,.015,12),wt(1776153,{roughness:.5}));O.position.set(bi+A,.905,je+.7+b),i.add(O)}const uf=new g(new F(.5,.16,.62),wt(13159632,{metalness:.5,roughness:.4}));uf.position.set(bi,1.9,je+.7),i.add(uf);const ff=new g(new F(.24,.55,.24),wt(13159632,{metalness:.5,roughness:.4}));ff.position.set(bi,2.25,je+.7),i.add(ff);const nd=new g(new F(.34,.72,1.9),af);nd.position.set(cr-.2,1.85,je-1.9),nd.castShadow=!0,i.add(nd);for(let A=0;A<2;A++){const b=new g(new F(.03,.62,.9),wt(9069892,{roughness:.6}));b.position.set(cr-.38,1.85,je-2.35+A*.92),i.add(b)}const id=new g(new F(.72,1.75,.72),wt(14673126,{roughness:.35,metalness:.25}));id.position.set(bi,.88,je+1.35),id.castShadow=!0,i.add(id);const pf=new g(new F(.74,.02,.74),wt(11120820,{metalness:.4,roughness:.4}));pf.position.set(bi,1.12,je+1.35),i.add(pf);{const A=e(bi,je+1.35);t(A.x,A.z,.8,.8)}const sd=new g(new F(1.05,.06,.85),wt(9135168,{roughness:.55}));sd.position.set(ls-.5,.74,je-.2),sd.castShadow=!0,i.add(sd);for(const[A,b]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const O=new g(new F(.06,.72,.06),wt(7294771,{roughness:.6}));O.position.set(ls-.5+A,.36,je-.2+b),i.add(O)}{const A=e(ls-.5,je-.2);t(A.x,A.z,1.1,.9)}[-1,1].forEach(A=>{const b=new g(new F(.42,.05,.42),wt(10122576,{roughness:.6}));b.position.set(ls-.5,.45,je-.2+A*.72),i.add(b);const O=new g(new F(.42,.45,.05),wt(10122576,{roughness:.6}));O.position.set(ls-.5,.68,je-.2+A*.93),i.add(O),[-1,1].forEach(X=>{const tt=new g(new F(.04,.44,.04),wt(7294771,{roughness:.6}));tt.position.set(ls-.5+X*.18,.22,je-.2+A*.72),i.add(tt)})}),[-.55,.35].forEach(A=>{const b=new g(new ot(.008,.008,.5,6),wt(2827808));b.position.set(ls-.5+A,q-.35,je-.2),i.add(b);const O=new g(new Tn(.14,.16,12,1,!0),wt(12083514,{roughness:.6,side:Ce}));O.position.set(ls-.5+A,q-.62,je-.2),i.add(O);const X=new g(new qt(.045,10,8),new Zt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));X.position.set(ls-.5+A,q-.68,je-.2),i.add(X)});const mf=new Ae(16768176,10,8,2);mf.position.set(ls-.3,q-.75,je-.2),i.add(mf);const Po=-2.6,da=.6,ds=-9.8,lr=-7,od=(Po+da)/2,ha=(ds+lr)/2,rd=15002087,gf=d1(6,6,"rgb(226,232,230)","#b9c2c0",8);gf.repeat.set((da-Po)/1.2,(lr-ds)/1.2);const ad=new g(new F(da-Po,.02,lr-ds),new Zt({map:gf,roughness:.55}));ad.position.set(od,.215,ha),ad.receiveShadow=!0,i.add(ad);const _f=nt(.1,q,lr-ds,rd);_f.position.set(Po-.05,q/2,ha),i.add(_f);const lc=.9,dc=-.6;[[Po,dc-lc/2],[dc+lc/2,da]].forEach(([A,b])=>{const O=nt(b-A,q,.1,rd);O.position.set((A+b)/2,q/2,ds-.05),i.add(O);const X=e((A+b)/2,ds-.05);t(X.x,X.z,b-A,.2)});const xf=nt(lc,q-2.1,.1,rd);xf.position.set(dc,2.1+(q-2.1)/2,ds-.05),i.add(xf),[-1,1].forEach(A=>{const b=nt(.07,2.1,.15,15262422);b.position.set(dc+A*(lc/2),1.05,ds-.05),i.add(b)});const vf=e(Po-.05,ha);t(vf.x,vf.z,.2,lr-ds),n(Po,da,ds,lr,q);const cd=16250867,wf=nt(.26,.36,.4,cd);wf.position.set(.36,.3,-8.9),i.add(wf);const yf=nt(.36,.14,.44,cd);yf.position.set(.34,.47,-8.9),i.add(yf);const Mf=nt(.4,.05,.46,16777215);Mf.position.set(.34,.56,-8.9),i.add(Mf);const Sf=nt(.16,.52,.42,cd);Sf.position.set(.52,.62,-8.9),i.add(Sf);const bf=nt(.2,.04,.44,15526628);bf.position.set(.52,.9,-8.9),i.add(bf);const Ef=nt(.62,.48,.42,9069112);Ef.position.set(-1.9,.52,-9.55),i.add(Ef);const Tf=nt(.68,.06,.46,15921386);Tf.position.set(-1.9,.79,-9.55),i.add(Tf);const Af=nt(.44,.1,.3,16777215);Af.position.set(-1.9,.87,-9.55),i.add(Af);const Rf=new g(new ot(.022,.022,.22,10),wt(13159630,{metalness:.8,roughness:.25}));Rf.position.set(-1.9,1,-9.72),i.add(Rf);const Cf=nt(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Cf.position.set(-1.9,1.11,-9.64),i.add(Cf);const Pf=nt(.62,.82,.04,14149354,{metalness:.9,roughness:.08});Pf.position.set(-1.9,1.78,-9.76),i.add(Pf);const If=nt(.7,.9,.03,12559484);If.position.set(-1.9,1.78,-9.79),i.add(If);const Lf=nt(1.1,.08,1,15659762);Lf.position.set(-2.05,.18,-7.5),i.add(Lf);const Df=nt(.03,1.9,1,13360352);Df.position.set(-2.56,1.35,-7.5),i.add(Df);const Uf=new g(new F(.04,1.9,1),na);Uf.position.set(-1.5,1.15,-7.5),i.add(Uf);const Nf=new g(new F(1.1,1.9,.04),na);Nf.position.set(-2.05,1.15,-8),i.add(Nf);const Ff=nt(.3,.04,.04,13159630,{metalness:.8,roughness:.25});Ff.position.set(-2.42,2.1,-7.5),i.add(Ff);const Of=new g(new ot(.09,.07,.06,14),wt(13159630,{metalness:.8,roughness:.25}));Of.position.set(-2.28,2.06,-7.5),i.add(Of);const ld=new g(new ot(.018,.018,.6,8),wt(13159630,{metalness:.8,roughness:.25}));ld.rotation.x=Math.PI/2,ld.position.set(-2.5,1.35,-8.9),i.add(ld),[10467504,14205864].forEach((A,b)=>{const O=nt(.08,.5,.22,A);O.position.set(-2.5,1.1,-8.72-b*.26),i.add(O)});const Bf=new g(new ot(.22,.22,.05,16),wt(16643810,{emissive:16773840,emissiveIntensity:.5}));Bf.position.set(od,q-.04,ha),i.add(Bf);const zf=new Ae(15397631,7,6,2);zf.position.set(od,q-.35,ha),i.add(zf),G0(1,Fn+2,2.2,1.5,1.95),G0(-1,je+2.65,1.4,1.4,1.95);const We=q+.15,bs=9.05,kf=7031342,dd=14,hd=(We-.2)/dd,ud=(Re-Ge)/dd;for(let A=0;A<dd;A++){const b=Re-ud*(A+.5),O=.2+hd*(A+1),X=nt(1.5,.06,ud+.04,kf);X.position.set(be+.75,O,b),i.add(X);const tt=nt(1.5,hd,.04,5913894);tt.position.set(be+.75,O-hd/2,b+ud/2),i.add(tt)}const fd=nt(.08,.22,Re-Ge,5913894);fd.position.set(be+.04,We/2+.1,(Re+Ge)/2),fd.rotation.x=0,i.add(fd);for(let A=0;A<=4;A++){const b=A/4,O=Re-(Re-Ge)*b,X=.2+(We-.2)*b,tt=nt(.05,.95,.05,kf);tt.position.set(be+1.46,X+.5,O),i.add(tt)}const pd=nt(.05,.05,Math.hypot(Re-Ge,We-.2),9069112);pd.position.set(be+1.46,We/2+.95,(Re+Ge)/2),pd.rotation.x=Math.atan2(We-.2,Re-Ge),i.add(pd);const md=nt(z*2,.3,7,13216124);md.position.set(0,We-.15,-10.5),md.receiveShadow=!0,i.add(md);const Hf=nt(2,.3,.9,13216124);Hf.position.set(be+.75,We-.15,-6.75),i.add(Hf),n(-z,z,-14,-7,bs);const ci=.6,Es=z,ua=-14,gd=-7,hc=15260868,Vf=nt(Es-7.5,bs-We,.12,hc);Vf.position.set((7.5+Es)/2,(We+bs)/2,gd),i.add(Vf);const Gf=nt(6.5-ci,bs-We,.12,hc);Gf.position.set((ci+6.5)/2,(We+bs)/2,gd),i.add(Gf);const Wf=nt(1,bs-7,.12,hc);Wf.position.set(7,7+(bs-7)/2,gd),i.add(Wf);const Xf=nt(.12,bs-We,7,hc);Xf.position.set(ci,(We+bs)/2,-10.5),i.add(Xf);const qf=new g(new F(Es-ci,.06,7),new Zt({map:Vt,roughness:.75}));qf.position.set((ci+Es)/2,We+.03,-10.5),i.add(qf);const fa=1.9,pa=1.5,ma=6,Yf=new g(new Se(fa,pa),new kt({map:Ul}));Yf.position.set((ci+Es)/2+.6,ma,ua+.22),i.add(Yf);const $f=new g(new F(fa,pa,.05),na);$f.position.set((ci+Es)/2+.6,ma,ua+.26),i.add($f),[[-1,0],[1,0]].forEach(([A])=>{const b=nt(.1,pa+.2,.12,12559484);b.position.set((ci+Es)/2+.6+A*(fa/2+.05),ma,ua+.3),i.add(b)}),[[0,-1],[0,1]].forEach(([,A])=>{const b=nt(fa+.3,.1,.12,12559484);b.position.set((ci+Es)/2+.6,ma+A*(pa/2+.05),ua+.3),i.add(b)});const Zf=nt(fa+.3,.08,.26,15919314);Zf.position.set((ci+Es)/2+.6,ma-pa/2-.05,ua+.32),i.add(Zf);const Ue=new Yt;Ue.position.y=We+.06,i.add(Ue);const Io=new Yt;Io.position.set(6.4,0,-12.6);const Kf=nt(1.25,.3,2.1,9069112);Kf.position.y=.18,Io.add(Kf);const Jf=nt(1.15,.22,1.98,16249316);Jf.position.y=.44,Io.add(Jf);const jf=nt(1.2,.14,1.5,14196904);jf.position.set(0,.55,.2),Io.add(jf);const _d=nt(.7,.16,.36,16644334);_d.position.set(0,.6,-.78),_d.rotation.x=-.25,Io.add(_d);const Qf=nt(1.35,.9,.1,9069112);Qf.position.set(0,.6,-1.05),Io.add(Qf),Ue.add(Io);const tp=nt(1.5,.06,.6,8017203);tp.position.set(2,.75,-13.55),Ue.add(tp),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([A,b])=>{const O=nt(.07,.72,.07,5913894);O.position.set(2+A,.38,-13.55+b),Ue.add(O)});const ep=nt(.46,.06,.46,10252352);ep.position.set(2,.46,-12.9),Ue.add(ep);const np=nt(.46,.5,.06,10252352);np.position.set(2,.72,-12.68),Ue.add(np);const ip=nt(1.1,2,.6,10252352);ip.position.set(1.3,1,-7.6),Ue.add(ip);const sp=nt(2.4,.03,1.8,12160378);sp.position.set(4.4,.03,-10.6),Ue.add(sp);const xd=nt(.6,.14,.32,15984342);xd.position.set(.1,.58,-.72),xd.rotation.x=-.22,Ue.add(xd);const op=nt(1.24,.1,.42,3104090);op.position.set(6.4,.62,-11.75),Ue.add(op);const rp=nt(1.28,.12,2.12,8017203);rp.position.set(6.4,.09,-12.6),Ue.add(rp);const ap=nt(.44,.5,.44,9069112);ap.position.set(7.6,.25,-11.9),Ue.add(ap);const cp=new g(new ot(.06,.08,.2,10),wt(12559484,{metalness:.3,roughness:.5}));cp.position.set(7.6,.6,-11.9),Ue.add(cp);const lp=new g(new ot(.13,.16,.18,14,1,!0),wt(16179900,{side:Ce,emissive:16764820,emissiveIntensity:.55}));lp.position.set(7.6,.8,-11.9),Ue.add(lp),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([A,b])=>{const O=nt(.045,.44,.045,5913894);O.position.set(2+A,.22,-12.9+b),Ue.add(O)});const dp=new g(new ot(.07,.09,.05,12),wt(3104090));dp.position.set(1.45,.8,-13.6),Ue.add(dp);const hp=new g(new ot(.018,.018,.42,8),wt(3104090));hp.position.set(1.45,1,-13.6),Ue.add(hp);const vd=new g(new Tn(.12,.16,12,1,!0),wt(3104090,{side:Ce}));vd.position.set(1.45,1.2,-13.55),vd.rotation.x=.5,Ue.add(vd),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([A,b],O)=>{const X=nt(.24,.045,.17,A);X.position.set(2.35,.79+b+O*.045,-13.62),Ue.add(X)});const up=new g(new ot(.045,.04,.11,10),wt(12601404));up.position.set(2.62,.83,-13.45),Ue.add(up);const wd=nt(.22,.02,.28,15919314);wd.position.set(1.95,.79,-13.35),wd.rotation.y=.2,Ue.add(wd),[-1,1].forEach(A=>{const b=nt(.52,1.9,.03,9069112);b.position.set(1.3+A*.28,1,-7.6+.31),Ue.add(b);const O=new g(new qt(.035,8,6),wt(12163672,{metalness:.3,roughness:.5}));O.position.set(1.3+A*.06,1,-7.6+.35),Ue.add(O)});const fp=nt(.22,.04,1.3,9069112);fp.position.set(.74,1.5,-10.4),Ue.add(fp);const pp=nt(.22,.04,1.3,9069112);pp.position.set(.74,2.05,-10.4),Ue.add(pp),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((A,b)=>{const O=.2+b%3*.05,X=nt(.16,O,.055,A);X.position.set(.74,1.52+O/2,-10.95+b*.16),Ue.add(X)}),[4020843,9259580,13216124].forEach((A,b)=>{const O=nt(.15,.18,.05,A);O.position.set(.74,2.07+.09,-10.2+b*.15),Ue.add(O)});const mp=nt(.03,.82,.62,15919314);mp.position.set(.68,2.5,-8.9),Ue.add(mp);const gp=nt(.02,.62,.44,12601404);gp.position.set(.7,2.5,-8.9),Ue.add(gp),[-1,1].forEach(A=>{const b=nt(.34,1.9,.06,15919314);b.position.set(5.4+A*1.02,5.9,-13.72),Ue.add(b)});const _p=nt(2.7,.05,.05,5913894);_p.position.set(5.4,6.88,-13.72),Ue.add(_p);const xp=new g(new ot(.2,.17,.26,12),wt(11896666,{roughness:.98}));xp.position.set(2.4,.13,-7.9),Ue.add(xp);const vp=new Ae(16770752,9,8,2);vp.position.set(4.4,7.9,-10.5),i.add(vp);const wp=new g(new ot(.22,.28,.24,16,1,!0),wt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.3,roughness:.95}));wp.position.set(4.4,8.05,-10.5),i.add(wp);const yp=new g(new ot(.015,.015,.9,6),wt(3813416));yp.position.set(4.4,8.6,-10.5),i.add(yp);const Mp=d1(7,7,"rgb(206,168,124)","#9c7a52",12);Mp.repeat.set((ci-$t)/2.1,(de-ee)/2.1);const yd=new g(new F(ci-$t-.1,.04,de-ee-.1),new Zt({map:Mp,roughness:.8}));yd.position.set(($t+ci)/2,We+.02,(ee+de)/2),yd.receiveShadow=!0,i.add(yd);const Sp=(A,b,O,X)=>{const tt=nt(A,.08,b,15259828);tt.position.set(O,We+Ys+.04,X),i.add(tt)};Sp(.5,de-ee,$t+.08,(ee+de)/2),Sp(ci-$t,.5,($t+ci)/2,ee+.08),[[-5.6,-9],[-4.4,-9]].forEach(([A,b])=>{const O=nt(.6,.08,.6,10252352);O.position.set(A,We+.46,b),i.add(O);const X=nt(.52,.06,.52,9259580);X.position.set(A,We+.52,b),i.add(X);const tt=nt(.6,.5,.07,10252352);tt.position.set(A,We+.72,b-.3),i.add(tt),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([Tt,ie])=>{const ne=nt(.05,.46,.05,5913894);ne.position.set(A+Tt,We+.23,b+ie),i.add(ne)})});const bp=new g(new ot(.34,.34,.05,18),wt(10252352));bp.position.set(-5,We+.56,-9.9),i.add(bp);const Ep=new g(new ot(.05,.09,.55,10),wt(5913894));Ep.position.set(-5,We+.28,-9.9),i.add(Ep);const Tp=new g(new ot(.05,.04,.09,12),wt(15919314));Tp.position.set(-4.9,We+.63,-9.85),i.add(Tp);const Ap=new g(new ot(.3,.23,.44,14),wt(11891279));Ap.position.set(-7,We+.22,-13.2),i.add(Ap);const Rp=new g(new ot(.045,.06,.7,8),wt(7031342));Rp.position.set(-7,We+.78,-13.2),i.add(Rp);for(let A=0;A<7;A++){const b=A*.9,O=nt(.46,.05,.16,5208646);O.position.set(-7+Math.cos(b)*.2,We+1.06+A%3*.12,-13.2+Math.sin(b)*.2),O.rotation.y=b,O.rotation.z=.35,i.add(O)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([A,b])=>{const O=new g(new ot(.15,.11,.24,12),wt(11891279));O.position.set(A,We+Ys+.12,b),i.add(O);const X=new g(new qt(.18,10,8),wt(5208646));X.position.set(A,We+Ys+.34,b),i.add(X);for(let tt=0;tt<4;tt++){const Tt=new g(new qt(.045,6,5),wt(12601404));Tt.position.set(A+Math.cos(tt*1.6)*.12,We+Ys+.4+tt%2*.06,b+Math.sin(tt*1.6)*.12),i.add(Tt)}});const uc=(bt.x0+bt.x1)/2,hs=et-.1,J2=(()=>{const A=document.createElement("canvas");A.width=128,A.height=256;const b=A.getContext("2d");b.fillStyle="#8d4a3c",b.fillRect(0,0,128,256);for(let X=0;X<256;X+=32)b.fillStyle="rgba(232,214,180,0.85)",b.fillRect(10,X+6,108,5),b.fillStyle="rgba(46,74,72,0.8)",b.fillRect(10,X+17,108,4);b.strokeStyle="rgba(240,226,196,0.9)",b.lineWidth=5,b.strokeRect(6,6,116,244);const O=new en(A);return O.colorSpace=ve,O})(),Cp=new g(new F(1.6,.05,3.4),new Zt({map:J2,roughness:.96}));Cp.position.set(uc,.245,hs-1.9),i.add(Cp);const $s=-z+.42,us=hs-3.3,Pp=nt(.4,.07,1.7,8215096);Pp.position.set($s,.86,us),i.add(Pp),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([A,b])=>{const O=nt(.07,.83,.07,5913894);O.position.set($s+A*.14,.415,us+b),i.add(O)});const Ip=nt(.34,.05,1.5,8215096);Ip.position.set($s,.3,us),i.add(Ip);const Lp=new g(new ot(.19,.16,.24,12),wt(11896666,{roughness:.98}));Lp.position.set($s,.45,us-.45),i.add(Lp);const Dp=new g(new qt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),wt(10465448,{roughness:.4}));Dp.position.set($s,.97,us+.5),i.add(Dp);const Up=new g(new ot(.08,.11,.3,12),wt(12559484,{metalness:.3,roughness:.5}));Up.position.set($s,1.05,us-.3),i.add(Up);const Np=new g(new ot(.17,.21,.24,14,1,!0),wt(15918278,{side:Ce,emissive:16767392,emissiveIntensity:.25}));Np.position.set($s,1.32,us-.3),i.add(Np);const Fp=e($s,us);t(Fp.x,Fp.z,.5,1.8);const Op=nt(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});Op.position.set(-z+.2,1.85,us),i.add(Op);const Bp=nt(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});Bp.position.set(-z+.18,1.85,us),i.add(Bp);const fc=bt.x1+1,zp=nt(1.2,.09,.4,10252352);zp.position.set(fc,.44,hs-.28),i.add(zp),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([A,b])=>{const O=nt(.07,.42,.07,5913894);O.position.set(fc+A,.21,hs-.28+b*.13),i.add(O)}),[[-.22,7031342],[.16,7031342]].forEach(([A,b])=>{const O=nt(.12,.03,.3,b);O.position.set(fc+A,.24,hs-.3),i.add(O)});const kp=e(fc,hs-.28);t(kp.x,kp.z,1.3,.5);const ga=-z+.6,_a=hs-.7,Hp=new g(new ot(.055,.065,1.78,10),wt(4862240));Hp.position.set(ga,.89,_a),i.add(Hp);const Vp=new g(new ot(.22,.24,.05,14),wt(4862240));Vp.position.set(ga,.03,_a),i.add(Vp);for(let A=0;A<4;A++){const b=A/4*Math.PI*2,O=nt(.07,.07,.3,4862240);O.position.set(ga+Math.cos(b)*.13,1.62,_a+Math.sin(b)*.13),O.rotation.y=-b,i.add(O)}const Gp=nt(.16,.72,.05,9259580);Gp.position.set(ga+.24,1.28,_a+.04),i.add(Gp);const Wp=e(ga,_a);t(Wp.x,Wp.z,.5,.5);const Xp=new Ae(16766882,16,9,2);Xp.position.set(uc,q-.7,hs-1.7),i.add(Xp);const qp=new g(new ot(.014,.014,.55,6),wt(3813416));qp.position.set(uc,q-.28,hs-1.7),i.add(qp);const Yp=new g(new ot(.13,.2,.2,14,1,!0),wt(15918278,{side:Ce,emissive:16767392,emissiveIntensity:.5}));Yp.position.set(uc,q-.62,hs-1.7),i.add(Yp),i.updateMatrixWorld(!0);const j2=new Fe().copy(i.matrixWorld).invert(),xa=new Map,$p=[];i.traverse(A=>{if(!A.isMesh||!A.geometry||A.userData.keepMesh)return;const b=A.material;if(!b||Array.isArray(b)||b.map||b.transparent||b.uniforms||!A.geometry.getAttribute("uv")||!A.geometry.getAttribute("normal"))return;xa.has(b.uuid)||xa.set(b.uuid,{mat:b,geos:[],meshes:[]});const O=A.geometry.clone();O.applyMatrix4(new Fe().multiplyMatrices(j2,A.matrixWorld)),xa.get(b.uuid).geos.push(O),xa.get(b.uuid).meshes.push(A)});let Zp=0;return xa.forEach(({mat:A,geos:b,meshes:O})=>{if(b.length<2){b.forEach(Tt=>Tt.dispose());return}const X=vl(b,!1);if(b.forEach(Tt=>Tt.dispose()),!X)return;const tt=new g(X,A);tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt),Zp+=O.length,O.forEach(Tt=>$p.push(Tt))}),$p.forEach(A=>{A.parent&&A.parent.remove(A)}),i.userData.mergedFrom=Zp,{fan:as,roomLight:Zl}}const mi=new Map,f1='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function sc(i,t){const e=new en(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=$e,e.repeat.set(t[0],t[1])),e}function b2(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(mi.has(a))return mi.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${f1}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${f1}`;l.fillText(i,e/2,n/2+n*.04);const u=sc(c);return mi.set(a,u),u}function zS(){const i="sand";if(mi.has(i))return mi.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=sc(t,[40,40]);return mi.set(i,n),n}function p1(){const i="stone";if(mi.has(i))return mi.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=sc(t,[1,1]);return n.wrapS=n.wrapT=$e,mi.set(i,n),n}function m1(i="plain"){const t=`sidewin-${i}`;if(mi.has(t))return mi.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,x=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=sc(s);return mi.set(t,h),h}function dh(){const i="plaster";if(mi.has(i))return mi.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=sc(e,[1,1]);return o.wrapS=o.wrapT=$e,mi.set(i,o),o}const kS={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},HS={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},g1=1,ol=.15,Wo=.22,qc=.8/(1-ol-Wo),Ho=3.8,_1=3.1,x1=3,v1={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},VS={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},w1=.46,GS=.86,WS=new ja;let rl=0,U0;const XS=new Promise(i=>{U0=i});function Ua(i,t){rl+=1;const e=WS.load(i,()=>{rl-=1,t&&t(e),rl===0&&U0()});return e.colorSpace=ve,e.anisotropy=4,e}const hh=new Map;function He(i,t={}){const e=i+JSON.stringify(t);return hh.has(e)||hh.set(e,new Zt({color:i,roughness:.9,metalness:0,...t})),hh.get(e)}function ce(i,t,e,n,s){return new g(new F(i,t,e),He(n,s))}const zi={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},y1={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:zi.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function M1(i,t=6,e=1.5,n={}){const s=b2(i,n);return new g(new Se(t,e),new kt({map:s,toneMapped:!1}))}function qS(i=5){const t=new Yt,e=new g(new ot(.16,.26,i,6),He(10122576));e.position.y=i/2,t.add(e);const n=He(6261317,{side:Ce});for(let s=0;s<6;s++){const o=new g(new Tn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function YS(){const i=new Yt,t=He(3354682),e=new g(new ot(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new ot(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new ot(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new ot(.075,.105,.2,6),new Zt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new si(1.5,18),new kt({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new Tn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new qt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function $S(i){const t=[],e=[],n=(E,Q,J,Z,at)=>e.push({minX:E,maxX:Q,minZ:J,maxZ:Z,ceilY:at}),s=[],o=new Map,r=[],a=new g(new Se(900,900),new Zt({color:zi.sand,map:zS(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(E,Q,J,Z)=>{t.push({minX:E-J/2,maxX:E+J/2,minZ:Q-Z/2,maxZ:Q+Z/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:zi.wall,kind:"generic"},f=(E,Q)=>Q.slot||(Q.h>0&&E.facade?Math.min(Q.h,Ho)*qc:Q.w),x=[],y=[],p=[];vo.forEach((E,Q)=>{const J=y1[E.id]||u,Z={pl:E,cf:J,w:f(E,J)};J.h>0?(Q%2===0?x:y).push(Z):p.push(Z)});const m=new Map,M=[];let v=0,S=0;function L(E,Q){let Z=-(E.reduce((at,mt)=>at+mt.w,0)+h*Math.max(0,E.length-1))/2;v=Math.min(v,Z);for(const at of E){const mt=Z+at.w/2,St=Q===0?-1:1;m.set(at.pl.id,{x:mt,z:St*(l+d+(at.cf.setback||0)+at.cf.d/2),facing:Q}),Z+=at.w+h,S=Math.max(S,Z)}}L(x,Math.PI),L(y,0),p.forEach((E,Q)=>{const J=Q%2===0?1:-1;m.set(E.pl.id,{x:-70+Q*42,z:J*(l+d+E.cf.d/2+46),facing:J>0?Math.PI:0})});for(const E of vo){const Q=y1[E.id]||u,J=m.get(E.id)||{x:E.x*g1,z:E.z*g1,facing:0},Z=J.x,at=J.z,mt=J.facing,St=Math.cos(mt),I=Math.sin(mt),T=(it,Rt)=>({x:Z+it*St+Rt*I,z:at-it*I+Rt*St}),V=new Yt;if(V.position.set(Z,.12,at),V.rotation.y=mt,i.add(V),E.id==="villa"){BS({group:V,addCollider:c,toWorld:T,addInterior:n}),M.push({x:Z,side:Math.sign(at)||1,gap:17.5}),M.push({x:Z,side:-(Math.sign(at)||1),gap:6.5});const it=T(0,22.5);o.set(E.id,{place:E,center:{x:Z,z:at},entrance:{x:it.x,z:it.z},group:V});continue}const ut=Q.w+6,yt=Q.d+6,gt=p1().clone();gt.needsUpdate=!0,gt.wrapS=gt.wrapT=$e,gt.repeat.set(ut/2,yt/4);const Ht=new g(new F(ut,.12,yt),new Zt({color:13349778,map:gt,roughness:1}));Ht.position.set(Z,.06,at),i.add(Ht),s.push({minX:Z-ut/2,maxX:Z+ut/2,minZ:at-yt/2,maxZ:at+yt/2,h:.12});const Ot=new g(new F(ut+.4,.18,yt+.4),He(12889734));Ot.position.set(Z,.09,at),Ot.renderOrder=-1,i.add(Ot);const pt=Q.d,fe=E.facade?v1[E.id]:null,It=fe?_1*x1:0,vt=fe?Math.max(1,Math.min(3,Math.round((Q.h-Ho)/It))):0,ft=fe?Ho+vt*It+.5:Q.h;ft>0&&M.push({x:Z,side:Math.sign(at)||1});const Pt=ft>0&&E.facade?Ua("/emy-world-3d/"+E.facade):null,At=fe?Ua("/emy-world-3d/art/storeys/g_"+E.id+".webp"):null,Jt=E.facade?VS[E.id]:null,Wt=Jt?Ua("/emy-world-3d/art/storeys/"+Jt+".webp"):null,pe=Ho*(Q.band||1),$=Pt?Math.min(ft,pe):0,Lt=$*qc,j=Q.slot||(Pt?Lt:Q.w);if(Pt&&(Pt.wrapS=Pt.wrapT=ni,Pt.repeat.set(1,1-ol-Wo),Pt.offset.set(0,Wo)),ft>0){if(Pt){const it=dh().clone();it.needsUpdate=!0,it.wrapS=it.wrapT=$e,it.repeat.set(Math.max(1,pt/9),Math.max(1,ft/9));const Rt=kS[E.id]||15786178,$t=[0,.16,.3,.09,.22][E.id.length%5],le=new se(Rt).lerp(new se(8019778),$t).getHex(),ee=le,de=new Zt({color:le,map:it,roughness:.95}),rn=He(10125148),Qe=new g(new F(j,ft,pt),[de,de,rn,de,de,de]);Qe.position.y=ft/2,Qe.castShadow=!0,Qe.receiveShadow=!0,V.add(Qe);const Vn=new g(new Se(Lt,$),new kt({map:Pt,toneMapped:!1}));Vn.position.set(0,$/2,pt/2+.01),V.add(Vn),[-1,1].forEach(Pe=>{for(let Ie=.7;Ie<ft-.3;Ie+=1.3){const Be=ce(.28,1.05,.3,14271131);Be.position.set(Pe*(j/2-.04),Ie,pt/2-.15),V.add(Be)}});const qe=ce(j+.2,.8,pt+.2,new se(le).multiplyScalar(.82).getHex());qe.position.y=.4,V.add(qe),[-1,1].forEach(Pe=>{const Ie=ce(.32,.3,pt+.34,ee);Ie.position.set(Pe*(j/2+.05),ft-.15,0),V.add(Ie)});const an=ft>12?5:4,Nn=Math.max(2,Math.round(pt/2.7)),Di=14996142,Ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Pe=>{for(let Le=0;Le<an;Le++){const R=2.4+Le*((ft-3.4)/Math.max(1,an-1));for(let z=0;z<Nn;z++){const K=-pt/2+pt/(Nn+1)*(z+1),et=(Le*3+z)%5,q=ce(.12,1.66,1.26,Di);q.position.set(Pe*(j/2+.06),R,K),V.add(q);const Mt=new Zt({map:m1(et===0?"shutters":et===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Vt=new g(new F(.08,1.4,1),Mt);Vt.position.set(Pe*(j/2+.035),R,K),V.add(Vt);const Kt=ce(.34,.12,1.42,14206108);if(Kt.position.set(Pe*(j/2+.1),R-.9,K),V.add(Kt),et===2||et===3){const jt=Ve[(Le+z)%Ve.length];[-1,1].forEach(ae=>{const ue=ce(.07,1.4,.44,jt);ue.position.set(Pe*(j/2+.1),R,K+ae*.42),V.add(ue)})}if(et===4){const jt=ce(.4,.42,.66,14078922);jt.position.set(Pe*(j/2+.26),R-.58,K),V.add(jt);const ae=ce(.03,.34,.58,9407620);ae.position.set(Pe*(j/2+.47),R-.58,K),V.add(ae)}}}const Ie=new g(new ot(.07,.07,ft,6),He(9274488));Ie.position.set(Pe*(j/2+.1),ft/2,pt/2-.3),V.add(Ie);const Be=ce(.02,2.2+ft%1.7,1.5,7034176,{transparent:!0,opacity:.1});Be.position.set(Pe*(j/2+.02),1.2,-pt/2+1.6),V.add(Be)}),At){const Pe=It*.8,Ie=Math.min(1,Lt/Pe);for(let Be=0;Be<vt;Be++){const Le=Be===0?At:At.clone();Le.needsUpdate=!0,Le.wrapS=Le.wrapT=ni;const R=Be%2===1;Le.repeat.set(R?-Ie:Ie,1),Le.offset.set(R?(1+Ie)/2:(1-Ie)/2,0);const z=new g(new Se(Lt,It),new kt({map:Le,toneMapped:!1}));z.position.set(0,$+It*(Be+.5),pt/2+.012+Be*.002),V.add(z)}}if(!At&&ft>$+1.4){const Pe=Math.max(2,Math.round(j/2.2));for(let Ie=$+1.5;Ie+1.2<ft;Ie+=3)for(let Be=0;Be<Pe;Be++){const Le=-j/2+j/(Pe+1)*(Be+1),R=(Math.round(Ie)+Be)%3===1?"shutters":"plain",z=m1(R),K=new Zt({map:z,roughness:.55,metalness:.05}),et=new g(new F(1.15,1.55,.1),K);et.position.set(Le,Ie,pt/2+.05),V.add(et);const q=ce(1.35,.12,.3,15258798);q.position.set(Le,Ie-.84,pt/2+.09),V.add(q)}}if(Wt){Wt.wrapS=Wt.wrapT=ni;const Pe=GS-w1;Wt.repeat.set(1,Pe),Wt.offset.set(0,w1);const Ie=1.5/Pe,Be=Lt/Ie,Le=new g(new Se(Lt,Be),new Zt({map:Wt,color:HS[E.id]||16777215,roughness:1,metalness:0}));Le.position.set(0,ft-.1+Be/2,pt/2+.02),V.add(Le)}const Rn=ce(j-.24,.25,pt-.24,9137997);Rn.position.y=ft+.45,V.add(Rn);const Oe=ce(Lt+1.2,.3,1.6,14469540);Oe.position.set(0,.15,pt/2+.7),V.add(Oe);const $n=ce(Lt+1.2,.06,1.65,9270096);$n.position.set(0,.03,pt/2+.7),V.add($n)}else{const it=dh().clone();it.needsUpdate=!0,it.wrapS=it.wrapT=$e,it.repeat.set(Math.max(1,j/9),Math.max(1,ft/9));const Rt=new Zt({color:Q.color,map:it,roughness:.95}),$t=new g(new F(j,ft,pt),Rt);$t.position.y=ft/2,$t.castShadow=!0,$t.receiveShadow=!0,V.add($t);const le=ce(j+.6,.5,pt+.6,15984328);le.position.y=ft+.2,V.add(le);const ee=[...E.id].reduce((de,rn)=>de+rn.charCodeAt(0),7);DS(V,{w:j,h:ft,d:pt,kind:Q.kind,seed:ee,mat:He})}c(Z,at,j,pt)}if(ft===0&&E.facade){const it=Ho,Rt=5,$t=Ho*qc,le=Ua("/emy-world-3d/"+E.facade);le.wrapS=le.wrapT=ni,le.repeat.set(.94,1-ol-Wo),le.offset.set(.03,Wo);const ee=at>0?Math.PI:0,de=new Yt;de.position.set(Z,.12,at-Math.sign(at)*(pt/2+3.2)),de.rotation.y=ee,i.add(de);const rn=dh().clone();rn.needsUpdate=!0,rn.wrapS=rn.wrapT=$e,rn.repeat.set(Math.max(1,Rt/9),Math.max(1,it/9));const Qe=new Zt({color:15786178,map:rn,roughness:.95}),Vn=He(10125148),qe=new g(new F($t,it,Rt),[Qe,Qe,Vn,Qe,Qe,Qe]);qe.position.y=it/2,qe.castShadow=!0,qe.receiveShadow=!0,de.add(qe);const an=new g(new Se($t*1.16,it*1.16),new kt({map:le,toneMapped:!1}));an.position.set(0,it/2,Rt/2+.01),de.add(an),[-1,1].forEach(Be=>{for(let Le=.7;Le<it-.3;Le+=1.3){const R=ce(.26,1.05,.28,14271131);R.position.set(Be*($t/2-.04),Le,Rt/2-.14),de.add(R)}});const Nn=ce($t+.1,.16,Rt+.1,14271648);Nn.position.y=it+.08,de.add(Nn);const Di=ce($t+.06,.18,Rt+.06,9137997);Di.position.y=it+.25,de.add(Di);const Ve=ce($t+.5,.16,1,14469540);Ve.position.set(0,.08,Rt/2+.5),de.add(Ve);const Rn=1.15,Oe=2.15,$n=14205856,Pe=ce(Rn,Oe,.26,2365970);Pe.position.set(0,Oe/2,Rt/2+.02),de.add(Pe),[-1,1].forEach(Be=>{const Le=ce(.14,Oe+.12,.34,$n);Le.position.set(Be*(Rn/2+.07),(Oe+.12)/2,Rt/2+.05),de.add(Le)});const Ie=ce(Rn+.42,.2,.38,$n);Ie.position.set(0,Oe+.22,Rt/2+.05),de.add(Ie),c(de.position.x,de.position.z,$t,Rt)}if(!Pt){const it=Math.min(j*.2,2.6),Rt=M1(E.name,it,it*.26);Rt.position.set(0,ft>0?Math.min(ft*.62,ft-1.6):2.2,pt/2+.22),V.add(Rt);const $t=ce(it+.3,it*.26+.3,.12,zi.ink);$t.position.set(0,Rt.position.y,pt/2+.06),V.add($t),ft===0&&[-1,1].forEach(le=>{const ee=ce(.1,Rt.position.y,.1,9071172);ee.position.set(le*(it/2-.08),Rt.position.y/2,pt/2+.2),V.add(ee)})}if(!Pt||Q.kind==="villa")switch(Q.kind){case"cinema":{const it=ce(j*.8,2.2,1.2,zi.ink);it.position.set(0,3.4,pt/2+.7),V.add(it);const Rt=M1(E.name,Math.min(j*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Rt.position.set(0,3.4,pt/2+1.32),V.add(Rt);for(let le=0;le<4;le++){const ee=ce(j*.16,.12,1.6,le%2?zi.cream:zi.rose);ee.position.set(-j*.28+le*j*.19,2.1,pt/2+1),V.add(ee)}const $t=ce(3.4,2.4,.2,3811908);$t.position.set(0,1.2,pt/2+.08),V.add($t);break}case"museum":{for(let it=0;it<4;it++){const Rt=ce(j*.9-it*1.6,.3,1.4,15786950);Rt.position.set(0,.15+it*.3,pt/2+1.6-it*1.2),V.add(Rt)}for(let it=0;it<6;it++){const Rt=new g(new ot(.45,.5,ft*.8,10),He(15918794));Rt.position.set(-j*.36+it*(j*.72)/5,ft*.4,pt/2+.9),V.add(Rt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Rt,$t],le)=>{const ee=new g(new Tn(Rt,$t,4),He(14469020));ee.rotation.y=Math.PI/4,ee.position.set(-12+le*13,$t/2,-4+le*3),V.add(ee)});break}case"mosque":{const it=new g(new qt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),He(15326400));it.position.set(0,ft,0),V.add(it);const Rt=new g(new Tn(.25,1.6,8),He(zi.gold));Rt.position.set(0,ft+4.7,0),V.add(Rt),[-1,1].forEach($t=>{const le=new g(new ot(.55,.75,16,8),He(15524036));le.position.set($t*(j/2+1.2),8,pt/2-1),V.add(le);const ee=new g(new Tn(.8,1.8,8),He(zi.gold));ee.position.set($t*(j/2+1.2),16.8,pt/2-1),V.add(ee)});break}case"arches":{for(let it=0;it<5;it++){const Rt=ce(1,ft*.7,1,15918794);Rt.position.set(-j*.36+it*(j*.72)/4,ft*.35,pt/2+1),V.add(Rt)}break}case"cairoTower":{const it=new g(new ot(2.2,3.2,40,12),He(15129021));it.position.y=20,V.add(it);const Rt=new g(new ot(4.4,3.4,3.2,12),He(15787208));Rt.position.y=33,V.add(Rt);const $t=new g(new ot(.6,1.2,8,8),He(zi.gold));$t.position.y=39,V.add($t);break}case"warehouse":{for(let it=0;it<3;it++){const Rt=new g(new ot(.55,.55,1.2,10),He([14048384,7317718,16767370][it]));Rt.position.set(-3+it*2.2,.6,pt/2+2.2),V.add(Rt)}break}case"villa":{const it=Q.setback||0,Rt=pt/2+it,$t=14207400,le=15260864,ee=1.15,de=ce(j-.8,.12,it-.6,$t);de.position.set(0,.06,pt/2+it/2),V.add(de);const rn=ce(3.2,.14,it-.4,le);rn.position.set(0,.08,pt/2+it/2),V.add(rn);const Qe=2.4,Vn=(j-2*Qe)/2;[-1,1].forEach(Ve=>{const Rn=ce(Vn,ee,.45,le);Rn.position.set(Ve*(Qe+Vn/2),ee/2,Rt-.3),V.add(Rn);const Oe=ce(Vn+.16,.14,.62,14470575);Oe.position.set(Ve*(Qe+Vn/2),ee+.07,Rt-.3),V.add(Oe);const $n=T(Ve*(Qe+Vn/2),Rt-.3);c($n.x,$n.z,Vn,.5);const Pe=ce(.9,2.7,.9,le);Pe.position.set(Ve*Qe,1.35,Rt-.3),V.add(Pe);const Ie=ce(1.1,.16,1.1,14470575);Ie.position.set(Ve*Qe,2.76,Rt-.3),V.add(Ie);const Be=new g(new qt(.22,10,8),He(15128762));Be.position.set(Ve*Qe,3,Rt-.3),V.add(Be);const Le=T(Ve*Qe,Rt-.3);c(Le.x,Le.z,1,1);const R=new Yt;R.position.set(Ve*Qe,0,Rt-.35),R.rotation.y=Ve*1.15;for(let q=0;q<5;q++){const Mt=ce(.05,2.1,.05,2828848);Mt.position.set(Ve*(.25+q*.32),1.1,0),R.add(Mt)}[.25,2.05].forEach(q=>{const Mt=ce(1.7,.06,.05,2828848);Mt.position.set(Ve*1.05,q,0),R.add(Mt)}),V.add(R);const z=ce(.45,1.7,it,le);z.position.set(Ve*(j/2-.25),.85,pt/2+it/2),V.add(z);const K=ce(.6,.14,it,14470575);K.position.set(Ve*(j/2-.25),1.75,pt/2+it/2),V.add(K);const et=T(Ve*(j/2-.25),pt/2+it/2);c(et.x,et.z,.55,it)});const qe=new Yt;qe.position.set(6.6,0,pt/2+it*.55);const an=ce(6.2,.1,4,6271186,{roughness:.15,metalness:.15});an.position.y=.05,qe.add(an),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Ve,Rn,Oe,$n])=>{const Pe=ce(Oe,.34,$n,14997434);Pe.position.set(Ve,.17,Rn),qe.add(Pe)}),V.add(qe);const Nn=T(6.6,pt/2+it*.55);c(Nn.x,Nn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Ve,Rn])=>{const Oe=T(Ve,pt/2+it*Rn);Et(Oe.x,Oe.z,5)});const Di=new g(new qt(.18,10,8),He(16769968,{emissive:16757575,emissiveIntensity:1.2}));Di.position.set(2.6,2.9,pt/2+.3),V.add(Di);break}case"cafe":{const it=ce(j*.9,.2,2.4,zi.rose);it.position.set(0,3.2,pt/2+1.1),V.add(it);for(let Rt=0;Rt<3;Rt++){const $t=new g(new ot(.55,.55,.1,12),He(16182488));$t.position.set(-3.2+Rt*3.2,.85,pt/2+2.6),V.add($t);const le=new g(new ot(.08,.08,.85,6),He(7034176));le.position.set(-3.2+Rt*3.2,.42,pt/2+2.6),V.add(le)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const it=He(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Rt,$t,le,ee])=>{const de=new g(new F(le||.4,1.2,ee||.4),it);de.position.set(Rt,.6,$t),V.add(de)});break}case"gas":{const it=ce(12,.5,8,15918794);it.position.set(0,4.6,0),V.add(it),[-3,3].forEach(Rt=>{const $t=ce(.9,1.8,.6,14048384);$t.position.set(Rt,.9,0),V.add($t)});break}case"garden":{const it=new g(new In(2.6,.25,6,16,Math.PI),He(zi.rose));it.position.set(0,2.6,0),V.add(it);for(let Rt=0;Rt<4;Rt++){const $t=ce(.8,.1,.8,16182488);$t.position.set(-6+Rt*4,.55,5),V.add($t)}break}case"hall":{const it=new g(new ot(6,6,j*.9,16,1,!0,0,Math.PI),He(15260864,{side:Ce}));it.rotation.z=Math.PI/2,it.position.set(0,ft*.8,0),V.add(it);break}}const ht=T(0,pt/2+2.5),bt={x:ht.x,z:ht.z};o.set(E.id,{place:E,center:{x:Z,z:at},entrance:bt,group:V})}const P=S-v+26+54*2,k=(v+S)/2,C=p1().clone();C.needsUpdate=!0,C.wrapS=C.wrapT=$e,C.repeat.set(P/4,l*2/4);const _=new g(new F(P,.12,l*2),new Zt({color:10129539,map:C,roughness:1}));_.position.set(k,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:k-P/2,maxX:k+P/2,minZ:-l,maxZ:l,h:.06});const w=1.15;[-1,1].forEach(E=>{const Q=[];for(let at=k-P/2;at<k+P/2;at+=w+.06){const mt=new F(w,.2,.36);mt.translate(at+w/2,.1,E*(l+.18)),Q.push(mt)}const J=vl(Q,!1),Z=new g(J,He(13616038));Z.receiveShadow=!0,Z.castShadow=!0,i.add(Z)});const N=new Map;function D(E,Q,J,Z){const at=E.uuid+"|"+Q+"|"+J+"|"+Z;let mt=N.get(at);return mt||(mt=E.clone(),mt.needsUpdate=!0,mt.wrapS=$e,mt.wrapT=ni,mt.repeat.set(Q,J),mt.offset.set(0,Z),N.set(at,mt)),mt}const B=new Map;function W(E,Q){let J=B.get(E);J||(J={done:!1,subs:[],tex:null},B.set(E,J),Ua(E,Z=>{J.tex=Z,J.done=!0,J.subs.forEach(at=>at(Z)),J.subs.length=0})),J.done?Q(J.tex):J.subs.push(Q)}const H=vo.filter(E=>E.facade&&v1[E.id]);[1,-1].forEach(E=>{let Q=E>0?S+h:v-h;for(let J=0;J<15;J++){const Z=8+J*7%6,at=8+J*5%9+J%4*2,mt=10+J*3%5;[-1,1].forEach(St=>{const I=Q+E*Z/2,T=St*(l+d+mt/2+J%3*1.4),V=new Yt;V.position.set(I,.12,T),V.rotation.y=St>0?Math.PI:0,i.add(V);const ut=H[(J*5+(St>0?3:0)+(E>0?7:0))%H.length],yt="/emy-world-3d/"+ut.facade,gt="/emy-world-3d/art/storeys/g_"+ut.id+".webp",Ht=[16777215,16182492,15391942,16643302,15720909,15918290],Ot=Ht[(J+(St>0?2:0)+(E>0?4:0))%Ht.length],pt=Math.min(Ho,Math.max(2.6,at-2.2)),fe=_1*x1,It=Math.max(1,Math.min(3,Math.round((at-pt)/fe))),vt=It*fe,ft=pt+vt,Pt=pt*qc,At=He(10125148),Jt=[{i:0,w:mt},{i:1,w:mt},{i:4,w:Z},{i:5,w:Z}],Wt=[At,At,At,At,At,At],pe=[At,At,At,At,At,At];Jt.forEach(j=>{Wt[j.i]=new kt({color:Ot,toneMapped:!1}),pe[j.i]=new kt({color:Ot,toneMapped:!1})});const $=new g(new F(Z,pt,mt),Wt);if($.position.y=pt/2,V.add($),vt>.4){const j=new g(new F(Z,vt,mt),pe);j.position.y=pt+vt/2,V.add(j)}W(yt,j=>{Jt.forEach(ht=>{const bt=Wt[ht.i];bt.map=D(j,Math.max(1,Math.round(ht.w/Pt)),1-ol-Wo,Wo),bt.needsUpdate=!0})}),W(gt,j=>{Jt.forEach(ht=>{const bt=pe[ht.i];bt.map=D(j,Math.max(1,Math.round(ht.w/(fe*.8))),It,0),bt.needsUpdate=!0})});const Lt=ce(Z+.4,.42,mt+.4,11047290);Lt.position.set(I,ft+.21,T),i.add(Lt),c(I,T,Z,mt)}),Q+=E*(Z+h)}});const st=9071172,Y=7032625;function lt(E,Q,J=.62,Z=0){const at=new Yt,mt=ce(J,J,J,st);mt.position.y=J/2,at.add(mt),[-1,1].forEach(I=>{const T=ce(J*.08,J*.9,J*1.02,Y);T.position.set(I*J*.32,J/2,0),at.add(T)});const St=ce(J*1.02,J*.08,J*1.02,Y);return St.position.y=J*.96,at.add(St),at.position.set(E,.12,Q),at.rotation.y=Z,i.add(at),c(E,Q,J,J),at}function _t(E,Q,J){const Z=new Yt,at=ce(1.7,.09,.46,st);at.position.y=.45,Z.add(at);const mt=ce(1.7,.42,.08,st);return mt.position.set(0,.72,-.19),Z.add(mt),[-.72,.72].forEach(St=>{const I=ce(.1,.45,.42,Y);I.position.set(St,.22,0),Z.add(I)}),Z.position.set(E,.12,Q),Z.rotation.y=J,i.add(Z),c(E,Q,1.7,.6),Z}function rt(E,Q,J){const Z=new Yt,at=ce(2,.16,1.1,st);at.position.y=.78,Z.add(at),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([St,I])=>{const T=ce(.08,.34,.08,Y);T.position.set(St*.92,.98,I*.48),Z.add(T)}),[-.72,.72].forEach(St=>{const I=new g(new ot(.42,.42,.1,14),He(4863268));I.rotation.z=Math.PI/2,I.position.set(St,.42,.6),Z.add(I)});const mt=ce(.08,.08,1.5,Y);return mt.position.set(0,.62,-1.2),mt.rotation.x=-.16,Z.add(mt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([St,I],T)=>{const V=new g(new qt(.24,10,8),He(T%2?13215864:14205850));V.scale.set(1,.8,.9),V.position.set(St,.98,I),Z.add(V)}),Z.position.set(E,.12,Q),Z.rotation.y=J,i.add(Z),c(E,Q,2,1.2),Z}function Et(E,Q,J=4.4){const Z=new Yt,at=new g(new ot(.13,.2,J*.55,8),He(8018490));at.position.y=J*.28,Z.add(at);const mt=He(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([St,I,T,V])=>{const ut=new g(new qt(1*V,10,8),mt);ut.position.set(St,J*I,T),ut.scale.set(1.1,.9,1.1),Z.add(ut)}),Z.position.set(E,.12,Q),i.add(Z),c(E,Q,.5,.5),Z}const Bt=(E,Q,J=2.4)=>{let Z=E;for(let at=0;at<12;at++){const mt=M.find(St=>St.side===Q&&Math.abs(St.x-Z)<(St.gap||J));if(!mt)break;Z=mt.x+(mt.gap||J)}return Z},ct=14,xt=Math.ceil((k-P/2+6)/ct)*ct;for(let E=xt;E<k+P/2-6;E+=ct)[-1,1].forEach(Q=>{const J=YS(),Z=Q*(l+.75);J.position.set(Bt(E+(Q>0?0:ct/2),Q),.12,Z),i.add(J),c(J.position.x,Z,.5,.5)});for(let E=xt-5;E<k+P/2-8;E+=27)[-1,1].forEach(Q=>{const J=qS(5.2),Z=Q*(l+.9);J.position.set(Bt(E+(Q>0?9:0),Q),.12,Z),i.add(J),c(J.position.x,Z,.6,.6)});const Dt=l+1,Nt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[E,Q,J,Z]of Nt){const at=J*Dt,mt=Bt(Q,J);E==="crate"?lt(mt,at,.6,Z):E==="bench"?_t(mt,at,J>0?Math.PI:0):E==="cart"?rt(mt,at,J>0?Math.PI:0):Et(mt,at,Z)}const te=(E,Q)=>{let J=0;for(const Z of s)E>Z.minX&&E<Z.maxX&&Q>Z.minZ&&Q<Z.maxZ&&(J=Math.max(J,Z.h));return J};i.updateMatrixWorld(!0);const Qt=new Map;i.traverse(E=>{if(!E.isMesh||!E.geometry||E.userData.dynamic)return;const Q=E.material;if(!Q||Array.isArray(Q)||Q.transparent||Q.uniforms||Q.map||!E.geometry.getAttribute("uv")||!E.geometry.getAttribute("normal"))return;Qt.has(Q.uuid)||Qt.set(Q.uuid,{mat:Q,geos:[],meshes:[]});const J=Qt.get(Q.uuid),Z=E.geometry.clone();Z.applyMatrix4(E.matrixWorld),J.geos.push(Z),J.meshes.push(E)});let Ct=0,Ut=0;Qt.forEach(({mat:E,geos:Q,meshes:J})=>{if(Q.length<2){Q.forEach(mt=>mt.dispose());return}const Z=vl(Q,!1);if(!Z){Q.forEach(mt=>mt.dispose());return}Q.forEach(mt=>mt.dispose());const at=new g(Z,E);at.castShadow=!0,at.receiveShadow=!0,at.name="merged-static",i.add(at),J.forEach(mt=>{mt.parent&&mt.parent.remove(mt)}),Ct+=J.length,Ut+=J.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Ut};const dt=E=>r.forEach(Q=>Q(E));return rl===0&&U0(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:te,update:dt,ready:XS}}const S1={skin:15779488,hair:7161134};function Wn(i,t={}){return new Zt({color:i,roughness:.85,metalness:0,...t})}function ZS(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new en(t);return o.wrapS=o.wrapT=$e,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Is(i,t,e,n,s){const o=new Yt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Bn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function E2(i={}){const{height:t=1,skin:e=S1.skin,hair:n=S1.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Yt,h=new Yt;h.name="body",d.add(h);const u=Wn(e,{roughness:.72}),f=Wn(n,{roughness:.9}),x=ZS(3),y=Wn(s,{roughness:.92,map:x}),p=Wn(o,{roughness:.92,map:x}),m=Wn(r,{roughness:.6}),M=Wn(new se(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),v=Wn(new se(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),S=Is(h,"hips",0,.62,0),L=Is(S,"torso",0,0,0),U=new g(new ot(.08,.076,.12,16),y);U.position.y=.06,L.add(U);const P=new g(new ot(.104,.08,.19,16),y);P.position.y=.195,P.scale.set(1,1,.7),L.add(P);for(const vt of[1,-1]){const ft=new g(new qt(.03,12,10),y);ft.position.set(.088*vt,.262,0),ft.scale.set(1.1,.75,.85),L.add(ft)}const k=new g(new ot(.04,.055,.045,14),y);k.position.y=.286,L.add(k);const C=new g(new In(.041,.007,6,16),M);C.position.y=.306,C.rotation.x=Math.PI/2,L.add(C);const _=new g(new F(.012,.1,.008),M);_.position.set(0,.225,.07),L.add(_);const w=Wn(3090982,{roughness:.4});for(let vt=0;vt<3;vt++){const ft=new g(new qt(.0055,10,8),w);ft.position.set(0,.19+vt*.033,.075),ft.scale.set(1,1,.55),L.add(ft)}const N=new g(new ot(.085,.082,.026,16),M);if(N.position.y=.004,L.add(N),c){const vt=new ot(.084,.168,.27,40,6,!0),ft=vt.attributes.position;for(let Wt=0;Wt<ft.count;Wt++){const pe=ft.getX(Wt),$=ft.getY(Wt),Lt=ft.getZ(Wt),j=Math.atan2(Lt,pe),ht=(.135-$)/.27,bt=1+.045*Math.sin(j*11)*ht+.02*Math.sin(j*23)*ht;ft.setX(Wt,pe*bt),ft.setZ(Wt,Lt*bt),ft.setY(Wt,$-.012*ht*ht)}vt.computeVertexNormals();const Pt=new g(vt,p);Pt.position.y=-.115,Pt.material.side=Ce,S.add(Pt);const At=new g(new ot(.099,.096,.04,28),v);At.position.y=.014,S.add(At);const Jt=new g(new In(.169,.006,6,28),v);Jt.rotation.x=Math.PI/2,Jt.position.y=-.252,S.add(Jt)}else{const vt=new g(new ot(.079,.098,.17,14),p);vt.position.y=-.072,S.add(vt)}const D=Is(L,"neck",0,.3,0);Bn(D,new ot(.026,.03,.055,10),u,.018);const B=Is(D,"head",0,.055,0),W=.075,H=W*.9;Bn(B,new qt(W,22,18),u,H).scale.set(.9,1.06,.94);const Y=Math.PI/2,lt=1.5,_t=new g(new qt(W*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);_t.position.y=H+.001,_t.scale.set(.94,1.06,.97),B.add(_t);const rt=new g(new qt(W*1.045,30,20,Y+lt/2,Math.PI*2-lt,Math.PI*.26,Math.PI*.2),f);rt.position.y=H+.001,rt.scale.set(.94,1.06,.97),B.add(rt);const Et=new g(new qt(W*1.045,30,20,Y+lt/2,Math.PI*2-lt,Math.PI*.4,Math.PI*.46),f);Et.position.y=H,Et.scale.set(.94,1.06,.97),B.add(Et);const Bt=new g(new qt(W*.86,26,16),f);Bt.position.set(0,H+.029,.02),Bt.scale.set(1.06,.4,1),Bt.rotation.x=-.22,B.add(Bt);for(const vt of[1,-1]){const ft=new g(new qt(.016,8,6),u);ft.position.set(.07*vt,H-.004,-.004),ft.scale.set(.5,1,.8),B.add(ft)}if(c){const vt=Math.PI*(.72+l*2.2),ft=new g(new qt(W*.99,30,24,Y+lt/2,Math.PI*2-lt,0,vt),f);ft.position.set(0,H-.004,-.01),ft.scale.set(1,1.42,1.03),ft.material.side=Ce,B.add(ft)}const ct=(vt,ft)=>{const Pt=vt/.0675,At=(ft-H)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Pt*Pt-At*At))},xt=Wn(16183783,{roughness:.26}),Dt=Wn(4861724,{roughness:.22}),Nt=Wn(1707784,{roughness:.18}),te=Wn(16776696,{roughness:.08}),Qt=Wn(2824720,{roughness:.5}),Ct=Wn(new se(e).multiplyScalar(.9).getHex(),{roughness:.6}),Ut=Wn(new se(e).multiplyScalar(.46).getHex(),{roughness:.65}),dt=Wn(new se(e).multiplyScalar(.84).getHex(),{roughness:.8}),E=H+.009,Q=.027;for(const vt of[1,-1]){const ft=Q*vt,Pt=ct(Q,E)-.0075;Bn(B,new qt(.0185,14,10),dt,E+.001,ft,Pt-.006).scale.set(1.05,.86,.5),Bn(B,new qt(.0155,16,12),xt,E,ft,Pt).scale.set(1,.86,.56),Bn(B,new qt(.009,14,12),Dt,E-4e-4,ft,Pt+.0145).scale.set(1,1,.35),Bn(B,new qt(.005,12,10),Nt,E-4e-4,ft,Pt+.017).scale.set(1,1,.3),Bn(B,new qt(.0022,8,8),te,E+.004,ft-.003,Pt+.0182).scale.set(1,1,.6);const Lt=Bn(B,new qt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,E+.0016,ft,Pt+.0012);Lt.scale.set(1.08,.92,.74),Lt.rotation.x=-.44,Bn(B,new qt(.0135,12,10),dt,E+.0135,ft,Pt+.002).scale.set(1.15,.34,.42);const ht=Bn(B,new In(.0138,.0019,5,14,Math.PI*.95),Qt,E+.0092,ft,Pt+.0062);ht.rotation.z=Math.PI*.04;const bt=Bn(B,new In(.0114,.0024,5,12,Math.PI*.62),Qt,E+.0182,ft,Pt+.0015);bt.scale.set(1.25,1,.55),bt.rotation.z=Math.PI*.19}const J=ct(0,H+.002);Bn(B,new Pi(.0055,.02,3,8),u,H-.004,0,J-.001).scale.set(.9,1,.8),Bn(B,new qt(.0066,14,12),u,H-.0155,0,J+.0025).scale.set(1.3,.52,.85),Bn(B,new qt(.0072,10,8),dt,H-.0225,0,J+.001).scale.set(1.15,.4,.6);const St=H-.0335,I=ct(0,St)-.001;Bn(B,new qt(.0105,14,12),Ct,St+.0022,0,I+.001).scale.set(1.36,.21,.28),Bn(B,new qt(.0105,14,12),Ct,St-.0026,0,I+.0015).scale.set(1.24,.26,.3),Bn(B,new F(.03,.0034,.005),Ut,St,0,I+.0026);for(const vt of[1,-1])Bn(B,new qt(.0037,8,8),Ut,St+.0016,.0148*vt,I+.0015).scale.set(1,.7,.6);function ut(vt){const ft=vt==="L"?1:-1,Pt=Is(L,`shoulder${vt}`,.086*ft,.252,0);Pt.rotation.z=.13*ft;const At=new g(new qt(.032,16,12),y);At.position.set(0,.004,0),At.scale.set(1.15,.95,1.05),Pt.add(At);const Jt=new g(new Pi(.028,.085,3,10),y);Jt.position.y=-.062,Pt.add(Jt);const Wt=new g(new ot(.0315,.0305,.028,14),M);Wt.position.y=-.114,Pt.add(Wt);const pe=Is(Pt,`elbow${vt}`,0,-.126,0);pe.rotation.x=.16;const $=new g(new Pi(.0235,.105,3,10),u);$.position.y=-.078,pe.add($);const Lt=new Yt;Lt.name=`hand${vt}`,Lt.position.y=-.152;const j=new g(new Pi(.0195,.03,3,10),u);j.position.y=-.014,j.scale.set(1.05,1,.66),Lt.add(j);for(let bt=0;bt<4;bt++){const it=new g(new Pi(.0062,.032,2,6),u);it.position.set(-.0125+bt*.0086,-.05,.001),it.rotation.z=(bt-1.5)*.06,it.rotation.x=.1,Lt.add(it)}const ht=new g(new Pi(.0072,.024,2,6),u);return ht.position.set(.02,-.026,.007),ht.rotation.z=-.95,Lt.add(ht),pe.add(Lt),{shoulder:Pt,elbow:pe}}ut("L"),ut("R");function yt(vt){const ft=vt==="L"?1:-1,Pt=Is(S,`hip${vt}`,.046*ft,-.02,0),At=new g(new Pi(.04,.2,3,9),c?u:p);if(At.position.y=-.12,Pt.add(At),!c){const Lt=new g(new ot(.038,.036,.02,12),v);Lt.position.y=-.255,Pt.add(Lt)}const Jt=Is(Pt,`knee${vt}`,0,-.28,0),Wt=new g(new Pi(.032,.2,3,9),u);Wt.position.y=-.11,Jt.add(Wt);const pe=Is(Jt,`ankle${vt}`,0,-.28,0),$=new g(new F(.07,.045,.125),m);return $.position.set(0,-.014,.028),pe.add($),{hip:Pt,knee:Jt,ankle:pe}}if(yt("L"),yt("R"),a){const vt=Wn(a,{roughness:.7}),ft=new F(.036,.36,.018),Pt=new g(ft,vt);Pt.position.set(.046,.148,.061),Pt.rotation.z=-.6,Pt.rotation.x=.04,L.add(Pt);const At=new g(ft,vt);At.position.set(.046,.148,-.061),At.rotation.z=.6,At.rotation.x=-.04,L.add(At);const Jt=new g(new F(.036,.022,.15),vt);Jt.position.set(-.057,.297,0),Jt.rotation.z=.06,L.add(Jt);const Wt=new g(new F(.15,.13,.07),vt);Wt.position.set(.155,-.055,-.015),Wt.rotation.z=-.08,S.add(Wt);const pe=new g(new F(.155,.045,.075),vt);pe.position.set(.155,.008,-.015),pe.rotation.z=-.08,S.add(pe)}const gt=new g(new si(.34,18),new kt({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));gt.rotation.x=-Math.PI/2,gt.position.y=.015,d.add(gt),d.scale.setScalar(t);const Ht=new AS(h),Ot=KS(),pt={idle:Ht.clipAction(Ot.idle),walk:Ht.clipAction(Ot.walk),run:Ht.clipAction(Ot.run)};pt.idle.play();let fe="idle";function It(vt,ft=.18){if(fe===vt)return;const Pt=pt[vt];if(!Pt)return;const At=pt[fe];Pt.reset(),Pt.setEffectiveWeight(1),Pt.play(),At&&At.crossFadeTo(Pt,ft,!1),fe=vt}return{root:d,mixer:Ht,actions:pt,play:It,get current(){return fe},shadow:gt}}function ze(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Ja(`${i}.${t}`,e,s)}function KS(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],y=new Ga("walk",.95,[ze("hipL","rotation[x]",t,n),ze("hipR","rotation[x]",t,s),ze("kneeL","rotation[x]",t,o),ze("kneeR","rotation[x]",t,r),ze("ankleL","rotation[x]",t,a),ze("ankleR","rotation[x]",t,c),ze("shoulderL","rotation[x]",t,l),ze("shoulderR","rotation[x]",t,d),ze("elbowL","rotation[x]",t,h),ze("elbowR","rotation[x]",t,u),ze("hips","position[y]",t,f),ze("hips","rotation[z]",t,x),ze("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),ze("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),ze("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new Ga("run",.62,[ze("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),ze("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),ze("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),ze("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),ze("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),ze("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),ze("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),ze("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),ze("hips","position[y]",i,[.6,.65,.6,.65,.6]),ze("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),ze("torso","rotation[z]",i,[.07,0,-.07,0,.07]),ze("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Ga("idle",3.6,[ze("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),ze("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),ze("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:y,run:p,idle:m}}function os(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Zt({color:11969670,roughness:.95}),d=new Zt({color:9075296,roughness:.95});[-1,1].forEach(k=>{const C=new g(new F(.34,c,.42),d);C.position.set(k*(e/2+.17),c/2,o),i.add(C)});const h=new g(new F(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new Zt({color:13812644,roughness:.9});[-1,1].forEach(k=>{const C=new g(new F(.26,c+.3,.16),u);C.position.set(k*(e/2+.55),(c+.3)/2,o+.26),i.add(C)});const f=new g(new F(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const x=new g(new F(a,.2,r+.4),new Zt({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const y=new g(new F(e+.3,.06,.24),d);y.position.set(0,.03,o+.1),i.add(y),[-1,1].forEach(k=>{const C=new g(new F(.3,c,r),l);C.position.set(k*(a/2),c/2,o+r/2),i.add(C)});const p=new g(new F(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new F(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const M=Math.min(a-1.2,3),v=new g(new Se(M,2.4),new kt({color:16773327}));v.position.set(0,c*.5,o+r-.22),i.add(v);const S=new g(new F(.06,2.4,.05),u);S.position.set(0,c*.5,o+r-.21),i.add(S);const L=new g(new F(M+.3,.12,.24),d);L.position.set(0,c*.5-1.26,o+r-.3),i.add(L);const U=new g(new F(e+1,4.2,.3),l);U.position.set(0,c+2.1,o+.06),i.add(U);const P=new Ae(16768168,1.2,11,1.6);P.position.set(0,c*.7,o+r*.55),i.add(P)}const di=18,yn=17,Mn=6;function Ee(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}let so=null;function JS(){if(so)return so;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return so=new en(i),so.colorSpace=ve,so.wrapS=so.wrapT=$e,so.repeat.set(3,3),so}function Yc(i,t,e){const n=new Yt;n.position.set(i,0,t);const s=new g(new F(1.1,1,1.1),Ee(14998472));s.position.y=.5,n.add(s);const o=new g(new F(1.2,.06,1.2),Ee(13352870));o.position.y=1.03,n.add(o);const r=new g(new F(1.04,1,1.04),new Zt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new F(1.08,.05,1.08),Ee(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new F(.62,.02,.62),Ee(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function jS(){const i=new Yt,t=new g(new ot(.14,.1,.34,12),Ee(11822394));t.position.y=.17,i.add(t);const e=new g(new ot(.07,.12,.12,12),Ee(11033138));return e.position.y=.38,i.add(e),i}function QS(){const i=new Yt,t=new g(new ot(.11,.15,.36,8),Ee(3095108));t.position.y=.18,i.add(t);const e=new g(new qt(.1,10,8),Ee(3819088));return e.position.y=.42,i.add(e),i}function tb(){const i=new Yt,t=new g(new qt(.16,12,10),Ee(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function eb(){const i=new Yt,t=new g(new ot(.2,.12,.14,14),Ee(9071162));return t.position.y=.08,i.add(t),i}function b1(i,t,e,n){const s=new Yt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new F(.9,1.1,.9),Ee(14208438));o.position.y=.55,s.add(o);const r=new g(new ot(.22,.3,1.1,10),Ee(e));r.position.y=1.65,s.add(r);const a=new g(new qt(.2,12,10),Ee(e));return a.position.y=2.32,s.add(a),s}function nb(i){const t=new Hi;t.background=new se(2760984),t.fog=new Mi(2760984,34,70);const e={minX:-di/2+.6,maxX:di/2-.6,minZ:-yn/2+.6,maxZ:yn/2-.6},n=new g(new F(di,.2,yn),new Zt({map:JS(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new F(di,.24,yn),Ee(7035464));s.position.y=Mn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new F(di,.34,.4),Ee(6048828));Ut.position.set(0,Mn-.2,Ct*3.4),t.add(Ut)}for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new F(.4,.3,yn),Ee(6048828));Ut.position.set(Ct*3.6,Mn-.22,0),t.add(Ut)}const o=Ee(12364428),r=Ee(9402974),a=(Ct,Ut,dt,E,Q,J)=>{const Z=new g(new F(Ct,Ut,dt),o);return Z.position.set(E,Q,J),t.add(Z),Z};a(di,Mn,.3,0,Mn/2,-yn/2),a(.3,Mn,yn,-di/2,Mn/2,0),a(.3,Mn,yn,di/2,Mn/2,0);const c=3;[[-10.5/2,0],[(di/2+c/2)/2,0]].forEach(([Ct])=>{a(di/2-c/2,Mn,.3,Ct,Mn/2,yn/2)});const l=new g(new F(c,Mn-2.9,.3),o);l.position.set(0,Mn-(Mn-2.9)/2,yn/2),t.add(l),os(t,{D:yn,doorW:3,H:Mn}),[[-di/2+.2,0],[di/2-.2,0]].forEach(([Ct])=>{const Ut=new g(new F(.12,.5,yn),r);Ut.position.set(Ct,.25,0),t.add(Ut)});const d=new g(new F(di,.5,.12),r);d.position.set(0,.25,-yn/2+.2),t.add(d);const h=new g(new F(di/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,yn/2-.2),t.add(h);const u=h.clone();u.position.x=(di/2+c/2)/2,t.add(u);const f=3.4,x=f*(1200/960),y=.85+x/2;if(i.interior){const Ct=new ja().load("/emy-world-3d/"+i.interior);Ct.colorSpace=ve;const Ut=new g(new Se(f,x),new kt({map:Ct,toneMapped:!1}));Ut.position.set(0,y,-yn/2+.19),t.add(Ut);const dt=Ee(3811868,{roughness:.6});[[0,x/2+.09,f+.36,.18],[0,-x/2-.09,f+.36,.18]].forEach(([Q,J,Z,at])=>{const mt=new g(new F(Z,at,.14),dt);mt.position.set(Q,y+J,-yn/2+.22),t.add(mt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Q])=>{const J=new g(new F(.18,x+.36,.14),dt);J.position.set(Q,y,-yn/2+.22),t.add(J)});const E=new g(new F(.7,.34,.05),Ee(2761504));E.position.set(f/2+.9,1.9,-yn/2+.18),t.add(E)}t.add(Yc(-6.4,-4.6,jS())),t.add(Yc(-6.4,-1.2,QS())),t.add(Yc(6.4,-4.6,tb())),t.add(Yc(6.4,-1.2,eb())),t.add(b1(-5.2,3.4,4871520,.5)),t.add(b1(5.2,3.4,5917244,-.5));const p=new Yt;p.position.set(0,0,1.6);const m=Ee(7166526),M=Ee(9270344),v=Ee(13214812,{metalness:.45,roughness:.45}),S=new g(new F(1.4,.35,3),m);S.position.y=.18,p.add(S);const L=new g(new F(1.15,.85,2.7),M);L.position.y=.78,p.add(L);const U=new g(new F(1.24,.12,2.8),m);U.position.y=1.27,p.add(U);const P=new g(new F(1.06,.14,2.5),M);P.position.y=1.39,p.add(P),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Ut])=>{const dt=new g(new F(.1,.9,.1),v);dt.position.set(Ct,.8,Ut),p.add(dt)}),[.42,1.08].forEach(Ct=>{const Ut=new g(new F(1.19,.05,2.74),v);Ut.position.set(0,Ct,0),p.add(Ut)});const k=new g(new F(.86,.62,.06),v);k.position.set(0,1.1,-1.36),p.add(k),[-1,1].forEach(Ct=>{const Ut=new g(new F(.07,.03,.03),Ee(1776152));Ut.position.set(Ct*.08,1.16,-1.41),p.add(Ut);const dt=new g(new F(.09,.02,.03),Ee(2375790));dt.position.set(Ct*.08,1.2,-1.41),p.add(dt)});const C=new g(new F(.045,.1,.04),m);C.position.set(0,1.1,-1.41),p.add(C),t.add(p);const _=new Yt;_.position.set(0,0,-5.8);const w=new g(new ot(.55,.65,1.1,12),Ee(14208438));w.position.y=.55,_.add(w),_.scale.setScalar(1.4);const N=Ee(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),D=Ee(11041826,{metalness:.7,roughness:.4}),B=Ee(2375790,{metalness:.25,roughness:.65}),W=new g(new ot(.06,.08,.34,8),D);W.position.set(0,1.24,0),_.add(W);const H=new g(new F(.46,.54,.1),N);H.position.set(0,1.62,0),_.add(H);const st=new g(new F(.54,.26,.16),B);st.position.set(0,1.94,-.02),_.add(st);for(let Ct=0;Ct<4;Ct++){const Ut=new g(new F(.055,.26,.02),D);Ut.position.set(-.19+Ct*.125,1.94,.07),_.add(Ut)}[-1,1].forEach(Ct=>{const Ut=new g(new F(.11,.06,.04),Ee(1776152));Ut.position.set(Ct*.1,1.69,.06),_.add(Ut);const dt=new g(new F(.13,.03,.04),B);dt.position.set(Ct*.1,1.75,.06),_.add(dt)});const Y=new g(new F(.07,.14,.07),D);Y.position.set(0,1.6,.07),_.add(Y);const lt=new g(new F(.13,.03,.04),Ee(7031326));lt.position.set(0,1.49,.06),_.add(lt);const _t=new g(new F(.1,.16,.07),B);_t.position.set(0,1.38,.05),_.add(_t),t.add(_);const rt=Ee(3813416,{metalness:.5,roughness:.5}),Et=Ee(8003368);for(let Ct=0;Ct<5;Ct++){const Ut=new g(new ot(.05,.06,.95,8),rt);Ut.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Ut);const dt=new g(new qt(.08,8,6),Ee(13214812,{metalness:.6,roughness:.4}));if(dt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(dt),Ct<4){const E=new g(new ot(.03,.03,1.6,6),Et);E.rotation.z=Math.PI/2,E.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(E)}}[-1,1].forEach(Ct=>{const Ut=new Yt;Ut.position.set(Ct*7.4,0,5.6);const dt=new g(new F(.6,.14,2.4),Ee(7031344));dt.position.y=.46,Ut.add(dt),[-.9,.9].forEach(E=>{const Q=new g(new F(.5,.44,.16),Ee(4862752));Q.position.set(0,.22,E),Ut.add(Q)}),t.add(Ut)});const Bt=new Vi(16771532,6969930,1.15);t.add(Bt),[-5.2,0,5.2].forEach(Ct=>{const Ut=new Ae(16769720,26,20,2);Ut.position.set(0,Mn-.9,Ct),t.add(Ut);const dt=new g(new ot(.42,.3,.16,12),Ee(3813416));dt.position.set(0,Mn-.62,Ct),t.add(dt);const E=new g(new qt(.16,10,8),Ee(16773328,{emissive:16767392,emissiveIntensity:1.8}));E.position.set(0,Mn-.78,Ct),t.add(E)});const ct=new c0(16770752,40,12,.62,.7,1.6);ct.position.set(0,Mn-.7,-4.6),ct.target.position.set(0,y,-yn/2),t.add(ct),t.add(ct.target);const xt=new c0(16768160,34,10,.5,.75,1.6);xt.position.set(0,Mn-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Dt=new Yt;Dt.position.set(0,0,-4);const Nt=new g(new In(1,.07,8,26),Ee(16767370,{emissive:16767370,emissiveIntensity:.5}));Nt.rotation.x=-Math.PI/2,Nt.position.y=.05,Dt.add(Nt),t.add(Dt);let te=0;const Qt=Ct=>{te+=Ct,Nt.scale.setScalar(1+Math.sin(te*3)*.04),_.rotation.y=Math.sin(te*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:yn/2-1.2,r:1.6},update:Qt}}const $i=18,mn=22,jn=8.4;function Ls(i,t={}){return new Zt({color:i,roughness:.92,metalness:.02,...t})}let oo=null;function ib(){if(oo)return oo;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return oo=new en(i),oo.colorSpace=ve,oo.wrapS=oo.wrapT=$e,oo.repeat.set(2,3),oo}function sb(i){const t=new Hi;t.background=new se(2759958),t.fog=new Mi(2759958,30,60),t.add(new Gs(16773336,.85));const e=new Vi(16771528,6965812,.7);t.add(e);const n=new Eo(16769712,.55);n.position.set(4,9,6),t.add(n);const s=Ls(13351060),o=Ls(10259050),r=Ls(5913126),a=Ls(13214812,{metalness:.5,roughness:.45}),c=new g(new F($i,.2,mn),o);c.position.y=-.1,t.add(c);const l=new g(new Se($i-4.6,mn-4),new Zt({map:ib(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(W,H,st,Y,lt,_t)=>{const rt=new g(new F(Y,lt,_t),s);return rt.position.set(W,H,st),t.add(rt),rt};d(0,jn/2,-mn/2,$i,jn,.4),d(-$i/2,jn/2,0,.4,jn,mn),d($i/2,jn/2,0,.4,jn,mn);const h=3.4;[-1,1].forEach(W=>{d(W*($i/2+h/2)/2,jn/2,mn/2,$i/2-h/2,jn,.4)}),d(0,jn-.5,mn/2,h,1,.4),os(t,{D:mn,doorW:h,H:jn});const u=new g(new F($i,.3,mn),Ls(9271900));u.position.y=jn,t.add(u);for(let W=-4;W<=4;W++){const H=new g(new F($i-.6,.34,.5),r);H.position.set(0,jn-.3,W*2.4),t.add(H)}const f=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(W=>{const H=W*6.4;f.forEach(st=>{const Y=new g(new F(.8,x,.8),s);Y.position.set(H,x/2,st),t.add(Y);const lt=new g(new F(1.05,.22,1.05),o);lt.position.set(H,x+.11,st),t.add(lt)});for(let st=0;st<f.length-1;st++){const Y=(f[st+1]-f[st])/2-.4,lt=new g(new In(Y,.22,8,14,Math.PI),s);lt.position.set(H,x+.22,(f[st]+f[st+1])/2),lt.rotation.y=Math.PI/2,t.add(lt);const _t=new g(new F(.36,.5,Y*2+.8),s);_t.position.set(H,x+Y+.4,(f[st]+f[st+1])/2),t.add(_t)}});const y=new g(new F(2.2,3.6,.5),Ls(3099196));y.position.set(0,1.8,-mn/2+.3),t.add(y);const p=new g(new si(1.1,22,0,Math.PI),Ls(3099196));p.position.set(0,3.6,-mn/2+.52),t.add(p);const m=new g(new F(2.4,.18,.7),o);m.position.set(0,.09,-mn/2+.85),t.add(m);const M=new g(new F(.24,3.6,.3),a);M.position.set(-1.2,1.8,-mn/2+.5),t.add(M);const v=M.clone();v.position.x=1.2,t.add(v);const S=new g(new In(1.2,.13,8,16,Math.PI),a);S.position.set(0,3.6,-mn/2+.5),t.add(S);for(let W=0;W<3;W++){const H=new g(new F(1.9,.26,.7),r);H.position.set(3.1,.13+W*.26,-mn/2+1.2+W*.7),t.add(H)}const L=new g(new F(1.9,1.5,1.4),r);L.position.set(3.1,.78+.75,-mn/2+3.4),t.add(L);const U=new Zt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),P=[];[-6,0,6].forEach(W=>{const H=new g(new ot(.03,.03,2.2,6),Ls(3025444));H.position.set(0,jn-1.1,W),t.add(H);const st=new g(new qt(.3,12,10),U);st.position.set(0,jn-2.5,W),st.scale.set(1,1.25,1),t.add(st);const Y=new g(new ot(.16,.22,.18,8),Ls(9071162,{metalness:.6,roughness:.4}));Y.position.set(0,jn-2.18,W),t.add(Y),P.push(st)});const k=new Ae(16761466,1.6,30,1.5);k.position.set(0,jn-2.6,0),t.add(k);const C=new Ae(16766880,1.1,22,1.6);C.position.set(0,3.2,-mn/2+2.2),t.add(C);const _=new Yt;_.position.set(0,0,-mn/2+4.2);const w=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.55,side:Ce}));w.rotation.x=-Math.PI/2,w.position.y=.06,_.add(w),t.add(_);const N={minX:-$i/2+.7,maxX:$i/2-.7,minZ:-mn/2+.7,maxZ:mn/2-.7};let D=0;const B=W=>{D+=W,w.scale.setScalar(1+Math.sin(D*2.4)*.05),P.forEach((H,st)=>{H.material.emissiveIntensity=1+Math.sin(D*1.7+st)*.12})};return{scene:t,bounds:N,camDist:10,hotspot:{x:0,z:-mn/2+4.2,r:2.4},door:{x:0,z:mn/2-1.4,r:1.8},update:B}}const gi=15,_i=28,xi=10;function Oi(i,t={}){return new Zt({color:i,roughness:.95,metalness:.02,...t})}let ro=null;function ob(){if(ro)return ro;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return ro=new en(i),ro.colorSpace=ve,ro.wrapS=ro.wrapT=$e,ro.repeat.set(3,2),ro}function rb(i){const t=new Hi;t.background=new se(1905934),t.fog=new Mi(1905934,34,62),t.add(new Gs(16769976,.8));const e=new Vi(16769200,4863520,.45);t.add(e);const n=new Zt({map:ob(),roughness:.95}),s=Oi(11770478),o=Oi(9271376),r=Oi(4866104),a=new g(new F(gi,.2,_i),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const w=new g(new F(gi,.02,.06),o);w.position.set(0,.01,-_i/2+2+_*4),t.add(w)}const c=(_,w,N,D,B,W)=>{const H=new g(new F(D,B,W),n);H.position.set(_,w,N),t.add(H)};c(0,xi/2,-_i/2,gi,xi,.6),c(-gi/2,xi/2,0,.6,xi,_i),c(gi/2,xi/2,0,.6,xi,_i);const l=3.2;[-1,1].forEach(_=>{c(_*(gi/2+l/2)/2,xi/2,_i/2,gi/2-l/2,xi,.6)}),c(0,xi-.6,_i/2,l,1.2,.6);for(let _=0;_<4;_++){const w=_*.5;[-1,1].forEach(N=>{const D=new g(new F(.7,.5,_i-.6),s);D.position.set(N*(gi/2-.35-w),xi-.25-_*.5,0),t.add(D);const B=new g(new F(.12,.1,_i-.6),o);B.position.set(N*(gi/2-.7-w),xi-.5-_*.5,0),t.add(B)})}const d=new g(new F(gi-4.4,.4,_i-.6),Oi(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,xi-2.2,0),t.add(d);const h=new Ae(16767400,1.1,28,1.4);h.position.set(0,xi-4.6,2),t.add(h);const u=new g(new si(2,26),new kt({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new c0(16773328,2.2,26,.55,.6,1.2);f.position.set(0,xi-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const x=new Zt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),y=[];[-8,0,8].forEach(_=>{[-1,1].forEach(w=>{const N=new g(new ot(.34,.2,.34,10),Oi(7033394,{metalness:.4}));N.position.set(w*5.4,1.1,_),t.add(N);const D=new g(new ot(.1,.14,1,8),Oi(5915944));D.position.set(w*5.4,.5,_),t.add(D);const B=new g(new Tn(.2,.5,8),x.clone());B.position.set(w*5.4,1.5,_),t.add(B),y.push(B)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(w=>{const N=new g(new ot(.42,.48,5.4,10),s);N.position.set(w*4.4,2.7,_),t.add(N);const D=new g(new F(1.1,.3,1.1),o);D.position.set(w*4.4,.15,_),t.add(D)})}),[-5,5].forEach(_=>{const w=new Ae(16764820,.9,20,1.5);w.position.set(0,3.2,_),t.add(w)}),[-1,1].forEach(_=>{[-6,2].forEach(w=>{const N=new g(new F(.12,2.4,4.2),Oi(9333564));N.position.set(_*(gi/2-.36),3.2,w),t.add(N);for(let D=0;D<3;D++)for(let B=0;B<7;B++){const W=new g(new F(.06,.16+(D+B)%3*.06,.3),Oi(5125664));W.position.set(_*(gi/2-.42),2.4+D*.62,w-1.6+B*.54),t.add(W)}})});const p=new g(new F(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new F(6.2,.08,7.2),Oi(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const M=new g(new F(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const v=new g(new F(2.02,.18,3.52),Oi(3879724));v.position.set(0,1.5,-10.2),t.add(v);const S=new g(new F(1.96,.1,3.46),Oi(7167820));S.position.set(0,1.42,-10.2),t.add(S),[-2,2].forEach(_=>{const w=new g(new ot(.22,.3,.7,10),Oi(14208436));w.position.set(_,.35+.35,-9.4),t.add(w)}),os(t,{D:_i,doorW:l,H:7});const L=new Yt;L.position.set(0,0,-6.6);const U=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));U.rotation.x=-Math.PI/2,U.position.y=.06,L.add(U),t.add(L);const P={minX:-gi/2+.9,maxX:gi/2-.9,minZ:-_i/2+.9,maxZ:_i/2-.9};let k=0;const C=_=>{k+=_,U.scale.setScalar(1+Math.sin(k*2.6)*.05),y.forEach((w,N)=>{w.scale.set(1,1+Math.sin(k*6+N)*.12,1),w.material.emissiveIntensity=1.2+Math.sin(k*7+N*2)*.25})};return{scene:t,bounds:P,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:_i/2-1.6,r:1.8},update:C}}const Ai=17,gn=21,Zi=8.5;function Ki(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function ab(i){const t=new Hi;t.background=new se(2828838),t.fog=new Mi(2828838,34,60),t.add(new Gs(16774109,.85));const e=new Vi(16777215,6971472,.55);t.add(e);const n=new Eo(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=Ki(14274488),o=Ki(8016434),r=Ki(6044706),a=Ki(10126436),c=new g(new F(Ai,.2,gn),a);c.position.y=-.1,t.add(c);const l=(C,_,w,N,D,B)=>{const W=new g(new F(N,D,B),s);W.position.set(C,_,w),t.add(W)};l(0,Zi/2,-gn/2,Ai,Zi,.4),l(-Ai/2,Zi/2,0,.4,Zi,gn),l(Ai/2,Zi/2,0,.4,Zi,gn);const d=3.2;[-1,1].forEach(C=>{l(C*(Ai/2+d/2)/2,Zi/2,gn/2,Ai/2-d/2,Zi,.4)}),l(0,Zi-.5,gn/2,d,1,.4);const h=new g(new F(Ai,.3,gn),Ki(14998731));h.position.y=Zi,t.add(h);const u=new kt({color:16049864});for(let C=0;C<4;C++){const _=new g(new Se(2.2,3.4),u);_.position.set(-Ai/2+.22,4.6,-6+C*4.4),_.rotation.y=Math.PI/2,t.add(_);const w=new g(new F(.06,3.4,.1),s);w.position.set(-Ai/2+.24,4.6,-6+C*4.4),t.add(w)}[-4,4].forEach(C=>{const _=new Ae(16771524,.75,22,1.5);_.position.set(-2,6.4,C),t.add(_)});const f=new g(new F(Ai-2,.4,4.2),o);f.position.set(0,.2,-gn/2+2.6),t.add(f);const x=new g(new F(7.4,2.6,.14),Ki(2240552));x.position.set(0,3,-gn/2+.35),t.add(x);const y=new g(new F(7.9,3,.1),r);y.position.set(0,3,-gn/2+.26),t.add(y);for(let C=0;C<5;C++){const _=new g(new F(1.2+C%3*1.1,.05,.02),Ki(15262934));_.position.set(-2.6+C*1.3,3.7-C*.42,-gn/2+.44),t.add(_)}const p=new g(new F(7.6,.1,.3),r);p.position.set(0,1.66,-gn/2+.42),t.add(p);const m=new g(new F(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-gn/2+2.4),t.add(m);const M=new g(new F(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-gn/2+2.4),M.rotation.x=-.2,t.add(M);const v=6;for(let C=0;C<v;C++){const _=-gn/2+6.6+C*1.85,w=C*.36,N=new g(new F(Ai-2.4,w+.36,1.85),Ki(11575944));N.position.set(0,(w+.36)/2-.18,_),t.add(N);for(let D=-2;D<=2;D++){const B=D*3.1,W=new g(new F(1.9,.09,.6),o);W.position.set(B,w+.72,_-.45),t.add(W);const H=new g(new F(1.9,.42,.06),o);H.position.set(B,w+.48,_-.73),t.add(H),[-.8,.8].forEach(_t=>{const rt=new g(new F(.08,.7,.5),r);rt.position.set(B+_t,w+.36,_-.45),t.add(rt)});const st=new g(new F(.5,.09,.46),Ki(4872810));st.position.set(B,w+.44,_+.16),t.add(st);const Y=new g(new F(.5,.46,.07),Ki(4872810));Y.position.set(B,w+.68,_+.37),t.add(Y);const lt=new g(new F(.07,.4,.07),Ki(3819088));lt.position.set(B,w+.25,_+.16),t.add(lt)}}os(t,{D:gn,doorW:d,H:Zi});const S=new Yt;S.position.set(0,0,-gn/2+5.4);const L=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));L.rotation.x=-Math.PI/2,L.position.y=.06,S.add(L),t.add(S);const U={minX:-Ai/2+.8,maxX:Ai/2-.8,minZ:-gn/2+.8,maxZ:gn/2-.8};let P=0;const k=C=>{P+=C,L.scale.setScalar(1+Math.sin(P*2.5)*.05)};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-gn/2+5.4,r:2.4},door:{x:0,z:gn/2-1.5,r:1.8},update:k}}const Sn=20,un=26,Ds=11,vi=4.4;function zn(i,t={}){return new Zt({color:i,roughness:.85,metalness:.03,...t})}let ao=null;function cb(){if(ao)return ao;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return ao=new en(i),ao.colorSpace=ve,ao.wrapS=ao.wrapT=$e,ao.repeat.set(6,8),ao}function lb(i){const t=new Hi;t.background=new se(3354668),t.fog=new Mi(3354668,40,70),t.add(new Gs(16774370,.95));const e=new Vi(16777215,9077362,.6);t.add(e);const n=new Zt({map:cb(),roughness:.7}),s=zn(15130576),o=zn(9080726,{metalness:.6,roughness:.35}),r=new Zt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new F(Sn,.2,un),n);a.position.y=-.1,t.add(a);const c=(C,_,w,N,D,B,W=s)=>{const H=new g(new F(N,D,B),W);H.position.set(C,_,w),t.add(H)};c(0,Ds/2,-un/2,Sn,Ds,.4);const l=3.4;[-1,1].forEach(C=>{c(C*(Sn/2+l/2)/2,Ds/2,un/2,Sn/2-l/2,Ds,.4)}),c(0,Ds-.6,un/2,l,1.2,.4);const d=new g(new F(Sn-3.6,.1,un-6),new kt({color:16183520}));d.position.set(0,Ds-.6,-1),t.add(d);for(let C=-3;C<=3;C++){const _=new g(new F(Sn-3.4,.14,.12),o);_.position.set(0,Ds-.65,C*3.2-1),t.add(_)}for(let C=-1;C<=1;C++){const _=new Ae(16773332,.9,26,1.4);_.position.set(0,Ds-2.4,C*7),t.add(_)}[-1,1].forEach(C=>{const _=new g(new F(6.2,.3,un-2),zn(14208956));_.position.set(C*(Sn/2-3.1),vi,0),t.add(_);for(let D=-un/2+2;D<=un/2-2;D+=2.2){const B=new g(new F(.08,1,.08),o);B.position.set(C*(Sn/2-6.2),vi+.65,D),t.add(B)}const w=new g(new F(.1,.1,un-2),o);w.position.set(C*(Sn/2-6.2),vi+1.15,0),t.add(w);const N=new g(new F(.06,.06,un-2),o);N.position.set(C*(Sn/2-6.2),vi+.65,0),t.add(N)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let C=-un/2+3.6;C<=un/2-3.6;C+=4.4)u.push(C);const f=3.6,x=2.2,y=[{y0:.15,y1:3.35,top:vi},{y0:vi+.15,y1:vi+2.95,top:Ds}],p=(C,_,w,N,D,B,W=s)=>{const H=new g(new F(N,D,B),W);H.position.set(C,_,w),t.add(H)};[-1,1].forEach(C=>{const _=C*(Sn/2+.2);y.forEach((w,N)=>{let D=-un/2;u.forEach(B=>{const W=B-f/2;W>D&&p(_,(w.y0+w.top)/2,(D+W)/2,.4,w.top-w.y0,W-D),p(_,(w.y1+w.top)/2,B,.4,w.top-w.y1,f),D=B+f/2}),D<un/2&&p(_,(w.y0+w.top)/2,(D+un/2)/2,.4,w.top-w.y0,un/2-D),N===0&&p(_,.075,0,.4,.15,un)}),u.forEach((w,N)=>{y.forEach(D=>{const B=C*(Sn/2-.2),W=C*(Sn/2-x);p(W,D.y0+1.6,w,.12,3.2,f,zn(14208956)),[-1,1].forEach(rt=>{p(C*(Sn/2-x/2),D.y0+1.6,w+rt*(f/2),x,3.2,.12,zn(13616562))}),p(C*(Sn/2-x/2),D.y0-.06,w,x,.12,f,zn(12168857)),p(C*(Sn/2-x/2),D.y0+3.2,w,x,.1,f,zn(14208956));const H=new g(new F(x-.3,.08,.5),new kt({color:16773324}));H.position.set(C*(Sn/2-x/2),D.y0+3.1,w),t.add(H),[1,1.9].forEach(rt=>{p(W-C*.35,D.y0+rt,w,.6,.07,f-.6,zn(9076589))});for(let rt=-1;rt<=1;rt++){const Et=new g(new F(.35,.38,.45),zn([11687498,4876938,11573850][rt+1]));Et.position.set(W-C*.35,D.y0+1.26,w+rt*1.1),t.add(Et);const Bt=new g(new F(.35,.3,.4),zn([6982234,9067130,10517066][rt+1]));Bt.position.set(W-C*.35,D.y0+.62,w+rt*1.1),t.add(Bt)}const st=new g(new F(.08,3,f-.2),r);st.position.set(B-C*.04,D.y0+1.55,w),t.add(st),[-.9,.9].forEach(rt=>{const Et=new g(new F(.1,3,.09),o);Et.position.set(B-C*.05,D.y0+1.55,w+rt),t.add(Et)});const Y=new g(new F(.09,2.3,.9),zn(3093560));Y.position.set(B-C*.05,D.y0+1.15,w+1),t.add(Y);const lt=new g(new F(.14,.62,f-.4),zn(h[(N+(D.y0>1?2:0))%h.length]));lt.position.set(B-C*.08,D.y1+.42,w),t.add(lt);const _t=new g(new F(.18,.1,f),o);_t.position.set(B-C*.06,D.y1+.06,w),t.add(_t)})})});const m=new Yt;m.position.set(-Sn/2+5.6,0,-2);const M=8,v=new g(new F(2.2,.14,M),zn(10133670,{metalness:.4}));v.position.set(0,vi/2,M/2),v.rotation.x=-Math.atan2(vi,M),m.add(v);for(let C=0;C<12;C++){const _=new g(new F(2,.12,.42),o),w=C/11;_.position.set(0,.2+w*vi,.4+w*(M-.8)),m.add(_)}[-1,1].forEach(C=>{const _=new g(new F(.1,.12,M+.6),o);_.position.set(C*1.1,vi/2+1,M/2),_.rotation.x=-Math.atan2(vi,M),m.add(_);const w=new g(new F(.06,.85,M+.6),zn(3815994));w.position.set(C*1.12,vi/2+.55,M/2),w.rotation.x=-Math.atan2(vi,M),m.add(w)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([C,_])=>{const w=new g(new ot(.85,.7,.7,12),zn(11577490));w.position.set(C,.35,_),t.add(w);const N=new g(new ot(.75,.75,.08,12),zn(4141606));N.position.set(C,.72,_),t.add(N);const D=new g(new qt(.72,10,8),zn(4155962));D.position.set(C,1.15,_),D.scale.set(1,.85,1),t.add(D)}),[3,-3].forEach(C=>{const _=new g(new F(2.6,.14,.6),zn(9071172));_.position.set(2.4,.45,C),t.add(_),[-1,1].forEach(w=>{const N=new g(new F(.12,.45,.5),o);N.position.set(2.4+w*1.1,.22,C),t.add(N)})}),os(t,{D:un,doorW:l,H:7});const S=new Yt;S.position.set(0,0,-un/2+7);const L=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));L.rotation.x=-Math.PI/2,L.position.y=.06,S.add(L),t.add(S);const U={minX:-Sn/2+.9,maxX:Sn/2-.9,minZ:-un/2+.9,maxZ:un/2-.9};let P=0;const k=C=>{P+=C,L.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:U,camDist:11,hotspot:{x:0,z:-un/2+7,r:2.4},door:{x:0,z:un/2-1.6,r:1.8},update:k}}const Ri=16,Cn=24,Bi=9;function Vo(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function db(i){const t=new Hi;t.background=new se(1841689),t.fog=new Mi(1841689,30,52),t.add(new Gs(16773340,1.05)),t.add(new Vi(12373468,3813418,.55));const e=Vo(3814703),n=Vo(4867132),s=Vo(5918788),o=Vo(1710103),r=new g(new F(Ri,.2,Cn),e);r.position.y=-.1,t.add(r);const a=(Y,lt,_t,rt,Et,Bt,ct)=>{const xt=new g(new F(rt,Et,Bt),ct);return xt.position.set(Y,lt,_t),t.add(xt),xt};a(0,Bi/2,-Cn/2,Ri,Bi,.4,n),a(-Ri/2,Bi/2,0,.4,Bi,Cn,n),a(Ri/2,Bi/2,0,.4,Bi,Cn,n);const c=3;[-1,1].forEach(Y=>{a(Y*(Ri/2+c/2)/2,Bi/2,Cn/2,Ri/2-c/2,Bi,.4,n)}),a(0,Bi-.5,Cn/2,c,1,.4,n),a(0,Bi,0,Ri,.3,Cn,Vo(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new en(l);u.colorSpace=ve;const f=new g(new Se(10.4,5.4),new kt({map:u}));f.position.set(0,3.5,-Cn/2+.55),t.add(f),a(0,3.5,-Cn/2+.42,11.2,6.2,.2,o),a(0,.55,-Cn/2+.5,11.2,.9,.6,o);const x=new Ae(12572906,1.5,30,1.6);x.position.set(0,3.6,-Cn/2+2.2),t.add(x),[-1,1].forEach(Y=>{for(let lt=0;lt<4;lt++){const _t=new g(new ot(.22,.22,6.4,8),Vo(8006196));_t.position.set(Y*(5.4+lt*.42),3.4,-Cn/2+.75),t.add(_t)}});const y=9,p=1.9,m=.3,M=-Cn/2+6.2;for(let Y=0;Y<y;Y++){const lt=Y*m,_t=M+Y*p,rt=new g(new F(Ri-1.2,lt+.4,p),e);rt.position.set(0,(lt+.4)/2-.2,_t),t.add(rt);const Et=new g(new F(Ri-1.4,.05,.1),new kt({color:6969924}));Et.position.set(0,lt+.2,_t-p/2+.06),t.add(Et)}const v=10,S=Vo(9056058,{roughness:.95}),L=new F(.58,.14,.5),U=new F(.58,.62,.12),P=new F(.5,.18,.1),k=new eh(L,S,y*v),C=new eh(U,S,y*v),_=new eh(P,S,y*v),w=new Fe;let N=0;for(let Y=0;Y<y;Y++){const lt=Y*m,_t=M+Y*p+.35;for(let rt=0;rt<v;rt++){const Et=(rt-(v-1)/2)*.86;w.makeTranslation(Et,lt+.55,_t),k.setMatrixAt(N,w),w.makeTranslation(Et,lt+.9,_t+.26),C.setMatrixAt(N,w),w.makeTranslation(Et,lt+1.24,_t+.28),_.setMatrixAt(N,w),N++}}[k,C,_].forEach(Y=>{Y.instanceMatrix.needsUpdate=!0,t.add(Y)}),[-1,1].forEach(Y=>{for(let lt=0;lt<7;lt++){const _t=-Cn/2+2.4+lt*3.1;a(Y*(Ri/2-.35),3.4,_t,.3,4.4,2.2,s)}for(let lt=0;lt<8;lt++){const _t=-Cn/2+1.6+lt*3;a(Y*(Ri/2-.2),3.4,_t,.18,6.4,.3,o)}}),[-6,0,6].forEach(Y=>{[-3.4,3.4].forEach(_t=>{const rt=new g(new si(.28,12),new kt({color:16771520}));rt.rotation.x=Math.PI/2,rt.position.set(_t,Bi-.18,Y),t.add(rt)});const lt=new Ae(16768174,.5,18,1.6);lt.position.set(0,Bi-.8,Y),t.add(lt)}),os(t,{D:Cn,doorW:c,H:6.5});const D=new Yt;D.position.set(0,0,M-1.7);const B=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.45,side:Ce}));B.rotation.x=-Math.PI/2,B.position.y=.06,D.add(B),t.add(D);const W={minX:-Ri/2+.9,maxX:Ri/2-.9,minZ:-Cn/2+.9,maxZ:Cn/2-.9};let H=0;const st=Y=>{H+=Y,B.scale.setScalar(1+Math.sin(H*2.2)*.05)};return{scene:t,bounds:W,camDist:12,hotspot:{x:0,z:M-1.7,r:2.4},door:{x:0,z:Cn/2-1.6,r:1.8},update:st}}const wi=18,ke=22,fs=8;function Xn(i,t={}){return new Zt({color:i,roughness:.85,metalness:.05,...t})}function hb(i){const t=new Hi;t.background=new se(1446681),t.fog=new Mi(1446681,28,48),t.add(new Gs(11577032,1)),t.add(new Vi(10127040,2760744,.8));const e=Xn(4274764),n=Xn(1315350),s=Xn(9080726,{metalness:.6,roughness:.35}),o=(p,m,M,v,S,L,U)=>{const P=new g(new F(v,S,L),U);return P.position.set(p,m,M),t.add(P),P};o(0,0,0,wi,.2,ke,n).position.y=-.1,o(0,fs/2,-ke/2,wi,fs,.4,e),o(-wi/2,fs/2,0,.4,fs,ke,e),o(wi/2,fs/2,0,.4,fs,ke,e);const r=3.2;[-1,1].forEach(p=>{o(p*(wi/2+r/2)/2,fs/2,ke/2,wi/2-r/2,fs,.4,e)}),o(0,fs-.5,ke/2,r,1,.4,e),o(0,fs,0,wi,.3,ke,Xn(1972770)),o(0,.45,-ke/2+2.8,11.5,.9,5,Xn(5326430)),o(0,.92,-ke/2+5.2,11.5,.08,.3,s),o(0,4,-ke/2+.62,11.6,6.6,.1,Xn(6036522));for(let p=0;p<12;p++){const m=new g(new ot(.48,.48,6.6,10),Xn(8004664));m.position.set(-5.2+p*.95,4,-ke/2+.85),m.scale.z=.55,t.add(m)}const a=new Ae(16769728,1,18,1.4);a.position.set(0,5,-ke/2+3.2),t.add(a),o(0,6.2,-ke/2+1.4,12.4,.18,.18,s),o(0,6.2,-ke/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((p,m)=>{const M=-4.6+m*2.3,v=new g(new ot(.24,.3,.5,10),n);v.position.set(M,6,-ke/2+2.4),v.rotation.x=.45,t.add(v);const S=new g(new si(.22,10),new kt({color:p}));S.position.set(M,5.75,-ke/2+2.28),S.rotation.x=-Math.PI/2+.45,t.add(S);const L=new Ae(p,.75,16,1.6);L.position.set(M,5.4,-ke/2+3.6),t.add(L)}),o(0,1.45,-ke/2+2.4,3.2,1.1,.9,Xn(3024947)),o(0,2.05,-ke/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(p=>{o(p,2.15,-ke/2+2.4,.9,.12,.7,Xn(3816004));const m=new g(new ot(.16,.16,.05,12),s);m.position.set(p,2.24,-ke/2+2.4),t.add(m)}),[-6.4,6.4].forEach(p=>{o(p,1.6,-ke/2+2.6,1.1,3.2,1,Xn(4537424)),[-.7,0,.7].forEach(m=>{const M=new g(new ot(.3,.3,.08,12),Xn(4868690));M.rotation.z=Math.PI/2,M.position.set(p-Math.sign(p)*.58,1.6+m,-ke/2+2.6),t.add(M)})});const l=[16732064,5227775,16765519,9395455,5242800];for(let p=0;p<6;p++)for(let m=0;m<6;m++){const M=(p*7+m*3)%4!==0,v=new g(new F(1.05,.06,1.05),new kt({color:M?l[(p+m)%l.length]:2762032}));v.position.set((p-2.5)*1.1,.04,-ke/2+8.2+m*1.1),t.add(v)}o(-wi/2+1,.55,2,1.4,1.1,9,Xn(3813176)),o(-wi/2+1,1.14,2,1.6,.08,9.2,s);for(let p=0;p<12;p++){const m=new g(new ot(.07,.09,.34,8),Xn([6982234,9067066,5925514][p%3]));m.position.set(-wi/2+1,1.35,-2.2+p*.72),t.add(m)}for(let p=0;p<4;p++){const m=new g(new ot(.26,.26,.1,10),Xn(9058890));m.position.set(-wi/2+2.4,.75,-1.6+p*1.9),t.add(m);const M=new g(new ot(.05,.05,.75,8),s);M.position.set(-wi/2+2.4,.37,-1.6+p*1.9),t.add(M)}const d=[16732064,16765519,5227775,5242800,9395455];for(let p=0;p<16;p++){const m=new g(new qt(.34,10,8),Xn(d[p%d.length],{roughness:.35}));m.position.set(-6+p%8*1.7,6.6+p%3*.4,-ke/2+1.2+Math.floor(p/8)*.7),m.scale.set(1,1.15,1),t.add(m);const M=new g(new F(.015,1.6,.015),Xn(14209728));M.position.set(m.position.x,m.position.y-1.2,m.position.z),t.add(M)}[[-3,4],[3,4],[0,8]].forEach(([p,m])=>{const M=new g(new Tn(.55,.5,12,1,!0),Xn(2762032));M.position.set(p,5.6,m),t.add(M);const v=new g(new qt(.18,10,8),new kt({color:16769192}));v.position.set(p,5.35,m),t.add(v);const S=new Ae(16767392,.6,16,1.5);S.position.set(p,5.2,m),t.add(S)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([p,m,M])=>{const v=new Ae(m,M,26,1.3);v.position.set(p,5,-ke/2+6),t.add(v)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([p,m,M])=>{const v=new Ae(m,M,22,1.3);v.position.set(p,4.4,3.5),t.add(v)}),os(t,{D:ke,doorW:r,H:6.5});const h=new Yt;h.position.set(0,0,-ke/2+7.4);const u=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));u.rotation.x=-Math.PI/2,u.position.y=.1,h.add(u),t.add(h);const f={minX:-wi/2+.9,maxX:wi/2-.9,minZ:-ke/2+.9,maxZ:ke/2-.9};let x=0;const y=p=>{x+=p,u.scale.setScalar(1+Math.sin(x*3)*.06)};return{scene:t,bounds:f,camDist:11,hotspot:{x:0,z:-ke/2+7.4,r:2.4},door:{x:0,z:ke/2-1.6,r:1.8},update:y}}const bn=22,Qn=20,Pr=8;function Pn(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function ub(i){const t=new Hi;t.background=new se(12374754),t.fog=new Mi(12374754,46,74),t.add(new Gs(16777215,.95)),t.add(new Vi(14478591,10130564,.85));const e=new Eo(16773848,.75);e.position.set(-9,14,8),t.add(e);const n=Pn(9407361),s=Pn(15262938),o=Pn(11549236),r=Pn(3355962),a=(v,S,L,U,P,k,C)=>{const _=new g(new F(U,P,k),C);return _.position.set(v,S,L),t.add(_),_};a(0,-.1,0,bn,.2,Qn,n),[-3.3,3.3].forEach(v=>{const S=new g(new F(.16,.02,Qn-2),new kt({color:15262412}));S.position.set(v,.02,0),t.add(S)}),[-6.6,0,6.6].forEach(v=>{const S=new g(new F(4.6,.02,.16),new kt({color:14202954}));S.position.set(v+2.3,.02,-6.6),t.add(S)}),a(0,Pr/2,-Qn/2,bn,Pr,.4,Pn(14209732)),a(-bn/2,1.4,0,.4,2.8,Qn,Pn(14209732)),a(bn/2,1.4,0,.4,2.8,Qn,Pn(14209732));const c=3.4;[-1,1].forEach(v=>{a(v*(bn/2+c/2)/2,Pr/2,Qn/2,bn/2-c/2,Pr,.4,Pn(14209732))}),a(0,Pr-.5,Qn/2,c,1,.4,Pn(14209732));const l=new g(new Se(bn,Qn),new kt({color:14215412}));l.rotation.x=Math.PI/2,l.position.y=Pr-.02,t.add(l);const d=5.4;a(0,d,-2,bn-2.4,.5,12,Pn(13815232)),a(0,d-.1,4,bn-2.4,.7,.25,o),a(0,d-.1,-8,bn-2.4,.7,.25,o),[-1,1].forEach(v=>{a(v*(bn/2-1.6),d-.1,-2,.25,.7,12,o),[-6.5,2.5].forEach(S=>{const L=new g(new ot(.28,.28,d,10),s);L.position.set(v*(bn/2-1.6),d/2,S),t.add(L)})});for(let v=0;v<4;v++){const S=new g(new F(bn-4,.1,.34),new kt({color:16774882}));S.position.set(0,d-.3,-6.6+v*3.2),t.add(S)}[[-5,-3],[5,-3],[0,4]].forEach(([v,S])=>{const L=new Ae(16773334,.65,20,1.4);L.position.set(v,d-.8,S),t.add(L)}),[-6.6,0,6.6].forEach((v,S)=>{a(v,.09,-3,1.4,.18,6.4,Pn(13157562)),a(v,1.05,-3.6,.9,1.9,.75,s),a(v,1.55,-3.6+.4,.62,.5,.06,new kt({color:2767432})),a(v,2.1,-3.6,1,.5,.85,o);const L=new g(new ot(.05,.05,.9,8),r);L.position.set(v+.5,1.6,-3.5),t.add(L),a(v+.5,1.1,-3.5,.12,.3,.14,r);const U=new g(new ot(.22,.2,.7,10),Pn(4155978));U.position.set(v+.9,.35,-1),t.add(U),S===1&&(a(v+2.3,.75,-3.4,1.9,.7,4.4,Pn(9056052)),a(v+2.3,1.35,-3.9,1.75,.55,2.2,Pn(6956072)),a(v+2.3,1.42,-3.9,1.86,.42,2.3,new kt({color:10469580})),a(v+2.3,1.4,-3.4+1.15,1.5,.36,.1,new kt({color:9417924})),a(v+2.3,1.4,-3.4-1.15,1.5,.36,.1,new kt({color:9417924})),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([P,k])=>{const C=new g(new ot(.34,.34,.24,12),r);C.rotation.z=Math.PI/2,C.position.set(v+2.3+P*.95,.34,-3.4+k*1.5),t.add(C)}))});const h=-bn/2+3.4,u=-Qn/2+3.2;a(h,1.4,u,5.2,2.8,4.4,s),a(h,1.6,u+2.15,4.6,1.6,.1,new kt({color:9417924})),a(h-2.55,1.6,u,.1,1.6,3.8,new kt({color:9417924})),a(h,.55,u-1.6,4.6,1.1,.5,Pn(9071172)),a(h,1.14,u-1.6,4.8,.08,.6,Pn(10123860));for(let v=0;v<3;v++){a(h,1.5+v*.5,u-2,4.2,.06,.35,Pn(12630180));for(let S=0;S<7;S++){const L=new g(new ot(.07,.07,.22,8),Pn([11553338,3828400,4889178,11573818][S%4]));L.position.set(h-1.8+S*.6,1.66+v*.5,u-2),t.add(L)}}const f=new Ae(16773848,.6,12,1.4);f.position.set(h,2.6,u),t.add(f),a(bn/2-1.6,2.6,-Qn/2+2,.3,5.2,1.6,s),a(bn/2-1.75,4.4,-Qn/2+2,.12,1.6,1.4,new kt({color:2771578})),a(bn/2-1.75,3,-Qn/2+2,.12,.9,1.3,new kt({color:15262938})),a(-bn/2+1.2,.8,2.6,.8,1.6,.7,Pn(4872810)),os(t,{D:Qn,doorW:c,H:6.5});const x=new Yt;x.position.set(2.6,0,-3);const y=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y),t.add(x);const p={minX:-bn/2+.9,maxX:bn/2-.9,minZ:-Qn/2+.9,maxZ:Qn/2-.9};let m=0;const M=v=>{m+=v,y.scale.setScalar(1+Math.sin(m*2.4)*.05)};return{scene:t,bounds:p,camDist:12,hotspot:{x:2.6,z:-3,r:2.4},door:{x:0,z:Qn/2-1.6,r:1.8},update:M}}const kn=26,En=22,Ci=9;function Ne(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function fb(i){const t=new Hi;t.background=new se(13622760),t.fog=new Mi(13622760,90,160),t.add(new Gs(16777215,.95)),t.add(new Vi(15003903,10130568,.8));const e=new Eo(16774368,.6);e.position.set(-10,12,6),t.add(e);const n=Ne(13617597),s=Ne(14999250);Ne(3817286);const o=Ne(10133670,{metalness:.6,roughness:.35}),r=(rt,Et,Bt,ct,xt,Dt,Nt)=>{const te=new g(new F(ct,xt,Dt),Nt);return te.position.set(rt,Et,Bt),t.add(te),te};r(0,-.1,0,kn,.2,En,n),r(0,Ci/2,-En/2,kn,Ci,.4,s),r(kn/2,Ci/2,0,.4,Ci,En,s);const a=3.6;[-1,1].forEach(rt=>{r(rt*(kn/2+a/2)/2,Ci/2,En/2,kn/2-a/2,Ci,.4,s)}),r(0,Ci-.6,En/2,a,1.2,.4,s),r(0,Ci,0,kn,.3,En,Ne(15525852));const c=new kt({color:14478068}),l=new g(new Se(60,26),c);l.rotation.y=Math.PI/2,l.position.set(-kn/2-26,7,0),t.add(l);const d=new g(new F(24,.2,40),Ne(10263702));d.position.set(-kn/2-12,-.1,0),t.add(d);for(let rt=0;rt<8;rt++){const Et=new g(new F(.24,Ci-1.4,.18),Ne(12104358));Et.position.set(-kn/2+.3,Ci/2+.2,-En/2+1.6+rt*2.6),t.add(Et)}r(-kn/2+.4,.7,0,.5,1.4,En-1.6,Ne(13157044)),r(-kn/2+.4,Ci-.5,0,.5,.6,En-1.6,Ne(13157044));const h=new g(new F(11,.2,22),Ne(9145222));h.position.set(-kn/2-5.2,.4,-2),t.add(h);for(let rt=0;rt<5;rt++){const Et=new g(new F(.18,.04,3.2),Ne(15131346));Et.position.set(-kn/2-2.6,.52,-8+rt*3.6),t.add(Et)}const u=-kn/2-3.4,f=new g(new ot(2,2,15,18),Ne(15921906));f.rotation.x=Math.PI/2,f.position.set(u,3.4,1),t.add(f);const x=new g(new ot(2.02,2.02,15,18,1,!0,Math.PI,Math.PI),Ne(11120307));x.rotation.x=Math.PI/2,x.position.set(u,3.4,1),t.add(x);const y=new g(new F(.16,.34,12.6),Ne(2765112));y.position.set(u+1.95,4,1),t.add(y);for(let rt=0;rt<16;rt++){const Et=new g(new F(.1,.26,.26),Ne(1909801));Et.position.set(u+2.02,4,-4.6+rt*.78),t.add(Et)}const p=new g(new F(.1,.16,13.4),Ne(11549236));p.position.set(u+1.96,2.9,1),t.add(p);const m=new g(new Tn(2,3.2,18),Ne(15921906));m.rotation.x=Math.PI/2,m.position.set(u,3.4,-8.6),t.add(m);const M=new o0;M.moveTo(0,0),M.lineTo(0,4.6),M.lineTo(3,0),M.closePath();const v=new _l(M,{depth:.3,bevelEnabled:!1}),S=new g(v,Ne(11549236));S.rotation.y=Math.PI/2,S.position.set(u+.15,4.6,-6.9),t.add(S);const L=new o0;L.moveTo(.1,1.9),L.lineTo(.1,2.7),L.lineTo(1.35,1.9),L.closePath();const U=new _l(L,{depth:.34,bevelEnabled:!1}),P=new g(U,Ne(15921906));P.rotation.y=Math.PI/2,P.position.set(u+.13,4.6,-6.9),t.add(P);const k=new g(new F(.3,.3,5.4),Ne(15263978));k.position.set(u,3.6,-8.4),t.add(k);const C=new g(new Tn(2,3,18),Ne(15921906));C.rotation.x=-Math.PI/2,C.position.set(u,3.4,9.8),t.add(C);const _=new g(new ot(.9,.9,3.4,14),Ne(14211290));_.rotation.x=Math.PI/2,_.position.set(u+2.4,1.7,2.6),t.add(_);const w=new g(new si(.82,14),Ne(2304560));w.rotation.y=Math.PI/2,w.position.set(u+2.42,1.7,4.32),t.add(w);const N=new g(new F(.26,.3,6),Ne(15000806));N.position.set(u+1,2.6,1),N.rotation.z=-.06,t.add(N),[[-5.2],[3.6]].forEach(([rt])=>{const Et=new g(new ot(.1,.1,1.5,8),Ne(9212310));Et.position.set(u+.6,1.6,rt),t.add(Et);const Bt=new g(new ot(.55,.55,.3,12),Ne(2369580));Bt.rotation.z=Math.PI/2,Bt.position.set(u+.6,.85,rt),t.add(Bt)});const D=new g(new F(2.6,1.5,1.6),Ne(13157560));D.position.set(-kn/2-1.3,2.6,6.2),t.add(D);const B=new g(new Se(80,30),new kt({color:14478068}));B.rotation.y=Math.PI/2,B.position.set(-kn/2-40,8,0),t.add(B);for(let rt=0;rt<6;rt++){const Et=-9.5+rt*3.8;r(Et,.55,-En/2+1.5,3,1.1,.9,Ne(12104358)),r(Et,1.14,-En/2+1.5,3.2,.08,1.1,Ne(14209734)),r(Et,1.75,-En/2+1.05,.5,.5,.1,new kt({color:2767432})),r(Et,2.35,-En/2+.7,3.4,.5,.1,new kt({color:2050666})),r(Et,2.05,-En/2+.8,.12,1,.12,o)}const W=6.4;r(0,W,-2,8,2,.25,Ne(1712688)),[-.6,-.15,.3,.75].forEach(rt=>{r(0,W+rt,-1.86,7.4,.18,.04,new kt({color:14214304}))}),r(-2.4,W+1.15,-2,.06,.5,.06,o),r(2.4,W+1.15,-2,.06,.5,.06,o),[-1,1].forEach(rt=>{for(let Et=0;Et<3;Et++){const Bt=2+Et*2.2;for(let ct=0;ct<4;ct++){const xt=rt*(2.2+ct*.62);r(xt,.45,Bt,.56,.1,1.7,Ne(3820122)),r(xt,.72,Bt-.75,.56,.5,.1,Ne(3820122))}}});for(let rt=0;rt<4;rt++){const Et=-8+rt*1.8,Bt=new g(new ot(.06,.06,1,8),o);Bt.position.set(Et,.5,4.4),t.add(Bt);const ct=new g(new ot(.18,.18,.06,10),o);if(ct.position.set(Et,.03,4.4),t.add(ct),rt<3){const xt=new g(new F(1.8,.07,.02),Ne(9058890));xt.position.set(Et+.9,.9,4.4),t.add(xt)}}[[-6,2],[0,2],[6,2],[-6,-6],[6,-6]].forEach(([rt,Et])=>{const Bt=new g(new F(3,.08,1),new kt({color:16775400}));Bt.position.set(rt,Ci-.22,Et),t.add(Bt)}),[[-6,0],[6,0]].forEach(([rt,Et])=>{const Bt=new Ae(16773848,.6,24,1.4);Bt.position.set(rt,Ci-1,Et),t.add(Bt)}),os(t,{D:En,doorW:a,H:6.5});const H=new Yt;H.position.set(0,0,-En/2+5);const st=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));st.rotation.x=-Math.PI/2,st.position.y=.06,H.add(st),t.add(H);const Y={minX:-kn/2+.9,maxX:kn/2-.9,minZ:-En/2+.9,maxZ:En/2-.9};let lt=0;const _t=rt=>{lt+=rt,st.scale.setScalar(1+Math.sin(lt*2.3)*.05)};return{scene:t,bounds:Y,camDist:13,hotspot:{x:0,z:-En/2+5,r:2.4},door:{x:0,z:En/2-1.6,r:1.8},update:_t}}const ti=30,ei=26,qn=11;function we(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function pb(i){const t=new Hi;t.background=new se(13161692),t.fog=new Mi(13161692,70,130),t.add(new Gs(16777215,.95)),t.add(new Vi(15134968,10130568,.85));const e=new Eo(16773848,.7);e.position.set(-10,16,10),t.add(e);const n=we(11117722),s=we(14867920);we(15526886);const o=we(3356219),r=we(11023406),a=we(9409948,{metalness:.5,roughness:.45}),c=(C,_,w,N,D,B,W)=>{const H=new g(new F(N,D,B),W);return H.position.set(C,_,w),t.add(H),H};c(0,-.1,0,ti,.2,ei,n),c(0,-.16,-9.6,ti,.2,6.4,we(7039074));for(let C=0;C<34;C++)c(-ti/2+.6+C*.88,.02,-9.6,.3,.14,6.2,we(6116168));[-10.9,-8.3].forEach(C=>{c(0,.14,C,ti,.14,.16,a)}),c(0,.12,-6.3,ti,.24,.6,s),c(0,.03,-6.85,ti,.02,.24,new kt({color:14202954}));for(let C=0;C<8;C++)c(-12+C*3.4,.03,-5.2,1.4,.02,.14,new kt({color:14202954}));c(0,qn/2,-ei/2,ti,qn,.5,s),c(-ti/2,qn/2,0,.5,qn,ei,s),c(ti/2,qn/2,0,.5,qn,ei,s);const l=3.6;[-1,1].forEach(C=>{c(C*(ti/2+l/2)/2,qn/2,ei/2,ti/2-l/2,qn,.5,s)}),c(0,qn-.7,ei/2,l,1.4,.5,s),c(0,qn,0,ti,.3,ei,we(14209734));for(let C=0;C<7;C++){const _=-11+C*3.8,w=new g(new In(9.4,.14,6,18,Math.PI),a);w.position.set(0,qn-6.4,_),w.rotation.y=Math.PI/2,w.rotation.z=0,w.scale.set(1,.52,1),t.add(w),c(0,qn-5.6,_,.1,.1,.1,a)}[-1,1].forEach(C=>{const _=new g(new F(ti,.18,9.4),we(12894132));_.position.set(0,qn-2.6,C*4.4),_.rotation.x=C*.3,t.add(_)}),c(0,qn-2.2,0,ti-2,.1,1.5,new kt({color:15266552})),[-12,-6,6,12].forEach(C=>{[-3,6.6].forEach(_=>{c(C,qn/2-1.6,_,.42,qn-3.2,.42,we(12104356)),c(C,qn-3.3,_,1.1,.3,1.1,we(10130568))})}),[-9,-3,3,9].forEach(C=>{const _=new g(new Tn(.62,.4,12),we(10133670));_.position.set(C,6.6,1.6),t.add(_);const w=new g(new qt(.22,10,8),new kt({color:16773327}));w.position.set(C,6.36,1.6),t.add(w)});const d=new Ae(16773330,.5,26,1.6);d.position.set(0,6.2,1.6),t.add(d);const h=-9.5,u=(C,_)=>{c(C,2.6,h,_,2.4,2.9,we(4156242)),c(C,3.9,h,_-.2,.42,2.5,we(14210764)),c(C,1.35,h,_,.3,2.7,o),c(C,3.05,h+1.48,_-.5,1,.06,we(15262932));const w=Math.floor((_-1.2)/.95);for(let D=0;D<w;D++){const B=C-(_-1.4)/2+D*((_-1.4)/Math.max(1,w-1));c(B,3.08,h+1.52,.62,.72,.05,we(2767428))}[-1,1].forEach(D=>{c(C+D*(_-.9)/2,2.5,h+1.5,.8,2,.06,we(3100994)),c(C+D*(_-.9)/2,3,h+1.54,.5,.6,.04,we(2767428))}),[-1,1].forEach(D=>{const B=C+D*(_/2-2.2);c(B,.95,h,1.9,.5,2.2,o),[-.7,.7].forEach(W=>{[-.75,.75].forEach(H=>{const st=new g(new ot(.44,.44,.18,12),we(2829874));st.rotation.x=Math.PI/2,st.rotation.z=Math.PI/2,st.position.set(B+H,.44,h+W),t.add(st)})})});const N=new Ae(16771512,.25,10,1.8);N.position.set(C,3.1,h+1),t.add(N)};u(-4.6,11.4),u(-13.4,6.4);const f=8.6;c(f,2.5,h,9.4,2.3,2.9,we(10104618)),c(f,3.85,h,8.8,.4,2.5,we(14210764)),c(f,1.3,h,9.4,.3,2.7,o),c(f+3.4,3.1,h,2.4,2.8,2.9,we(10104618)),c(f+4.55,3.5,h,.1,1.2,2.2,we(1976883)),[-1,1].forEach(C=>{c(f+3.4,3.5,h+C*1.48,1.6,1,.06,we(1976883))}),c(f+5,1.9,h,1,1.1,2.6,we(9054758)),[-.9,.9].forEach(C=>{const _=new g(new si(.2,12),new kt({color:16774872}));_.rotation.y=Math.PI/2,_.position.set(f+5.52,1.95,h+C),t.add(_)}),c(f,2.05,h+1.48,8.6,.3,.05,we(15262932)),c(f-1,3,h+1.52,1.5,.7,.05,we(15262932)),c(f-4.9,1.7,h,.5,.7,1.6,o),c(f-1.6,4.5,h,.1,.8,.1,a),c(f-1.6,5,h,1.6,.1,.1,a),c(-3.6,5,-1.6,5.6,2,.24,o);const x=new g(new Se(5.3,1.75),new kt({color:1055266}));x.position.set(-3.6,5,-1.46),t.add(x);for(let C=0;C<4;C++)c(-5.8,5.55-C*.36,-1.45,3,.12,.03,new kt({color:14202954})),c(-1.9,5.55-C*.36,-1.45,1.1,.12,.03,new kt({color:5949600}));c(-3.6,6.35,-1.6,5.9,.2,.34,a),[-1,1].forEach(C=>c(-3.6+C*2.6,6.6,-1.6,.1,.6,.1,a));const y=new g(new ot(.85,.85,.24,24),o);y.rotation.x=Math.PI/2,y.position.set(6.5,6.4,-2.2),t.add(y);const p=new g(new si(.72,24),new kt({color:16052970}));p.position.set(6.5,6.4,-2.07),t.add(p),[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(C=>{c(6.5+Math.sin(C)*.55,6.4+Math.cos(C)*.55,-2.05,.06,.16,.03,o)});const m=c(6.5,6.4+.22,-2.04,.05,.44,.03,o);m.rotation.z=.4;const M=c(6.5,6.4+.3,-2.03,.04,.6,.03,o);M.rotation.z=-1.1,[-9,-4.5,0,4.5,9].forEach(C=>{c(C,1.5,-ei/2+.6,3,1,.7,we(9407104)),c(C,2.15,-ei/2+.62,3.2,.3,.8,s);for(let _=0;_<7;_++)c(C-1.2+_*.4,2.5,-ei/2+.72,.05,.9,.05,we(10133670));c(C,3.5,-ei/2+.45,2.4,.9,.1,we(2771562)),c(C,3.5,-ei/2+.5,1.4,.2,.04,new kt({color:14209728}))}),[-8,-2,4,10].forEach(C=>{c(C,.45,1,2.6,.16,.8,we(9071178)),c(C,.72,.62,2.6,.5,.12,we(9071178)),[-1.1,1.1].forEach(_=>c(C+_,.22,1,.12,.44,.7,o))});const v=c(-11,.9,4.2,1.6,.2,.9,we(10133670));v.position.y=.85,c(-11,1.35,3.8,.08,.9,.08,we(10133670)),[-.6,.6].forEach(C=>{const _=new g(new ot(.22,.22,.1,10),o);_.rotation.z=Math.PI/2,_.position.set(-11+C,.55,4.2),t.add(_)}),c(-9.4,.35,4.4,.7,.7,.5,we(10111546)),c(-9.4,.85,4.4,.6,.4,.45,we(3824250)),c(-12.5,1.1,8,3.4,2.2,2,we(13156526)),c(-12.5,2.35,8,3.8,.3,2.4,r),c(-12.5,1.55,7,3,.2,.5,we(9077880));for(let C=0;C<6;C++)c(-13.7+C*.5,1.95,6.95,.24,.3,.2,we([11553338,3828400,4889178][C%3]));c(-12.5,3,8,2,.6,.1,new kt({color:15262416})),os(t,{D:ei,doorW:l,H:6.5});const S=new Yt;S.position.set(0,0,-4.4);const L=new g(new ss(1.5,1.85,28),new kt({color:16767370,transparent:!0,opacity:.5,side:Ce}));L.rotation.x=-Math.PI/2,L.position.y=.06,S.add(L),t.add(S);const U={minX:-ti/2+1,maxX:ti/2-1,minZ:-ei/2+1,maxZ:ei/2-1};let P=0;const k=C=>{P+=C,L.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:U,camDist:14,hotspot:{x:0,z:-4.4,r:2.4},door:{x:0,z:ei/2-1.6,r:1.8},update:k}}const mb={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function _e(i,t={}){return new Zt({color:i,roughness:.9,metalness:0,...t})}let co=null;function gb(){if(co)return co;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return co=new en(i),co.colorSpace=ve,co.wrapS=co.wrapT=$e,co.repeat.set(5,12),co}let lo=null;function _b(){if(lo)return lo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return lo=new en(i),lo.colorSpace=ve,lo.wrapS=lo.wrapT=$e,lo.repeat.set(4,14),lo}let ho=null;function xb(){if(ho)return ho;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return ho=new en(i),ho.colorSpace=ve,ho.wrapS=ho.wrapT=$e,ho.repeat.set(4,14),ho}let uo=null;function vb(){if(uo)return uo;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return uo=new en(i),uo.colorSpace=ve,uo.wrapS=uo.wrapT=$e,uo.repeat.set(1,6),uo}function wb(i){if(i.id==="gem")return nb(i);if(i.id==="mosque")return sb();if(i.id==="pyramids")return rb();if(i.id==="uni")return ab();if(i.id==="mall")return lb();if(i.id==="cinema")return db();if(i.id==="party")return hb();if(i.id==="station")return ub();if(i.id==="airport")return fb();if(i.id==="train")return pb();const t=new Hi;t.background=new se(2365478),t.fog=new Mi(2365478,26,48);const e=mb[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new F(a,.2,c),_e(5521978)),u=new g(new F(2.4,.04,c-1),_e(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new Zt({map:vb(),roughness:1})),t.add(u));const f=_e(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([D,B,W,H,st,Y])=>{const lt=new g(new F(H,st,Y),f);lt.position.set(D,B,W),t.add(lt)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([N,D])=>{const B=new g(new F(a/2-x/2,l,.3),f);B.position.set(N,l/2,D),t.add(B)});const y=new g(new F(x,.8,.3),f);y.position.set(0,l-.4,c/2),t.add(y),os(t,{D:c,doorW:x,H:l});const p=new g(new F(a,.2,c),_e(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let N=0;N<5;N++){const D=new g(new F(a,.22,.3),_e(2760218));D.position.set(0,l-.16,-c/2+2.6+N*5.2),t.add(D)}[6,-2,-9].forEach(N=>{const D=new Ae(16763274,7,14,2);D.position.set(0,l-.8,N),t.add(D)}),[-1,1].forEach(N=>{for(let D=0;D<9;D++){const B=new g(new qt(.07,6,5),_e(16767392,{emissive:16757575,emissiveIntensity:1.6}));B.position.set(N*(a/2-1.9),l-.7,-c/2+2+D*2.8),t.add(B)}})}if(i.interior){const N=new ja().load("/emy-world-3d/"+i.interior);N.colorSpace=ve;const D=960/1200,B=a/l;o?(N.repeat.set(1,l/a*D),N.offset.set(0,.22)):s?(N.repeat.set(1,l/a*D),N.offset.set(0,.3)):n?(N.repeat.set(1,l/a*D),N.offset.set(0,.47)):B>D?(N.repeat.set(D/B,1),N.offset.set((1-D/B)/2,0)):(N.repeat.set(1,B/D),N.offset.set(0,(1-B/D)/2));const W=new g(new Se(a-.3,l-.2),new kt({map:N,toneMapped:!1}));W.position.set(0,(l-.2)/2,-c/2+.19),t.add(W)}const m=new g(new Se(6,1.7),new kt({map:b2(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const _t=new g(new Se(11,5.4),new kt({color:16773839}));_t.position.set(0,2.6,-c/2+.3),t.add(_t);const rt=new g(new F(11.8,6.2,.3),_e(1774112));rt.position.set(0,2.6,-c/2+.05),t.add(rt)}const N=_e(6039090),D=_e(6958138),B=_e(2756632),W=5,H=4,st=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),Y=_e(2831696),lt=_e(9068357);for(let _t=0;_t<W;_t++)for(const rt of[-1,1])for(let Et=0;Et<H;Et++){const Bt=rt*(1.7+Et*.92),ct=-4.9+_t*1.5,xt=.06+_t*.13,Dt=new Yt;Dt.position.set(Bt,xt,ct),t.add(Dt);const Nt=new g(new F(.66,xt+.06,.7),B);Nt.position.y=-(xt+.06)/2+.02,Dt.add(Nt);const te=new g(new F(.64,.16,.6),N);te.position.set(0,.3,.02),Dt.add(te);const Qt=new g(new F(.64,.62,.13),D);Qt.position.set(0,.6,-.24),Qt.rotation.x=-.14,Dt.add(Qt);const Ct=new g(new F(.5,.16,.14),N);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Dt.add(Ct);for(const Ut of[-1,1]){const dt=new g(new F(.09,.12,.58),B);dt.position.set(Ut*.365,.44,0),Dt.add(dt)}if(st.has(`${_t}-${rt>0?1:0}-${Et}`)){const Ut=new g(new Pi(.16,.22,3,10),Y);Ut.position.set(0,.62,-.06),Ut.scale.set(1,1,.7),Dt.add(Ut);const dt=new g(new qt(.095,12,10),lt);dt.position.set(0,.94,-.08),Dt.add(dt);const E=new g(new qt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),_e(2759700));E.position.set(0,.95,-.09),Dt.add(E);for(const Q of[-1,1]){const J=new g(new Pi(.075,.22,3,8),Y);J.position.set(Q*.1,.4,.2),J.rotation.x=Math.PI*.42,Dt.add(J)}}}}else if(r){h.material=new Zt({map:o?xb():s?_b():gb(),roughness:1});const N=_e(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(W=>{[-1,1].forEach(H=>{const st=W.z0-W.z1,Y=new g(new F(.4,l,st),N);if(Y.position.set(H*W.x,l/2,(W.z0+W.z1)/2),t.add(Y),W.x>a/2-2.5){const lt=new g(new F(.1,.5,st-.4),_e(o?9187130:s?3108730:12077119));lt.position.set(H*(W.x-.24),2.9,(W.z0+W.z1)/2),t.add(lt)}})});const B=new g(new F(a,l,.4),N);if(B.position.set(0,l/2,-c/2-.1),t.add(B),n){const W=new Yt;W.position.set(-3.1,0,7.5);const H=new g(new F(2.6,2.5,2.2),_e(15786696));H.position.y=1.25,W.add(H);for(let Et=0;Et<5;Et++){const Bt=new g(new F(.5,2.5,2.22),_e(Et%2?12077119:15786696));Bt.position.set(-1.04+Et*.52,1.25,0),W.add(Bt)}const st=new g(new F(2.8,.14,2.4),_e(15258798));st.position.y=1.05,W.add(st);const Y=new g(new F(2.9,.12,1.1),_e(12077119));Y.position.set(0,2.7,1.5),Y.rotation.x=-.22,W.add(Y),t.add(W);const lt=new Yt;lt.position.set(3.2,0,5.5);const _t=new g(new F(1.8,.1,.5),_e(9071172));_t.position.y=.45,lt.add(_t);const rt=new g(new F(1.8,.45,.1),_e(9071172));rt.position.set(0,.75,-.2),lt.add(rt),[-.7,.7].forEach(Et=>{const Bt=new g(new F(.12,.45,.42),_e(7032625));Bt.position.set(Et,.22,0),lt.add(Bt)}),t.add(lt)}(s||o)&&([-2.6,2.6].forEach((W,H)=>{const st=new Yt;st.position.set(W,0,o?H?.4:3.8:H?4.6:8.4);const Y=new g(new ot(.72,.72,.08,20),_e(15127472));Y.position.y=.74,st.add(Y);const lt=new g(new ot(.07,.09,.74,8),_e(4864556));lt.position.y=.37,st.add(lt);const _t=new g(new ot(.34,.34,.06,12),_e(3812900));_t.position.y=.03,st.add(_t),[-1,1].forEach(rt=>{const Et=new g(new F(.5,.06,.5),_e(9071172));Et.position.set(rt*.95,.46,0),st.add(Et);const Bt=new g(new F(.06,.5,.5),_e(9071172));Bt.position.set(rt*1.18,.72,0),st.add(Bt);const ct=new g(new F(.44,.44,.06),_e(7032625));ct.position.set(rt*.95,.22,0),st.add(ct)}),t.add(st)}),[-1,1].forEach(W=>{const H=new g(new ot(.42,.32,.7,10),_e(11037002));H.position.set(W*(a/2-1.6),.35,2.2),t.add(H);const st=new g(new qt(.55,10,8),_e(4156218));st.position.set(W*(a/2-1.6),1.05,2.2),t.add(st)})),[8,1,-6].forEach(W=>{[-1,1].forEach(H=>{const st=new g(new ot(.07,.09,3.2,8),_e(3813414));st.position.set(H*(a/2-.9),1.6,W),t.add(st);const Y=new g(new qt(.16,10,8),_e(16767392,{emissive:16757575,emissiveIntensity:1.4}));Y.position.set(H*(a/2-.9),3.3,W),t.add(Y);const lt=new Ae(16760954,5,11,2);lt.position.set(H*(a/2-.9),3.2,W),t.add(lt)})})}else if(e==="gallery"){for(let N=0;N<4;N++){const D=new g(new F(1.6,1.1,1.6),_e(15128248));D.position.set(-3.9+N*2.6,.55,-4.6),t.add(D);const B=new g(new F(1.2,1.2,1.2),_e(10475240,{transparent:!0,opacity:.35,roughness:.1}));B.position.set(-3.9+N*2.6,1.8,-4.6),t.add(B);const W=new g(new Rl(.32,0),_e(16767370,{emissive:6967840}));W.position.set(-3.9+N*2.6,1.8,-4.6),t.add(W)}[-1,1].forEach(N=>{const D=new g(new ot(.5,.55,l,10),_e(15128248));D.position.set(N*(a/2-.8),l/2,2),t.add(D)})}else{const N=new g(new ot(1.4,1.4,.15,16),_e(15128248));N.position.set(0,.9,-4.5),t.add(N);const D=new g(new ot(.16,.16,.9,8),_e(7034176));D.position.set(0,.45,-4.5),t.add(D);const B=new g(new F(5,2.4,.5),_e(9136970));B.position.set(-5,1.2,-c/2+.5),t.add(B);const W=new g(new si(2.4,20),_e(14048384));W.rotation.x=-Math.PI/2,W.position.set(0,.02,-2.5),t.add(W)}const M=new Yt;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const v=new g(new In(r?.9:1.2,r?.07:.09,8,24),_e(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));v.rotation.x=-Math.PI/2,v.position.y=.06,M.add(v);const S=new g(new si(r?.55:.75,20),_e(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));S.rotation.x=-Math.PI/2,S.position.y=.03,M.add(S);const L=new Ae(16763274,n?2.5:5,6,2);if(L.position.set(0,1.2,0),M.add(L),r){const N=new g(new ot(.02,.02,2.2,6),_e(2761504));N.position.y=l-1.1,M.add(N);const D=new g(new Tn(.5,.42,12,1,!0),_e(9071162,{side:Ce}));D.position.y=l-2.3,M.add(D);const B=new g(new qt(.15,10,8),_e(16769968,{emissive:16760944,emissiveIntensity:1.6}));B.position.y=l-2.45,M.add(B)}t.add(M);const U=new Vi(16770756,4864564,1.25);t.add(U);const P=new Ae(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const N=new Ae(16765600,12,16,2);N.position.set(0,l-1.4,c/2-3.2),t.add(N)}const k=new Ae(11059455,40,20,2);k.position.set(0,3,-c/2+1.4),t.add(k);const C=new Ae(16752320,24,18,2);C.position.set(-5,2.6,-4),t.add(C);let _=0;const w=N=>{_+=N,S.scale.setScalar(1+Math.sin(_*2.2)*.08),v.scale.setScalar(1+Math.sin(_*3)*.04),L.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:w}}const al=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Qa=al.length;let $c=null;function E1(){if($c)return $c;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),$c=new en(i),$c}function Us(i,t={}){return new Zt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function yb(i,t){const e=new Yt,n=Us(t),s=Us(new se(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Us(1781611),r=Us(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new ot(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new qt(.055,8,6),Us(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const x=f/8*Math.PI*2,y=new g(new F(.014,.3,.014),o);y.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(y)}const l=new g(new Tn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new qt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new ot(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new In(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new ot(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new ot(.078,.078,.06,14),Us(8004624));r.position.y=.12,e.add(r);const a=new g(new ot(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new ot(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new ot(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new ot(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new qt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new ot(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new ot(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new qt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Us(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new Rl(.072,0),r),u=new G(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new Pi(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new qt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new Tn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new In(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new F(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new ot(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new ot(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new ot(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new si(.105,20),Us(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new qt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new ot(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new ot(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new F(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new qt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new In(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new ot(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new ot(.155,.155,.012,16),Us(16250086));r.position.y=.265,e.add(r);const a=new g(new In(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new ot(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new ot(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new F(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let fo=null;function Mb(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;fo=fo||new t,fo.state==="suspended"&&fo.resume();const e=fo.currentTime;[880,1320].forEach((n,s)=>{const o=fo.createOscillator(),r=fo.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(fo.destination),o.start(a),o.stop(a+.36)})}catch{}}function Sb({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(y,p,m,M,v){const S=new Yt;S.position.set(p,m,M);const L=yb(y.kind,y.color);L.scale.setScalar(.75),S.add(L);const U=[];L.traverse(C=>{C.isMesh&&C.material&&C.material.emissiveIntensity!==void 0&&U.push(C.material)});const P=new $m(new n0({map:E1(),color:y.color,transparent:!0,blending:kr,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,S.add(P),v.add(S);const k={def:y,group:S,glow:P,mats:U,baseY:m,phase:Math.random()*6.28,scene:v};return n.push(k),k}function c(y){y.scene.remove(y.group),y.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(y);p>=0&&n.splice(p,1)}function l(y,p,m){const M=[];for(let v=0;v<14;v++){const S=new $m(new n0({map:E1(),color:m,transparent:!0,blending:kr,depthWrite:!1,opacity:1})),L=Math.random()*Math.PI*2,U=.6+Math.random()*1.4;S.position.copy(p),S.scale.setScalar(.14+Math.random()*.1),S.userData.v=new G(Math.cos(L)*(.6+Math.random()),U,Math.sin(L)*(.6+Math.random())),y.add(S),M.push(S)}s.push({sprites:M,life:0})}function d(y){const p=y.group.position.clone();p.y+=.25;const m=y.scene,M=y.def.color;c(y),l(m,p,M),Mb(e.size),e.has(y.def.id)||e.add(y.def.id),i&&i(y.def,e.size),e.size>=Qa&&!r&&(r=!0,t&&t())}function h(y,p){al.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const M=p.places.get(m.street.near);if(!M)return;const v=M.entrance.x-M.center.x,S=M.entrance.z-M.center.z,L=Math.hypot(v,S)||1,U=v/L,P=S/L,k=M.entrance.x+U*2.6-P*m.street.side*3.4,C=M.entrance.z+P*2.6+U*m.street.side*3.4,_=(p.heightAt(k,C)||0)+.78;a(m,k,_,C,y)})}function u(y,p){al.filter(m=>m.place===y).forEach(m=>{if(e.has(m.id)||n.some(L=>L.def.id===m.id))return;const M=p.bounds,v=m.side*Math.max(1.2,M.maxX-1.9),S=M.minZ+m.depth*(M.maxZ-M.minZ);a(m,v,.78,S,p.scene)})}function f(y,p,m){o+=y;for(let M=n.length-1;M>=0;M--){const v=n[M];if(!(v.scene===m))continue;v.group.position.y=v.baseY+Math.sin(o*1.7+v.phase)*.07,v.group.rotation.y+=y*.9;const L=.55+.45*Math.sin(o*2.4+v.phase);v.glow.scale.setScalar(.72+L*.3),v.glow.material.opacity=.22+L*.22;for(const k of v.mats)k.emissiveIntensity=.34+L*.42;const U=v.group.position.x-p.x,P=v.group.position.z-p.z;U*U+P*P<1.15*1.15&&d(v)}for(let M=s.length-1;M>=0;M--){const v=s[M];v.life+=y;const S=v.life/.85;for(const L of v.sprites)L.position.addScaledVector(L.userData.v,y),L.userData.v.y-=y*2.2,L.material.opacity=Math.max(0,1-S);if(S>=1){for(const L of v.sprites)L.parent&&L.parent.remove(L),L.material.dispose();s.splice(M,1)}}}function x(y){e.clear(),(y||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Qa}return{addStreet:h,addInterior:u,update:f,setFound:x,get found(){return e},get count(){return e.size},get items(){return al},live:n}}function bb(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new en(i);return n.colorSpace=ve,n.wrapS=n.wrapT=$e,n.repeat.set(18,18),n}function Eb(){const i=new Yt,t=new Zt({color:7031342,roughness:.85}),e=new Zt({color:14272676,roughness:.8}),n=new Zt({color:15918797,roughness:.95,side:Ce,emissive:16767392,emissiveIntensity:.12}),s=new g(new F(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const x=new g(new Tn(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,f*3.4),i.add(x)});const o=new g(new F(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const x=new g(new F(.1,.16,5.2),e);x.position.set(f*1.1,.6,0),i.add(x)});const r=new g(new ot(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new ot(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new Ln,n),l=new Ln;l.setAttribute("position",new Xe([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new qt(.14,10,8),new Zt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new ot(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new Ae(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function Tb({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new Se(300,340),new Zt({map:bb(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Zt({color:12428926,roughness:1}),o=new g(new F(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Zt({color:8018490,roughness:.95}),a=new g(new F(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let y=0;y<4;y++)[-1,1].forEach(p=>{const m=new g(new ot(.13,.13,1.6,7),r);m.position.set(t+1.5+y*4,e+.1,p*1.5),i.add(m)});const c=Eb();c.visible=!1,i.add(c);const l=new f2([new G(t+8,0,0),new G(t+26,0,6),new G(t+48,0,-18),new G(t+40,0,-52),new G(t+10,0,-46),new G(t+2,0,-8),new G(t+8,0,0)]);let d=0,h=!1;const u=42,f=new G,x=new G;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(y,p,m){if(!h)return null;d=Math.min(1,d+y/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),x),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(x.x-f.x,x.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const v=new G(Math.sin(M),0,Math.cos(M)),S=c.position.y+.56;return p.position.set(f.x+v.x*.6,S,f.z+v.z*.6),p.rotation.y=M,m&&(m.position.set(f.x-v.x*1.1+v.z*.5,S,f.z-v.z*1.1-v.x*.5),m.rotation.y=M),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const on=i=>document.getElementById(i),T2="emyworld3d.save.v1",Bs=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),me={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Oa=!1;const $r=on("game"),Ms=new wM({canvas:$r,antialias:!0,powerPreference:"high-performance"});Ms.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ms.setSize(window.innerWidth,window.innerHeight);Ms.outputColorSpace=ve;Ms.toneMapping=N1;Ms.toneMappingExposure=1.12;Ms.shadowMap.enabled=!0;Ms.shadowMap.type=D1;const fi=new ui(58,window.innerWidth/window.innerHeight,.1,500),nn=new Hi;nn.background=new se(16238224);nn.fog=new Mi(16238224,110,420);const Wa=new G(-.62,.3,-.72).normalize(),A2=new g(new qt(320,32,20),new vs({side:pi,depthWrite:!1,uniforms:{top:{value:new se(3878758)},mid:{value:new se(13197662)},low:{value:new se(16758906)},bot:{value:new se(16769200)},sunDir:{value:Wa}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));nn.add(A2);const wl=new g(new si(7,32),new kt({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),yl=new g(new si(15,32),new kt({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:kr}));wl.renderOrder=-2;yl.renderOrder=-3;nn.add(yl);nn.add(wl);const Ab=new Vi(16769725,11044703,1.75);nn.add(Ab);const ii=new Eo(16761466,2.4);ii.position.copy(Wa).multiplyScalar(90);ii.castShadow=!0;ii.shadow.mapSize.set(1024,1024);ii.shadow.camera.left=-42;ii.shadow.camera.right=42;ii.shadow.camera.top=42;ii.shadow.camera.bottom=-42;ii.shadow.camera.near=1;ii.shadow.camera.far=220;ii.shadow.bias=-8e-4;ii.shadow.normalBias=.04;nn.add(ii);nn.add(ii.target);const R2=new Eo(10467040,.5);R2.position.set(30,18,40);nn.add(R2);const C2=new Eo(16760970,.95);C2.position.set(34,26,88);nn.add(C2);const l0=new Yt,Rb=new kt({color:8215122,fog:!0}),T1=new kt({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new F(s,n,s),i%3===0?T1:Rb);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,l0.add(o),i%7===0){const r=new g(new ot(.9,1.5,n+14,8),T1);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),l0.add(r)}}nn.add(l0);const dn=$S(nn),tr=Sb({onPick:(i,t)=>{me.found.push(i.id),So(),Li(),Vs(`وجدت ${i.name} — ${Bs(t)} من ${Bs(Qa)}`,3e3)},onAllFound:()=>{me.unlockedRide=!0,Li(),Vs("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function N0(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}N0(nn);await Promise.race([dn.ready,new Promise(i=>setTimeout(i,5e3))]);tr.addStreet(nn,dn);let d0=-1/0;dn.places.forEach(i=>{d0=Math.max(d0,i.center.x)});const tc=Tb({scene:nn,dockX:d0+18}),Xt=E2({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=E2({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});nn.add(Xt.root);nn.add(ge.root);N0(Xt.root);N0(ge.root);const Ml=Math.PI/2,gs=new G(-20,.06,0);Xt.root.position.copy(gs);Xt.root.rotation.y=Ml;ge.root.position.set(gs.x+1.2,.12,gs.z+1.6);const $o=new Yt,Ll=new g(new In(1.6,.1,8,30),new kt({color:16767370,transparent:!0,opacity:.95}));Ll.rotation.x=-Math.PI/2;Ll.position.y=.16;const F0=new g(new ot(.8,.8,8,14,1,!0),new kt({color:16767370,transparent:!0,opacity:.14,side:Ce,depthWrite:!1}));F0.position.y=4;$o.add(Ll,F0);nn.add($o);const Te={yaw:Ml+Math.PI,pitch:.33,dist:10.5},_n=new G(gs.x,1.2,gs.z);let P2=-10,Br="third";const Ji=new URLSearchParams(location.search);if(Ji.has("px")){const i=parseFloat(Ji.get("px")),t=parseFloat(Ji.get("pz")),e=dn.heightAt(i,t);Xt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),Te.yaw=parseFloat(Ji.get("yaw")||"0"),Te.pitch=parseFloat(Ji.get("pitch")||"0.33"),Te.dist=parseFloat(Ji.get("dist")||"10.5"),_n.set(i,1.2,t),Ji.has("pyaw")&&(Xt.root.rotation.y=parseFloat(Ji.get("pyaw")))}const A1=Ji.has("pyaw")?parseFloat(Ji.get("pyaw")):null;function uh(i){for(const t of dn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const Zc={x:-14.45,z:-28.2},Cb={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(Cb).map(([i,t])=>[i,{pos:[t.pos[0]+Zc.x,t.pos[1],t.pos[2]+Zc.z],target:[t.target[0]+Zc.x,t.target[1],t.target[2]+Zc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function Pb(i){if(window.__freeCam){const r=window.__freeCam;fi.position.set(r.pos[0],r.pos[1],r.pos[2]),fi.lookAt(r.target[0],r.target[1],r.target[2]),Xt.root.visible=!1,ge.root.visible=!1;return}if(Br==="first"){const r=Xt.root.position.clone();r.y+=1.62;const a=new G(Math.sin(Xt.root.rotation.y),0,Math.cos(Xt.root.rotation.y));r.addScaledVector(a,.14),fi.position.copy(r);const c=new G(-Math.sin(Te.yaw)*Math.cos(Te.pitch),-Math.sin(Te.pitch),-Math.cos(Te.yaw)*Math.cos(Te.pitch));fi.lookAt(r.clone().add(c)),Xt.root.visible=!1;return}Xt.root.visible=!0;const t=(dn.interiors||[]).find(r=>_n.x>r.minX&&_n.x<r.maxX&&_n.z>r.minZ&&_n.z<r.maxZ),e=t?Math.min(Te.dist,4.4):Te.dist,n=new G(Math.sin(Te.yaw)*Math.cos(Te.pitch),Math.sin(Te.pitch),Math.cos(Te.yaw)*Math.cos(Te.pitch)).multiplyScalar(e);let s=_n.clone().add(n);if(Jo==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=_n.clone().add(r.clone().multiplyScalar(e*c));if(uh(l))break;a=l}a?s=a:(s=_n.clone().add(r.clone().multiplyScalar(e*.22)),s.y=_n.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Os.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Os.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Jo==="interior"&&ns){const r=ns.bounds,a=Os.clamp(s.x,r.minX+.4,r.maxX-.4),c=Os.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(uh(s)){const r=s.clone().sub(_n),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=_n.clone().add(r.clone().multiplyScalar(c));if(!uh(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);fi.position.lerp(s,o),fi.lookAt(_n)}const ks={x:0,y:0,active:!1},ji=new Set,zr=on("joyBase"),Ib=on("joyKnob");let Sl=null,h0={x:0,y:0};const Na=46;function I2(i,t){Ib.style.transform=`translate(${i}px, ${t}px)`}zr.addEventListener("pointerdown",i=>{Sl=i.pointerId;const t=zr.getBoundingClientRect();h0={x:t.left+t.width/2,y:t.top+t.height/2},zr.setPointerCapture(i.pointerId),D2(i),i.preventDefault()});zr.addEventListener("pointermove",i=>{i.pointerId===Sl&&D2(i)});function L2(i){i.pointerId===Sl&&(Sl=null,ks.x=0,ks.y=0,ks.active=!1,I2(0,0))}zr.addEventListener("pointerup",L2);zr.addEventListener("pointercancel",L2);function D2(i){let t=i.clientX-h0.x,e=i.clientY-h0.y;const n=Math.hypot(t,e);n>Na&&(t=t/n*Na,e=e/n*Na),I2(t,e),ks.x=t/Na,ks.y=-e/Na,ks.active=!0}let ec=null,cl={x:0,y:0};$r.addEventListener("pointerdown",i=>{ec=i.pointerId,cl={x:i.clientX,y:i.clientY},$r.setPointerCapture(i.pointerId)});$r.addEventListener("pointermove",i=>{if(i.pointerId!==ec)return;const t=i.clientX-cl.x,e=i.clientY-cl.y;cl={x:i.clientX,y:i.clientY},Te.yaw-=t*.006,Te.pitch=Os.clamp(Te.pitch+e*.004,.08,1),P2=performance.now()/1e3});$r.addEventListener("pointerup",i=>{i.pointerId===ec&&(ec=null)});$r.addEventListener("pointercancel",()=>{ec=null});window.addEventListener("keydown",i=>ji.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>ji.delete(i.key.toLowerCase()));function Lb(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let R1=null;function Vs(i,t=3600){const e=on("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(R1),R1=setTimeout(()=>e.classList.add("hidden"),t)}function So(){on("coins").textContent=Bs(me.coins),on("stops").textContent=`محطة ${Bs(me.stopsDone)} / ١٣`;const i=me.love>=15?3:me.love>=10?2:me.love>=5?1:0;on("love").textContent=`القرب: ${ms.loveTiers[i]}`,on("found").textContent=`${Bs(me.found.length)} / ${Bs(Qa)}`}function wo(i,t){const e=on("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Li(){if(Oa)try{localStorage.setItem(T2,JSON.stringify({v:1,coins:me.coins,love:me.love,stopsDone:me.stopsDone,visited:me.visited,found:me.found,x:Xt.root.position.x,z:Xt.root.position.z,inside:me.inside,cam:Br,introSeen:me.introSeen,savedAt:Date.now()}))}catch{}}function Db(){try{const i=localStorage.getItem(T2);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function Ub(i){me.coins=i.coins||0,me.love=i.love||0,me.stopsDone=i.stopsDone||0,me.visited=Array.isArray(i.visited)?i.visited.slice():[],me.found=Array.isArray(i.found)?i.found.slice():[],tr.setFound(me.found),me.introSeen=!!i.introSeen,i.cam&&N2(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Xt.root.position.set(i.x,dn.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,dn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),_n.set(i.x,1.2,i.z)),So(),i.inside&&D0(i.inside)&&B0(i.inside,!0)}function Nb(){me.coins=0,me.love=0,me.stopsDone=0,me.visited=[],me.found=[],tr.setFound([]),Xt.root.position.copy(gs),ge.root.position.set(gs.x+1.2,.12,gs.z+1.6),_n.set(gs.x,1.2,gs.z),Xt.root.rotation.y=Ml,Te.yaw=Ml+Math.PI,So()}function C1({title:i,lines:t=[],buttons:e=[]}){on("ovTitle").textContent=i;const n=on("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=on("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),on("overlay").classList.remove("hidden")}function Kc(){on("overlay").classList.add("hidden")}function Fb(){const i=on("placesList");i.innerHTML="";let t=null,e=null;if(me.inside)t=me.inside,e="in";else{let s=1/0;vo.forEach(o=>{const r=dn.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Xt.root.position.x,r.entrance.z-Xt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(vo.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(me.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Bs(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{on("placesPanel").classList.add("hidden"),me.inside&&Dl(!0);const l=dn.places.get(s.id);Xt.root.position.set(l.entrance.x,dn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),_n.set(l.entrance.x,1.2,l.entrance.z),O0(l,l.entrance.x,l.entrance.z),Vs(s.blurb,5200),Li()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}on("placesBtn").onclick=()=>{on("placesPanel").classList.remove("hidden"),Fb()};on("closePlaces").onclick=()=>on("placesPanel").classList.add("hidden");const fh=new Map;let ns=null,Jo="street";function O0(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Xt.root.rotation.y=Math.atan2(n,s),Te.yaw=Math.atan2(-n,-s))}function B0(i,t=!1){const e=D0(i);if(!e)return;if(!fh.has(i)){const s=wb(e);tr.addInterior(i,s),fh.set(i,s)}const n=fh.get(i);ns=n,Jo="interior",me.inside=i,nn.remove(Xt.root),nn.remove(ge.root),nn.remove($o),n.scene.add(Xt.root),n.scene.add(ge.root),Xt.root.position.set(0,0,1.6),Xt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),_n.set(0,1.6,1.6),Te.dist=n.camDist||11,Te.yaw=0,Te.pitch=.33,on("exitBtn").classList.remove("hidden"),wo(null),t||Vs(e.blurb,4200),Li()}function Dl(i=!1){const t=me.inside;if(!t)return;const e=dn.places.get(t);ns.scene.remove(Xt.root),ns.scene.remove(ge.root),nn.add(Xt.root),nn.add(ge.root),nn.add($o),Xt.root.position.set(e.entrance.x,dn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),_n.set(e.entrance.x,1.2,e.entrance.z),O0(e,e.entrance.x,e.entrance.z+2.2),Te.dist=11,Jo="street",me.inside=null,ns=null,on("exitBtn").classList.add("hidden"),wo(null),i||Li()}on("exitBtn").onclick=()=>Dl(!1);function U2(){tc.active||(Jo==="interior"&&Dl(!0),tc.start(),Te.yaw=-Math.PI/2,Te.pitch=.26,Te.dist=9.5,Vs("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function Ob(){const i=dn.places.get("nile");i&&(Xt.root.position.set(i.entrance.x,dn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),_n.set(i.entrance.x,1.2,i.entrance.z),O0(i,i.entrance.x,i.entrance.z+2.2),Te.dist=11,Vs("وصلنا المرسى تاني",3600),Li())}function N2(i,t){Br=i==="first"?"first":"third",Xt.root.visible=Br==="third",on("camBtn").textContent=Br==="third"?"أول شخص":"خلف الشخص",t||Li()}on("camBtn").onclick=()=>N2(Br==="third"?"first":"third",!1);function Bb(){return RS.find(i=>!me.visited.includes(i.id))||null}function zb(i){if(me.visited.includes(i.id))return;me.visited.push(i.id),me.stopsDone=me.visited.length,me.coins+=5,So();const t=13-me.stopsDone;Vs(`محطة ${Bs(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Bs(t)}`:" · خلصت الجولة!"}`,4200),Li()}const mo=new G;let P1=0,Jc=0,ph=0;function F2(){let i=ks.x,t=ks.y,e=Math.hypot(i,t);return e<.12&&(i=(ji.has("d")||ji.has("arrowright")?1:0)-(ji.has("a")||ji.has("arrowleft")?1:0),t=(ji.has("w")||ji.has("arrowup")?1:0)-(ji.has("s")||ji.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Xa(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function ll(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,Lb(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Xa(i.root.rotation.y,r,Math.min(1,n*12))}function kb(i){const{ix:t,iy:e,mag:n}=F2(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new G(-Math.sin(Te.yaw),0,-Math.cos(Te.yaw)),u=new G(Math.cos(Te.yaw),0,-Math.sin(Te.yaw));mo.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||ji.has("shift");const f=o?5.2:2.3;ll(Xt,mo,f,i,dn.colliders,dn.heightAt),Xt.play(o?"run":"walk"),Xt.mixer.timeScale=Os.clamp(f/(o?3.23:1.6),.7,1.9),ph+=f*i,performance.now()/1e3-P2>1.1&&(Te.yaw=Xa(Te.yaw,Xt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new G(-mo.x,0,-mo.z).multiplyScalar(.35),y=new G(mo.z,0,-mo.x).multiplyScalar(.5),p=Xt.root.position.clone().add(x).add(y),m=p.clone().sub(ge.root.position);m.y=0;const M=m.length();if(M>14)ge.root.position.set(p.x,Xt.root.position.y,p.z),ge.play("idle");else if(M>.35){const v=m.normalize(),S=Math.min(f*1.15,6.2);ll(ge,v,S,i,dn.colliders,dn.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=Xa(ge.root.rotation.y,Xt.root.rotation.y,Math.min(1,i*4));Jc+=i,Jc>17&&(Jc=0,Vs(ms.emyLines[P1%ms.emyLines.length],4200),P1+=1)}else{Xt.play("idle");const l=new G(Math.sin(Xt.root.rotation.y),0,Math.cos(Xt.root.rotation.y)),d=Xt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new G(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(ge.root.position);h.y=0;const u=h.length();if(u>8)ge.root.position.set(d.x,Xt.root.position.y,d.z),ge.root.rotation.y=Xt.root.rotation.y,ge.play("idle");else if(u>.26){const f=h.normalize();ll(ge,f,1.9,i,dn.colliders,dn.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=Xa(ge.root.rotation.y,Xt.root.rotation.y,Math.min(1,i*4));Jc=0}_n.lerp(new G(Xt.root.position.x,Xt.root.position.y+1.25,Xt.root.position.z),Math.min(1,i*8));const r=Bb();if(r){const l=dn.places.get(r.id);$o.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(ph*1.6)*.06;Ll.scale.setScalar(d),F0.material.opacity=.1+Math.sin(ph*1.6)*.03,$o.visible=!0}else $o.visible=!1;let a=null,c=1e9;for(const l of vo){const d=dn.places.get(l.id),h=Math.hypot(d.entrance.x-Xt.root.position.x,d.entrance.z-Xt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&zb(a.place),a.place.id==="villa"?wo(null):wo(a.place.enterLabel,()=>B0(a.place.id))):wo(null),tr.update(i,Xt.root.position,nn),dn.update(i)}function Hb(i){const{ix:t,iy:e,mag:n}=F2();if(n>.12){const c=t/n,l=e/n,d=new G(-Math.sin(Te.yaw),0,-Math.cos(Te.yaw)),h=new G(Math.cos(Te.yaw),0,-Math.sin(Te.yaw));mo.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=Xt.root.position.clone();ll(Xt,mo,u,i,[],()=>0);const x=ns.bounds;Xt.root.position.x=Os.clamp(Xt.root.position.x,x.minX,x.maxX),Xt.root.position.z=Os.clamp(Xt.root.position.z,x.minZ,x.maxZ-1.6),Xt.play("walk"),Xt.mixer.timeScale=Os.clamp(u/1.6,.7,1.9);const y=f.clone().sub(ge.root.position);if(y.y=0,y.length()>.5){const p=y.normalize();ge.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),ge.root.rotation.y=Xa(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Xt.play("idle"),ge.play("idle");_n.lerp(new G(Xt.root.position.x,Xt.root.position.y+1.15,Xt.root.position.z),Math.min(1,i*8));const o=ns.hotspot,r=Math.hypot(Xt.root.position.x-o.x,Xt.root.position.z-o.z),a=D0(me.inside);r<o.r+.8?me.inside==="nile"&&me.found.length>=Qa?wo("اركب الفلوكة",()=>U2()):wo(a.hotspotLabel,()=>{me.coins+=2,me.love+=1,So(),Vs(`${a.hotspotLabel} — +٢ عملة`,3200),Li()}):wo(ms.exit,()=>Dl(!1)),tr.update(i,Xt.root.position,ns.scene),ns.update(i)}const Vb=new pS;let I1=!1;function O2(){const i=Math.min(Vb.getDelta(),.05);if(tc.active){const e=tc.update(i,Xt.root,ge.root);_n.lerp(new G(Xt.root.position.x,Xt.root.position.y+1.15,Xt.root.position.z),Math.min(1,i*8)),Xt.play("idle"),ge.play("idle"),e&&e.done&&Ob()}else Jo==="street"?kb(i):Hb(i);A1!==null&&(Xt.root.rotation.y=A1),Pb(i),Xt.mixer.update(i),ge.mixer.update(i);const t=Xt.root.position;ii.position.copy(t).addScaledVector(Wa,90),ii.target.position.copy(t),ii.target.updateMatrixWorld(),A2.position.copy(fi.position),yl.position.copy(fi.position).addScaledVector(Wa,300),wl.position.copy(fi.position).addScaledVector(Wa,300),yl.lookAt(fi.position),wl.lookAt(fi.position),Ms.render(Jo==="street"?nn:ns.scene,fi),I1||(I1=!0,on("loading").classList.add("hidden"),Gb()),requestAnimationFrame(O2)}function Gb(){if(Ji.has("px")){Kc(),me.introSeen=!0,Oa=!0,So();return}const i=Db();i&&i.introSeen?C1({title:ms.resume,lines:[],buttons:[{label:ms.resumeYes,cls:"primary",onClick:()=>{Kc(),Oa=!0,Ub(i)}},{label:ms.resumeNo,cls:"ghost",onClick:()=>{Kc(),Nb(),me.introSeen=!0,Oa=!0,Li()}}]}):C1({title:ms.title,lines:ms.intro,buttons:[{label:ms.start,cls:"primary",onClick:()=>{Kc(),me.introSeen=!0,Oa=!0,Li()}}]}),So()}window.__dbg={player:Xt,emy:ge,cam:Te,camera:fi,scene:nn,renderer:Ms,input:ks,enterPlace:B0,collectibles:tr,ride:tc,startRide:U2,state:me,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{fi.aspect=window.innerWidth/window.innerHeight,fi.updateProjectionMatrix(),Ms.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Li()});window.addEventListener("pagehide",Li);So();O2();
