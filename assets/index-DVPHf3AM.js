(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rh="169",xg=0,mm=1,wg=2,$1=1,Z1=2,Qs=3,Bo=0,_i=1,xe=2,Uo=0,Jr=1,na=2,gm=3,_m=4,vg=5,ar=100,yg=101,Mg=102,Sg=103,bg=104,Eg=200,Tg=201,Ag=202,Rg=203,I0=204,L0=205,Cg=206,Pg=207,Ig=208,Lg=209,Dg=210,Ug=211,Ng=212,Fg=213,Og=214,D0=0,U0=1,N0=2,ia=3,F0=4,O0=5,B0=6,z0=7,K1=0,Bg=1,zg=2,No=0,kg=1,Hg=2,Vg=3,J1=4,Gg=5,Wg=6,Xg=7,j1=300,sa=301,oa=302,k0=303,H0=304,kl=306,Je=1e3,gi=1001,V0=1002,ki=1003,qg=1004,Lc=1005,xs=1006,kd=1007,lr=1008,oo=1009,Q1=1010,t2=1011,cc=1012,Ch=1013,hr=1014,Ns=1015,ha=1016,Ph=1017,Ih=1018,ra=1020,e2=35902,n2=1021,i2=1022,vs=1023,s2=1024,o2=1025,jr=1026,aa=1027,Lh=1028,Dh=1029,r2=1030,Uh=1031,Nh=1033,pl=33776,ml=33777,gl=33778,_l=33779,G0=35840,W0=35841,X0=35842,q0=35843,Y0=36196,$0=37492,Z0=37496,K0=37808,J0=37809,j0=37810,Q0=37811,th=37812,eh=37813,nh=37814,ih=37815,sh=37816,oh=37817,rh=37818,ah=37819,ch=37820,lh=37821,xl=36492,dh=36494,hh=36495,a2=36283,uh=36284,fh=36285,ph=36286,Yg=2200,$g=2201,Zg=2202,Tl=2300,mh=2301,Hd=2302,Yr=2400,$r=2401,Al=2402,Fh=2500,Kg=2501,Jg=3200,jg=3201,c2=0,Qg=1,Do="",ye="srgb",Ho="srgb-linear",Oh="display-p3",Hl="display-p3-linear",Rl="linear",gn="srgb",Cl="rec709",Pl="p3",Ar=7680,xm=519,t_=512,e_=513,n_=514,l2=515,i_=516,s_=517,o_=518,r_=519,gh=35044,wm="300 es",to=2e3,Il=2001;class pr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vm=1234567;const tc=Math.PI/180,ca=180/Math.PI;function Ms(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]).toLowerCase()}function jn(i,t,e){return Math.max(t,Math.min(e,i))}function Bh(i,t){return(i%t+t)%t}function a_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function c_(i,t,e){return i!==t?(e-i)/(t-i):0}function ec(i,t,e){return(1-e)*i+e*t}function l_(i,t,e,n){return ec(i,t,1-Math.exp(-e*n))}function d_(i,t=1){return t-Math.abs(Bh(i,t*2)-t)}function h_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function u_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function f_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function p_(i,t){return i+Math.random()*(t-i)}function m_(i){return i*(.5-Math.random())}function g_(i){i!==void 0&&(vm=i);let t=vm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function __(i){return i*tc}function x_(i){return i*ca}function w_(i){return(i&i-1)===0&&i!==0}function v_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function M_(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const eo={DEG2RAD:tc,RAD2DEG:ca,generateUUID:Ms,clamp:jn,euclideanModulo:Bh,mapLinear:a_,inverseLerp:c_,lerp:ec,damp:l_,pingpong:d_,smoothstep:h_,smootherstep:u_,randInt:f_,randFloat:p_,randFloatSpread:m_,seededRandom:g_,degToRad:__,radToDeg:x_,isPowerOfTwo:w_,ceilPowerOfTwo:v_,floorPowerOfTwo:y_,setQuaternionFromProperEuler:M_,normalize:Qe,denormalize:ws};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class be{constructor(t,e,n,s,o,r,a,c,l){be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],y=s[0],m=s[3],_=s[6],M=s[1],v=s[4],b=s[7],F=s[2],R=s[5],I=s[8];return o[0]=r*y+a*M+c*F,o[3]=r*m+a*v+c*R,o[6]=r*_+a*b+c*I,o[1]=l*y+d*M+h*F,o[4]=l*m+d*v+h*R,o[7]=l*_+d*b+h*I,o[2]=u*y+f*M+x*F,o[5]=u*m+f*v+x*R,o[8]=u*_+f*b+x*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,x=e*h+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return t[0]=h*y,t[1]=(s*l-d*n)*y,t[2]=(a*n-s*r)*y,t[3]=u*y,t[4]=(d*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vd.makeScale(t,e)),this}rotate(t){return this.premultiply(Vd.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vd=new be;function d2(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S_(){const i=lc("canvas");return i.style.display="block",i}const ym={};function wl(i){i in ym||(ym[i]=!0,console.warn(i))}function b_(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function E_(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function T_(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Mm=new be().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sm=new be().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ba={[Ho]:{transfer:Rl,primaries:Cl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ye]:{transfer:gn,primaries:Cl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Hl]:{transfer:Rl,primaries:Pl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Sm),fromReference:i=>i.applyMatrix3(Mm)},[Oh]:{transfer:gn,primaries:Pl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Sm),fromReference:i=>i.applyMatrix3(Mm).convertLinearToSRGB()}},A_=new Set([Ho,Hl]),Ke={enabled:!0,_workingColorSpace:Ho,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!A_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ba[t].toReference,s=Ba[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ba[i].primaries},getTransfer:function(i){return i===Do?Rl:Ba[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ba[t].luminanceCoefficients)}};function Qr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gd(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rr;class R_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rr===void 0&&(Rr=lc("canvas")),Rr.width=t.width,Rr.height=t.height;const n=Rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lc("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Qr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qr(e[n]/255)*255):e[n]=Qr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let C_=0;class h2{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Wd(s[r].image)):o.push(Wd(s[r]))}else o=Wd(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Wd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?R_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let P_=0;class ri extends pr{constructor(t=ri.DEFAULT_IMAGE,e=ri.DEFAULT_MAPPING,n=gi,s=gi,o=xs,r=lr,a=vs,c=oo,l=ri.DEFAULT_ANISOTROPY,d=Do){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Ms(),this.name="",this.source=new h2(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==j1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Je:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case V0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Je:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case V0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=j1;ri.DEFAULT_ANISOTROPY=1;class je{constructor(t=0,e=0,n=0,s=1){je.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],y=c[2],m=c[6],_=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,b=(f+1)/2,F=(_+1)/2,R=(d+u)/4,I=(h+y)/4,P=(x+m)/4;return v>b&&v>F?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=R/n,o=I/n):b>F?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=R/s,o=P/s):F<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(F),n=I/o,s=P/o),this.set(n,s,o,e),this}let M=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-y)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I_ extends pr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ri(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new h2(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zo extends I_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class u2 extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L_ extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class io{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],x=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=y;return}if(h!==y||c!==u||l!==f||d!==x){let m=1-a;const _=c*u+l*f+d*x+h*y,M=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){const F=Math.sqrt(v),R=Math.atan2(F,_*M);m=Math.sin(m*R)/F,a=Math.sin(a*R)/F}const b=a*M;if(c=c*m+u*b,l=l*m+f*b,d=d*m+x*b,h=h*m+y*b,m===1-a){const F=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=F,l*=F,d*=F,h*=F}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*f-l*u,t[e+1]=c*x+d*u+l*h-a*f,t[e+2]=l*x+d*f+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bm.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xd.copy(this).projectOnVector(t),this.sub(Xd)}reflect(t){return this.sub(Xd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xd=new W,bm=new io;class mr{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ls.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ls.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ls.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ls):ls.fromBufferAttribute(o,r),ls.applyMatrix4(t.matrixWorld),this.expandByPoint(ls);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dc.copy(n.boundingBox)),Dc.applyMatrix4(t.matrixWorld),this.union(Dc)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ls),ls.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(za),Uc.subVectors(this.max,za),Cr.subVectors(t.a,za),Pr.subVectors(t.b,za),Ir.subVectors(t.c,za),fo.subVectors(Pr,Cr),po.subVectors(Ir,Pr),Zo.subVectors(Cr,Ir);let e=[0,-fo.z,fo.y,0,-po.z,po.y,0,-Zo.z,Zo.y,fo.z,0,-fo.x,po.z,0,-po.x,Zo.z,0,-Zo.x,-fo.y,fo.x,0,-po.y,po.x,0,-Zo.y,Zo.x,0];return!qd(e,Cr,Pr,Ir,Uc)||(e=[1,0,0,0,1,0,0,0,1],!qd(e,Cr,Pr,Ir,Uc))?!1:(Nc.crossVectors(fo,po),e=[Nc.x,Nc.y,Nc.z],qd(e,Cr,Pr,Ir,Uc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ls).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ls).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ws=[new W,new W,new W,new W,new W,new W,new W,new W],ls=new W,Dc=new mr,Cr=new W,Pr=new W,Ir=new W,fo=new W,po=new W,Zo=new W,za=new W,Uc=new W,Nc=new W,Ko=new W;function qd(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ko.fromArray(i,o);const a=s.x*Math.abs(Ko.x)+s.y*Math.abs(Ko.y)+s.z*Math.abs(Ko.z),c=t.dot(Ko),l=e.dot(Ko),d=n.dot(Ko);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const D_=new mr,ka=new W,Yd=new W;class xc{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):D_.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);const e=ka.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Yd)),this.expandByPoint(ka.copy(t.center).sub(Yd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xs=new W,$d=new W,Fc=new W,mo=new W,Zd=new W,Oc=new W,Kd=new W;class U_{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xs.copy(this.origin).addScaledVector(this.direction,e),Xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$d.copy(t).add(e).multiplyScalar(.5),Fc.copy(e).sub(t).normalize(),mo.copy(this.origin).sub($d);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Fc),a=mo.dot(this.direction),c=-mo.dot(Fc),l=mo.lengthSq(),d=Math.abs(1-r*r);let h,u,f,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const y=1/d;h*=y,u*=y,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($d).addScaledVector(Fc,u),f}intersectSphere(t,e){Xs.subVectors(t.center,this.origin);const n=Xs.dot(this.direction),s=Xs.dot(Xs)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xs)!==null}intersectTriangle(t,e,n,s,o){Zd.subVectors(e,t),Oc.subVectors(n,t),Kd.crossVectors(Zd,Oc);let r=this.direction.dot(Kd),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;mo.subVectors(this.origin,t);const c=a*this.direction.dot(Oc.crossVectors(mo,Oc));if(c<0)return null;const l=a*this.direction.dot(Zd.cross(mo));if(l<0||c+l>r)return null;const d=-a*mo.dot(Kd);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,m){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,m)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,m){const _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=o,_[5]=r,_[9]=a,_[13]=c,_[2]=l,_[6]=d,_[10]=h,_[14]=u,_[3]=f,_[7]=x,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),o=1/Lr.setFromMatrixColumn(t,1).length(),r=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u+y*a,e[4]=x*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-x,e[6]=y+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u-y*a,e[4]=-r*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*d,e[9]=y-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=x*l-f,e[8]=u*l+y,e[1]=c*h,e[5]=y*l+u,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=y-u*h,e[8]=x*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+x,e[10]=u-y*h}else if(t.order==="XZY"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+y,e[5]=r*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N_,t,F_)}lookAt(t,e,n){const s=this.elements;return Gi.subVectors(t,e),Gi.lengthSq()===0&&(Gi.z=1),Gi.normalize(),go.crossVectors(n,Gi),go.lengthSq()===0&&(Math.abs(n.z)===1?Gi.x+=1e-4:Gi.z+=1e-4,Gi.normalize(),go.crossVectors(n,Gi)),go.normalize(),Bc.crossVectors(Gi,go),s[0]=go.x,s[4]=Bc.x,s[8]=Gi.x,s[1]=go.y,s[5]=Bc.y,s[9]=Gi.y,s[2]=go.z,s[6]=Bc.z,s[10]=Gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],y=n[6],m=n[10],_=n[14],M=n[3],v=n[7],b=n[11],F=n[15],R=s[0],I=s[4],P=s[8],S=s[12],g=s[1],w=s[5],U=s[9],L=s[13],N=s[2],z=s[6],k=s[10],J=s[14],X=s[3],at=s[7],pt=s[11],rt=s[15];return o[0]=r*R+a*g+c*N+l*X,o[4]=r*I+a*w+c*z+l*at,o[8]=r*P+a*U+c*k+l*pt,o[12]=r*S+a*L+c*J+l*rt,o[1]=d*R+h*g+u*N+f*X,o[5]=d*I+h*w+u*z+f*at,o[9]=d*P+h*U+u*k+f*pt,o[13]=d*S+h*L+u*J+f*rt,o[2]=x*R+y*g+m*N+_*X,o[6]=x*I+y*w+m*z+_*at,o[10]=x*P+y*U+m*k+_*pt,o[14]=x*S+y*L+m*J+_*rt,o[3]=M*R+v*g+b*N+F*X,o[7]=M*I+v*w+b*z+F*at,o[11]=M*P+v*U+b*k+F*pt,o[15]=M*S+v*L+b*J+F*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],y=t[7],m=t[11],_=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+y*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+m*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+_*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],y=t[13],m=t[14],_=t[15],M=h*m*l-y*u*l+y*c*f-a*m*f-h*c*_+a*u*_,v=x*u*l-d*m*l-x*c*f+r*m*f+d*c*_-r*u*_,b=d*y*l-x*h*l+x*a*f-r*y*f-d*a*_+r*h*_,F=x*h*c-d*y*c-x*a*u+r*y*u+d*a*m-r*h*m,R=e*M+n*v+s*b+o*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=M*I,t[1]=(y*u*o-h*m*o-y*s*f+n*m*f+h*s*_-n*u*_)*I,t[2]=(a*m*o-y*c*o+y*s*l-n*m*l-a*s*_+n*c*_)*I,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*I,t[4]=v*I,t[5]=(d*m*o-x*u*o+x*s*f-e*m*f-d*s*_+e*u*_)*I,t[6]=(x*c*o-r*m*o-x*s*l+e*m*l+r*s*_-e*c*_)*I,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*I,t[8]=b*I,t[9]=(x*h*o-d*y*o-x*n*f+e*y*f+d*n*_-e*h*_)*I,t[10]=(r*y*o-x*a*o+x*n*l-e*y*l-r*n*_+e*a*_)*I,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*I,t[12]=F*I,t[13]=(d*y*s-x*h*s+x*n*u-e*y*u-d*n*m+e*h*m)*I,t[14]=(x*a*s-r*y*s-x*n*c+e*y*c+r*n*m-e*a*m)*I,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,x=o*h,y=r*d,m=r*h,_=a*h,M=c*l,v=c*d,b=c*h,F=n.x,R=n.y,I=n.z;return s[0]=(1-(y+_))*F,s[1]=(f+b)*F,s[2]=(x-v)*F,s[3]=0,s[4]=(f-b)*R,s[5]=(1-(u+_))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(x+v)*I,s[9]=(m-M)*I,s[10]=(1-(u+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Lr.set(s[0],s[1],s[2]).length();const r=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ds.copy(this);const l=1/o,d=1/r,h=1/a;return ds.elements[0]*=l,ds.elements[1]*=l,ds.elements[2]*=l,ds.elements[4]*=d,ds.elements[5]*=d,ds.elements[6]*=d,ds.elements[8]*=h,ds.elements[9]*=h,ds.elements[10]*=h,e.setFromRotationMatrix(ds),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=to){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,x;if(a===to)f=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Il)f=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=to){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let x,y;if(a===to)x=(r+o)*h,y=-2*h;else if(a===Il)x=o*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Lr=new W,ds=new Fe,N_=new W(0,0,0),F_=new W(1,1,1),go=new W,Bc=new W,Gi=new W,Em=new Fe,Tm=new io;class Fs{constructor(t=0,e=0,n=0,s=Fs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(jn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-jn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(jn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Em.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Em,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fs.DEFAULT_ORDER="XYZ";class f2{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let O_=0;const Am=new W,Dr=new io,qs=new Fe,zc=new W,Ha=new W,B_=new W,z_=new io,Rm=new W(1,0,0),Cm=new W(0,1,0),Pm=new W(0,0,1),Im={type:"added"},k_={type:"removed"},Ur={type:"childadded",child:null},Jd={type:"childremoved",child:null};class Bn extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const t=new W,e=new Fs,n=new io,s=new W(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new be}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new f2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Rm,t)}rotateY(t){return this.rotateOnAxis(Cm,t)}rotateZ(t){return this.rotateOnAxis(Pm,t)}translateOnAxis(t,e){return Am.copy(t).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rm,t)}translateY(t){return this.translateOnAxis(Cm,t)}translateZ(t){return this.translateOnAxis(Pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zc.copy(t):zc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(Ha,zc,this.up):qs.lookAt(zc,Ha,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(qs),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Im),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k_),Jd.child=t,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Im),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,t,B_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,z_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Bn.DEFAULT_UP=new W(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hs=new W,Ys=new W,jd=new W,$s=new W,Nr=new W,Fr=new W,Lm=new W,Qd=new W,t0=new W,e0=new W,n0=new je,i0=new je,s0=new je;class os{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hs.subVectors(t,e),s.cross(hs);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){hs.subVectors(s,e),Ys.subVectors(n,e),jd.subVectors(t,e);const r=hs.dot(hs),a=hs.dot(Ys),c=hs.dot(jd),l=Ys.dot(Ys),d=Ys.dot(jd),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$s)===null?!1:$s.x>=0&&$s.y>=0&&$s.x+$s.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,$s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,$s.x),c.addScaledVector(r,$s.y),c.addScaledVector(a,$s.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return n0.setScalar(0),i0.setScalar(0),s0.setScalar(0),n0.fromBufferAttribute(t,e),i0.fromBufferAttribute(t,n),s0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(n0,o.x),r.addScaledVector(i0,o.y),r.addScaledVector(s0,o.z),r}static isFrontFacing(t,e,n,s){return hs.subVectors(n,e),Ys.subVectors(t,e),hs.cross(Ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hs.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),hs.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return os.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return os.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return os.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return os.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return os.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Nr.subVectors(s,n),Fr.subVectors(o,n),Qd.subVectors(t,n);const c=Nr.dot(Qd),l=Fr.dot(Qd);if(c<=0&&l<=0)return e.copy(n);t0.subVectors(t,s);const d=Nr.dot(t0),h=Fr.dot(t0);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Nr,r);e0.subVectors(t,o);const f=Nr.dot(e0),x=Fr.dot(e0);if(x>=0&&f<=x)return e.copy(o);const y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Fr,a);const m=d*x-f*h;if(m<=0&&h-d>=0&&f-x>=0)return Lm.subVectors(o,s),a=(h-d)/(h-d+(f-x)),e.copy(s).addScaledVector(Lm,a);const _=1/(m+y+u);return r=y*_,a=u*_,e.copy(n).addScaledVector(Nr,r).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const p2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_o={h:0,s:0,l:0},kc={h:0,s:0,l:0};function o0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ke.workingColorSpace){if(t=Bh(t,1),e=jn(e,0,1),n=jn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=o0(r,o,t+1/3),this.g=o0(r,o,t),this.b=o0(r,o,t-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=p2[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}copyLinearToSRGB(t){return this.r=Gd(t.r),this.g=Gd(t.g),this.b=Gd(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Ke.fromWorkingColorSpace(di.copy(this),t),Math.round(jn(di.r*255,0,255))*65536+Math.round(jn(di.g*255,0,255))*256+Math.round(jn(di.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ke.workingColorSpace){Ke.fromWorkingColorSpace(di.copy(this),e);const n=di.r,s=di.g,o=di.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=ye){Ke.fromWorkingColorSpace(di.copy(this),t);const e=di.r,n=di.g,s=di.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_o),this.setHSL(_o.h+t,_o.s+e,_o.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_o),t.getHSL(kc);const n=ec(_o.h,kc.h,e),s=ec(_o.s,kc.s,e),o=ec(_o.l,kc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const di=new ne;ne.NAMES=p2;let H_=0;class ua extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Jr,this.side=Bo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=I0,this.blendDst=L0,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(n.blending=this.blending),this.side!==Bo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==I0&&(n.blendSrc=this.blendSrc),this.blendDst!==L0&&(n.blendDst=this.blendDst),this.blendEquation!==ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ia&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rt extends ua{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.combine=K1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cn=new W,Hc=new Ot;class Zi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Ns,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hc.fromBufferAttribute(this,e),Hc.applyMatrix3(t),this.setXY(e,Hc.x,Hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),o=Qe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gh&&(t.usage=this.usage),t}}class m2 extends Zi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class g2 extends Zi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qe extends Zi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let V_=0;const es=new Fe,r0=new Bn,Or=new W,Wi=new mr,Va=new mr,$n=new W;class Vn extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d2(t)?g2:m2)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new be().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return es.makeRotationFromQuaternion(t),this.applyMatrix4(es),this}rotateX(t){return es.makeRotationX(t),this.applyMatrix4(es),this}rotateY(t){return es.makeRotationY(t),this.applyMatrix4(es),this}rotateZ(t){return es.makeRotationZ(t),this.applyMatrix4(es),this}translate(t,e,n){return es.makeTranslation(t,e,n),this.applyMatrix4(es),this}scale(t,e,n){return es.makeScale(t,e,n),this.applyMatrix4(es),this}lookAt(t){return r0.lookAt(t),r0.updateMatrix(),this.applyMatrix4(r0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new qe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Va.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Wi.min,Va.min),Wi.expandByPoint($n),$n.addVectors(Wi.max,Va.max),Wi.expandByPoint($n)):(Wi.expandByPoint(Va.min),Wi.expandByPoint(Va.max))}Wi.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)$n.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared($n));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)$n.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(t,l),$n.add(Or)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new W,c[P]=new W;const l=new W,d=new W,h=new W,u=new Ot,f=new Ot,x=new Ot,y=new W,m=new W;function _(P,S,g){l.fromBufferAttribute(n,P),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,g),u.fromBufferAttribute(o,P),f.fromBufferAttribute(o,S),x.fromBufferAttribute(o,g),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(y.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(w),a[P].add(y),a[S].add(y),a[g].add(y),c[P].add(m),c[S].add(m),c[g].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,S=M.length;P<S;++P){const g=M[P],w=g.start,U=g.count;for(let L=w,N=w+U;L<N;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const v=new W,b=new W,F=new W,R=new W;function I(P){F.fromBufferAttribute(s,P),R.copy(F);const S=a[P];v.copy(S),v.sub(F.multiplyScalar(F.dot(S))).normalize(),b.crossVectors(R,S);const w=b.dot(c[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,w)}for(let P=0,S=M.length;P<S;++P){const g=M[P],w=g.start,U=g.count;for(let L=w,N=w+U;L<N;L+=3)I(t.getX(L+0)),I(t.getX(L+1)),I(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new W,o=new W,r=new W,a=new W,c=new W,l=new W,d=new W,h=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*d;for(let _=0;_<d;_++)u[x++]=l[f++]}return new Zi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dm=new Fe,Jo=new U_,Vc=new xc,Um=new W,Gc=new W,Wc=new W,Xc=new W,a0=new W,qc=new W,Nm=new W,Yc=new W;class p extends Bn{constructor(t=new Vn,e=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){qc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(a0.fromBufferAttribute(h,t),r?qc.addScaledVector(a0,d):qc.addScaledVector(a0.sub(e),d))}e.add(qc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(o),Jo.copy(t.ray).recast(t.near),!(Vc.containsPoint(Jo.origin)===!1&&(Jo.intersectSphere(Vc,Um)===null||Jo.origin.distanceToSquared(Um)>(t.far-t.near)**2))&&(Dm.copy(o).invert(),Jo.copy(t.ray).applyMatrix4(Dm),!(n.boundingBox!==null&&Jo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const m=u[x],_=r[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,F=v;b<F;b+=3){const R=a.getX(b),I=a.getX(b+1),P=a.getX(b+2);s=$c(this,_,t,n,l,d,h,R,I,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=x,_=y;m<_;m+=3){const M=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=$c(this,r,t,n,l,d,h,M,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const m=u[x],_=r[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,F=v;b<F;b+=3){const R=b,I=b+1,P=b+2;s=$c(this,_,t,n,l,d,h,R,I,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=x,_=y;m<_;m+=3){const M=m,v=m+1,b=m+2;s=$c(this,r,t,n,l,d,h,M,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function G_(i,t,e,n,s,o,r,a){let c;if(t.side===_i?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Bo,a),c===null)return null;Yc.copy(a),Yc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Yc);return l<e.near||l>e.far?null:{distance:l,point:Yc.clone(),object:i}}function $c(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Gc),i.getVertexPosition(c,Wc),i.getVertexPosition(l,Xc);const d=G_(i,t,e,n,Gc,Wc,Xc,Nm);if(d){const h=new W;os.getBarycoord(Nm,Gc,Wc,Xc,h),s&&(d.uv=os.getInterpolatedAttribute(s,a,c,l,h,new Ot)),o&&(d.uv1=os.getInterpolatedAttribute(o,a,c,l,h,new Ot)),r&&(d.normal=os.getInterpolatedAttribute(r,a,c,l,h,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new W,materialIndex:0};os.getNormal(Gc,Wc,Xc,u.normal),d.face=u,d.barycoord=h}return d}class B extends Vn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(h,2));function x(y,m,_,M,v,b,F,R,I,P,S){const g=b/I,w=F/P,U=b/2,L=F/2,N=R/2,z=I+1,k=P+1;let J=0,X=0;const at=new W;for(let pt=0;pt<k;pt++){const rt=pt*w-L;for(let St=0;St<z;St++){const zt=St*g-U;at[y]=zt*M,at[m]=rt*v,at[_]=N,l.push(at.x,at.y,at.z),at[y]=0,at[m]=0,at[_]=R>0?1:-1,d.push(at.x,at.y,at.z),h.push(St/I),h.push(1-pt/P),J+=1}}for(let pt=0;pt<P;pt++)for(let rt=0;rt<I;rt++){const St=u+rt+z*pt,zt=u+rt+z*(pt+1),lt=u+(rt+1)+z*(pt+1),xt=u+(rt+1)+z*pt;c.push(St,zt,xt),c.push(zt,lt,xt),X+=6}a.addGroup(f,X,S),f+=X,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function la(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ri(i){const t={};for(let e=0;e<i.length;e++){const n=la(i[e]);for(const s in n)t[s]=n[s]}return t}function W_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _2(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ke.workingColorSpace}const x2={clone:la,merge:Ri};var X_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Os extends ua{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X_,this.fragmentShader=q_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=la(t.uniforms),this.uniformsGroups=W_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class w2 extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=to}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xo=new W,Fm=new Ot,Om=new Ot;class Ci extends w2{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xo.x,xo.y).multiplyScalar(-t/xo.z),xo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xo.x,xo.y).multiplyScalar(-t/xo.z)}getViewSize(t,e){return this.getViewBounds(t,Fm,Om),e.subVectors(Om,Fm)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Br=-90,zr=1;class Y_ extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ci(Br,zr,t,e);s.layers=this.layers,this.add(s);const o=new Ci(Br,zr,t,e);o.layers=this.layers,this.add(o);const r=new Ci(Br,zr,t,e);r.layers=this.layers,this.add(r);const a=new Ci(Br,zr,t,e);a.layers=this.layers,this.add(a);const c=new Ci(Br,zr,t,e);c.layers=this.layers,this.add(c);const l=new Ci(Br,zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===to)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Il)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class v2 extends ri{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:sa,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $_ extends zo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new v2(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new B(5,5,5),o=new Os({name:"CubemapFromEquirect",uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_i,blending:Uo});o.uniforms.tEquirect.value=e;const r=new p(s,o),a=e.minFilter;return e.minFilter===lr&&(e.minFilter=xs),new Y_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const c0=new W,Z_=new W,K_=new be;class Io{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=c0.subVectors(n,e).cross(Z_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(c0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||K_.getNormalMatrix(t),s=this.coplanarPoint(c0).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jo=new xc,Zc=new W;class zh{constructor(t=new Io,e=new Io,n=new Io,s=new Io,o=new Io,r=new Io){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=to){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],x=s[9],y=s[10],m=s[11],_=s[12],M=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-o,u-l,m-f,b-_).normalize(),n[1].setComponents(c+o,u+l,m+f,b+_).normalize(),n[2].setComponents(c+r,u+d,m+x,b+M).normalize(),n[3].setComponents(c-r,u-d,m-x,b-M).normalize(),n[4].setComponents(c-a,u-h,m-y,b-v).normalize(),e===to)n[5].setComponents(c+a,u+h,m+y,b+v).normalize();else if(e===Il)n[5].setComponents(a,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jo)}intersectsSprite(t){return jo.center.set(0,0,0),jo.radius=.7071067811865476,jo.applyMatrix4(t.matrixWorld),this.intersectsSphere(jo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zc.x=s.normal.x>0?t.max.x:t.min.x,Zc.y=s.normal.y>0?t.max.y:t.min.y,Zc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function y2(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function J_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],y=h[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const y=h[f];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ee extends Vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],x=[],y=[],m=[];for(let _=0;_<d;_++){const M=_*u-r;for(let v=0;v<l;v++){const b=v*h-o;x.push(b,-M,0),y.push(0,0,1),m.push(v/a),m.push(1-_/c)}}for(let _=0;_<c;_++)for(let M=0;M<a;M++){const v=M+l*_,b=M+l*(_+1),F=M+1+l*(_+1),R=M+1+l*_;f.push(v,b,R),f.push(b,F,R)}this.setIndex(f),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q_=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hx=`#ifdef USE_IRIDESCENCE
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
#endif`,ux=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,Mx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`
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
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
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
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Kx=`struct PhysicalMaterial {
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
}`,Jx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tw=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ew=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nw=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ow=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aw=`#if defined( USE_POINTS_UV )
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
#endif`,cw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fw=`#ifdef USE_MORPHTARGETS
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
#endif`,pw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_w=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ww=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vw=`#ifdef USE_NORMALMAP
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
#endif`,yw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ew=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Aw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fw=`float getShadowMask() {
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
}`,Ow=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bw=`#ifdef USE_SKINNING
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
#endif`,zw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kw=`#ifdef USE_SKINNING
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
#endif`,Hw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ww=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xw=`#ifdef USE_TRANSMISSION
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
#endif`,qw=`#ifdef USE_TRANSMISSION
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
#endif`,Yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jw=`uniform sampler2D t2D;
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
}`,Qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,dv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:j_,alphahash_pars_fragment:Q_,alphamap_fragment:tx,alphamap_pars_fragment:ex,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:sx,aomap_pars_fragment:ox,batching_pars_vertex:rx,batching_vertex:ax,begin_vertex:cx,beginnormal_vertex:lx,bsdfs:dx,iridescence_fragment:hx,bumpmap_pars_fragment:ux,clipping_planes_fragment:fx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:_x,color_pars_fragment:xx,color_pars_vertex:wx,color_vertex:vx,common:yx,cube_uv_reflection_fragment:Mx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:bx,displacementmap_vertex:Ex,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:Rx,colorspace_pars_fragment:Cx,envmap_fragment:Px,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Ux,fog_vertex:Nx,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:kx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Gx,lights_toon_fragment:Xx,lights_toon_pars_fragment:qx,lights_phong_fragment:Yx,lights_phong_pars_fragment:$x,lights_physical_fragment:Zx,lights_physical_pars_fragment:Kx,lights_fragment_begin:Jx,lights_fragment_maps:jx,lights_fragment_end:Qx,logdepthbuf_fragment:tw,logdepthbuf_pars_fragment:ew,logdepthbuf_pars_vertex:nw,logdepthbuf_vertex:iw,map_fragment:sw,map_pars_fragment:ow,map_particle_fragment:rw,map_particle_pars_fragment:aw,metalnessmap_fragment:cw,metalnessmap_pars_fragment:lw,morphinstance_vertex:dw,morphcolor_vertex:hw,morphnormal_vertex:uw,morphtarget_pars_vertex:fw,morphtarget_vertex:pw,normal_fragment_begin:mw,normal_fragment_maps:gw,normal_pars_fragment:_w,normal_pars_vertex:xw,normal_vertex:ww,normalmap_pars_fragment:vw,clearcoat_normal_fragment_begin:yw,clearcoat_normal_fragment_maps:Mw,clearcoat_pars_fragment:Sw,iridescence_pars_fragment:bw,opaque_fragment:Ew,packing:Tw,premultiplied_alpha_fragment:Aw,project_vertex:Rw,dithering_fragment:Cw,dithering_pars_fragment:Pw,roughnessmap_fragment:Iw,roughnessmap_pars_fragment:Lw,shadowmap_pars_fragment:Dw,shadowmap_pars_vertex:Uw,shadowmap_vertex:Nw,shadowmask_pars_fragment:Fw,skinbase_vertex:Ow,skinning_pars_vertex:Bw,skinning_vertex:zw,skinnormal_vertex:kw,specularmap_fragment:Hw,specularmap_pars_fragment:Vw,tonemapping_fragment:Gw,tonemapping_pars_fragment:Ww,transmission_fragment:Xw,transmission_pars_fragment:qw,uv_pars_fragment:Yw,uv_pars_vertex:$w,uv_vertex:Zw,worldpos_vertex:Kw,background_vert:Jw,background_frag:jw,backgroundCube_vert:Qw,backgroundCube_frag:tv,cube_vert:ev,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:ov,distanceRGBA_frag:rv,equirect_vert:av,equirect_frag:cv,linedashed_vert:lv,linedashed_frag:dv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:_v,meshnormal_frag:xv,meshphong_vert:wv,meshphong_frag:vv,meshphysical_vert:yv,meshphysical_frag:Mv,meshtoon_vert:Sv,meshtoon_frag:bv,points_vert:Ev,points_frag:Tv,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Cv,sprite_frag:Pv},Xt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ls={basic:{uniforms:Ri([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Ri([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Ri([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Ri([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Ri([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Ri([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Ri([Xt.points,Xt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Ri([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Ri([Xt.common,Xt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Ri([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Ri([Xt.sprite,Xt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Ri([Xt.common,Xt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Ri([Xt.lights,Xt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Ls.physical={uniforms:Ri([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Kc={r:0,b:0,g:0},Qo=new Fs,Iv=new Fe;function Lv(i,t,e,n,s,o,r){const a=new ne(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function x(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function y(M){let v=!1;const b=x(M);b===null?_(a,c):b&&b.isColor&&(_(b,1),v=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const b=x(v);b&&(b.isCubeTexture||b.mapping===kl)?(d===void 0&&(d=new p(new B(1,1,1),new Os({name:"BackgroundCubeMaterial",uniforms:la(Ls.backgroundCube.uniforms),vertexShader:Ls.backgroundCube.vertexShader,fragmentShader:Ls.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Qo.copy(v.backgroundRotation),Qo.x*=-1,Qo.y*=-1,Qo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qo.y*=-1,Qo.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Qo)),d.material.toneMapped=Ke.getTransfer(b.colorSpace)!==gn,(h!==b||u!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new p(new Ee(2,2),new Os({name:"BackgroundMaterial",uniforms:la(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:Bo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(b.colorSpace)!==gn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,v){M.getRGB(Kc,_2(i)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,_(a,c)},render:y,addToRenderList:m}}function Dv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(g,w,U,L,N){let z=!1;const k=h(L,U,w);o!==k&&(o=k,l(o.object)),z=f(g,L,U,N),z&&x(g,L,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,b(g,w,U,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function d(g){return i.deleteVertexArray(g)}function h(g,w,U){const L=U.wireframe===!0;let N=n[g.id];N===void 0&&(N={},n[g.id]=N);let z=N[w.id];z===void 0&&(z={},N[w.id]=z);let k=z[L];return k===void 0&&(k=u(c()),z[L]=k),k}function u(g){const w=[],U=[],L=[];for(let N=0;N<e;N++)w[N]=0,U[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:L,object:g,attributes:{},index:null}}function f(g,w,U,L){const N=o.attributes,z=w.attributes;let k=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){const pt=N[X];let rt=z[X];if(rt===void 0&&(X==="instanceMatrix"&&g.instanceMatrix&&(rt=g.instanceMatrix),X==="instanceColor"&&g.instanceColor&&(rt=g.instanceColor)),pt===void 0||pt.attribute!==rt||rt&&pt.data!==rt.data)return!0;k++}return o.attributesNum!==k||o.index!==L}function x(g,w,U,L){const N={},z=w.attributes;let k=0;const J=U.getAttributes();for(const X in J)if(J[X].location>=0){let pt=z[X];pt===void 0&&(X==="instanceMatrix"&&g.instanceMatrix&&(pt=g.instanceMatrix),X==="instanceColor"&&g.instanceColor&&(pt=g.instanceColor));const rt={};rt.attribute=pt,pt&&pt.data&&(rt.data=pt.data),N[X]=rt,k++}o.attributes=N,o.attributesNum=k,o.index=L}function y(){const g=o.newAttributes;for(let w=0,U=g.length;w<U;w++)g[w]=0}function m(g){_(g,0)}function _(g,w){const U=o.newAttributes,L=o.enabledAttributes,N=o.attributeDivisors;U[g]=1,L[g]===0&&(i.enableVertexAttribArray(g),L[g]=1),N[g]!==w&&(i.vertexAttribDivisor(g,w),N[g]=w)}function M(){const g=o.newAttributes,w=o.enabledAttributes;for(let U=0,L=w.length;U<L;U++)w[U]!==g[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function v(g,w,U,L,N,z,k){k===!0?i.vertexAttribIPointer(g,w,U,N,z):i.vertexAttribPointer(g,w,U,L,N,z)}function b(g,w,U,L){y();const N=L.attributes,z=U.getAttributes(),k=w.defaultAttributeValues;for(const J in z){const X=z[J];if(X.location>=0){let at=N[J];if(at===void 0&&(J==="instanceMatrix"&&g.instanceMatrix&&(at=g.instanceMatrix),J==="instanceColor"&&g.instanceColor&&(at=g.instanceColor)),at!==void 0){const pt=at.normalized,rt=at.itemSize,St=t.get(at);if(St===void 0)continue;const zt=St.buffer,lt=St.type,xt=St.bytesPerElement,Ut=lt===i.INT||lt===i.UNSIGNED_INT||at.gpuType===Ch;if(at.isInterleavedBufferAttribute){const Ft=at.data,te=Ft.stride,Qt=at.offset;if(Ft.isInstancedInterleavedBuffer){for(let Pt=0;Pt<X.locationSize;Pt++)_(X.location+Pt,Ft.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)m(X.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Pt=0;Pt<X.locationSize;Pt++)v(X.location+Pt,rt/X.locationSize,lt,pt,te*xt,(Qt+rt/X.locationSize*Pt)*xt,Ut)}else{if(at.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)_(X.location+Ft,at.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Ft=0;Ft<X.locationSize;Ft++)v(X.location+Ft,rt/X.locationSize,lt,pt,rt*xt,rt/X.locationSize*Ft*xt,Ut)}}else if(k!==void 0){const pt=k[J];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}M()}function F(){P();for(const g in n){const w=n[g];for(const U in w){const L=w[U];for(const N in L)d(L[N].object),delete L[N];delete w[U]}delete n[g]}}function R(g){if(n[g.id]===void 0)return;const w=n[g.id];for(const U in w){const L=w[U];for(const N in L)d(L[N].object),delete L[N];delete w[U]}delete n[g.id]}function I(g){for(const w in n){const U=n[w];if(U[g.id]===void 0)continue;const L=U[g.id];for(const N in L)d(L[N].object),delete L[N];delete U[g.id]}}function P(){S(),r=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Uv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let y=0;y<h;y++)x+=d[y];for(let y=0;y<u.length;y++)e.update(x,n,u[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Nv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(I){return!(I!==vs&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const P=I===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==oo&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ns&&!P)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:F,maxSamples:R}}function Fv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Io,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,_=i.get(h);if(!s||x===null||x.length===0||o&&!m)o?d(null):l();else{const M=o?0:n,v=M*4;let b=_.clippingState||null;c.value=b,b=d(x,u,v,f);for(let F=0;F!==v;++F)b[F]=e[F];_.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,x){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=c.value,x!==!0||m===null){const _=f+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<_)&&(m=new Float32Array(_));for(let v=0,b=f;v!==y;++v,b+=4)r.copy(h[v]).applyMatrix4(M,a),r.normal.toArray(m,b),m[b+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Ov(i){let t=new WeakMap;function e(r,a){return a===k0?r.mapping=sa:a===H0&&(r.mapping=oa),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===k0||a===H0)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new $_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class M2 extends w2{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zr=4,Bm=[.125,.215,.35,.446,.526,.582],cr=20,l0=new M2,zm=new ne;let d0=null,h0=0,u0=0,f0=!1;const or=(1+Math.sqrt(5))/2,kr=1/or,km=[new W(-or,kr,0),new W(or,kr,0),new W(-kr,0,or),new W(kr,0,or),new W(0,or,-kr),new W(0,or,kr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Hm{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){d0=this._renderer.getRenderTarget(),h0=this._renderer.getActiveCubeFace(),u0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(d0,h0,u0),this._renderer.xr.enabled=f0,t.scissorTest=!1,Jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sa||t.mapping===oa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),d0=this._renderer.getRenderTarget(),h0=this._renderer.getActiveCubeFace(),u0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:ha,format:vs,colorSpace:Ho,depthBuffer:!1},s=Vm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vm(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bv(o)),this._blurMaterial=zv(o,t,e)}return s}_compileMaterial(t){const e=new p(this._lodPlanes[0],t);this._renderer.compile(e,l0)}_sceneToCubeUV(t,e,n,s){const a=new Ci(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(zm),d.toneMapping=No,d.autoClear=!1;const f=new Rt({name:"PMREM.Background",side:_i,depthWrite:!1,depthTest:!1}),x=new p(new B,f);let y=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(zm),y=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(a.up.set(0,c[_],0),a.lookAt(l[_],0,0)):M===1?(a.up.set(0,0,c[_]),a.lookAt(0,l[_],0)):(a.up.set(0,c[_],0),a.lookAt(0,0,l[_]));const v=this._cubeSize;Jc(s,M*v,_>2?v:0,v,v),d.setRenderTarget(s),y&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===sa||t.mapping===oa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gm());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new p(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Jc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,l0)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=km[(s-o-1)%km.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new p(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*cr-1),y=o/x,m=isFinite(o)?1+Math.floor(d*y):cr;m>cr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);const _=[];let M=0;for(let I=0;I<cr;++I){const P=I/y,S=Math.exp(-P*P/2);_.push(S),I===0?M+=S:I<m&&(M+=2*S)}for(let I=0;I<_.length;I++)_[I]=_[I]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=_,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;const b=this._sizeLods[s],F=3*b*(s>v-Zr?s-v+Zr:0),R=4*(this._cubeSize-b);Jc(e,F,R,3*b,2*b),c.setRenderTarget(e),c.render(h,l0)}}function Bv(i){const t=[],e=[],n=[];let s=i;const o=i-Zr+1+Bm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Zr?c=Bm[r-i+Zr-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,y=3,m=2,_=1,M=new Float32Array(y*x*f),v=new Float32Array(m*x*f),b=new Float32Array(_*x*f);for(let R=0;R<f;R++){const I=R%3*2/3-1,P=R>2?0:-1,S=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(S,y*x*R),v.set(u,m*x*R);const g=[R,R,R,R,R,R];b.set(g,_*x*R)}const F=new Vn;F.setAttribute("position",new Zi(M,y)),F.setAttribute("uv",new Zi(v,m)),F.setAttribute("faceIndex",new Zi(b,_)),t.push(F),s>Zr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vm(i,t,e){const n=new zo(i,t,e);return n.texture.mapping=kl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zv(i,t,e){const n=new Float32Array(cr),s=new W(0,1,0);return new Os({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Uo,depthTest:!1,depthWrite:!1})}function Gm(){return new Os({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Uo,depthTest:!1,depthWrite:!1})}function Wm(){return new Os({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Uo,depthTest:!1,depthWrite:!1})}function kh(){return`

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
	`}function kv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===k0||c===H0,d=c===sa||c===oa;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Hm(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Hm(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Hv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&wl("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vv(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const y=u.morphAttributes[x];for(let m=0,_=y.length;m<_;m++)t.remove(y[m])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const y=f[x];for(let m=0,_=y.length;m<_;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,x=h.attributes.position;let y=0;if(f!==null){const M=f.array;y=f.version;for(let v=0,b=M.length;v<b;v+=3){const F=M[v+0],R=M[v+1],I=M[v+2];u.push(F,R,R,I,I,F)}}else if(x!==void 0){const M=x.array;y=x.version;for(let v=0,b=M.length/3-1;v<b;v+=3){const F=v+0,R=v+1,I=v+2;u.push(F,R,R,I,I,F)}}else return;const m=new(d2(u)?g2:m2)(u,1);m.version=y;const _=o.get(h);_&&t.remove(_),o.set(h,m)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Gv(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,u*r,x),e.update(f,n,x))}function d(u,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let m=0;for(let _=0;_<x;_++)m+=f[_];e.update(m,n,1)}function h(u,f,x,y){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<u.length;_++)l(u[_]/r,f[_],y[_]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,y,0,x);let _=0;for(let M=0;M<x;M++)_+=f[M];for(let M=0;M<y.length;M++)e.update(_,n,y[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Wv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xv(i,t,e){const n=new WeakMap,s=new je;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let b=a.attributes.position.count*v,F=1;b>t.maxTextureSize&&(F=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*F*4*h),I=new u2(R,b,F,h);I.type=Ns,I.needsUpdate=!0;const P=v*4;for(let g=0;g<h;g++){const w=m[g],U=_[g],L=M[g],N=b*F*4*g;for(let z=0;z<w.count;z++){const k=z*P;f===!0&&(s.fromBufferAttribute(w,z),R[N+k+0]=s.x,R[N+k+1]=s.y,R[N+k+2]=s.z,R[N+k+3]=0),x===!0&&(s.fromBufferAttribute(U,z),R[N+k+4]=s.x,R[N+k+5]=s.y,R[N+k+6]=s.z,R[N+k+7]=0),y===!0&&(s.fromBufferAttribute(L,z),R[N+k+8]=s.x,R[N+k+9]=s.y,R[N+k+10]=s.z,R[N+k+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Ot(b,F)},n.set(a,u),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function qv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class S2 extends ri{constructor(t,e,n,s,o,r,a,c,l,d=jr){if(d!==jr&&d!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===jr&&(n=hr),n===void 0&&d===aa&&(n=ra),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ki,this.minFilter=c!==void 0?c:ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const b2=new ri,Xm=new S2(1,1),E2=new u2,T2=new L_,A2=new v2,qm=[],Ym=[],$m=new Float32Array(16),Zm=new Float32Array(9),Km=new Float32Array(4);function fa(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=qm[s];if(o===void 0&&(o=new Float32Array(s),qm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=Ym[t];e===void 0&&(e=new Int32Array(t),Ym[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function Zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function Jv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Km.set(n),i.uniformMatrix2fv(this.addr,!1,Km),Wn(e,n)}}function jv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;Zm.set(n),i.uniformMatrix3fv(this.addr,!1,Zm),Wn(e,n)}}function Qv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Gn(e,n))return;$m.set(n),i.uniformMatrix4fv(this.addr,!1,$m),Wn(e,n)}}function ty(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ey(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function ny(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function iy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function sy(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oy(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function ry(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function ay(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function cy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Xm.compareFunction=l2,o=Xm):o=b2,e.setTexture2D(t||o,s)}function ly(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||T2,s)}function dy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||A2,s)}function hy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||E2,s)}function uy(i){switch(i){case 5126:return Yv;case 35664:return $v;case 35665:return Zv;case 35666:return Kv;case 35674:return Jv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return oy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return hy}}function fy(i,t){i.uniform1fv(this.addr,t)}function py(i,t){const e=fa(t,this.size,2);i.uniform2fv(this.addr,e)}function my(i,t){const e=fa(t,this.size,3);i.uniform3fv(this.addr,e)}function gy(i,t){const e=fa(t,this.size,4);i.uniform4fv(this.addr,e)}function _y(i,t){const e=fa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xy(i,t){const e=fa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wy(i,t){const e=fa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vy(i,t){i.uniform1iv(this.addr,t)}function yy(i,t){i.uniform2iv(this.addr,t)}function My(i,t){i.uniform3iv(this.addr,t)}function Sy(i,t){i.uniform4iv(this.addr,t)}function by(i,t){i.uniform1uiv(this.addr,t)}function Ey(i,t){i.uniform2uiv(this.addr,t)}function Ty(i,t){i.uniform3uiv(this.addr,t)}function Ay(i,t){i.uniform4uiv(this.addr,t)}function Ry(i,t,e){const n=this.cache,s=t.length,o=Vl(e,s);Gn(n,o)||(i.uniform1iv(this.addr,o),Wn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||b2,o[r])}function Cy(i,t,e){const n=this.cache,s=t.length,o=Vl(e,s);Gn(n,o)||(i.uniform1iv(this.addr,o),Wn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||T2,o[r])}function Py(i,t,e){const n=this.cache,s=t.length,o=Vl(e,s);Gn(n,o)||(i.uniform1iv(this.addr,o),Wn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||A2,o[r])}function Iy(i,t,e){const n=this.cache,s=t.length,o=Vl(e,s);Gn(n,o)||(i.uniform1iv(this.addr,o),Wn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||E2,o[r])}function Ly(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return _y;case 35675:return xy;case 35676:return wy;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return by;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}class Dy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uy(e.type)}}class Uy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}}class Ny{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const p0=/(\w+)(\])?(\[|\.)?/g;function Jm(i,t){i.seq.push(t),i.map[t.id]=t}function Fy(i,t,e){const n=i.name,s=n.length;for(p0.lastIndex=0;;){const o=p0.exec(n),r=p0.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Jm(e,l===void 0?new Dy(a,i,t):new Uy(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ny(a),Jm(e,h)),e=h}}}class vl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Fy(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function jm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Oy=37297;let By=0;function zy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function ky(i){const t=Ke.getPrimaries(Ke.workingColorSpace),e=Ke.getPrimaries(i);let n;switch(t===e?n="":t===Pl&&e===Cl?n="LinearDisplayP3ToLinearSRGB":t===Cl&&e===Pl&&(n="LinearSRGBToLinearDisplayP3"),i){case Ho:case Hl:return[n,"LinearTransferOETF"];case ye:case Oh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Qm(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+zy(i.getShaderSource(t),r)}else return s}function Hy(i,t){const e=ky(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Vy(i,t){let e;switch(t){case kg:e="Linear";break;case Hg:e="Reinhard";break;case Vg:e="Cineon";break;case J1:e="ACESFilmic";break;case Wg:e="AgX";break;case Xg:e="Neutral";break;case Gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jc=new W;function Gy(){Ke.getLuminanceCoefficients(jc);const i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Xy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ja(i){return i!==""}function t1(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function e1(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(Yy,Zy)}const $y=new Map;function Zy(i,t){let e=Se[t];if(e===void 0){const n=$y.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _h(e)}const Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n1(i){return i.replace(Ky,Jy)}function Jy(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function i1(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function jy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Z1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qs&&(t="SHADOWMAP_TYPE_VSM"),t}function Qy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sa:case oa:t="ENVMAP_TYPE_CUBE";break;case kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oa:t="ENVMAP_MODE_REFRACTION";break}return t}function eM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case K1:t="ENVMAP_BLENDING_MULTIPLY";break;case Bg:t="ENVMAP_BLENDING_MIX";break;case zg:t="ENVMAP_BLENDING_ADD";break}return t}function nM(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function iM(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=jy(e),l=Qy(e),d=tM(e),h=eM(e),u=nM(e),f=Wy(e),x=Xy(o),y=s.createProgram();let m,_,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ja).join(`
`),m.length>0&&(m+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ja).join(`
`),_.length>0&&(_+=`
`)):(m=[i1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),_=[i1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==No?"#define TONE_MAPPING":"",e.toneMapping!==No?Se.tonemapping_pars_fragment:"",e.toneMapping!==No?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),Gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),r=_h(r),r=t1(r,e),r=e1(r,e),a=_h(a),a=t1(a,e),a=e1(a,e),r=n1(r),a=n1(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["#define varying in",e.glslVersion===wm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=M+m+r,b=M+_+a,F=jm(s,s.VERTEX_SHADER,v),R=jm(s,s.FRAGMENT_SHADER,b);s.attachShader(y,F),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(w){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(F).trim(),N=s.getShaderInfoLog(R).trim();let z=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,R);else{const J=Qm(s,F,"vertex"),X=Qm(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+J+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(L===""||N==="")&&(k=!1);k&&(w.diagnostics={runnable:z,programLog:U,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:_}})}s.deleteShader(F),s.deleteShader(R),P=new vl(s,y),S=qy(s,y)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(y,Oy)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=R,this}let sM=0;class oM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rM(t),e.set(t,n)),n}}class rM{constructor(t){this.id=sM++,this.code=t,this.usedTimes=0}}function aM(i,t,e,n,s,o,r){const a=new f2,c=new oM,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let x=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,w,U,L,N){const z=L.fog,k=N.geometry,J=g.isMeshStandardMaterial?L.environment:null,X=(g.isMeshStandardMaterial?e:t).get(g.envMap||J),at=X&&X.mapping===kl?X.image.height:null,pt=y[g.type];g.precision!==null&&(x=s.getMaxPrecision(g.precision),x!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",x,"instead."));const rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,St=rt!==void 0?rt.length:0;let zt=0;k.morphAttributes.position!==void 0&&(zt=1),k.morphAttributes.normal!==void 0&&(zt=2),k.morphAttributes.color!==void 0&&(zt=3);let lt,xt,Ut,Ft;if(pt){const de=Ls[pt];lt=de.vertexShader,xt=de.fragmentShader}else lt=g.vertexShader,xt=g.fragmentShader,c.update(g),Ut=c.getVertexShaderID(g),Ft=c.getFragmentShaderID(g);const te=i.getRenderTarget(),Qt=N.isInstancedMesh===!0,Pt=N.isBatchedMesh===!0,Nt=!!g.map,dt=!!g.matcap,T=!!X,et=!!g.aoMap,Q=!!g.lightMap,K=!!g.bumpMap,ct=!!g.normalMap,gt=!!g.displacementMap,bt=!!g.emissiveMap,O=!!g.metalnessMap,A=!!g.roughnessMap,G=g.anisotropy>0,ut=g.clearcoat>0,yt=g.dispersion>0,_t=g.iridescence>0,Gt=g.sheen>0,Bt=g.transmission>0,mt=G&&!!g.anisotropyMap,fe=ut&&!!g.clearcoatMap,Lt=ut&&!!g.clearcoatNormalMap,wt=ut&&!!g.clearcoatRoughnessMap,ft=_t&&!!g.iridescenceMap,It=_t&&!!g.iridescenceThicknessMap,At=Gt&&!!g.sheenColorMap,Jt=Gt&&!!g.sheenRoughnessMap,qt=!!g.specularMap,pe=!!g.specularColorMap,$=!!g.specularIntensityMap,Dt=Bt&&!!g.transmissionMap,tt=Bt&&!!g.thicknessMap,ht=!!g.gradientMap,Et=!!g.alphaMap,ot=g.alphaTest>0,Ct=!!g.alphaHash,Zt=!!g.extensions;let le=No;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(le=i.toneMapping);const ee={shaderID:pt,shaderType:g.type,shaderName:g.name,vertexShader:lt,fragmentShader:xt,defines:g.defines,customVertexShaderID:Ut,customFragmentShaderID:Ft,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:x,batching:Pt,batchingColor:Pt&&N._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&N.instanceColor!==null,instancingMorph:Qt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ho,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:dt,envMap:T,envMapMode:T&&X.mapping,envMapCubeUVHeight:at,aoMap:et,lightMap:Q,bumpMap:K,normalMap:ct,displacementMap:f&&gt,emissiveMap:bt,normalMapObjectSpace:ct&&g.normalMapType===Qg,normalMapTangentSpace:ct&&g.normalMapType===c2,metalnessMap:O,roughnessMap:A,anisotropy:G,anisotropyMap:mt,clearcoat:ut,clearcoatMap:fe,clearcoatNormalMap:Lt,clearcoatRoughnessMap:wt,dispersion:yt,iridescence:_t,iridescenceMap:ft,iridescenceThicknessMap:It,sheen:Gt,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:qt,specularColorMap:pe,specularIntensityMap:$,transmission:Bt,transmissionMap:Dt,thicknessMap:tt,gradientMap:ht,opaque:g.transparent===!1&&g.blending===Jr&&g.alphaToCoverage===!1,alphaMap:Et,alphaTest:ot,alphaHash:Ct,combine:g.combine,mapUv:Nt&&m(g.map.channel),aoMapUv:et&&m(g.aoMap.channel),lightMapUv:Q&&m(g.lightMap.channel),bumpMapUv:K&&m(g.bumpMap.channel),normalMapUv:ct&&m(g.normalMap.channel),displacementMapUv:gt&&m(g.displacementMap.channel),emissiveMapUv:bt&&m(g.emissiveMap.channel),metalnessMapUv:O&&m(g.metalnessMap.channel),roughnessMapUv:A&&m(g.roughnessMap.channel),anisotropyMapUv:mt&&m(g.anisotropyMap.channel),clearcoatMapUv:fe&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&m(g.sheenRoughnessMap.channel),specularMapUv:qt&&m(g.specularMap.channel),specularColorMapUv:pe&&m(g.specularColorMap.channel),specularIntensityMapUv:$&&m(g.specularIntensityMap.channel),transmissionMapUv:Dt&&m(g.transmissionMap.channel),thicknessMapUv:tt&&m(g.thicknessMap.channel),alphaMapUv:Et&&m(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||G),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Nt||Et),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&Ke.getTransfer(g.map.colorSpace)===gn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xe,flipSided:g.side===_i,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function M(g){const w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(const U in g.defines)w.push(U),w.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(v(w,g),b(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function v(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapCubeUVHeight),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.morphAttributeCount),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function b(g,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),g.push(a.mask)}function F(g){const w=y[g.type];let U;if(w){const L=Ls[w];U=x2.clone(L.uniforms)}else U=g.uniforms;return U}function R(g,w){let U;for(let L=0,N=d.length;L<N;L++){const z=d[L];if(z.cacheKey===w){U=z,++U.usedTimes;break}}return U===void 0&&(U=new iM(i,w,g,o),d.push(U)),U}function I(g){if(--g.usedTimes===0){const w=d.indexOf(g);d[w]=d[d.length-1],d.pop(),g.destroy()}}function P(g){c.remove(g)}function S(){c.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:F,acquireProgram:R,releaseProgram:I,releaseShaderCache:P,programs:d,dispose:S}}function cM(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function lM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function s1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function o1(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,x,y,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=u,_.material=f,_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=y,_.group=m),t++,_}function a(h,u,f,x,y,m){const _=r(h,u,f,x,y,m);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function c(h,u,f,x,y,m){const _=r(h,u,f,x,y,m);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function l(h,u){e.length>1&&e.sort(h||lM),n.length>1&&n.sort(u||s1),s.length>1&&s.sort(u||s1)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function dM(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new o1,i.set(n,[r])):s>=o.length?(r=new o1,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function hM(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new ne};break;case"SpotLight":e={position:new W,direction:new W,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function uM(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fM=0;function pM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mM(i){const t=new hM,e=uM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,o=new Fe,r=new Fe;function a(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,x=0,y=0,m=0,_=0,M=0,v=0,b=0,F=0,R=0,I=0;l.sort(pM);for(let S=0,g=l.length;S<g;S++){const w=l[S],U=w.color,L=w.intensity,N=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=U.r*L,h+=U.g*L,u+=U.b*L;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],L);I++}else if(w.isDirectionalLight){const k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const J=w.shadow,X=e.get(w);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=k,f++}else if(w.isSpotLight){const k=t.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(U).multiplyScalar(L),k.distance=N,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[y]=k;const J=w.shadow;if(w.map&&(n.spotLightMap[F]=w.map,F++,J.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[y]=J.matrix,w.castShadow){const X=e.get(w);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=z,b++}y++}else if(w.isRectAreaLight){const k=t.get(w);k.color.copy(U).multiplyScalar(L),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=k,m++}else if(w.isPointLight){const k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){const J=w.shadow,X=e.get(w);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=w.shadow.matrix,v++}n.point[x]=k,x++}else if(w.isHemisphereLight){const k=t.get(w);k.skyColor.copy(w.color).multiplyScalar(L),k.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[_]=k,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==x||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==_||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==b||P.numSpotMaps!==F||P.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+F-R,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,P.directionalLength=f,P.pointLength=x,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=_,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=b,P.numSpotMaps=F,P.numLightProbes=I,n.version=fM++)}function c(l,d){let h=0,u=0,f=0,x=0,y=0;const m=d.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){const v=l[_];if(v.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(v.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const b=n.hemi[y];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function r1(i){const t=new mM(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function gM(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new r1(i),t.set(s,[a])):o>=r.length?(a=new r1(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class _M extends ua{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xM extends ua{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`;function yM(i,t,e){let n=new zh;const s=new Ot,o=new Ot,r=new je,a=new _M({depthPacking:jg}),c=new xM,l={},d=e.maxTextureSize,h={[Bo]:_i,[_i]:Bo,[xe]:xe},u=new Os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:wM,fragmentShader:vM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Vn;x.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new p(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$1;let _=this.type;this.render=function(R,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),g=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Uo),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const L=_!==Qs&&this.type===Qs,N=_===Qs&&this.type!==Qs;for(let z=0,k=R.length;z<k;z++){const J=R[z],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const at=X.getFrameExtents();if(s.multiply(at),o.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/at.x),s.x=o.x*at.x,X.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/at.y),s.y=o.y*at.y,X.mapSize.y=o.y)),X.map===null||L===!0||N===!0){const rt=this.type!==Qs?{minFilter:ki,magFilter:ki}:{};X.map!==null&&X.map.dispose(),X.map=new zo(s.x,s.y,rt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const pt=X.getViewportCount();for(let rt=0;rt<pt;rt++){const St=X.getViewport(rt);r.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),U.viewport(r),X.updateMatrices(J,rt),n=X.getFrustum(),b(I,P,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Qs&&M(X,P),X.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(S,g,w)};function M(R,I){const P=t.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zo(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,P,u,y,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,P,f,y,null)}function v(R,I,P,S){let g=null;const w=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)g=w;else if(g=P.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const U=g.uuid,L=I.uuid;let N=l[U];N===void 0&&(N={},l[U]=N);let z=N[L];z===void 0&&(z=g.clone(),N[L]=z,I.addEventListener("dispose",F)),g=z}if(g.visible=I.visible,g.wireframe=I.wireframe,S===Qs?g.side=I.shadowSide!==null?I.shadowSide:I.side:g.side=I.shadowSide!==null?I.shadowSide:h[I.side],g.alphaMap=I.alphaMap,g.alphaTest=I.alphaTest,g.map=I.map,g.clipShadows=I.clipShadows,g.clippingPlanes=I.clippingPlanes,g.clipIntersection=I.clipIntersection,g.displacementMap=I.displacementMap,g.displacementScale=I.displacementScale,g.displacementBias=I.displacementBias,g.wireframeLinewidth=I.wireframeLinewidth,g.linewidth=I.linewidth,P.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const U=i.properties.get(g);U.light=P}return g}function b(R,I,P,S,g){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&g===Qs)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const L=t.update(R),N=R.material;if(Array.isArray(N)){const z=L.groups;for(let k=0,J=z.length;k<J;k++){const X=z[k],at=N[X.materialIndex];if(at&&at.visible){const pt=v(R,at,S,g);R.onBeforeShadow(i,R,I,P,L,pt,X),i.renderBufferDirect(P,null,L,pt,R,X),R.onAfterShadow(i,R,I,P,L,pt,X)}}}else if(N.visible){const z=v(R,N,S,g);R.onBeforeShadow(i,R,I,P,L,z,null),i.renderBufferDirect(P,null,L,z,R,null),R.onAfterShadow(i,R,I,P,L,z,null)}}const U=R.children;for(let L=0,N=U.length;L<N;L++)b(U[L],I,P,S,g)}function F(R){R.target.removeEventListener("dispose",F);for(const P in l){const S=l[P],g=R.target.uuid;g in S&&(S[g].dispose(),delete S[g])}}}const MM={[D0]:U0,[N0]:B0,[F0]:z0,[ia]:O0,[U0]:D0,[B0]:N0,[z0]:F0,[O0]:ia};function SM(i){function t(){let $=!1;const Dt=new je;let tt=null;const ht=new je(0,0,0,0);return{setMask:function(Et){tt!==Et&&!$&&(i.colorMask(Et,Et,Et,Et),tt=Et)},setLocked:function(Et){$=Et},setClear:function(Et,ot,Ct,Zt,le){le===!0&&(Et*=Zt,ot*=Zt,Ct*=Zt),Dt.set(Et,ot,Ct,Zt),ht.equals(Dt)===!1&&(i.clearColor(Et,ot,Ct,Zt),ht.copy(Dt))},reset:function(){$=!1,tt=null,ht.set(-1,0,0,0)}}}function e(){let $=!1,Dt=!1,tt=null,ht=null,Et=null;return{setReversed:function(ot){Dt=ot},setTest:function(ot){ot?Ut(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ot){tt!==ot&&!$&&(i.depthMask(ot),tt=ot)},setFunc:function(ot){if(Dt&&(ot=MM[ot]),ht!==ot){switch(ot){case D0:i.depthFunc(i.NEVER);break;case U0:i.depthFunc(i.ALWAYS);break;case N0:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case F0:i.depthFunc(i.EQUAL);break;case O0:i.depthFunc(i.GEQUAL);break;case B0:i.depthFunc(i.GREATER);break;case z0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=ot}},setLocked:function(ot){$=ot},setClear:function(ot){Et!==ot&&(i.clearDepth(ot),Et=ot)},reset:function(){$=!1,tt=null,ht=null,Et=null}}}function n(){let $=!1,Dt=null,tt=null,ht=null,Et=null,ot=null,Ct=null,Zt=null,le=null;return{setTest:function(ee){$||(ee?Ut(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ee){Dt!==ee&&!$&&(i.stencilMask(ee),Dt=ee)},setFunc:function(ee,de,fn){(tt!==ee||ht!==de||Et!==fn)&&(i.stencilFunc(ee,de,fn),tt=ee,ht=de,Et=fn)},setOp:function(ee,de,fn){(ot!==ee||Ct!==de||Zt!==fn)&&(i.stencilOp(ee,de,fn),ot=ee,Ct=de,Zt=fn)},setLocked:function(ee){$=ee},setClear:function(ee){le!==ee&&(i.clearStencil(ee),le=ee)},reset:function(){$=!1,Dt=null,tt=null,ht=null,Et=null,ot=null,Ct=null,Zt=null,le=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,m=null,_=null,M=null,v=null,b=null,F=null,R=new ne(0,0,0),I=0,P=!1,S=null,g=null,w=null,U=null,L=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,k=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=k>=2);let X=null,at={};const pt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),St=new je().fromArray(pt),zt=new je().fromArray(rt);function lt($,Dt,tt,ht){const Et=new Uint8Array(4),ot=i.createTexture();i.bindTexture($,ot),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<tt;Ct++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Dt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ot}const xt={};xt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Ut(i.DEPTH_TEST),o.setFunc(ia),Q(!1),K(mm),Ut(i.CULL_FACE),T(Uo);function Ut($){l[$]!==!0&&(i.enable($),l[$]=!0)}function Ft($){l[$]!==!1&&(i.disable($),l[$]=!1)}function te($,Dt){return d[$]!==Dt?(i.bindFramebuffer($,Dt),d[$]=Dt,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Dt),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Qt($,Dt){let tt=u,ht=!1;if($){tt=h.get(Dt),tt===void 0&&(tt=[],h.set(Dt,tt));const Et=$.textures;if(tt.length!==Et.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Ct=Et.length;ot<Ct;ot++)tt[ot]=i.COLOR_ATTACHMENT0+ot;tt.length=Et.length,ht=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(tt)}function Pt($){return f!==$?(i.useProgram($),f=$,!0):!1}const Nt={[ar]:i.FUNC_ADD,[yg]:i.FUNC_SUBTRACT,[Mg]:i.FUNC_REVERSE_SUBTRACT};Nt[Sg]=i.MIN,Nt[bg]=i.MAX;const dt={[Eg]:i.ZERO,[Tg]:i.ONE,[Ag]:i.SRC_COLOR,[I0]:i.SRC_ALPHA,[Dg]:i.SRC_ALPHA_SATURATE,[Ig]:i.DST_COLOR,[Cg]:i.DST_ALPHA,[Rg]:i.ONE_MINUS_SRC_COLOR,[L0]:i.ONE_MINUS_SRC_ALPHA,[Lg]:i.ONE_MINUS_DST_COLOR,[Pg]:i.ONE_MINUS_DST_ALPHA,[Ug]:i.CONSTANT_COLOR,[Ng]:i.ONE_MINUS_CONSTANT_COLOR,[Fg]:i.CONSTANT_ALPHA,[Og]:i.ONE_MINUS_CONSTANT_ALPHA};function T($,Dt,tt,ht,Et,ot,Ct,Zt,le,ee){if($===Uo){x===!0&&(Ft(i.BLEND),x=!1);return}if(x===!1&&(Ut(i.BLEND),x=!0),$!==vg){if($!==y||ee!==P){if((m!==ar||v!==ar)&&(i.blendEquation(i.FUNC_ADD),m=ar,v=ar),ee)switch($){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case gm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _m:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _m:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,M=null,b=null,F=null,R.set(0,0,0),I=0,y=$,P=ee}return}Et=Et||Dt,ot=ot||tt,Ct=Ct||ht,(Dt!==m||Et!==v)&&(i.blendEquationSeparate(Nt[Dt],Nt[Et]),m=Dt,v=Et),(tt!==_||ht!==M||ot!==b||Ct!==F)&&(i.blendFuncSeparate(dt[tt],dt[ht],dt[ot],dt[Ct]),_=tt,M=ht,b=ot,F=Ct),(Zt.equals(R)===!1||le!==I)&&(i.blendColor(Zt.r,Zt.g,Zt.b,le),R.copy(Zt),I=le),y=$,P=!1}function et($,Dt){$.side===xe?Ft(i.CULL_FACE):Ut(i.CULL_FACE);let tt=$.side===_i;Dt&&(tt=!tt),Q(tt),$.blending===Jr&&$.transparent===!1?T(Uo):T($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);const ht=$.stencilWrite;r.setTest(ht),ht&&(r.setMask($.stencilWriteMask),r.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),r.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),gt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q($){S!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),S=$)}function K($){$!==xg?(Ut(i.CULL_FACE),$!==g&&($===mm?i.cullFace(i.BACK):$===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),g=$}function ct($){$!==w&&(z&&i.lineWidth($),w=$)}function gt($,Dt,tt){$?(Ut(i.POLYGON_OFFSET_FILL),(U!==Dt||L!==tt)&&(i.polygonOffset(Dt,tt),U=Dt,L=tt)):Ft(i.POLYGON_OFFSET_FILL)}function bt($){$?Ut(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function O($){$===void 0&&($=i.TEXTURE0+N-1),X!==$&&(i.activeTexture($),X=$)}function A($,Dt,tt){tt===void 0&&(X===null?tt=i.TEXTURE0+N-1:tt=X);let ht=at[tt];ht===void 0&&(ht={type:void 0,texture:void 0},at[tt]=ht),(ht.type!==$||ht.texture!==Dt)&&(X!==tt&&(i.activeTexture(tt),X=tt),i.bindTexture($,Dt||xt[$]),ht.type=$,ht.texture=Dt)}function G(){const $=at[X];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Gt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It($){St.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),St.copy($))}function At($){zt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),zt.copy($))}function Jt($,Dt){let tt=c.get(Dt);tt===void 0&&(tt=new WeakMap,c.set(Dt,tt));let ht=tt.get($);ht===void 0&&(ht=i.getUniformBlockIndex(Dt,$.name),tt.set($,ht))}function qt($,Dt){const ht=c.get(Dt).get($);a.get(Dt)!==ht&&(i.uniformBlockBinding(Dt,ht,$.__bindingPointIndex),a.set(Dt,ht))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},X=null,at={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,m=null,_=null,M=null,v=null,b=null,F=null,R=new ne(0,0,0),I=0,P=!1,S=null,g=null,w=null,U=null,L=null,St.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Ut,disable:Ft,bindFramebuffer:te,drawBuffers:Qt,useProgram:Pt,setBlending:T,setMaterial:et,setFlipSided:Q,setCullFace:K,setLineWidth:ct,setPolygonOffset:gt,setScissorTest:bt,activeTexture:O,bindTexture:A,unbindTexture:G,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:wt,texImage3D:ft,updateUBOMapping:Jt,uniformBlockBinding:qt,texStorage2D:fe,texStorage3D:Lt,texSubImage2D:_t,texSubImage3D:Gt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:mt,scissor:It,viewport:At,reset:pe}}function a1(i,t,e,n){const s=bM(n);switch(e){case n2:return i*t;case s2:return i*t;case o2:return i*t*2;case Lh:return i*t/s.components*s.byteLength;case Dh:return i*t/s.components*s.byteLength;case r2:return i*t*2/s.components*s.byteLength;case Uh:return i*t*2/s.components*s.byteLength;case i2:return i*t*3/s.components*s.byteLength;case vs:return i*t*4/s.components*s.byteLength;case Nh:return i*t*4/s.components*s.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case W0:case q0:return Math.max(i,16)*Math.max(t,8)/4;case G0:case X0:return Math.max(i,8)*Math.max(t,8)/2;case Y0:case $0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Z0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case K0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case J0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case j0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Q0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case dh:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case a2:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bM(i){switch(i){case oo:case Q1:return{byteLength:1,components:1};case cc:case t2:case ha:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case hr:case Ch:case Ns:return{byteLength:4,components:1};case e2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function EM(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,A){return f?new OffscreenCanvas(O,A):lc("canvas")}function y(O,A,G){let ut=1;const yt=bt(O);if((yt.width>G||yt.height>G)&&(ut=G/Math.max(yt.width,yt.height)),ut<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const _t=Math.floor(ut*yt.width),Gt=Math.floor(ut*yt.height);h===void 0&&(h=x(_t,Gt));const Bt=A?x(_t,Gt):h;return Bt.width=_t,Bt.height=Gt,Bt.getContext("2d").drawImage(O,0,0,_t,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+_t+"x"+Gt+")."),Bt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function m(O){return O.generateMipmaps&&O.minFilter!==ki&&O.minFilter!==xs}function _(O){i.generateMipmap(O)}function M(O,A,G,ut,yt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _t=A;if(A===i.RED&&(G===i.FLOAT&&(_t=i.R32F),G===i.HALF_FLOAT&&(_t=i.R16F),G===i.UNSIGNED_BYTE&&(_t=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.R8UI),G===i.UNSIGNED_SHORT&&(_t=i.R16UI),G===i.UNSIGNED_INT&&(_t=i.R32UI),G===i.BYTE&&(_t=i.R8I),G===i.SHORT&&(_t=i.R16I),G===i.INT&&(_t=i.R32I)),A===i.RG&&(G===i.FLOAT&&(_t=i.RG32F),G===i.HALF_FLOAT&&(_t=i.RG16F),G===i.UNSIGNED_BYTE&&(_t=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RG8UI),G===i.UNSIGNED_SHORT&&(_t=i.RG16UI),G===i.UNSIGNED_INT&&(_t=i.RG32UI),G===i.BYTE&&(_t=i.RG8I),G===i.SHORT&&(_t=i.RG16I),G===i.INT&&(_t=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),G===i.UNSIGNED_INT&&(_t=i.RGB32UI),G===i.BYTE&&(_t=i.RGB8I),G===i.SHORT&&(_t=i.RGB16I),G===i.INT&&(_t=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),G===i.UNSIGNED_INT&&(_t=i.RGBA32UI),G===i.BYTE&&(_t=i.RGBA8I),G===i.SHORT&&(_t=i.RGBA16I),G===i.INT&&(_t=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),A===i.RGBA){const Gt=yt?Rl:Ke.getTransfer(ut);G===i.FLOAT&&(_t=i.RGBA32F),G===i.HALF_FLOAT&&(_t=i.RGBA16F),G===i.UNSIGNED_BYTE&&(_t=Gt===gn?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function v(O,A){let G;return O?A===null||A===hr||A===ra?G=i.DEPTH24_STENCIL8:A===Ns?G=i.DEPTH32F_STENCIL8:A===cc&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hr||A===ra?G=i.DEPTH_COMPONENT24:A===Ns?G=i.DEPTH_COMPONENT32F:A===cc&&(G=i.DEPTH_COMPONENT16),G}function b(O,A){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==ki&&O.minFilter!==xs?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function F(O){const A=O.target;A.removeEventListener("dispose",F),I(A),A.isVideoTexture&&d.delete(A)}function R(O){const A=O.target;A.removeEventListener("dispose",R),S(A)}function I(O){const A=n.get(O);if(A.__webglInit===void 0)return;const G=O.source,ut=u.get(G);if(ut){const yt=ut[A.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&P(O),Object.keys(ut).length===0&&u.delete(G)}n.remove(O)}function P(O){const A=n.get(O);i.deleteTexture(A.__webglTexture);const G=O.source,ut=u.get(G);delete ut[A.__cacheKey],r.memory.textures--}function S(O){const A=n.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(A.__webglFramebuffer[ut]))for(let yt=0;yt<A.__webglFramebuffer[ut].length;yt++)i.deleteFramebuffer(A.__webglFramebuffer[ut][yt]);else i.deleteFramebuffer(A.__webglFramebuffer[ut]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ut])}else{if(Array.isArray(A.__webglFramebuffer))for(let ut=0;ut<A.__webglFramebuffer.length;ut++)i.deleteFramebuffer(A.__webglFramebuffer[ut]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ut=0;ut<A.__webglColorRenderbuffer.length;ut++)A.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ut]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const G=O.textures;for(let ut=0,yt=G.length;ut<yt;ut++){const _t=n.get(G[ut]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),r.memory.textures--),n.remove(G[ut])}n.remove(O)}let g=0;function w(){g=0}function U(){const O=g;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),g+=1,O}function L(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function N(O,A){const G=n.get(O);if(O.isVideoTexture&&ct(O),O.isRenderTargetTexture===!1&&O.version>0&&G.__version!==O.version){const ut=O.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{zt(G,O,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function z(O,A){const G=n.get(O);if(O.version>0&&G.__version!==O.version){zt(G,O,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function k(O,A){const G=n.get(O);if(O.version>0&&G.__version!==O.version){zt(G,O,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function J(O,A){const G=n.get(O);if(O.version>0&&G.__version!==O.version){lt(G,O,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}const X={[Je]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[V0]:i.MIRRORED_REPEAT},at={[ki]:i.NEAREST,[qg]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[xs]:i.LINEAR,[kd]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},pt={[t_]:i.NEVER,[r_]:i.ALWAYS,[e_]:i.LESS,[l2]:i.LEQUAL,[n_]:i.EQUAL,[o_]:i.GEQUAL,[i_]:i.GREATER,[s_]:i.NOTEQUAL};function rt(O,A){if(A.type===Ns&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===xs||A.magFilter===kd||A.magFilter===Lc||A.magFilter===lr||A.minFilter===xs||A.minFilter===kd||A.minFilter===Lc||A.minFilter===lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,X[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,at[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ki||A.minFilter!==Lc&&A.minFilter!==lr||A.type===Ns&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function St(O,A){let G=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",F));const ut=A.source;let yt=u.get(ut);yt===void 0&&(yt={},u.set(ut,yt));const _t=L(A);if(_t!==O.__cacheKey){yt[_t]===void 0&&(yt[_t]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),yt[_t].usedTimes++;const Gt=yt[O.__cacheKey];Gt!==void 0&&(yt[O.__cacheKey].usedTimes--,Gt.usedTimes===0&&P(A)),O.__cacheKey=_t,O.__webglTexture=yt[_t].texture}return G}function zt(O,A,G){let ut=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=i.TEXTURE_3D);const yt=St(O,A),_t=A.source;e.bindTexture(ut,O.__webglTexture,i.TEXTURE0+G);const Gt=n.get(_t);if(_t.version!==Gt.__version||yt===!0){e.activeTexture(i.TEXTURE0+G);const Bt=Ke.getPrimaries(Ke.workingColorSpace),mt=A.colorSpace===Do?null:Ke.getPrimaries(A.colorSpace),fe=A.colorSpace===Do||Bt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Lt=y(A.image,!1,s.maxTextureSize);Lt=gt(A,Lt);const wt=o.convert(A.format,A.colorSpace),ft=o.convert(A.type);let It=M(A.internalFormat,wt,ft,A.colorSpace,A.isVideoTexture);rt(ut,A);let At;const Jt=A.mipmaps,qt=A.isVideoTexture!==!0,pe=Gt.__version===void 0||yt===!0,$=_t.dataReady,Dt=b(A,Lt);if(A.isDepthTexture)It=v(A.format===aa,A.type),pe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,It,Lt.width,Lt.height):e.texImage2D(i.TEXTURE_2D,0,It,Lt.width,Lt.height,0,wt,ft,null));else if(A.isDataTexture)if(Jt.length>0){qt&&pe&&e.texStorage2D(i.TEXTURE_2D,Dt,It,Jt[0].width,Jt[0].height);for(let tt=0,ht=Jt.length;tt<ht;tt++)At=Jt[tt],qt?$&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,wt,ft,At.data):e.texImage2D(i.TEXTURE_2D,tt,It,At.width,At.height,0,wt,ft,At.data);A.generateMipmaps=!1}else qt?(pe&&e.texStorage2D(i.TEXTURE_2D,Dt,It,Lt.width,Lt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt.width,Lt.height,wt,ft,Lt.data)):e.texImage2D(i.TEXTURE_2D,0,It,Lt.width,Lt.height,0,wt,ft,Lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,It,Jt[0].width,Jt[0].height,Lt.depth);for(let tt=0,ht=Jt.length;tt<ht;tt++)if(At=Jt[tt],A.format!==vs)if(wt!==null)if(qt){if($)if(A.layerUpdates.size>0){const Et=a1(At.width,At.height,A.format,A.type);for(const ot of A.layerUpdates){const Ct=At.data.subarray(ot*Et/At.data.BYTES_PER_ELEMENT,(ot+1)*Et/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,ot,At.width,At.height,1,wt,Ct,0,0)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,At.width,At.height,Lt.depth,wt,At.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,It,At.width,At.height,Lt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,At.width,At.height,Lt.depth,wt,ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,It,At.width,At.height,Lt.depth,0,wt,ft,At.data)}else{qt&&pe&&e.texStorage2D(i.TEXTURE_2D,Dt,It,Jt[0].width,Jt[0].height);for(let tt=0,ht=Jt.length;tt<ht;tt++)At=Jt[tt],A.format!==vs?wt!==null?qt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,It,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?$&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,At.width,At.height,wt,ft,At.data):e.texImage2D(i.TEXTURE_2D,tt,It,At.width,At.height,0,wt,ft,At.data)}else if(A.isDataArrayTexture)if(qt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,It,Lt.width,Lt.height,Lt.depth),$)if(A.layerUpdates.size>0){const tt=a1(Lt.width,Lt.height,A.format,A.type);for(const ht of A.layerUpdates){const Et=Lt.data.subarray(ht*tt/Lt.data.BYTES_PER_ELEMENT,(ht+1)*tt/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,Lt.width,Lt.height,1,wt,ft,Et)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,wt,ft,Lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,Lt.width,Lt.height,Lt.depth,0,wt,ft,Lt.data);else if(A.isData3DTexture)qt?(pe&&e.texStorage3D(i.TEXTURE_3D,Dt,It,Lt.width,Lt.height,Lt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,wt,ft,Lt.data)):e.texImage3D(i.TEXTURE_3D,0,It,Lt.width,Lt.height,Lt.depth,0,wt,ft,Lt.data);else if(A.isFramebufferTexture){if(pe)if(qt)e.texStorage2D(i.TEXTURE_2D,Dt,It,Lt.width,Lt.height);else{let tt=Lt.width,ht=Lt.height;for(let Et=0;Et<Dt;Et++)e.texImage2D(i.TEXTURE_2D,Et,It,tt,ht,0,wt,ft,null),tt>>=1,ht>>=1}}else if(Jt.length>0){if(qt&&pe){const tt=bt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,It,tt.width,tt.height)}for(let tt=0,ht=Jt.length;tt<ht;tt++)At=Jt[tt],qt?$&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,wt,ft,At):e.texImage2D(i.TEXTURE_2D,tt,It,wt,ft,At);A.generateMipmaps=!1}else if(qt){if(pe){const tt=bt(Lt);e.texStorage2D(i.TEXTURE_2D,Dt,It,tt.width,tt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,ft,Lt)}else e.texImage2D(i.TEXTURE_2D,0,It,wt,ft,Lt);m(A)&&_(ut),Gt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function lt(O,A,G){if(A.image.length!==6)return;const ut=St(O,A),yt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+G);const _t=n.get(yt);if(yt.version!==_t.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);const Gt=Ke.getPrimaries(Ke.workingColorSpace),Bt=A.colorSpace===Do?null:Ke.getPrimaries(A.colorSpace),mt=A.colorSpace===Do||Gt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const fe=A.isCompressedTexture||A.image[0].isCompressedTexture,Lt=A.image[0]&&A.image[0].isDataTexture,wt=[];for(let ht=0;ht<6;ht++)!fe&&!Lt?wt[ht]=y(A.image[ht],!0,s.maxCubemapSize):wt[ht]=Lt?A.image[ht].image:A.image[ht],wt[ht]=gt(A,wt[ht]);const ft=wt[0],It=o.convert(A.format,A.colorSpace),At=o.convert(A.type),Jt=M(A.internalFormat,It,At,A.colorSpace),qt=A.isVideoTexture!==!0,pe=_t.__version===void 0||ut===!0,$=yt.dataReady;let Dt=b(A,ft);rt(i.TEXTURE_CUBE_MAP,A);let tt;if(fe){qt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Jt,ft.width,ft.height);for(let ht=0;ht<6;ht++){tt=wt[ht].mipmaps;for(let Et=0;Et<tt.length;Et++){const ot=tt[Et];A.format!==vs?It!==null?qt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,0,0,ot.width,ot.height,It,ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,Jt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,0,0,ot.width,ot.height,It,At,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,Jt,ot.width,ot.height,0,It,At,ot.data)}}}else{if(tt=A.mipmaps,qt&&pe){tt.length>0&&Dt++;const ht=bt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Jt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Lt){qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt[ht].width,wt[ht].height,It,At,wt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,wt[ht].width,wt[ht].height,0,It,At,wt[ht].data);for(let Et=0;Et<tt.length;Et++){const Ct=tt[Et].image[ht].image;qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,0,0,Ct.width,Ct.height,It,At,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,Jt,Ct.width,Ct.height,0,It,At,Ct.data)}}else{qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,It,At,wt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,It,At,wt[ht]);for(let Et=0;Et<tt.length;Et++){const ot=tt[Et];qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,0,0,It,At,ot.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,Jt,It,At,ot.image[ht])}}}m(A)&&_(i.TEXTURE_CUBE_MAP),_t.__version=yt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function xt(O,A,G,ut,yt,_t){const Gt=o.convert(G.format,G.colorSpace),Bt=o.convert(G.type),mt=M(G.internalFormat,Gt,Bt,G.colorSpace);if(!n.get(A).__hasExternalTextures){const Lt=Math.max(1,A.width>>_t),wt=Math.max(1,A.height>>_t);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,_t,mt,Lt,wt,A.depth,0,Gt,Bt,null):e.texImage2D(yt,_t,mt,Lt,wt,0,Gt,Bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),K(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,yt,n.get(G).__webglTexture,0,Q(A)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,yt,n.get(G).__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(O,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){const ut=A.depthTexture,yt=ut&&ut.isDepthTexture?ut.type:null,_t=v(A.stencilBuffer,yt),Gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=Q(A);K(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,_t,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,O)}else{const ut=A.textures;for(let yt=0;yt<ut.length;yt++){const _t=ut[yt],Gt=o.convert(_t.format,_t.colorSpace),Bt=o.convert(_t.type),mt=M(_t.internalFormat,Gt,Bt,_t.colorSpace),fe=Q(A);G&&K(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,mt,A.width,A.height):K(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,mt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,mt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);const ut=n.get(A.depthTexture).__webglTexture,yt=Q(A);if(A.depthTexture.format===jr)K(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(A.depthTexture.format===aa)K(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function te(O){const A=n.get(O),G=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const ut=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){const yt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",yt)};ut.addEventListener("dispose",yt),A.__depthDisposeCallback=yt}A.__boundDepthTexture=ut}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ft(A.__webglFramebuffer,O)}else if(G){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=i.createRenderbuffer(),Ut(A.__webglDepthbuffer[ut],O,!1);else{const yt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,_t)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ut(A.__webglDepthbuffer,O,!1);else{const ut=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(O,A,G){const ut=n.get(O);A!==void 0&&xt(ut.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&te(O)}function Pt(O){const A=O.texture,G=n.get(O),ut=n.get(A);O.addEventListener("dispose",R);const yt=O.textures,_t=O.isWebGLCubeRenderTarget===!0,Gt=yt.length>1;if(Gt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=A.version,r.memory.textures++),_t){G.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[Bt]=[];for(let mt=0;mt<A.mipmaps.length;mt++)G.__webglFramebuffer[Bt][mt]=i.createFramebuffer()}else G.__webglFramebuffer[Bt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let Bt=0;Bt<A.mipmaps.length;Bt++)G.__webglFramebuffer[Bt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Bt=0,mt=yt.length;Bt<mt;Bt++){const fe=n.get(yt[Bt]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),r.memory.textures++)}if(O.samples>0&&K(O)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Bt=0;Bt<yt.length;Bt++){const mt=yt[Bt];G.__webglColorRenderbuffer[Bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Bt]);const fe=o.convert(mt.format,mt.colorSpace),Lt=o.convert(mt.type),wt=M(mt.internalFormat,fe,Lt,mt.colorSpace,O.isXRRenderTarget===!0),ft=Q(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,wt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,G.__webglColorRenderbuffer[Bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(G.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,A);for(let Bt=0;Bt<6;Bt++)if(A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)xt(G.__webglFramebuffer[Bt][mt],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,mt);else xt(G.__webglFramebuffer[Bt],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);m(A)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Bt=0,mt=yt.length;Bt<mt;Bt++){const fe=yt[Bt],Lt=n.get(fe);e.bindTexture(i.TEXTURE_2D,Lt.__webglTexture),rt(i.TEXTURE_2D,fe),xt(G.__webglFramebuffer,O,fe,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,0),m(fe)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let Bt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Bt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Bt,ut.__webglTexture),rt(Bt,A),A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)xt(G.__webglFramebuffer[mt],O,A,i.COLOR_ATTACHMENT0,Bt,mt);else xt(G.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,Bt,0);m(A)&&_(Bt),e.unbindTexture()}O.depthBuffer&&te(O)}function Nt(O){const A=O.textures;for(let G=0,ut=A.length;G<ut;G++){const yt=A[G];if(m(yt)){const _t=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Gt=n.get(yt).__webglTexture;e.bindTexture(_t,Gt),_(_t),e.unbindTexture()}}}const dt=[],T=[];function et(O){if(O.samples>0){if(K(O)===!1){const A=O.textures,G=O.width,ut=O.height;let yt=i.COLOR_BUFFER_BIT;const _t=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(O),Bt=A.length>1;if(Bt)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[mt]);const fe=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,yt,i.NEAREST),c===!0&&(dt.length=0,T.length=0,dt.push(i.COLOR_ATTACHMENT0+mt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(dt.push(_t),T.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Bt)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[mt]);const fe=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Q(O){return Math.min(s.maxSamples,O.samples)}function K(O){const A=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(O){const A=r.render.frame;d.get(O)!==A&&(d.set(O,A),O.update())}function gt(O,A){const G=O.colorSpace,ut=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||G!==Ho&&G!==Do&&(Ke.getTransfer(G)===gn?(ut!==vs||yt!==oo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function bt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=w,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=k,this.setTextureCube=J,this.rebindTextures=Qt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=K}function TM(i,t){function e(n,s=Do){let o;const r=Ke.getTransfer(s);if(n===oo)return i.UNSIGNED_BYTE;if(n===Ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===e2)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Q1)return i.BYTE;if(n===t2)return i.SHORT;if(n===cc)return i.UNSIGNED_SHORT;if(n===Ch)return i.INT;if(n===hr)return i.UNSIGNED_INT;if(n===Ns)return i.FLOAT;if(n===ha)return i.HALF_FLOAT;if(n===n2)return i.ALPHA;if(n===i2)return i.RGB;if(n===vs)return i.RGBA;if(n===s2)return i.LUMINANCE;if(n===o2)return i.LUMINANCE_ALPHA;if(n===jr)return i.DEPTH_COMPONENT;if(n===aa)return i.DEPTH_STENCIL;if(n===Lh)return i.RED;if(n===Dh)return i.RED_INTEGER;if(n===r2)return i.RG;if(n===Uh)return i.RG_INTEGER;if(n===Nh)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===_l)if(r===gn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===pl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_l)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===pl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_l)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===G0||n===W0||n===X0||n===q0)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===G0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===W0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===X0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===q0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Y0||n===$0||n===Z0)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Y0||n===$0)return r===gn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Z0)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===K0||n===J0||n===j0||n===Q0||n===th||n===eh||n===nh||n===ih||n===sh||n===oh||n===rh||n===ah||n===ch||n===lh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===K0)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===J0)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===j0)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Q0)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return r===gn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===dh||n===hh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===xl)return r===gn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===a2||n===uh||n===fh||n===ph)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===xl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===uh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class AM extends Ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Vt extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const RM={type:"move"};class m0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,n),_=this._getHandJoint(l,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(RM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PM=`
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

}`;class IM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ri,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Os({vertexShader:CM,fragmentShader:PM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new p(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LM extends pr{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const y=new IM,m=e.getContextAttributes();let _=null,M=null;const v=[],b=[],F=new Ot;let R=null;const I=new Ci;I.layers.enable(1),I.viewport=new je;const P=new Ci;P.layers.enable(2),P.viewport=new je;const S=[I,P],g=new AM;g.layers.enable(1),g.layers.enable(2);let w=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let xt=v[lt];return xt===void 0&&(xt=new m0,v[lt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(lt){let xt=v[lt];return xt===void 0&&(xt=new m0,v[lt]=xt),xt.getGripSpace()},this.getHand=function(lt){let xt=v[lt];return xt===void 0&&(xt=new m0,v[lt]=xt),xt.getHandSpace()};function L(lt){const xt=b.indexOf(lt.inputSource);if(xt===-1)return;const Ut=v[xt];Ut!==void 0&&(Ut.update(lt.inputSource,lt.frame,l||r),Ut.dispatchEvent({type:lt.type,data:lt.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let lt=0;lt<v.length;lt++){const xt=b[lt];xt!==null&&(b[lt]=null,v[lt].disconnect(xt))}w=null,U=null,y.reset(),t.setRenderTarget(_),f=null,u=null,h=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){o=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new zo(f.framebufferWidth,f.framebufferHeight,{format:vs,type:oo,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let xt=null,Ut=null,Ft=null;m.depth&&(Ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?aa:jr,Ut=m.stencil?ra:hr);const te={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(te),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new zo(u.textureWidth,u.textureHeight,{format:vs,type:oo,depthTexture:new S2(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(lt){for(let xt=0;xt<lt.removed.length;xt++){const Ut=lt.removed[xt],Ft=b.indexOf(Ut);Ft>=0&&(b[Ft]=null,v[Ft].disconnect(Ut))}for(let xt=0;xt<lt.added.length;xt++){const Ut=lt.added[xt];let Ft=b.indexOf(Ut);if(Ft===-1){for(let Qt=0;Qt<v.length;Qt++)if(Qt>=b.length){b.push(Ut),Ft=Qt;break}else if(b[Qt]===null){b[Qt]=Ut,Ft=Qt;break}if(Ft===-1)break}const te=v[Ft];te&&te.connect(Ut)}}const k=new W,J=new W;function X(lt,xt,Ut){k.setFromMatrixPosition(xt.matrixWorld),J.setFromMatrixPosition(Ut.matrixWorld);const Ft=k.distanceTo(J),te=xt.projectionMatrix.elements,Qt=Ut.projectionMatrix.elements,Pt=te[14]/(te[10]-1),Nt=te[14]/(te[10]+1),dt=(te[9]+1)/te[5],T=(te[9]-1)/te[5],et=(te[8]-1)/te[0],Q=(Qt[8]+1)/Qt[0],K=Pt*et,ct=Pt*Q,gt=Ft/(-et+Q),bt=gt*-et;if(xt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(bt),lt.translateZ(gt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),te[10]===-1)lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const O=Pt+gt,A=Nt+gt,G=K-bt,ut=ct+(Ft-bt),yt=dt*Nt/A*O,_t=T*Nt/A*O;lt.projectionMatrix.makePerspective(G,ut,yt,_t,O,A),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function at(lt,xt){xt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(xt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let xt=lt.near,Ut=lt.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(Ut=y.depthFar)),g.near=P.near=I.near=xt,g.far=P.far=I.far=Ut,(w!==g.near||U!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),w=g.near,U=g.far);const Ft=lt.parent,te=g.cameras;at(g,Ft);for(let Qt=0;Qt<te.length;Qt++)at(te[Qt],Ft);te.length===2?X(g,I,P):g.projectionMatrix.copy(I.projectionMatrix),pt(lt,g,Ft)};function pt(lt,xt,Ut){Ut===null?lt.matrix.copy(xt.matrixWorld):(lt.matrix.copy(Ut.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(xt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ca*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(lt){c=lt,u!==null&&(u.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(g)};let rt=null;function St(lt,xt){if(d=xt.getViewerPose(l||r),x=xt,d!==null){const Ut=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;Ut.length!==g.cameras.length&&(g.cameras.length=0,Ft=!0);for(let Qt=0;Qt<Ut.length;Qt++){const Pt=Ut[Qt];let Nt=null;if(f!==null)Nt=f.getViewport(Pt);else{const T=h.getViewSubImage(u,Pt);Nt=T.viewport,Qt===0&&(t.setRenderTargetTextures(M,T.colorTexture,u.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(M))}let dt=S[Qt];dt===void 0&&(dt=new Ci,dt.layers.enable(Qt),dt.viewport=new je,S[Qt]=dt),dt.matrix.fromArray(Pt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Pt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Qt===0&&(g.matrix.copy(dt.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),Ft===!0&&g.cameras.push(dt)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const Qt=h.getDepthInformation(Ut[0]);Qt&&Qt.isValid&&Qt.texture&&y.init(t,Qt,s.renderState)}}for(let Ut=0;Ut<v.length;Ut++){const Ft=b[Ut],te=v[Ut];Ft!==null&&te!==void 0&&te.update(Ft,xt,l||r)}rt&&rt(lt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}const zt=new y2;zt.setAnimationLoop(St),this.setAnimationLoop=function(lt){rt=lt},this.dispose=function(){}}}const tr=new Fs,DM=new Fe;function UM(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,_2(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,M,v,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?o(m,_):_.isMeshToonMaterial?(o(m,_),h(m,_)):_.isMeshPhongMaterial?(o(m,_),d(m,_)):_.isMeshStandardMaterial?(o(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,b)):_.isMeshMatcapMaterial?(o(m,_),x(m,_)):_.isMeshDepthMaterial?o(m,_):_.isMeshDistanceMaterial?(o(m,_),y(m,_)):_.isMeshNormalMaterial?o(m,_):_.isLineBasicMaterial?(r(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?c(m,_,M,v):_.isSpriteMaterial?l(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===_i&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===_i&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const M=t.get(_),v=M.envMap,b=M.envMapRotation;v&&(m.envMap.value=v,tr.copy(b),tr.x*=-1,tr.y*=-1,tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),m.envMapRotation.value.setFromMatrix4(DM.makeRotationFromEuler(tr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function r(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function c(m,_,M,v){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*M,m.scale.value=v*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function l(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function d(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,M){m.ior.value=_.ior,_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===_i&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,_){_.matcap&&(m.matcap.value=_.matcap)}function y(m,_){const M=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NM(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const b=v.program;n.uniformBlockBinding(M,b)}function l(M,v){let b=s[M.id];b===void 0&&(x(M),b=d(M),s[M.id]=b,M.addEventListener("dispose",m));const F=v.program;n.updateUBOMapping(M,F);const R=t.render.frame;o[M.id]!==R&&(u(M),o[M.id]=R)}function d(M){const v=h();M.__bindingPointIndex=v;const b=i.createBuffer(),F=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,F,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=s[M.id],b=M.uniforms,F=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let R=0,I=b.length;R<I;R++){const P=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,g=P.length;S<g;S++){const w=P[S];if(f(w,R,S,F)===!0){const U=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let z=0;z<L.length;z++){const k=L[z],J=y(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+N,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,b,F){const R=M.value,I=v+"_"+b;if(F[I]===void 0)return typeof R=="number"||typeof R=="boolean"?F[I]=R:F[I]=R.clone(),!0;{const P=F[I];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return F[I]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function x(M){const v=M.uniforms;let b=0;const F=16;for(let I=0,P=v.length;I<P;I++){const S=Array.isArray(v[I])?v[I]:[v[I]];for(let g=0,w=S.length;g<w;g++){const U=S[g],L=Array.isArray(U.value)?U.value:[U.value];for(let N=0,z=L.length;N<z;N++){const k=L[N],J=y(k),X=b%F,at=X%J.boundary,pt=X+at;b+=at,pt!==0&&F-pt<J.storage&&(b+=F-pt),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=J.storage}}}const R=b%F;return R>0&&(b+=F-R),M.__size=b,M.__cache={},this}function y(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const b=r.indexOf(v.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function _(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:_}}class FM{constructor(t={}){const{canvas:e=S_(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),x=new Int32Array(4);let y=null,m=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=No,this.toneMappingExposure=1;const v=this;let b=!1,F=0,R=0,I=null,P=-1,S=null;const g=new je,w=new je;let U=null;const L=new ne(0);let N=0,z=e.width,k=e.height,J=1,X=null,at=null;const pt=new je(0,0,z,k),rt=new je(0,0,z,k);let St=!1;const zt=new zh;let lt=!1,xt=!1;const Ut=new Fe,Ft=new Fe,te=new W,Qt=new je,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function dt(){return I===null?J:1}let T=n;function et(D,V){return e.getContext(D,V)}try{const D={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rh}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ot,!1),T===null){const V="webgl2";if(T=et(V,D),T===null)throw et(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Q,K,ct,gt,bt,O,A,G,ut,yt,_t,Gt,Bt,mt,fe,Lt,wt,ft,It,At,Jt,qt,pe,$;function Dt(){Q=new Hv(T),Q.init(),qt=new TM(T,Q),K=new Nv(T,Q,t,qt),ct=new SM(T),K.reverseDepthBuffer&&ct.buffers.depth.setReversed(!0),gt=new Wv(T),bt=new cM,O=new EM(T,Q,ct,bt,K,qt,gt),A=new Ov(v),G=new kv(v),ut=new J_(T),pe=new Dv(T,ut),yt=new Vv(T,ut,gt,pe),_t=new qv(T,yt,ut,gt),It=new Xv(T,K,O),Lt=new Fv(bt),Gt=new aM(v,A,G,Q,K,pe,Lt),Bt=new UM(v,bt),mt=new dM,fe=new gM(Q),ft=new Lv(v,A,G,ct,_t,u,c),wt=new yM(v,_t,K),$=new NM(T,gt,K,ct),At=new Uv(T,Q,gt),Jt=new Gv(T,Q,gt),gt.programs=Gt.programs,v.capabilities=K,v.extensions=Q,v.properties=bt,v.renderLists=mt,v.shadowMap=wt,v.state=ct,v.info=gt}Dt();const tt=new LM(v,T);this.xr=tt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const D=Q.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Q.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(z,k,!1))},this.getSize=function(D){return D.set(z,k)},this.setSize=function(D,V,j=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=D,k=V,e.width=Math.floor(D*J),e.height=Math.floor(V*J),j===!0&&(e.style.width=D+"px",e.style.height=V+"px"),this.setViewport(0,0,D,V)},this.getDrawingBufferSize=function(D){return D.set(z*J,k*J).floor()},this.setDrawingBufferSize=function(D,V,j){z=D,k=V,J=j,e.width=Math.floor(D*j),e.height=Math.floor(V*j),this.setViewport(0,0,D,V)},this.getCurrentViewport=function(D){return D.copy(g)},this.getViewport=function(D){return D.copy(pt)},this.setViewport=function(D,V,j,it){D.isVector4?pt.set(D.x,D.y,D.z,D.w):pt.set(D,V,j,it),ct.viewport(g.copy(pt).multiplyScalar(J).round())},this.getScissor=function(D){return D.copy(rt)},this.setScissor=function(D,V,j,it){D.isVector4?rt.set(D.x,D.y,D.z,D.w):rt.set(D,V,j,it),ct.scissor(w.copy(rt).multiplyScalar(J).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(D){ct.setScissorTest(St=D)},this.setOpaqueSort=function(D){X=D},this.setTransparentSort=function(D){at=D},this.getClearColor=function(D){return D.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(D=!0,V=!0,j=!0){let it=0;if(D){let Y=!1;if(I!==null){const Mt=I.texture.format;Y=Mt===Nh||Mt===Uh||Mt===Dh}if(Y){const Mt=I.texture.type,Wt=Mt===oo||Mt===hr||Mt===cc||Mt===ra||Mt===Ph||Mt===Ih,Kt=ft.getClearColor(),jt=ft.getClearAlpha(),ae=Kt.r,ue=Kt.g,re=Kt.b;Wt?(f[0]=ae,f[1]=ue,f[2]=re,f[3]=jt,T.clearBufferuiv(T.COLOR,0,f)):(x[0]=ae,x[1]=ue,x[2]=re,x[3]=jt,T.clearBufferiv(T.COLOR,0,x))}else it|=T.COLOR_BUFFER_BIT}V&&(it|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(it|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),mt.dispose(),fe.dispose(),bt.dispose(),A.dispose(),G.dispose(),_t.dispose(),pe.dispose(),$.dispose(),Gt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",nn),tt.removeEventListener("sessionend",ti),Ye.stop()};function ht(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const D=gt.autoReset,V=wt.enabled,j=wt.autoUpdate,it=wt.needsUpdate,Y=wt.type;Dt(),gt.autoReset=D,wt.enabled=V,wt.autoUpdate=j,wt.needsUpdate=it,wt.type=Y}function ot(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ct(D){const V=D.target;V.removeEventListener("dispose",Ct),Zt(V)}function Zt(D){le(D),bt.remove(D)}function le(D){const V=bt.get(D).programs;V!==void 0&&(V.forEach(function(j){Gt.releaseProgram(j)}),D.isShaderMaterial&&Gt.releaseShaderCache(D))}this.renderBufferDirect=function(D,V,j,it,Y,Mt){V===null&&(V=Pt);const Wt=Y.isMesh&&Y.matrixWorld.determinant()<0,Kt=Ie(D,V,j,it,Y);ct.setMaterial(it,Wt);let jt=j.index,ae=1;if(it.wireframe===!0){if(jt=yt.getWireframeAttribute(j),jt===void 0)return;ae=2}const ue=j.drawRange,re=j.attributes.position;let Te=ue.start*ae,Ce=(ue.start+ue.count)*ae;Mt!==null&&(Te=Math.max(Te,Mt.start*ae),Ce=Math.min(Ce,(Mt.start+Mt.count)*ae)),jt!==null?(Te=Math.max(Te,0),Ce=Math.min(Ce,jt.count)):re!=null&&(Te=Math.max(Te,0),Ce=Math.min(Ce,re.count));const Ge=Ce-Te;if(Ge<0||Ge===1/0)return;pe.setup(Y,it,Kt,j,jt);let ei,De=At;if(jt!==null&&(ei=ut.get(jt),De=Jt,De.setIndex(ei)),Y.isMesh)it.wireframe===!0?(ct.setLineWidth(it.wireframeLinewidth*dt()),De.setMode(T.LINES)):De.setMode(T.TRIANGLES);else if(Y.isLine){let oe=it.linewidth;oe===void 0&&(oe=1),ct.setLineWidth(oe*dt()),Y.isLineSegments?De.setMode(T.LINES):Y.isLineLoop?De.setMode(T.LINE_LOOP):De.setMode(T.LINE_STRIP)}else Y.isPoints?De.setMode(T.POINTS):Y.isSprite&&De.setMode(T.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)De.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const oe=Y._multiDrawStarts,_n=Y._multiDrawCounts,ve=Y._multiDrawCount,An=jt?ut.get(jt).bytesPerElement:1,yi=bt.get(it).currentProgram.getUniforms();for(let Sn=0;Sn<ve;Sn++)yi.setValue(T,"_gl_DrawID",Sn),De.render(oe[Sn]/An,_n[Sn])}else if(Y.isInstancedMesh)De.renderInstances(Te,Ge,Y.count);else if(j.isInstancedBufferGeometry){const oe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,_n=Math.min(j.instanceCount,oe);De.renderInstances(Te,Ge,_n)}else De.render(Te,Ge)};function ee(D,V,j){D.transparent===!0&&D.side===xe&&D.forceSinglePass===!1?(D.side=_i,D.needsUpdate=!0,Oe(D,V,j),D.side=Bo,D.needsUpdate=!0,Oe(D,V,j),D.side=xe):Oe(D,V,j)}this.compile=function(D,V,j=null){j===null&&(j=D),m=fe.get(j),m.init(V),M.push(m),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),D!==j&&D.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const it=new Set;return D.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Wt=0;Wt<Mt.length;Wt++){const Kt=Mt[Wt];ee(Kt,j,Y),it.add(Kt)}else ee(Mt,j,Y),it.add(Mt)}),M.pop(),m=null,it},this.compileAsync=function(D,V,j=null){const it=this.compile(D,V,j);return new Promise(Y=>{function Mt(){if(it.forEach(function(Wt){bt.get(Wt).currentProgram.isReady()&&it.delete(Wt)}),it.size===0){Y(D);return}setTimeout(Mt,10)}Q.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let de=null;function fn(D){de&&de(D)}function nn(){Ye.stop()}function ti(){Ye.start()}const Ye=new y2;Ye.setAnimationLoop(fn),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(D){de=D,tt.setAnimationLoop(D),D===null?Ye.stop():Ye.start()},tt.addEventListener("sessionstart",nn),tt.addEventListener("sessionend",ti),this.render=function(D,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(V),V=tt.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,V,I),m=fe.get(D,M.length),m.init(V),M.push(m),Ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),zt.setFromProjectionMatrix(Ft),xt=this.localClippingEnabled,lt=Lt.init(this.clippingPlanes,xt),y=mt.get(D,_.length),y.init(),_.push(y),tt.enabled===!0&&tt.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&pn(Mt,V,-1/0,v.sortObjects)}pn(D,V,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(X,at),Nt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Nt&&ft.addToRenderList(y,D),this.info.render.frame++,lt===!0&&Lt.beginShadows();const j=m.state.shadowsArray;wt.render(j,D,V),lt===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=y.opaque,Y=y.transmissive;if(m.setupLights(),V.isArrayCamera){const Mt=V.cameras;if(Y.length>0)for(let Wt=0,Kt=Mt.length;Wt<Kt;Wt++){const jt=Mt[Wt];ji(it,Y,D,jt)}Nt&&ft.render(D);for(let Wt=0,Kt=Mt.length;Wt<Kt;Wt++){const jt=Mt[Wt];qn(y,D,jt,jt.viewport)}}else Y.length>0&&ji(it,Y,D,V),Nt&&ft.render(D),qn(y,D,V);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(v,D,V),pe.resetDefaultState(),P=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],lt===!0&&Lt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?y=_[_.length-1]:y=null};function pn(D,V,j,it){if(D.visible===!1)return;if(D.layers.test(V.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(V);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||zt.intersectsSprite(D)){it&&Qt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ft);const Wt=_t.update(D),Kt=D.material;Kt.visible&&y.push(D,Wt,Kt,j,Qt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||zt.intersectsObject(D))){const Wt=_t.update(D),Kt=D.material;if(it&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Qt.copy(D.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Qt.copy(Wt.boundingSphere.center)),Qt.applyMatrix4(D.matrixWorld).applyMatrix4(Ft)),Array.isArray(Kt)){const jt=Wt.groups;for(let ae=0,ue=jt.length;ae<ue;ae++){const re=jt[ae],Te=Kt[re.materialIndex];Te&&Te.visible&&y.push(D,Wt,Te,j,Qt.z,re)}}else Kt.visible&&y.push(D,Wt,Kt,j,Qt.z,null)}}const Mt=D.children;for(let Wt=0,Kt=Mt.length;Wt<Kt;Wt++)pn(Mt[Wt],V,j,it)}function qn(D,V,j,it){const Y=D.opaque,Mt=D.transmissive,Wt=D.transparent;m.setupLightsView(j),lt===!0&&Lt.setGlobalState(v.clippingPlanes,j),it&&ct.viewport(g.copy(it)),Y.length>0&&Ve(Y,V,j),Mt.length>0&&Ve(Mt,V,j),Wt.length>0&&Ve(Wt,V,j),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ji(D,V,j,it){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new zo(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ha:oo,minFilter:lr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const Mt=m.state.transmissionRenderTarget[it.id],Wt=it.viewport||g;Mt.setSize(Wt.z,Wt.w);const Kt=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(L),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),Nt&&ft.render(j);const jt=v.toneMapping;v.toneMapping=No;const ae=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),lt===!0&&Lt.setGlobalState(v.clippingPlanes,it),Ve(D,j,it),O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let re=0,Te=V.length;re<Te;re++){const Ce=V[re],Ge=Ce.object,ei=Ce.geometry,De=Ce.material,oe=Ce.group;if(De.side===xe&&Ge.layers.test(it.layers)){const _n=De.side;De.side=_i,De.needsUpdate=!0,zn(Ge,j,it,ei,De,oe),De.side=_n,De.needsUpdate=!0,ue=!0}}ue===!0&&(O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Kt),v.setClearColor(L,N),ae!==void 0&&(it.viewport=ae),v.toneMapping=jt}function Ve(D,V,j){const it=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Mt=D.length;Y<Mt;Y++){const Wt=D[Y],Kt=Wt.object,jt=Wt.geometry,ae=it===null?Wt.material:it,ue=Wt.group;Kt.layers.test(j.layers)&&zn(Kt,V,j,jt,ae,ue)}}function zn(D,V,j,it,Y,Mt){D.onBeforeRender(v,V,j,it,Y,Mt),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Y.onBeforeRender(v,V,j,it,D,Mt),Y.transparent===!0&&Y.side===xe&&Y.forceSinglePass===!1?(Y.side=_i,Y.needsUpdate=!0,v.renderBufferDirect(j,V,it,Y,D,Mt),Y.side=Bo,Y.needsUpdate=!0,v.renderBufferDirect(j,V,it,Y,D,Mt),Y.side=xe):v.renderBufferDirect(j,V,it,Y,D,Mt),D.onAfterRender(v,V,j,it,Y,Mt)}function Oe(D,V,j){V.isScene!==!0&&(V=Pt);const it=bt.get(D),Y=m.state.lights,Mt=m.state.shadowsArray,Wt=Y.state.version,Kt=Gt.getParameters(D,Y.state,Mt,V,j),jt=Gt.getProgramCacheKey(Kt);let ae=it.programs;it.environment=D.isMeshStandardMaterial?V.environment:null,it.fog=V.fog,it.envMap=(D.isMeshStandardMaterial?G:A).get(D.envMap||it.environment),it.envMapRotation=it.environment!==null&&D.envMap===null?V.environmentRotation:D.envMapRotation,ae===void 0&&(D.addEventListener("dispose",Ct),ae=new Map,it.programs=ae);let ue=ae.get(jt);if(ue!==void 0){if(it.currentProgram===ue&&it.lightsStateVersion===Wt)return Pe(D,Kt),ue}else Kt.uniforms=Gt.getUniforms(D),D.onBeforeCompile(Kt,v),ue=Gt.acquireProgram(Kt,jt),ae.set(jt,ue),it.uniforms=Kt.uniforms;const re=it.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(re.clippingPlanes=Lt.uniform),Pe(D,Kt),it.needsLights=Le(D),it.lightsStateVersion=Wt,it.needsLights&&(re.ambientLightColor.value=Y.state.ambient,re.lightProbe.value=Y.state.probe,re.directionalLights.value=Y.state.directional,re.directionalLightShadows.value=Y.state.directionalShadow,re.spotLights.value=Y.state.spot,re.spotLightShadows.value=Y.state.spotShadow,re.rectAreaLights.value=Y.state.rectArea,re.ltc_1.value=Y.state.rectAreaLTC1,re.ltc_2.value=Y.state.rectAreaLTC2,re.pointLights.value=Y.state.point,re.pointLightShadows.value=Y.state.pointShadow,re.hemisphereLights.value=Y.state.hemi,re.directionalShadowMap.value=Y.state.directionalShadowMap,re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,re.spotShadowMap.value=Y.state.spotShadowMap,re.spotLightMatrix.value=Y.state.spotLightMatrix,re.spotLightMap.value=Y.state.spotLightMap,re.pointShadowMap.value=Y.state.pointShadowMap,re.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=ue,it.uniformsList=null,ue}function ai(D){if(D.uniformsList===null){const V=D.currentProgram.getUniforms();D.uniformsList=vl.seqWithValue(V.seq,D.uniforms)}return D.uniformsList}function Pe(D,V){const j=bt.get(D);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Ie(D,V,j,it,Y){V.isScene!==!0&&(V=Pt),O.resetTextureUnits();const Mt=V.fog,Wt=it.isMeshStandardMaterial?V.environment:null,Kt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ho,jt=(it.isMeshStandardMaterial?G:A).get(it.envMap||Wt),ae=it.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),re=!!j.morphAttributes.position,Te=!!j.morphAttributes.normal,Ce=!!j.morphAttributes.color;let Ge=No;it.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ge=v.toneMapping);const ei=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,De=ei!==void 0?ei.length:0,oe=bt.get(it),_n=m.state.lights;if(lt===!0&&(xt===!0||D!==S)){const Mi=D===S&&it.id===P;Lt.setState(it,D,Mi)}let ve=!1;it.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==_n.state.version||oe.outputColorSpace!==Kt||Y.isBatchedMesh&&oe.batching===!1||!Y.isBatchedMesh&&oe.batching===!0||Y.isBatchedMesh&&oe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&oe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&oe.instancing===!1||!Y.isInstancedMesh&&oe.instancing===!0||Y.isSkinnedMesh&&oe.skinning===!1||!Y.isSkinnedMesh&&oe.skinning===!0||Y.isInstancedMesh&&oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&oe.instancingMorph===!1&&Y.morphTexture!==null||oe.envMap!==jt||it.fog===!0&&oe.fog!==Mt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Lt.numPlanes||oe.numIntersection!==Lt.numIntersection)||oe.vertexAlphas!==ae||oe.vertexTangents!==ue||oe.morphTargets!==re||oe.morphNormals!==Te||oe.morphColors!==Ce||oe.toneMapping!==Ge||oe.morphTargetsCount!==De)&&(ve=!0):(ve=!0,oe.__version=it.version);let An=oe.currentProgram;ve===!0&&(An=Oe(it,V,Y));let yi=!1,Sn=!1,ga=!1;const wn=An.getUniforms(),Qi=oe.uniforms;if(ct.useProgram(An.program)&&(yi=!0,Sn=!0,ga=!0),it.id!==P&&(P=it.id,Sn=!0),yi||S!==D){K.reverseDepthBuffer?(Ut.copy(D.projectionMatrix),E_(Ut),T_(Ut),wn.setValue(T,"projectionMatrix",Ut)):wn.setValue(T,"projectionMatrix",D.projectionMatrix),wn.setValue(T,"viewMatrix",D.matrixWorldInverse);const Mi=wn.map.cameraPosition;Mi!==void 0&&Mi.setValue(T,te.setFromMatrixPosition(D.matrixWorld)),K.logarithmicDepthBuffer&&wn.setValue(T,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&wn.setValue(T,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Sn=!0,ga=!0)}if(Y.isSkinnedMesh){wn.setOptional(T,Y,"bindMatrix"),wn.setOptional(T,Y,"bindMatrixInverse");const Mi=Y.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),wn.setValue(T,"boneTexture",Mi.boneTexture,O))}Y.isBatchedMesh&&(wn.setOptional(T,Y,"batchingTexture"),wn.setValue(T,"batchingTexture",Y._matricesTexture,O),wn.setOptional(T,Y,"batchingIdTexture"),wn.setValue(T,"batchingIdTexture",Y._indirectTexture,O),wn.setOptional(T,Y,"batchingColorTexture"),Y._colorsTexture!==null&&wn.setValue(T,"batchingColorTexture",Y._colorsTexture,O));const _r=j.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&It.update(Y,j,An),(Sn||oe.receiveShadow!==Y.receiveShadow)&&(oe.receiveShadow=Y.receiveShadow,wn.setValue(T,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Qi.envMap.value=jt,Qi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&V.environment!==null&&(Qi.envMapIntensity.value=V.environmentIntensity),Sn&&(wn.setValue(T,"toneMappingExposure",v.toneMappingExposure),oe.needsLights&&Be(Qi,ga),Mt&&it.fog===!0&&Bt.refreshFogUniforms(Qi,Mt),Bt.refreshMaterialUniforms(Qi,it,J,k,m.state.transmissionRenderTarget[D.id]),vl.upload(T,ai(oe),Qi,O)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(vl.upload(T,ai(oe),Qi,O),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&wn.setValue(T,"center",Y.center),wn.setValue(T,"modelViewMatrix",Y.modelViewMatrix),wn.setValue(T,"normalMatrix",Y.normalMatrix),wn.setValue(T,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Mi=it.uniformsGroups;for(let xr=0,yc=Mi.length;xr<yc;xr++){const _a=Mi[xr];$.update(_a,An),$.bind(_a,An)}}return An}function Be(D,V){D.ambientLightColor.needsUpdate=V,D.lightProbe.needsUpdate=V,D.directionalLights.needsUpdate=V,D.directionalLightShadows.needsUpdate=V,D.pointLights.needsUpdate=V,D.pointLightShadows.needsUpdate=V,D.spotLights.needsUpdate=V,D.spotLightShadows.needsUpdate=V,D.rectAreaLights.needsUpdate=V,D.hemisphereLights.needsUpdate=V}function Le(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,V,j){bt.get(D.texture).__webglTexture=V,bt.get(D.depthTexture).__webglTexture=j;const it=bt.get(D);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=j===void 0,it.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,V){const j=bt.get(D);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(D,V=0,j=0){I=D,F=V,R=j;let it=!0,Y=null,Mt=!1,Wt=!1;if(D){const jt=bt.get(D);if(jt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(T.FRAMEBUFFER,null),it=!1;else if(jt.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(jt.__hasExternalTextures)O.rebindTextures(D,bt.get(D.texture).__webglTexture,bt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const re=D.depthTexture;if(jt.__boundDepthTexture!==re){if(re!==null&&bt.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const ae=D.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Wt=!0);const ue=bt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ue[V])?Y=ue[V][j]:Y=ue[V],Mt=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?Y=bt.get(D).__webglMultisampledFramebuffer:Array.isArray(ue)?Y=ue[j]:Y=ue,g.copy(D.viewport),w.copy(D.scissor),U=D.scissorTest}else g.copy(pt).multiplyScalar(J).floor(),w.copy(rt).multiplyScalar(J).floor(),U=St;if(ct.bindFramebuffer(T.FRAMEBUFFER,Y)&&it&&ct.drawBuffers(D,Y),ct.viewport(g),ct.scissor(w),ct.setScissorTest(U),Mt){const jt=bt.get(D.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+V,jt.__webglTexture,j)}else if(Wt){const jt=bt.get(D.texture),ae=V||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,jt.__webglTexture,j||0,ae)}P=-1},this.readRenderTargetPixels=function(D,V,j,it,Y,Mt,Wt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Kt=Kt[Wt]),Kt){ct.bindFramebuffer(T.FRAMEBUFFER,Kt);try{const jt=D.texture,ae=jt.format,ue=jt.type;if(!K.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=D.width-it&&j>=0&&j<=D.height-Y&&T.readPixels(V,j,it,Y,qt.convert(ae),qt.convert(ue),Mt)}finally{const jt=I!==null?bt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(D,V,j,it,Y,Mt,Wt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Kt=Kt[Wt]),Kt){const jt=D.texture,ae=jt.format,ue=jt.type;if(!K.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=D.width-it&&j>=0&&j<=D.height-Y){ct.bindFramebuffer(T.FRAMEBUFFER,Kt);const re=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,re),T.bufferData(T.PIXEL_PACK_BUFFER,Mt.byteLength,T.STREAM_READ),T.readPixels(V,j,it,Y,qt.convert(ae),qt.convert(ue),0);const Te=I!==null?bt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,Te);const Ce=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await b_(T,Ce,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,re),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Mt),T.deleteBuffer(re),T.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,V=null,j=0){D.isTexture!==!0&&(wl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,D=arguments[1]);const it=Math.pow(2,-j),Y=Math.floor(D.image.width*it),Mt=Math.floor(D.image.height*it),Wt=V!==null?V.x:0,Kt=V!==null?V.y:0;O.setTexture2D(D,0),T.copyTexSubImage2D(T.TEXTURE_2D,j,0,0,Wt,Kt,Y,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(D,V,j=null,it=null,Y=0){D.isTexture!==!0&&(wl("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,D=arguments[1],V=arguments[2],Y=arguments[3]||0,j=null);let Mt,Wt,Kt,jt,ae,ue;j!==null?(Mt=j.max.x-j.min.x,Wt=j.max.y-j.min.y,Kt=j.min.x,jt=j.min.y):(Mt=D.image.width,Wt=D.image.height,Kt=0,jt=0),it!==null?(ae=it.x,ue=it.y):(ae=0,ue=0);const re=qt.convert(V.format),Te=qt.convert(V.type);O.setTexture2D(V,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,V.unpackAlignment);const Ce=T.getParameter(T.UNPACK_ROW_LENGTH),Ge=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ei=T.getParameter(T.UNPACK_SKIP_PIXELS),De=T.getParameter(T.UNPACK_SKIP_ROWS),oe=T.getParameter(T.UNPACK_SKIP_IMAGES),_n=D.isCompressedTexture?D.mipmaps[Y]:D.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,_n.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_n.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Kt),T.pixelStorei(T.UNPACK_SKIP_ROWS,jt),D.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Y,ae,ue,Mt,Wt,re,Te,_n.data):D.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Y,ae,ue,_n.width,_n.height,re,_n.data):T.texSubImage2D(T.TEXTURE_2D,Y,ae,ue,Mt,Wt,re,Te,_n),T.pixelStorei(T.UNPACK_ROW_LENGTH,Ce),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ge),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ei),T.pixelStorei(T.UNPACK_SKIP_ROWS,De),T.pixelStorei(T.UNPACK_SKIP_IMAGES,oe),Y===0&&V.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(D,V,j=null,it=null,Y=0){D.isTexture!==!0&&(wl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,it=arguments[1]||null,D=arguments[2],V=arguments[3],Y=arguments[4]||0);let Mt,Wt,Kt,jt,ae,ue,re,Te,Ce;const Ge=D.isCompressedTexture?D.mipmaps[Y]:D.image;j!==null?(Mt=j.max.x-j.min.x,Wt=j.max.y-j.min.y,Kt=j.max.z-j.min.z,jt=j.min.x,ae=j.min.y,ue=j.min.z):(Mt=Ge.width,Wt=Ge.height,Kt=Ge.depth,jt=0,ae=0,ue=0),it!==null?(re=it.x,Te=it.y,Ce=it.z):(re=0,Te=0,Ce=0);const ei=qt.convert(V.format),De=qt.convert(V.type);let oe;if(V.isData3DTexture)O.setTexture3D(V,0),oe=T.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)O.setTexture2DArray(V,0),oe=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,V.unpackAlignment);const _n=T.getParameter(T.UNPACK_ROW_LENGTH),ve=T.getParameter(T.UNPACK_IMAGE_HEIGHT),An=T.getParameter(T.UNPACK_SKIP_PIXELS),yi=T.getParameter(T.UNPACK_SKIP_ROWS),Sn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ge.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ge.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,jt),T.pixelStorei(T.UNPACK_SKIP_ROWS,ae),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ue),D.isDataTexture||D.isData3DTexture?T.texSubImage3D(oe,Y,re,Te,Ce,Mt,Wt,Kt,ei,De,Ge.data):V.isCompressedArrayTexture?T.compressedTexSubImage3D(oe,Y,re,Te,Ce,Mt,Wt,Kt,ei,Ge.data):T.texSubImage3D(oe,Y,re,Te,Ce,Mt,Wt,Kt,ei,De,Ge),T.pixelStorei(T.UNPACK_ROW_LENGTH,_n),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ve),T.pixelStorei(T.UNPACK_SKIP_PIXELS,An),T.pixelStorei(T.UNPACK_SKIP_ROWS,yi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Sn),Y===0&&V.generateMipmaps&&T.generateMipmap(oe),ct.unbindTexture()},this.initRenderTarget=function(D){bt.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),ct.unbindTexture()},this.resetState=function(){F=0,R=0,I=null,ct.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return to}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Oh?"display-p3":"srgb",e.unpackColorSpace=Ke.workingColorSpace===Hl?"display-p3":"srgb"}}class Qn{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new Qn(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wi extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fs,this.environmentIntensity=1,this.environmentRotation=new Fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class OM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ei=new W;class Ll{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix4(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyNormalMatrix(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.transformDirection(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ws(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ws(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ws(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ws(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),o=Qe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Zi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ll(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xh extends ua{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hr;const Ga=new W,Vr=new W,Gr=new W,Wr=new Ot,Wa=new Ot,R2=new Fe,Qc=new W,Xa=new W,tl=new W,c1=new Ot,g0=new Ot,l1=new Ot;class d1 extends Bn{constructor(t=new xh){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new Vn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new OM(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new Ll(n,3,0,!1)),Hr.setAttribute("uv",new Ll(n,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),R2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Gr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;el(Qc.set(-.5,-.5,0),Gr,r,Vr,s,o),el(Xa.set(.5,-.5,0),Gr,r,Vr,s,o),el(tl.set(.5,.5,0),Gr,r,Vr,s,o),c1.set(0,0),g0.set(1,0),l1.set(1,1);let a=t.ray.intersectTriangle(Qc,Xa,tl,!1,Ga);if(a===null&&(el(Xa.set(-.5,.5,0),Gr,r,Vr,s,o),g0.set(0,1),a=t.ray.intersectTriangle(Qc,tl,Xa,!1,Ga),a===null))return;const c=t.ray.origin.distanceTo(Ga);c<t.near||c>t.far||e.push({distance:c,point:Ga.clone(),uv:os.getInterpolation(Ga,Qc,Xa,tl,c1,g0,l1,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function el(i,t,e,n,s,o){Wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wa.x=o*Wr.x-s*Wr.y,Wa.y=s*Wr.x+o*Wr.y):Wa.copy(Wr),i.copy(t),i.x+=Wa.x,i.y+=Wa.y,i.applyMatrix4(R2)}class BM extends ri{constructor(t=null,e=1,n=1,s,o,r,a,c,l=ki,d=ki,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class h1 extends Zi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xr=new Fe,u1=new Fe,nl=[],f1=new mr,zM=new Fe,qa=new p,Ya=new xc;class _0 extends p{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new h1(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),f1.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(f1)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xc),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Ya.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),t.ray.intersectsSphere(Ya)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Xr),u1.multiplyMatrices(n,Xr),qa.matrixWorld=u1,qa.raycast(t,nl);for(let r=0,a=nl.length;r<a;r++){const c=nl[r];c.instanceId=o,c.object=this,e.push(c)}nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new h1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new BM(new Float32Array(s*this.count),s,this.count,Lh,Ns));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class an extends ri{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ot:new W);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,s=[],o=[],r=[],a=new W,c=new Fe;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new W)}o[0]=new W,r[0]=new W;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(jn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(jn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hh extends Bs{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kM extends Hh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Vh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const il=new W,x0=new Vh,w0=new Vh,v0=new Vh;class C2 extends Bs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(il.subVectors(s[0],s[1]).add(s[0]),l=il);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(il.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=il),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),x0.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,y,m),w0.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,y,m),v0.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,y,m)}else this.curveType==="catmullrom"&&(x0.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),w0.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),v0.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(x0.calc(c),w0.calc(c),v0.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function p1(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function HM(i,t){const e=1-i;return e*e*t}function VM(i,t){return 2*(1-i)*i*t}function GM(i,t){return i*i*t}function nc(i,t,e,n){return HM(i,t)+VM(i,e)+GM(i,n)}function WM(i,t){const e=1-i;return e*e*e*t}function XM(i,t){const e=1-i;return 3*e*e*i*t}function qM(i,t){return 3*(1-i)*i*i*t}function YM(i,t){return i*i*i*t}function ic(i,t,e,n,s){return WM(i,t)+XM(i,e)+qM(i,n)+YM(i,s)}class P2 extends Bs{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ic(t,s.x,o.x,r.x,a.x),ic(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $M extends Bs{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ic(t,s.x,o.x,r.x,a.x),ic(t,s.y,o.y,r.y,a.y),ic(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class I2 extends Bs{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ZM extends Bs{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class L2 extends Bs{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(nc(t,s.x,o.x,r.x),nc(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class KM extends Bs{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(nc(t,s.x,o.x,r.x),nc(t,s.y,o.y,r.y),nc(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D2 extends Bs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(p1(a,c.x,l.x,d.x,h.x),p1(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}}var wh=Object.freeze({__proto__:null,ArcCurve:kM,CatmullRomCurve3:C2,CubicBezierCurve:P2,CubicBezierCurve3:$M,EllipseCurve:Hh,LineCurve:I2,LineCurve3:ZM,QuadraticBezierCurve:L2,QuadraticBezierCurve3:KM,SplineCurve:D2});class JM extends Bs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new wh[s.type]().fromJSON(s))}return this}}class vh extends JM{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new I2(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new L2(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new P2(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new D2(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Hh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gh extends Vn{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new W,u=new Ot,f=new W,x=new W,y=new W;let m=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,f.x=_*1,f.y=-m,f.z=_*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,f.x=_*1,f.y=-m,f.z=_*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let M=0;M<=e;M++){const v=n+M*d*s,b=Math.sin(v),F=Math.cos(v);for(let R=0;R<=t.length-1;R++){h.x=t[R].x*b,h.y=t[R].y,h.z=t[R].x*F,r.push(h.x,h.y,h.z),u.x=M/e,u.y=R/(t.length-1),a.push(u.x,u.y);const I=c[3*R+0]*b,P=c[3*R+1],S=c[3*R+0]*F;l.push(I,P,S)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const b=v+M*t.length,F=b,R=b+t.length,I=b+t.length+1,P=b+1;o.push(F,R,P),o.push(I,P,R)}this.setIndex(o),this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gh(t.points,t.segments,t.phiStart,t.phiLength)}}class $i extends Gh{constructor(t=1,e=1,n=4,s=8){const o=new vh;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new $i(t.radius,t.length,t.capSegments,t.radialSegments)}}class Xn extends Vn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new W,d=new Ot;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Z extends Vn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const y=[],m=n/2;let _=0;M(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function M(){const b=new W,F=new W;let R=0;const I=(e-t)/n;for(let P=0;P<=o;P++){const S=[],g=P/o,w=g*(e-t)+t;for(let U=0;U<=s;U++){const L=U/s,N=L*c+a,z=Math.sin(N),k=Math.cos(N);F.x=w*z,F.y=-g*n+m,F.z=w*k,h.push(F.x,F.y,F.z),b.set(z,I,k).normalize(),u.push(b.x,b.y,b.z),f.push(L,1-g),S.push(x++)}y.push(S)}for(let P=0;P<s;P++)for(let S=0;S<o;S++){const g=y[S][P],w=y[S+1][P],U=y[S+1][P+1],L=y[S][P+1];t>0&&(d.push(g,w,L),R+=3),e>0&&(d.push(w,U,L),R+=3)}l.addGroup(_,R,0),_+=R}function v(b){const F=x,R=new Ot,I=new W;let P=0;const S=b===!0?t:e,g=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*g,0),u.push(0,g,0),f.push(.5,.5),x++;const w=x;for(let U=0;U<=s;U++){const N=U/s*c+a,z=Math.cos(N),k=Math.sin(N);I.x=S*k,I.y=m*g,I.z=S*z,h.push(I.x,I.y,I.z),u.push(0,g,0),R.x=z*.5+.5,R.y=k*.5*g+.5,f.push(R.x,R.y),x++}for(let U=0;U<s;U++){const L=F+U,N=w+U;b===!0?d.push(N,N+1,L):d.push(N+1,N,L),P+=3}l.addGroup(_,P,b===!0?1:2),_+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Z(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hn extends Z{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wh extends Vn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(o.slice(),3)),this.setAttribute("uv",new qe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new W,b=new W,F=new W;for(let R=0;R<e.length;R+=3)f(e[R+0],v),f(e[R+1],b),f(e[R+2],F),c(v,b,F,M)}function c(M,v,b,F){const R=F+1,I=[];for(let P=0;P<=R;P++){I[P]=[];const S=M.clone().lerp(b,P/R),g=v.clone().lerp(b,P/R),w=R-P;for(let U=0;U<=w;U++)U===0&&P===R?I[P][U]=S:I[P][U]=S.clone().lerp(g,U/w)}for(let P=0;P<R;P++)for(let S=0;S<2*(R-P)-1;S++){const g=Math.floor(S/2);S%2===0?(u(I[P][g+1]),u(I[P+1][g]),u(I[P][g])):(u(I[P][g+1]),u(I[P+1][g+1]),u(I[P+1][g]))}}function l(M){const v=new W;for(let b=0;b<o.length;b+=3)v.x=o[b+0],v.y=o[b+1],v.z=o[b+2],v.normalize().multiplyScalar(M),o[b+0]=v.x,o[b+1]=v.y,o[b+2]=v.z}function d(){const M=new W;for(let v=0;v<o.length;v+=3){M.x=o[v+0],M.y=o[v+1],M.z=o[v+2];const b=m(M)/2/Math.PI+.5,F=_(M)/Math.PI+.5;r.push(b,1-F)}x(),h()}function h(){for(let M=0;M<r.length;M+=6){const v=r[M+0],b=r[M+2],F=r[M+4],R=Math.max(v,b,F),I=Math.min(v,b,F);R>.9&&I<.1&&(v<.2&&(r[M+0]+=1),b<.2&&(r[M+2]+=1),F<.2&&(r[M+4]+=1))}}function u(M){o.push(M.x,M.y,M.z)}function f(M,v){const b=M*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function x(){const M=new W,v=new W,b=new W,F=new W,R=new Ot,I=new Ot,P=new Ot;for(let S=0,g=0;S<o.length;S+=9,g+=6){M.set(o[S+0],o[S+1],o[S+2]),v.set(o[S+3],o[S+4],o[S+5]),b.set(o[S+6],o[S+7],o[S+8]),R.set(r[g+0],r[g+1]),I.set(r[g+2],r[g+3]),P.set(r[g+4],r[g+5]),F.copy(M).add(v).add(b).divideScalar(3);const w=m(F);y(R,g+0,M,w),y(I,g+2,v,w),y(P,g+4,b,w)}}function y(M,v,b,F){F<0&&M.x===1&&(r[v]=M.x-1),b.x===0&&b.z===0&&(r[v]=F/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.vertices,t.indices,t.radius,t.details)}}class yh extends vh{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vh().fromJSON(s))}return this}}const jM={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=U2(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,h,u,f;if(n&&(o=iS(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let x=e;x<s;x+=e)h=i[x],u=i[x+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>d&&(d=u);f=Math.max(l-a,d-c),f=f!==0?32767/f:0}return dc(o,r,e,a,c,f,0),r}};function U2(i,t,e,n,s){let o,r;if(s===pS(i,t,e,n)>0)for(o=t;o<e;o+=n)r=m1(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=m1(o,i[o],i[o+1],r);return r&&Gl(r,r.next)&&(uc(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gl(e,e.next)||Mn(e.prev,e,e.next)===0)){if(uc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dc(i,t,e,n,s,o,r){if(!i)return;!r&&o&&cS(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?tS(i,n,s,o):QM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),uc(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=eS(ur(i),t,e),dc(i,t,e,n,s,o,2)):r===2&&nS(i,t,e,n,s,o):dc(ur(i),t,e,n,s,o,1);break}}}function QM(i){const t=i.prev,e=i,n=i.next;if(Mn(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=h&&x.y<=f&&Kr(s,a,o,c,r,l,x.x,x.y)&&Mn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function tS(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Mn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,h=o.y,u=r.y,f=a<c?a<l?a:l:c<l?c:l,x=d<h?d<u?d:u:h<u?h:u,y=a>c?a>l?a:l:c>l?c:l,m=d>h?d>u?d:u:h>u?h:u,_=Mh(f,x,t,e,n),M=Mh(y,m,t,e,n);let v=i.prevZ,b=i.nextZ;for(;v&&v.z>=_&&b&&b.z<=M;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==r&&Kr(a,d,c,h,l,u,v.x,v.y)&&Mn(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=y&&b.y>=x&&b.y<=m&&b!==s&&b!==r&&Kr(a,d,c,h,l,u,b.x,b.y)&&Mn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=_;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==r&&Kr(a,d,c,h,l,u,v.x,v.y)&&Mn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=y&&b.y>=x&&b.y<=m&&b!==s&&b!==r&&Kr(a,d,c,h,l,u,b.x,b.y)&&Mn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function eS(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Gl(s,o)&&N2(s,n,n.next,o)&&hc(s,o)&&hc(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),uc(n),uc(n.next),n=i=o),n=n.next}while(n!==i);return ur(n)}function nS(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&hS(r,a)){let c=F2(r,a);r=ur(r,r.next),c=ur(c,c.next),dc(r,t,e,n,s,o,0),dc(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function iS(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=U2(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(dS(l));for(s.sort(sS),o=0;o<s.length;o++)e=oS(s[o],e);return e}function sS(i,t){return i.x-t.x}function oS(i,t){const e=rS(i,t);if(!e)return t;const n=F2(e,i);return ur(n,n.next),ur(e,e.next)}function rS(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Kr(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),hc(e,i)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&aS(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function aS(i,t){return Mn(i.prev,i,t.prev)<0&&Mn(t.next,i,i.next)<0}function cS(i,t,e,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lS(s)}function lS(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kr(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function hS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uS(i,t)&&(hc(i,t)&&hc(t,i)&&fS(i,t)&&(Mn(i.prev,i,t.prev)||Mn(i,t.prev,t))||Gl(i,t)&&Mn(i.prev,i,i.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gl(i,t){return i.x===t.x&&i.y===t.y}function N2(i,t,e,n){const s=ol(Mn(i,t,e)),o=ol(Mn(i,t,n)),r=ol(Mn(e,n,i)),a=ol(Mn(e,n,t));return!!(s!==o&&r!==a||s===0&&sl(i,e,t)||o===0&&sl(i,n,t)||r===0&&sl(e,i,n)||a===0&&sl(e,t,n))}function sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ol(i){return i>0?1:i<0?-1:0}function uS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&N2(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hc(i,t){return Mn(i.prev,i,i.next)<0?Mn(i,t,i.next)>=0&&Mn(i,i.prev,t)>=0:Mn(i,t,i.prev)<0||Mn(i,i.next,t)<0}function fS(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function F2(i,t){const e=new Sh(i.i,i.x,i.y),n=new Sh(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function m1(i,t,e,n){const s=new Sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pS(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class sc{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return sc.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];g1(t),_1(n,t);let r=t.length;e.forEach(g1);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,_1(n,e[c]);const a=jM.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function g1(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _1(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Dl extends Vn{constructor(t=new yh([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const _=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:mS;let v,b=!1,F,R,I,P;_&&(v=_.getSpacedPoints(d),b=!0,u=!1,F=_.computeFrenetFrames(d,!1),R=new W,I=new W,P=new W),u||(m=0,f=0,x=0,y=0);const S=a.extractPoints(l);let g=S.shape;const w=S.holes;if(!sc.isClockWise(g)){g=g.reverse();for(let dt=0,T=w.length;dt<T;dt++){const et=w[dt];sc.isClockWise(et)&&(w[dt]=et.reverse())}}const L=sc.triangulateShape(g,w),N=g;for(let dt=0,T=w.length;dt<T;dt++){const et=w[dt];g=g.concat(et)}function z(dt,T,et){return T||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(T,et)}const k=g.length,J=L.length;function X(dt,T,et){let Q,K,ct;const gt=dt.x-T.x,bt=dt.y-T.y,O=et.x-dt.x,A=et.y-dt.y,G=gt*gt+bt*bt,ut=gt*A-bt*O;if(Math.abs(ut)>Number.EPSILON){const yt=Math.sqrt(G),_t=Math.sqrt(O*O+A*A),Gt=T.x-bt/yt,Bt=T.y+gt/yt,mt=et.x-A/_t,fe=et.y+O/_t,Lt=((mt-Gt)*A-(fe-Bt)*O)/(gt*A-bt*O);Q=Gt+gt*Lt-dt.x,K=Bt+bt*Lt-dt.y;const wt=Q*Q+K*K;if(wt<=2)return new Ot(Q,K);ct=Math.sqrt(wt/2)}else{let yt=!1;gt>Number.EPSILON?O>Number.EPSILON&&(yt=!0):gt<-Number.EPSILON?O<-Number.EPSILON&&(yt=!0):Math.sign(bt)===Math.sign(A)&&(yt=!0),yt?(Q=-bt,K=gt,ct=Math.sqrt(G)):(Q=gt,K=bt,ct=Math.sqrt(G/2))}return new Ot(Q/ct,K/ct)}const at=[];for(let dt=0,T=N.length,et=T-1,Q=dt+1;dt<T;dt++,et++,Q++)et===T&&(et=0),Q===T&&(Q=0),at[dt]=X(N[dt],N[et],N[Q]);const pt=[];let rt,St=at.concat();for(let dt=0,T=w.length;dt<T;dt++){const et=w[dt];rt=[];for(let Q=0,K=et.length,ct=K-1,gt=Q+1;Q<K;Q++,ct++,gt++)ct===K&&(ct=0),gt===K&&(gt=0),rt[Q]=X(et[Q],et[ct],et[gt]);pt.push(rt),St=St.concat(rt)}for(let dt=0;dt<m;dt++){const T=dt/m,et=f*Math.cos(T*Math.PI/2),Q=x*Math.sin(T*Math.PI/2)+y;for(let K=0,ct=N.length;K<ct;K++){const gt=z(N[K],at[K],Q);Ft(gt.x,gt.y,-et)}for(let K=0,ct=w.length;K<ct;K++){const gt=w[K];rt=pt[K];for(let bt=0,O=gt.length;bt<O;bt++){const A=z(gt[bt],rt[bt],Q);Ft(A.x,A.y,-et)}}}const zt=x+y;for(let dt=0;dt<k;dt++){const T=u?z(g[dt],St[dt],zt):g[dt];b?(I.copy(F.normals[0]).multiplyScalar(T.x),R.copy(F.binormals[0]).multiplyScalar(T.y),P.copy(v[0]).add(I).add(R),Ft(P.x,P.y,P.z)):Ft(T.x,T.y,0)}for(let dt=1;dt<=d;dt++)for(let T=0;T<k;T++){const et=u?z(g[T],St[T],zt):g[T];b?(I.copy(F.normals[dt]).multiplyScalar(et.x),R.copy(F.binormals[dt]).multiplyScalar(et.y),P.copy(v[dt]).add(I).add(R),Ft(P.x,P.y,P.z)):Ft(et.x,et.y,h/d*dt)}for(let dt=m-1;dt>=0;dt--){const T=dt/m,et=f*Math.cos(T*Math.PI/2),Q=x*Math.sin(T*Math.PI/2)+y;for(let K=0,ct=N.length;K<ct;K++){const gt=z(N[K],at[K],Q);Ft(gt.x,gt.y,h+et)}for(let K=0,ct=w.length;K<ct;K++){const gt=w[K];rt=pt[K];for(let bt=0,O=gt.length;bt<O;bt++){const A=z(gt[bt],rt[bt],Q);b?Ft(A.x,A.y+v[d-1].y,v[d-1].x+et):Ft(A.x,A.y,h+et)}}}lt(),xt();function lt(){const dt=s.length/3;if(u){let T=0,et=k*T;for(let Q=0;Q<J;Q++){const K=L[Q];te(K[2]+et,K[1]+et,K[0]+et)}T=d+m*2,et=k*T;for(let Q=0;Q<J;Q++){const K=L[Q];te(K[0]+et,K[1]+et,K[2]+et)}}else{for(let T=0;T<J;T++){const et=L[T];te(et[2],et[1],et[0])}for(let T=0;T<J;T++){const et=L[T];te(et[0]+k*d,et[1]+k*d,et[2]+k*d)}}n.addGroup(dt,s.length/3-dt,0)}function xt(){const dt=s.length/3;let T=0;Ut(N,T),T+=N.length;for(let et=0,Q=w.length;et<Q;et++){const K=w[et];Ut(K,T),T+=K.length}n.addGroup(dt,s.length/3-dt,1)}function Ut(dt,T){let et=dt.length;for(;--et>=0;){const Q=et;let K=et-1;K<0&&(K=dt.length-1);for(let ct=0,gt=d+m*2;ct<gt;ct++){const bt=k*ct,O=k*(ct+1),A=T+Q+bt,G=T+K+bt,ut=T+K+O,yt=T+Q+O;Qt(A,G,ut,yt)}}}function Ft(dt,T,et){c.push(dt),c.push(T),c.push(et)}function te(dt,T,et){Pt(dt),Pt(T),Pt(et);const Q=s.length/3,K=M.generateTopUV(n,s,Q-3,Q-2,Q-1);Nt(K[0]),Nt(K[1]),Nt(K[2])}function Qt(dt,T,et,Q){Pt(dt),Pt(T),Pt(Q),Pt(T),Pt(et),Pt(Q);const K=s.length/3,ct=M.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);Nt(ct[0]),Nt(ct[1]),Nt(ct[3]),Nt(ct[1]),Nt(ct[2]),Nt(ct[3])}function Pt(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function Nt(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gS(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wh[s.type]().fromJSON(s)),new Dl(n,t.options)}}const mS={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new Ot(o,r),new Ot(a,c),new Ot(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[o*3],m=t[o*3+1],_=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new Ot(r,1-c),new Ot(l,1-h),new Ot(u,1-x),new Ot(y,1-_)]:[new Ot(a,1-c),new Ot(d,1-h),new Ot(f,1-x),new Ot(m,1-_)]}};function gS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wl extends Wh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wl(t.radius,t.detail)}}class Li extends Vn{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new W,x=new Ot;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){const _=o+m/n*r;f.x=h*Math.cos(_),f.y=h*Math.sin(_),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let y=0;y<s;y++){const m=y*(n+1);for(let _=0;_<n;_++){const M=_+m,v=M,b=M+n+1,F=M+n+2,R=M+1;a.push(v,b,R),a.push(b,F,R)}}this.setIndex(a),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ht extends Vn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new W,u=new W,f=[],x=[],y=[],m=[];for(let _=0;_<=n;_++){const M=[],v=_/n;let b=0;_===0&&r===0?b=.5/e:_===n&&c===Math.PI&&(b=-.5/e);for(let F=0;F<=e;F++){const R=F/e;h.x=-t*Math.cos(s+R*o)*Math.sin(r+v*a),h.y=t*Math.cos(r+v*a),h.z=t*Math.sin(s+R*o)*Math.sin(r+v*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),m.push(R+b,1-v),M.push(l++)}d.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){const v=d[_][M+1],b=d[_][M],F=d[_+1][M],R=d[_+1][M+1];(_!==0||r>0)&&f.push(v,b,R),(_!==n-1||c<Math.PI)&&f.push(b,F,R)}this.setIndex(f),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class On extends Vn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new W,h=new W,u=new W;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const y=x/s*o,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const y=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,_=(s+1)*(f-1)+x,M=(s+1)*f+x;r.push(y,m,M),r.push(m,_,M)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yt extends ua{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=c2,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function rl(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _S(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xS(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function x1(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function O2(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Xl{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wS extends Xl{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yr,endingEnd:Yr}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case $r:o=t,a=2*e-n;break;case Al:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $r:r=t,c=2*n-e;break;case Al:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,_=-u*m+2*u*y-u*x,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*x+1,v=(-1-f)*m+(1.5+f)*y+.5*x,b=f*m-f*y;for(let F=0;F!==a;++F)o[F]=_*r[d+F]+M*r[l+F]+v*r[c+F]+b*r[h+F];return o}}class B2 extends Xl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class vS extends Xl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class zs{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rl(e,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rl(t.times,Array),values:rl(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new B2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wS(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tl:e=this.InterpolantFactoryMethodDiscrete;break;case mh:e=this.InterpolantFactoryMethodLinear;break;case Hd:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tl;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return Hd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&_S(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hd,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const y=e[h+x];if(y!==e[u+x]||y!==e[f+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}zs.prototype.TimeBufferType=Float32Array;zs.prototype.ValueBufferType=Float32Array;zs.prototype.DefaultInterpolation=mh;class pa extends zs{constructor(t,e,n){super(t,e,n)}}pa.prototype.ValueTypeName="bool";pa.prototype.ValueBufferType=Array;pa.prototype.DefaultInterpolation=Tl;pa.prototype.InterpolantFactoryMethodLinear=void 0;pa.prototype.InterpolantFactoryMethodSmooth=void 0;class z2 extends zs{}z2.prototype.ValueTypeName="color";class fc extends zs{}fc.prototype.ValueTypeName="number";class yS extends Xl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)io.slerpFlat(o,0,r,l-a,r,l,c);return o}}class ql extends zs{InterpolantFactoryMethodLinear(t){return new yS(this.times,this.values,this.getValueSize(),t)}}ql.prototype.ValueTypeName="quaternion";ql.prototype.InterpolantFactoryMethodSmooth=void 0;class ma extends zs{constructor(t,e,n){super(t,e,n)}}ma.prototype.ValueTypeName="string";ma.prototype.ValueBufferType=Array;ma.prototype.DefaultInterpolation=Tl;ma.prototype.InterpolantFactoryMethodLinear=void 0;ma.prototype.InterpolantFactoryMethodSmooth=void 0;class Ul extends zs{}Ul.prototype.ValueTypeName="vector";class oc{constructor(t="",e=-1,n=[],s=Fh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ms(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(SS(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(zs.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=xS(c);c=x1(c,1,d),l=x1(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new fc(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,y){if(f.length!==0){const m=[],_=[];O2(f,m,_,x),m.length!==0&&y.push(new h(u,m,_))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let y=0;y<u[x].morphTargets.length;y++)f[u[x].morphTargets[y]]=-1;for(const y in f){const m=[],_=[];for(let M=0;M!==u[x].morphTargets.length;++M){const v=u[x];m.push(v.time),_.push(v.morphTarget===y?1:0)}s.push(new fc(".morphTargetInfluence["+y+"]",m,_))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(Ul,f+".position",u,"pos",s),n(ql,f+".quaternion",u,"rot",s),n(Ul,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function MS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fc;case"vector":case"vector2":case"vector3":case"vector4":return Ul;case"color":return z2;case"quaternion":return ql;case"bool":case"boolean":return pa;case"string":return ma}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function SS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=MS(i.type);if(i.times===void 0){const e=[],n=[];O2(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const w1={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class bS{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null}}}const ES=new bS;class Xh{constructor(t){this.manager=t!==void 0?t:ES,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Xh.DEFAULT_MATERIAL_NAME="__DEFAULT";class TS extends Xh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=w1.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=lc("img");function c(){d(),w1.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class pc extends Xh{constructor(t){super(t)}load(t,e,n,s){const o=new ri,r=new TS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class wc extends Bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vi extends wc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const y0=new Fe,v1=new W,y1=new W;class qh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zh,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;v1.setFromMatrixPosition(t.matrixWorld),e.position.copy(v1),y1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(y1),e.updateMatrixWorld(),y0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(y0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(y0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class AS extends qh{constructor(){super(new Ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ca*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class bh extends wc{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new AS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const M1=new Fe,$a=new W,M0=new W;class RS extends qh{constructor(){super(new Ci(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),$a.setFromMatrixPosition(t.matrixWorld),n.position.copy($a),M0.copy(n.position),M0.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(M0),n.updateMatrixWorld(),s.makeTranslation(-$a.x,-$a.y,-$a.z),M1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(M1)}}class ge extends wc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new RS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class CS extends qh{constructor(){super(new M2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rs extends wc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new CS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ji extends wc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class PS{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=S1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=S1();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function S1(){return performance.now()}class IS{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){io.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;io.multiplyQuaternionsFlat(t,r,t,e,t,n),io.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const Yh="\\[\\]\\.:\\/",LS=new RegExp("["+Yh+"]","g"),$h="[^"+Yh+"]",DS="[^"+Yh.replace("\\.","")+"]",US=/((?:WC+[\/:])*)/.source.replace("WC",$h),NS=/(WCOD+)?/.source.replace("WCOD",DS),FS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),OS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),BS=new RegExp("^"+US+NS+FS+OS+"$"),zS=["material","materials","bones","map"];class kS{constructor(t,e,n){const s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class tn{constructor(t,e,n){this.path=e,this.parsedPath=n||tn.parseTrackName(e),this.node=tn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new tn.Composite(t,e,n):new tn(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(LS,"")}static parseTrackName(t){const e=BS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);zS.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=tn.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}tn.Composite=kS;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class HS{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:Yr,endingEnd:Yr};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=$g,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Kg:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case Fh:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Zg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===Yg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=$r,s.endingEnd=$r):(t?s.endingStart=this.zeroSlopeAtStart?$r:Yr:s.endingStart=Al,e?s.endingEnd=this.zeroSlopeAtEnd?$r:Yr:s.endingEnd=Al)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const VS=new Float32Array(1);class GS extends pr{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let x=d[f];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const y=e&&e._propertyBindings[h].binding.parsedPath;x=new IS(tn.create(n,f,y),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new B2(new Float32Array(2),new Float32Array(2),1,VS),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?oc.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Fh),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new HS(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?oc.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rh);const Fo=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],WS=Fo.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Zh=i=>Fo.find(t=>t.id===i),Ds={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Nl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Vn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=b1(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let y=0;y<r[d].length;++y)f.push(r[d][y][u]);const x=b1(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function b1(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new Zi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){const y=d.getComponent(u,x);a.setComponent(u+h,x,y)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const er=14995624,S0=12757118,XS=12428156,qS=2832194,b0=7030054,al=3813414,E1=[4156248,3104122,7162671,9062970,4873579];let Za=null;function YS(){if(Za)return Za;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Za=new an(i),Za.colorSpace=ye,Za}function $S(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function ZS(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=$S(r),d=new Map,h=(w,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(w)},u=(w,U,L,N,z,k,J)=>{const X=new B(w,U,L);X.translate(z,k,J),h(X,N)},f=E1[Math.floor(l()*E1.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),y=n>=10;u(e+.24,1,s+.24,XS,0,.5,0);const m=Math.min(2.2,Math.max(1.5,e*.15)),_=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(m,_,.16,4862756,M,_/2+.12,c-.12),u(m*.46,_-.12,.09,b0,M-m*.24,_/2+.12,c-.05),u(m*.46,_-.12,.09,b0,M+m*.24,_/2+.12,c-.05),u(.22,_+.32,.36,er,M-m/2-.11,(_+.32)/2+.1,c-.06),u(.22,_+.32,.36,er,M+m/2+.11,(_+.32)/2+.1,c-.06),u(m+.7,.36,.4,er,M,_+.3,c-.04),u(m+.9,.16,.55,S0,M,.25,c+.2),u(m+1.3,.15,.95,er,M,.13,c+.5);function v(w,U,L,N,z){u(L,N,.14,qS,w,U,c-.11),u(L+.34,.15,.34,er,w,U-N/2-.075,c-.02),u(L+.26,.18,.28,er,w,U+N/2+.09,c-.02),z&&(u(L*.48,N*.98,.07,f,w-L*.73,U,c+.07),u(L*.48,N*.98,.07,f,w+L*.73,U,c+.07))}const b=Math.max(1,Math.floor((n-3.6)/3)),F=1,R=1.45;for(let w=0;w<b;w++){const U=1.75+w*3;if(U+R/2>n-1)break;const L=e-1.4,N=Math.max(2,Math.round(L/2.9));for(let z=0;z<N;z++){const k=-L/2+L/(N-1||1)*z;w===0&&Math.abs(k-M)<m*.5+F*.9||x&&w===0||v(k,U,F,R,l()>.35)}}if(x){const w=Math.min(e*.72,9);u(w,2,.12,2042419,0,1.35,c-.08),u(w+.4,.24,.34,b0,0,2.5,c+.04);const U=Math.min(e*.84,11);u(U,.12,1.7,10115658,0,2.95,c+.85);for(let L=0;L<5;L++){const N=U/5;u(N*.5,.13,1.72,15260092,-U/2+N*(L+.5),2.95,c+.85)}}if(y){const U=Math.min(e*.52,5.2);u(U,.18,1.25,er,0,4.6,c+.62),u(U,.1,.12,al,0,4.6+1.02,c+1.2);for(let L=-2;L<=2;L++)u(.07,.9,.07,al,L*U/5,4.6+.56,c+1.2);u(.2,.5,1.2,S0,-U/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,S0,U/2-.3,4.6-.3,c+.5)}const I=M+(M>0?-1:1)*(m/2+.95);u(.1,.1,.34,al,I,3.02,c+.16),u(.26,.06,.26,al,I,3.24,c+.34);const P=new p(new B(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));P.position.set(I,3.08,c+.34),i.add(P);const S=YS(),g=new p(new Ee(2.9,3.4),new Rt({map:S,color:16758903,transparent:!0,opacity:.55,blending:na,depthWrite:!1,toneMapped:!1}));g.position.set(I-.35,2.3,c+.05),i.add(g);for(const[w,U]of d){const L=Nl(U,!1);if(!L)continue;const N=new p(L,a(w));N.castShadow=!0,N.receiveShadow=!0,i.add(N)}}class Yl extends p{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ci;const n=this,s=e.color!==void 0?new ne(e.color):new ne(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Yl.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new Io,h=new W,u=new W,f=new W,x=new Fe,y=new W(0,0,-1),m=new je,_=new W,M=new W,v=new je,b=new Fe,F=this.camera,R=new zo(o,r,{samples:l,type:ha}),I=new Os({name:c.name!==void 0?c.name:"unspecified",uniforms:x2.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=R.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=b,this.material=I,this.onBeforeRender=function(P,S,g){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(g.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),_.subVectors(u,f),_.dot(h)>0)return;_.reflect(h).negate(),_.add(u),x.extractRotation(g.matrixWorld),y.set(0,0,-1),y.applyMatrix4(x),y.add(f),M.subVectors(u,y),M.reflect(h).negate(),M.add(u),F.position.copy(_),F.up.set(0,1,0),F.up.applyMatrix4(x),F.up.reflect(h),F.lookAt(M),F.far=g.far,F.updateMatrixWorld(),F.projectionMatrix.copy(g.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(F.projectionMatrix),b.multiply(F.matrixWorldInverse),b.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(F.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const w=F.projectionMatrix;v.x=(Math.sign(m.x)+w.elements[8])/w.elements[0],v.y=(Math.sign(m.y)+w.elements[9])/w.elements[5],v.z=-1,v.w=(1+w.elements[10])/w.elements[14],m.multiplyScalar(2/m.dot(v)),w.elements[2]=m.x,w.elements[6]=m.y,w.elements[10]=m.z+1-a,w.elements[14]=m.w,n.visible=!1;const U=P.getRenderTarget(),L=P.xr.enabled,N=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(R),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(S,F),P.xr.enabled=L,P.shadowMap.autoUpdate=N,P.setRenderTarget(U);const z=g.viewport;z!==void 0&&P.state.viewport(z),n.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),n.material.dispose()}}}Yl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const E0={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function vt(i,t={}){return new Yt({color:i,roughness:.9,metalness:.02,...t})}function st(i,t,e,n,s){const o=new p(new B(i,t,e),vt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function T1(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new an(o);return l.colorSpace=ye,l.wrapS=l.wrapT=Je,l}let nr=null;function A1(){if(nr)return nr;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return nr=new an(t),nr.colorSpace=ye,nr.wrapS=nr.wrapT=Je,nr}let wo=null;function KS(){if(wo)return wo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return wo=new an(i),wo.colorSpace=ye,wo.wrapS=wo.wrapT=Je,wo.repeat.set(9,7),wo}let vo=null;function JS(){if(vo)return vo;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return vo=new an(i),vo.colorSpace=ye,vo.wrapS=vo.wrapT=Je,vo.repeat.set(16,3),vo}function jS(i=2.5,t=.62){const n=new Ee(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function R1(i,t,e=6){const n=new Vt;n.position.set(i,0,t);const s=new p(new Z(.17,.3,e,8),vt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=vt(4156218,{side:xe}),r=new p(new Ht(.34,8,6),vt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Vt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new p(jS(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let yo=null;function QS(){if(yo)return yo;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return yo=new an(i),yo.colorSpace=ye,yo.wrapS=yo.wrapT=Je,yo.repeat.set(2.5,3.5),yo}function tb({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=E0,a=s/2,c=s/1.5,l=E0.plateCropBottom,d=c*(1-l),h=E0.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,y=(h.vTop-l)*c,m=-a+u,_=a+u,M=.6,v=new pc().load("/emy-world-3d/art/villa_front_wide.webp");v.colorSpace=ye,v.wrapS=v.wrapT=gi;const b=vt(10980454),F=(C,E,H,q,nt,Tt,se,ie,kt,he)=>{const ln=new Ee(E-C,q-H);let sn;if(he)sn=new p(ln,b),sn.rotation.y=Math.PI;else{const Rn=v.clone();Rn.needsUpdate=!0,Rn.wrapS=Rn.wrapT=gi,Rn.repeat.set(Tt-nt,ie-se),Rn.offset.set(nt,se),sn=new p(ln,new Rt({map:Rn,toneMapped:!1}))}sn.position.set((C+E)/2,(H+q)/2,kt),sn.receiveShadow=!he,i.add(sn)};F(m,f,0,d,0,h.u0,l,1,o),F(x,_,0,d,h.u1,1,l,1,o),F(f,x,y,d,h.u0,h.u1,h.vTop,1,o),F(m,f,0,d,0,1,0,1,o-M,!0),F(x,_,0,d,0,1,0,1,o-M,!0),F(f,x,y,d,0,1,0,1,o-M,!0);const R=(C,E,H,q,nt)=>{const Tt=new p(new Ee(C,E),b);Tt.rotation.y=nt,Tt.position.set(H,q,o-M/2),i.add(Tt)};R(M,y,f,y/2,Math.PI/2),R(M,y,x,y/2,-Math.PI/2);const I=new p(new Ee(x-f,M),b);I.rotation.x=Math.PI/2,I.position.set((f+x)/2,y,o-M/2),i.add(I),[[m,f],[x,_]].forEach(([C,E])=>{const H=e((C+E)/2,o-M/2);t(H.x,H.z,E-C,M+.2)});const P=vt(2369068,{metalness:.5,roughness:.5}),S=y-.1,g=(x-f)/2;[-1,1].forEach(C=>{const E=new Vt;E.position.set(C<0?f+.05:x-.05,0,o-.16),E.rotation.y=-C*1.18;for(let H=0;H<7;H++){const q=new p(new B(.05,S,.05),P);q.position.set(-C*(.14+H*(g-.28)/6),S/2+.04,0),q.castShadow=!0,E.add(q)}[.3,S*.55,S-.16].forEach(H=>{const q=new p(new B(g-.14,.06,.05),P);q.position.set(-C*g/2,H,0),E.add(q)}),i.add(E)});const w=o-r,U=new p(new B(s-1.2,.16,w),new Yt({map:KS(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const L=-4.35,N=vt(14074266,{roughness:.9}),z=vt(5128233,{roughness:.97}),k=o-M,J=new p(new Ee(1.7,2),z);J.position.set(L,1.05,k+.02),i.add(J),[-1,1].forEach(C=>{const E=st(.22,2.15,.14,12560256);E.position.set(L+C*.96,1.075,k-.05),i.add(E);const H=st(.3,.22,.2,11573874);H.position.set(L+C*.96,.11,k-.08),i.add(H)});const X=new p(new Z(1.07,1.07,.14,22,1,!1,0,Math.PI),N);X.rotation.x=Math.PI/2,X.position.set(L,2.15,k-.05),i.add(X);const at=new p(new Z(.86,.86,.1,20,1,!1,0,Math.PI),z);at.rotation.x=Math.PI/2,at.position.set(L,2.15,k+.02),i.add(at);const pt=vt(3498031,{roughness:.9}),rt=vt(4485178,{roughness:.9}),St=vt(5340485,{roughness:.9});for(let C=0;C<76;C++){const E=C/75,H=.4+E*2.7,q=1.25*(1-E*.72),nt=Math.sin(C*2.3)*q+Math.sin(C*.7)*.25,Tt=.062+C*7%6*.015,se=new p(new Ht(Tt,6,4),[pt,rt,St][C%3]);se.position.set(-5.9+nt,H,k-.14-C*3%5*.055),se.scale.set(1,.72,.5),se.rotation.set(.3*Math.sin(C),C*.7,.4*Math.cos(C*1.3)),i.add(se)}const zt=st(1.7,.09,.46,13087114);zt.position.set(L,.45,k-.62),i.add(zt),[-.62,.62].forEach(C=>{const E=st(.16,.42,.4,11771256);E.position.set(L+C,.21,k-.62),i.add(E)});const lt=L+1.12,xt=k-.34,Ut=3092276,Ft=st(.05,.44,.3,Ut);Ft.position.set(lt,2.36,k-.14),i.add(Ft);const te=st(.05,.05,.32,Ut);te.position.set(lt,2.6,k-.26),i.add(te);const Qt=new p(new hn(.2,.14,4),vt(Ut,{metalness:.5,roughness:.6}));Qt.rotation.y=Math.PI/4,Qt.position.set(lt,2.53,xt),i.add(Qt);const Pt=st(.26,.04,.26,Ut);Pt.position.set(lt,2.17,xt),i.add(Pt),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([C,E])=>{const H=st(.024,.34,.024,Ut);H.position.set(lt+C*.1,2.35,xt+E*.1),i.add(H)});const Nt=new p(new B(.16,.3,.16),new Yt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Nt.position.set(lt,2.35,xt),i.add(Nt);const dt=new p(new Ht(.028,8,6),vt(Ut));dt.position.set(lt,2.62,xt),i.add(dt);const T=new ge(16761478,2.6,6,2);T.position.set(lt,2.3,xt-.18),i.add(T);const et=A1();et.repeat.set(1.35,.62);const Q=new Yt({map:et,roughness:.95}),K={"-1":3.5,1:1.45};[-1,1].forEach(C=>{const E=K[String(C)],H=new p(new B(.5,E,w),Q);H.position.set(C*(a-.9),E/2,(o+r)/2),H.castShadow=!0,H.receiveShadow=!0,i.add(H);const q=st(.6,.26,w,10125401);q.position.set(C*(a-.9),.13,(o+r)/2),i.add(q);const nt=st(.66,.12,w,12757892);nt.position.set(C*(a-.9),E+.06,(o+r)/2),i.add(nt);const Tt=e(C*(a-.9),(o+r)/2);t(Tt.x,Tt.z,.6,w)});const ct=new Vt;ct.position.set(0,0,14.4);const gt=3.6,bt=5,O=.45,A=new Yl(new Ee(gt,bt),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});A.rotation.x=-Math.PI/2,A.position.y=.26,ct.add(A);const G=new p(new Ee(gt,bt),new Rt({map:QS(),transparent:!0,opacity:.34,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=.272,ct.add(G);const ut=G.material.map,yt=()=>{const C=performance.now();ut.offset.x=C*45e-6%1,ut.offset.y=C*28e-6%1,G.material.opacity=.3+Math.sin(C*7e-4)*.08,requestAnimationFrame(yt)};requestAnimationFrame(yt);const _t=new Yt({map:JS(),roughness:.85}),Gt=.34;[[O,Gt,bt+O*2,-2.025,0],[O,Gt,bt+O*2,gt/2+O/2,0],[gt,Gt,O,0,bt/2+O/2],[gt,Gt,O,0,-2.725]].forEach(([C,E,H,q,nt])=>{const Tt=new p(new B(C,E,H),_t);Tt.position.set(q,E/2,nt),Tt.castShadow=!0,Tt.receiveShadow=!0,ct.add(Tt)});const mt=new Rt({color:3099216});[[gt+.1,.06,0,-2.53],[gt+.1,.06,0,bt/2+.03],[.06,bt,-1.83,0],[.06,bt,gt/2+.03,0]].forEach(([C,E,H,q])=>{const nt=new p(new B(C,.04,E),mt);nt.position.set(H,Gt-.01,q),ct.add(nt)}),i.add(ct);const fe=e(0,14.4);t(fe.x,fe.z,gt+O*2,bt+O*2),[-1,1].forEach(C=>{const E=st(1.9,.06,w-.6,13218959);E.position.set(C*3.35,.19,(o+r)/2),i.add(E)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([C,E])=>{const H=R1(C,E,6.5);i.add(H);const q=e(C,E);t(q.x,q.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([C,E])=>{const H=new p(new Z(.5,.36,.8,10),vt(11036490));H.position.set(C,.4,E),H.castShadow=!0,i.add(H);const q=[4156216,4880962,3498031,5340485];for(let nt=0;nt<9;nt++){const Tt=nt/9*Math.PI*2+nt%3*.3,se=.28+nt*5%4*.045,ie=new p(new Ht(se,8,6),vt(q[nt%4]));ie.position.set(C+Math.cos(Tt)*.22,1.05+nt*3%5*.055,E+Math.sin(Tt)*.22),ie.scale.set(1,.72,1),ie.rotation.set(.4*Math.sin(Tt),Tt,.3*Math.cos(Tt)),ie.castShadow=!0,i.add(ie)}});const Lt=vt(11036490),wt=vt(5208644);vt(11023710);const ft=(C,E,H=1)=>{const q=new Vt;q.position.set(C,0,E);const nt=new p(new Z(.42*H,.3*H,.72*H,12),Lt);nt.position.y=.36*H,nt.castShadow=!0,q.add(nt);const Tt=[4156216,4880962,3498031];for(let ie=0;ie<11;ie++){const kt=new p(new Ht(.22*H,8,6),vt(Tt[ie%3])),he=ie/11*Math.PI*2+ie%4*.2,ln=(.78+ie*7%6/10*.5)*H;kt.position.set(Math.cos(he)*(.16+ie*3%5/40)*H,ln,Math.sin(he)*(.16+ie*5%5/40)*H),kt.scale.set(1,.55,.8),kt.rotation.set(.5*Math.sin(he),-he,.4*Math.cos(he)),kt.castShadow=!0,q.add(kt)}for(let ie=0;ie<3;ie++){const kt=new p(new Ht(.2*H,8,6),wt),he=ie/3*Math.PI*2+.6;kt.position.set(Math.cos(he)*.13*H,(1.05+ie%2*.14)*H,Math.sin(he)*.13*H),kt.scale.set(1,.75,1),q.add(kt)}i.add(q);const se=e(C,E);t(se.x,se.z,.9*H,.9*H)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([C,E,H])=>ft(C,E,H));const It=13877408,At=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([C,E])=>{const H=new Vt;H.position.set(C,0,E),H.rotation.y=-.06;const q=st(.76,.09,2,At);q.position.y=.34,H.add(q);const nt=st(.66,.1,1.3,It,{roughness:.95});nt.position.set(0,.44,.32),H.add(nt);const Tt=st(.66,.1,.82,It,{roughness:.95});Tt.position.set(0,.66,-.66),Tt.rotation.x=.62,H.add(Tt),[-1,1].forEach(se=>{const ie=st(.06,.06,2,At);ie.position.set(se*.36,.44,0),H.add(ie)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([se,ie])=>{const kt=st(.07,.34,.07,At);kt.position.set(se,.17,ie),H.add(kt)}),i.add(H)});const Jt=8,pe=r-15,$={uA:.4362,uB:1,vA:.5166,vB:1},ht=Jt*2*($.vB-$.vA)*1024/(($.uB-$.uA)*1536),Et={x0:-5.23,x1:-3.47,top:2.9},ot=new pc().load("/emy-world-3d/art/villa_courtyard.webp");ot.colorSpace=ye,ot.wrapS=ot.wrapT=gi,((C,E,H,q,nt,Tt,se,ie,kt,he,ln,sn,Rn)=>{const as=ci=>se+(ci-E)/(H-E)*(ie-se),Bd=ci=>kt+ci/q*(he-kt),Na=(ci,cs,$o,Pc,Ic,Fa,fm,mg,gg,_g)=>{const pm=new Ee(cs-ci,Pc-$o);let Oa;if(_g)Oa=new p(pm,b),Oa.rotation.y=Math.PI;else{const Tr=C.clone();Tr.needsUpdate=!0,Tr.wrapS=Tr.wrapT=gi,Tr.repeat.set(Fa-Ic,mg-fm),Tr.offset.set(Ic,fm),Oa=new p(pm,new Rt({map:Tr,toneMapped:!1}))}Oa.position.set((ci+cs)/2,($o+Pc)/2,gg),i.add(Oa)};[!1,!0].forEach(ci=>{const cs=ci?nt-Tt:nt;Na(E,ln,0,q,se,as(ln),kt,he,cs,ci),Na(sn,H,0,q,as(sn),ie,kt,he,cs,ci),Na(ln,sn,Rn,q,as(ln),as(sn),Bd(Rn),he,cs,ci)});const um=(ci,cs,$o,Pc,Ic)=>{const Fa=new p(new Ee(ci,cs),b);Fa.rotation.y=Ic,Fa.position.set($o,Pc,nt-Tt/2),i.add(Fa)};um(Tt,Rn,ln,Rn/2,Math.PI/2),um(Tt,Rn,sn,Rn/2,-Math.PI/2);const zd=new p(new Ee(sn-ln,Tt),b);zd.rotation.x=Math.PI/2,zd.position.set((ln+sn)/2,Rn,nt-Tt/2),i.add(zd),[[E,ln],[sn,H]].forEach(([ci,cs])=>{const $o=e((ci+cs)/2,nt-Tt/2);t($o.x,$o.z,cs-ci,Tt+.2)})})(ot,-Jt,Jt,ht,r,.4,$.uA,$.uB,$.vA,$.vB,Et.x0,Et.x1,Et.top);const Zt=-Jt,le=.6,ee=-14,de=-7,fn=(C,E,H,q)=>{const nt=st(Jt*2+H,E,r+.35-de+H/2,q);nt.position.set(0,C,(r+.35+de)/2+H/4),i.add(nt);const Tt=st(Jt-le+H/2,E,de-ee+.35+H/2,q);Tt.position.set((le+Jt)/2+H/4,C,(de+ee-.35)/2),i.add(Tt)};fn(ht+.15,.35,0,10125148),fn(ht-.25,.4,.1,15259828);const nn=st(Jt*2-.4,.2,1.8,14205856);nn.position.set(0,.1,r+.9),nn.receiveShadow=!0,i.add(nn),[-1,1].forEach(C=>{const E=st(.14,Et.top,.56,12559484);E.position.set(C<0?Et.x0+.07:Et.x1-.07,Et.top/2,r-.2),i.add(E)});const ti=st(Et.x1-Et.x0,.16,.56,12559484);ti.position.set((Et.x0+Et.x1)/2,Et.top-.08,r-.2),i.add(ti);const Ye=Et.x1-Et.x0-.14,pn=Et.top-.26,qn=.07,ji=6965803,Ve=9069112,zn={roughness:.32,metalness:.72},Oe=new Vt;Oe.position.set(Et.x0+.07,.02,r-.12),Oe.rotation.y=-1.02;const ai=st(Ye,pn,qn,ji,{roughness:.74});ai.position.set(-Ye/2,pn/2,0),Oe.add(ai),[[Ye*.6,pn*.3,-Ye/2,pn*.3],[Ye*.6,pn*.4,-Ye/2,pn*.72]].forEach(([C,E,H,q])=>{[-1,1].forEach(nt=>{const Tt=st(C,E,.022,Ve,{roughness:.8});Tt.position.set(H,q,nt*(qn/2+.004)),Oe.add(Tt)})}),[-1,1].forEach(C=>{const E=C*(qn/2+.008),H=10516549;[-1,1].forEach(q=>{const nt=st(.075,pn,.016,H);nt.position.set(q<0?-.037:-1.5830000000000002,pn/2,E),Oe.add(nt)}),[.06,pn*.52,pn-.05].forEach(q=>{const nt=st(Ye,.07,.016,H);nt.position.set(-Ye/2,q,E),Oe.add(nt)})});const Pe=st(.014,pn-.06,qn+.02,11569746);Pe.position.set(-Ye,pn/2,0),Oe.add(Pe),[-1,1].forEach(C=>{const E=st(.1,.24,.014,11569982,zn);E.position.set(-1.4700000000000002,1.04,C*(qn/2+.018)),Oe.add(E);const H=st(.13,.032,.032,11569982,zn);H.position.set(-1.4100000000000001,1.04,C*(qn/2+.048)),Oe.add(H)}),i.add(Oe);const Ie=(Et.x0+Et.x1)/2,Be=new ge(16770236,42,24,2);Be.position.set(Ie,4.2,r+6),i.add(Be);const Le=new ge(16767398,12,18,2);Le.position.set(Ie,1.9,r+3.2),i.add(Le);const D=new ge(16765602,3,9,2);D.position.set(Ie,2.6,r-2.2),i.add(D);const V=Jt,j=pe,it=r,Y=3.9,Mt=.35;if(n){const C=e(-V,j),E=e(V,it);n(Math.min(C.x,E.x),Math.max(C.x,E.x),Math.min(C.z,E.z),Math.max(C.z,E.z),3.9)}const Wt=(()=>{const C=document.createElement("canvas");C.width=C.height=512;const E=C.getContext("2d"),H=7,q=512/H;for(let Tt=0;Tt<H;Tt++){const se=.88+Math.random()*.24;E.fillStyle=`rgb(${Math.round(150*se)},${Math.round(104*se)},${Math.round(66*se)})`,E.fillRect(0,Tt*q,512,q);for(let ie=0;ie<26;ie++){E.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,E.lineWidth=1;const kt=Tt*q+Math.random()*q;E.beginPath(),E.moveTo(0,kt);for(let he=0;he<=512;he+=32)E.lineTo(he,kt+Math.sin(he*.014+Tt*2)*1.6);E.stroke()}E.fillStyle="rgba(58,36,20,0.5)",E.fillRect(Tt*.29%1*512,Tt*q,2,q),E.fillStyle="rgba(52,32,18,0.45)",E.fillRect(0,Tt*q,512,2)}const nt=new an(C);return nt.colorSpace=ye,nt.wrapS=nt.wrapT=Je,nt.repeat.set(V*2/1.4,(it-j)/3),nt})(),Kt=new p(new B(V*2,.2,it-j),new Yt({map:Wt,roughness:.72}));Kt.position.set(0,.1,(it+j)/2-.3),Kt.receiveShadow=!0,i.add(Kt);const jt=(()=>{const C=document.createElement("canvas");C.width=C.height=256;const E=C.getContext("2d"),H=E.createRadialGradient(128,128,10,128,128,176);H.addColorStop(0,"#efe0c2"),H.addColorStop(.55,"#d9c6a4"),H.addColorStop(1,"#b39a78"),E.fillStyle=H,E.fillRect(0,0,256,256);const q=new an(C);return q.colorSpace=ye,q})(),ae=new Yt({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),ue=(it+j)/2-.45+(it-j-.9)/2,re=(it+j)/2-.45-(it-j-.9)/2,Te=6.5,Ce=-1.9,Ge=-6.6,ei=(C,E,H,q)=>{const nt=new p(new B(E-C,.24,H-q),ae);nt.position.set((C+E)/2,Y,(H+q)/2),i.add(nt)};ei(-V-.2,Te,ue,re),ei(Te,V+.2,ue,Ce),ei(Te,V+.2,Ge,re);const De=it-j,oe=(it+j)/2,_n=A1().clone();_n.needsUpdate=!0,_n.wrapS=_n.wrapT=Je,_n.repeat.set(1.1,.9);const ve=new Yt({map:_n,bumpMap:_n,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(C=>{const E=new p(new B(Mt,ht,De),ve);E.position.set(C*V,ht/2,oe),E.receiveShadow=!0,i.add(E);const H=e(C*V,oe);t(H.x,H.z,Mt+.1,De)});const An=5.7,yi=1.4,Sn=2.3,ga=An-yi/2,wn=An+yi/2;for(const[C,E]of[[-V,ga],[wn,V]]){const H=E-C,q=new p(new B(H,ht,Mt),ve);q.position.set((C+E)/2,ht/2,j),q.receiveShadow=!0,i.add(q);const nt=e((C+E)/2,j);t(nt.x,nt.z,H,Mt+.1)}const Qi=new p(new B(yi,ht-Sn,Mt),ve);Qi.position.set(An,(ht+Sn)/2,j),Qi.receiveShadow=!0,i.add(Qi);const _r=vt(13349261,{roughness:.95});[-1,1].forEach(C=>{const E=new p(new B(.05,Sn,Mt+.04),_r);E.position.set(An+C*(yi/2-.025),Sn/2,j),i.add(E)});const Mi=new p(new B(yi,.05,Mt+.04),_r);Mi.position.set(An,Sn-.025,j),i.add(Mi);const xr=vt(7031342,{roughness:.7});[-1,1].forEach(C=>{const E=new p(new B(.09,Sn+.09,.06),xr);E.position.set(An+C*(yi/2+.045),(Sn+.09)/2,j+Mt/2+.03),i.add(E)});const yc=new p(new B(yi+.18,.09,.06),xr);yc.position.set(An,Sn+.045,j+Mt/2+.03),i.add(yc);const _a=new p(new B(yi+.1,.03,Mt+.16),vt(9069112,{roughness:.6}));_a.position.set(An,.215,j),i.add(_a);const Ss=2.6,ao=1.7,co=1.9,xa=new Yt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),eu=new p(new B(.06,ao,Ss),xa);eu.position.set(-V+.235,co,1.2),i.add(eu),[-1,1].forEach(C=>{const E=st(.1,ao,.1,12559484);E.position.set(-V+.26,co,1.2+C*Ss/2),i.add(E)});const nu=st(.28,.09,Ss+.3,15919314);nu.position.set(-V+.16,co-ao/2-.05,1.2),i.add(nu);const Kl=(()=>{const C=document.createElement("canvas");C.width=512,C.height=336;const E=C.getContext("2d"),H=E.createLinearGradient(0,0,0,150);H.addColorStop(0,"#efb768"),H.addColorStop(.55,"#f6cf95"),H.addColorStop(1,"#f3d6a6"),E.fillStyle=H,E.fillRect(0,0,512,150),E.fillStyle="#c8a678",E.fillRect(0,132,512,34),E.fillStyle="#a98a60",E.fillRect(0,162,512,6);for(let kt=0;kt<30;kt++){const he=kt*43%540-14,ln=120+kt*31%18;E.fillStyle="rgba(112,142,92,0.75)",E.beginPath(),E.ellipse(he,ln,30+kt%3*10,14+kt%4*4,0,0,Math.PI*2),E.fill()}for(let kt=0;kt<22;kt++){const he=kt*61%560-24,ln=150+kt*47%22;E.fillStyle=kt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",E.beginPath(),E.ellipse(he,ln,34+kt%4*9,17+kt%3*5,0,0,Math.PI*2),E.fill()}E.strokeStyle="rgba(226,214,150,0.45)",E.lineWidth=3,E.beginPath(),E.moveTo(0,152);for(let kt=0;kt<=512;kt+=32)E.lineTo(kt,150+Math.sin(kt*.05)*5);E.stroke(),E.fillStyle="#d9c9a6",E.fillRect(0,176,512,10);const q=E.createLinearGradient(0,186,0,336);q.addColorStop(0,"#7fb0a8"),q.addColorStop(.5,"#5e9490"),q.addColorStop(1,"#3d6f74"),E.fillStyle=q,E.fillRect(0,186,512,150);const nt=E.createLinearGradient(0,186,0,280);nt.addColorStop(0,"rgba(247,214,164,0.45)"),nt.addColorStop(1,"rgba(247,214,164,0)"),E.fillStyle=nt,E.fillRect(0,186,512,94);for(let kt=0;kt<9;kt++){const he=196+kt*15,ln=.3-kt*.022;for(let sn=0;sn<7;sn++){const Rn=26+kt*6,as=(sn*79+kt*37)%512-20;E.fillStyle=`rgba(250,240,220,${ln})`,E.fillRect(as,he+sn*13%7,Rn,2+kt*.4)}}const Tt=E.createLinearGradient(0,0,512,0);Tt.addColorStop(0,"rgba(40,26,14,0.34)"),Tt.addColorStop(.14,"rgba(40,26,14,0)"),Tt.addColorStop(.86,"rgba(40,26,14,0)"),Tt.addColorStop(1,"rgba(40,26,14,0.34)"),E.fillStyle=Tt,E.fillRect(0,0,512,336);const se=E.createLinearGradient(0,0,0,336);se.addColorStop(0,"rgba(40,26,14,0.30)"),se.addColorStop(.18,"rgba(40,26,14,0)"),se.addColorStop(.84,"rgba(40,26,14,0)"),se.addColorStop(1,"rgba(40,26,14,0.28)"),E.fillStyle=se,E.fillRect(0,0,512,336);const ie=new an(C);return ie.colorSpace=ye,ie})(),Jl=new p(new Ee(Ss,ao),new Rt({map:Kl}));Jl.rotation.y=Math.PI/2,Jl.position.set(-V+.215,co,1.2),i.add(Jl),[[0,ao/2+.05,Ss+.3,.1],[0,-ao/2-.05,Ss+.3,.1]].forEach(([C,E,H,q])=>{const nt=st(.12,q,H,12559484);nt.position.set(-V+.25,co+C,1.2+E),i.add(nt)}),[-1,1].forEach(C=>{const E=st(.12,ao+.2,.1,12559484);E.position.set(-V+.25,co,1.2+C*(Ss/2+.05)),i.add(E)});const iu=st(.08,.07,Ss,12559484);iu.position.set(-V+.265,co+ao/2-.22,1.2),i.add(iu);const su=new p(new B(.05,.04,.12),vt(12163672,{metalness:.25,roughness:.55}));su.position.set(-V+.25,co-.1,1.2),i.add(su);const ou=(C,E,H,q,nt)=>{const Tt=new p(new Ee(H,q),new Rt({map:Kl}));Tt.rotation.y=C>0?Math.PI/2:-Math.PI/2,Tt.position.set(C*(-V+.215),nt,E),i.add(Tt);const se=new p(new B(.05,q,H),xa);se.position.set(C*(-V+.235),nt,E),i.add(se),[-1,1].forEach(kt=>{const he=st(.12,q+.2,.1,12559484);he.position.set(C*(-V+.25),nt,E+kt*(H/2+.05)),i.add(he)}),[-1,1].forEach(kt=>{const he=st(.12,.1,H+.3,12559484);he.position.set(C*(-V+.25),nt+kt*(q/2+.05),E),i.add(he)});const ie=st(.3,.09,H+.3,15919314);ie.position.set(C*(-V+.16),nt-q/2-.05,E),i.add(ie)},tg=(()=>{const H=document.createElement("canvas");H.width=768,H.height=512;const q=H.getContext("2d"),nt=q.createLinearGradient(0,0,0,512*.72);nt.addColorStop(0,"#8c5f74"),nt.addColorStop(.42,"#e08a4e"),nt.addColorStop(.72,"#f6c884"),nt.addColorStop(1,"#f3d9a8"),q.fillStyle=nt,q.fillRect(0,0,768,512*.72);const Tt=q.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Tt.addColorStop(0,"rgba(255,244,208,0.95)"),Tt.addColorStop(.25,"rgba(255,206,130,0.55)"),Tt.addColorStop(1,"rgba(255,190,120,0)"),q.fillStyle=Tt,q.fillRect(0,0,768,512),q.fillStyle="rgba(126,86,84,0.55)",q.beginPath(),q.moveTo(0,512*.7);for(let kt=0;kt<=768;kt+=24)q.lineTo(kt,512*.7-Math.sin(kt*.006)*26-Math.sin(kt*.017)*12);q.lineTo(768,512),q.lineTo(0,512),q.closePath(),q.fill(),q.fillStyle="#6f5a44",q.fillRect(0,512*.78,768,512*.22);const se=q.createLinearGradient(0,512*.78,0,512);se.addColorStop(0,"rgba(240,196,132,0.85)"),se.addColorStop(1,"rgba(150,120,96,0.6)"),q.fillStyle=se,q.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([kt,he])=>{const ln=768*kt,sn=512*.79;q.strokeStyle="#4a3524",q.lineWidth=5*he,q.beginPath(),q.moveTo(ln,sn),q.quadraticCurveTo(ln+8*he,sn-90*he,ln+2*he,sn-170*he),q.stroke();for(let Rn=0;Rn<7;Rn++){const as=-Math.PI*.9+Rn/6*Math.PI*1.8,Bd=ln+2*he+Math.cos(as)*70*he,Na=sn-170*he+Math.sin(as)*46*he+26*he;q.strokeStyle="#3f5b3a",q.lineWidth=3*he,q.beginPath(),q.moveTo(ln+2*he,sn-170*he),q.quadraticCurveTo(ln+Math.cos(as)*40*he,sn-180*he+Math.sin(as)*24*he,Bd,Na),q.stroke()}});const ie=new an(H);return ie.colorSpace=ye,ie})(),wr=2.9,wa=wr*512/768,ru=new p(new Ee(wr,wa),new Yt({map:tg,roughness:.9,metalness:0}));ru.position.set(0,2.15,j+.2),i.add(ru);const eg=vt(7031342);[[0,wa/2+.07,wr+.3,.14],[0,-wa/2-.07,wr+.3,.14],[wr/2+.07,0,.14,wa+.28],[-wr/2-.07,0,.14,wa+.28]].forEach(([C,E,H,q])=>{const nt=new p(new B(H,q,.1),eg);nt.position.set(C,2.15+E,j+.22),i.add(nt)});const Vo=new Vt;Vo.position.set(0,0,j+.55);const au=st(2.6,.82,.62,7031342);au.position.y=.55,Vo.add(au);const cu=st(2.72,.07,.68,8215096);cu.position.y=.99,Vo.add(cu),[-1,1].forEach(C=>{const E=new p(new Ht(.045,8,6),vt(12163672,{metalness:.25,roughness:.55}));E.position.set(C*.32,.6,.33),Vo.add(E)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([C,E,H])=>{const q=st(.1,H,.22,E);q.position.set(C,1.06+H/2,0),Vo.add(q)});const lu=new p(new Z(.13,.09,.34,10),vt(10465448,{roughness:.5}));lu.position.set(.25,1.2,0),Vo.add(lu),i.add(Vo);const du=e(0,j+.55);t(du.x,du.z,2.7,.7);const Hi=new Vt;Hi.position.set(.4,0,-4.6);const jl=13208212,hu=st(3.4,.5,1.1,jl);hu.position.y=.45,Hi.add(hu);const uu=st(3.4,1.05,.3,jl);uu.position.set(0,1.02,-.4),Hi.add(uu),[-.82,.82].forEach(C=>{const E=st(1.5,.72,.2,14262438);E.position.set(C,1.02,-.24),E.rotation.x=-.06,Hi.add(E)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([C,E])=>{const H=st(.44,.44,.16,E);H.position.set(C,.86,-.1),H.rotation.z=.12*Math.sign(C),Hi.add(H)}),vt(12090243),[-.82,.82].forEach(C=>{const E=st(1.52,.16,1,14262438);E.position.set(C,.76,.02),Hi.add(E),[[0,.505],[0,-.505]].forEach(([,H])=>{const q=st(1.52,.018,.018,12090243);q.position.set(C,.845,.02+H),Hi.add(q)}),[-.76,.76].forEach(H=>{const q=st(.018,.018,1,12090243);q.position.set(C+H,.845,.02),Hi.add(q)})}),[-1,1].forEach(C=>{const E=st(.32,.74,1.1,jl);E.position.set(C*1.65,.7,0);const H=st(.38,.1,1.16,14262438);H.position.set(C*1.65,1.06,0),Hi.add(H),Hi.add(E);const q=st(.7,.18,.8,15255236);q.position.set(C*.75,.78,.05),Hi.add(q)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([C,E])=>{const H=st(.12,.2,.12,5914406);H.position.set(C,.1,E),Hi.add(H)}),i.add(Hi);const ng=(()=>{const C=document.createElement("canvas");C.width=384,C.height=256;const E=C.getContext("2d");E.fillStyle="#8a3a3a",E.fillRect(0,0,384,256),E.fillStyle="#2f5a6a",E.fillRect(0,0,384,26),E.fillRect(0,230,384,26),E.fillStyle="#d8b878",E.fillRect(0,26,384,5),E.fillRect(0,225,384,5);for(let q=0;q<5;q++){const nt=44+q*74;E.beginPath(),E.moveTo(nt,128),E.lineTo(nt+26,92),E.lineTo(nt+52,128),E.lineTo(nt+26,164),E.closePath(),E.fill(),E.fillStyle="#8a3a3a",E.beginPath(),E.moveTo(nt+13,128),E.lineTo(nt+26,110),E.lineTo(nt+39,128),E.lineTo(nt+26,146),E.closePath(),E.fill(),E.fillStyle="#d8b878"}for(let q=0;q<2600;q++)E.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,E.fillRect(Math.random()*384,Math.random()*256,2,1);const H=new an(C);return H.colorSpace=ye,H})(),fu=new p(new B(5.4,.05,3.6),new Yt({map:ng,roughness:.95}));fu.position.set(0,.245,-2.4),i.add(fu);const pu=new p(new B(5.52,.03,3.72),vt(7286575));pu.position.set(0,.225,-2.4),i.add(pu);const Mc=vt(15524038);[[0,V-.19,V*2,.06],[0,-V+.19,V*2,.06]].forEach(([C,E,H,q])=>{const nt=new p(new B(H,.14,q),Mc);nt.position.set(C,.24,E),i.add(nt)}),[-1,1].forEach(C=>{const E=new p(new B(.06,.14,it-j-.4),Mc);E.position.set(C*(V-.19),.24,oe),i.add(E)});const ig=vt(14272932);[-1,1].forEach(C=>{const E=new p(new B(.14,2.5,.6),ig);E.position.set(-V+.32,1.55,1.2+C*(Ss/2+.28)),i.add(E)});const Ql=new p(new Z(.035,.035,Ss+1.5,8),vt(7031342));Ql.rotation.x=Math.PI/2,Ql.position.set(-V+.32,2.88,1.2),i.add(Ql);const vr=new Vt;vr.position.set(0,0,-2.2);const mu=st(1.8,.08,.95,8017462);mu.position.y=.44,vr.add(mu),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([C,E])=>{const H=st(.08,.42,.08,5914406);H.position.set(C,.21,E),vr.add(H)});const td=st(.42,.05,.3,3829642);td.position.set(-.35,.5,.05),td.rotation.y=.2,vr.add(td);const gu=new p(new Z(.17,.1,.09,12),vt(13214812,{metalness:.6,roughness:.4}));gu.position.set(.4,.51,-.05),vr.add(gu),i.add(vr);const ed=j+.9,_u=R1(-V+.9,ed,2.1);_u.position.set(-V+.95,.2,ed),i.add(_u);const xu=new p(new Z(.42,.32,.62,12),vt(11036490));xu.position.set(-V+.95,.51,ed),i.add(xu);const va=new Vt;va.position.set(V-.55,0,-3.2),[-1.4,0,1.4].forEach(C=>{const E=st(.35,2,.08,7031342);E.position.set(0,1,C),va.add(E)}),[.6,1.2,1.8].forEach(C=>{const E=st(.42,.07,3,8018488);E.position.set(0,C,0),va.add(E)}),[3829642,9058890,14203e3,4880962].forEach((C,E)=>{const H=st(.26,.3,.2,C);H.position.set(0,.78+E%2*.6,-1.2+E*.6),va.add(H)}),i.add(va);const wu=e(V-.55,-3.2);t(wu.x,wu.z,.5,3);const sg=8017203,ya=6045478,og=(()=>{const C=document.createElement("canvas");C.width=256,C.height=256;const E=C.getContext("2d");E.fillStyle="#8a6238",E.fillRect(0,0,256,256);for(let q=0;q<90;q++){const nt=Math.random()*256;E.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,E.lineWidth=.6+Math.random()*1.6,E.beginPath(),E.moveTo(0,nt);for(let Tt=0;Tt<=256;Tt+=24)E.lineTo(Tt,nt+Math.sin(Tt*.03+q)*2.4);E.stroke()}for(let q=0;q<5;q++){const nt=Math.random()*256;E.strokeStyle="rgba(60,36,18,0.18)",E.lineWidth=2,E.beginPath(),E.moveTo(nt,0);for(let Tt=0;Tt<=256;Tt+=24)E.lineTo(nt+Math.sin(Tt*.04+q)*3,Tt);E.stroke()}const H=new an(C);return H.colorSpace=ye,H.wrapS=H.wrapT=Je,H})(),rg=new Yt({color:16777215,map:og,roughness:.62}),Si=new Vt;Si.position.set(-V+1.1,0,1.2);const Sc=new p(new B(1.18,.055,1.9),rg);Sc.position.y=.76,Sc.castShadow=!0,Sc.receiveShadow=!0,Si.add(Sc);const vu=new p(new B(1.24,.03,1.96),vt(ya,{roughness:.7}));vu.position.y=.727,Si.add(vu);const yu=st(.05,.11,1.86,ya);yu.position.set(.575,.665,0),Si.add(yu),[-1,1].forEach(C=>{const E=st(1.14,.11,.05,ya);E.position.set(0,.665,C*.905),Si.add(E)});const Mu=st(.04,.15,.62,sg);Mu.position.set(.6,.66,.34),Si.add(Mu);const Su=new p(new Ht(.016,12,10),vt(11569982,{metalness:.72,roughness:.3}));Su.position.set(.635,.66,.34),Si.add(Su),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([C,E])=>{const H=st(.065,.7,.065,ya);H.position.set(C,.35,E),Si.add(H);const q=st(.085,.05,.085,ya);q.position.set(C,.025,E),Si.add(q)});const nd=st(.24,.035,.32,9383724);nd.position.set(-.05,.805,-.52),nd.rotation.y=.18,Si.add(nd);const id=st(.22,.03,.3,3099243);id.position.set(-.03,.838,-.5),id.rotation.y=-.12,Si.add(id);const bu=new p(new Z(.075,.09,.03,16),vt(11569982,{metalness:.7,roughness:.35}));bu.position.set(-.28,.8,.55),Si.add(bu);const Eu=new p(new Z(.012,.014,.34,10),vt(11569982,{metalness:.7,roughness:.35}));Eu.position.set(-.28,.98,.55),Si.add(Eu);const sd=new p(new hn(.15,.16,18,1,!0),vt(3104082,{roughness:.8,side:xe}));sd.position.set(-.28,1.2,.55),sd.rotation.x=Math.PI,Si.add(sd),i.add(Si);const Tu=e(-V+1.1,1.2);t(Tu.x,Tu.z,1.3,2.1);const Go=new Vt;Go.position.set(-V+2.15,0,1.2),Go.rotation.y=-Math.PI/2;const Au=st(.44,.05,.42,7031342);Au.position.y=.45,Go.add(Au),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([C,E])=>{const H=st(.045,.45,.045,6045478);H.position.set(C,.225,E),Go.add(H)}),[-1,1].forEach(C=>{const E=st(.045,.55,.045,6045478);E.position.set(C*.19,.72,-.185),Go.add(E)}),[.86,1.02].forEach((C,E)=>{const H=st(.34,E===0?.09:.07,.03,7031342);H.position.set(0,C,-.185),Go.add(H)}),i.add(Go);const Ru=e(-V+2.15,1.2);t(Ru.x,Ru.z,.6,.6);const Wo=new Vt;Wo.position.set(V-.66,0,1.9);const Cu=11043663,Pu=st(.08,2.2,1.7,7032624);Pu.position.set(.21,1.1,0),Wo.add(Pu),[-1,1].forEach(C=>{const E=st(.5,2.2,.06,Cu);E.position.set(0,1.1,C*.82),Wo.add(E)}),[.04,2.16].forEach(C=>{const E=st(.5,.08,1.7,Cu);E.position.set(0,C,0),Wo.add(E)});const Iu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let C=0;C<4;C++){const E=.42+C*.52,H=st(.46,.05,1.6,9399362);H.position.set(0,E,0),Wo.add(H);let q=-.66,nt=0;for(;q<.6;){const Tt=.26+(C*7+nt*3)%5*.03,se=.06+(C+nt)%3*.02,ie=st(.26,Tt,se,Iu[(C*3+nt)%Iu.length]);ie.position.set(-.07,E+.03+Tt/2,q+se/2),Wo.add(ie),q+=se+.02,nt+=1}}i.add(Wo);const Lu=e(V-.66,1.9);t(Lu.x,Lu.z,.6,1.8);const Xo=new Vt;Xo.position.set(V-.95,.2,3.6);const Du=new p(new Z(.26,.19,.42,14),vt(11565650));Du.position.y=.21,Xo.add(Du);const Uu=new p(new Z(.28,.27,.06,14),vt(10250821));Uu.position.y=.42,Xo.add(Uu);const Nu=new p(new Z(.24,.24,.04,12),vt(4863526));Nu.position.y=.43,Xo.add(Nu);const ag=[4156218,4880962,3498031],cg=new Ht(1,8,6);for(let C=0;C<16;C++){const E=C/16*Math.PI*2+C%3*.2,H=.55+C*7%10/10*.75,q=new p(cg,vt(ag[C%3]));q.scale.set(.1,.03,.19),q.position.set(Math.cos(E)*(.1+C*3%7/20),H,Math.sin(E)*(.1+C*5%7/20)),q.rotation.set(.5*Math.sin(E),-E,.35),q.castShadow=!0,Xo.add(q)}const Fu=new p(new Z(.035,.05,.9,6),vt(5925690));Fu.position.y=.85,Xo.add(Fu),i.add(Xo);const lo=new Vt;lo.position.set(3.5,0,-1.4),lo.rotation.y=-1.9;const Ou=st(.95,.42,.9,3103338);Ou.position.y=.46,lo.add(Ou);const od=st(.95,.85,.22,3103338);od.position.set(0,.92,-.36),od.rotation.x=-.1,lo.add(od),[-1,1].forEach(C=>{const E=st(.18,.3,.9,3103338);E.position.set(C*.47,.66,0),lo.add(E)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([C,E])=>{const H=st(.09,.26,.09,5914406);H.position.set(C,.13,E),lo.add(H)});const rd=st(.4,.4,.14,14203e3);rd.position.set(.1,.78,-.18),rd.rotation.z=.16,lo.add(rd),i.add(lo);const Bu=e(3.5,-1.4);t(Bu.x,Bu.z,1,1);const yr=new Vt;yr.position.set(3.6,0,-2.6);const zu=new p(new Z(.38,.38,.06,16),vt(8215096));zu.position.y=.56,yr.add(zu);const ku=new p(new Z(.06,.08,.56,10),vt(5914406));ku.position.y=.28,yr.add(ku);const Hu=new p(new Z(.26,.3,.05,12),vt(5914406));Hu.position.y=.03,yr.add(Hu);const Vu=new p(new Z(.07,.06,.11,10),vt(15261128));Vu.position.set(.12,.65,.05),yr.add(Vu),i.add(yr);const Gu=new p(new Z(.22,.28,.06,12),vt(12163672,{metalness:.25,roughness:.55}));Gu.position.set(2.9,.24,-4.9),i.add(Gu);const Wu=new p(new Z(.04,.04,1.5,8),vt(12163672,{metalness:.25,roughness:.55}));Wu.position.set(2.9,1,-4.9),i.add(Wu);const lg=vt(16179900,{side:xe,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Xu=new p(new Z(.27,.42,.36,24,1,!0),lg);Xu.position.set(2.9,1.85,-4.9),i.add(Xu);const ad=new p(new On(.27,.012,6,24),vt(12163672,{metalness:.25,roughness:.55}));ad.rotation.x=Math.PI/2,ad.position.set(2.9,2.03,-4.9),i.add(ad);const cd=new p(new On(.42,.012,6,28),vt(12163672,{metalness:.25,roughness:.55}));cd.rotation.x=Math.PI/2,cd.position.set(2.9,1.67,-4.9),i.add(cd);const qu=new p(new Ht(.07,10,8),new Yt({color:16774096,emissive:16764810,emissiveIntensity:.85}));qu.position.set(2.9,1.78,-4.9),i.add(qu);const Yu=new ge(16763274,9,9,2);Yu.position.set(2.9,1.8,-4.9),i.add(Yu);const bs=new Vt,ld=Y-.62;bs.position.set(0,ld,-1.6);const bc=3813416,$u=new p(new Z(.11,.14,.07,12),vt(bc));$u.position.y=Y-.16-ld,bs.add($u);const Zu=new p(new Z(.028,.028,.42,8),vt(bc));Zu.position.y=Y-.36-ld,bs.add(Zu);const Ku=new p(new Z(.135,.115,.2,16),vt(bc));Ku.position.y=0,bs.add(Ku);const Ju=new p(new Z(.06,.1,.06,14),vt(bc));Ju.position.y=-.13,bs.add(Ju);for(let C=0;C<4;C++){const E=C/4*Math.PI*2,H=st(.24,.022,.05,4864556);H.position.set(Math.cos(E)*.2,-.04,Math.sin(E)*.2),H.rotation.y=-E,bs.add(H);const q=st(.86,.024,.2,8017462);q.position.set(Math.cos(E)*.66,-.04,Math.sin(E)*.66),q.rotation.y=-E,q.rotation.z=.08,bs.add(q)}const dd=new p(new Ht(.11,14,10),new Yt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));dd.position.y=-.2,dd.scale.set(1,.8,1),bs.add(dd),i.add(bs);const hd=new ge(16768176,19,13,2);hd.position.set(0,Y-.5,.5),i.add(hd);const ju=new p(new Z(.3,.22,.14,12),vt(3813416));ju.position.set(0,Y-.55,.5),i.add(ju);const Ma=vt(15260866,{roughness:.92});[-1,1].forEach(C=>{const E=new p(new B(.14,.16,it-j-.1),Ma);E.position.set(C*(V-.07),Y-.22,oe),i.add(E)}),[j+.07,it-.07].forEach(C=>{const E=new p(new B(V*2-.1,.16,.14),Ma);E.position.set(0,Y-.22,C),i.add(E)});const Qu=new p(new Z(.42,.46,.06,20),Ma);Qu.position.set(0,Y-.145,.5),i.add(Qu);const tf=(C,E,H)=>{const q=document.createElement("canvas");q.width=160,q.height=210;const nt=q.getContext("2d"),Tt=nt.createLinearGradient(0,0,0,150);Tt.addColorStop(0,C),Tt.addColorStop(1,E),nt.fillStyle=Tt,nt.fillRect(0,0,160,150),nt.fillStyle="rgba(255,238,200,0.85)",nt.beginPath(),nt.arc(104,96,15,0,Math.PI*2),nt.fill(),nt.fillStyle=H,nt.beginPath(),nt.moveTo(0,150),nt.bezierCurveTo(40,132,92,156,160,138),nt.lineTo(160,210),nt.lineTo(0,210),nt.closePath(),nt.fill(),nt.fillStyle="rgba(60,40,24,0.55)",nt.beginPath(),nt.moveTo(0,168),nt.bezierCurveTo(50,158,100,178,160,164),nt.lineTo(160,210),nt.lineTo(0,210),nt.closePath(),nt.fill(),nt.strokeStyle="rgba(48,32,20,0.8)",nt.lineWidth=3,nt.beginPath(),nt.moveTo(44,168),nt.quadraticCurveTo(40,140,46,122),nt.stroke(),nt.lineWidth=2;for(let ie=0;ie<6;ie++){const kt=-.35-ie*.42;nt.beginPath(),nt.moveTo(46,122),nt.quadraticCurveTo(46+Math.cos(kt)*16,122+Math.sin(kt)*16,46+Math.cos(kt)*26,122+Math.sin(kt)*26+7),nt.stroke()}const se=new an(q);return se.colorSpace=ye,se};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([C,E,H,q,nt])=>{const Tt=.9*E,se=1.18*E,ie=new p(new B(Tt,se,.06),vt(11569982,{metalness:.45,roughness:.45}));ie.position.set(C,2.12,j+.21),i.add(ie);const kt=new p(new Ee(Tt-.14,se-.14),new Yt({map:tf(H,q,nt),roughness:.9}));kt.position.set(C,2.12,j+.245),i.add(kt)});const Hs=7,Es=j-Hs,Yn=(j+Es)/2,ud=new p(new B(V*2,.2,Hs),new Yt({map:Wt,roughness:.72}));ud.position.set(0,.1,Yn),ud.receiveShadow=!0,i.add(ud);const ef=new p(new B(V*2+.4,.24,Hs),new Yt({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));ef.position.set(0,Y,Yn),i.add(ef);const Sa=Y+.15,ho=1.05;[-1,1].forEach(C=>{if(C<0){const H=new p(new B(Mt,Sa,Hs),ve);H.position.set(C*V,Sa/2,Yn),H.receiveShadow=!0,i.add(H);const q=new p(new B(Mt,ho,Hs),ve);q.position.set(C*V,Sa+ho/2,Yn),q.receiveShadow=!0,i.add(q)}else{const H=new p(new B(Mt,ht,Hs),ve);H.position.set(C*V,ht/2,Yn),H.receiveShadow=!0,i.add(H)}const E=e(C*V,Yn);t(E.x,E.z,Mt+.1,Hs)});const fd=new p(new B(V-.6,ht,Mt),ve);fd.position.set((.6+V)/2,ht/2,Es),fd.receiveShadow=!0,i.add(fd);const pd=new p(new B(V+.6,Sa+ho,Mt),ve);pd.position.set((-V+.6)/2,(Sa+ho)/2,Es),pd.receiveShadow=!0,i.add(pd);const nf=e(0,Es);if(t(nf.x,nf.z,V*2,Mt+.1),[[0,j-.19,V*2,.06],[0,Es+.19,V*2,.06]].forEach(([C,E,H,q])=>{const nt=new p(new B(H,.14,q),Mc);nt.position.set(C,.07,E),i.add(nt)}),[-1,1].forEach(C=>{const E=new p(new B(.06,.14,Hs),Mc);E.position.set(C*(V-.19),.07,Yn),i.add(E)}),n){const C=e(-V,Es),E=e(V,j);n(Math.min(C.x,E.x),Math.max(C.x,E.x),Math.min(C.z,E.z),Math.max(C.z,E.z),3.9)}const sf=7031342,ts=new Vt;ts.position.set(-4.4,0,Yn-.6);const of=st(2,.34,2.3,sf);of.position.y=.2,ts.add(of);const rf=st(2.14,1.05,.12,sf);rf.position.set(0,.75,-1.16),ts.add(rf);const af=st(1.9,.24,2.16,15919832);af.position.y=.48,ts.add(af);const cf=st(2.02,.2,1.62,13208163);cf.position.set(0,.62,.34),ts.add(cf);const lf=st(2.02,.3,.06,12089941);lf.position.set(0,.52,1.16),ts.add(lf);const df=st(1.98,.1,.34,16249316);df.position.set(0,.73,-.5),ts.add(df);const hf=st(2.04,.08,.5,3104090);hf.position.set(0,.73,.86),ts.add(hf),[-.46,.46].forEach(C=>{const E=st(.8,.22,.44,16249316);E.position.set(C,.74,-.92),E.rotation.x=-.3,ts.add(E)});const md=st(.52,.3,.14,11891279);md.position.set(.02,.79,-.62),md.rotation.x=-.22,ts.add(md),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([C,E])=>{const H=st(.12,.2,.12,4862496);H.position.set(C,.1,E),ts.add(H)}),i.add(ts);const uf=e(-4.4,Yn-.6);t(uf.x,uf.z,2.1,2.4);const dg=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([C,E])=>{const H=st(.48,.52,.42,dg);H.position.set(C,.26,E),i.add(H);const q=new p(new Ht(.025,8,6),vt(12163672,{metalness:.3,roughness:.5}));q.position.set(C,.34,E+.22),i.add(q);const nt=new p(new Z(.09,.11,.04,12),vt(12163672,{metalness:.3,roughness:.5}));nt.position.set(C,.54,E),i.add(nt);const Tt=new p(new Z(.018,.018,.26,8),vt(12163672,{metalness:.3,roughness:.5}));Tt.position.set(C,.68,E),i.add(Tt);const se=new p(new Z(.13,.17,.18,16,1,!0),vt(16179900,{side:xe,emissive:16757575,emissiveIntensity:.25,roughness:.95}));se.position.set(C,.86,E),i.add(se);const ie=e(C,E);t(ie.x,ie.z,.5,.45)});const Mr=new Vt;Mr.position.set(-V+.42,0,Yn-1.6);const ff=st(.72,2.3,2.2,9069112);ff.position.y=1.15,Mr.add(ff),[-.54,.54].forEach(C=>{const E=st(.06,2.14,1,10252352);E.position.set(.38,1.15,C),Mr.add(E);const H=new p(new Z(.016,.016,.16,8),vt(12163672,{metalness:.5,roughness:.4}));H.position.set(.44,1.15,C+(C<0?.42:-.42)),Mr.add(H)});const pf=st(.8,.06,2.26,8017203);pf.position.y=2.33,Mr.add(pf),i.add(Mr);const mf=e(-V+.42,Yn-1.6);t(mf.x,mf.z,.8,2.3);const gf=new p(new B(3.4,.03,3),new Yt({color:9067082,roughness:.95}));gf.position.set(-4.4,.225,Yn-.4),i.add(gf);const _f=st(1.5,.36,.46,7031342);_f.position.set(-4.4,.34,Yn+1.15),i.add(_f);const xf=new ge(16768176,13,11,2);xf.position.set(-4.4,Y-.6,Yn-.4),i.add(xf);const wf=new p(new Z(.02,.02,.5,6),vt(3813416));wf.position.set(-4.4,Y-.3,Yn-.4),i.add(wf);const vf=new p(new Z(.24,.3,.26,18,1,!0),vt(16179900,{side:xe,emissive:16757575,emissiveIntensity:.3,roughness:.95}));vf.position.set(-4.4,Y-.62,Yn-.4),i.add(vf),[-1,1].forEach(C=>{const E=new p(new B(.14,.16,Hs-.1),Ma);E.position.set(C*(V-.07),Y-.22,Yn),i.add(E)}),[Es+.07,j-.07].forEach(C=>{const E=new p(new B(V*2-.1,.16,.14),Ma);E.position.set(0,Y-.22,C),i.add(E)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([C,E,H,q,nt])=>{const Tt=.9*E,se=1.18*E,ie=new p(new B(Tt,se,.06),vt(11569982,{metalness:.45,roughness:.45}));ie.position.set(C,2.05,Es+.21),i.add(ie);const kt=new p(new Ee(Tt-.14,se-.14),new Yt({map:tf(H,q,nt),roughness:.9}));kt.position.set(C,2.05,Es+.245),i.add(kt)});const Sr=.6,br=V,yf=Es,Mf=j,Ts=(Sr+br)/2,en=(yf+Mf)/2,ba=en-.2,Ea=1.15;{const C=ba-Ea/2,E=ba+Ea/2;for(const[Tt,se]of[[yf,C],[E,Mf]]){const ie=se-Tt,kt=new p(new B(Mt,ht,ie),ve);kt.position.set(Sr,ht/2,(Tt+se)/2),kt.receiveShadow=!0,i.add(kt);const he=e(Sr,(Tt+se)/2);t(he.x,he.z,Mt+.1,ie)}const H=new p(new B(Mt,ht-2.3,Ea),ve);H.position.set(Sr,(ht+2.3)/2,ba),H.receiveShadow=!0,i.add(H);const q=vt(13349261,{roughness:.95});[-1,1].forEach(Tt=>{const se=new p(new B(Mt+.04,2.3,.05),q);se.position.set(Sr,1.15,ba+Tt*(Ea/2-.025)),i.add(se)});const nt=new p(new B(Mt+.04,.05,Ea),q);nt.position.set(Sr,2.275,ba),i.add(nt)}const Sf=vt(8215100,{roughness:.7}),hg=vt(14275268,{roughness:.5}),ug=vt(15393750,{roughness:.45}),Vi=br-.35,gd=new p(new B(.6,.82,4.4),Sf);gd.position.set(Vi,.41,en-.3),gd.castShadow=!0,i.add(gd);const _d=new p(new B(.66,.06,4.5),hg);_d.position.set(Vi,.85,en-.3),_d.receiveShadow=!0,i.add(_d);const bf=new p(new B(.04,.55,4.4),ug);bf.position.set(br-.08,1.16,en-.3),i.add(bf);{const C=e(Vi,en-.3);t(C.x,C.z,.7,4.5)}for(let C=0;C<5;C++){const E=en-2.4+C*.9,H=new p(new B(.03,.72,.8),vt(9069892,{roughness:.6}));H.position.set(Vi-.31,.43,E),i.add(H);const q=new p(new B(.03,.03,.12),vt(4011568,{metalness:.5,roughness:.4}));q.position.set(Vi-.34,.62,E+.3),i.add(q)}const Ef=new p(new B(.42,.04,.5),vt(12172994,{metalness:.6,roughness:.35}));Ef.position.set(Vi,.83,en-1.5),i.add(Ef);const Tf=new p(new Z(.018,.018,.26,8),vt(13225682,{metalness:.7,roughness:.3}));Tf.position.set(br-.2,.98,en-1.5),i.add(Tf);const Af=new p(new B(.55,.04,.55),vt(3025962,{roughness:.4}));Af.position.set(Vi,.88,en+.7),i.add(Af);for(const[C,E]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const H=new p(new Z(.075,.075,.015,12),vt(1776153,{roughness:.5}));H.position.set(Vi+C,.905,en+.7+E),i.add(H)}const Rf=new p(new B(.5,.16,.62),vt(13159632,{metalness:.5,roughness:.4}));Rf.position.set(Vi,1.9,en+.7),i.add(Rf);const Cf=new p(new B(.24,.55,.24),vt(13159632,{metalness:.5,roughness:.4}));Cf.position.set(Vi,2.25,en+.7),i.add(Cf);const xd=new p(new B(.34,.72,1.9),Sf);xd.position.set(br-.2,1.85,en-1.9),xd.castShadow=!0,i.add(xd);for(let C=0;C<2;C++){const E=new p(new B(.03,.62,.9),vt(9069892,{roughness:.6}));E.position.set(br-.38,1.85,en-2.35+C*.92),i.add(E)}const wd=new p(new B(.72,1.75,.72),vt(14673126,{roughness:.35,metalness:.25}));wd.position.set(Vi,.88,en+1.35),wd.castShadow=!0,i.add(wd);const Pf=new p(new B(.74,.02,.74),vt(11120820,{metalness:.4,roughness:.4}));Pf.position.set(Vi,1.12,en+1.35),i.add(Pf);{const C=e(Vi,en+1.35);t(C.x,C.z,.8,.8)}const vd=new p(new B(1.05,.06,.85),vt(9135168,{roughness:.55}));vd.position.set(Ts-.5,.74,en-.2),vd.castShadow=!0,i.add(vd);for(const[C,E]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const H=new p(new B(.06,.72,.06),vt(7294771,{roughness:.6}));H.position.set(Ts-.5+C,.36,en-.2+E),i.add(H)}{const C=e(Ts-.5,en-.2);t(C.x,C.z,1.1,.9)}[-1,1].forEach(C=>{const E=new p(new B(.42,.05,.42),vt(10122576,{roughness:.6}));E.position.set(Ts-.5,.45,en-.2+C*.72),i.add(E);const H=new p(new B(.42,.45,.05),vt(10122576,{roughness:.6}));H.position.set(Ts-.5,.68,en-.2+C*.93),i.add(H),[-1,1].forEach(q=>{const nt=new p(new B(.04,.44,.04),vt(7294771,{roughness:.6}));nt.position.set(Ts-.5+q*.18,.22,en-.2+C*.72),i.add(nt)})}),[-.55,.35].forEach(C=>{const E=new p(new Z(.008,.008,.5,6),vt(2827808));E.position.set(Ts-.5+C,Y-.35,en-.2),i.add(E);const H=new p(new hn(.14,.16,12,1,!0),vt(12083514,{roughness:.6,side:xe}));H.position.set(Ts-.5+C,Y-.62,en-.2),i.add(H);const q=new p(new Ht(.045,10,8),new Yt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));q.position.set(Ts-.5+C,Y-.68,en-.2),i.add(q)});const If=new ge(16768176,10,8,2);If.position.set(Ts-.3,Y-.75,en-.2),i.add(If);const qo=-2.6,Ta=.6,As=-9.8,Er=-7,yd=(qo+Ta)/2,Aa=(As+Er)/2,Md=15002087,Lf=T1(6,6,"rgb(226,232,230)","#b9c2c0",8);Lf.repeat.set((Ta-qo)/1.2,(Er-As)/1.2);const Sd=new p(new B(Ta-qo,.02,Er-As),new Yt({map:Lf,roughness:.55}));Sd.position.set(yd,.215,Aa),Sd.receiveShadow=!0,i.add(Sd);const Df=st(.1,Y,Er-As,Md);Df.position.set(qo-.05,Y/2,Aa),i.add(Df);const Ec=.9,Tc=-.6;[[qo,Tc-Ec/2],[Tc+Ec/2,Ta]].forEach(([C,E])=>{const H=st(E-C,Y,.1,Md);H.position.set((C+E)/2,Y/2,As-.05),i.add(H);const q=e((C+E)/2,As-.05);t(q.x,q.z,E-C,.2)});const Uf=st(Ec,Y-2.1,.1,Md);Uf.position.set(Tc,2.1+(Y-2.1)/2,As-.05),i.add(Uf),[-1,1].forEach(C=>{const E=st(.07,2.1,.15,15262422);E.position.set(Tc+C*(Ec/2),1.05,As-.05),i.add(E)});const Nf=e(qo-.05,Aa);t(Nf.x,Nf.z,.2,Er-As),n(qo,Ta,As,Er,Y);const bd=16250867,Ff=st(.26,.36,.4,bd);Ff.position.set(.36,.3,-8.9),i.add(Ff);const Of=st(.36,.14,.44,bd);Of.position.set(.34,.47,-8.9),i.add(Of);const Bf=st(.4,.05,.46,16777215);Bf.position.set(.34,.56,-8.9),i.add(Bf);const zf=st(.16,.52,.42,bd);zf.position.set(.52,.62,-8.9),i.add(zf);const kf=st(.2,.04,.44,15526628);kf.position.set(.52,.9,-8.9),i.add(kf);const Hf=st(.62,.48,.42,9069112);Hf.position.set(-1.9,.52,-9.55),i.add(Hf);const Vf=st(.68,.06,.46,15921386);Vf.position.set(-1.9,.79,-9.55),i.add(Vf);const Gf=st(.44,.1,.3,16777215);Gf.position.set(-1.9,.87,-9.55),i.add(Gf);const Wf=new p(new Z(.022,.022,.22,10),vt(13159630,{metalness:.8,roughness:.25}));Wf.position.set(-1.9,1,-9.72),i.add(Wf);const Xf=st(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Xf.position.set(-1.9,1.11,-9.64),i.add(Xf);const qf=st(.62,.82,.04,14149354,{metalness:.9,roughness:.08});qf.position.set(-1.9,1.78,-9.76),i.add(qf);const Yf=st(.7,.9,.03,12559484);Yf.position.set(-1.9,1.78,-9.79),i.add(Yf);const $f=st(1.1,.08,1,15659762);$f.position.set(-2.05,.18,-7.5),i.add($f);const Zf=st(.03,1.9,1,13360352);Zf.position.set(-2.56,1.35,-7.5),i.add(Zf);const Kf=new p(new B(.04,1.9,1),xa);Kf.position.set(-1.5,1.15,-7.5),i.add(Kf);const Jf=new p(new B(1.1,1.9,.04),xa);Jf.position.set(-2.05,1.15,-8),i.add(Jf);const jf=st(.3,.04,.04,13159630,{metalness:.8,roughness:.25});jf.position.set(-2.42,2.1,-7.5),i.add(jf);const Qf=new p(new Z(.09,.07,.06,14),vt(13159630,{metalness:.8,roughness:.25}));Qf.position.set(-2.28,2.06,-7.5),i.add(Qf);const Ed=new p(new Z(.018,.018,.6,8),vt(13159630,{metalness:.8,roughness:.25}));Ed.rotation.x=Math.PI/2,Ed.position.set(-2.5,1.35,-8.9),i.add(Ed),[10467504,14205864].forEach((C,E)=>{const H=st(.08,.5,.22,C);H.position.set(-2.5,1.1,-8.72-E*.26),i.add(H)});const tp=new p(new Z(.22,.22,.05,16),vt(16643810,{emissive:16773840,emissiveIntensity:.5}));tp.position.set(yd,Y-.04,Aa),i.add(tp);const ep=new ge(15397631,7,6,2);ep.position.set(yd,Y-.35,Aa),i.add(ep),ou(1,Yn+2,2.2,1.5,1.95),ou(-1,en+2.65,1.4,1.4,1.95);const We=Y+.15,Vs=9.05,np=7031342,Td=14,Ad=(We-.2)/Td,Rd=(Ce-Ge)/Td;for(let C=0;C<Td;C++){const E=Ce-Rd*(C+.5),H=.2+Ad*(C+1),q=st(1.5,.06,Rd+.04,np);q.position.set(Te+.75,H,E),i.add(q);const nt=st(1.5,Ad,.04,5913894);nt.position.set(Te+.75,H-Ad/2,E+Rd/2),i.add(nt)}const Cd=st(.08,.22,Ce-Ge,5913894);Cd.position.set(Te+.04,We/2+.1,(Ce+Ge)/2),Cd.rotation.x=0,i.add(Cd);for(let C=0;C<=4;C++){const E=C/4,H=Ce-(Ce-Ge)*E,q=.2+(We-.2)*E,nt=st(.05,.95,.05,np);nt.position.set(Te+1.46,q+.5,H),i.add(nt)}const Pd=st(.05,.05,Math.hypot(Ce-Ge,We-.2),9069112);Pd.position.set(Te+1.46,We/2+.95,(Ce+Ge)/2),Pd.rotation.x=Math.atan2(We-.2,Ce-Ge),i.add(Pd);const Id=st(V*2,.3,7,13216124);Id.position.set(0,We-.15,-10.5),Id.receiveShadow=!0,i.add(Id);const ip=st(2,.3,.9,13216124);ip.position.set(Te+.75,We-.15,-6.75),i.add(ip),n(-V,V,-14,-7,Vs);const bi=.6,Gs=V,Ra=-14,Ld=-7,Ac=15260868,sp=st(Gs-7.5,Vs-We,.12,Ac);sp.position.set((7.5+Gs)/2,(We+Vs)/2,Ld),i.add(sp);const op=st(6.5-bi,Vs-We,.12,Ac);op.position.set((bi+6.5)/2,(We+Vs)/2,Ld),i.add(op);const rp=st(1,Vs-7,.12,Ac);rp.position.set(7,7+(Vs-7)/2,Ld),i.add(rp);const ap=st(.12,Vs-We,7,Ac);ap.position.set(bi,(We+Vs)/2,-10.5),i.add(ap);const cp=new p(new B(Gs-bi,.06,7),new Yt({map:Wt,roughness:.75}));cp.position.set((bi+Gs)/2,We+.03,-10.5),i.add(cp);const Ca=1.9,Pa=1.5,Ia=6,lp=new p(new Ee(Ca,Pa),new Rt({map:Kl}));lp.position.set((bi+Gs)/2+.6,Ia,Ra+.22),i.add(lp);const dp=new p(new B(Ca,Pa,.05),xa);dp.position.set((bi+Gs)/2+.6,Ia,Ra+.26),i.add(dp),[[-1,0],[1,0]].forEach(([C])=>{const E=st(.1,Pa+.2,.12,12559484);E.position.set((bi+Gs)/2+.6+C*(Ca/2+.05),Ia,Ra+.3),i.add(E)}),[[0,-1],[0,1]].forEach(([,C])=>{const E=st(Ca+.3,.1,.12,12559484);E.position.set((bi+Gs)/2+.6,Ia+C*(Pa/2+.05),Ra+.3),i.add(E)});const hp=st(Ca+.3,.08,.26,15919314);hp.position.set((bi+Gs)/2+.6,Ia-Pa/2-.05,Ra+.32),i.add(hp);const Ue=new Vt;Ue.position.y=We+.06,i.add(Ue);const Yo=new Vt;Yo.position.set(6.4,0,-12.6);const up=st(1.25,.3,2.1,9069112);up.position.y=.18,Yo.add(up);const fp=st(1.15,.22,1.98,16249316);fp.position.y=.44,Yo.add(fp);const pp=st(1.2,.14,1.5,14196904);pp.position.set(0,.55,.2),Yo.add(pp);const Dd=st(.7,.16,.36,16644334);Dd.position.set(0,.6,-.78),Dd.rotation.x=-.25,Yo.add(Dd);const mp=st(1.35,.9,.1,9069112);mp.position.set(0,.6,-1.05),Yo.add(mp),Ue.add(Yo);const gp=st(1.5,.06,.6,8017203);gp.position.set(2,.75,-13.55),Ue.add(gp),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([C,E])=>{const H=st(.07,.72,.07,5913894);H.position.set(2+C,.38,-13.55+E),Ue.add(H)});const _p=st(.46,.06,.46,10252352);_p.position.set(2,.46,-12.9),Ue.add(_p);const xp=st(.46,.5,.06,10252352);xp.position.set(2,.72,-12.68),Ue.add(xp);const wp=st(1.1,2,.6,10252352);wp.position.set(1.3,1,-7.6),Ue.add(wp);const vp=st(2.4,.03,1.8,12160378);vp.position.set(4.4,.03,-10.6),Ue.add(vp);const Ud=st(.6,.14,.32,15984342);Ud.position.set(.1,.58,-.72),Ud.rotation.x=-.22,Ue.add(Ud);const yp=st(1.24,.1,.42,3104090);yp.position.set(6.4,.62,-11.75),Ue.add(yp);const Mp=st(1.28,.12,2.12,8017203);Mp.position.set(6.4,.09,-12.6),Ue.add(Mp);const Sp=st(.44,.5,.44,9069112);Sp.position.set(7.6,.25,-11.9),Ue.add(Sp);const bp=new p(new Z(.06,.08,.2,10),vt(12559484,{metalness:.3,roughness:.5}));bp.position.set(7.6,.6,-11.9),Ue.add(bp);const Ep=new p(new Z(.13,.16,.18,14,1,!0),vt(16179900,{side:xe,emissive:16764820,emissiveIntensity:.55}));Ep.position.set(7.6,.8,-11.9),Ue.add(Ep),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([C,E])=>{const H=st(.045,.44,.045,5913894);H.position.set(2+C,.22,-12.9+E),Ue.add(H)});const Tp=new p(new Z(.07,.09,.05,12),vt(3104090));Tp.position.set(1.45,.8,-13.6),Ue.add(Tp);const Ap=new p(new Z(.018,.018,.42,8),vt(3104090));Ap.position.set(1.45,1,-13.6),Ue.add(Ap);const Nd=new p(new hn(.12,.16,12,1,!0),vt(3104090,{side:xe}));Nd.position.set(1.45,1.2,-13.55),Nd.rotation.x=.5,Ue.add(Nd),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([C,E],H)=>{const q=st(.24,.045,.17,C);q.position.set(2.35,.79+E+H*.045,-13.62),Ue.add(q)});const Rp=new p(new Z(.045,.04,.11,10),vt(12601404));Rp.position.set(2.62,.83,-13.45),Ue.add(Rp);const Fd=st(.22,.02,.28,15919314);Fd.position.set(1.95,.79,-13.35),Fd.rotation.y=.2,Ue.add(Fd),[-1,1].forEach(C=>{const E=st(.52,1.9,.03,9069112);E.position.set(1.3+C*.28,1,-7.6+.31),Ue.add(E);const H=new p(new Ht(.035,8,6),vt(12163672,{metalness:.3,roughness:.5}));H.position.set(1.3+C*.06,1,-7.6+.35),Ue.add(H)});const Cp=st(.22,.04,1.3,9069112);Cp.position.set(.74,1.5,-10.4),Ue.add(Cp);const Pp=st(.22,.04,1.3,9069112);Pp.position.set(.74,2.05,-10.4),Ue.add(Pp),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((C,E)=>{const H=.2+E%3*.05,q=st(.16,H,.055,C);q.position.set(.74,1.52+H/2,-10.95+E*.16),Ue.add(q)}),[4020843,9259580,13216124].forEach((C,E)=>{const H=st(.15,.18,.05,C);H.position.set(.74,2.07+.09,-10.2+E*.15),Ue.add(H)});const Ip=st(.03,.82,.62,15919314);Ip.position.set(.68,2.5,-8.9),Ue.add(Ip);const Lp=st(.02,.62,.44,12601404);Lp.position.set(.7,2.5,-8.9),Ue.add(Lp),[-1,1].forEach(C=>{const E=st(.34,1.9,.06,15919314);E.position.set(5.4+C*1.02,5.9,-13.72),Ue.add(E)});const Dp=st(2.7,.05,.05,5913894);Dp.position.set(5.4,6.88,-13.72),Ue.add(Dp);const Up=new p(new Z(.2,.17,.26,12),vt(11896666,{roughness:.98}));Up.position.set(2.4,.13,-7.9),Ue.add(Up);const Np=new ge(16770752,9,8,2);Np.position.set(4.4,7.9,-10.5),i.add(Np);const Fp=new p(new Z(.22,.28,.24,16,1,!0),vt(16179900,{side:xe,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Fp.position.set(4.4,8.05,-10.5),i.add(Fp);const Op=new p(new Z(.015,.015,.9,6),vt(3813416));Op.position.set(4.4,8.6,-10.5),i.add(Op);const Bp=T1(7,7,"rgb(206,168,124)","#9c7a52",12);Bp.repeat.set((bi-Zt)/2.1,(de-ee)/2.1);const Od=new p(new B(bi-Zt-.1,.04,de-ee-.1),new Yt({map:Bp,roughness:.8}));Od.position.set((Zt+bi)/2,We+.02,(ee+de)/2),Od.receiveShadow=!0,i.add(Od);const zp=(C,E,H,q)=>{const nt=st(C,.08,E,15259828);nt.position.set(H,We+ho+.04,q),i.add(nt)};zp(.5,de-ee,Zt+.08,(ee+de)/2),zp(bi-Zt,.5,(Zt+bi)/2,ee+.08),[[-5.6,-9],[-4.4,-9]].forEach(([C,E])=>{const H=st(.6,.08,.6,10252352);H.position.set(C,We+.46,E),i.add(H);const q=st(.52,.06,.52,9259580);q.position.set(C,We+.52,E),i.add(q);const nt=st(.6,.5,.07,10252352);nt.position.set(C,We+.72,E-.3),i.add(nt),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([Tt,se])=>{const ie=st(.05,.46,.05,5913894);ie.position.set(C+Tt,We+.23,E+se),i.add(ie)})});const kp=new p(new Z(.34,.34,.05,18),vt(10252352));kp.position.set(-5,We+.56,-9.9),i.add(kp);const Hp=new p(new Z(.05,.09,.55,10),vt(5913894));Hp.position.set(-5,We+.28,-9.9),i.add(Hp);const Vp=new p(new Z(.05,.04,.09,12),vt(15919314));Vp.position.set(-4.9,We+.63,-9.85),i.add(Vp);const Gp=new p(new Z(.3,.23,.44,14),vt(11891279));Gp.position.set(-7,We+.22,-13.2),i.add(Gp);const Wp=new p(new Z(.045,.06,.7,8),vt(7031342));Wp.position.set(-7,We+.78,-13.2),i.add(Wp);for(let C=0;C<7;C++){const E=C*.9,H=st(.46,.05,.16,5208646);H.position.set(-7+Math.cos(E)*.2,We+1.06+C%3*.12,-13.2+Math.sin(E)*.2),H.rotation.y=E,H.rotation.z=.35,i.add(H)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([C,E])=>{const H=new p(new Z(.15,.11,.24,12),vt(11891279));H.position.set(C,We+ho+.12,E),i.add(H);const q=new p(new Ht(.18,10,8),vt(5208646));q.position.set(C,We+ho+.34,E),i.add(q);for(let nt=0;nt<4;nt++){const Tt=new p(new Ht(.045,6,5),vt(12601404));Tt.position.set(C+Math.cos(nt*1.6)*.12,We+ho+.4+nt%2*.06,E+Math.sin(nt*1.6)*.12),i.add(Tt)}});const Rc=(Et.x0+Et.x1)/2,Rs=it-.1,fg=(()=>{const C=document.createElement("canvas");C.width=128,C.height=256;const E=C.getContext("2d");E.fillStyle="#8d4a3c",E.fillRect(0,0,128,256);for(let q=0;q<256;q+=32)E.fillStyle="rgba(232,214,180,0.85)",E.fillRect(10,q+6,108,5),E.fillStyle="rgba(46,74,72,0.8)",E.fillRect(10,q+17,108,4);E.strokeStyle="rgba(240,226,196,0.9)",E.lineWidth=5,E.strokeRect(6,6,116,244);const H=new an(C);return H.colorSpace=ye,H})(),Xp=new p(new B(1.6,.05,3.4),new Yt({map:fg,roughness:.96}));Xp.position.set(Rc,.245,Rs-1.9),i.add(Xp);const uo=-V+.42,Cs=Rs-3.3,qp=st(.4,.07,1.7,8215096);qp.position.set(uo,.86,Cs),i.add(qp),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([C,E])=>{const H=st(.07,.83,.07,5913894);H.position.set(uo+C*.14,.415,Cs+E),i.add(H)});const Yp=st(.34,.05,1.5,8215096);Yp.position.set(uo,.3,Cs),i.add(Yp);const $p=new p(new Z(.19,.16,.24,12),vt(11896666,{roughness:.98}));$p.position.set(uo,.45,Cs-.45),i.add($p);const Zp=new p(new Ht(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),vt(10465448,{roughness:.4}));Zp.position.set(uo,.97,Cs+.5),i.add(Zp);const Kp=new p(new Z(.08,.11,.3,12),vt(12559484,{metalness:.3,roughness:.5}));Kp.position.set(uo,1.05,Cs-.3),i.add(Kp);const Jp=new p(new Z(.17,.21,.24,14,1,!0),vt(15918278,{side:xe,emissive:16767392,emissiveIntensity:.25}));Jp.position.set(uo,1.32,Cs-.3),i.add(Jp);const jp=e(uo,Cs);t(jp.x,jp.z,.5,1.8);const Qp=st(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});Qp.position.set(-V+.2,1.85,Cs),i.add(Qp);const tm=st(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});tm.position.set(-V+.18,1.85,Cs),i.add(tm);const Cc=Et.x1+1,em=st(1.2,.09,.4,10252352);em.position.set(Cc,.44,Rs-.28),i.add(em),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([C,E])=>{const H=st(.07,.42,.07,5913894);H.position.set(Cc+C,.21,Rs-.28+E*.13),i.add(H)}),[[-.22,7031342],[.16,7031342]].forEach(([C,E])=>{const H=st(.12,.03,.3,E);H.position.set(Cc+C,.24,Rs-.3),i.add(H)});const nm=e(Cc,Rs-.28);t(nm.x,nm.z,1.3,.5);const La=-V+.6,Da=Rs-.7,im=new p(new Z(.055,.065,1.78,10),vt(4862240));im.position.set(La,.89,Da),i.add(im);const sm=new p(new Z(.22,.24,.05,14),vt(4862240));sm.position.set(La,.03,Da),i.add(sm);for(let C=0;C<4;C++){const E=C/4*Math.PI*2,H=st(.07,.07,.3,4862240);H.position.set(La+Math.cos(E)*.13,1.62,Da+Math.sin(E)*.13),H.rotation.y=-E,i.add(H)}const om=st(.16,.72,.05,9259580);om.position.set(La+.24,1.28,Da+.04),i.add(om);const rm=e(La,Da);t(rm.x,rm.z,.5,.5);const am=new ge(16766882,16,9,2);am.position.set(Rc,Y-.7,Rs-1.7),i.add(am);const cm=new p(new Z(.014,.014,.55,6),vt(3813416));cm.position.set(Rc,Y-.28,Rs-1.7),i.add(cm);const lm=new p(new Z(.13,.2,.2,14,1,!0),vt(15918278,{side:xe,emissive:16767392,emissiveIntensity:.5}));lm.position.set(Rc,Y-.62,Rs-1.7),i.add(lm),i.updateMatrixWorld(!0);const pg=new Fe().copy(i.matrixWorld).invert(),Ua=new Map,dm=[];i.traverse(C=>{if(!C.isMesh||!C.geometry||C.userData.keepMesh)return;const E=C.material;if(!E||Array.isArray(E)||E.map||E.transparent||E.uniforms||!C.geometry.getAttribute("uv")||!C.geometry.getAttribute("normal"))return;Ua.has(E.uuid)||Ua.set(E.uuid,{mat:E,geos:[],meshes:[]});const H=C.geometry.clone();H.applyMatrix4(new Fe().multiplyMatrices(pg,C.matrixWorld)),Ua.get(E.uuid).geos.push(H),Ua.get(E.uuid).meshes.push(C)});let hm=0;return Ua.forEach(({mat:C,geos:E,meshes:H})=>{if(E.length<2){E.forEach(Tt=>Tt.dispose());return}const q=Nl(E,!1);if(E.forEach(Tt=>Tt.dispose()),!q)return;const nt=new p(q,C);nt.castShadow=!0,nt.receiveShadow=!0,i.add(nt),hm+=H.length,H.forEach(Tt=>dm.push(Tt))}),dm.forEach(C=>{C.parent&&C.parent.remove(C)}),i.userData.mergedFrom=hm,{fan:bs,roomLight:hd}}const Ii=new Map,C1='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function vc(i,t){const e=new an(i);return e.colorSpace=ye,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Je,e.repeat.set(t[0],t[1])),e}function k2(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Ii.has(a))return Ii.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${C1}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${C1}`;l.fillText(i,e/2,n/2+n*.04);const u=vc(c);return Ii.set(a,u),u}function eb(){const i="sand";if(Ii.has(i))return Ii.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=vc(t,[40,40]);return Ii.set(i,n),n}function P1(){const i="stone";if(Ii.has(i))return Ii.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=vc(t,[1,1]);return n.wrapS=n.wrapT=Je,Ii.set(i,n),n}function I1(i="plain"){const t=`sidewin-${i}`;if(Ii.has(t))return Ii.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,x=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=vc(s);return Ii.set(t,h),h}function T0(){const i="plaster";if(Ii.has(i))return Ii.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=vc(e,[1,1]);return o.wrapS=o.wrapT=Je,Ii.set(i,o),o}const nb={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},ib={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},L1=1,yl=.15,rr=.22,cl=.8/(1-yl-rr),ir=3.8,D1=3.1,U1=3,N1={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},sb={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},F1=.46,ob=.86,rb=new pc;let Ml=0,Kh;const ab=new Promise(i=>{Kh=i});function Ka(i,t){Ml+=1;const e=rb.load(i,()=>{Ml-=1,t&&t(e),Ml===0&&Kh()});return e.colorSpace=ye,e.anisotropy=4,e}const A0=new Map;function He(i,t={}){const e=i+JSON.stringify(t);return A0.has(e)||A0.set(e,new Yt({color:i,roughness:.9,metalness:0,...t})),A0.get(e)}function ce(i,t,e,n,s){return new p(new B(i,t,e),He(n,s))}const ss={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},O1={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:ss.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function B1(i,t=6,e=1.5,n={}){const s=k2(i,n);return new p(new Ee(t,e),new Rt({map:s,toneMapped:!1}))}function cb(i=5){const t=new Vt,e=new p(new Z(.16,.26,i,6),He(10122576));e.position.y=i/2,t.add(e);const n=He(6261317,{side:xe});for(let s=0;s<6;s++){const o=new p(new hn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function lb(){const i=new Vt,t=He(3354682),e=new p(new Z(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new p(new Z(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new p(new Z(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new p(new Z(.075,.105,.2,6),new Yt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new p(new Xn(1.5,18),new Rt({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new p(new hn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new p(new Ht(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function db(i){const t=[],e=[],n=(T,et,Q,K,ct)=>e.push({minX:T,maxX:et,minZ:Q,maxZ:K,ceilY:ct}),s=[],o=new Map,r=[],a=new p(new Ee(900,900),new Yt({color:ss.sand,map:eb(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(T,et,Q,K)=>{t.push({minX:T-Q/2,maxX:T+Q/2,minZ:et-K/2,maxZ:et+K/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:ss.wall,kind:"generic"},f=(T,et)=>et.slot||(et.h>0&&T.facade?Math.min(et.h,ir)*cl:et.w),x=[],y=[],m=[];Fo.forEach((T,et)=>{const Q=O1[T.id]||u,K={pl:T,cf:Q,w:f(T,Q)};Q.h>0?(et%2===0?x:y).push(K):m.push(K)});const _=new Map,M=[];let v=0,b=0;function F(T,et){let K=-(T.reduce((ct,gt)=>ct+gt.w,0)+h*Math.max(0,T.length-1))/2;v=Math.min(v,K);for(const ct of T){const gt=K+ct.w/2,bt=et===0?-1:1;_.set(ct.pl.id,{x:gt,z:bt*(l+d+(ct.cf.setback||0)+ct.cf.d/2),facing:et}),K+=ct.w+h,b=Math.max(b,K)}}F(x,Math.PI),F(y,0),m.forEach((T,et)=>{const Q=et%2===0?1:-1;_.set(T.pl.id,{x:-70+et*42,z:Q*(l+d+T.cf.d/2+46),facing:Q>0?Math.PI:0})});for(const T of Fo){const et=O1[T.id]||u,Q=_.get(T.id)||{x:T.x*L1,z:T.z*L1,facing:0},K=Q.x,ct=Q.z,gt=Q.facing,bt=Math.cos(gt),O=Math.sin(gt),A=(ot,Ct)=>({x:K+ot*bt+Ct*O,z:ct-ot*O+Ct*bt}),G=new Vt;if(G.position.set(K,.12,ct),G.rotation.y=gt,i.add(G),T.id==="villa"){tb({group:G,addCollider:c,toWorld:A,addInterior:n}),M.push({x:K,side:Math.sign(ct)||1,gap:17.5}),M.push({x:K,side:-(Math.sign(ct)||1),gap:6.5});const ot=A(0,22.5);o.set(T.id,{place:T,center:{x:K,z:ct},entrance:{x:ot.x,z:ot.z},group:G});continue}const ut=et.w+6,yt=et.d+6,_t=P1().clone();_t.needsUpdate=!0,_t.wrapS=_t.wrapT=Je,_t.repeat.set(ut/2,yt/4);const Gt=new p(new B(ut,.12,yt),new Yt({color:13349778,map:_t,roughness:1}));Gt.position.set(K,.06,ct),i.add(Gt),s.push({minX:K-ut/2,maxX:K+ut/2,minZ:ct-yt/2,maxZ:ct+yt/2,h:.12});const Bt=new p(new B(ut+.4,.18,yt+.4),He(12889734));Bt.position.set(K,.09,ct),Bt.renderOrder=-1,i.add(Bt);const mt=et.d,fe=T.facade?N1[T.id]:null,Lt=fe?D1*U1:0,wt=fe?Math.max(1,Math.min(3,Math.round((et.h-ir)/Lt))):0,ft=fe?ir+wt*Lt+.5:et.h;ft>0&&M.push({x:K,side:Math.sign(ct)||1});const It=ft>0&&T.facade?Ka("/emy-world-3d/"+T.facade):null,At=fe?Ka("/emy-world-3d/art/storeys/g_"+T.id+".webp"):null,Jt=T.facade?sb[T.id]:null,qt=Jt?Ka("/emy-world-3d/art/storeys/"+Jt+".webp"):null,pe=ir*(et.band||1),$=It?Math.min(ft,pe):0,Dt=$*cl,tt=et.slot||(It?Dt:et.w);if(It&&(It.wrapS=It.wrapT=gi,It.repeat.set(1,1-yl-rr),It.offset.set(0,rr)),ft>0){if(It){const ot=T0().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=Je,ot.repeat.set(Math.max(1,mt/9),Math.max(1,ft/9));const Ct=nb[T.id]||15786178,Zt=[0,.16,.3,.09,.22][T.id.length%5],le=new ne(Ct).lerp(new ne(8019778),Zt).getHex(),ee=le,de=new Yt({color:le,map:ot,roughness:.95}),fn=He(10125148),nn=new p(new B(tt,ft,mt),[de,de,fn,de,de,de]);nn.position.y=ft/2,nn.castShadow=!0,nn.receiveShadow=!0,G.add(nn);const ti=new p(new Ee(Dt,$),new Rt({map:It,toneMapped:!1}));ti.position.set(0,$/2,mt/2+.01),G.add(ti),[-1,1].forEach(Pe=>{for(let Ie=.7;Ie<ft-.3;Ie+=1.3){const Be=ce(.28,1.05,.3,14271131);Be.position.set(Pe*(tt/2-.04),Ie,mt/2-.15),G.add(Be)}});const Ye=ce(tt+.2,.8,mt+.2,new ne(le).multiplyScalar(.82).getHex());Ye.position.y=.4,G.add(Ye),[-1,1].forEach(Pe=>{const Ie=ce(.32,.3,mt+.34,ee);Ie.position.set(Pe*(tt/2+.05),ft-.15,0),G.add(Ie)});const pn=ft>12?5:4,qn=Math.max(2,Math.round(mt/2.7)),ji=14996142,Ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Pe=>{for(let Le=0;Le<pn;Le++){const D=2.4+Le*((ft-3.4)/Math.max(1,pn-1));for(let V=0;V<qn;V++){const j=-mt/2+mt/(qn+1)*(V+1),it=(Le*3+V)%5,Y=ce(.12,1.66,1.26,ji);Y.position.set(Pe*(tt/2+.06),D,j),G.add(Y);const Mt=new Yt({map:I1(it===0?"shutters":it===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Wt=new p(new B(.08,1.4,1),Mt);Wt.position.set(Pe*(tt/2+.035),D,j),G.add(Wt);const Kt=ce(.34,.12,1.42,14206108);if(Kt.position.set(Pe*(tt/2+.1),D-.9,j),G.add(Kt),it===2||it===3){const jt=Ve[(Le+V)%Ve.length];[-1,1].forEach(ae=>{const ue=ce(.07,1.4,.44,jt);ue.position.set(Pe*(tt/2+.1),D,j+ae*.42),G.add(ue)})}if(it===4){const jt=ce(.4,.42,.66,14078922);jt.position.set(Pe*(tt/2+.26),D-.58,j),G.add(jt);const ae=ce(.03,.34,.58,9407620);ae.position.set(Pe*(tt/2+.47),D-.58,j),G.add(ae)}}}const Ie=new p(new Z(.07,.07,ft,6),He(9274488));Ie.position.set(Pe*(tt/2+.1),ft/2,mt/2-.3),G.add(Ie);const Be=ce(.02,2.2+ft%1.7,1.5,7034176,{transparent:!0,opacity:.1});Be.position.set(Pe*(tt/2+.02),1.2,-mt/2+1.6),G.add(Be)}),At){const Pe=Lt*.8,Ie=Math.min(1,Dt/Pe);for(let Be=0;Be<wt;Be++){const Le=Be===0?At:At.clone();Le.needsUpdate=!0,Le.wrapS=Le.wrapT=gi;const D=Be%2===1;Le.repeat.set(D?-Ie:Ie,1),Le.offset.set(D?(1+Ie)/2:(1-Ie)/2,0);const V=new p(new Ee(Dt,Lt),new Rt({map:Le,toneMapped:!1}));V.position.set(0,$+Lt*(Be+.5),mt/2+.012+Be*.002),G.add(V)}}if(!At&&ft>$+1.4){const Pe=Math.max(2,Math.round(tt/2.2));for(let Ie=$+1.5;Ie+1.2<ft;Ie+=3)for(let Be=0;Be<Pe;Be++){const Le=-tt/2+tt/(Pe+1)*(Be+1),D=(Math.round(Ie)+Be)%3===1?"shutters":"plain",V=I1(D),j=new Yt({map:V,roughness:.55,metalness:.05}),it=new p(new B(1.15,1.55,.1),j);it.position.set(Le,Ie,mt/2+.05),G.add(it);const Y=ce(1.35,.12,.3,15258798);Y.position.set(Le,Ie-.84,mt/2+.09),G.add(Y)}}if(qt){qt.wrapS=qt.wrapT=gi;const Pe=ob-F1;qt.repeat.set(1,Pe),qt.offset.set(0,F1);const Ie=1.5/Pe,Be=Dt/Ie,Le=new p(new Ee(Dt,Be),new Yt({map:qt,color:ib[T.id]||16777215,roughness:1,metalness:0}));Le.position.set(0,ft-.1+Be/2,mt/2+.02),G.add(Le)}const zn=ce(tt-.24,.25,mt-.24,9137997);zn.position.y=ft+.45,G.add(zn);const Oe=ce(Dt+1.2,.3,1.6,14469540);Oe.position.set(0,.15,mt/2+.7),G.add(Oe);const ai=ce(Dt+1.2,.06,1.65,9270096);ai.position.set(0,.03,mt/2+.7),G.add(ai)}else{const ot=T0().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=Je,ot.repeat.set(Math.max(1,tt/9),Math.max(1,ft/9));const Ct=new Yt({color:et.color,map:ot,roughness:.95}),Zt=new p(new B(tt,ft,mt),Ct);Zt.position.y=ft/2,Zt.castShadow=!0,Zt.receiveShadow=!0,G.add(Zt);const le=ce(tt+.6,.5,mt+.6,15984328);le.position.y=ft+.2,G.add(le);const ee=[...T.id].reduce((de,fn)=>de+fn.charCodeAt(0),7);ZS(G,{w:tt,h:ft,d:mt,kind:et.kind,seed:ee,mat:He})}c(K,ct,tt,mt)}if(ft===0&&T.facade){const ot=ir,Ct=5,Zt=ir*cl,le=Ka("/emy-world-3d/"+T.facade);le.wrapS=le.wrapT=gi,le.repeat.set(.94,1-yl-rr),le.offset.set(.03,rr);const ee=ct>0?Math.PI:0,de=new Vt;de.position.set(K,.12,ct-Math.sign(ct)*(mt/2+3.2)),de.rotation.y=ee,i.add(de);const fn=T0().clone();fn.needsUpdate=!0,fn.wrapS=fn.wrapT=Je,fn.repeat.set(Math.max(1,Ct/9),Math.max(1,ot/9));const nn=new Yt({color:15786178,map:fn,roughness:.95}),ti=He(10125148),Ye=new p(new B(Zt,ot,Ct),[nn,nn,ti,nn,nn,nn]);Ye.position.y=ot/2,Ye.castShadow=!0,Ye.receiveShadow=!0,de.add(Ye);const pn=new p(new Ee(Zt*1.16,ot*1.16),new Rt({map:le,toneMapped:!1}));pn.position.set(0,ot/2,Ct/2+.01),de.add(pn),[-1,1].forEach(Be=>{for(let Le=.7;Le<ot-.3;Le+=1.3){const D=ce(.26,1.05,.28,14271131);D.position.set(Be*(Zt/2-.04),Le,Ct/2-.14),de.add(D)}});const qn=ce(Zt+.1,.16,Ct+.1,14271648);qn.position.y=ot+.08,de.add(qn);const ji=ce(Zt+.06,.18,Ct+.06,9137997);ji.position.y=ot+.25,de.add(ji);const Ve=ce(Zt+.5,.16,1,14469540);Ve.position.set(0,.08,Ct/2+.5),de.add(Ve);const zn=1.15,Oe=2.15,ai=14205856,Pe=ce(zn,Oe,.26,2365970);Pe.position.set(0,Oe/2,Ct/2+.02),de.add(Pe),[-1,1].forEach(Be=>{const Le=ce(.14,Oe+.12,.34,ai);Le.position.set(Be*(zn/2+.07),(Oe+.12)/2,Ct/2+.05),de.add(Le)});const Ie=ce(zn+.42,.2,.38,ai);Ie.position.set(0,Oe+.22,Ct/2+.05),de.add(Ie),c(de.position.x,de.position.z,Zt,Ct)}if(!It){const ot=Math.min(tt*.2,2.6),Ct=B1(T.name,ot,ot*.26);Ct.position.set(0,ft>0?Math.min(ft*.62,ft-1.6):2.2,mt/2+.22),G.add(Ct);const Zt=ce(ot+.3,ot*.26+.3,.12,ss.ink);Zt.position.set(0,Ct.position.y,mt/2+.06),G.add(Zt),ft===0&&[-1,1].forEach(le=>{const ee=ce(.1,Ct.position.y,.1,9071172);ee.position.set(le*(ot/2-.08),Ct.position.y/2,mt/2+.2),G.add(ee)})}if(!It||et.kind==="villa")switch(et.kind){case"cinema":{const ot=ce(tt*.8,2.2,1.2,ss.ink);ot.position.set(0,3.4,mt/2+.7),G.add(ot);const Ct=B1(T.name,Math.min(tt*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Ct.position.set(0,3.4,mt/2+1.32),G.add(Ct);for(let le=0;le<4;le++){const ee=ce(tt*.16,.12,1.6,le%2?ss.cream:ss.rose);ee.position.set(-tt*.28+le*tt*.19,2.1,mt/2+1),G.add(ee)}const Zt=ce(3.4,2.4,.2,3811908);Zt.position.set(0,1.2,mt/2+.08),G.add(Zt);break}case"museum":{for(let ot=0;ot<4;ot++){const Ct=ce(tt*.9-ot*1.6,.3,1.4,15786950);Ct.position.set(0,.15+ot*.3,mt/2+1.6-ot*1.2),G.add(Ct)}for(let ot=0;ot<6;ot++){const Ct=new p(new Z(.45,.5,ft*.8,10),He(15918794));Ct.position.set(-tt*.36+ot*(tt*.72)/5,ft*.4,mt/2+.9),G.add(Ct)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Ct,Zt],le)=>{const ee=new p(new hn(Ct,Zt,4),He(14469020));ee.rotation.y=Math.PI/4,ee.position.set(-12+le*13,Zt/2,-4+le*3),G.add(ee)});break}case"mosque":{const ot=new p(new Ht(4.4,16,10,0,Math.PI*2,0,Math.PI/2),He(15326400));ot.position.set(0,ft,0),G.add(ot);const Ct=new p(new hn(.25,1.6,8),He(ss.gold));Ct.position.set(0,ft+4.7,0),G.add(Ct),[-1,1].forEach(Zt=>{const le=new p(new Z(.55,.75,16,8),He(15524036));le.position.set(Zt*(tt/2+1.2),8,mt/2-1),G.add(le);const ee=new p(new hn(.8,1.8,8),He(ss.gold));ee.position.set(Zt*(tt/2+1.2),16.8,mt/2-1),G.add(ee)});break}case"arches":{for(let ot=0;ot<5;ot++){const Ct=ce(1,ft*.7,1,15918794);Ct.position.set(-tt*.36+ot*(tt*.72)/4,ft*.35,mt/2+1),G.add(Ct)}break}case"cairoTower":{const ot=new p(new Z(2.2,3.2,40,12),He(15129021));ot.position.y=20,G.add(ot);const Ct=new p(new Z(4.4,3.4,3.2,12),He(15787208));Ct.position.y=33,G.add(Ct);const Zt=new p(new Z(.6,1.2,8,8),He(ss.gold));Zt.position.y=39,G.add(Zt);break}case"warehouse":{for(let ot=0;ot<3;ot++){const Ct=new p(new Z(.55,.55,1.2,10),He([14048384,7317718,16767370][ot]));Ct.position.set(-3+ot*2.2,.6,mt/2+2.2),G.add(Ct)}break}case"villa":{const ot=et.setback||0,Ct=mt/2+ot,Zt=14207400,le=15260864,ee=1.15,de=ce(tt-.8,.12,ot-.6,Zt);de.position.set(0,.06,mt/2+ot/2),G.add(de);const fn=ce(3.2,.14,ot-.4,le);fn.position.set(0,.08,mt/2+ot/2),G.add(fn);const nn=2.4,ti=(tt-2*nn)/2;[-1,1].forEach(Ve=>{const zn=ce(ti,ee,.45,le);zn.position.set(Ve*(nn+ti/2),ee/2,Ct-.3),G.add(zn);const Oe=ce(ti+.16,.14,.62,14470575);Oe.position.set(Ve*(nn+ti/2),ee+.07,Ct-.3),G.add(Oe);const ai=A(Ve*(nn+ti/2),Ct-.3);c(ai.x,ai.z,ti,.5);const Pe=ce(.9,2.7,.9,le);Pe.position.set(Ve*nn,1.35,Ct-.3),G.add(Pe);const Ie=ce(1.1,.16,1.1,14470575);Ie.position.set(Ve*nn,2.76,Ct-.3),G.add(Ie);const Be=new p(new Ht(.22,10,8),He(15128762));Be.position.set(Ve*nn,3,Ct-.3),G.add(Be);const Le=A(Ve*nn,Ct-.3);c(Le.x,Le.z,1,1);const D=new Vt;D.position.set(Ve*nn,0,Ct-.35),D.rotation.y=Ve*1.15;for(let Y=0;Y<5;Y++){const Mt=ce(.05,2.1,.05,2828848);Mt.position.set(Ve*(.25+Y*.32),1.1,0),D.add(Mt)}[.25,2.05].forEach(Y=>{const Mt=ce(1.7,.06,.05,2828848);Mt.position.set(Ve*1.05,Y,0),D.add(Mt)}),G.add(D);const V=ce(.45,1.7,ot,le);V.position.set(Ve*(tt/2-.25),.85,mt/2+ot/2),G.add(V);const j=ce(.6,.14,ot,14470575);j.position.set(Ve*(tt/2-.25),1.75,mt/2+ot/2),G.add(j);const it=A(Ve*(tt/2-.25),mt/2+ot/2);c(it.x,it.z,.55,ot)});const Ye=new Vt;Ye.position.set(6.6,0,mt/2+ot*.55);const pn=ce(6.2,.1,4,6271186,{roughness:.15,metalness:.15});pn.position.y=.05,Ye.add(pn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Ve,zn,Oe,ai])=>{const Pe=ce(Oe,.34,ai,14997434);Pe.position.set(Ve,.17,zn),Ye.add(Pe)}),G.add(Ye);const qn=A(6.6,mt/2+ot*.55);c(qn.x,qn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Ve,zn])=>{const Oe=A(Ve,mt/2+ot*zn);St(Oe.x,Oe.z,5)});const ji=new p(new Ht(.18,10,8),He(16769968,{emissive:16757575,emissiveIntensity:1.2}));ji.position.set(2.6,2.9,mt/2+.3),G.add(ji);break}case"cafe":{const ot=ce(tt*.9,.2,2.4,ss.rose);ot.position.set(0,3.2,mt/2+1.1),G.add(ot);for(let Ct=0;Ct<3;Ct++){const Zt=new p(new Z(.55,.55,.1,12),He(16182488));Zt.position.set(-3.2+Ct*3.2,.85,mt/2+2.6),G.add(Zt);const le=new p(new Z(.08,.08,.85,6),He(7034176));le.position.set(-3.2+Ct*3.2,.42,mt/2+2.6),G.add(le)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const ot=He(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Ct,Zt,le,ee])=>{const de=new p(new B(le||.4,1.2,ee||.4),ot);de.position.set(Ct,.6,Zt),G.add(de)});break}case"gas":{const ot=ce(12,.5,8,15918794);ot.position.set(0,4.6,0),G.add(ot),[-3,3].forEach(Ct=>{const Zt=ce(.9,1.8,.6,14048384);Zt.position.set(Ct,.9,0),G.add(Zt)});break}case"garden":{const ot=new p(new On(2.6,.25,6,16,Math.PI),He(ss.rose));ot.position.set(0,2.6,0),G.add(ot);for(let Ct=0;Ct<4;Ct++){const Zt=ce(.8,.1,.8,16182488);Zt.position.set(-6+Ct*4,.55,5),G.add(Zt)}break}case"hall":{const ot=new p(new Z(6,6,tt*.9,16,1,!0,0,Math.PI),He(15260864,{side:xe}));ot.rotation.z=Math.PI/2,ot.position.set(0,ft*.8,0),G.add(ot);break}}const ht=A(0,mt/2+2.5),Et={x:ht.x,z:ht.z};o.set(T.id,{place:T,center:{x:K,z:ct},entrance:Et,group:G})}const I=b-v+26+54*2,P=(v+b)/2,S=P1().clone();S.needsUpdate=!0,S.wrapS=S.wrapT=Je,S.repeat.set(I/4,l*2/4);const g=new p(new B(I,.12,l*2),new Yt({color:10129539,map:S,roughness:1}));g.position.set(P,0,0),g.receiveShadow=!0,i.add(g),s.push({minX:P-I/2,maxX:P+I/2,minZ:-l,maxZ:l,h:.06});const w=1.15;[-1,1].forEach(T=>{const et=[];for(let ct=P-I/2;ct<P+I/2;ct+=w+.06){const gt=new B(w,.2,.36);gt.translate(ct+w/2,.1,T*(l+.18)),et.push(gt)}const Q=Nl(et,!1),K=new p(Q,He(13616038));K.receiveShadow=!0,K.castShadow=!0,i.add(K)});const U=new Map;function L(T,et,Q,K){const ct=T.uuid+"|"+et+"|"+Q+"|"+K;let gt=U.get(ct);return gt||(gt=T.clone(),gt.needsUpdate=!0,gt.wrapS=Je,gt.wrapT=gi,gt.repeat.set(et,Q),gt.offset.set(0,K),U.set(ct,gt)),gt}const N=new Map;function z(T,et){let Q=N.get(T);Q||(Q={done:!1,subs:[],tex:null},N.set(T,Q),Ka(T,K=>{Q.tex=K,Q.done=!0,Q.subs.forEach(ct=>ct(K)),Q.subs.length=0})),Q.done?et(Q.tex):Q.subs.push(et)}const k=Fo.filter(T=>T.facade&&N1[T.id]);[1,-1].forEach(T=>{let et=T>0?b+h:v-h;for(let Q=0;Q<15;Q++){const K=8+Q*7%6,ct=8+Q*5%9+Q%4*2,gt=10+Q*3%5;[-1,1].forEach(bt=>{const O=et+T*K/2,A=bt*(l+d+gt/2+Q%3*1.4),G=new Vt;G.position.set(O,.12,A),G.rotation.y=bt>0?Math.PI:0,i.add(G);const ut=k[(Q*5+(bt>0?3:0)+(T>0?7:0))%k.length],yt="/emy-world-3d/"+ut.facade,_t="/emy-world-3d/art/storeys/g_"+ut.id+".webp",Gt=[16777215,16182492,15391942,16643302,15720909,15918290],Bt=Gt[(Q+(bt>0?2:0)+(T>0?4:0))%Gt.length],mt=Math.min(ir,Math.max(2.6,ct-2.2)),fe=D1*U1,Lt=Math.max(1,Math.min(3,Math.round((ct-mt)/fe))),wt=Lt*fe,ft=mt+wt,It=mt*cl,At=He(10125148),Jt=[{i:0,w:gt},{i:1,w:gt},{i:4,w:K},{i:5,w:K}],qt=[At,At,At,At,At,At],pe=[At,At,At,At,At,At];Jt.forEach(tt=>{qt[tt.i]=new Rt({color:Bt,toneMapped:!1}),pe[tt.i]=new Rt({color:Bt,toneMapped:!1})});const $=new p(new B(K,mt,gt),qt);if($.position.y=mt/2,G.add($),wt>.4){const tt=new p(new B(K,wt,gt),pe);tt.position.y=mt+wt/2,G.add(tt)}z(yt,tt=>{Jt.forEach(ht=>{const Et=qt[ht.i];Et.map=L(tt,Math.max(1,Math.round(ht.w/It)),1-yl-rr,rr),Et.needsUpdate=!0})}),z(_t,tt=>{Jt.forEach(ht=>{const Et=pe[ht.i];Et.map=L(tt,Math.max(1,Math.round(ht.w/(fe*.8))),Lt,0),Et.needsUpdate=!0})});const Dt=ce(K+.4,.42,gt+.4,11047290);Dt.position.set(O,ft+.21,A),i.add(Dt),c(O,A,K,gt)}),et+=T*(K+h)}});const J=9071172,X=7032625;function at(T,et,Q=.62,K=0){const ct=new Vt,gt=ce(Q,Q,Q,J);gt.position.y=Q/2,ct.add(gt),[-1,1].forEach(O=>{const A=ce(Q*.08,Q*.9,Q*1.02,X);A.position.set(O*Q*.32,Q/2,0),ct.add(A)});const bt=ce(Q*1.02,Q*.08,Q*1.02,X);return bt.position.y=Q*.96,ct.add(bt),ct.position.set(T,.12,et),ct.rotation.y=K,i.add(ct),c(T,et,Q,Q),ct}function pt(T,et,Q){const K=new Vt,ct=ce(1.7,.09,.46,J);ct.position.y=.45,K.add(ct);const gt=ce(1.7,.42,.08,J);return gt.position.set(0,.72,-.19),K.add(gt),[-.72,.72].forEach(bt=>{const O=ce(.1,.45,.42,X);O.position.set(bt,.22,0),K.add(O)}),K.position.set(T,.12,et),K.rotation.y=Q,i.add(K),c(T,et,1.7,.6),K}function rt(T,et,Q){const K=new Vt,ct=ce(2,.16,1.1,J);ct.position.y=.78,K.add(ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([bt,O])=>{const A=ce(.08,.34,.08,X);A.position.set(bt*.92,.98,O*.48),K.add(A)}),[-.72,.72].forEach(bt=>{const O=new p(new Z(.42,.42,.1,14),He(4863268));O.rotation.z=Math.PI/2,O.position.set(bt,.42,.6),K.add(O)});const gt=ce(.08,.08,1.5,X);return gt.position.set(0,.62,-1.2),gt.rotation.x=-.16,K.add(gt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([bt,O],A)=>{const G=new p(new Ht(.24,10,8),He(A%2?13215864:14205850));G.scale.set(1,.8,.9),G.position.set(bt,.98,O),K.add(G)}),K.position.set(T,.12,et),K.rotation.y=Q,i.add(K),c(T,et,2,1.2),K}function St(T,et,Q=4.4){const K=new Vt,ct=new p(new Z(.13,.2,Q*.55,8),He(8018490));ct.position.y=Q*.28,K.add(ct);const gt=He(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([bt,O,A,G])=>{const ut=new p(new Ht(1*G,10,8),gt);ut.position.set(bt,Q*O,A),ut.scale.set(1.1,.9,1.1),K.add(ut)}),K.position.set(T,.12,et),i.add(K),c(T,et,.5,.5),K}const zt=(T,et,Q=2.4)=>{let K=T;for(let ct=0;ct<12;ct++){const gt=M.find(bt=>bt.side===et&&Math.abs(bt.x-K)<(bt.gap||Q));if(!gt)break;K=gt.x+(gt.gap||Q)}return K},lt=14,xt=Math.ceil((P-I/2+6)/lt)*lt;for(let T=xt;T<P+I/2-6;T+=lt)[-1,1].forEach(et=>{const Q=lb(),K=et*(l+.75);Q.position.set(zt(T+(et>0?0:lt/2),et),.12,K),i.add(Q),c(Q.position.x,K,.5,.5)});for(let T=xt-5;T<P+I/2-8;T+=27)[-1,1].forEach(et=>{const Q=cb(5.2),K=et*(l+.9);Q.position.set(zt(T+(et>0?9:0),et),.12,K),i.add(Q),c(Q.position.x,K,.6,.6)});const Ut=l+1,Ft=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[T,et,Q,K]of Ft){const ct=Q*Ut,gt=zt(et,Q);T==="crate"?at(gt,ct,.6,K):T==="bench"?pt(gt,ct,Q>0?Math.PI:0):T==="cart"?rt(gt,ct,Q>0?Math.PI:0):St(gt,ct,K)}const te=(T,et)=>{let Q=0;for(const K of s)T>K.minX&&T<K.maxX&&et>K.minZ&&et<K.maxZ&&(Q=Math.max(Q,K.h));return Q};i.updateMatrixWorld(!0);const Qt=new Map;i.traverse(T=>{if(!T.isMesh||!T.geometry||T.userData.dynamic)return;const et=T.material;if(!et||Array.isArray(et)||et.transparent||et.uniforms||et.map||!T.geometry.getAttribute("uv")||!T.geometry.getAttribute("normal"))return;Qt.has(et.uuid)||Qt.set(et.uuid,{mat:et,geos:[],meshes:[]});const Q=Qt.get(et.uuid),K=T.geometry.clone();K.applyMatrix4(T.matrixWorld),Q.geos.push(K),Q.meshes.push(T)});let Pt=0,Nt=0;Qt.forEach(({mat:T,geos:et,meshes:Q})=>{if(et.length<2){et.forEach(gt=>gt.dispose());return}const K=Nl(et,!1);if(!K){et.forEach(gt=>gt.dispose());return}et.forEach(gt=>gt.dispose());const ct=new p(K,T);ct.castShadow=!0,ct.receiveShadow=!0,ct.name="merged-static",i.add(ct),Q.forEach(gt=>{gt.parent&&gt.parent.remove(gt)}),Pt+=Q.length,Nt+=Q.length-1}),i.userData.mergeReport={mergedMeshes:Pt,savedCalls:Nt};const dt=T=>r.forEach(et=>et(T));return Ml===0&&Kh(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:te,update:dt,ready:ab}}const z1={skin:15779488,hair:7161134};function ni(i,t={}){return new Yt({color:i,roughness:.85,metalness:0,...t})}function hb(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new an(t);return o.wrapS=o.wrapT=Je,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Zs(i,t,e,n,s){const o=new Vt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Zn(i,t,e,n=0,s=0,o=0){const r=new p(t,e);return r.position.set(s,n,o),i.add(r),r}function H2(i={}){const{height:t=1,skin:e=z1.skin,hair:n=z1.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Vt,h=new Vt;h.name="body",d.add(h);const u=ni(e,{roughness:.72}),f=ni(n,{roughness:.9}),x=hb(3),y=ni(s,{roughness:.92,map:x}),m=ni(o,{roughness:.92,map:x}),_=ni(r,{roughness:.6}),M=ni(new ne(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),v=ni(new ne(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),b=Zs(h,"hips",0,.62,0),F=Zs(b,"torso",0,0,0),R=new p(new Z(.08,.076,.12,16),y);R.position.y=.06,F.add(R);const I=new p(new Z(.104,.08,.19,16),y);I.position.y=.195,I.scale.set(1,1,.7),F.add(I);for(const wt of[1,-1]){const ft=new p(new Ht(.03,12,10),y);ft.position.set(.088*wt,.262,0),ft.scale.set(1.1,.75,.85),F.add(ft)}const P=new p(new Z(.04,.055,.045,14),y);P.position.y=.286,F.add(P);const S=new p(new On(.041,.007,6,16),M);S.position.y=.306,S.rotation.x=Math.PI/2,F.add(S);const g=new p(new B(.012,.1,.008),M);g.position.set(0,.225,.07),F.add(g);const w=ni(3090982,{roughness:.4});for(let wt=0;wt<3;wt++){const ft=new p(new Ht(.0055,10,8),w);ft.position.set(0,.19+wt*.033,.075),ft.scale.set(1,1,.55),F.add(ft)}const U=new p(new Z(.085,.082,.026,16),M);if(U.position.y=.004,F.add(U),c){const wt=new Z(.084,.168,.27,40,6,!0),ft=wt.attributes.position;for(let qt=0;qt<ft.count;qt++){const pe=ft.getX(qt),$=ft.getY(qt),Dt=ft.getZ(qt),tt=Math.atan2(Dt,pe),ht=(.135-$)/.27,Et=1+.045*Math.sin(tt*11)*ht+.02*Math.sin(tt*23)*ht;ft.setX(qt,pe*Et),ft.setZ(qt,Dt*Et),ft.setY(qt,$-.012*ht*ht)}wt.computeVertexNormals();const It=new p(wt,m);It.position.y=-.115,It.material.side=xe,b.add(It);const At=new p(new Z(.099,.096,.04,28),v);At.position.y=.014,b.add(At);const Jt=new p(new On(.169,.006,6,28),v);Jt.rotation.x=Math.PI/2,Jt.position.y=-.252,b.add(Jt)}else{const wt=new p(new Z(.079,.098,.17,14),m);wt.position.y=-.072,b.add(wt)}const L=Zs(F,"neck",0,.3,0);Zn(L,new Z(.026,.03,.055,10),u,.018);const N=Zs(L,"head",0,.055,0),z=.075,k=z*.9;Zn(N,new Ht(z,22,18),u,k).scale.set(.9,1.06,.94);const X=Math.PI/2,at=1.5,pt=new p(new Ht(z*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);pt.position.y=k+.001,pt.scale.set(.94,1.06,.97),N.add(pt);const rt=new p(new Ht(z*1.045,30,20,X+at/2,Math.PI*2-at,Math.PI*.26,Math.PI*.2),f);rt.position.y=k+.001,rt.scale.set(.94,1.06,.97),N.add(rt);const St=new p(new Ht(z*1.045,30,20,X+at/2,Math.PI*2-at,Math.PI*.4,Math.PI*.46),f);St.position.y=k,St.scale.set(.94,1.06,.97),N.add(St);const zt=new p(new Ht(z*.86,26,16),f);zt.position.set(0,k+.029,.02),zt.scale.set(1.06,.4,1),zt.rotation.x=-.22,N.add(zt);for(const wt of[1,-1]){const ft=new p(new Ht(.016,8,6),u);ft.position.set(.07*wt,k-.004,-.004),ft.scale.set(.5,1,.8),N.add(ft)}if(c){const wt=Math.PI*(.72+l*2.2),ft=new p(new Ht(z*.99,30,24,X+at/2,Math.PI*2-at,0,wt),f);ft.position.set(0,k-.004,-.01),ft.scale.set(1,1.42,1.03),ft.material.side=xe,N.add(ft)}const lt=(wt,ft)=>{const It=wt/.0675,At=(ft-k)/.0795;return .0705*Math.sqrt(Math.max(.02,1-It*It-At*At))},xt=ni(16183783,{roughness:.26}),Ut=ni(4861724,{roughness:.22}),Ft=ni(1707784,{roughness:.18}),te=ni(16776696,{roughness:.08}),Qt=ni(2824720,{roughness:.5}),Pt=ni(new ne(e).multiplyScalar(.9).getHex(),{roughness:.6}),Nt=ni(new ne(e).multiplyScalar(.46).getHex(),{roughness:.65}),dt=ni(new ne(e).multiplyScalar(.84).getHex(),{roughness:.8}),T=k+.009,et=.027;for(const wt of[1,-1]){const ft=et*wt,It=lt(et,T)-.0075;Zn(N,new Ht(.0185,14,10),dt,T+.001,ft,It-.006).scale.set(1.05,.86,.5),Zn(N,new Ht(.0155,16,12),xt,T,ft,It).scale.set(1,.86,.56),Zn(N,new Ht(.009,14,12),Ut,T-4e-4,ft,It+.0145).scale.set(1,1,.35),Zn(N,new Ht(.005,12,10),Ft,T-4e-4,ft,It+.017).scale.set(1,1,.3),Zn(N,new Ht(.0022,8,8),te,T+.004,ft-.003,It+.0182).scale.set(1,1,.6);const Dt=Zn(N,new Ht(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,T+.0016,ft,It+.0012);Dt.scale.set(1.08,.92,.74),Dt.rotation.x=-.44,Zn(N,new Ht(.0135,12,10),dt,T+.0135,ft,It+.002).scale.set(1.15,.34,.42);const ht=Zn(N,new On(.0138,.0019,5,14,Math.PI*.95),Qt,T+.0092,ft,It+.0062);ht.rotation.z=Math.PI*.04;const Et=Zn(N,new On(.0114,.0024,5,12,Math.PI*.62),Qt,T+.0182,ft,It+.0015);Et.scale.set(1.25,1,.55),Et.rotation.z=Math.PI*.19}const Q=lt(0,k+.002);Zn(N,new $i(.0055,.02,3,8),u,k-.004,0,Q-.001).scale.set(.9,1,.8),Zn(N,new Ht(.0066,14,12),u,k-.0155,0,Q+.0025).scale.set(1.3,.52,.85),Zn(N,new Ht(.0072,10,8),dt,k-.0225,0,Q+.001).scale.set(1.15,.4,.6);const bt=k-.0335,O=lt(0,bt)-.001;Zn(N,new Ht(.0105,14,12),Pt,bt+.0022,0,O+.001).scale.set(1.36,.21,.28),Zn(N,new Ht(.0105,14,12),Pt,bt-.0026,0,O+.0015).scale.set(1.24,.26,.3),Zn(N,new B(.03,.0034,.005),Nt,bt,0,O+.0026);for(const wt of[1,-1])Zn(N,new Ht(.0037,8,8),Nt,bt+.0016,.0148*wt,O+.0015).scale.set(1,.7,.6);function ut(wt){const ft=wt==="L"?1:-1,It=Zs(F,`shoulder${wt}`,.086*ft,.252,0);It.rotation.z=.13*ft;const At=new p(new Ht(.032,16,12),y);At.position.set(0,.004,0),At.scale.set(1.15,.95,1.05),It.add(At);const Jt=new p(new $i(.028,.085,3,10),y);Jt.position.y=-.062,It.add(Jt);const qt=new p(new Z(.0315,.0305,.028,14),M);qt.position.y=-.114,It.add(qt);const pe=Zs(It,`elbow${wt}`,0,-.126,0);pe.rotation.x=.16;const $=new p(new $i(.0235,.105,3,10),u);$.position.y=-.078,pe.add($);const Dt=new Vt;Dt.name=`hand${wt}`,Dt.position.y=-.152;const tt=new p(new $i(.0195,.03,3,10),u);tt.position.y=-.014,tt.scale.set(1.05,1,.66),Dt.add(tt);for(let Et=0;Et<4;Et++){const ot=new p(new $i(.0062,.032,2,6),u);ot.position.set(-.0125+Et*.0086,-.05,.001),ot.rotation.z=(Et-1.5)*.06,ot.rotation.x=.1,Dt.add(ot)}const ht=new p(new $i(.0072,.024,2,6),u);return ht.position.set(.02,-.026,.007),ht.rotation.z=-.95,Dt.add(ht),pe.add(Dt),{shoulder:It,elbow:pe}}ut("L"),ut("R");function yt(wt){const ft=wt==="L"?1:-1,It=Zs(b,`hip${wt}`,.046*ft,-.02,0),At=new p(new $i(.04,.2,3,9),c?u:m);if(At.position.y=-.12,It.add(At),!c){const Dt=new p(new Z(.038,.036,.02,12),v);Dt.position.y=-.255,It.add(Dt)}const Jt=Zs(It,`knee${wt}`,0,-.28,0),qt=new p(new $i(.032,.2,3,9),u);qt.position.y=-.11,Jt.add(qt);const pe=Zs(Jt,`ankle${wt}`,0,-.28,0),$=new p(new B(.07,.045,.125),_);return $.position.set(0,-.014,.028),pe.add($),{hip:It,knee:Jt,ankle:pe}}if(yt("L"),yt("R"),a){const wt=ni(a,{roughness:.7}),ft=new B(.036,.36,.018),It=new p(ft,wt);It.position.set(.046,.148,.061),It.rotation.z=-.6,It.rotation.x=.04,F.add(It);const At=new p(ft,wt);At.position.set(.046,.148,-.061),At.rotation.z=.6,At.rotation.x=-.04,F.add(At);const Jt=new p(new B(.036,.022,.15),wt);Jt.position.set(-.057,.297,0),Jt.rotation.z=.06,F.add(Jt);const qt=new p(new B(.15,.13,.07),wt);qt.position.set(.155,-.055,-.015),qt.rotation.z=-.08,b.add(qt);const pe=new p(new B(.155,.045,.075),wt);pe.position.set(.155,.008,-.015),pe.rotation.z=-.08,b.add(pe)}const _t=new p(new Xn(.34,18),new Rt({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));_t.rotation.x=-Math.PI/2,_t.position.y=.015,d.add(_t),d.scale.setScalar(t);const Gt=new GS(h),Bt=ub(),mt={idle:Gt.clipAction(Bt.idle),walk:Gt.clipAction(Bt.walk),run:Gt.clipAction(Bt.run)};mt.idle.play();let fe="idle";function Lt(wt,ft=.18){if(fe===wt)return;const It=mt[wt];if(!It)return;const At=mt[fe];It.reset(),It.setEffectiveWeight(1),It.play(),At&&At.crossFadeTo(It,ft,!1),fe=wt}return{root:d,mixer:Gt,actions:mt,play:Lt,get current(){return fe},shadow:_t}}function ze(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new fc(`${i}.${t}`,e,s)}function ub(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],y=new oc("walk",.95,[ze("hipL","rotation[x]",t,n),ze("hipR","rotation[x]",t,s),ze("kneeL","rotation[x]",t,o),ze("kneeR","rotation[x]",t,r),ze("ankleL","rotation[x]",t,a),ze("ankleR","rotation[x]",t,c),ze("shoulderL","rotation[x]",t,l),ze("shoulderR","rotation[x]",t,d),ze("elbowL","rotation[x]",t,h),ze("elbowR","rotation[x]",t,u),ze("hips","position[y]",t,f),ze("hips","rotation[z]",t,x),ze("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),ze("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),ze("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),m=new oc("run",.62,[ze("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),ze("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),ze("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),ze("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),ze("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),ze("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),ze("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),ze("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),ze("hips","position[y]",i,[.6,.65,.6,.65,.6]),ze("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),ze("torso","rotation[z]",i,[.07,0,-.07,0,.07]),ze("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),_=new oc("idle",3.6,[ze("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),ze("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),ze("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:y,run:m,idle:_}}function Di(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Yt({color:11969670,roughness:.95}),d=new Yt({color:9075296,roughness:.95});[-1,1].forEach(P=>{const S=new p(new B(.34,c,.42),d);S.position.set(P*(e/2+.17),c/2,o),i.add(S)});const h=new p(new B(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new Yt({color:13812644,roughness:.9});[-1,1].forEach(P=>{const S=new p(new B(.26,c+.3,.16),u);S.position.set(P*(e/2+.55),(c+.3)/2,o+.26),i.add(S)});const f=new p(new B(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const x=new p(new B(a,.2,r+.4),new Yt({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const y=new p(new B(e+.3,.06,.24),d);y.position.set(0,.03,o+.1),i.add(y),[-1,1].forEach(P=>{const S=new p(new B(.3,c,r),l);S.position.set(P*(a/2),c/2,o+r/2),i.add(S)});const m=new p(new B(a,c,.3),l);m.position.set(0,c/2,o+r),i.add(m);const _=new p(new B(a,.25,r),d);_.position.set(0,c,o+r/2),i.add(_);const M=Math.min(a-1.2,3),v=new p(new Ee(M,2.4),new Rt({color:13218956,side:xe}));v.position.set(0,c*.5,o+r-.22),i.add(v);const b=new p(new B(.06,2.4,.05),u);b.position.set(0,c*.5,o+r-.21),i.add(b);const F=new p(new B(M+.3,.12,.24),d);F.position.set(0,c*.5-1.26,o+r-.3),i.add(F);const R=new p(new B(e+1,4.2,.3),l);R.position.set(0,c+2.1,o+.06),i.add(R);const I=new ge(16768168,1.2,11,1.6);I.position.set(0,c*.7,o+r*.55),i.add(I)}const Ti=18,Pn=17,In=6;function Ae(i,t={}){return new Yt({color:i,roughness:.9,metalness:.02,...t})}let Mo=null;function fb(){if(Mo)return Mo;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return Mo=new an(i),Mo.colorSpace=ye,Mo.wrapS=Mo.wrapT=Je,Mo.repeat.set(3,3),Mo}function ll(i,t,e){const n=new Vt;n.position.set(i,0,t);const s=new p(new B(1.1,1,1.1),Ae(14998472));s.position.y=.5,n.add(s);const o=new p(new B(1.2,.06,1.2),Ae(13352870));o.position.y=1.03,n.add(o);const r=new p(new B(1.04,1,1.04),new Yt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new p(new B(1.08,.05,1.08),Ae(9075298));if(a.position.y=2.07,n.add(a),e){const c=new p(new B(.62,.02,.62),Ae(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function pb(){const i=new Vt,t=new p(new Z(.14,.1,.34,12),Ae(11822394));t.position.y=.17,i.add(t);const e=new p(new Z(.07,.12,.12,12),Ae(11033138));return e.position.y=.38,i.add(e),i}function mb(){const i=new Vt,t=new p(new Z(.11,.15,.36,8),Ae(3095108));t.position.y=.18,i.add(t);const e=new p(new Ht(.1,10,8),Ae(3819088));return e.position.y=.42,i.add(e),i}function gb(){const i=new Vt,t=new p(new Ht(.16,12,10),Ae(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function _b(){const i=new Vt,t=new p(new Z(.2,.12,.14,14),Ae(9071162));return t.position.y=.08,i.add(t),i}function k1(i,t,e,n){const s=new Vt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new p(new B(.9,1.1,.9),Ae(14208438));o.position.y=.55,s.add(o);const r=new p(new Z(.22,.3,1.1,10),Ae(e));r.position.y=1.65,s.add(r);const a=new p(new Ht(.2,12,10),Ae(e));return a.position.y=2.32,s.add(a),s}function xb(i){const t=new wi;t.background=new ne(2760984),t.fog=new Qn(2760984,34,70);const e={minX:-Ti/2+.6,maxX:Ti/2-.6,minZ:-Pn/2+.6,maxZ:Pn/2-.6},n=new p(new B(Ti,.2,Pn),new Yt({map:fb(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new p(new B(Ti,.24,Pn),Ae(7035464));s.position.y=In,t.add(s);for(let Pt=-2;Pt<=2;Pt++){const Nt=new p(new B(Ti,.34,.4),Ae(6048828));Nt.position.set(0,In-.2,Pt*3.4),t.add(Nt)}for(let Pt=-2;Pt<=2;Pt++){const Nt=new p(new B(.4,.3,Pn),Ae(6048828));Nt.position.set(Pt*3.6,In-.22,0),t.add(Nt)}const o=Ae(12364428),r=Ae(9402974),a=(Pt,Nt,dt,T,et,Q)=>{const K=new p(new B(Pt,Nt,dt),o);return K.position.set(T,et,Q),t.add(K),K};a(Ti,In,.3,0,In/2,-Pn/2),a(.3,In,Pn,-Ti/2,In/2,0),a(.3,In,Pn,Ti/2,In/2,0);const c=3;[[-10.5/2,0],[(Ti/2+c/2)/2,0]].forEach(([Pt])=>{a(Ti/2-c/2,In,.3,Pt,In/2,Pn/2)});const l=new p(new B(c,In-2.9,.3),o);l.position.set(0,In-(In-2.9)/2,Pn/2),t.add(l),Di(t,{D:Pn,doorW:3,H:In}),[[-Ti/2+.2,0],[Ti/2-.2,0]].forEach(([Pt])=>{const Nt=new p(new B(.12,.5,Pn),r);Nt.position.set(Pt,.25,0),t.add(Nt)});const d=new p(new B(Ti,.5,.12),r);d.position.set(0,.25,-Pn/2+.2),t.add(d);const h=new p(new B(Ti/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,Pn/2-.2),t.add(h);const u=h.clone();u.position.x=(Ti/2+c/2)/2,t.add(u);const f=3.4,x=f*(1200/960),y=.85+x/2;if(i.interior){const Pt=new pc().load("/emy-world-3d/"+i.interior);Pt.colorSpace=ye;const Nt=new p(new Ee(f,x),new Rt({map:Pt,toneMapped:!1}));Nt.position.set(0,y,-Pn/2+.19),t.add(Nt);const dt=Ae(3811868,{roughness:.6});[[0,x/2+.09,f+.36,.18],[0,-x/2-.09,f+.36,.18]].forEach(([et,Q,K,ct])=>{const gt=new p(new B(K,ct,.14),dt);gt.position.set(et,y+Q,-Pn/2+.22),t.add(gt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([et])=>{const Q=new p(new B(.18,x+.36,.14),dt);Q.position.set(et,y,-Pn/2+.22),t.add(Q)});const T=new p(new B(.7,.34,.05),Ae(2761504));T.position.set(f/2+.9,1.9,-Pn/2+.18),t.add(T)}t.add(ll(-6.4,-4.6,pb())),t.add(ll(-6.4,-1.2,mb())),t.add(ll(6.4,-4.6,gb())),t.add(ll(6.4,-1.2,_b())),t.add(k1(-5.2,3.4,4871520,.5)),t.add(k1(5.2,3.4,5917244,-.5));const m=new Vt;m.position.set(0,0,1.6);const _=Ae(7166526),M=Ae(9270344),v=Ae(13214812,{metalness:.45,roughness:.45}),b=new p(new B(1.4,.35,3),_);b.position.y=.18,m.add(b);const F=new p(new B(1.15,.85,2.7),M);F.position.y=.78,m.add(F);const R=new p(new B(1.24,.12,2.8),_);R.position.y=1.27,m.add(R);const I=new p(new B(1.06,.14,2.5),M);I.position.y=1.39,m.add(I),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Pt,Nt])=>{const dt=new p(new B(.1,.9,.1),v);dt.position.set(Pt,.8,Nt),m.add(dt)}),[.42,1.08].forEach(Pt=>{const Nt=new p(new B(1.19,.05,2.74),v);Nt.position.set(0,Pt,0),m.add(Nt)});const P=new p(new B(.86,.62,.06),v);P.position.set(0,1.1,-1.36),m.add(P),[-1,1].forEach(Pt=>{const Nt=new p(new B(.07,.03,.03),Ae(1776152));Nt.position.set(Pt*.08,1.16,-1.41),m.add(Nt);const dt=new p(new B(.09,.02,.03),Ae(2375790));dt.position.set(Pt*.08,1.2,-1.41),m.add(dt)});const S=new p(new B(.045,.1,.04),_);S.position.set(0,1.1,-1.41),m.add(S),t.add(m);const g=new Vt;g.position.set(0,0,-5.8);const w=new p(new Z(.55,.65,1.1,12),Ae(14208438));w.position.y=.55,g.add(w),g.scale.setScalar(1.4);const U=Ae(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),L=Ae(11041826,{metalness:.7,roughness:.4}),N=Ae(2375790,{metalness:.25,roughness:.65}),z=new p(new Z(.06,.08,.34,8),L);z.position.set(0,1.24,0),g.add(z);const k=new p(new B(.46,.54,.1),U);k.position.set(0,1.62,0),g.add(k);const J=new p(new B(.54,.26,.16),N);J.position.set(0,1.94,-.02),g.add(J);for(let Pt=0;Pt<4;Pt++){const Nt=new p(new B(.055,.26,.02),L);Nt.position.set(-.19+Pt*.125,1.94,.07),g.add(Nt)}[-1,1].forEach(Pt=>{const Nt=new p(new B(.11,.06,.04),Ae(1776152));Nt.position.set(Pt*.1,1.69,.06),g.add(Nt);const dt=new p(new B(.13,.03,.04),N);dt.position.set(Pt*.1,1.75,.06),g.add(dt)});const X=new p(new B(.07,.14,.07),L);X.position.set(0,1.6,.07),g.add(X);const at=new p(new B(.13,.03,.04),Ae(7031326));at.position.set(0,1.49,.06),g.add(at);const pt=new p(new B(.1,.16,.07),N);pt.position.set(0,1.38,.05),g.add(pt),t.add(g);const rt=Ae(3813416,{metalness:.5,roughness:.5}),St=Ae(8003368);for(let Pt=0;Pt<5;Pt++){const Nt=new p(new Z(.05,.06,.95,8),rt);Nt.position.set(-3.2+Pt*1.6,.47,-4.3),t.add(Nt);const dt=new p(new Ht(.08,8,6),Ae(13214812,{metalness:.6,roughness:.4}));if(dt.position.set(-3.2+Pt*1.6,.98,-4.3),t.add(dt),Pt<4){const T=new p(new Z(.03,.03,1.6,6),St);T.rotation.z=Math.PI/2,T.position.set(-3.2+Pt*1.6+.8,.86,-4.3),t.add(T)}}[-1,1].forEach(Pt=>{const Nt=new Vt;Nt.position.set(Pt*7.4,0,5.6);const dt=new p(new B(.6,.14,2.4),Ae(7031344));dt.position.y=.46,Nt.add(dt),[-.9,.9].forEach(T=>{const et=new p(new B(.5,.44,.16),Ae(4862752));et.position.set(0,.22,T),Nt.add(et)}),t.add(Nt)});const zt=new vi(16771532,6969930,1.15);t.add(zt),[-5.2,0,5.2].forEach(Pt=>{const Nt=new ge(16769720,26,20,2);Nt.position.set(0,In-.9,Pt),t.add(Nt);const dt=new p(new Z(.42,.3,.16,12),Ae(3813416));dt.position.set(0,In-.62,Pt),t.add(dt);const T=new p(new Ht(.16,10,8),Ae(16773328,{emissive:16767392,emissiveIntensity:1.8}));T.position.set(0,In-.78,Pt),t.add(T)});const lt=new bh(16770752,40,12,.62,.7,1.6);lt.position.set(0,In-.7,-4.6),lt.target.position.set(0,y,-Pn/2),t.add(lt),t.add(lt.target);const xt=new bh(16768160,34,10,.5,.75,1.6);xt.position.set(0,In-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Ut=new Vt;Ut.position.set(0,0,-4);const Ft=new p(new On(1,.07,8,26),Ae(16767370,{emissive:16767370,emissiveIntensity:.5}));Ft.rotation.x=-Math.PI/2,Ft.position.y=.05,Ut.add(Ft),t.add(Ut);let te=0;const Qt=Pt=>{te+=Pt,Ft.scale.setScalar(1+Math.sin(te*3)*.04),g.rotation.y=Math.sin(te*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:Pn/2-1.2,r:1.6},update:Qt}}const us=18,bn=22,hi=8.4;function Ks(i,t={}){return new Yt({color:i,roughness:.92,metalness:.02,...t})}let So=null;function wb(){if(So)return So;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return So=new an(i),So.colorSpace=ye,So.wrapS=So.wrapT=Je,So.repeat.set(2,3),So}function vb(i){const t=new wi;t.background=new ne(2759958),t.fog=new Qn(2759958,30,60),t.add(new Ji(16773336,.85));const e=new vi(16771528,6965812,.7);t.add(e);const n=new rs(16769712,.55);n.position.set(4,9,6),t.add(n);const s=Ks(13351060),o=Ks(10259050),r=Ks(5913126),a=Ks(13214812,{metalness:.5,roughness:.45}),c=new p(new B(us,.2,bn),o);c.position.y=-.1,t.add(c);const l=new p(new Ee(us-4.6,bn-4),new Yt({map:wb(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(z,k,J,X,at,pt)=>{const rt=new p(new B(X,at,pt),s);return rt.position.set(z,k,J),t.add(rt),rt};d(0,hi/2,-bn/2,us,hi,.4),d(-us/2,hi/2,0,.4,hi,bn),d(us/2,hi/2,0,.4,hi,bn);const h=3.4;[-1,1].forEach(z=>{d(z*(us/2+h/2)/2,hi/2,bn/2,us/2-h/2,hi,.4)}),d(0,hi-.5,bn/2,h,1,.4),Di(t,{D:bn,doorW:h,H:hi});const u=new p(new B(us,.3,bn),Ks(9271900));u.position.y=hi,t.add(u);for(let z=-4;z<=4;z++){const k=new p(new B(us-.6,.34,.5),r);k.position.set(0,hi-.3,z*2.4),t.add(k)}const f=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(z=>{const k=z*6.4;f.forEach(J=>{const X=new p(new B(.8,x,.8),s);X.position.set(k,x/2,J),t.add(X);const at=new p(new B(1.05,.22,1.05),o);at.position.set(k,x+.11,J),t.add(at)});for(let J=0;J<f.length-1;J++){const X=(f[J+1]-f[J])/2-.4,at=new p(new On(X,.22,8,14,Math.PI),s);at.position.set(k,x+.22,(f[J]+f[J+1])/2),at.rotation.y=Math.PI/2,t.add(at);const pt=new p(new B(.36,.5,X*2+.8),s);pt.position.set(k,x+X+.4,(f[J]+f[J+1])/2),t.add(pt)}});const y=new p(new B(2.2,3.6,.5),Ks(3099196));y.position.set(0,1.8,-bn/2+.3),t.add(y);const m=new p(new Xn(1.1,22,0,Math.PI),Ks(3099196));m.position.set(0,3.6,-bn/2+.52),t.add(m);const _=new p(new B(2.4,.18,.7),o);_.position.set(0,.09,-bn/2+.85),t.add(_);const M=new p(new B(.24,3.6,.3),a);M.position.set(-1.2,1.8,-bn/2+.5),t.add(M);const v=M.clone();v.position.x=1.2,t.add(v);const b=new p(new On(1.2,.13,8,16,Math.PI),a);b.position.set(0,3.6,-bn/2+.5),t.add(b);for(let z=0;z<3;z++){const k=new p(new B(1.9,.26,.7),r);k.position.set(3.1,.13+z*.26,-bn/2+1.2+z*.7),t.add(k)}const F=new p(new B(1.9,1.5,1.4),r);F.position.set(3.1,.78+.75,-bn/2+3.4),t.add(F);const R=new Yt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),I=[];[-6,0,6].forEach(z=>{const k=new p(new Z(.03,.03,2.2,6),Ks(3025444));k.position.set(0,hi-1.1,z),t.add(k);const J=new p(new Ht(.3,12,10),R);J.position.set(0,hi-2.5,z),J.scale.set(1,1.25,1),t.add(J);const X=new p(new Z(.16,.22,.18,8),Ks(9071162,{metalness:.6,roughness:.4}));X.position.set(0,hi-2.18,z),t.add(X),I.push(J)});const P=new ge(16761466,1.6,30,1.5);P.position.set(0,hi-2.6,0),t.add(P);const S=new ge(16766880,1.1,22,1.6);S.position.set(0,3.2,-bn/2+2.2),t.add(S);const g=new Vt;g.position.set(0,0,-bn/2+4.2);const w=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.55,side:xe}));w.rotation.x=-Math.PI/2,w.position.y=.06,g.add(w),t.add(g);const U={minX:-us/2+.7,maxX:us/2-.7,minZ:-bn/2+.7,maxZ:bn/2-.7};let L=0;const N=z=>{L+=z,w.scale.setScalar(1+Math.sin(L*2.4)*.05),I.forEach((k,J)=>{k.material.emissiveIntensity=1+Math.sin(L*1.7+J)*.12})};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-bn/2+4.2,r:2.4},door:{x:0,z:bn/2-1.4,r:1.8},update:N}}const Ui=15,Ni=28,Fi=10;function ns(i,t={}){return new Yt({color:i,roughness:.95,metalness:.02,...t})}let bo=null;function yb(){if(bo)return bo;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return bo=new an(i),bo.colorSpace=ye,bo.wrapS=bo.wrapT=Je,bo.repeat.set(3,2),bo}function Mb(i){const t=new wi;t.background=new ne(1905934),t.fog=new Qn(1905934,34,62),t.add(new Ji(16769976,.8));const e=new vi(16769200,4863520,.45);t.add(e);const n=new Yt({map:yb(),roughness:.95}),s=ns(11770478),o=ns(9271376),r=ns(4866104),a=new p(new B(Ui,.2,Ni),s);a.position.y=-.1,t.add(a);for(let g=0;g<7;g++){const w=new p(new B(Ui,.02,.06),o);w.position.set(0,.01,-Ni/2+2+g*4),t.add(w)}const c=(g,w,U,L,N,z)=>{const k=new p(new B(L,N,z),n);k.position.set(g,w,U),t.add(k)};c(0,Fi/2,-Ni/2,Ui,Fi,.6),c(-Ui/2,Fi/2,0,.6,Fi,Ni),c(Ui/2,Fi/2,0,.6,Fi,Ni);const l=3.2;[-1,1].forEach(g=>{c(g*(Ui/2+l/2)/2,Fi/2,Ni/2,Ui/2-l/2,Fi,.6)}),c(0,Fi-.6,Ni/2,l,1.2,.6);for(let g=0;g<4;g++){const w=g*.5;[-1,1].forEach(U=>{const L=new p(new B(.7,.5,Ni-.6),s);L.position.set(U*(Ui/2-.35-w),Fi-.25-g*.5,0),t.add(L);const N=new p(new B(.12,.1,Ni-.6),o);N.position.set(U*(Ui/2-.7-w),Fi-.5-g*.5,0),t.add(N)})}const d=new p(new B(Ui-4.4,.4,Ni-.6),ns(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,Fi-2.2,0),t.add(d);const h=new ge(16767400,1.1,28,1.4);h.position.set(0,Fi-4.6,2),t.add(h);const u=new p(new Xn(2,26),new Rt({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new bh(16773328,2.2,26,.55,.6,1.2);f.position.set(0,Fi-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const x=new Yt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),y=[];[-8,0,8].forEach(g=>{[-1,1].forEach(w=>{const U=new p(new Z(.34,.2,.34,10),ns(7033394,{metalness:.4}));U.position.set(w*5.4,1.1,g),t.add(U);const L=new p(new Z(.1,.14,1,8),ns(5915944));L.position.set(w*5.4,.5,g),t.add(L);const N=new p(new hn(.2,.5,8),x.clone());N.position.set(w*5.4,1.5,g),t.add(N),y.push(N)})}),[-6.5,0,6.5].forEach(g=>{[-1,1].forEach(w=>{const U=new p(new Z(.42,.48,5.4,10),s);U.position.set(w*4.4,2.7,g),t.add(U);const L=new p(new B(1.1,.3,1.1),o);L.position.set(w*4.4,.15,g),t.add(L)})}),[-5,5].forEach(g=>{const w=new ge(16764820,.9,20,1.5);w.position.set(0,3.2,g),t.add(w)}),[-1,1].forEach(g=>{[-6,2].forEach(w=>{const U=new p(new B(.12,2.4,4.2),ns(9333564));U.position.set(g*(Ui/2-.36),3.2,w),t.add(U);for(let L=0;L<3;L++)for(let N=0;N<7;N++){const z=new p(new B(.06,.16+(L+N)%3*.06,.3),ns(5125664));z.position.set(g*(Ui/2-.42),2.4+L*.62,w-1.6+N*.54),t.add(z)}})});const m=new p(new B(6,.35,7),o);m.position.set(0,.17,-10.2),t.add(m);const _=new p(new B(6.2,.08,7.2),ns(13214812,{metalness:.4,roughness:.5}));_.position.set(0,.36,-10.2),t.add(_);const M=new p(new B(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const v=new p(new B(2.02,.18,3.52),ns(3879724));v.position.set(0,1.5,-10.2),t.add(v);const b=new p(new B(1.96,.1,3.46),ns(7167820));b.position.set(0,1.42,-10.2),t.add(b),[-2,2].forEach(g=>{const w=new p(new Z(.22,.3,.7,10),ns(14208436));w.position.set(g,.35+.35,-9.4),t.add(w)}),Di(t,{D:Ni,doorW:l,H:7});const F=new Vt;F.position.set(0,0,-6.6);const R=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));R.rotation.x=-Math.PI/2,R.position.y=.06,F.add(R),t.add(F);const I={minX:-Ui/2+.9,maxX:Ui/2-.9,minZ:-Ni/2+.9,maxZ:Ni/2-.9};let P=0;const S=g=>{P+=g,R.scale.setScalar(1+Math.sin(P*2.6)*.05),y.forEach((w,U)=>{w.scale.set(1,1+Math.sin(P*6+U)*.12,1),w.material.emissiveIntensity=1.2+Math.sin(P*7+U*2)*.25})};return{scene:t,bounds:I,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:Ni/2-1.6,r:1.8},update:S}}const Xi=17,En=21,fs=8.5;function ps(i,t={}){return new Yt({color:i,roughness:.9,metalness:.02,...t})}function Sb(i){const t=new wi;t.background=new ne(2828838),t.fog=new Qn(2828838,34,60),t.add(new Ji(16774109,.85));const e=new vi(16777215,6971472,.55);t.add(e);const n=new rs(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=ps(14274488),o=ps(8016434),r=ps(6044706),a=ps(10126436),c=new p(new B(Xi,.2,En),a);c.position.y=-.1,t.add(c);const l=(S,g,w,U,L,N)=>{const z=new p(new B(U,L,N),s);z.position.set(S,g,w),t.add(z)};l(0,fs/2,-En/2,Xi,fs,.4),l(-Xi/2,fs/2,0,.4,fs,En),l(Xi/2,fs/2,0,.4,fs,En);const d=3.2;[-1,1].forEach(S=>{l(S*(Xi/2+d/2)/2,fs/2,En/2,Xi/2-d/2,fs,.4)}),l(0,fs-.5,En/2,d,1,.4);const h=new p(new B(Xi,.3,En),ps(14998731));h.position.y=fs,t.add(h);const u=new Rt({color:16049864});for(let S=0;S<4;S++){const g=new p(new Ee(2.2,3.4),u);g.position.set(-Xi/2+.22,4.6,-6+S*4.4),g.rotation.y=Math.PI/2,t.add(g);const w=new p(new B(.06,3.4,.1),s);w.position.set(-Xi/2+.24,4.6,-6+S*4.4),t.add(w)}[-4,4].forEach(S=>{const g=new ge(16771524,.75,22,1.5);g.position.set(-2,6.4,S),t.add(g)});const f=new p(new B(Xi-2,.4,4.2),o);f.position.set(0,.2,-En/2+2.6),t.add(f);const x=new p(new B(7.4,2.6,.14),ps(2240552));x.position.set(0,3,-En/2+.35),t.add(x);const y=new p(new B(7.9,3,.1),r);y.position.set(0,3,-En/2+.26),t.add(y);for(let S=0;S<5;S++){const g=new p(new B(1.2+S%3*1.1,.05,.02),ps(15262934));g.position.set(-2.6+S*1.3,3.7-S*.42,-En/2+.44),t.add(g)}const m=new p(new B(7.6,.1,.3),r);m.position.set(0,1.66,-En/2+.42),t.add(m);const _=new p(new B(.8,1.1,.6),r);_.position.set(3.6,.4+.55,-En/2+2.4),t.add(_);const M=new p(new B(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-En/2+2.4),M.rotation.x=-.2,t.add(M);const v=6;for(let S=0;S<v;S++){const g=-En/2+6.6+S*1.85,w=S*.36,U=new p(new B(Xi-2.4,w+.36,1.85),ps(11575944));U.position.set(0,(w+.36)/2-.18,g),t.add(U);for(let L=-2;L<=2;L++){const N=L*3.1,z=new p(new B(1.9,.09,.6),o);z.position.set(N,w+.72,g-.45),t.add(z);const k=new p(new B(1.9,.42,.06),o);k.position.set(N,w+.48,g-.73),t.add(k),[-.8,.8].forEach(pt=>{const rt=new p(new B(.08,.7,.5),r);rt.position.set(N+pt,w+.36,g-.45),t.add(rt)});const J=new p(new B(.5,.09,.46),ps(4872810));J.position.set(N,w+.44,g+.16),t.add(J);const X=new p(new B(.5,.46,.07),ps(4872810));X.position.set(N,w+.68,g+.37),t.add(X);const at=new p(new B(.07,.4,.07),ps(3819088));at.position.set(N,w+.25,g+.16),t.add(at)}}Di(t,{D:En,doorW:d,H:fs});const b=new Vt;b.position.set(0,0,-En/2+5.4);const F=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));F.rotation.x=-Math.PI/2,F.position.y=.06,b.add(F),t.add(b);const R={minX:-Xi/2+.8,maxX:Xi/2-.8,minZ:-En/2+.8,maxZ:En/2-.8};let I=0;const P=S=>{I+=S,F.scale.setScalar(1+Math.sin(I*2.5)*.05)};return{scene:t,bounds:R,camDist:10,hotspot:{x:0,z:-En/2+5.4,r:2.4},door:{x:0,z:En/2-1.5,r:1.8},update:P}}const Ln=20,vn=26,Js=11,Oi=4.4;function Kn(i,t={}){return new Yt({color:i,roughness:.85,metalness:.03,...t})}let Eo=null;function bb(){if(Eo)return Eo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return Eo=new an(i),Eo.colorSpace=ye,Eo.wrapS=Eo.wrapT=Je,Eo.repeat.set(6,8),Eo}function Eb(i){const t=new wi;t.background=new ne(3354668),t.fog=new Qn(3354668,40,70),t.add(new Ji(16774370,.95));const e=new vi(16777215,9077362,.6);t.add(e);const n=new Yt({map:bb(),roughness:.7}),s=Kn(15130576),o=Kn(9080726,{metalness:.6,roughness:.35}),r=new Yt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new p(new B(Ln,.2,vn),n);a.position.y=-.1,t.add(a);const c=(S,g,w,U,L,N,z=s)=>{const k=new p(new B(U,L,N),z);k.position.set(S,g,w),t.add(k)};c(0,Js/2,-vn/2,Ln,Js,.4);const l=3.4;[-1,1].forEach(S=>{c(S*(Ln/2+l/2)/2,Js/2,vn/2,Ln/2-l/2,Js,.4)}),c(0,Js-.6,vn/2,l,1.2,.4);const d=new p(new B(Ln-3.6,.1,vn-6),new Rt({color:16183520}));d.position.set(0,Js-.6,-1),t.add(d);for(let S=-3;S<=3;S++){const g=new p(new B(Ln-3.4,.14,.12),o);g.position.set(0,Js-.65,S*3.2-1),t.add(g)}for(let S=-1;S<=1;S++){const g=new ge(16773332,.9,26,1.4);g.position.set(0,Js-2.4,S*7),t.add(g)}[-1,1].forEach(S=>{const g=new p(new B(6.2,.3,vn-2),Kn(14208956));g.position.set(S*(Ln/2-3.1),Oi,0),t.add(g);for(let L=-vn/2+2;L<=vn/2-2;L+=2.2){const N=new p(new B(.08,1,.08),o);N.position.set(S*(Ln/2-6.2),Oi+.65,L),t.add(N)}const w=new p(new B(.1,.1,vn-2),o);w.position.set(S*(Ln/2-6.2),Oi+1.15,0),t.add(w);const U=new p(new B(.06,.06,vn-2),o);U.position.set(S*(Ln/2-6.2),Oi+.65,0),t.add(U)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let S=-vn/2+3.6;S<=vn/2-3.6;S+=4.4)u.push(S);const f=3.6,x=2.2,y=[{y0:.15,y1:3.35,top:Oi},{y0:Oi+.15,y1:Oi+2.95,top:Js}],m=(S,g,w,U,L,N,z=s)=>{const k=new p(new B(U,L,N),z);k.position.set(S,g,w),t.add(k)};[-1,1].forEach(S=>{const g=S*(Ln/2+.2);y.forEach((w,U)=>{let L=-vn/2;u.forEach(N=>{const z=N-f/2;z>L&&m(g,(w.y0+w.top)/2,(L+z)/2,.4,w.top-w.y0,z-L),m(g,(w.y1+w.top)/2,N,.4,w.top-w.y1,f),L=N+f/2}),L<vn/2&&m(g,(w.y0+w.top)/2,(L+vn/2)/2,.4,w.top-w.y0,vn/2-L),U===0&&m(g,.075,0,.4,.15,vn)}),u.forEach((w,U)=>{y.forEach(L=>{const N=S*(Ln/2-.2),z=S*(Ln/2-x);m(z,L.y0+1.6,w,.12,3.2,f,Kn(14208956)),[-1,1].forEach(rt=>{m(S*(Ln/2-x/2),L.y0+1.6,w+rt*(f/2),x,3.2,.12,Kn(13616562))}),m(S*(Ln/2-x/2),L.y0-.06,w,x,.12,f,Kn(12168857)),m(S*(Ln/2-x/2),L.y0+3.2,w,x,.1,f,Kn(14208956));const k=new p(new B(x-.3,.08,.5),new Rt({color:16773324}));k.position.set(S*(Ln/2-x/2),L.y0+3.1,w),t.add(k),[1,1.9].forEach(rt=>{m(z-S*.35,L.y0+rt,w,.6,.07,f-.6,Kn(9076589))});for(let rt=-1;rt<=1;rt++){const St=new p(new B(.35,.38,.45),Kn([11687498,4876938,11573850][rt+1]));St.position.set(z-S*.35,L.y0+1.26,w+rt*1.1),t.add(St);const zt=new p(new B(.35,.3,.4),Kn([6982234,9067130,10517066][rt+1]));zt.position.set(z-S*.35,L.y0+.62,w+rt*1.1),t.add(zt)}const J=new p(new B(.08,3,f-.2),r);J.position.set(N-S*.04,L.y0+1.55,w),t.add(J),[-.9,.9].forEach(rt=>{const St=new p(new B(.1,3,.09),o);St.position.set(N-S*.05,L.y0+1.55,w+rt),t.add(St)});const X=new p(new B(.09,2.3,.9),Kn(3093560));X.position.set(N-S*.05,L.y0+1.15,w+1),t.add(X);const at=new p(new B(.14,.62,f-.4),Kn(h[(U+(L.y0>1?2:0))%h.length]));at.position.set(N-S*.08,L.y1+.42,w),t.add(at);const pt=new p(new B(.18,.1,f),o);pt.position.set(N-S*.06,L.y1+.06,w),t.add(pt)})})});const _=new Vt;_.position.set(-Ln/2+5.6,0,-2);const M=8,v=new p(new B(2.2,.14,M),Kn(10133670,{metalness:.4}));v.position.set(0,Oi/2,M/2),v.rotation.x=-Math.atan2(Oi,M),_.add(v);for(let S=0;S<12;S++){const g=new p(new B(2,.12,.42),o),w=S/11;g.position.set(0,.2+w*Oi,.4+w*(M-.8)),_.add(g)}[-1,1].forEach(S=>{const g=new p(new B(.1,.12,M+.6),o);g.position.set(S*1.1,Oi/2+1,M/2),g.rotation.x=-Math.atan2(Oi,M),_.add(g);const w=new p(new B(.06,.85,M+.6),Kn(3815994));w.position.set(S*1.12,Oi/2+.55,M/2),w.rotation.x=-Math.atan2(Oi,M),_.add(w)}),t.add(_),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([S,g])=>{const w=new p(new Z(.85,.7,.7,12),Kn(11577490));w.position.set(S,.35,g),t.add(w);const U=new p(new Z(.75,.75,.08,12),Kn(4141606));U.position.set(S,.72,g),t.add(U);const L=new p(new Ht(.72,10,8),Kn(4155962));L.position.set(S,1.15,g),L.scale.set(1,.85,1),t.add(L)}),[3,-3].forEach(S=>{const g=new p(new B(2.6,.14,.6),Kn(9071172));g.position.set(2.4,.45,S),t.add(g),[-1,1].forEach(w=>{const U=new p(new B(.12,.45,.5),o);U.position.set(2.4+w*1.1,.22,S),t.add(U)})}),Di(t,{D:vn,doorW:l,H:7});const b=new Vt;b.position.set(0,0,-vn/2+7);const F=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));F.rotation.x=-Math.PI/2,F.position.y=.06,b.add(F),t.add(b);const R={minX:-Ln/2+.9,maxX:Ln/2-.9,minZ:-vn/2+.9,maxZ:vn/2-.9};let I=0;const P=S=>{I+=S,F.scale.setScalar(1+Math.sin(I*2.4)*.05)};return{scene:t,bounds:R,camDist:11,hotspot:{x:0,z:-vn/2+7,r:2.4},door:{x:0,z:vn/2-1.6,r:1.8},update:P}}const qi=16,kn=24,is=9;function sr(i,t={}){return new Yt({color:i,roughness:.9,metalness:.02,...t})}function Tb(i){const t=new wi;t.background=new ne(1841689),t.fog=new Qn(1841689,30,52),t.add(new Ji(16773340,1.05)),t.add(new vi(12373468,3813418,.55));const e=sr(3814703),n=sr(4867132),s=sr(5918788),o=sr(1710103),r=new p(new B(qi,.2,kn),e);r.position.y=-.1,t.add(r);const a=(X,at,pt,rt,St,zt,lt)=>{const xt=new p(new B(rt,St,zt),lt);return xt.position.set(X,at,pt),t.add(xt),xt};a(0,is/2,-kn/2,qi,is,.4,n),a(-qi/2,is/2,0,.4,is,kn,n),a(qi/2,is/2,0,.4,is,kn,n);const c=3;[-1,1].forEach(X=>{a(X*(qi/2+c/2)/2,is/2,kn/2,qi/2-c/2,is,.4,n)}),a(0,is-.5,kn/2,c,1,.4,n),a(0,is,0,qi,.3,kn,sr(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new an(l);u.colorSpace=ye;const f=new p(new Ee(10.4,5.4),new Rt({map:u}));f.position.set(0,3.5,-kn/2+.55),t.add(f),a(0,3.5,-kn/2+.42,11.2,6.2,.2,o),a(0,.55,-kn/2+.5,11.2,.9,.6,o);const x=new ge(12572906,1.5,30,1.6);x.position.set(0,3.6,-kn/2+2.2),t.add(x),[-1,1].forEach(X=>{for(let at=0;at<4;at++){const pt=new p(new Z(.22,.22,6.4,8),sr(8006196));pt.position.set(X*(5.4+at*.42),3.4,-kn/2+.75),t.add(pt)}});const y=9,m=1.9,_=.3,M=-kn/2+6.2;for(let X=0;X<y;X++){const at=X*_,pt=M+X*m,rt=new p(new B(qi-1.2,at+.4,m),e);rt.position.set(0,(at+.4)/2-.2,pt),t.add(rt);const St=new p(new B(qi-1.4,.05,.1),new Rt({color:6969924}));St.position.set(0,at+.2,pt-m/2+.06),t.add(St)}const v=10,b=sr(9056058,{roughness:.95}),F=new B(.58,.14,.5),R=new B(.58,.62,.12),I=new B(.5,.18,.1),P=new _0(F,b,y*v),S=new _0(R,b,y*v),g=new _0(I,b,y*v),w=new Fe;let U=0;for(let X=0;X<y;X++){const at=X*_,pt=M+X*m+.35;for(let rt=0;rt<v;rt++){const St=(rt-(v-1)/2)*.86;w.makeTranslation(St,at+.55,pt),P.setMatrixAt(U,w),w.makeTranslation(St,at+.9,pt+.26),S.setMatrixAt(U,w),w.makeTranslation(St,at+1.24,pt+.28),g.setMatrixAt(U,w),U++}}[P,S,g].forEach(X=>{X.instanceMatrix.needsUpdate=!0,t.add(X)}),[-1,1].forEach(X=>{for(let at=0;at<7;at++){const pt=-kn/2+2.4+at*3.1;a(X*(qi/2-.35),3.4,pt,.3,4.4,2.2,s)}for(let at=0;at<8;at++){const pt=-kn/2+1.6+at*3;a(X*(qi/2-.2),3.4,pt,.18,6.4,.3,o)}}),[-6,0,6].forEach(X=>{[-3.4,3.4].forEach(pt=>{const rt=new p(new Xn(.28,12),new Rt({color:16771520}));rt.rotation.x=Math.PI/2,rt.position.set(pt,is-.18,X),t.add(rt)});const at=new ge(16768174,.5,18,1.6);at.position.set(0,is-.8,X),t.add(at)}),Di(t,{D:kn,doorW:c,H:6.5});const L=new Vt;L.position.set(0,0,M-1.7);const N=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.45,side:xe}));N.rotation.x=-Math.PI/2,N.position.y=.06,L.add(N),t.add(L);const z={minX:-qi/2+.9,maxX:qi/2-.9,minZ:-kn/2+.9,maxZ:kn/2-.9};let k=0;const J=X=>{k+=X,N.scale.setScalar(1+Math.sin(k*2.2)*.05)};return{scene:t,bounds:z,camDist:12,hotspot:{x:0,z:M-1.7,r:2.4},door:{x:0,z:kn/2-1.6,r:1.8},update:J}}const Bi=18,ke=22,Ps=8;function ii(i,t={}){return new Yt({color:i,roughness:.85,metalness:.05,...t})}function Ab(i){const t=new wi;t.background=new ne(1446681),t.fog=new Qn(1446681,28,48),t.add(new Ji(11577032,1)),t.add(new vi(10127040,2760744,.8));const e=ii(4274764),n=ii(1315350),s=ii(9080726,{metalness:.6,roughness:.35}),o=(m,_,M,v,b,F,R)=>{const I=new p(new B(v,b,F),R);return I.position.set(m,_,M),t.add(I),I};o(0,0,0,Bi,.2,ke,n).position.y=-.1,o(0,Ps/2,-ke/2,Bi,Ps,.4,e),o(-Bi/2,Ps/2,0,.4,Ps,ke,e),o(Bi/2,Ps/2,0,.4,Ps,ke,e);const r=3.2;[-1,1].forEach(m=>{o(m*(Bi/2+r/2)/2,Ps/2,ke/2,Bi/2-r/2,Ps,.4,e)}),o(0,Ps-.5,ke/2,r,1,.4,e),o(0,Ps,0,Bi,.3,ke,ii(1972770)),o(0,.45,-ke/2+2.8,11.5,.9,5,ii(5326430)),o(0,.92,-ke/2+5.2,11.5,.08,.3,s),o(0,4,-ke/2+.62,11.6,6.6,.1,ii(6036522));for(let m=0;m<12;m++){const _=new p(new Z(.48,.48,6.6,10),ii(8004664));_.position.set(-5.2+m*.95,4,-ke/2+.85),_.scale.z=.55,t.add(_)}const a=new ge(16769728,1,18,1.4);a.position.set(0,5,-ke/2+3.2),t.add(a),o(0,6.2,-ke/2+1.4,12.4,.18,.18,s),o(0,6.2,-ke/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((m,_)=>{const M=-4.6+_*2.3,v=new p(new Z(.24,.3,.5,10),n);v.position.set(M,6,-ke/2+2.4),v.rotation.x=.45,t.add(v);const b=new p(new Xn(.22,10),new Rt({color:m}));b.position.set(M,5.75,-ke/2+2.28),b.rotation.x=-Math.PI/2+.45,t.add(b);const F=new ge(m,.75,16,1.6);F.position.set(M,5.4,-ke/2+3.6),t.add(F)}),o(0,1.45,-ke/2+2.4,3.2,1.1,.9,ii(3024947)),o(0,2.05,-ke/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(m=>{o(m,2.15,-ke/2+2.4,.9,.12,.7,ii(3816004));const _=new p(new Z(.16,.16,.05,12),s);_.position.set(m,2.24,-ke/2+2.4),t.add(_)}),[-6.4,6.4].forEach(m=>{o(m,1.6,-ke/2+2.6,1.1,3.2,1,ii(4537424)),[-.7,0,.7].forEach(_=>{const M=new p(new Z(.3,.3,.08,12),ii(4868690));M.rotation.z=Math.PI/2,M.position.set(m-Math.sign(m)*.58,1.6+_,-ke/2+2.6),t.add(M)})});const l=[16732064,5227775,16765519,9395455,5242800];for(let m=0;m<6;m++)for(let _=0;_<6;_++){const M=(m*7+_*3)%4!==0,v=new p(new B(1.05,.06,1.05),new Rt({color:M?l[(m+_)%l.length]:2762032}));v.position.set((m-2.5)*1.1,.04,-ke/2+8.2+_*1.1),t.add(v)}o(-Bi/2+1,.55,2,1.4,1.1,9,ii(3813176)),o(-Bi/2+1,1.14,2,1.6,.08,9.2,s);for(let m=0;m<12;m++){const _=new p(new Z(.07,.09,.34,8),ii([6982234,9067066,5925514][m%3]));_.position.set(-Bi/2+1,1.35,-2.2+m*.72),t.add(_)}for(let m=0;m<4;m++){const _=new p(new Z(.26,.26,.1,10),ii(9058890));_.position.set(-Bi/2+2.4,.75,-1.6+m*1.9),t.add(_);const M=new p(new Z(.05,.05,.75,8),s);M.position.set(-Bi/2+2.4,.37,-1.6+m*1.9),t.add(M)}const d=[16732064,16765519,5227775,5242800,9395455];for(let m=0;m<16;m++){const _=new p(new Ht(.34,10,8),ii(d[m%d.length],{roughness:.35}));_.position.set(-6+m%8*1.7,6.6+m%3*.4,-ke/2+1.2+Math.floor(m/8)*.7),_.scale.set(1,1.15,1),t.add(_);const M=new p(new B(.015,1.6,.015),ii(14209728));M.position.set(_.position.x,_.position.y-1.2,_.position.z),t.add(M)}[[-3,4],[3,4],[0,8]].forEach(([m,_])=>{const M=new p(new hn(.55,.5,12,1,!0),ii(2762032));M.position.set(m,5.6,_),t.add(M);const v=new p(new Ht(.18,10,8),new Rt({color:16769192}));v.position.set(m,5.35,_),t.add(v);const b=new ge(16767392,.6,16,1.5);b.position.set(m,5.2,_),t.add(b)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([m,_,M])=>{const v=new ge(_,M,26,1.3);v.position.set(m,5,-ke/2+6),t.add(v)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([m,_,M])=>{const v=new ge(_,M,22,1.3);v.position.set(m,4.4,3.5),t.add(v)}),Di(t,{D:ke,doorW:r,H:6.5});const h=new Vt;h.position.set(0,0,-ke/2+7.4);const u=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));u.rotation.x=-Math.PI/2,u.position.y=.1,h.add(u),t.add(h);const f={minX:-Bi/2+.9,maxX:Bi/2-.9,minZ:-ke/2+.9,maxZ:ke/2-.9};let x=0;const y=m=>{x+=m,u.scale.setScalar(1+Math.sin(x*3)*.06)};return{scene:t,bounds:f,camDist:11,hotspot:{x:0,z:-ke/2+7.4,r:2.4},door:{x:0,z:ke/2-1.6,r:1.8},update:y}}const Dn=22,ui=20,qr=8;function Hn(i,t={}){return new Yt({color:i,roughness:.8,metalness:.05,...t})}function Rb(i){const t=new wi;t.background=new ne(12374754),t.fog=new Qn(12374754,46,74),t.add(new Ji(16777215,.95)),t.add(new vi(14478591,10130564,.85));const e=new rs(16773848,.75);e.position.set(-9,14,8),t.add(e);const n=Hn(9407361),s=Hn(15262938),o=Hn(11549236),r=Hn(3355962),a=(v,b,F,R,I,P,S)=>{const g=new p(new B(R,I,P),S);return g.position.set(v,b,F),t.add(g),g};a(0,-.1,0,Dn,.2,ui,n),[-3.3,3.3].forEach(v=>{const b=new p(new B(.16,.02,ui-2),new Rt({color:15262412}));b.position.set(v,.02,0),t.add(b)}),[-6.6,0,6.6].forEach(v=>{const b=new p(new B(4.6,.02,.16),new Rt({color:14202954}));b.position.set(v+2.3,.02,-6.6),t.add(b)}),a(0,qr/2,-ui/2,Dn,qr,.4,Hn(14209732)),a(-Dn/2,1.4,0,.4,2.8,ui,Hn(14209732)),a(Dn/2,1.4,0,.4,2.8,ui,Hn(14209732));const c=3.4;[-1,1].forEach(v=>{a(v*(Dn/2+c/2)/2,qr/2,ui/2,Dn/2-c/2,qr,.4,Hn(14209732))}),a(0,qr-.5,ui/2,c,1,.4,Hn(14209732));const l=new p(new Ee(Dn,ui),new Rt({color:14215412}));l.rotation.x=Math.PI/2,l.position.y=qr-.02,t.add(l);const d=5.4;a(0,d,-2,Dn-2.4,.5,12,Hn(13815232)),a(0,d-.1,4,Dn-2.4,.7,.25,o),a(0,d-.1,-8,Dn-2.4,.7,.25,o),[-1,1].forEach(v=>{a(v*(Dn/2-1.6),d-.1,-2,.25,.7,12,o),[-6.5,2.5].forEach(b=>{const F=new p(new Z(.28,.28,d,10),s);F.position.set(v*(Dn/2-1.6),d/2,b),t.add(F)})});for(let v=0;v<4;v++){const b=new p(new B(Dn-4,.1,.34),new Rt({color:16774882}));b.position.set(0,d-.3,-6.6+v*3.2),t.add(b)}[[-5,-3],[5,-3],[0,4]].forEach(([v,b])=>{const F=new ge(16773334,.65,20,1.4);F.position.set(v,d-.8,b),t.add(F)}),[-6.6,0,6.6].forEach((v,b)=>{a(v,.09,-3,1.4,.18,6.4,Hn(13157562)),a(v,1.05,-3.6,.9,1.9,.75,s),a(v,1.55,-3.6+.4,.62,.5,.06,new Rt({color:2767432})),a(v,2.1,-3.6,1,.5,.85,o);const F=new p(new Z(.05,.05,.9,8),r);F.position.set(v+.5,1.6,-3.5),t.add(F),a(v+.5,1.1,-3.5,.12,.3,.14,r);const R=new p(new Z(.22,.2,.7,10),Hn(4155978));R.position.set(v+.9,.35,-1),t.add(R),b===1&&(a(v+2.3,.75,-3.4,1.9,.7,4.4,Hn(9056052)),a(v+2.3,1.35,-3.9,1.75,.55,2.2,Hn(6956072)),a(v+2.3,1.42,-3.9,1.86,.42,2.3,new Rt({color:10469580})),a(v+2.3,1.4,-3.4+1.15,1.5,.36,.1,new Rt({color:9417924})),a(v+2.3,1.4,-3.4-1.15,1.5,.36,.1,new Rt({color:9417924})),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([I,P])=>{const S=new p(new Z(.34,.34,.24,12),r);S.rotation.z=Math.PI/2,S.position.set(v+2.3+I*.95,.34,-3.4+P*1.5),t.add(S)}))});const h=-Dn/2+3.4,u=-ui/2+3.2;a(h,1.4,u,5.2,2.8,4.4,s),a(h,1.6,u+2.15,4.6,1.6,.1,new Rt({color:9417924})),a(h-2.55,1.6,u,.1,1.6,3.8,new Rt({color:9417924})),a(h,.55,u-1.6,4.6,1.1,.5,Hn(9071172)),a(h,1.14,u-1.6,4.8,.08,.6,Hn(10123860));for(let v=0;v<3;v++){a(h,1.5+v*.5,u-2,4.2,.06,.35,Hn(12630180));for(let b=0;b<7;b++){const F=new p(new Z(.07,.07,.22,8),Hn([11553338,3828400,4889178,11573818][b%4]));F.position.set(h-1.8+b*.6,1.66+v*.5,u-2),t.add(F)}}const f=new ge(16773848,.6,12,1.4);f.position.set(h,2.6,u),t.add(f),a(Dn/2-1.6,2.6,-ui/2+2,.3,5.2,1.6,s),a(Dn/2-1.75,4.4,-ui/2+2,.12,1.6,1.4,new Rt({color:2771578})),a(Dn/2-1.75,3,-ui/2+2,.12,.9,1.3,new Rt({color:15262938})),a(-Dn/2+1.2,.8,2.6,.8,1.6,.7,Hn(4872810)),Di(t,{D:ui,doorW:c,H:6.5});const x=new Vt;x.position.set(2.6,0,-3);const y=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y),t.add(x);const m={minX:-Dn/2+.9,maxX:Dn/2-.9,minZ:-ui/2+.9,maxZ:ui/2-.9};let _=0;const M=v=>{_+=v,y.scale.setScalar(1+Math.sin(_*2.4)*.05)};return{scene:t,bounds:m,camDist:12,hotspot:{x:2.6,z:-3,r:2.4},door:{x:0,z:ui/2-1.6,r:1.8},update:M}}const Jn=26,Un=22,Yi=9;function Ne(i,t={}){return new Yt({color:i,roughness:.8,metalness:.05,...t})}function Cb(i){const t=new wi;t.background=new ne(13622760),t.fog=new Qn(13622760,90,160),t.add(new Ji(16777215,.95)),t.add(new vi(15003903,10130568,.8));const e=new rs(16774368,.6);e.position.set(-10,12,6),t.add(e);const n=Ne(13617597),s=Ne(14999250);Ne(3817286);const o=Ne(10133670,{metalness:.6,roughness:.35}),r=(rt,St,zt,lt,xt,Ut,Ft)=>{const te=new p(new B(lt,xt,Ut),Ft);return te.position.set(rt,St,zt),t.add(te),te};r(0,-.1,0,Jn,.2,Un,n),r(0,Yi/2,-Un/2,Jn,Yi,.4,s),r(Jn/2,Yi/2,0,.4,Yi,Un,s);const a=3.6;[-1,1].forEach(rt=>{r(rt*(Jn/2+a/2)/2,Yi/2,Un/2,Jn/2-a/2,Yi,.4,s)}),r(0,Yi-.6,Un/2,a,1.2,.4,s),r(0,Yi,0,Jn,.3,Un,Ne(15525852));const c=new Rt({color:14478068}),l=new p(new Ee(60,26),c);l.rotation.y=Math.PI/2,l.position.set(-Jn/2-26,7,0),t.add(l);const d=new p(new B(24,.2,40),Ne(10263702));d.position.set(-Jn/2-12,-.1,0),t.add(d);for(let rt=0;rt<8;rt++){const St=new p(new B(.24,Yi-1.4,.18),Ne(12104358));St.position.set(-Jn/2+.3,Yi/2+.2,-Un/2+1.6+rt*2.6),t.add(St)}r(-Jn/2+.4,.7,0,.5,1.4,Un-1.6,Ne(13157044)),r(-Jn/2+.4,Yi-.5,0,.5,.6,Un-1.6,Ne(13157044));const h=new p(new B(11,.2,22),Ne(9145222));h.position.set(-Jn/2-5.2,.4,-2),t.add(h);for(let rt=0;rt<5;rt++){const St=new p(new B(.18,.04,3.2),Ne(15131346));St.position.set(-Jn/2-2.6,.52,-8+rt*3.6),t.add(St)}const u=-Jn/2-3.4,f=new p(new Z(2,2,15,18),Ne(15921906));f.rotation.x=Math.PI/2,f.position.set(u,3.4,1),t.add(f);const x=new p(new Z(2.02,2.02,15,18,1,!0,Math.PI,Math.PI),Ne(11120307));x.rotation.x=Math.PI/2,x.position.set(u,3.4,1),t.add(x);const y=new p(new B(.16,.34,12.6),Ne(2765112));y.position.set(u+1.95,4,1),t.add(y);for(let rt=0;rt<16;rt++){const St=new p(new B(.1,.26,.26),Ne(1909801));St.position.set(u+2.02,4,-4.6+rt*.78),t.add(St)}const m=new p(new B(.1,.16,13.4),Ne(11549236));m.position.set(u+1.96,2.9,1),t.add(m);const _=new p(new hn(2,3.2,18),Ne(15921906));_.rotation.x=Math.PI/2,_.position.set(u,3.4,-8.6),t.add(_);const M=new yh;M.moveTo(0,0),M.lineTo(0,4.6),M.lineTo(3,0),M.closePath();const v=new Dl(M,{depth:.3,bevelEnabled:!1}),b=new p(v,Ne(11549236));b.rotation.y=Math.PI/2,b.position.set(u+.15,4.6,-6.9),t.add(b);const F=new yh;F.moveTo(.1,1.9),F.lineTo(.1,2.7),F.lineTo(1.35,1.9),F.closePath();const R=new Dl(F,{depth:.34,bevelEnabled:!1}),I=new p(R,Ne(15921906));I.rotation.y=Math.PI/2,I.position.set(u+.13,4.6,-6.9),t.add(I);const P=new p(new B(.3,.3,5.4),Ne(15263978));P.position.set(u,3.6,-8.4),t.add(P);const S=new p(new hn(2,3,18),Ne(15921906));S.rotation.x=-Math.PI/2,S.position.set(u,3.4,9.8),t.add(S);const g=new p(new Z(.9,.9,3.4,14),Ne(14211290));g.rotation.x=Math.PI/2,g.position.set(u+2.4,1.7,2.6),t.add(g);const w=new p(new Xn(.82,14),Ne(2304560));w.rotation.y=Math.PI/2,w.position.set(u+2.42,1.7,4.32),t.add(w);const U=new p(new B(.26,.3,6),Ne(15000806));U.position.set(u+1,2.6,1),U.rotation.z=-.06,t.add(U),[[-5.2],[3.6]].forEach(([rt])=>{const St=new p(new Z(.1,.1,1.5,8),Ne(9212310));St.position.set(u+.6,1.6,rt),t.add(St);const zt=new p(new Z(.55,.55,.3,12),Ne(2369580));zt.rotation.z=Math.PI/2,zt.position.set(u+.6,.85,rt),t.add(zt)});const L=new p(new B(2.6,1.5,1.6),Ne(13157560));L.position.set(-Jn/2-1.3,2.6,6.2),t.add(L);const N=new p(new Ee(80,30),new Rt({color:14478068}));N.rotation.y=Math.PI/2,N.position.set(-Jn/2-40,8,0),t.add(N);for(let rt=0;rt<6;rt++){const St=-9.5+rt*3.8;r(St,.55,-Un/2+1.5,3,1.1,.9,Ne(12104358)),r(St,1.14,-Un/2+1.5,3.2,.08,1.1,Ne(14209734)),r(St,1.75,-Un/2+1.05,.5,.5,.1,new Rt({color:2767432})),r(St,2.35,-Un/2+.7,3.4,.5,.1,new Rt({color:2050666})),r(St,2.05,-Un/2+.8,.12,1,.12,o)}const z=6.4;r(0,z,-2,8,2,.25,Ne(1712688)),[-.6,-.15,.3,.75].forEach(rt=>{r(0,z+rt,-1.86,7.4,.18,.04,new Rt({color:14214304}))}),r(-2.4,z+1.15,-2,.06,.5,.06,o),r(2.4,z+1.15,-2,.06,.5,.06,o),[-1,1].forEach(rt=>{for(let St=0;St<3;St++){const zt=2+St*2.2;for(let lt=0;lt<4;lt++){const xt=rt*(2.2+lt*.62);r(xt,.45,zt,.56,.1,1.7,Ne(3820122)),r(xt,.72,zt-.75,.56,.5,.1,Ne(3820122))}}});for(let rt=0;rt<4;rt++){const St=-8+rt*1.8,zt=new p(new Z(.06,.06,1,8),o);zt.position.set(St,.5,4.4),t.add(zt);const lt=new p(new Z(.18,.18,.06,10),o);if(lt.position.set(St,.03,4.4),t.add(lt),rt<3){const xt=new p(new B(1.8,.07,.02),Ne(9058890));xt.position.set(St+.9,.9,4.4),t.add(xt)}}[[-6,2],[0,2],[6,2],[-6,-6],[6,-6]].forEach(([rt,St])=>{const zt=new p(new B(3,.08,1),new Rt({color:16775400}));zt.position.set(rt,Yi-.22,St),t.add(zt)}),[[-6,0],[6,0]].forEach(([rt,St])=>{const zt=new ge(16773848,.6,24,1.4);zt.position.set(rt,Yi-1,St),t.add(zt)}),Di(t,{D:Un,doorW:a,H:6.5});const k=new Vt;k.position.set(0,0,-Un/2+5);const J=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));J.rotation.x=-Math.PI/2,J.position.y=.06,k.add(J),t.add(k);const X={minX:-Jn/2+.9,maxX:Jn/2-.9,minZ:-Un/2+.9,maxZ:Un/2-.9};let at=0;const pt=rt=>{at+=rt,J.scale.setScalar(1+Math.sin(at*2.3)*.05)};return{scene:t,bounds:X,camDist:13,hotspot:{x:0,z:-Un/2+5,r:2.4},door:{x:0,z:Un/2-1.6,r:1.8},update:pt}}const fi=30,pi=26,si=11;function Me(i,t={}){return new Yt({color:i,roughness:.8,metalness:.05,...t})}function Pb(i){const t=new wi;t.background=new ne(13161692),t.fog=new Qn(13161692,70,130),t.add(new Ji(16777215,.95)),t.add(new vi(15134968,10130568,.85));const e=new rs(16773848,.7);e.position.set(-10,16,10),t.add(e);const n=Me(11117722),s=Me(14867920);Me(15526886);const o=Me(3356219),r=Me(11023406),a=Me(9409948,{metalness:.5,roughness:.45}),c=(S,g,w,U,L,N,z)=>{const k=new p(new B(U,L,N),z);return k.position.set(S,g,w),t.add(k),k};c(0,-.1,0,fi,.2,pi,n),c(0,-.16,-9.6,fi,.2,6.4,Me(7039074));for(let S=0;S<34;S++)c(-fi/2+.6+S*.88,.02,-9.6,.3,.14,6.2,Me(6116168));[-10.9,-8.3].forEach(S=>{c(0,.14,S,fi,.14,.16,a)}),c(0,.12,-6.3,fi,.24,.6,s),c(0,.03,-6.85,fi,.02,.24,new Rt({color:14202954}));for(let S=0;S<8;S++)c(-12+S*3.4,.03,-5.2,1.4,.02,.14,new Rt({color:14202954}));c(0,si/2,-pi/2,fi,si,.5,s),c(-fi/2,si/2,0,.5,si,pi,s),c(fi/2,si/2,0,.5,si,pi,s);const l=3.6;[-1,1].forEach(S=>{c(S*(fi/2+l/2)/2,si/2,pi/2,fi/2-l/2,si,.5,s)}),c(0,si-.7,pi/2,l,1.4,.5,s),c(0,si,0,fi,.3,pi,Me(14209734));for(let S=0;S<7;S++){const g=-11+S*3.8,w=new p(new On(9.4,.14,6,18,Math.PI),a);w.position.set(0,si-6.4,g),w.rotation.z=0,w.scale.set(1,.52,1),t.add(w),c(0,si-5.6,g,.1,.1,.1,a)}[-1,1].forEach(S=>{const g=new p(new B(fi,.18,9.4),Me(12894132));g.position.set(0,si-2.6,S*4.4),g.rotation.x=S*.3,t.add(g)}),c(0,si-2.2,0,fi-2,.1,1.5,new Rt({color:15266552})),[-12,-6,6,12].forEach(S=>{[-3,6.6].forEach(g=>{c(S,si/2-1.6,g,.42,si-3.2,.42,Me(12104356)),c(S,si-3.3,g,1.1,.3,1.1,Me(10130568))})}),[-9,-3,3,9].forEach(S=>{const g=new p(new hn(.62,.4,12),Me(10133670));g.position.set(S,6.6,1.6),t.add(g);const w=new p(new Ht(.22,10,8),new Rt({color:16773327}));w.position.set(S,6.36,1.6),t.add(w)});const d=new ge(16773330,.5,26,1.6);d.position.set(0,6.2,1.6),t.add(d);const h=-9.5,u=(S,g)=>{c(S,2.6,h,g,2.4,2.9,Me(4156242)),c(S,3.9,h,g-.2,.42,2.5,Me(14210764)),c(S,1.35,h,g,.3,2.7,o),c(S,3.05,h+1.48,g-.5,1,.06,Me(15262932));const w=Math.floor((g-1.2)/.95);for(let L=0;L<w;L++){const N=S-(g-1.4)/2+L*((g-1.4)/Math.max(1,w-1));c(N,3.08,h+1.52,.62,.72,.05,Me(2767428))}[-1,1].forEach(L=>{c(S+L*(g-.9)/2,2.5,h+1.5,.8,2,.06,Me(3100994)),c(S+L*(g-.9)/2,3,h+1.54,.5,.6,.04,Me(2767428))}),[-1,1].forEach(L=>{const N=S+L*(g/2-2.2);c(N,.95,h,1.9,.5,2.2,o),[-.7,.7].forEach(z=>{[-.75,.75].forEach(k=>{const J=new p(new Z(.44,.44,.18,12),Me(2829874));J.rotation.x=Math.PI/2,J.rotation.z=Math.PI/2,J.position.set(N+k,.44,h+z),t.add(J)})})});const U=new ge(16771512,.25,10,1.8);U.position.set(S,3.1,h+1),t.add(U)};u(-4.6,11.4),u(-13.4,6.4);const f=8.6;c(f,2.5,h,9.4,2.3,2.9,Me(10104618)),c(f,3.85,h,8.8,.4,2.5,Me(14210764)),c(f,1.3,h,9.4,.3,2.7,o),c(f+3.4,3.1,h,2.4,2.8,2.9,Me(10104618)),c(f+4.55,3.5,h,.1,1.2,2.2,Me(1976883)),[-1,1].forEach(S=>{c(f+3.4,3.5,h+S*1.48,1.6,1,.06,Me(1976883))}),c(f+5,1.9,h,1,1.1,2.6,Me(9054758)),[-.9,.9].forEach(S=>{const g=new p(new Xn(.2,12),new Rt({color:16774872}));g.rotation.y=Math.PI/2,g.position.set(f+5.52,1.95,h+S),t.add(g)}),c(f,2.05,h+1.48,8.6,.3,.05,Me(15262932)),c(f-1,3,h+1.52,1.5,.7,.05,Me(15262932)),c(f-4.9,1.7,h,.5,.7,1.6,o),c(f-1.6,4.5,h,.1,.8,.1,a),c(f-1.6,5,h,1.6,.1,.1,a),c(-3.6,5,-1.6,5.6,2,.24,o);const x=new p(new Ee(5.3,1.75),new Rt({color:1055266}));x.position.set(-3.6,5,-1.46),t.add(x);for(let S=0;S<4;S++)c(-5.8,5.55-S*.36,-1.45,3,.12,.03,new Rt({color:14202954})),c(-1.9,5.55-S*.36,-1.45,1.1,.12,.03,new Rt({color:5949600}));c(-3.6,6.35,-1.6,5.9,.2,.34,a),[-1,1].forEach(S=>c(-3.6+S*2.6,6.6,-1.6,.1,.6,.1,a));const y=new p(new Z(.85,.85,.24,24),o);y.rotation.x=Math.PI/2,y.position.set(6.5,6.4,-2.2),t.add(y);const m=new p(new Xn(.72,24),new Rt({color:16052970}));m.position.set(6.5,6.4,-2.07),t.add(m),[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(S=>{c(6.5+Math.sin(S)*.55,6.4+Math.cos(S)*.55,-2.05,.06,.16,.03,o)});const _=c(6.5,6.4+.22,-2.04,.05,.44,.03,o);_.rotation.z=.4;const M=c(6.5,6.4+.3,-2.03,.04,.6,.03,o);M.rotation.z=-1.1,[-9,-4.5,0,4.5,9].forEach(S=>{c(S,1.5,-pi/2+.6,3,1,.7,Me(9407104)),c(S,2.15,-pi/2+.62,3.2,.3,.8,s);for(let g=0;g<7;g++)c(S-1.2+g*.4,2.5,-pi/2+.72,.05,.9,.05,Me(10133670));c(S,3.5,-pi/2+.45,2.4,.9,.1,Me(2771562)),c(S,3.5,-pi/2+.5,1.4,.2,.04,new Rt({color:14209728}))}),[-8,-2,4,10].forEach(S=>{c(S,.45,1,2.6,.16,.8,Me(9071178)),c(S,.72,.62,2.6,.5,.12,Me(9071178)),[-1.1,1.1].forEach(g=>c(S+g,.22,1,.12,.44,.7,o))});const v=c(-11,.9,4.2,1.6,.2,.9,Me(10133670));v.position.y=.85,c(-11,1.35,3.8,.08,.9,.08,Me(10133670)),[-.6,.6].forEach(S=>{const g=new p(new Z(.22,.22,.1,10),o);g.rotation.z=Math.PI/2,g.position.set(-11+S,.55,4.2),t.add(g)}),c(-9.4,.35,4.4,.7,.7,.5,Me(10111546)),c(-9.4,.85,4.4,.6,.4,.45,Me(3824250)),c(-12.5,1.1,8,3.4,2.2,2,Me(13156526)),c(-12.5,2.35,8,3.8,.3,2.4,r),c(-12.5,1.55,7,3,.2,.5,Me(9077880));for(let S=0;S<6;S++)c(-13.7+S*.5,1.95,6.95,.24,.3,.2,Me([11553338,3828400,4889178][S%3]));c(-12.5,3,8,2,.6,.1,new Rt({color:15262416})),Di(t,{D:pi,doorW:l,H:6.5});const b=new Vt;b.position.set(0,0,-4.4);const F=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));F.rotation.x=-Math.PI/2,F.position.y=.06,b.add(F),t.add(b);const R={minX:-fi/2+1,maxX:fi/2-1,minZ:-pi/2+1,maxZ:pi/2-1};let I=0;const P=S=>{I+=S,F.scale.setScalar(1+Math.sin(I*2.4)*.05)};return{scene:t,bounds:R,camDist:14,hotspot:{x:0,z:-4.4,r:2.4},door:{x:0,z:pi/2-1.6,r:1.8},update:P}}const Is=6.5,Nn=11.4;function mi(i,t={}){return new Yt({color:i,roughness:.8,metalness:.05,...t})}function Ib(i){const t=new wi;t.background=new ne(14207152),t.fog=new Qn(14207152,60,150),t.add(new Ji(16777215,.9)),t.add(new vi(16773340,10130568,.8));const e=new rs(16771524,.85);e.position.set(-12,10,14),t.add(e);const n=mi(9075298),s=mi(14208440),o=mi(3356219),r=mi(11569722,{metalness:.6,roughness:.4}),a=mi(10133670,{metalness:.5,roughness:.4}),c=(z,k,J,X,at,pt,rt)=>{const St=new p(new B(X,at,pt),rt);return St.position.set(z,k,J),t.add(St),St},l=new p(new Z(Nn+.6,Nn+.6,.3,40),n);l.position.y=-.15,t.add(l);const d=new p(new Z(Nn+.6,Nn+.6,.4,40),s);d.position.y=Is,t.add(d);const h=new p(new Z(Nn,Nn,1.05,40,1,!0),mi(13287336));h.position.y=.52,t.add(h);const u=new p(new Z(Nn,Nn,Is-1.05,40,1,!0),new Rt({color:13621460,transparent:!0,opacity:.16,side:xe}));u.position.y=1.05+(Is-1.05)/2,t.add(u);for(let z=0;z<20;z++){const k=z/20*Math.PI*2,J=new p(new B(.14,Is-1.05,.14),s);J.position.set(Math.sin(k)*Nn,1.05+(Is-1.05)/2,Math.cos(k)*Nn),J.rotation.y=k,t.add(J)}const f=new p(new On(Nn-.05,.06,6,44),r);f.rotation.x=Math.PI/2,f.position.y=1.08,t.add(f);const x=new p(new Z(4.2,4.2,Is,28),mi(12103064));x.position.y=Is/2,t.add(x);const y=new p(new Z(4.26,4.26,.5,28),new Rt({color:16049864}));y.position.y=4.6,t.add(y),[0,Math.PI].forEach(z=>{const k=new p(new B(1.8,2.4,.16),r);k.position.set(Math.sin(z)*4.25,1.2,Math.cos(z)*4.25),k.rotation.y=z,t.add(k);const J=new p(new B(.06,2.4,.2),o);J.position.set(Math.sin(z)*4.3,1.2,Math.cos(z)*4.3),J.rotation.y=z,t.add(J)}),[0,Math.PI].forEach(z=>{const k=new p(new B(.9,.26,.1),new Rt({color:16756810}));k.position.set(Math.sin(z)*4.28,2.65,Math.cos(z)*4.28),k.rotation.y=z,t.add(k)});for(let z=0;z<5;z++){const k=z/5*Math.PI*2+.5,J=Math.sin(k)*6,X=Math.cos(k)*6,at=c(J,.46,X,2.2,.14,.62,mi(9071178));at.rotation.y=k;const pt=c(J-Math.sin(k)*.3,.78,X-Math.cos(k)*.3,2.2,.5,.1,mi(9071178));pt.rotation.y=k}const m=c(4.2,.9,-7.6,.5,1.8,.5,a);m.rotation.y=.6;const _=new p(new Z(.24,.28,1.3,12),r);_.rotation.z=1.1,_.position.set(4.2,1.95,-7.6),t.add(_),c(-6.4,.55,-5.2,2.6,1.1,1.1,mi(13155750)),c(-6.4,1.18,-5.2,2.8,.1,1.3,s);for(let z=0;z<5;z++)c(-7.4+z*.5,1.3,-5.2,.3,.24,.06,mi([14207144,11553338,3828400][z%3]));c(-6.4,2.5,-5.2,2.6,.1,.9,mi(11553338)),[-7.4,-5.4].forEach(z=>c(z,1.85,-5.2,.08,1.3,.08,a));for(let z=0;z<12;z++){const k=z/12*Math.PI*2,J=new p(new Xn(.26,12),new Rt({color:16773844}));J.rotation.x=Math.PI/2,J.position.set(Math.sin(k)*8.6,Is-.22,Math.cos(k)*8.6),t.add(J)}const M=new ge(16773330,.55,26,1.6);M.position.set(0,4.4,6.5),t.add(M);const v=new p(new Z(90,90,.4,30),mi(11050116));v.position.y=-10,t.add(v);const b=[9075302,8022614,10127988,7299410];let F=7;const R=()=>(F=(F*1103515245+12345)%2147483648,F/2147483648);for(let z=0;z<44;z++){const k=R()*Math.PI*2,J=18+R()*44,X=4+R()*9,at=3+R()*5,pt=new p(new B(at,X,at),mi(b[z%4]));if(pt.position.set(Math.sin(k)*J,-10+X/2,Math.cos(k)*J),t.add(pt),J<40){const rt=new p(new B(at*.7,X*.55,.1),new Rt({color:z%3===0?15915168:4872806}));rt.position.set(Math.sin(k)*(J-at/2-.06),-10+X/2,Math.cos(k)*(J-at/2-.06)),rt.rotation.y=k,t.add(rt)}}const I=new p(new B(34,.2,9),new Rt({color:4881034}));I.position.set(-14,-9.7,-42),I.rotation.y=.4,t.add(I);const P=new p(new Z(88,88,30,30,1,!0),new Rt({color:14207152,side:_i}));P.position.y=1,t.add(P);const S=3.2;c(0,Is/2,Nn-.1,S+1.4,Is,.4,mi(13287336)),c(0,2.4,Nn+.06,S,3.4,.12,mi(9075298)),c(0,2.4,Nn+.13,S-.4,2.6,.08,new Rt({color:15260868})),Di(t,{D:Nn*2,doorW:S,H:5.4});const g=new Vt;g.position.set(0,0,-8.2);const w=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));w.rotation.x=-Math.PI/2,w.position.y=.06,g.add(w),t.add(g);const U={minX:-Nn+.9,maxX:Nn-.9,minZ:-Nn+.9,maxZ:Nn-.9};let L=0;const N=z=>{L+=z,w.scale.setScalar(1+Math.sin(L*2.4)*.05)};return{scene:t,bounds:U,camDist:12,hotspot:{x:0,z:-8.2,r:2.4},door:{x:0,z:Nn-1.6,r:1.8},update:N}}const $e=22,dn=20,ms=6.6;function Fn(i,t={}){return new Yt({color:i,roughness:.85,metalness:.05,...t})}const oi=[12597547,14721834,2783834,2775706,13662762,9058938,15262420,3817286];function Lb(i){const t=new wi;t.background=new ne(13488852),t.fog=new Qn(13488852,40,70),t.add(new Ji(16777215,.95)),t.add(new vi(15660280,10130568,.8));const e=new rs(16773848,.7);e.position.set(-8,12,8),t.add(e);const n=Fn(10263188),s=Fn(14210248),o=Fn(9409948,{metalness:.5,roughness:.45}),r=Fn(3817286),a=Fn(9071172),c=(R,I,P,S,g,w,U)=>{const L=new p(new B(S,g,w),U);return L.position.set(R,I,P),t.add(L),L};c(0,-.1,0,$e,.2,dn,n);let l=11;const d=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);for(let R=0;R<26;R++){const I=new p(new Xn(.18+d()*.4,10),new Rt({color:oi[R%oi.length]}));I.rotation.x=-Math.PI/2,I.position.set(-$e/2+1.5+d()*($e-3),.02,-dn/2+1.5+d()*(dn-3)),t.add(I)}c(0,ms/2,-dn/2,$e,ms,.4,s),c(-$e/2,ms/2,0,.4,ms,dn,s),c($e/2,ms/2,0,.4,ms,dn,s);const h=3.4;[-1,1].forEach(R=>{c(R*($e/2+h/2)/2,ms/2,dn/2,$e/2-h/2,ms,.4,s)}),c(0,ms-.5,dn/2,h,1,.4,s),c(0,ms,0,$e,.3,dn,Fn(14999764)),[-6,0,6].forEach(R=>{c(R,ms-.3,0,.3,.12,dn-4,new Rt({color:16052444}))});const u=new ge(16774370,.5,26,1.6);u.position.set(0,4.6,2),t.add(u);const f=(R,I,P,S,g,w,U=0)=>{const L=new p(new Z(S,S,g,12),Fn(w,{metalness:.35,roughness:.5}));L.position.set(R,I,P),L.rotation.y=U,t.add(L);const N=new p(new Z(S+.02,S+.02,.05,12),o);return N.position.set(R,I+g/2,P),t.add(N),L};for(let R=0;R<5;R++){const I=-8.4+R*4.2;[-1.6,1.6].forEach(P=>c(I+P*.9,1.6,-dn/2+1.4,.12,3.2,.12,o));for(let P=0;P<4;P++){const S=.5+P*.95;c(I,S,-dn/2+1.4,3.4,.1,1.2,o);for(let g=0;g<5;g++){const w=I-1.35+g*.68,U=oi[(R*3+P+g)%oi.length];f(w,S+.25,-dn/2+1.2,.2,.4,U),g%2===0&&f(w,S+.62,-dn/2+1.6,.18,.3,oi[(R+g+2)%oi.length])}}c(I,.46,-dn/2+2,3.2,.14,.04,new Rt({color:15789280}))}for(let R=0;R<7;R++)for(let I=0;I<4;I++)c(-$e/2+.35,1.2+I*.62,-6.5+R*.62,.06,.5,.5,Fn(oi[(R+I*2)%oi.length]));c(-$e/2+.3,2.6,-4.6,.1,.12,5.6,a),c($e/2-2.2,.5,-2.5,3,.1,1.4,a),[-1,1].forEach(R=>c($e/2-2.2+R*1.2,.25,-2.5,.1,.5,1.2,o)),c($e/2-2.6,1.25,-2.5,.9,1.4,.9,Fn(2775706,{metalness:.4})),c($e/2-2.6,2.05,-2.5,1,.2,1,r),c($e/2-2.6,1.85,-2.5,.5,.3,.1,new Rt({color:15262416})),f($e/2-1.3,.72,-2.2,.22,.34,13662762),f($e/2-1,.72,-2.8,.2,.3,2783834),c($e/2-3.4,.62,-2.5,.6,.14,.5,o),c($e/2-3.4,.78,-2.9,.4,.18,.1,r),c(-6.4,.55,4.6,4.4,1.1,1,Fn(12102028)),c(-6.4,1.16,4.6,4.6,.1,1.2,a),c(-4.6,1.45,4.6,.7,.5,.6,r),c(-4.6,1.75,4.35,.5,.3,.06,new Rt({color:9097376}));for(let R=0;R<6;R++)c(-7.8+R*.32,1.3,4.6,.26,.16,.3,Fn(oi[R]));[[-9.2,.22,6.2],[-8.7,.22,6.2],[-9.2,.22,6.7],[-8.7,.66,6.45],[-9.2,.66,6.2]].forEach(([R,I,P],S)=>{f(R,I,P,.24,.42,oi[S%oi.length])}),c(5.2,.45,3.4,1.2,.1,.7,o),[-.5,.5].forEach(R=>c(5.2+R,.22,3.4,.1,.45,.6,o));const x=new p(new Z(.32,.28,.42,12),Fn(15262420));x.position.set(5.2,.72,3.4),t.add(x);const y=new p(new B(.9,4.2,.12),a);y.position.set(8.2,2.1,-dn/2+2.2),y.rotation.z=.1,t.add(y);for(let R=0;R<7;R++)c(8.2,.6+R*.55,-dn/2+2.16,.7,.07,.1,a);c(1.5,.1,-2,2.2,.16,1.8,a),c(1,.55,-2.3,.9,.75,.9,Fn(11569754)),c(2.1,.45,-1.7,.8,.6,.8,Fn(10517066)),c(1.2,1.15,-2.3,.7,.5,.7,Fn(12096608)),c($e/2-.3,2.6,4.6,.12,2.4,3.4,Fn(15789280));for(let R=0;R<4;R++)for(let I=0;I<5;I++)c($e/2-.38,1.8+I*.42,3.3+R*.8,.05,.34,.66,Fn(oi[(R*2+I)%oi.length]));c($e/2-1.1,.55,3.2,1.4,.1,.9,a),[-.5,.5].forEach(R=>c($e/2-1.1+R,.27,3.2,.1,.55,.8,o));const m=new p(new Z(.36,.3,.7,12),Fn(4872806));m.position.set($e/2-1.1,.95,2.4),t.add(m);for(let R=0;R<7;R++){const I=new p(new Z(.03,.03,.9,6),a);I.position.set($e/2-1.3+R*.09,1.5,2.4+R%3*.06),I.rotation.z=.12*(R%2?1:-1),t.add(I)}c($e/2-.32,1.3,6.4,.1,.1,2,o);for(let R=0;R<5;R++){const I=new p(new Z(.09,.09,.34,8),Fn(15262420));I.position.set($e/2-.42,1,5.6+R*.4),t.add(I)}c(-7,1.7,dn/2-.35,6,.12,.7,o),c(-7,2.5,dn/2-.35,6,.12,.7,o);for(let R=0;R<9;R++)f(-9.7+R*.68,1.96,dn/2-.35,.2,.4,oi[R%oi.length]),R<8&&f(-9.7+R*.68,2.76,dn/2-.35,.18,.34,oi[(R+3)%oi.length]);[-9.6,-9.6,-8.8].forEach((R,I)=>{const P=new p(new Z(.3,.26,.44,12),Fn(I===2?2775706:15262420));P.position.set(R,.24+(I===2?.44:0),dn/2-1.4),t.add(P)}),Di(t,{D:dn,doorW:h,H:6});const _=new Vt;_.position.set(3.4,0,1.4);const M=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));M.rotation.x=-Math.PI/2,M.position.y=.06,_.add(M),t.add(_);const v={minX:-$e/2+.9,maxX:$e/2-.9,minZ:-dn/2+.9,maxZ:dn/2-.9};let b=0;const F=R=>{b+=R,M.scale.setScalar(1+Math.sin(b*2.4)*.05)};return{scene:t,bounds:v,camDist:11,hotspot:{x:3.4,z:1.4,r:2.4},door:{x:0,z:dn/2-1.6,r:1.8},update:F}}const yn=20,Xe=18,Ai=5.2;function mn(i,t={}){return new Yt({color:i,roughness:.85,metalness:.05,...t})}function Db(i){const t=new wi;t.background=new ne(2760728),t.fog=new Qn(2760728,26,46),t.add(new Ji(16773336,1)),t.add(new vi(16771272,6969924,.6));const e=new rs(16768168,.5);e.position.set(-6,8,6),t.add(e);const n=mn(9069122),s=mn(6045482),o=mn(15260868),r=mn(10119762),a=mn(3025446),c=mn(11569722,{metalness:.6,roughness:.4}),l=(S,g,w,U,L,N,z)=>{const k=new p(new B(U,L,N),z);return k.position.set(S,g,w),t.add(k),k};l(0,-.1,0,yn,.2,Xe,mn(8018494));for(let S=0;S<12;S++)l(-yn/2+.9+S*1.62,.005,0,1.5,.01,Xe,mn(S%2?8675647:8018494));l(0,Ai/2,-Xe/2,yn,Ai,.4,r),l(-yn/2,Ai/2,0,.4,Ai,Xe,mn(11041116)),l(yn/2,Ai/2,0,.4,Ai,Xe,mn(11041116));const d=3.2;[-1,1].forEach(S=>{l(S*(yn/2+d/2)/2,Ai/2,Xe/2,yn/2-d/2,Ai,.4,mn(11041116))}),l(0,Ai-.45,Xe/2,d,.9,.4,mn(11041116)),l(0,Ai,0,yn,.3,Xe,mn(9071180));for(let S=0;S<6;S++){const g=new p(new Xn(.22,12),new Rt({color:16772300}));g.rotation.x=Math.PI/2,g.position.set(-7+S%3*6.5,Ai-.16,S<3?-2.4:3.2),t.add(g)}l(-2,.55,-Xe/2+1.2,8.6,1.1,1.1,s),l(-2,1.16,-Xe/2+1.2,8.9,.1,1.3,mn(13154202));for(let S=0;S<9;S++)l(-6+S*.95,.55,-Xe/2+1.76,.8,.9,.06,mn(6965808));l(-4.6,1.55,-Xe/2+1.1,1.5,.8,.8,mn(10133670,{metalness:.6,roughness:.35})),l(-4.6,1.98,-Xe/2+1.1,1.3,.12,.7,c),[-.4,.4].forEach(S=>{const g=new p(new Z(.11,.11,.16,10),a);g.position.set(-4.6+S,1.35,-Xe/2+1.45),t.add(g)}),l(-1.2,1.6,-Xe/2+1.15,2.4,.85,.85,new Yt({color:14674154,transparent:!0,opacity:.35,roughness:.1})),l(-1.2,1.2,-Xe/2+1.15,2.4,.1,.85,o);for(let S=0;S<4;S++){const g=new p(new Z(.16,.16,.14,10),mn([14198890,11553338,15259832,9067066][S]));g.position.set(-2.1+S*.6,1.3,-Xe/2+1.15),t.add(g)}for(let S=0;S<5;S++){const g=new p(new Z(.08,.06,.12,8),o);g.position.set(.2+S*.22,1.27,-Xe/2+1),t.add(g)}l(1.6,1.55,-Xe/2+1.1,.4,.8,.4,a),l(1.6,2,-Xe/2+1.1,.3,.2,.3,c),l(-2,3.2,-Xe/2+.22,4.6,1.9,.12,s),l(-2,3.2,-Xe/2+.3,4.2,1.6,.06,new Rt({color:1976870}));for(let S=0;S<5;S++)l(-3.6,3.75-S*.28,-Xe/2+.35,2.4,.07,.02,new Rt({color:15262412})),l(-.6,3.75-S*.28,-Xe/2+.35,.5,.07,.02,new Rt({color:14202954}));l(-2,4.25,-Xe/2+.35,1.8,.14,.02,new Rt({color:15262412})),l(yn/2-.9,.42,-1,.9,.6,9,mn(9058874)),l(yn/2-.35,.9,-1,.2,1,9,mn(8008242));for(let S=0;S<5;S++)l(yn/2-.9,.75,-4.6+S*1.8,.7,.24,.7,mn(13146730));[-3.6,-.6,2.4].forEach(S=>{const g=new p(new Z(.55,.55,.08,16),n);g.position.set(yn/2-2.4,.72,S),t.add(g);const w=new p(new Z(.08,.12,.7,8),a);w.position.set(yn/2-2.4,.36,S),t.add(w)});const h=(S,g,w)=>{const U=new Vt,L=new p(new Z(.26,.24,.08,12),n);L.position.y=.45,U.add(L);const N=new p(new B(.5,.42,.06),n);N.position.set(0,.72,-.24),U.add(N);for(let z=0;z<3;z++){const k=z/3*Math.PI*2,J=new p(new Z(.03,.03,.45,6),a);J.position.set(Math.sin(k)*.2,.22,Math.cos(k)*.2),U.add(J)}return U.position.set(S,0,g),U.rotation.y=w,t.add(U),U},u=(S,g)=>{const w=new p(new Z(.62,.62,.08,18),mn(14207144));w.position.set(S,.74,g),t.add(w);const U=new p(new Z(.07,.1,.72,8),a);U.position.set(S,.37,g),t.add(U);const L=new p(new Z(.3,.34,.05,12),a);L.position.set(S,.03,g),t.add(L);const N=new p(new Z(.07,.055,.1,8),o);N.position.set(S+.2,.83,g+.1),t.add(N);const z=new p(new Z(.06,.08,.2,8),c);z.position.set(S-.15,.88,g-.1),t.add(z)};u(-5.6,1.2),h(-6.4,.2,.4),h(-4.8,2.2,Math.PI+.3),u(-2.2,3.6),h(-2.9,2.7,.2),h(-1.4,4.6,Math.PI),u(1.6,1.4),h(.8,.5,.6),h(2.4,2.4,Math.PI-.4),u(-6.4,5.8),h(-6.2,6.9,Math.PI),h(-5.2,5,.9),l(1.6,.01,6.2,7.4,.02,4.4,mn(8010298)),u(3.4,5.6),h(2.4,5,.5),h(4.3,6.4,Math.PI-.3),u(-1.4,6.6),h(-1,7.6,Math.PI),h(-2.4,6.2,.8);const f=new p(new Z(.05,.09,1.7,8),c);f.position.set(5.8,.85,7.6),t.add(f);const x=new p(new hn(.3,.3,12,1,!0),c);x.position.set(5.8,1.85,7.6),x.material.side=xe,t.add(x);const y=new ge(16768168,.5,9,1.6);y.position.set(5.8,1.8,7.6),t.add(y),[-5.6,-2.2,1.6,5].forEach((S,g)=>{const w=new p(new Z(.012,.012,1.6,4),a);w.position.set(S,Ai-.8,g%2?3.4:1.2),t.add(w);const U=new p(new hn(.34,.34,14,1,!0),c);U.position.set(S,Ai-1.6,g%2?3.4:1.2),U.material.side=xe,t.add(U);const L=new p(new Ht(.09,10,8),new Rt({color:16773320}));L.position.set(S,Ai-1.72,g%2?3.4:1.2),t.add(L);const N=new ge(16768168,.6,9,1.6);N.position.set(S,Ai-1.8,g%2?3.4:1.2),t.add(N)});const m=new ge(16771264,.7,22,1.4);m.position.set(0,3,4),t.add(m);const _=new ge(16769208,.6,20,1.4);_.position.set(-3,3.4,-3),t.add(_);const M=new ge(16769208,.5,18,1.4);M.position.set(7,2.8,2),t.add(M),l(-yn/2+.45,1.5,1,.5,3,3.4,s);for(let S=0;S<4;S++){l(-yn/2+.45,.5+S*.72,1,.6,.08,3.2,n);for(let g=0;g<9;g++)l(-yn/2+.5,.62+S*.72,-.4+g*.32,.28,.42,.07,mn([9058874,3824250,4880970,11573834,8014442][g%5]))}const v=(S,g,w=1)=>{const U=new p(new Z(.24*w,.18*w,.4*w,12),mn(11037258));U.position.set(S,.2*w,g),t.add(U);for(let L=0;L<6;L++){const N=L/6*Math.PI*2,z=new p(new hn(.16*w,.7*w,6),mn(3828282));z.position.set(S+Math.sin(N)*.14*w,.7*w,g+Math.cos(N)*.14*w),z.rotation.z=Math.sin(N)*.5,z.rotation.x=Math.cos(N)*.5,t.add(z)}};v(-yn/2+1.2,6.6,1.1),v(yn/2-1.4,-7.2,1),v(-8.4,-7.4,.9),l(-yn/2+.28,2.4,6.4,.12,1.8,3.2,new Rt({color:2767434})),l(-yn/2+.22,2.4,6.4,.1,.1,3.3,o),l(-yn/2+.22,2.4,6.4,.1,1.9,.08,o),Di(t,{D:Xe,doorW:d,H:5,floorColor:8018494});const b=new Vt;b.position.set(-1.2,0,-Xe/2+2.8);const F=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));F.rotation.x=-Math.PI/2,F.position.y=.06,b.add(F),t.add(b);const R={minX:-yn/2+.9,maxX:yn/2-.9,minZ:-Xe/2+.9,maxZ:Xe/2-.9};let I=0;const P=S=>{I+=S,F.scale.setScalar(1+Math.sin(I*2.4)*.05)};return{scene:t,bounds:R,camDist:10,hotspot:{x:-1.2,z:-Xe/2+2.8,r:2.4},door:{x:0,z:Xe/2-1.6,r:1.8},update:P}}const on=24,Ze=20,zi=5.6;function rn(i,t={}){return new Yt({color:i,roughness:.85,metalness:.05,...t})}function Ub(i){const t=new wi;t.background=new ne(3023896),t.fog=new Qn(3023896,30,54),t.add(new Ji(16773852,1)),t.add(new vi(16772818,6969924,.6));const e=new rs(16768172,.55);e.position.set(-8,9,8),t.add(e);const n=rn(8017464),s=rn(5256735),o=rn(15788244),r=rn(11569722,{metalness:.6,roughness:.4}),a=rn(3025446),c=rn(12101768),l=(P,S,g,w,U,L,N)=>{const z=new p(new B(w,U,L),N);return z.position.set(P,S,g),t.add(z),z};l(0,-.1,0,on,.2,Ze,c);const d=rn(10259564);for(let P=0;P<=8;P++)l(-on/2+P*3,.006,0,.06,.012,Ze,d);for(let P=0;P<=7;P++)l(0,.006,-Ze/2+P*3,on,.012,.06,d);l(0,.012,2.6,2.6,.02,8.4,rn(9060408)),l(0,.014,2.6,2.2,.02,8,rn(10113088)),l(0,zi/2,-Ze/2,on,zi,.4,rn(11041370)),l(-on/2,zi/2,0,.4,zi,Ze,rn(11569768)),l(on/2,zi/2,0,.4,zi,Ze,rn(11569768));const h=3.4;[-1,1].forEach(P=>{l(P*(on/2+h/2)/2,zi/2,Ze/2,on/2-h/2,zi,.4,rn(11569768))}),l(0,zi-.5,Ze/2,h,1,.4,rn(11569768)),l(0,zi,0,on,.3,Ze,rn(10125412)),[[-5,-5],[0,-5],[5,-5],[-5,3],[0,3],[5,3]].forEach(([P,S])=>{const g=new p(new Z(.22,.22,.06,14),rn(16050898,{emissive:16770748,emissiveIntensity:.7}));g.position.set(P,zi-.18,S),t.add(g)}),l(-on/2+.22,.6,0,.06,1.2,Ze,s),l(on/2-.22,.6,0,.06,1.2,Ze,s),l(-3,.55,-Ze/2+1.4,10,1.1,1.2,s),l(-3,1.16,-Ze/2+1.4,10.3,.1,1.4,rn(14207920)),l(-3,1.9,-Ze/2+.7,5,.1,.8,rn(10133670,{metalness:.5})),[-4.6,-3,-1.4].forEach(P=>{l(P,2.1,-Ze/2+.7,.5,.06,.06,r);const S=new p(new Ht(.1,8,6),new Rt({color:16767136}));S.position.set(P,2,-Ze/2+.7),t.add(S)});for(let P=0;P<4;P++){const S=new p(new Z(.18,.16,.05,12),o);S.position.set(-4.8+P*1.2,1.98,-Ze/2+.7),t.add(S)}for(let P=0;P<3;P++){l(-3,2.4+P*.55,-Ze/2+.35,5.2,.08,.5,n);for(let S=0;S<10;S++){const g=new p(new Z(.13,.11,.06,10),o);g.position.set(-5.2+S*.48,2.48+P*.55,-Ze/2+.35),t.add(g)}}l(4.2,3,-Ze/2+.25,3.4,2,.12,s),l(4.2,3,-Ze/2+.33,3,1.7,.06,new Rt({color:1845284}));for(let P=0;P<5;P++)l(4.2,3.55-P*.3,-Ze/2+.38,2,.07,.02,new Rt({color:15262412}));l(on/2-1.5,.6,.5,1.3,1.2,8,s),l(on/2-1.5,1.24,.5,1.6,.1,8.2,rn(13154202)),l(on/2-.5,1.6,.5,.1,.6,8,n);for(let P=0;P<6;P++){const S=new p(new Z(.22,.22,.09,12),rn(9058874));S.position.set(on/2-2.6,.7,-2.6+P*1.2),t.add(S);const g=new p(new Z(.05,.05,.7,8),a);g.position.set(on/2-2.6,.35,-2.6+P*1.2),t.add(g)}for(let P=0;P<9;P++){const S=new p(new Z(.06,.07,.34,8),rn([3828282,8014378,10132042][P%3]));S.position.set(on/2-.75,1.42,-2.8+P*.7),t.add(S)}const u=(P,S,g)=>{const w=new Vt,U=new p(new B(.44,.07,.44),s);U.position.y=.45,w.add(U);const L=new p(new B(.46,.1,.06),s);L.position.set(0,.88,-.2),w.add(L);for(let N=0;N<3;N++){const z=new p(new B(.05,.42,.05),s);z.position.set(-.16+N*.16,.66,-.2),w.add(z)}for(let N=0;N<4;N++){const z=new p(new Z(.025,.025,.45,6),a);z.position.set(N<2?-.17:.17,.22,N%2?-.17:.17),w.add(z)}w.position.set(P,0,S),w.rotation.y=g,t.add(w)},f=(P,S,g=2)=>{l(P,.72,S,1.3,.06,1.3,o),l(P,.58,S,1,.24,1,o);const w=new p(new Z(.06,.09,.46,8),a);w.position.set(P,.23,S),t.add(w),[[-.34,-.34],[.34,-.34],[-.34,.34],[.34,.34]].forEach(([k,J])=>{const X=new p(new Z(.025,.025,.46,6),a);X.position.set(P+k,.23,S+J),t.add(X)});const U=new p(new Z(.04,.04,.18,8),o);U.position.set(P,.84,S),t.add(U);const L=new p(new Ht(.035,8,6),new Rt({color:16765066}));L.position.set(P,.95,S),t.add(L);const N=new p(new Z(.14,.13,.03,12),rn(15262936));N.position.set(P-.36,.77,S+.2),t.add(N);const z=N.clone();z.position.set(P+.36,.77,S-.2),t.add(z),g>=2&&(u(P,S+.85,Math.PI),u(P,S-.85,0)),g>=4&&(u(P-.85,S,Math.PI/2),u(P+.85,S,-Math.PI/2))};f(-7.6,-4.2,4),f(-7.6,.4,2),f(-7.6,5.4,2),f(-4.4,-6.4,2),f(-4.4,-1.2,4),f(-4.4,3.6,2),f(-1.6,-6.2,2),f(-1.6,-1.4,4),f(-2.5,2.4,2),f(2.5,2.4,2),f(-4.4,7.2,2),f(4,7.4,2),f(4.4,-5,2),f(4.4,1,4),f(4.4,6,2);const x=(P,S,g=zi-1.5,w=!0)=>{const U=new p(new Z(.01,.01,1.4,4),a);U.position.set(P,zi-.7,S),t.add(U);const L=new p(new hn(.26,.26,14,1,!0),r);L.position.set(P,g,S),L.material.side=xe,t.add(L);const N=new p(new Ht(.08,8,6),new Rt({color:16773320}));if(N.position.set(P,g-.1,S),t.add(N),w){const z=new ge(16768168,.5,9,1.6);z.position.set(P,g-.2,S),t.add(z)}};[[-7.6,-4.2],[-7.6,.4],[-7.6,5.4],[-4.4,-6.4],[-4.4,-1.2],[-4.4,3.6],[-1.6,-6.2],[-1.6,-1.4],[-2.5,2.4],[2.5,2.4],[-4.4,7.2],[4,7.4],[4.4,-5],[4.4,1],[4.4,6]].forEach(([P,S],g)=>x(P,S,zi-1.5,g%2===0));const y=new ge(16771268,.55,24,1.4);y.position.set(0,3.6,3),t.add(y);const m=new ge(16771268,.5,22,1.4);m.position.set(0,3.6,-6),t.add(m),[[-on/2+.3,-1.5,1],[-on/2+.3,7.4,1],[on/2-.3,3,-1]].forEach(([P,S,g])=>{const w=new p(new B(.28,.06,.06),r);w.position.set(P+g*.14,3,S),t.add(w);const U=new p(new hn(.2,.22,10,1,!0),r);U.material.side=xe,U.position.set(P+g*.3,3.08,S),t.add(U);const L=new p(new Ht(.06,8,6),new Rt({color:16771260}));L.position.set(P+g*.3,2.98,S),t.add(L)});const _=(P,S,g,w,U)=>{l(P,2.9,S,w+.16,U+.16,.08,r).rotation.y=g;const L=l(P+Math.sin(g)*.06,2.9,S+Math.cos(g)*.06,w,U,.04,rn(6965818));L.rotation.y=g;const N=l(P+Math.sin(g)*.09,2.9,S+Math.cos(g)*.09,w*.8,U*.8,.02,rn(3029556));N.rotation.y=g};_(-on/2+.3,-5,Math.PI/2,2.2,1.5),_(-on/2+.3,4.6,Math.PI/2,2.2,1.5),_(on/2-.3,5.6,-Math.PI/2,2,1.4);const M=(P,S,g=1)=>{const w=new p(new Z(.26*g,.2*g,.44*g,12),rn(9067066));w.position.set(P,.22*g,S),t.add(w);for(let U=0;U<7;U++){const L=U/7*Math.PI*2,N=new p(new hn(.18*g,.8*g,6),rn(3828282));N.position.set(P+Math.sin(L)*.16*g,.8*g,S+Math.cos(L)*.16*g),N.rotation.z=Math.sin(L)*.45,N.rotation.x=Math.cos(L)*.45,t.add(N)}};M(-on/2+1.4,Ze/2-1.6,1.1),M(on/2-1.6,Ze/2-1.8,1),l(-4.6,.55,7.6,1.2,1.1,.7,s),l(-4.6,1.14,7.6,1.3,.08,.8,rn(14207920)),l(-4.6,1.6,7.6,.5,.6,.06,o),Di(t,{D:Ze,doorW:h,H:5.2,floorColor:9071172});const v=new Vt;v.position.set(0,0,-Ze/2+2.9);const b=new p(new Li(1.5,1.85,28),new Rt({color:16767370,transparent:!0,opacity:.5,side:xe}));b.rotation.x=-Math.PI/2,b.position.y=.06,v.add(b),t.add(v);const F={minX:-on/2+.9,maxX:on/2-.9,minZ:-Ze/2+.9,maxZ:Ze/2-.9};let R=0;const I=P=>{R+=P,b.scale.setScalar(1+Math.sin(R*2.4)*.05)};return{scene:t,bounds:F,camDist:11,hotspot:{x:0,z:-Ze/2+2.9,r:2.4},door:{x:0,z:Ze/2-1.6,r:1.8},update:I}}const Nb={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",rest:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function we(i,t={}){return new Yt({color:i,roughness:.9,metalness:0,...t})}let To=null;function Fb(){if(To)return To;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return To=new an(i),To.colorSpace=ye,To.wrapS=To.wrapT=Je,To.repeat.set(5,12),To}let Ao=null;function Ob(){if(Ao)return Ao;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return Ao=new an(i),Ao.colorSpace=ye,Ao.wrapS=Ao.wrapT=Je,Ao.repeat.set(4,14),Ao}let Ro=null;function Bb(){if(Ro)return Ro;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return Ro=new an(i),Ro.colorSpace=ye,Ro.wrapS=Ro.wrapT=Je,Ro.repeat.set(4,14),Ro}let Co=null;function zb(){if(Co)return Co;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return Co=new an(i),Co.colorSpace=ye,Co.wrapS=Co.wrapT=Je,Co.repeat.set(1,6),Co}function kb(i){if(i.id==="gem")return xb(i);if(i.id==="mosque")return vb();if(i.id==="pyramids")return Mb();if(i.id==="uni")return Sb();if(i.id==="mall")return Eb();if(i.id==="cinema")return Tb();if(i.id==="party")return Ab();if(i.id==="station")return Rb();if(i.id==="airport")return Cb();if(i.id==="train")return Pb();if(i.id==="tower")return Ib();if(i.id==="ashrafco")return Lb();if(i.id==="cafe")return Db();if(i.id==="rest")return Ub();const t=new wi;t.background=new ne(2365478),t.fog=new Qn(2365478,26,48);const e=Nb[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new p(new B(a,.2,c),we(5521978)),u=new p(new B(2.4,.04,c-1),we(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new Yt({map:zb(),roughness:1})),t.add(u));const f=we(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([L,N,z,k,J,X])=>{const at=new p(new B(k,J,X),f);at.position.set(L,N,z),t.add(at)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([U,L])=>{const N=new p(new B(a/2-x/2,l,.3),f);N.position.set(U,l/2,L),t.add(N)});const y=new p(new B(x,.8,.3),f);y.position.set(0,l-.4,c/2),t.add(y),Di(t,{D:c,doorW:x,H:l});const m=new p(new B(a,.2,c),we(r?4140842:2365984));if(m.position.y=l,t.add(m),r){for(let U=0;U<5;U++){const L=new p(new B(a,.22,.3),we(2760218));L.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(L)}[6,-2,-9].forEach(U=>{const L=new ge(16763274,7,14,2);L.position.set(0,l-.8,U),t.add(L)}),[-1,1].forEach(U=>{for(let L=0;L<9;L++){const N=new p(new Ht(.07,6,5),we(16767392,{emissive:16757575,emissiveIntensity:1.6}));N.position.set(U*(a/2-1.9),l-.7,-c/2+2+L*2.8),t.add(N)}})}if(i.interior){const U=new pc().load("/emy-world-3d/"+i.interior);U.colorSpace=ye;const L=960/1200,N=a/l;o?(U.repeat.set(1,l/a*L),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*L),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*L),U.offset.set(0,.47)):N>L?(U.repeat.set(L/N,1),U.offset.set((1-L/N)/2,0)):(U.repeat.set(1,N/L),U.offset.set(0,(1-N/L)/2));const z=new p(new Ee(a-.3,l-.2),new Rt({map:U,toneMapped:!1}));z.position.set(0,(l-.2)/2,-c/2+.19),t.add(z)}const _=new p(new Ee(6,1.7),new Rt({map:k2(i.name),toneMapped:!1}));if(_.position.set(0,l-.9,c/2-.16),_.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const pt=new p(new Ee(11,5.4),new Rt({color:16773839}));pt.position.set(0,2.6,-c/2+.3),t.add(pt);const rt=new p(new B(11.8,6.2,.3),we(1774112));rt.position.set(0,2.6,-c/2+.05),t.add(rt)}const U=we(6039090),L=we(6958138),N=we(2756632),z=5,k=4,J=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),X=we(2831696),at=we(9068357);for(let pt=0;pt<z;pt++)for(const rt of[-1,1])for(let St=0;St<k;St++){const zt=rt*(1.7+St*.92),lt=-4.9+pt*1.5,xt=.06+pt*.13,Ut=new Vt;Ut.position.set(zt,xt,lt),t.add(Ut);const Ft=new p(new B(.66,xt+.06,.7),N);Ft.position.y=-(xt+.06)/2+.02,Ut.add(Ft);const te=new p(new B(.64,.16,.6),U);te.position.set(0,.3,.02),Ut.add(te);const Qt=new p(new B(.64,.62,.13),L);Qt.position.set(0,.6,-.24),Qt.rotation.x=-.14,Ut.add(Qt);const Pt=new p(new B(.5,.16,.14),U);Pt.position.set(0,.92,-.28),Pt.rotation.x=-.14,Ut.add(Pt);for(const Nt of[-1,1]){const dt=new p(new B(.09,.12,.58),N);dt.position.set(Nt*.365,.44,0),Ut.add(dt)}if(J.has(`${pt}-${rt>0?1:0}-${St}`)){const Nt=new p(new $i(.16,.22,3,10),X);Nt.position.set(0,.62,-.06),Nt.scale.set(1,1,.7),Ut.add(Nt);const dt=new p(new Ht(.095,12,10),at);dt.position.set(0,.94,-.08),Ut.add(dt);const T=new p(new Ht(.098,12,10,0,Math.PI*2,0,Math.PI*.6),we(2759700));T.position.set(0,.95,-.09),Ut.add(T);for(const et of[-1,1]){const Q=new p(new $i(.075,.22,3,8),X);Q.position.set(et*.1,.4,.2),Q.rotation.x=Math.PI*.42,Ut.add(Q)}}}}else if(r){h.material=new Yt({map:o?Bb():s?Ob():Fb(),roughness:1});const U=we(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(z=>{[-1,1].forEach(k=>{const J=z.z0-z.z1,X=new p(new B(.4,l,J),U);if(X.position.set(k*z.x,l/2,(z.z0+z.z1)/2),t.add(X),z.x>a/2-2.5){const at=new p(new B(.1,.5,J-.4),we(o?9187130:s?3108730:12077119));at.position.set(k*(z.x-.24),2.9,(z.z0+z.z1)/2),t.add(at)}})});const N=new p(new B(a,l,.4),U);if(N.position.set(0,l/2,-c/2-.1),t.add(N),n){const z=new Vt;z.position.set(-3.1,0,7.5);const k=new p(new B(2.6,2.5,2.2),we(15786696));k.position.y=1.25,z.add(k);for(let St=0;St<5;St++){const zt=new p(new B(.5,2.5,2.22),we(St%2?12077119:15786696));zt.position.set(-1.04+St*.52,1.25,0),z.add(zt)}const J=new p(new B(2.8,.14,2.4),we(15258798));J.position.y=1.05,z.add(J);const X=new p(new B(2.9,.12,1.1),we(12077119));X.position.set(0,2.7,1.5),X.rotation.x=-.22,z.add(X),t.add(z);const at=new Vt;at.position.set(3.2,0,5.5);const pt=new p(new B(1.8,.1,.5),we(9071172));pt.position.y=.45,at.add(pt);const rt=new p(new B(1.8,.45,.1),we(9071172));rt.position.set(0,.75,-.2),at.add(rt),[-.7,.7].forEach(St=>{const zt=new p(new B(.12,.45,.42),we(7032625));zt.position.set(St,.22,0),at.add(zt)}),t.add(at)}(s||o)&&([-2.6,2.6].forEach((z,k)=>{const J=new Vt;J.position.set(z,0,o?k?.4:3.8:k?4.6:8.4);const X=new p(new Z(.72,.72,.08,20),we(15127472));X.position.y=.74,J.add(X);const at=new p(new Z(.07,.09,.74,8),we(4864556));at.position.y=.37,J.add(at);const pt=new p(new Z(.34,.34,.06,12),we(3812900));pt.position.y=.03,J.add(pt),[-1,1].forEach(rt=>{const St=new p(new B(.5,.06,.5),we(9071172));St.position.set(rt*.95,.46,0),J.add(St);const zt=new p(new B(.06,.5,.5),we(9071172));zt.position.set(rt*1.18,.72,0),J.add(zt);const lt=new p(new B(.44,.44,.06),we(7032625));lt.position.set(rt*.95,.22,0),J.add(lt)}),t.add(J)}),[-1,1].forEach(z=>{const k=new p(new Z(.42,.32,.7,10),we(11037002));k.position.set(z*(a/2-1.6),.35,2.2),t.add(k);const J=new p(new Ht(.55,10,8),we(4156218));J.position.set(z*(a/2-1.6),1.05,2.2),t.add(J)})),[8,1,-6].forEach(z=>{[-1,1].forEach(k=>{const J=new p(new Z(.07,.09,3.2,8),we(3813414));J.position.set(k*(a/2-.9),1.6,z),t.add(J);const X=new p(new Ht(.16,10,8),we(16767392,{emissive:16757575,emissiveIntensity:1.4}));X.position.set(k*(a/2-.9),3.3,z),t.add(X);const at=new ge(16760954,5,11,2);at.position.set(k*(a/2-.9),3.2,z),t.add(at)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const L=new p(new B(1.6,1.1,1.6),we(15128248));L.position.set(-3.9+U*2.6,.55,-4.6),t.add(L);const N=new p(new B(1.2,1.2,1.2),we(10475240,{transparent:!0,opacity:.35,roughness:.1}));N.position.set(-3.9+U*2.6,1.8,-4.6),t.add(N);const z=new p(new Wl(.32,0),we(16767370,{emissive:6967840}));z.position.set(-3.9+U*2.6,1.8,-4.6),t.add(z)}[-1,1].forEach(U=>{const L=new p(new Z(.5,.55,l,10),we(15128248));L.position.set(U*(a/2-.8),l/2,2),t.add(L)})}else{const U=new p(new Z(1.4,1.4,.15,16),we(15128248));U.position.set(0,.9,-4.5),t.add(U);const L=new p(new Z(.16,.16,.9,8),we(7034176));L.position.set(0,.45,-4.5),t.add(L);const N=new p(new B(5,2.4,.5),we(9136970));N.position.set(-5,1.2,-c/2+.5),t.add(N);const z=new p(new Xn(2.4,20),we(14048384));z.rotation.x=-Math.PI/2,z.position.set(0,.02,-2.5),t.add(z)}const M=new Vt;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const v=new p(new On(r?.9:1.2,r?.07:.09,8,24),we(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));v.rotation.x=-Math.PI/2,v.position.y=.06,M.add(v);const b=new p(new Xn(r?.55:.75,20),we(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));b.rotation.x=-Math.PI/2,b.position.y=.03,M.add(b);const F=new ge(16763274,n?2.5:5,6,2);if(F.position.set(0,1.2,0),M.add(F),r){const U=new p(new Z(.02,.02,2.2,6),we(2761504));U.position.y=l-1.1,M.add(U);const L=new p(new hn(.5,.42,12,1,!0),we(9071162,{side:xe}));L.position.y=l-2.3,M.add(L);const N=new p(new Ht(.15,10,8),we(16769968,{emissive:16760944,emissiveIntensity:1.6}));N.position.y=l-2.45,M.add(N)}t.add(M);const R=new vi(16770756,4864564,1.25);t.add(R);const I=new ge(16763274,15,r?22:20,2);if(I.position.set(0,l-.6,r?6:1),t.add(I),!r){const U=new ge(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const P=new ge(11059455,40,20,2);P.position.set(0,3,-c/2+1.4),t.add(P);const S=new ge(16752320,24,18,2);S.position.set(-5,2.6,-4),t.add(S);let g=0;const w=U=>{g+=U,b.scale.setScalar(1+Math.sin(g*2.2)*.08),v.scale.setScalar(1+Math.sin(g*3)*.04),F.intensity=11+Math.sin(g*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:w}}const Sl=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],mc=Sl.length;let dl=null;function H1(){if(dl)return dl;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),dl=new an(i),dl}function js(i,t={}){return new Yt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function Hb(i,t){const e=new Vt,n=js(t),s=js(new ne(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=js(1781611),r=js(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new p(new Z(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new p(new Ht(.055,8,6),js(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const x=f/8*Math.PI*2,y=new p(new B(.014,.3,.014),o);y.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(y)}const l=new p(new hn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new p(new Ht(.03,8,6),o);d.position.y=.47,e.add(d);const h=new p(new Z(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new p(new On(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new p(new Z(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new p(new Z(.078,.078,.06,14),js(8004624));r.position.y=.12,e.add(r);const a=new p(new Z(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new p(new Z(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new p(new Z(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new p(new Z(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new p(new Ht(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new p(new Z(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new p(new Z(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new p(new Ht(.19,18,14),n);o.position.y=.19,e.add(o);const r=js(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new p(new Wl(.072,0),r),u=new W(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new p(new $i(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new p(new Ht(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new p(new hn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new p(new On(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new p(new B(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new p(new Z(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new p(new Z(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new p(new Z(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new p(new Xn(.105,20),js(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new p(new Ht(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new p(new Z(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new p(new Z(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new p(new B(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new p(new Ht(.17,18,14),n);o.position.y=.19,e.add(o);const r=new p(new On(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new p(new Z(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new p(new Z(.155,.155,.012,16),js(16250086));r.position.y=.265,e.add(r);const a=new p(new On(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new p(new Z(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new p(new Z(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new p(new B(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let Po=null;function Vb(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;Po=Po||new t,Po.state==="suspended"&&Po.resume();const e=Po.currentTime;[880,1320].forEach((n,s)=>{const o=Po.createOscillator(),r=Po.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(Po.destination),o.start(a),o.stop(a+.36)})}catch{}}function Gb({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(y,m,_,M,v){const b=new Vt;b.position.set(m,_,M);const F=Hb(y.kind,y.color);F.scale.setScalar(.75),b.add(F);const R=[];F.traverse(S=>{S.isMesh&&S.material&&S.material.emissiveIntensity!==void 0&&R.push(S.material)});const I=new d1(new xh({map:H1(),color:y.color,transparent:!0,blending:na,depthWrite:!1,opacity:.32}));I.scale.setScalar(.8),I.position.y=.18,b.add(I),v.add(b);const P={def:y,group:b,glow:I,mats:R,baseY:_,phase:Math.random()*6.28,scene:v};return n.push(P),P}function c(y){y.scene.remove(y.group),y.group.traverse(_=>{_.isMesh&&_.geometry.dispose()});const m=n.indexOf(y);m>=0&&n.splice(m,1)}function l(y,m,_){const M=[];for(let v=0;v<14;v++){const b=new d1(new xh({map:H1(),color:_,transparent:!0,blending:na,depthWrite:!1,opacity:1})),F=Math.random()*Math.PI*2,R=.6+Math.random()*1.4;b.position.copy(m),b.scale.setScalar(.14+Math.random()*.1),b.userData.v=new W(Math.cos(F)*(.6+Math.random()),R,Math.sin(F)*(.6+Math.random())),y.add(b),M.push(b)}s.push({sprites:M,life:0})}function d(y){const m=y.group.position.clone();m.y+=.25;const _=y.scene,M=y.def.color;c(y),l(_,m,M),Vb(e.size),e.has(y.def.id)||e.add(y.def.id),i&&i(y.def,e.size),e.size>=mc&&!r&&(r=!0,t&&t())}function h(y,m){Sl.filter(_=>_.street).forEach(_=>{if(e.has(_.id))return;const M=m.places.get(_.street.near);if(!M)return;const v=M.entrance.x-M.center.x,b=M.entrance.z-M.center.z,F=Math.hypot(v,b)||1,R=v/F,I=b/F,P=M.entrance.x+R*2.6-I*_.street.side*3.4,S=M.entrance.z+I*2.6+R*_.street.side*3.4,g=(m.heightAt(P,S)||0)+.78;a(_,P,g,S,y)})}function u(y,m){Sl.filter(_=>_.place===y).forEach(_=>{if(e.has(_.id)||n.some(F=>F.def.id===_.id))return;const M=m.bounds,v=_.side*Math.max(1.2,M.maxX-1.9),b=M.minZ+_.depth*(M.maxZ-M.minZ);a(_,v,.78,b,m.scene)})}function f(y,m,_){o+=y;for(let M=n.length-1;M>=0;M--){const v=n[M];if(!(v.scene===_))continue;v.group.position.y=v.baseY+Math.sin(o*1.7+v.phase)*.07,v.group.rotation.y+=y*.9;const F=.55+.45*Math.sin(o*2.4+v.phase);v.glow.scale.setScalar(.72+F*.3),v.glow.material.opacity=.22+F*.22;for(const P of v.mats)P.emissiveIntensity=.34+F*.42;const R=v.group.position.x-m.x,I=v.group.position.z-m.z;R*R+I*I<1.15*1.15&&d(v)}for(let M=s.length-1;M>=0;M--){const v=s[M];v.life+=y;const b=v.life/.85;for(const F of v.sprites)F.position.addScaledVector(F.userData.v,y),F.userData.v.y-=y*2.2,F.material.opacity=Math.max(0,1-b);if(b>=1){for(const F of v.sprites)F.parent&&F.parent.remove(F),F.material.dispose();s.splice(M,1)}}}function x(y){e.clear(),(y||[]).forEach(m=>e.add(m));for(let m=n.length-1;m>=0;m--)e.has(n[m].def.id)&&c(n[m]);r=e.size>=mc}return{addStreet:h,addInterior:u,update:f,setFound:x,get found(){return e},get count(){return e.size},get items(){return Sl},live:n}}function Wb(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new an(i);return n.colorSpace=ye,n.wrapS=n.wrapT=Je,n.repeat.set(18,18),n}function Xb(){const i=new Vt,t=new Yt({color:7031342,roughness:.85}),e=new Yt({color:14272676,roughness:.8}),n=new Yt({color:15918797,roughness:.95,side:xe,emissive:16767392,emissiveIntensity:.12}),s=new p(new B(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const x=new p(new hn(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,f*3.4),i.add(x)});const o=new p(new B(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const x=new p(new B(.1,.16,5.2),e);x.position.set(f*1.1,.6,0),i.add(x)});const r=new p(new Z(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new p(new Z(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new p(new Vn,n),l=new Vn;l.setAttribute("position",new qe([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new p(new Ht(.14,10,8),new Yt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new p(new Z(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new ge(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function qb({scene:i,dockX:t,groundHeight:e=0}){const n=new p(new Ee(300,340),new Yt({map:Wb(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Yt({color:12428926,roughness:1}),o=new p(new B(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Yt({color:8018490,roughness:.95}),a=new p(new B(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let y=0;y<4;y++)[-1,1].forEach(m=>{const _=new p(new Z(.13,.13,1.6,7),r);_.position.set(t+1.5+y*4,e+.1,m*1.5),i.add(_)});const c=Xb();c.visible=!1,i.add(c);const l=new C2([new W(t+8,0,0),new W(t+26,0,6),new W(t+48,0,-18),new W(t+40,0,-52),new W(t+10,0,-46),new W(t+2,0,-8),new W(t+8,0,0)]);let d=0,h=!1;const u=42,f=new W,x=new W;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(y,m,_){if(!h)return null;d=Math.min(1,d+y/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),x),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(x.x-f.x,x.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const v=new W(Math.sin(M),0,Math.cos(M)),b=c.position.y+.56;return m.position.set(f.x+v.x*.6,b,f.z+v.z*.6),m.rotation.y=M,_&&(_.position.set(f.x-v.x*1.1+v.z*.5,b,f.z-v.z*1.1-v.x*.5),_.rotation.y=M),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const un=i=>document.getElementById(i),V2="emyworld3d.save.v1",no=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),me={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Qa=!1;const da=un("game"),ks=new FM({canvas:da,antialias:!0,powerPreference:"high-performance"});ks.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));ks.setSize(window.innerWidth,window.innerHeight);ks.outputColorSpace=ye;ks.toneMapping=J1;ks.toneMappingExposure=1.12;ks.shadowMap.enabled=!0;ks.shadowMap.type=Z1;const Pi=new Ci(58,window.innerWidth/window.innerHeight,.1,500),cn=new wi;cn.background=new ne(16238224);cn.fog=new Qn(16238224,110,420);const rc=new W(-.62,.3,-.72).normalize(),G2=new p(new Ht(320,32,20),new Os({side:_i,depthWrite:!1,uniforms:{top:{value:new ne(3878758)},mid:{value:new ne(13197662)},low:{value:new ne(16758906)},bot:{value:new ne(16769200)},sunDir:{value:rc}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));cn.add(G2);const Fl=new p(new Xn(7,32),new Rt({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Ol=new p(new Xn(15,32),new Rt({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:na}));Fl.renderOrder=-2;Ol.renderOrder=-3;cn.add(Ol);cn.add(Fl);const Yb=new vi(16769725,11044703,1.75);cn.add(Yb);const xi=new rs(16761466,2.4);xi.position.copy(rc).multiplyScalar(90);xi.castShadow=!0;xi.shadow.mapSize.set(1024,1024);xi.shadow.camera.left=-42;xi.shadow.camera.right=42;xi.shadow.camera.top=42;xi.shadow.camera.bottom=-42;xi.shadow.camera.near=1;xi.shadow.camera.far=220;xi.shadow.bias=-8e-4;xi.shadow.normalBias=.04;cn.add(xi);cn.add(xi.target);const W2=new rs(10467040,.5);W2.position.set(30,18,40);cn.add(W2);const X2=new rs(16760970,.95);X2.position.set(34,26,88);cn.add(X2);const Eh=new Vt,$b=new Rt({color:8215122,fog:!0}),V1=new Rt({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new p(new B(s,n,s),i%3===0?V1:$b);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Eh.add(o),i%7===0){const r=new p(new Z(.9,1.5,n+14,8),V1);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Eh.add(r)}}cn.add(Eh);const xn=db(cn),gr=Gb({onPick:(i,t)=>{me.found.push(i.id),ko(),Ki(),ro(`وجدت ${i.name} — ${no(t)} من ${no(mc)}`,3e3)},onAllFound:()=>{me.unlockedRide=!0,Ki(),ro("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Jh(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Jh(cn);await Promise.race([xn.ready,new Promise(i=>setTimeout(i,5e3))]);gr.addStreet(cn,xn);let Th=-1/0;xn.places.forEach(i=>{Th=Math.max(Th,i.center.x)});const gc=qb({scene:cn,dockX:Th+18}),$t=H2({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),_e=H2({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});cn.add($t.root);cn.add(_e.root);Jh($t.root);Jh(_e.root);const Bl=Math.PI/2,Us=new W(-20,.06,0);$t.root.position.copy(Us);$t.root.rotation.y=Bl;_e.root.position.set(Us.x+1.2,.12,Us.z+1.6);const dr=new Vt,$l=new p(new On(1.6,.1,8,30),new Rt({color:16767370,transparent:!0,opacity:.95}));$l.rotation.x=-Math.PI/2;$l.position.y=.16;const jh=new p(new Z(.8,.8,8,14,1,!0),new Rt({color:16767370,transparent:!0,opacity:.14,side:xe,depthWrite:!1}));jh.position.y=4;dr.add($l,jh);cn.add(dr);const Re={yaw:Bl+Math.PI,pitch:.33,dist:10.5},Tn=new W(Us.x,1.2,Us.z);let q2=-10,ta="third";const gs=new URLSearchParams(location.search);if(gs.has("px")){const i=parseFloat(gs.get("px")),t=parseFloat(gs.get("pz")),e=xn.heightAt(i,t);$t.root.position.set(i,e,t),_e.root.position.set(i+1.3,e,t+1.7),Re.yaw=parseFloat(gs.get("yaw")||"0"),Re.pitch=parseFloat(gs.get("pitch")||"0.33"),Re.dist=parseFloat(gs.get("dist")||"10.5"),Tn.set(i,1.2,t),gs.has("pyaw")&&($t.root.rotation.y=parseFloat(gs.get("pyaw")))}const G1=gs.has("pyaw")?parseFloat(gs.get("pyaw")):null;function R0(i){for(const t of xn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const hl={x:-14.45,z:-28.2},Zb={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(Zb).map(([i,t])=>[i,{pos:[t.pos[0]+hl.x,t.pos[1],t.pos[2]+hl.z],target:[t.target[0]+hl.x,t.target[1],t.target[2]+hl.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function Kb(i){if(window.__freeCam){const r=window.__freeCam;Pi.position.set(r.pos[0],r.pos[1],r.pos[2]),Pi.lookAt(r.target[0],r.target[1],r.target[2]),$t.root.visible=!1,_e.root.visible=!1;return}if(ta==="first"){const r=$t.root.position.clone();r.y+=1.62;const a=new W(Math.sin($t.root.rotation.y),0,Math.cos($t.root.rotation.y));r.addScaledVector(a,.14),Pi.position.copy(r);const c=new W(-Math.sin(Re.yaw)*Math.cos(Re.pitch),-Math.sin(Re.pitch),-Math.cos(Re.yaw)*Math.cos(Re.pitch));Pi.lookAt(r.clone().add(c)),$t.root.visible=!1;return}$t.root.visible=!0;const t=(xn.interiors||[]).find(r=>Tn.x>r.minX&&Tn.x<r.maxX&&Tn.z>r.minZ&&Tn.z<r.maxZ),e=t?Math.min(Re.dist,4.4):Re.dist,n=new W(Math.sin(Re.yaw)*Math.cos(Re.pitch),Math.sin(Re.pitch),Math.cos(Re.yaw)*Math.cos(Re.pitch)).multiplyScalar(e);let s=Tn.clone().add(n);if(fr==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=Tn.clone().add(r.clone().multiplyScalar(e*c));if(R0(l))break;a=l}a?s=a:(s=Tn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=Tn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=eo.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=eo.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),fr==="interior"&&ys){const r=ys.bounds,a=eo.clamp(s.x,r.minX+.4,r.maxX-.4),c=eo.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(R0(s)){const r=s.clone().sub(Tn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=Tn.clone().add(r.clone().multiplyScalar(c));if(!R0(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);Pi.position.lerp(s,o),Pi.lookAt(Tn)}const so={x:0,y:0,active:!1},_s=new Set,ea=un("joyBase"),Jb=un("joyKnob");let zl=null,Ah={x:0,y:0};const Ja=46;function Y2(i,t){Jb.style.transform=`translate(${i}px, ${t}px)`}ea.addEventListener("pointerdown",i=>{zl=i.pointerId;const t=ea.getBoundingClientRect();Ah={x:t.left+t.width/2,y:t.top+t.height/2},ea.setPointerCapture(i.pointerId),Z2(i),i.preventDefault()});ea.addEventListener("pointermove",i=>{i.pointerId===zl&&Z2(i)});function $2(i){i.pointerId===zl&&(zl=null,so.x=0,so.y=0,so.active=!1,Y2(0,0))}ea.addEventListener("pointerup",$2);ea.addEventListener("pointercancel",$2);function Z2(i){let t=i.clientX-Ah.x,e=i.clientY-Ah.y;const n=Math.hypot(t,e);n>Ja&&(t=t/n*Ja,e=e/n*Ja),Y2(t,e),so.x=t/Ja,so.y=-e/Ja,so.active=!0}let _c=null,bl={x:0,y:0};da.addEventListener("pointerdown",i=>{_c=i.pointerId,bl={x:i.clientX,y:i.clientY},da.setPointerCapture(i.pointerId)});da.addEventListener("pointermove",i=>{if(i.pointerId!==_c)return;const t=i.clientX-bl.x,e=i.clientY-bl.y;bl={x:i.clientX,y:i.clientY},Re.yaw-=t*.006,Re.pitch=eo.clamp(Re.pitch+e*.004,.08,1),q2=performance.now()/1e3});da.addEventListener("pointerup",i=>{i.pointerId===_c&&(_c=null)});da.addEventListener("pointercancel",()=>{_c=null});window.addEventListener("keydown",i=>_s.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>_s.delete(i.key.toLowerCase()));function jb(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let W1=null;function ro(i,t=3600){const e=un("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(W1),W1=setTimeout(()=>e.classList.add("hidden"),t)}function ko(){un("coins").textContent=no(me.coins),un("stops").textContent=`محطة ${no(me.stopsDone)} / ١٣`;const i=me.love>=15?3:me.love>=10?2:me.love>=5?1:0;un("love").textContent=`القرب: ${Ds.loveTiers[i]}`,un("found").textContent=`${no(me.found.length)} / ${no(mc)}`}function Oo(i,t){const e=un("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Ki(){if(Qa)try{localStorage.setItem(V2,JSON.stringify({v:1,coins:me.coins,love:me.love,stopsDone:me.stopsDone,visited:me.visited,found:me.found,x:$t.root.position.x,z:$t.root.position.z,inside:me.inside,cam:ta,introSeen:me.introSeen,savedAt:Date.now()}))}catch{}}function Qb(){try{const i=localStorage.getItem(V2);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function t3(i){me.coins=i.coins||0,me.love=i.love||0,me.stopsDone=i.stopsDone||0,me.visited=Array.isArray(i.visited)?i.visited.slice():[],me.found=Array.isArray(i.found)?i.found.slice():[],gr.setFound(me.found),me.introSeen=!!i.introSeen,i.cam&&J2(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&($t.root.position.set(i.x,xn.heightAt(i.x,i.z),i.z),_e.root.position.set(i.x+1.2,xn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),Tn.set(i.x,1.2,i.z)),ko(),i.inside&&Zh(i.inside)&&tu(i.inside,!0)}function e3(){me.coins=0,me.love=0,me.stopsDone=0,me.visited=[],me.found=[],gr.setFound([]),$t.root.position.copy(Us),_e.root.position.set(Us.x+1.2,.12,Us.z+1.6),Tn.set(Us.x,1.2,Us.z),$t.root.rotation.y=Bl,Re.yaw=Bl+Math.PI,ko()}function X1({title:i,lines:t=[],buttons:e=[]}){un("ovTitle").textContent=i;const n=un("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=un("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),un("overlay").classList.remove("hidden")}function ul(){un("overlay").classList.add("hidden")}function n3(){const i=un("placesList");i.innerHTML="";let t=null,e=null;if(me.inside)t=me.inside,e="in";else{let s=1/0;Fo.forEach(o=>{const r=xn.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-$t.root.position.x,r.entrance.z-$t.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(Fo.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(me.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?no(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{un("placesPanel").classList.add("hidden"),me.inside&&Zl(!0);const l=xn.places.get(s.id);$t.root.position.set(l.entrance.x,xn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),_e.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),Tn.set(l.entrance.x,1.2,l.entrance.z),Qh(l,l.entrance.x,l.entrance.z),ro(s.blurb,5200),Ki()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}un("placesBtn").onclick=()=>{un("placesPanel").classList.remove("hidden"),n3()};un("closePlaces").onclick=()=>un("placesPanel").classList.add("hidden");const C0=new Map;let ys=null,fr="street";function Qh(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||($t.root.rotation.y=Math.atan2(n,s),Re.yaw=Math.atan2(-n,-s))}function tu(i,t=!1){const e=Zh(i);if(!e)return;if(!C0.has(i)){const s=kb(e);gr.addInterior(i,s),C0.set(i,s)}const n=C0.get(i);ys=n,fr="interior",me.inside=i,cn.remove($t.root),cn.remove(_e.root),cn.remove(dr),n.scene.add($t.root),n.scene.add(_e.root),$t.root.position.set(0,0,1.6),$t.root.rotation.y=Math.PI,_e.root.position.set(1.7,0,2.7),Tn.set(0,1.6,1.6),Re.dist=n.camDist||11,Re.yaw=0,Re.pitch=.33,un("exitBtn").classList.remove("hidden"),Oo(null),t||ro(e.blurb,4200),Ki()}function Zl(i=!1){const t=me.inside;if(!t)return;const e=xn.places.get(t);ys.scene.remove($t.root),ys.scene.remove(_e.root),cn.add($t.root),cn.add(_e.root),cn.add(dr),$t.root.position.set(e.entrance.x,xn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),_e.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),Tn.set(e.entrance.x,1.2,e.entrance.z),Qh(e,e.entrance.x,e.entrance.z+2.2),Re.dist=11,fr="street",me.inside=null,ys=null,un("exitBtn").classList.add("hidden"),Oo(null),i||Ki()}un("exitBtn").onclick=()=>Zl(!1);function K2(){gc.active||(fr==="interior"&&Zl(!0),gc.start(),Re.yaw=-Math.PI/2,Re.pitch=.26,Re.dist=9.5,ro("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function i3(){const i=xn.places.get("nile");i&&($t.root.position.set(i.entrance.x,xn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),_e.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),Tn.set(i.entrance.x,1.2,i.entrance.z),Qh(i,i.entrance.x,i.entrance.z+2.2),Re.dist=11,ro("وصلنا المرسى تاني",3600),Ki())}function J2(i,t){ta=i==="first"?"first":"third",$t.root.visible=ta==="third",un("camBtn").textContent=ta==="third"?"أول شخص":"خلف الشخص",t||Ki()}un("camBtn").onclick=()=>J2(ta==="third"?"first":"third",!1);function s3(){return WS.find(i=>!me.visited.includes(i.id))||null}function o3(i){if(me.visited.includes(i.id))return;me.visited.push(i.id),me.stopsDone=me.visited.length,me.coins+=5,ko();const t=13-me.stopsDone;ro(`محطة ${no(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${no(t)}`:" · خلصت الجولة!"}`,4200),Ki()}const Lo=new W;let q1=0,fl=0,P0=0;function j2(){let i=so.x,t=so.y,e=Math.hypot(i,t);return e<.12&&(i=(_s.has("d")||_s.has("arrowright")?1:0)-(_s.has("a")||_s.has("arrowleft")?1:0),t=(_s.has("w")||_s.has("arrowup")?1:0)-(_s.has("s")||_s.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function ac(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function El(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,jb(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=ac(i.root.rotation.y,r,Math.min(1,n*12))}function r3(i){const{ix:t,iy:e,mag:n}=j2(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new W(-Math.sin(Re.yaw),0,-Math.cos(Re.yaw)),u=new W(Math.cos(Re.yaw),0,-Math.sin(Re.yaw));Lo.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||_s.has("shift");const f=o?5.2:2.3;El($t,Lo,f,i,xn.colliders,xn.heightAt),$t.play(o?"run":"walk"),$t.mixer.timeScale=eo.clamp(f/(o?3.23:1.6),.7,1.9),P0+=f*i,performance.now()/1e3-q2>1.1&&(Re.yaw=ac(Re.yaw,$t.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new W(-Lo.x,0,-Lo.z).multiplyScalar(.35),y=new W(Lo.z,0,-Lo.x).multiplyScalar(.5),m=$t.root.position.clone().add(x).add(y),_=m.clone().sub(_e.root.position);_.y=0;const M=_.length();if(M>14)_e.root.position.set(m.x,$t.root.position.y,m.z),_e.play("idle");else if(M>.35){const v=_.normalize(),b=Math.min(f*1.15,6.2);El(_e,v,b,i,xn.colliders,xn.heightAt),_e.play(o?"run":"walk"),_e.mixer.timeScale=_e.current==="run"?1.05:.95+Math.min(n,1)*.35}else _e.play("idle"),_e.root.rotation.y=ac(_e.root.rotation.y,$t.root.rotation.y,Math.min(1,i*4));fl+=i,fl>17&&(fl=0,ro(Ds.emyLines[q1%Ds.emyLines.length],4200),q1+=1)}else{$t.play("idle");const l=new W(Math.sin($t.root.rotation.y),0,Math.cos($t.root.rotation.y)),d=$t.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new W(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(_e.root.position);h.y=0;const u=h.length();if(u>8)_e.root.position.set(d.x,$t.root.position.y,d.z),_e.root.rotation.y=$t.root.rotation.y,_e.play("idle");else if(u>.26){const f=h.normalize();El(_e,f,1.9,i,xn.colliders,xn.heightAt),_e.play("walk"),_e.mixer.timeScale=1.15}else _e.play("idle"),_e.root.rotation.y=ac(_e.root.rotation.y,$t.root.rotation.y,Math.min(1,i*4));fl=0}Tn.lerp(new W($t.root.position.x,$t.root.position.y+1.25,$t.root.position.z),Math.min(1,i*8));const r=s3();if(r){const l=xn.places.get(r.id);dr.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(P0*1.6)*.06;$l.scale.setScalar(d),jh.material.opacity=.1+Math.sin(P0*1.6)*.03,dr.visible=!0}else dr.visible=!1;let a=null,c=1e9;for(const l of Fo){const d=xn.places.get(l.id),h=Math.hypot(d.entrance.x-$t.root.position.x,d.entrance.z-$t.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&o3(a.place),a.place.id==="villa"?Oo(null):Oo(a.place.enterLabel,()=>tu(a.place.id))):Oo(null),gr.update(i,$t.root.position,cn),xn.update(i)}function a3(i){const{ix:t,iy:e,mag:n}=j2();if(n>.12){const c=t/n,l=e/n,d=new W(-Math.sin(Re.yaw),0,-Math.cos(Re.yaw)),h=new W(Math.cos(Re.yaw),0,-Math.sin(Re.yaw));Lo.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=$t.root.position.clone();El($t,Lo,u,i,[],()=>0);const x=ys.bounds;$t.root.position.x=eo.clamp($t.root.position.x,x.minX,x.maxX),$t.root.position.z=eo.clamp($t.root.position.z,x.minZ,x.maxZ-1.6),$t.play("walk"),$t.mixer.timeScale=eo.clamp(u/1.6,.7,1.9);const y=f.clone().sub(_e.root.position);if(y.y=0,y.length()>.5){const m=y.normalize();_e.root.position.addScaledVector(m,Math.min(u*1.1,4)*i),_e.root.rotation.y=ac(_e.root.rotation.y,Math.atan2(m.x,m.z),Math.min(1,i*10)),_e.play("walk")}else _e.play("idle")}else $t.play("idle"),_e.play("idle");Tn.lerp(new W($t.root.position.x,$t.root.position.y+1.15,$t.root.position.z),Math.min(1,i*8));const o=ys.hotspot,r=Math.hypot($t.root.position.x-o.x,$t.root.position.z-o.z),a=Zh(me.inside);r<o.r+.8?me.inside==="nile"&&me.found.length>=mc?Oo("اركب الفلوكة",()=>K2()):Oo(a.hotspotLabel,()=>{me.coins+=2,me.love+=1,ko(),ro(`${a.hotspotLabel} — +٢ عملة`,3200),Ki()}):Oo(Ds.exit,()=>Zl(!1)),gr.update(i,$t.root.position,ys.scene),ys.update(i)}const c3=new PS;let Y1=!1;function Q2(){const i=Math.min(c3.getDelta(),.05);if(gc.active){const e=gc.update(i,$t.root,_e.root);Tn.lerp(new W($t.root.position.x,$t.root.position.y+1.15,$t.root.position.z),Math.min(1,i*8)),$t.play("idle"),_e.play("idle"),e&&e.done&&i3()}else fr==="street"?r3(i):a3(i);G1!==null&&($t.root.rotation.y=G1),Kb(i),$t.mixer.update(i),_e.mixer.update(i);const t=$t.root.position;xi.position.copy(t).addScaledVector(rc,90),xi.target.position.copy(t),xi.target.updateMatrixWorld(),G2.position.copy(Pi.position),Ol.position.copy(Pi.position).addScaledVector(rc,300),Fl.position.copy(Pi.position).addScaledVector(rc,300),Ol.lookAt(Pi.position),Fl.lookAt(Pi.position),ks.render(fr==="street"?cn:ys.scene,Pi),Y1||(Y1=!0,un("loading").classList.add("hidden"),l3()),requestAnimationFrame(Q2)}function l3(){if(gs.has("px")){ul(),me.introSeen=!0,Qa=!0,ko();return}const i=Qb();i&&i.introSeen?X1({title:Ds.resume,lines:[],buttons:[{label:Ds.resumeYes,cls:"primary",onClick:()=>{ul(),Qa=!0,t3(i)}},{label:Ds.resumeNo,cls:"ghost",onClick:()=>{ul(),e3(),me.introSeen=!0,Qa=!0,Ki()}}]}):X1({title:Ds.title,lines:Ds.intro,buttons:[{label:Ds.start,cls:"primary",onClick:()=>{ul(),me.introSeen=!0,Qa=!0,Ki()}}]}),ko()}window.__dbg={player:$t,emy:_e,cam:Re,camera:Pi,scene:cn,renderer:ks,input:so,enterPlace:tu,collectibles:gr,ride:gc,startRide:K2,state:me,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{Pi.aspect=window.innerWidth/window.innerHeight,Pi.updateProjectionMatrix(),ks.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Ki()});window.addEventListener("pagehide",Ki);ko();Q2();
