(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vh="169",dg=0,am=1,hg=2,k1=1,H1=2,Xs=3,Po=0,di=1,Ee=2,To=0,Gr=1,$r=2,cm=3,lm=4,ug=5,Qo=100,fg=101,pg=102,mg=103,gg=104,_g=200,xg=201,wg=202,vg=203,S0=204,b0=205,yg=206,Mg=207,Sg=208,bg=209,Eg=210,Tg=211,Ag=212,Rg=213,Cg=214,E0=0,T0=1,A0=2,Zr=3,R0=4,C0=5,P0=6,I0=7,V1=0,Pg=1,Ig=2,Ao=0,Lg=1,Dg=2,Ug=3,G1=4,Ng=5,Fg=6,Og=7,W1=300,Kr=301,Jr=302,L0=303,D0=304,Ll=306,Ze=1e3,li=1001,U0=1002,Ri=1003,Bg=1004,bc=1005,cs=1006,Ld=1007,er=1008,Js=1009,X1=1010,q1=1011,tc=1012,yh=1013,ir=1014,Ts=1015,ia=1016,Mh=1017,Sh=1018,jr=1020,Y1=35902,$1=1021,Z1=1022,ds=1023,K1=1024,J1=1025,Wr=1026,Qr=1027,bh=1028,Eh=1029,j1=1030,Th=1031,Ah=1033,rl=33776,al=33777,cl=33778,ll=33779,N0=35840,F0=35841,O0=35842,B0=35843,z0=36196,k0=37492,H0=37496,V0=37808,G0=37809,W0=37810,X0=37811,q0=37812,Y0=37813,$0=37814,Z0=37815,K0=37816,J0=37817,j0=37818,Q0=37819,th=37820,eh=37821,dl=36492,nh=36494,ih=36495,Q1=36283,sh=36284,oh=36285,rh=36286,zg=2200,kg=2201,Hg=2202,xl=2300,ah=2301,Dd=2302,zr=2400,kr=2401,wl=2402,Rh=2500,Vg=2501,Gg=3200,Wg=3201,t2=0,Xg=1,Eo="",ve="srgb",Do="srgb-linear",Ch="display-p3",Dl="display-p3-linear",vl="linear",dn="srgb",yl="rec709",Ml="p3",wr=7680,dm=519,qg=512,Yg=513,$g=514,e2=515,Zg=516,Kg=517,Jg=518,jg=519,ch=35044,hm="300 es",qs=2e3,Sl=2001;class rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let um=1234567;const qa=Math.PI/180,ta=180/Math.PI;function us(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]).toLowerCase()}function Xn(i,t,e){return Math.max(t,Math.min(e,i))}function Ph(i,t){return(i%t+t)%t}function Qg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function t_(i,t,e){return i!==t?(e-i)/(t-i):0}function Ya(i,t,e){return(1-e)*i+e*t}function e_(i,t,e,n){return Ya(i,t,1-Math.exp(-e*n))}function n_(i,t=1){return t-Math.abs(Ph(i,t*2)-t)}function i_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function s_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function o_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function r_(i,t){return i+Math.random()*(t-i)}function a_(i){return i*(.5-Math.random())}function c_(i){i!==void 0&&(um=i);let t=um+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l_(i){return i*qa}function d_(i){return i*ta}function h_(i){return(i&i-1)===0&&i!==0}function u_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function f_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p_(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ys={DEG2RAD:qa,RAD2DEG:ta,generateUUID:us,clamp:Xn,euclideanModulo:Ph,mapLinear:Qg,inverseLerp:t_,lerp:Ya,damp:e_,pingpong:n_,smoothstep:i_,smootherstep:s_,randInt:o_,randFloat:r_,randFloatSpread:a_,seededRandom:c_,degToRad:l_,radToDeg:d_,isPowerOfTwo:h_,ceilPowerOfTwo:u_,floorPowerOfTwo:f_,setQuaternionFromProperEuler:p_,normalize:Je,denormalize:ls};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Se{constructor(t,e,n,s,o,r,a,c,l){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],y=s[0],p=s[3],m=s[6],M=s[1],w=s[4],S=s[7],D=s[2],A=s[5],C=s[8];return o[0]=r*y+a*M+c*D,o[3]=r*p+a*w+c*A,o[6]=r*m+a*S+c*C,o[1]=l*y+d*M+h*D,o[4]=l*p+d*w+h*A,o[7]=l*m+d*S+h*C,o[2]=u*y+f*M+x*D,o[5]=u*p+f*w+x*A,o[8]=u*m+f*S+x*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,x=e*h+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return t[0]=h*y,t[1]=(s*l-d*n)*y,t[2]=(a*n-s*r)*y,t[3]=u*y,t[4]=(d*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ud.makeScale(t,e)),this}rotate(t){return this.premultiply(Ud.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ud.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ud=new Se;function n2(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ec(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m_(){const i=ec("canvas");return i.style.display="block",i}const fm={};function hl(i){i in fm||(fm[i]=!0,console.warn(i))}function g_(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function __(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function x_(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pm=new Se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mm=new Se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pa={[Do]:{transfer:vl,primaries:yl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:dn,primaries:yl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Dl]:{transfer:vl,primaries:Ml,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(mm),fromReference:i=>i.applyMatrix3(pm)},[Ch]:{transfer:dn,primaries:Ml,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(mm),fromReference:i=>i.applyMatrix3(pm).convertLinearToSRGB()}},w_=new Set([Do,Dl]),$e={enabled:!0,_workingColorSpace:Do,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!w_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Pa[t].toReference,s=Pa[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Pa[i].primaries},getTransfer:function(i){return i===Eo?vl:Pa[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Pa[t].luminanceCoefficients)}};function Xr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nd(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vr;class v_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vr===void 0&&(vr=ec("canvas")),vr.width=t.width,vr.height=t.height;const n=vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ec("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Xr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xr(e[n]/255)*255):e[n]=Xr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let y_=0;class i2{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Fd(s[r].image)):o.push(Fd(s[r]))}else o=Fd(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Fd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?v_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let M_=0;class Qn extends rr{constructor(t=Qn.DEFAULT_IMAGE,e=Qn.DEFAULT_MAPPING,n=li,s=li,o=cs,r=er,a=ds,c=Js,l=Qn.DEFAULT_ANISOTROPY,d=Eo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=us(),this.name="",this.source=new i2(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==W1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ze:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case U0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ze:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case U0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=W1;Qn.DEFAULT_ANISOTROPY=1;class Ke{constructor(t=0,e=0,n=0,s=1){Ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,S=(f+1)/2,D=(m+1)/2,A=(d+u)/4,C=(h+y)/4,O=(x+p)/4;return w>S&&w>D?w<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(w),s=A/n,o=C/n):S>D?S<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),n=A/s,o=O/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=C/o,s=O/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-x)*(p-x)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-y)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class S_ extends rr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new i2(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Io extends S_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class s2 extends Qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class b_ extends Qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],x=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=y;return}if(h!==y||c!==u||l!==f||d!==x){let p=1-a;const m=c*u+l*f+d*x+h*y,M=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const D=Math.sqrt(w),A=Math.atan2(D,m*M);p=Math.sin(p*A)/D,a=Math.sin(a*A)/D}const S=a*M;if(c=c*p+u*S,l=l*p+f*S,d=d*p+x*S,h=h*p+y*S,p===1-a){const D=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=D,l*=D,d*=D,h*=D}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*f-l*u,t[e+1]=c*x+d*u+l*h-a*f,t[e+2]=l*x+d*f+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gm.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Od.copy(this).projectOnVector(t),this.sub(Od)}reflect(t){return this.sub(Od.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Od=new W,gm=new Zs;class ar{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Qi):Qi.fromBufferAttribute(o,r),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ec.copy(n.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),Tc.subVectors(this.max,Ia),yr.subVectors(t.a,Ia),Mr.subVectors(t.b,Ia),Sr.subVectors(t.c,Ia),so.subVectors(Mr,yr),oo.subVectors(Sr,Mr),Ho.subVectors(yr,Sr);let e=[0,-so.z,so.y,0,-oo.z,oo.y,0,-Ho.z,Ho.y,so.z,0,-so.x,oo.z,0,-oo.x,Ho.z,0,-Ho.x,-so.y,so.x,0,-oo.y,oo.x,0,-Ho.y,Ho.x,0];return!Bd(e,yr,Mr,Sr,Tc)||(e=[1,0,0,0,1,0,0,0,1],!Bd(e,yr,Mr,Sr,Tc))?!1:(Ac.crossVectors(so,oo),e=[Ac.x,Ac.y,Ac.z],Bd(e,yr,Mr,Sr,Tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fs=[new W,new W,new W,new W,new W,new W,new W,new W],Qi=new W,Ec=new ar,yr=new W,Mr=new W,Sr=new W,so=new W,oo=new W,Ho=new W,Ia=new W,Tc=new W,Ac=new W,Vo=new W;function Bd(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Vo.fromArray(i,o);const a=s.x*Math.abs(Vo.x)+s.y*Math.abs(Vo.y)+s.z*Math.abs(Vo.z),c=t.dot(Vo),l=e.dot(Vo),d=n.dot(Vo);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const E_=new ar,La=new W,zd=new W;class dc{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):E_.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);const e=La.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(zd)),this.expandByPoint(La.copy(t.center).sub(zd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Os=new W,kd=new W,Rc=new W,ro=new W,Hd=new W,Cc=new W,Vd=new W;class T_{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kd.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(kd);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Rc),a=ro.dot(this.direction),c=-ro.dot(Rc),l=ro.lengthSq(),d=Math.abs(1-r*r);let h,u,f,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const y=1/d;h*=y,u*=y,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kd).addScaledVector(Rc,u),f}intersectSphere(t,e){Os.subVectors(t.center,this.origin);const n=Os.dot(this.direction),s=Os.dot(Os)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,n,s,o){Hd.subVectors(e,t),Cc.subVectors(n,t),Vd.crossVectors(Hd,Cc);let r=this.direction.dot(Vd),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ro.subVectors(this.origin,t);const c=a*this.direction.dot(Cc.crossVectors(ro,Cc));if(c<0)return null;const l=a*this.direction.dot(Hd.cross(ro));if(l<0||c+l>r)return null;const d=-a*ro.dot(Vd);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),o=1/br.setFromMatrixColumn(t,1).length(),r=1/br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u+y*a,e[4]=x*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-x,e[6]=y+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u-y*a,e[4]=-r*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*d,e[9]=y-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=x*l-f,e[8]=u*l+y,e[1]=c*h,e[5]=y*l+u,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=y-u*h,e[8]=x*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+x,e[10]=u-y*h}else if(t.order==="XZY"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+y,e[5]=r*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A_,t,R_)}lookAt(t,e,n){const s=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),ao.crossVectors(n,Di),ao.lengthSq()===0&&(Math.abs(n.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),ao.crossVectors(n,Di)),ao.normalize(),Pc.crossVectors(Di,ao),s[0]=ao.x,s[4]=Pc.x,s[8]=Di.x,s[1]=ao.y,s[5]=Pc.y,s[9]=Di.y,s[2]=ao.z,s[6]=Pc.z,s[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],y=n[6],p=n[10],m=n[14],M=n[3],w=n[7],S=n[11],D=n[15],A=s[0],C=s[4],O=s[8],P=s[12],_=s[1],v=s[5],F=s[9],L=s[13],B=s[2],H=s[6],k=s[10],J=s[14],X=s[3],at=s[7],pt=s[11],rt=s[15];return o[0]=r*A+a*_+c*B+l*X,o[4]=r*C+a*v+c*H+l*at,o[8]=r*O+a*F+c*k+l*pt,o[12]=r*P+a*L+c*J+l*rt,o[1]=d*A+h*_+u*B+f*X,o[5]=d*C+h*v+u*H+f*at,o[9]=d*O+h*F+u*k+f*pt,o[13]=d*P+h*L+u*J+f*rt,o[2]=x*A+y*_+p*B+m*X,o[6]=x*C+y*v+p*H+m*at,o[10]=x*O+y*F+p*k+m*pt,o[14]=x*P+y*L+p*J+m*rt,o[3]=M*A+w*_+S*B+D*X,o[7]=M*C+w*v+S*H+D*at,o[11]=M*O+w*F+S*k+D*pt,o[15]=M*P+w*L+S*J+D*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],y=t[7],p=t[11],m=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+y*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],y=t[13],p=t[14],m=t[15],M=h*p*l-y*u*l+y*c*f-a*p*f-h*c*m+a*u*m,w=x*u*l-d*p*l-x*c*f+r*p*f+d*c*m-r*u*m,S=d*y*l-x*h*l+x*a*f-r*y*f-d*a*m+r*h*m,D=x*h*c-d*y*c-x*a*u+r*y*u+d*a*p-r*h*p,A=e*M+n*w+s*S+o*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=M*C,t[1]=(y*u*o-h*p*o-y*s*f+n*p*f+h*s*m-n*u*m)*C,t[2]=(a*p*o-y*c*o+y*s*l-n*p*l-a*s*m+n*c*m)*C,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*C,t[4]=w*C,t[5]=(d*p*o-x*u*o+x*s*f-e*p*f-d*s*m+e*u*m)*C,t[6]=(x*c*o-r*p*o-x*s*l+e*p*l+r*s*m-e*c*m)*C,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*C,t[8]=S*C,t[9]=(x*h*o-d*y*o-x*n*f+e*y*f+d*n*m-e*h*m)*C,t[10]=(r*y*o-x*a*o+x*n*l-e*y*l-r*n*m+e*a*m)*C,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*C,t[12]=D*C,t[13]=(d*y*s-x*h*s+x*n*u-e*y*u-d*n*p+e*h*p)*C,t[14]=(x*a*s-r*y*s-x*n*c+e*y*c+r*n*p-e*a*p)*C,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,x=o*h,y=r*d,p=r*h,m=a*h,M=c*l,w=c*d,S=c*h,D=n.x,A=n.y,C=n.z;return s[0]=(1-(y+m))*D,s[1]=(f+S)*D,s[2]=(x-w)*D,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(u+m))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(x+w)*C,s[9]=(p-M)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=br.set(s[0],s[1],s[2]).length();const r=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ts.copy(this);const l=1/o,d=1/r,h=1/a;return ts.elements[0]*=l,ts.elements[1]*=l,ts.elements[2]*=l,ts.elements[4]*=d,ts.elements[5]*=d,ts.elements[6]*=d,ts.elements[8]*=h,ts.elements[9]*=h,ts.elements[10]*=h,e.setFromRotationMatrix(ts),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=qs){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,x;if(a===qs)f=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Sl)f=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=qs){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let x,y;if(a===qs)x=(r+o)*h,y=-2*h;else if(a===Sl)x=o*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const br=new W,ts=new Fe,A_=new W(0,0,0),R_=new W(1,1,1),ao=new W,Pc=new W,Di=new W,_m=new Fe,xm=new Zs;class As{constructor(t=0,e=0,n=0,s=As.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _m.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_m,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xm.setFromEuler(this),this.setFromQuaternion(xm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}As.DEFAULT_ORDER="XYZ";class o2{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let C_=0;const wm=new W,Er=new Zs,Bs=new Fe,Ic=new W,Da=new W,P_=new W,I_=new Zs,vm=new W(1,0,0),ym=new W(0,1,0),Mm=new W(0,0,1),Sm={type:"added"},L_={type:"removed"},Tr={type:"childadded",child:null},Gd={type:"childremoved",child:null};class Ln extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const t=new W,e=new As,n=new Zs,s=new W(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Se}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new o2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(vm,t)}rotateY(t){return this.rotateOnAxis(ym,t)}rotateZ(t){return this.rotateOnAxis(Mm,t)}translateOnAxis(t,e){return wm.copy(t).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vm,t)}translateY(t){return this.translateOnAxis(ym,t)}translateZ(t){return this.translateOnAxis(Mm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ic.copy(t):Ic.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bs.lookAt(Da,Ic,this.up):Bs.lookAt(Ic,Da,this.up),this.quaternion.setFromRotationMatrix(Bs),s&&(Bs.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Bs),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sm),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L_),Gd.child=t,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sm),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,P_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,I_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ln.DEFAULT_UP=new W(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const es=new W,zs=new W,Wd=new W,ks=new W,Ar=new W,Rr=new W,bm=new W,Xd=new W,qd=new W,Yd=new W,$d=new Ke,Zd=new Ke,Kd=new Ke;class Ki{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),es.subVectors(t,e),s.cross(es);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){es.subVectors(s,e),zs.subVectors(n,e),Wd.subVectors(t,e);const r=es.dot(es),a=es.dot(zs),c=es.dot(Wd),l=zs.dot(zs),d=zs.dot(Wd),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ks)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ks.x),c.addScaledVector(r,ks.y),c.addScaledVector(a,ks.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return $d.setScalar(0),Zd.setScalar(0),Kd.setScalar(0),$d.fromBufferAttribute(t,e),Zd.fromBufferAttribute(t,n),Kd.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector($d,o.x),r.addScaledVector(Zd,o.y),r.addScaledVector(Kd,o.z),r}static isFrontFacing(t,e,n,s){return es.subVectors(n,e),zs.subVectors(t,e),es.cross(zs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),es.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ki.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ki.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ar.subVectors(s,n),Rr.subVectors(o,n),Xd.subVectors(t,n);const c=Ar.dot(Xd),l=Rr.dot(Xd);if(c<=0&&l<=0)return e.copy(n);qd.subVectors(t,s);const d=Ar.dot(qd),h=Rr.dot(qd);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Ar,r);Yd.subVectors(t,o);const f=Ar.dot(Yd),x=Rr.dot(Yd);if(x>=0&&f<=x)return e.copy(o);const y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Rr,a);const p=d*x-f*h;if(p<=0&&h-d>=0&&f-x>=0)return bm.subVectors(o,s),a=(h-d)/(h-d+(f-x)),e.copy(s).addScaledVector(bm,a);const m=1/(p+y+u);return r=y*m,a=u*m,e.copy(n).addScaledVector(Ar,r).addScaledVector(Rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const r2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},co={h:0,s:0,l:0},Lc={h:0,s:0,l:0};function Jd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$e.workingColorSpace){if(t=Ph(t,1),e=Xn(e,0,1),n=Xn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Jd(r,o,t+1/3),this.g=Jd(r,o,t),this.b=Jd(r,o,t-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=r2[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}copyLinearToSRGB(t){return this.r=Nd(t.r),this.g=Nd(t.g),this.b=Nd(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return $e.fromWorkingColorSpace(ii.copy(this),t),Math.round(Xn(ii.r*255,0,255))*65536+Math.round(Xn(ii.g*255,0,255))*256+Math.round(Xn(ii.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.fromWorkingColorSpace(ii.copy(this),e);const n=ii.r,s=ii.g,o=ii.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=$e.workingColorSpace){return $e.fromWorkingColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=ve){$e.fromWorkingColorSpace(ii.copy(this),t);const e=ii.r,n=ii.g,s=ii.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(co),this.setHSL(co.h+t,co.s+e,co.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(co),t.getHSL(Lc);const n=Ya(co.h,Lc.h,e),s=Ya(co.s,Lc.s,e),o=Ya(co.l,Lc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ii=new ie;ie.NAMES=r2;let D_=0;class sa extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Gr,this.side=Po,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=S0,this.blendDst=b0,this.blendEquation=Qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(n.blending=this.blending),this.side!==Po&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==S0&&(n.blendSrc=this.blendSrc),this.blendDst!==b0&&(n.blendDst=this.blendDst),this.blendEquation!==Qo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nt extends sa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=V1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Mn=new W,Dc=new Ot;class zi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Ts,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dc.fromBufferAttribute(this,e),Dc.applyMatrix3(t),this.setXY(e,Dc.x,Dc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),o=Je(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ch&&(t.usage=this.usage),t}}class a2 extends zi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class c2 extends zi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends zi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let U_=0;const qi=new Fe,jd=new Ln,Cr=new W,Ui=new ar,Ua=new ar,Hn=new W;class Fn extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n2(t)?c2:a2)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Se().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,e,n){return qi.makeTranslation(t,e,n),this.applyMatrix4(qi),this}scale(t,e,n){return qi.makeScale(t,e,n),this.applyMatrix4(qi),this}lookAt(t){return jd.lookAt(t),jd.updateMatrix(),this.applyMatrix4(jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ua.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(Ui.min,Ua.min),Ui.expandByPoint(Hn),Hn.addVectors(Ui.max,Ua.max),Ui.expandByPoint(Hn)):(Ui.expandByPoint(Ua.min),Ui.expandByPoint(Ua.max))}Ui.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Hn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Hn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Hn.fromBufferAttribute(a,l),c&&(Cr.fromBufferAttribute(t,l),Hn.add(Cr)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<n.count;O++)a[O]=new W,c[O]=new W;const l=new W,d=new W,h=new W,u=new Ot,f=new Ot,x=new Ot,y=new W,p=new W;function m(O,P,_){l.fromBufferAttribute(n,O),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,O),f.fromBufferAttribute(o,P),x.fromBufferAttribute(o,_),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const v=1/(f.x*x.y-x.x*f.y);isFinite(v)&&(y.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(v),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(v),a[O].add(y),a[P].add(y),a[_].add(y),c[O].add(p),c[P].add(p),c[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let O=0,P=M.length;O<P;++O){const _=M[O],v=_.start,F=_.count;for(let L=v,B=v+F;L<B;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const w=new W,S=new W,D=new W,A=new W;function C(O){D.fromBufferAttribute(s,O),A.copy(D);const P=a[O];w.copy(P),w.sub(D.multiplyScalar(D.dot(P))).normalize(),S.crossVectors(A,P);const v=S.dot(c[O])<0?-1:1;r.setXYZW(O,w.x,w.y,w.z,v)}for(let O=0,P=M.length;O<P;++O){const _=M[O],v=_.start,F=_.count;for(let L=v,B=v+F;L<B;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new W,o=new W,r=new W,a=new W,c=new W,l=new W,d=new W,h=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*d;for(let m=0;m<d;m++)u[x++]=l[f++]}return new zi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Em=new Fe,Go=new T_,Uc=new dc,Tm=new W,Nc=new W,Fc=new W,Oc=new W,Qd=new W,Bc=new W,Am=new W,zc=new W;class g extends Ln{constructor(t=new Fn,e=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Bc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(Qd.fromBufferAttribute(h,t),r?Bc.addScaledVector(Qd,d):Bc.addScaledVector(Qd.sub(e),d))}e.add(Bc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(o),Go.copy(t.ray).recast(t.near),!(Uc.containsPoint(Go.origin)===!1&&(Go.intersectSphere(Uc,Tm)===null||Go.origin.distanceToSquared(Tm)>(t.far-t.near)**2))&&(Em.copy(o).invert(),Go.copy(t.ray).applyMatrix4(Em),!(n.boundingBox!==null&&Go.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Go)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,D=w;S<D;S+=3){const A=a.getX(S),C=a.getX(S+1),O=a.getX(S+2);s=kc(this,m,t,n,l,d,h,A,C,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){const M=a.getX(p),w=a.getX(p+1),S=a.getX(p+2);s=kc(this,r,t,n,l,d,h,M,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,D=w;S<D;S+=3){const A=S,C=S+1,O=S+2;s=kc(this,m,t,n,l,d,h,A,C,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){const M=p,w=p+1,S=p+2;s=kc(this,r,t,n,l,d,h,M,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function N_(i,t,e,n,s,o,r,a){let c;if(t.side===di?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Po,a),c===null)return null;zc.copy(a),zc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zc);return l<e.near||l>e.far?null:{distance:l,point:zc.clone(),object:i}}function kc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Nc),i.getVertexPosition(c,Fc),i.getVertexPosition(l,Oc);const d=N_(i,t,e,n,Nc,Fc,Oc,Am);if(d){const h=new W;Ki.getBarycoord(Am,Nc,Fc,Oc,h),s&&(d.uv=Ki.getInterpolatedAttribute(s,a,c,l,h,new Ot)),o&&(d.uv1=Ki.getInterpolatedAttribute(o,a,c,l,h,new Ot)),r&&(d.normal=Ki.getInterpolatedAttribute(r,a,c,l,h,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new W,materialIndex:0};Ki.getNormal(Nc,Fc,Oc,u.normal),d.face=u,d.barycoord=h}return d}class N extends Fn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(h,2));function x(y,p,m,M,w,S,D,A,C,O,P){const _=S/C,v=D/O,F=S/2,L=D/2,B=A/2,H=C+1,k=O+1;let J=0,X=0;const at=new W;for(let pt=0;pt<k;pt++){const rt=pt*v-L;for(let St=0;St<H;St++){const zt=St*_-F;at[y]=zt*M,at[p]=rt*w,at[m]=B,l.push(at.x,at.y,at.z),at[y]=0,at[p]=0,at[m]=A>0?1:-1,d.push(at.x,at.y,at.z),h.push(St/C),h.push(1-pt/O),J+=1}}for(let pt=0;pt<O;pt++)for(let rt=0;rt<C;rt++){const St=u+rt+H*pt,zt=u+rt+H*(pt+1),lt=u+(rt+1)+H*(pt+1),xt=u+(rt+1)+H*pt;c.push(St,zt,xt),c.push(zt,lt,xt),X+=6}a.addGroup(f,X,P),f+=X,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new N(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ea(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function wi(i){const t={};for(let e=0;e<i.length;e++){const n=ea(i[e]);for(const s in n)t[s]=n[s]}return t}function F_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function l2(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}const d2={clone:ea,merge:wi};var O_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rs extends sa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O_,this.fragmentShader=B_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ea(t.uniforms),this.uniformsGroups=F_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class h2 extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=qs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lo=new W,Rm=new Ot,Cm=new Ot;class vi extends h2{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lo.x,lo.y).multiplyScalar(-t/lo.z),lo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lo.x,lo.y).multiplyScalar(-t/lo.z)}getViewSize(t,e){return this.getViewBounds(t,Rm,Cm),e.subVectors(Cm,Rm)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pr=-90,Ir=1;class z_ extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vi(Pr,Ir,t,e);s.layers=this.layers,this.add(s);const o=new vi(Pr,Ir,t,e);o.layers=this.layers,this.add(o);const r=new vi(Pr,Ir,t,e);r.layers=this.layers,this.add(r);const a=new vi(Pr,Ir,t,e);a.layers=this.layers,this.add(a);const c=new vi(Pr,Ir,t,e);c.layers=this.layers,this.add(c);const l=new vi(Pr,Ir,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===qs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Sl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class u2 extends Qn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Kr,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class k_ extends Io{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new u2(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new N(5,5,5),o=new Rs({name:"CubemapFromEquirect",uniforms:ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:di,blending:To});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===er&&(e.minFilter=cs),new z_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const t0=new W,H_=new W,V_=new Se;class So{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=t0.subVectors(n,e).cross(H_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(t0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||V_.getNormalMatrix(t),s=this.coplanarPoint(t0).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wo=new dc,Hc=new W;class Ih{constructor(t=new So,e=new So,n=new So,s=new So,o=new So,r=new So){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qs){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],x=s[9],y=s[10],p=s[11],m=s[12],M=s[13],w=s[14],S=s[15];if(n[0].setComponents(c-o,u-l,p-f,S-m).normalize(),n[1].setComponents(c+o,u+l,p+f,S+m).normalize(),n[2].setComponents(c+r,u+d,p+x,S+M).normalize(),n[3].setComponents(c-r,u-d,p-x,S-M).normalize(),n[4].setComponents(c-a,u-h,p-y,S-w).normalize(),e===qs)n[5].setComponents(c+a,u+h,p+y,S+w).normalize();else if(e===Sl)n[5].setComponents(a,h,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wo)}intersectsSprite(t){return Wo.center.set(0,0,0),Wo.radius=.7071067811865476,Wo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function f2(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function G_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],y=h[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const y=h[f];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class be extends Fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],x=[],y=[],p=[];for(let m=0;m<d;m++){const M=m*u-r;for(let w=0;w<l;w++){const S=w*h-o;x.push(S,-M,0),y.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const w=M+l*m,S=M+l*(m+1),D=M+1+l*(m+1),A=M+1+l*m;f.push(w,S,A),f.push(S,D,A)}this.setIndex(f),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.width,t.height,t.widthSegments,t.heightSegments)}}var W_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X_=`#ifdef USE_ALPHAHASH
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
#endif`,q_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K_=`#ifdef USE_AOMAP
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
#endif`,J_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j_=`#ifdef USE_BATCHING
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
#endif`,Q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`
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
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Vx=`struct PhysicalMaterial {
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
}`,Gx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qx=`#if defined( USE_POINTS_UV )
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
#endif`,tw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ew=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ow=`#ifdef USE_MORPHTARGETS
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
#endif`,rw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uw=`#ifdef USE_NORMALMAP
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
#endif`,fw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_w=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ww=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ew=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Aw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rw=`float getShadowMask() {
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
}`,Cw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pw=`#ifdef USE_SKINNING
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
#endif`,Iw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lw=`#ifdef USE_SKINNING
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
#endif`,Dw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ow=`#ifdef USE_TRANSMISSION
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
#endif`,Bw=`#ifdef USE_TRANSMISSION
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
#endif`,zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ww=`uniform sampler2D t2D;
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
}`,Xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$w=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`#include <common>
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
}`,Kw=`#if DEPTH_PACKING == 3200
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
}`,Jw=`#define DISTANCE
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
}`,jw=`#define DISTANCE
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
}`,Qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,fv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:W_,alphahash_pars_fragment:X_,alphamap_fragment:q_,alphamap_pars_fragment:Y_,alphatest_fragment:$_,alphatest_pars_fragment:Z_,aomap_fragment:K_,aomap_pars_fragment:J_,batching_pars_vertex:j_,batching_vertex:Q_,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:ax,clipping_planes_vertex:cx,color_fragment:lx,color_pars_fragment:dx,color_pars_vertex:hx,color_vertex:ux,common:fx,cube_uv_reflection_fragment:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:_x,emissivemap_fragment:xx,emissivemap_pars_fragment:wx,colorspace_fragment:vx,colorspace_pars_fragment:yx,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:bx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Fx,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Px,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Nx,lights_toon_fragment:Ox,lights_toon_pars_fragment:Bx,lights_phong_fragment:zx,lights_phong_pars_fragment:kx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:Xx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:Zx,map_fragment:Kx,map_pars_fragment:Jx,map_particle_fragment:jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:tw,metalnessmap_pars_fragment:ew,morphinstance_vertex:nw,morphcolor_vertex:iw,morphnormal_vertex:sw,morphtarget_pars_vertex:ow,morphtarget_vertex:rw,normal_fragment_begin:aw,normal_fragment_maps:cw,normal_pars_fragment:lw,normal_pars_vertex:dw,normal_vertex:hw,normalmap_pars_fragment:uw,clearcoat_normal_fragment_begin:fw,clearcoat_normal_fragment_maps:pw,clearcoat_pars_fragment:mw,iridescence_pars_fragment:gw,opaque_fragment:_w,packing:xw,premultiplied_alpha_fragment:ww,project_vertex:vw,dithering_fragment:yw,dithering_pars_fragment:Mw,roughnessmap_fragment:Sw,roughnessmap_pars_fragment:bw,shadowmap_pars_fragment:Ew,shadowmap_pars_vertex:Tw,shadowmap_vertex:Aw,shadowmask_pars_fragment:Rw,skinbase_vertex:Cw,skinning_pars_vertex:Pw,skinning_vertex:Iw,skinnormal_vertex:Lw,specularmap_fragment:Dw,specularmap_pars_fragment:Uw,tonemapping_fragment:Nw,tonemapping_pars_fragment:Fw,transmission_fragment:Ow,transmission_pars_fragment:Bw,uv_pars_fragment:zw,uv_pars_vertex:kw,uv_vertex:Hw,worldpos_vertex:Vw,background_vert:Gw,background_frag:Ww,backgroundCube_vert:Xw,backgroundCube_frag:qw,cube_vert:Yw,cube_frag:$w,depth_vert:Zw,depth_frag:Kw,distanceRGBA_vert:Jw,distanceRGBA_frag:jw,equirect_vert:Qw,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:ov,meshlambert_frag:rv,meshmatcap_vert:av,meshmatcap_frag:cv,meshnormal_vert:lv,meshnormal_frag:dv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:_v,points_frag:xv,shadow_vert:wv,shadow_frag:vv,sprite_vert:yv,sprite_frag:Mv},Gt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ss={basic:{uniforms:wi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:wi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:wi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:wi([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:wi([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:wi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:wi([Gt.points,Gt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:wi([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:wi([Gt.common,Gt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:wi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:wi([Gt.sprite,Gt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:wi([Gt.common,Gt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:wi([Gt.lights,Gt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ss.physical={uniforms:wi([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Vc={r:0,b:0,g:0},Xo=new As,Sv=new Fe;function bv(i,t,e,n,s,o,r){const a=new ie(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function x(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?e:t).get(w)),w}function y(M){let w=!1;const S=x(M);S===null?m(a,c):S&&S.isColor&&(m(S,1),w=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,w){const S=x(w);S&&(S.isCubeTexture||S.mapping===Ll)?(d===void 0&&(d=new g(new N(1,1,1),new Rs({name:"BackgroundCubeMaterial",uniforms:ea(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Xo.copy(w.backgroundRotation),Xo.x*=-1,Xo.y*=-1,Xo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xo.y*=-1,Xo.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Xo)),d.material.toneMapped=$e.getTransfer(S.colorSpace)!==dn,(h!==S||u!==S.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new g(new be(2,2),new Rs({name:"BackgroundMaterial",uniforms:ea(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:Po,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=$e.getTransfer(S.colorSpace)!==dn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(Vc,l2(i)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:y,addToRenderList:p}}function Ev(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,v,F,L,B){let H=!1;const k=h(L,F,v);o!==k&&(o=k,l(o.object)),H=f(_,L,F,B),H&&x(_,L,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,S(_,v,F,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,v,F){const L=F.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let H=B[v.id];H===void 0&&(H={},B[v.id]=H);let k=H[L];return k===void 0&&(k=u(c()),H[L]=k),k}function u(_){const v=[],F=[],L=[];for(let B=0;B<e;B++)v[B]=0,F[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:F,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,v,F,L){const B=o.attributes,H=v.attributes;let k=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){const pt=B[X];let rt=H[X];if(rt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),pt===void 0||pt.attribute!==rt||rt&&pt.data!==rt.data)return!0;k++}return o.attributesNum!==k||o.index!==L}function x(_,v,F,L){const B={},H=v.attributes;let k=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){let pt=H[X];pt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor));const rt={};rt.attribute=pt,pt&&pt.data&&(rt.data=pt.data),B[X]=rt,k++}o.attributes=B,o.attributesNum=k,o.index=L}function y(){const _=o.newAttributes;for(let v=0,F=_.length;v<F;v++)_[v]=0}function p(_){m(_,0)}function m(_,v){const F=o.newAttributes,L=o.enabledAttributes,B=o.attributeDivisors;F[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),B[_]!==v&&(i.vertexAttribDivisor(_,v),B[_]=v)}function M(){const _=o.newAttributes,v=o.enabledAttributes;for(let F=0,L=v.length;F<L;F++)v[F]!==_[F]&&(i.disableVertexAttribArray(F),v[F]=0)}function w(_,v,F,L,B,H,k){k===!0?i.vertexAttribIPointer(_,v,F,B,H):i.vertexAttribPointer(_,v,F,L,B,H)}function S(_,v,F,L){y();const B=L.attributes,H=F.getAttributes(),k=v.defaultAttributeValues;for(const J in H){const X=H[J];if(X.location>=0){let at=B[J];if(at===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),at!==void 0){const pt=at.normalized,rt=at.itemSize,St=t.get(at);if(St===void 0)continue;const zt=St.buffer,lt=St.type,xt=St.bytesPerElement,Dt=lt===i.INT||lt===i.UNSIGNED_INT||at.gpuType===yh;if(at.isInterleavedBufferAttribute){const Ft=at.data,te=Ft.stride,Qt=at.offset;if(Ft.isInstancedInterleavedBuffer){for(let Ct=0;Ct<X.locationSize;Ct++)m(X.location+Ct,Ft.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Ct=0;Ct<X.locationSize;Ct++)p(X.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Ct=0;Ct<X.locationSize;Ct++)w(X.location+Ct,rt/X.locationSize,lt,pt,te*xt,(Qt+rt/X.locationSize*Ct)*xt,Dt)}else{if(at.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft,at.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)p(X.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Ft=0;Ft<X.locationSize;Ft++)w(X.location+Ft,rt/X.locationSize,lt,pt,rt*xt,rt/X.locationSize*Ft*xt,Dt)}}else if(k!==void 0){const pt=k[J];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}M()}function D(){O();for(const _ in n){const v=n[_];for(const F in v){const L=v[F];for(const B in L)d(L[B].object),delete L[B];delete v[F]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const v=n[_.id];for(const F in v){const L=v[F];for(const B in L)d(L[B].object),delete L[B];delete v[F]}delete n[_.id]}function C(_){for(const v in n){const F=n[v];if(F[_.id]===void 0)continue;const L=F[_.id];for(const B in L)d(L[B].object),delete L[B];delete F[_.id]}}function O(){P(),r=!0,o!==s&&(o=s,l(o.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function Tv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let y=0;y<h;y++)x+=d[y];for(let y=0;y<u.length;y++)e.update(x,n,u[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Av(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==ds&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const O=C===ia&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Js&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ts&&!O)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:D,maxSamples:A}}function Rv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new So,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||o&&!p)o?d(null):l();else{const M=o?0:n,w=M*4;let S=m.clippingState||null;c.value=S,S=d(x,u,w,f);for(let D=0;D!==w;++D)S[D]=e[D];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,x){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=c.value,x!==!0||p===null){const m=f+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=f;w!==y;++w,S+=4)r.copy(h[w]).applyMatrix4(M,a),r.normal.toArray(p,S),p[S+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function Cv(i){let t=new WeakMap;function e(r,a){return a===L0?r.mapping=Kr:a===D0&&(r.mapping=Jr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===L0||a===D0)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new k_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class p2 extends h2{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hr=4,Pm=[.125,.215,.35,.446,.526,.582],tr=20,e0=new p2,Im=new ie;let n0=null,i0=0,s0=0,o0=!1;const Jo=(1+Math.sqrt(5))/2,Lr=1/Jo,Lm=[new W(-Jo,Lr,0),new W(Jo,Lr,0),new W(-Lr,0,Jo),new W(Lr,0,Jo),new W(0,Jo,-Lr),new W(0,Jo,Lr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Dm{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){n0=this._renderer.getRenderTarget(),i0=this._renderer.getActiveCubeFace(),s0=this._renderer.getActiveMipmapLevel(),o0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(n0,i0,s0),this._renderer.xr.enabled=o0,t.scissorTest=!1,Gc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Kr||t.mapping===Jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),n0=this._renderer.getRenderTarget(),i0=this._renderer.getActiveCubeFace(),s0=this._renderer.getActiveMipmapLevel(),o0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cs,minFilter:cs,generateMipmaps:!1,type:ia,format:ds,colorSpace:Do,depthBuffer:!1},s=Um(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Um(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pv(o)),this._blurMaterial=Iv(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,e0)}_sceneToCubeUV(t,e,n,s){const a=new vi(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Im),d.toneMapping=Ao,d.autoClear=!1;const f=new Nt({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1}),x=new g(new N,f);let y=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,y=!0):(f.color.copy(Im),y=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const w=this._cubeSize;Gc(s,M*w,m>2?w:0,w,w),d.setRenderTarget(s),y&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Kr||t.mapping===Jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nm());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Gc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,e0)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Lm[(s-o-1)%Lm.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*tr-1),y=o/x,p=isFinite(o)?1+Math.floor(d*y):tr;p>tr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${tr}`);const m=[];let M=0;for(let C=0;C<tr;++C){const O=C/y,P=Math.exp(-O*O/2);m.push(P),C===0?M+=P:C<p&&(M+=2*P)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=x,u.mipInt.value=w-n;const S=this._sizeLods[s],D=3*S*(s>w-Hr?s-w+Hr:0),A=4*(this._cubeSize-S);Gc(e,D,A,3*S,2*S),c.setRenderTarget(e),c.render(h,e0)}}function Pv(i){const t=[],e=[],n=[];let s=i;const o=i-Hr+1+Pm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Hr?c=Pm[r-i+Hr-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,y=3,p=2,m=1,M=new Float32Array(y*x*f),w=new Float32Array(p*x*f),S=new Float32Array(m*x*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,O=A>2?0:-1,P=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];M.set(P,y*x*A),w.set(u,p*x*A);const _=[A,A,A,A,A,A];S.set(_,m*x*A)}const D=new Fn;D.setAttribute("position",new zi(M,y)),D.setAttribute("uv",new zi(w,p)),D.setAttribute("faceIndex",new zi(S,m)),t.push(D),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Um(i,t,e){const n=new Io(i,t,e);return n.texture.mapping=Ll,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Iv(i,t,e){const n=new Float32Array(tr),s=new W(0,1,0);return new Rs({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:To,depthTest:!1,depthWrite:!1})}function Nm(){return new Rs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:To,depthTest:!1,depthWrite:!1})}function Fm(){return new Rs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:To,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function Lv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===L0||c===D0,d=c===Kr||c===Jr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Dm(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Dm(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Dv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hl("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uv(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const y=u.morphAttributes[x];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const y=f[x];for(let p=0,m=y.length;p<m;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,x=h.attributes.position;let y=0;if(f!==null){const M=f.array;y=f.version;for(let w=0,S=M.length;w<S;w+=3){const D=M[w+0],A=M[w+1],C=M[w+2];u.push(D,A,A,C,C,D)}}else if(x!==void 0){const M=x.array;y=x.version;for(let w=0,S=M.length/3-1;w<S;w+=3){const D=w+0,A=w+1,C=w+2;u.push(D,A,A,C,C,D)}}else return;const p=new(n2(u)?c2:a2)(u,1);p.version=y;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Nv(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,u*r,x),e.update(f,n,x))}function d(u,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];e.update(p,n,1)}function h(u,f,x,y){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,y,0,x);let m=0;for(let M=0;M<x;M++)m+=f[M];for(let M=0;M<y.length;M++)e.update(m,n,y[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Fv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ov(i,t,e){const n=new WeakMap,s=new Ke;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let P=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,D=1;S>t.maxTextureSize&&(D=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*D*4*h),C=new s2(A,S,D,h);C.type=Ts,C.needsUpdate=!0;const O=w*4;for(let _=0;_<h;_++){const v=p[_],F=m[_],L=M[_],B=S*D*4*_;for(let H=0;H<v.count;H++){const k=H*O;f===!0&&(s.fromBufferAttribute(v,H),A[B+k+0]=s.x,A[B+k+1]=s.y,A[B+k+2]=s.z,A[B+k+3]=0),x===!0&&(s.fromBufferAttribute(F,H),A[B+k+4]=s.x,A[B+k+5]=s.y,A[B+k+6]=s.z,A[B+k+7]=0),y===!0&&(s.fromBufferAttribute(L,H),A[B+k+8]=s.x,A[B+k+9]=s.y,A[B+k+10]=s.z,A[B+k+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new Ot(S,D)},n.set(a,u),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Bv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class m2 extends Qn{constructor(t,e,n,s,o,r,a,c,l,d=Wr){if(d!==Wr&&d!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Wr&&(n=ir),n===void 0&&d===Qr&&(n=jr),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ri,this.minFilter=c!==void 0?c:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const g2=new Qn,Om=new m2(1,1),_2=new s2,x2=new b_,w2=new u2,Bm=[],zm=[],km=new Float32Array(16),Hm=new Float32Array(9),Vm=new Float32Array(4);function oa(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Bm[s];if(o===void 0&&(o=new Float32Array(s),Bm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function On(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=zm[t];e===void 0&&(e=new Int32Array(t),zm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2fv(this.addr,t),Bn(e,t)}}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;i.uniform3fv(this.addr,t),Bn(e,t)}}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4fv(this.addr,t),Bn(e,t)}}function Gv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Vm.set(n),i.uniformMatrix2fv(this.addr,!1,Vm),Bn(e,n)}}function Wv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Hm.set(n),i.uniformMatrix3fv(this.addr,!1,Hm),Bn(e,n)}}function Xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;km.set(n),i.uniformMatrix4fv(this.addr,!1,km),Bn(e,n)}}function qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2iv(this.addr,t),Bn(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3iv(this.addr,t),Bn(e,t)}}function Zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4iv(this.addr,t),Bn(e,t)}}function Kv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2uiv(this.addr,t),Bn(e,t)}}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3uiv(this.addr,t),Bn(e,t)}}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4uiv(this.addr,t),Bn(e,t)}}function ty(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Om.compareFunction=e2,o=Om):o=g2,e.setTexture2D(t||o,s)}function ey(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||x2,s)}function ny(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||w2,s)}function iy(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_2,s)}function sy(i){switch(i){case 5126:return zv;case 35664:return kv;case 35665:return Hv;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function oy(i,t){i.uniform1fv(this.addr,t)}function ry(i,t){const e=oa(t,this.size,2);i.uniform2fv(this.addr,e)}function ay(i,t){const e=oa(t,this.size,3);i.uniform3fv(this.addr,e)}function cy(i,t){const e=oa(t,this.size,4);i.uniform4fv(this.addr,e)}function ly(i,t){const e=oa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dy(i,t){const e=oa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hy(i,t){const e=oa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uy(i,t){i.uniform1iv(this.addr,t)}function fy(i,t){i.uniform2iv(this.addr,t)}function py(i,t){i.uniform3iv(this.addr,t)}function my(i,t){i.uniform4iv(this.addr,t)}function gy(i,t){i.uniform1uiv(this.addr,t)}function _y(i,t){i.uniform2uiv(this.addr,t)}function xy(i,t){i.uniform3uiv(this.addr,t)}function wy(i,t){i.uniform4uiv(this.addr,t)}function vy(i,t,e){const n=this.cache,s=t.length,o=Ul(e,s);On(n,o)||(i.uniform1iv(this.addr,o),Bn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||g2,o[r])}function yy(i,t,e){const n=this.cache,s=t.length,o=Ul(e,s);On(n,o)||(i.uniform1iv(this.addr,o),Bn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||x2,o[r])}function My(i,t,e){const n=this.cache,s=t.length,o=Ul(e,s);On(n,o)||(i.uniform1iv(this.addr,o),Bn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||w2,o[r])}function Sy(i,t,e){const n=this.cache,s=t.length,o=Ul(e,s);On(n,o)||(i.uniform1iv(this.addr,o),Bn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||_2,o[r])}function by(i){switch(i){case 5126:return oy;case 35664:return ry;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return dy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return _y;case 36295:return xy;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return Sy}}class Ey{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}}class Ty{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=by(e.type)}}class Ay{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const r0=/(\w+)(\])?(\[|\.)?/g;function Gm(i,t){i.seq.push(t),i.map[t.id]=t}function Ry(i,t,e){const n=i.name,s=n.length;for(r0.lastIndex=0;;){const o=r0.exec(n),r=r0.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Gm(e,l===void 0?new Ey(a,i,t):new Ty(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ay(a),Gm(e,h)),e=h}}}class ul{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Ry(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Wm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Cy=37297;let Py=0;function Iy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Ly(i){const t=$e.getPrimaries($e.workingColorSpace),e=$e.getPrimaries(i);let n;switch(t===e?n="":t===Ml&&e===yl?n="LinearDisplayP3ToLinearSRGB":t===yl&&e===Ml&&(n="LinearSRGBToLinearDisplayP3"),i){case Do:case Dl:return[n,"LinearTransferOETF"];case ve:case Ch:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Xm(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Iy(i.getShaderSource(t),r)}else return s}function Dy(i,t){const e=Ly(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Uy(i,t){let e;switch(t){case Lg:e="Linear";break;case Dg:e="Reinhard";break;case Ug:e="Cineon";break;case G1:e="ACESFilmic";break;case Fg:e="AgX";break;case Og:e="Neutral";break;case Ng:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wc=new W;function Ny(){$e.getLuminanceCoefficients(Wc);const i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Oy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function By(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Wa(i){return i!==""}function qm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ym(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(zy,Hy)}const ky=new Map;function Hy(i,t){let e=Me[t];if(e===void 0){const n=ky.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lh(e)}const Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(i){return i.replace(Vy,Gy)}function Gy(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Zm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===k1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===H1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xs&&(t="SHADOWMAP_TYPE_VSM"),t}function Xy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Kr:case Jr:t="ENVMAP_TYPE_CUBE";break;case Ll:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Jr:t="ENVMAP_MODE_REFRACTION";break}return t}function Yy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case V1:t="ENVMAP_BLENDING_MULTIPLY";break;case Pg:t="ENVMAP_BLENDING_MIX";break;case Ig:t="ENVMAP_BLENDING_ADD";break}return t}function $y(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Zy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Wy(e),l=Xy(e),d=qy(e),h=Yy(e),u=$y(e),f=Fy(e),x=Oy(o),y=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(p=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ao?"#define TONE_MAPPING":"",e.toneMapping!==Ao?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ao?Uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,Dy("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),r=lh(r),r=qm(r,e),r=Ym(r,e),a=lh(a),a=qm(a,e),a=Ym(a,e),r=$m(r),a=$m(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=M+p+r,S=M+m+a,D=Wm(s,s.VERTEX_SHADER,w),A=Wm(s,s.FRAGMENT_SHADER,S);s.attachShader(y,D),s.attachShader(y,A),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(v){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(D).trim(),B=s.getShaderInfoLog(A).trim();let H=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,D,A);else{const J=Xm(s,D,"vertex"),X=Xm(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+F+`
`+J+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||B==="")&&(k=!1);k&&(v.diagnostics={runnable:H,programLog:F,vertexShader:{log:L,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(D),s.deleteShader(A),O=new ul(s,y),P=By(s,y)}let O;this.getUniforms=function(){return O===void 0&&C(this),O};let P;this.getAttributes=function(){return P===void 0&&C(this),P};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Cy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Py++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=A,this}let Ky=0;class Jy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jy(t),e.set(t,n)),n}}class jy{constructor(t){this.id=Ky++,this.code=t,this.usedTimes=0}}function Qy(i,t,e,n,s,o,r){const a=new o2,c=new Jy,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let x=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,F,L,B){const H=L.fog,k=B.geometry,J=_.isMeshStandardMaterial?L.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||J),at=X&&X.mapping===Ll?X.image.height:null,pt=y[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));const rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,St=rt!==void 0?rt.length:0;let zt=0;k.morphAttributes.position!==void 0&&(zt=1),k.morphAttributes.normal!==void 0&&(zt=2),k.morphAttributes.color!==void 0&&(zt=3);let lt,xt,Dt,Ft;if(pt){const de=Ss[pt];lt=de.vertexShader,xt=de.fragmentShader}else lt=_.vertexShader,xt=_.fragmentShader,c.update(_),Dt=c.getVertexShaderID(_),Ft=c.getFragmentShaderID(_);const te=i.getRenderTarget(),Qt=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,Ut=!!_.map,dt=!!_.matcap,E=!!X,tt=!!_.aoMap,j=!!_.lightMap,Z=!!_.bumpMap,ct=!!_.normalMap,gt=!!_.displacementMap,bt=!!_.emissiveMap,U=!!_.metalnessMap,T=!!_.roughnessMap,G=_.anisotropy>0,ut=_.clearcoat>0,yt=_.dispersion>0,_t=_.iridescence>0,Ht=_.sheen>0,Bt=_.transmission>0,mt=G&&!!_.anisotropyMap,fe=ut&&!!_.clearcoatMap,It=ut&&!!_.clearcoatNormalMap,wt=ut&&!!_.clearcoatRoughnessMap,ft=_t&&!!_.iridescenceMap,Pt=_t&&!!_.iridescenceThicknessMap,At=Ht&&!!_.sheenColorMap,Jt=Ht&&!!_.sheenRoughnessMap,Wt=!!_.specularMap,pe=!!_.specularColorMap,$=!!_.specularIntensityMap,Lt=Bt&&!!_.transmissionMap,Q=Bt&&!!_.thicknessMap,ht=!!_.gradientMap,Et=!!_.alphaMap,ot=_.alphaTest>0,Rt=!!_.alphaHash,Zt=!!_.extensions;let le=Ao;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(le=i.toneMapping);const ee={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:xt,defines:_.defines,customVertexShaderID:Dt,customFragmentShaderID:Ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&B.instanceColor!==null,instancingMorph:Qt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Do,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:dt,envMap:E,envMapMode:E&&X.mapping,envMapCubeUVHeight:at,aoMap:tt,lightMap:j,bumpMap:Z,normalMap:ct,displacementMap:f&&gt,emissiveMap:bt,normalMapObjectSpace:ct&&_.normalMapType===Xg,normalMapTangentSpace:ct&&_.normalMapType===t2,metalnessMap:U,roughnessMap:T,anisotropy:G,anisotropyMap:mt,clearcoat:ut,clearcoatMap:fe,clearcoatNormalMap:It,clearcoatRoughnessMap:wt,dispersion:yt,iridescence:_t,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:Ht,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:Wt,specularColorMap:pe,specularIntensityMap:$,transmission:Bt,transmissionMap:Lt,thicknessMap:Q,gradientMap:ht,opaque:_.transparent===!1&&_.blending===Gr&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:ot,alphaHash:Rt,combine:_.combine,mapUv:Ut&&p(_.map.channel),aoMapUv:tt&&p(_.aoMap.channel),lightMapUv:j&&p(_.lightMap.channel),bumpMapUv:Z&&p(_.bumpMap.channel),normalMapUv:ct&&p(_.normalMap.channel),displacementMapUv:gt&&p(_.displacementMap.channel),emissiveMapUv:bt&&p(_.emissiveMap.channel),metalnessMapUv:U&&p(_.metalnessMap.channel),roughnessMapUv:T&&p(_.roughnessMap.channel),anisotropyMapUv:mt&&p(_.anisotropyMap.channel),clearcoatMapUv:fe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:It&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&p(_.sheenRoughnessMap.channel),specularMapUv:Wt&&p(_.specularMap.channel),specularColorMapUv:pe&&p(_.specularColorMap.channel),specularIntensityMapUv:$&&p(_.specularIntensityMap.channel),transmissionMapUv:Lt&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:Et&&p(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Ut||Et),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===dn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ee,flipSided:_.side===di,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function M(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const F in _.defines)v.push(F),v.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(w(v,_),S(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function w(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function S(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.alphaToCoverage&&a.enable(20),_.push(a.mask)}function D(_){const v=y[_.type];let F;if(v){const L=Ss[v];F=d2.clone(L.uniforms)}else F=_.uniforms;return F}function A(_,v){let F;for(let L=0,B=d.length;L<B;L++){const H=d[L];if(H.cacheKey===v){F=H,++F.usedTimes;break}}return F===void 0&&(F=new Zy(i,v,_,o),d.push(F)),F}function C(_){if(--_.usedTimes===0){const v=d.indexOf(_);d[v]=d[d.length-1],d.pop(),_.destroy()}}function O(_){c.remove(_)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:D,acquireProgram:A,releaseProgram:C,releaseShaderCache:O,programs:d,dispose:P}}function tM(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function eM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Km(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,x,y,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:y,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=y,m.group=p),t++,m}function a(h,u,f,x,y,p){const m=r(h,u,f,x,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,x,y,p){const m=r(h,u,f,x,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||eM),n.length>1&&n.sort(u||Km),s.length>1&&s.sort(u||Km)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function nM(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Jm,i.set(n,[r])):s>=o.length?(r=new Jm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function iM(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new ie};break;case"SpotLight":e={position:new W,direction:new W,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function sM(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let oM=0;function rM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function aM(i){const t=new iM,e=sM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,o=new Fe,r=new Fe;function a(l){let d=0,h=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,x=0,y=0,p=0,m=0,M=0,w=0,S=0,D=0,A=0,C=0;l.sort(rM);for(let P=0,_=l.length;P<_;P++){const v=l[P],F=v.color,L=v.intensity,B=v.distance,H=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)d+=F.r*L,h+=F.g*L,u+=F.b*L;else if(v.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(v.sh.coefficients[k],L);C++}else if(v.isDirectionalLight){const k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){const J=v.shadow,X=e.get(v);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=v.shadow.matrix,M++}n.directional[f]=k,f++}else if(v.isSpotLight){const k=t.get(v);k.position.setFromMatrixPosition(v.matrixWorld),k.color.copy(F).multiplyScalar(L),k.distance=B,k.coneCos=Math.cos(v.angle),k.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),k.decay=v.decay,n.spot[y]=k;const J=v.shadow;if(v.map&&(n.spotLightMap[D]=v.map,D++,J.updateMatrices(v),v.castShadow&&A++),n.spotLightMatrix[y]=J.matrix,v.castShadow){const X=e.get(v);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=H,S++}y++}else if(v.isRectAreaLight){const k=t.get(v);k.color.copy(F).multiplyScalar(L),k.halfWidth.set(v.width*.5,0,0),k.halfHeight.set(0,v.height*.5,0),n.rectArea[p]=k,p++}else if(v.isPointLight){const k=t.get(v);if(k.color.copy(v.color).multiplyScalar(v.intensity),k.distance=v.distance,k.decay=v.decay,v.castShadow){const J=v.shadow,X=e.get(v);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=v.shadow.matrix,w++}n.point[x]=k,x++}else if(v.isHemisphereLight){const k=t.get(v);k.skyColor.copy(v.color).multiplyScalar(L),k.groundColor.copy(v.groundColor).multiplyScalar(L),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const O=n.hash;(O.directionalLength!==f||O.pointLength!==x||O.spotLength!==y||O.rectAreaLength!==p||O.hemiLength!==m||O.numDirectionalShadows!==M||O.numPointShadows!==w||O.numSpotShadows!==S||O.numSpotMaps!==D||O.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,O.directionalLength=f,O.pointLength=x,O.spotLength=y,O.rectAreaLength=p,O.hemiLength=m,O.numDirectionalShadows=M,O.numPointShadows=w,O.numSpotShadows=S,O.numSpotMaps=D,O.numLightProbes=C,n.version=oM++)}function c(l,d){let h=0,u=0,f=0,x=0,y=0;const p=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const w=l[m];if(w.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),h++}else if(w.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(w.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),r.identity(),o.copy(w.matrixWorld),o.premultiply(p),r.extractRotation(o),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(w.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),u++}else if(w.isHemisphereLight){const S=n.hemi[y];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(p),y++}}}return{setup:a,setupView:c,state:n}}function jm(i){const t=new aM(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function cM(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new jm(i),t.set(s,[a])):o>=r.length?(a=new jm(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class lM extends sa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dM extends sa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`;function fM(i,t,e){let n=new Ih;const s=new Ot,o=new Ot,r=new Ke,a=new lM({depthPacking:Wg}),c=new dM,l={},d=e.maxTextureSize,h={[Po]:di,[di]:Po,[Ee]:Ee},u=new Rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:hM,fragmentShader:uM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Fn;x.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new g(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k1;let m=this.type;this.render=function(A,C,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const P=i.getRenderTarget(),_=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),F=i.state;F.setBlending(To),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=m!==Xs&&this.type===Xs,B=m===Xs&&this.type!==Xs;for(let H=0,k=A.length;H<k;H++){const J=A[H],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const at=X.getFrameExtents();if(s.multiply(at),o.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/at.x),s.x=o.x*at.x,X.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/at.y),s.y=o.y*at.y,X.mapSize.y=o.y)),X.map===null||L===!0||B===!0){const rt=this.type!==Xs?{minFilter:Ri,magFilter:Ri}:{};X.map!==null&&X.map.dispose(),X.map=new Io(s.x,s.y,rt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const pt=X.getViewportCount();for(let rt=0;rt<pt;rt++){const St=X.getViewport(rt);r.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),F.viewport(r),X.updateMatrices(J,rt),n=X.getFrustum(),S(C,O,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Xs&&M(X,O),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,_,v)};function M(A,C){const O=t.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Io(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,O,u,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,O,f,y,null)}function w(A,C,O,P){let _=null;const v=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(v!==void 0)_=v;else if(_=O.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=_.uuid,L=C.uuid;let B=l[F];B===void 0&&(B={},l[F]=B);let H=B[L];H===void 0&&(H=_.clone(),B[L]=H,C.addEventListener("dispose",D)),_=H}if(_.visible=C.visible,_.wireframe=C.wireframe,P===Xs?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:h[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,O.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=i.properties.get(_);F.light=O}return _}function S(A,C,O,P,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Xs)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);const L=t.update(A),B=A.material;if(Array.isArray(B)){const H=L.groups;for(let k=0,J=H.length;k<J;k++){const X=H[k],at=B[X.materialIndex];if(at&&at.visible){const pt=w(A,at,P,_);A.onBeforeShadow(i,A,C,O,L,pt,X),i.renderBufferDirect(O,null,L,pt,A,X),A.onAfterShadow(i,A,C,O,L,pt,X)}}}else if(B.visible){const H=w(A,B,P,_);A.onBeforeShadow(i,A,C,O,L,H,null),i.renderBufferDirect(O,null,L,H,A,null),A.onAfterShadow(i,A,C,O,L,H,null)}}const F=A.children;for(let L=0,B=F.length;L<B;L++)S(F[L],C,O,P,_)}function D(A){A.target.removeEventListener("dispose",D);for(const O in l){const P=l[O],_=A.target.uuid;_ in P&&(P[_].dispose(),delete P[_])}}}const pM={[E0]:T0,[A0]:P0,[R0]:I0,[Zr]:C0,[T0]:E0,[P0]:A0,[I0]:R0,[C0]:Zr};function mM(i){function t(){let $=!1;const Lt=new Ke;let Q=null;const ht=new Ke(0,0,0,0);return{setMask:function(Et){Q!==Et&&!$&&(i.colorMask(Et,Et,Et,Et),Q=Et)},setLocked:function(Et){$=Et},setClear:function(Et,ot,Rt,Zt,le){le===!0&&(Et*=Zt,ot*=Zt,Rt*=Zt),Lt.set(Et,ot,Rt,Zt),ht.equals(Lt)===!1&&(i.clearColor(Et,ot,Rt,Zt),ht.copy(Lt))},reset:function(){$=!1,Q=null,ht.set(-1,0,0,0)}}}function e(){let $=!1,Lt=!1,Q=null,ht=null,Et=null;return{setReversed:function(ot){Lt=ot},setTest:function(ot){ot?Dt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ot){Q!==ot&&!$&&(i.depthMask(ot),Q=ot)},setFunc:function(ot){if(Lt&&(ot=pM[ot]),ht!==ot){switch(ot){case E0:i.depthFunc(i.NEVER);break;case T0:i.depthFunc(i.ALWAYS);break;case A0:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case R0:i.depthFunc(i.EQUAL);break;case C0:i.depthFunc(i.GEQUAL);break;case P0:i.depthFunc(i.GREATER);break;case I0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=ot}},setLocked:function(ot){$=ot},setClear:function(ot){Et!==ot&&(i.clearDepth(ot),Et=ot)},reset:function(){$=!1,Q=null,ht=null,Et=null}}}function n(){let $=!1,Lt=null,Q=null,ht=null,Et=null,ot=null,Rt=null,Zt=null,le=null;return{setTest:function(ee){$||(ee?Dt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ee){Lt!==ee&&!$&&(i.stencilMask(ee),Lt=ee)},setFunc:function(ee,de,cn){(Q!==ee||ht!==de||Et!==cn)&&(i.stencilFunc(ee,de,cn),Q=ee,ht=de,Et=cn)},setOp:function(ee,de,cn){(ot!==ee||Rt!==de||Zt!==cn)&&(i.stencilOp(ee,de,cn),ot=ee,Rt=de,Zt=cn)},setLocked:function(ee){$=ee},setClear:function(ee){le!==ee&&(i.clearStencil(ee),le=ee)},reset:function(){$=!1,Lt=null,Q=null,ht=null,Et=null,ot=null,Rt=null,Zt=null,le=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,p=null,m=null,M=null,w=null,S=null,D=null,A=new ie(0,0,0),C=0,O=!1,P=null,_=null,v=null,F=null,L=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,k=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=k>=2);let X=null,at={};const pt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),St=new Ke().fromArray(pt),zt=new Ke().fromArray(rt);function lt($,Lt,Q,ht){const Et=new Uint8Array(4),ot=i.createTexture();i.bindTexture($,ot),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<Q;Rt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Lt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ot}const xt={};xt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Zr),j(!1),Z(am),Dt(i.CULL_FACE),E(To);function Dt($){l[$]!==!0&&(i.enable($),l[$]=!0)}function Ft($){l[$]!==!1&&(i.disable($),l[$]=!1)}function te($,Lt){return d[$]!==Lt?(i.bindFramebuffer($,Lt),d[$]=Lt,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Qt($,Lt){let Q=u,ht=!1;if($){Q=h.get(Lt),Q===void 0&&(Q=[],h.set(Lt,Q));const Et=$.textures;if(Q.length!==Et.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Rt=Et.length;ot<Rt;ot++)Q[ot]=i.COLOR_ATTACHMENT0+ot;Q.length=Et.length,ht=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Q)}function Ct($){return f!==$?(i.useProgram($),f=$,!0):!1}const Ut={[Qo]:i.FUNC_ADD,[fg]:i.FUNC_SUBTRACT,[pg]:i.FUNC_REVERSE_SUBTRACT};Ut[mg]=i.MIN,Ut[gg]=i.MAX;const dt={[_g]:i.ZERO,[xg]:i.ONE,[wg]:i.SRC_COLOR,[S0]:i.SRC_ALPHA,[Eg]:i.SRC_ALPHA_SATURATE,[Sg]:i.DST_COLOR,[yg]:i.DST_ALPHA,[vg]:i.ONE_MINUS_SRC_COLOR,[b0]:i.ONE_MINUS_SRC_ALPHA,[bg]:i.ONE_MINUS_DST_COLOR,[Mg]:i.ONE_MINUS_DST_ALPHA,[Tg]:i.CONSTANT_COLOR,[Ag]:i.ONE_MINUS_CONSTANT_COLOR,[Rg]:i.CONSTANT_ALPHA,[Cg]:i.ONE_MINUS_CONSTANT_ALPHA};function E($,Lt,Q,ht,Et,ot,Rt,Zt,le,ee){if($===To){x===!0&&(Ft(i.BLEND),x=!1);return}if(x===!1&&(Dt(i.BLEND),x=!0),$!==ug){if($!==y||ee!==O){if((p!==Qo||w!==Qo)&&(i.blendEquation(i.FUNC_ADD),p=Qo,w=Qo),ee)switch($){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case cm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}m=null,M=null,S=null,D=null,A.set(0,0,0),C=0,y=$,O=ee}return}Et=Et||Lt,ot=ot||Q,Rt=Rt||ht,(Lt!==p||Et!==w)&&(i.blendEquationSeparate(Ut[Lt],Ut[Et]),p=Lt,w=Et),(Q!==m||ht!==M||ot!==S||Rt!==D)&&(i.blendFuncSeparate(dt[Q],dt[ht],dt[ot],dt[Rt]),m=Q,M=ht,S=ot,D=Rt),(Zt.equals(A)===!1||le!==C)&&(i.blendColor(Zt.r,Zt.g,Zt.b,le),A.copy(Zt),C=le),y=$,O=!1}function tt($,Lt){$.side===Ee?Ft(i.CULL_FACE):Dt(i.CULL_FACE);let Q=$.side===di;Lt&&(Q=!Q),j(Q),$.blending===Gr&&$.transparent===!1?E(To):E($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);const ht=$.stencilWrite;r.setTest(ht),ht&&(r.setMask($.stencilWriteMask),r.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),r.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),gt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function j($){P!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),P=$)}function Z($){$!==dg?(Dt(i.CULL_FACE),$!==_&&($===am?i.cullFace(i.BACK):$===hg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),_=$}function ct($){$!==v&&(H&&i.lineWidth($),v=$)}function gt($,Lt,Q){$?(Dt(i.POLYGON_OFFSET_FILL),(F!==Lt||L!==Q)&&(i.polygonOffset(Lt,Q),F=Lt,L=Q)):Ft(i.POLYGON_OFFSET_FILL)}function bt($){$?Dt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function U($){$===void 0&&($=i.TEXTURE0+B-1),X!==$&&(i.activeTexture($),X=$)}function T($,Lt,Q){Q===void 0&&(X===null?Q=i.TEXTURE0+B-1:Q=X);let ht=at[Q];ht===void 0&&(ht={type:void 0,texture:void 0},at[Q]=ht),(ht.type!==$||ht.texture!==Lt)&&(X!==Q&&(i.activeTexture(Q),X=Q),i.bindTexture($,Lt||xt[$]),ht.type=$,ht.texture=Lt)}function G(){const $=at[X];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){St.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),St.copy($))}function At($){zt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),zt.copy($))}function Jt($,Lt){let Q=c.get(Lt);Q===void 0&&(Q=new WeakMap,c.set(Lt,Q));let ht=Q.get($);ht===void 0&&(ht=i.getUniformBlockIndex(Lt,$.name),Q.set($,ht))}function Wt($,Lt){const ht=c.get(Lt).get($);a.get(Lt)!==ht&&(i.uniformBlockBinding(Lt,ht,$.__bindingPointIndex),a.set(Lt,ht))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},X=null,at={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,p=null,m=null,M=null,w=null,S=null,D=null,A=new ie(0,0,0),C=0,O=!1,P=null,_=null,v=null,F=null,L=null,St.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Dt,disable:Ft,bindFramebuffer:te,drawBuffers:Qt,useProgram:Ct,setBlending:E,setMaterial:tt,setFlipSided:j,setCullFace:Z,setLineWidth:ct,setPolygonOffset:gt,setScissorTest:bt,activeTexture:U,bindTexture:T,unbindTexture:G,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:wt,texImage3D:ft,updateUBOMapping:Jt,uniformBlockBinding:Wt,texStorage2D:fe,texStorage3D:It,texSubImage2D:_t,texSubImage3D:Ht,compressedTexSubImage2D:Bt,compressedTexSubImage3D:mt,scissor:Pt,viewport:At,reset:pe}}function Qm(i,t,e,n){const s=gM(n);switch(e){case $1:return i*t;case K1:return i*t;case J1:return i*t*2;case bh:return i*t/s.components*s.byteLength;case Eh:return i*t/s.components*s.byteLength;case j1:return i*t*2/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case Z1:return i*t*3/s.components*s.byteLength;case ds:return i*t*4/s.components*s.byteLength;case Ah:return i*t*4/s.components*s.byteLength;case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case F0:case B0:return Math.max(i,16)*Math.max(t,8)/4;case N0:case O0:return Math.max(i,8)*Math.max(t,8)/2;case z0:case k0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case H0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case V0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case G0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case W0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case X0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case q0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Y0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Z0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case K0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case J0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case j0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Q0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Q1:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gM(i){switch(i){case Js:case X1:return{byteLength:1,components:1};case tc:case q1:case ia:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case ir:case yh:case Ts:return{byteLength:4,components:1};case Y1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _M(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,T){return f?new OffscreenCanvas(U,T):ec("canvas")}function y(U,T,G){let ut=1;const yt=bt(U);if((yt.width>G||yt.height>G)&&(ut=G/Math.max(yt.width,yt.height)),ut<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const _t=Math.floor(ut*yt.width),Ht=Math.floor(ut*yt.height);h===void 0&&(h=x(_t,Ht));const Bt=T?x(_t,Ht):h;return Bt.width=_t,Bt.height=Ht,Bt.getContext("2d").drawImage(U,0,0,_t,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+_t+"x"+Ht+")."),Bt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),U;return U}function p(U){return U.generateMipmaps&&U.minFilter!==Ri&&U.minFilter!==cs}function m(U){i.generateMipmap(U)}function M(U,T,G,ut,yt=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _t=T;if(T===i.RED&&(G===i.FLOAT&&(_t=i.R32F),G===i.HALF_FLOAT&&(_t=i.R16F),G===i.UNSIGNED_BYTE&&(_t=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.R8UI),G===i.UNSIGNED_SHORT&&(_t=i.R16UI),G===i.UNSIGNED_INT&&(_t=i.R32UI),G===i.BYTE&&(_t=i.R8I),G===i.SHORT&&(_t=i.R16I),G===i.INT&&(_t=i.R32I)),T===i.RG&&(G===i.FLOAT&&(_t=i.RG32F),G===i.HALF_FLOAT&&(_t=i.RG16F),G===i.UNSIGNED_BYTE&&(_t=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RG8UI),G===i.UNSIGNED_SHORT&&(_t=i.RG16UI),G===i.UNSIGNED_INT&&(_t=i.RG32UI),G===i.BYTE&&(_t=i.RG8I),G===i.SHORT&&(_t=i.RG16I),G===i.INT&&(_t=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),G===i.UNSIGNED_INT&&(_t=i.RGB32UI),G===i.BYTE&&(_t=i.RGB8I),G===i.SHORT&&(_t=i.RGB16I),G===i.INT&&(_t=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),G===i.UNSIGNED_INT&&(_t=i.RGBA32UI),G===i.BYTE&&(_t=i.RGBA8I),G===i.SHORT&&(_t=i.RGBA16I),G===i.INT&&(_t=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),T===i.RGBA){const Ht=yt?vl:$e.getTransfer(ut);G===i.FLOAT&&(_t=i.RGBA32F),G===i.HALF_FLOAT&&(_t=i.RGBA16F),G===i.UNSIGNED_BYTE&&(_t=Ht===dn?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function w(U,T){let G;return U?T===null||T===ir||T===jr?G=i.DEPTH24_STENCIL8:T===Ts?G=i.DEPTH32F_STENCIL8:T===tc&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ir||T===jr?G=i.DEPTH_COMPONENT24:T===Ts?G=i.DEPTH_COMPONENT32F:T===tc&&(G=i.DEPTH_COMPONENT16),G}function S(U,T){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ri&&U.minFilter!==cs?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function D(U){const T=U.target;T.removeEventListener("dispose",D),C(T),T.isVideoTexture&&d.delete(T)}function A(U){const T=U.target;T.removeEventListener("dispose",A),P(T)}function C(U){const T=n.get(U);if(T.__webglInit===void 0)return;const G=U.source,ut=u.get(G);if(ut){const yt=ut[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&O(U),Object.keys(ut).length===0&&u.delete(G)}n.remove(U)}function O(U){const T=n.get(U);i.deleteTexture(T.__webglTexture);const G=U.source,ut=u.get(G);delete ut[T.__cacheKey],r.memory.textures--}function P(U){const T=n.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let yt=0;yt<T.__webglFramebuffer[ut].length;yt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][yt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=U.textures;for(let ut=0,yt=G.length;ut<yt;ut++){const _t=n.get(G[ut]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),r.memory.textures--),n.remove(G[ut])}n.remove(U)}let _=0;function v(){_=0}function F(){const U=_;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),_+=1,U}function L(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function B(U,T){const G=n.get(U);if(U.isVideoTexture&&ct(U),U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){const ut=U.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{zt(G,U,T);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function H(U,T){const G=n.get(U);if(U.version>0&&G.__version!==U.version){zt(G,U,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function k(U,T){const G=n.get(U);if(U.version>0&&G.__version!==U.version){zt(G,U,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function J(U,T){const G=n.get(U);if(U.version>0&&G.__version!==U.version){lt(G,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}const X={[Ze]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[U0]:i.MIRRORED_REPEAT},at={[Ri]:i.NEAREST,[Bg]:i.NEAREST_MIPMAP_NEAREST,[bc]:i.NEAREST_MIPMAP_LINEAR,[cs]:i.LINEAR,[Ld]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},pt={[qg]:i.NEVER,[jg]:i.ALWAYS,[Yg]:i.LESS,[e2]:i.LEQUAL,[$g]:i.EQUAL,[Jg]:i.GEQUAL,[Zg]:i.GREATER,[Kg]:i.NOTEQUAL};function rt(U,T){if(T.type===Ts&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===cs||T.magFilter===Ld||T.magFilter===bc||T.magFilter===er||T.minFilter===cs||T.minFilter===Ld||T.minFilter===bc||T.minFilter===er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,X[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,X[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,X[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,at[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ri||T.minFilter!==bc&&T.minFilter!==er||T.type===Ts&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function St(U,T){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",D));const ut=T.source;let yt=u.get(ut);yt===void 0&&(yt={},u.set(ut,yt));const _t=L(T);if(_t!==U.__cacheKey){yt[_t]===void 0&&(yt[_t]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),yt[_t].usedTimes++;const Ht=yt[U.__cacheKey];Ht!==void 0&&(yt[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&O(T)),U.__cacheKey=_t,U.__webglTexture=yt[_t].texture}return G}function zt(U,T,G){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);const yt=St(U,T),_t=T.source;e.bindTexture(ut,U.__webglTexture,i.TEXTURE0+G);const Ht=n.get(_t);if(_t.version!==Ht.__version||yt===!0){e.activeTexture(i.TEXTURE0+G);const Bt=$e.getPrimaries($e.workingColorSpace),mt=T.colorSpace===Eo?null:$e.getPrimaries(T.colorSpace),fe=T.colorSpace===Eo||Bt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let It=y(T.image,!1,s.maxTextureSize);It=gt(T,It);const wt=o.convert(T.format,T.colorSpace),ft=o.convert(T.type);let Pt=M(T.internalFormat,wt,ft,T.colorSpace,T.isVideoTexture);rt(ut,T);let At;const Jt=T.mipmaps,Wt=T.isVideoTexture!==!0,pe=Ht.__version===void 0||yt===!0,$=_t.dataReady,Lt=S(T,It);if(T.isDepthTexture)Pt=w(T.format===Qr,T.type),pe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Pt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,wt,ft,null));else if(T.isDataTexture)if(Jt.length>0){Wt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Jt[0].width,Jt[0].height);for(let Q=0,ht=Jt.length;Q<ht;Q++)At=Jt[Q],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,ft,At.data):e.texImage2D(i.TEXTURE_2D,Q,Pt,At.width,At.height,0,wt,ft,At.data);T.generateMipmaps=!1}else Wt?(pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,wt,ft,It.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,wt,ft,It.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,Jt[0].width,Jt[0].height,It.depth);for(let Q=0,ht=Jt.length;Q<ht;Q++)if(At=Jt[Q],T.format!==ds)if(wt!==null)if(Wt){if($)if(T.layerUpdates.size>0){const Et=Qm(At.width,At.height,T.format,T.type);for(const ot of T.layerUpdates){const Rt=At.data.subarray(ot*Et/At.data.BYTES_PER_ELEMENT,(ot+1)*Et/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ot,At.width,At.height,1,wt,Rt,0,0)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,It.depth,wt,At.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Pt,At.width,At.height,It.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,It.depth,wt,ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Pt,At.width,At.height,It.depth,0,wt,ft,At.data)}else{Wt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Jt[0].width,Jt[0].height);for(let Q=0,ht=Jt.length;Q<ht;Q++)At=Jt[Q],T.format!==ds?wt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?$&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,ft,At.data):e.texImage2D(i.TEXTURE_2D,Q,Pt,At.width,At.height,0,wt,ft,At.data)}else if(T.isDataArrayTexture)if(Wt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,It.width,It.height,It.depth),$)if(T.layerUpdates.size>0){const Q=Qm(It.width,It.height,T.format,T.type);for(const ht of T.layerUpdates){const Et=It.data.subarray(ht*Q/It.data.BYTES_PER_ELEMENT,(ht+1)*Q/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,It.width,It.height,1,wt,ft,Et)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,wt,ft,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,It.width,It.height,It.depth,0,wt,ft,It.data);else if(T.isData3DTexture)Wt?(pe&&e.texStorage3D(i.TEXTURE_3D,Lt,Pt,It.width,It.height,It.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,wt,ft,It.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,It.width,It.height,It.depth,0,wt,ft,It.data);else if(T.isFramebufferTexture){if(pe)if(Wt)e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height);else{let Q=It.width,ht=It.height;for(let Et=0;Et<Lt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Pt,Q,ht,0,wt,ft,null),Q>>=1,ht>>=1}}else if(Jt.length>0){if(Wt&&pe){const Q=bt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Q.width,Q.height)}for(let Q=0,ht=Jt.length;Q<ht;Q++)At=Jt[Q],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,wt,ft,At):e.texImage2D(i.TEXTURE_2D,Q,Pt,wt,ft,At);T.generateMipmaps=!1}else if(Wt){if(pe){const Q=bt(It);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Q.width,Q.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,ft,It)}else e.texImage2D(i.TEXTURE_2D,0,Pt,wt,ft,It);p(T)&&m(ut),Ht.__version=_t.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function lt(U,T,G){if(T.image.length!==6)return;const ut=St(U,T),yt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+G);const _t=n.get(yt);if(yt.version!==_t.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);const Ht=$e.getPrimaries($e.workingColorSpace),Bt=T.colorSpace===Eo?null:$e.getPrimaries(T.colorSpace),mt=T.colorSpace===Eo||Ht===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const fe=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let ht=0;ht<6;ht++)!fe&&!It?wt[ht]=y(T.image[ht],!0,s.maxCubemapSize):wt[ht]=It?T.image[ht].image:T.image[ht],wt[ht]=gt(T,wt[ht]);const ft=wt[0],Pt=o.convert(T.format,T.colorSpace),At=o.convert(T.type),Jt=M(T.internalFormat,Pt,At,T.colorSpace),Wt=T.isVideoTexture!==!0,pe=_t.__version===void 0||ut===!0,$=yt.dataReady;let Lt=S(T,ft);rt(i.TEXTURE_CUBE_MAP,T);let Q;if(fe){Wt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ft.width,ft.height);for(let ht=0;ht<6;ht++){Q=wt[ht].mipmaps;for(let Et=0;Et<Q.length;Et++){const ot=Q[Et];T.format!==ds?Pt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,Jt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,0,0,ot.width,ot.height,Pt,At,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,Jt,ot.width,ot.height,0,Pt,At,ot.data)}}}else{if(Q=T.mipmaps,Wt&&pe){Q.length>0&&Lt++;const ht=bt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(It){Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt[ht].width,wt[ht].height,Pt,At,wt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,wt[ht].width,wt[ht].height,0,Pt,At,wt[ht].data);for(let Et=0;Et<Q.length;Et++){const Rt=Q[Et].image[ht].image;Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,0,0,Rt.width,Rt.height,Pt,At,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,Jt,Rt.width,Rt.height,0,Pt,At,Rt.data)}}else{Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Pt,At,wt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,Pt,At,wt[ht]);for(let Et=0;Et<Q.length;Et++){const ot=Q[Et];Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,0,0,Pt,At,ot.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,Jt,Pt,At,ot.image[ht])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),_t.__version=yt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function xt(U,T,G,ut,yt,_t){const Ht=o.convert(G.format,G.colorSpace),Bt=o.convert(G.type),mt=M(G.internalFormat,Ht,Bt,G.colorSpace);if(!n.get(T).__hasExternalTextures){const It=Math.max(1,T.width>>_t),wt=Math.max(1,T.height>>_t);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,_t,mt,It,wt,T.depth,0,Ht,Bt,null):e.texImage2D(yt,_t,mt,It,wt,0,Ht,Bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,yt,n.get(G).__webglTexture,0,j(T)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,yt,n.get(G).__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(U,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){const ut=T.depthTexture,yt=ut&&ut.isDepthTexture?ut.type:null,_t=w(T.stencilBuffer,yt),Ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=j(T);Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,_t,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,_t,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_t,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,U)}else{const ut=T.textures;for(let yt=0;yt<ut.length;yt++){const _t=ut[yt],Ht=o.convert(_t.format,_t.colorSpace),Bt=o.convert(_t.type),mt=M(_t.internalFormat,Ht,Bt,_t.colorSpace),fe=j(T);G&&Z(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,mt,T.width,T.height):Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const ut=n.get(T.depthTexture).__webglTexture,yt=j(T);if(T.depthTexture.format===Wr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(T.depthTexture.format===Qr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function te(U){const T=n.get(U),G=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const ut=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",yt)};ut.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=ut}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ft(T.__webglFramebuffer,U)}else if(G){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[ut],U,!1);else{const yt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,_t)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,U,!1);else{const ut=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(U,T,G){const ut=n.get(U);T!==void 0&&xt(ut.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&te(U)}function Ct(U){const T=U.texture,G=n.get(U),ut=n.get(T);U.addEventListener("dispose",A);const yt=U.textures,_t=U.isWebGLCubeRenderTarget===!0,Ht=yt.length>1;if(Ht||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,r.memory.textures++),_t){G.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[Bt]=[];for(let mt=0;mt<T.mipmaps.length;mt++)G.__webglFramebuffer[Bt][mt]=i.createFramebuffer()}else G.__webglFramebuffer[Bt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Bt=0;Bt<T.mipmaps.length;Bt++)G.__webglFramebuffer[Bt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Bt=0,mt=yt.length;Bt<mt;Bt++){const fe=n.get(yt[Bt]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),r.memory.textures++)}if(U.samples>0&&Z(U)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Bt=0;Bt<yt.length;Bt++){const mt=yt[Bt];G.__webglColorRenderbuffer[Bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Bt]);const fe=o.convert(mt.format,mt.colorSpace),It=o.convert(mt.type),wt=M(mt.internalFormat,fe,It,mt.colorSpace,U.isXRRenderTarget===!0),ft=j(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,wt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,G.__webglColorRenderbuffer[Bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(G.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let Bt=0;Bt<6;Bt++)if(T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)xt(G.__webglFramebuffer[Bt][mt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,mt);else xt(G.__webglFramebuffer[Bt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);p(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Bt=0,mt=yt.length;Bt<mt;Bt++){const fe=yt[Bt],It=n.get(fe);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),rt(i.TEXTURE_2D,fe),xt(G.__webglFramebuffer,U,fe,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,0),p(fe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Bt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Bt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Bt,ut.__webglTexture),rt(Bt,T),T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)xt(G.__webglFramebuffer[mt],U,T,i.COLOR_ATTACHMENT0,Bt,mt);else xt(G.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,Bt,0);p(T)&&m(Bt),e.unbindTexture()}U.depthBuffer&&te(U)}function Ut(U){const T=U.textures;for(let G=0,ut=T.length;G<ut;G++){const yt=T[G];if(p(yt)){const _t=U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ht=n.get(yt).__webglTexture;e.bindTexture(_t,Ht),m(_t),e.unbindTexture()}}}const dt=[],E=[];function tt(U){if(U.samples>0){if(Z(U)===!1){const T=U.textures,G=U.width,ut=U.height;let yt=i.COLOR_BUFFER_BIT;const _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(U),Bt=T.length>1;if(Bt)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[mt]);const fe=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,yt,i.NEAREST),c===!0&&(dt.length=0,E.length=0,dt.push(i.COLOR_ATTACHMENT0+mt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(dt.push(_t),E.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Bt)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[mt]);const fe=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function j(U){return Math.min(s.maxSamples,U.samples)}function Z(U){const T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(U){const T=r.render.frame;d.get(U)!==T&&(d.set(U,T),U.update())}function gt(U,T){const G=U.colorSpace,ut=U.format,yt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Do&&G!==Eo&&($e.getTransfer(G)===dn?(ut!==ds||yt!==Js)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function bt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=v,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=k,this.setTextureCube=J,this.rebindTextures=Qt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Z}function xM(i,t){function e(n,s=Eo){let o;const r=$e.getTransfer(s);if(n===Js)return i.UNSIGNED_BYTE;if(n===Mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Y1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===X1)return i.BYTE;if(n===q1)return i.SHORT;if(n===tc)return i.UNSIGNED_SHORT;if(n===yh)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===Ts)return i.FLOAT;if(n===ia)return i.HALF_FLOAT;if(n===$1)return i.ALPHA;if(n===Z1)return i.RGB;if(n===ds)return i.RGBA;if(n===K1)return i.LUMINANCE;if(n===J1)return i.LUMINANCE_ALPHA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===Eh)return i.RED_INTEGER;if(n===j1)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===Ah)return i.RGBA_INTEGER;if(n===rl||n===al||n===cl||n===ll)if(r===dn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===rl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===rl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===N0||n===F0||n===O0||n===B0)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===N0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===F0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===O0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===B0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===z0||n===k0||n===H0)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===z0||n===k0)return r===dn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===H0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===V0||n===G0||n===W0||n===X0||n===q0||n===Y0||n===$0||n===Z0||n===K0||n===J0||n===j0||n===Q0||n===th||n===eh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===V0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===G0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===W0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===X0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===q0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Y0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Z0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===K0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===J0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===j0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Q0)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return r===dn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===nh||n===ih)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===dl)return r===dn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Q1||n===sh||n===oh||n===rh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===dl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class wM extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class qt extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vM={type:"move"};class a0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Qn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rs({vertexShader:yM,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bM extends rr{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const y=new SM,p=e.getContextAttributes();let m=null,M=null;const w=[],S=[],D=new Ot;let A=null;const C=new vi;C.layers.enable(1),C.viewport=new Ke;const O=new vi;O.layers.enable(2),O.viewport=new Ke;const P=[C,O],_=new wM;_.layers.enable(1),_.layers.enable(2);let v=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let xt=w[lt];return xt===void 0&&(xt=new a0,w[lt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(lt){let xt=w[lt];return xt===void 0&&(xt=new a0,w[lt]=xt),xt.getGripSpace()},this.getHand=function(lt){let xt=w[lt];return xt===void 0&&(xt=new a0,w[lt]=xt),xt.getHandSpace()};function L(lt){const xt=S.indexOf(lt.inputSource);if(xt===-1)return;const Dt=w[xt];Dt!==void 0&&(Dt.update(lt.inputSource,lt.frame,l||r),Dt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function B(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let lt=0;lt<w.length;lt++){const xt=S[lt];xt!==null&&(S[lt]=null,w[lt].disconnect(xt))}v=null,F=null,y.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){o=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Io(f.framebufferWidth,f.framebufferHeight,{format:ds,type:Js,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Dt=null,Ft=null;p.depth&&(Ft=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?Qr:Wr,Dt=p.stencil?jr:ir);const te={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(te),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Io(u.textureWidth,u.textureHeight,{format:ds,type:Js,depthTexture:new m2(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(lt){for(let xt=0;xt<lt.removed.length;xt++){const Dt=lt.removed[xt],Ft=S.indexOf(Dt);Ft>=0&&(S[Ft]=null,w[Ft].disconnect(Dt))}for(let xt=0;xt<lt.added.length;xt++){const Dt=lt.added[xt];let Ft=S.indexOf(Dt);if(Ft===-1){for(let Qt=0;Qt<w.length;Qt++)if(Qt>=S.length){S.push(Dt),Ft=Qt;break}else if(S[Qt]===null){S[Qt]=Dt,Ft=Qt;break}if(Ft===-1)break}const te=w[Ft];te&&te.connect(Dt)}}const k=new W,J=new W;function X(lt,xt,Dt){k.setFromMatrixPosition(xt.matrixWorld),J.setFromMatrixPosition(Dt.matrixWorld);const Ft=k.distanceTo(J),te=xt.projectionMatrix.elements,Qt=Dt.projectionMatrix.elements,Ct=te[14]/(te[10]-1),Ut=te[14]/(te[10]+1),dt=(te[9]+1)/te[5],E=(te[9]-1)/te[5],tt=(te[8]-1)/te[0],j=(Qt[8]+1)/Qt[0],Z=Ct*tt,ct=Ct*j,gt=Ft/(-tt+j),bt=gt*-tt;if(xt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(bt),lt.translateZ(gt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),te[10]===-1)lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const U=Ct+gt,T=Ut+gt,G=Z-bt,ut=ct+(Ft-bt),yt=dt*Ut/T*U,_t=E*Ut/T*U;lt.projectionMatrix.makePerspective(G,ut,yt,_t,U,T),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function at(lt,xt){xt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(xt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let xt=lt.near,Dt=lt.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(Dt=y.depthFar)),_.near=O.near=C.near=xt,_.far=O.far=C.far=Dt,(v!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),v=_.near,F=_.far);const Ft=lt.parent,te=_.cameras;at(_,Ft);for(let Qt=0;Qt<te.length;Qt++)at(te[Qt],Ft);te.length===2?X(_,C,O):_.projectionMatrix.copy(C.projectionMatrix),pt(lt,_,Ft)};function pt(lt,xt,Dt){Dt===null?lt.matrix.copy(xt.matrixWorld):(lt.matrix.copy(Dt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(xt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ta*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(lt){c=lt,u!==null&&(u.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let rt=null;function St(lt,xt){if(d=xt.getViewerPose(l||r),x=xt,d!==null){const Dt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;Dt.length!==_.cameras.length&&(_.cameras.length=0,Ft=!0);for(let Qt=0;Qt<Dt.length;Qt++){const Ct=Dt[Qt];let Ut=null;if(f!==null)Ut=f.getViewport(Ct);else{const E=h.getViewSubImage(u,Ct);Ut=E.viewport,Qt===0&&(t.setRenderTargetTextures(M,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(M))}let dt=P[Qt];dt===void 0&&(dt=new vi,dt.layers.enable(Qt),dt.viewport=new Ke,P[Qt]=dt),dt.matrix.fromArray(Ct.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ct.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Qt===0&&(_.matrix.copy(dt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ft===!0&&_.cameras.push(dt)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const Qt=h.getDepthInformation(Dt[0]);Qt&&Qt.isValid&&Qt.texture&&y.init(t,Qt,s.renderState)}}for(let Dt=0;Dt<w.length;Dt++){const Ft=S[Dt],te=w[Dt];Ft!==null&&te!==void 0&&te.update(Ft,xt,l||r)}rt&&rt(lt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}const zt=new f2;zt.setAnimationLoop(St),this.setAnimationLoop=function(lt){rt=lt},this.dispose=function(){}}}const qo=new As,EM=new Fe;function TM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,l2(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),y(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===di&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===di&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),w=M.envMap,S=M.envMapRotation;w&&(p.envMap.value=w,qo.copy(S),qo.x*=-1,qo.y*=-1,qo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(qo.y*=-1,qo.z*=-1),p.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(qo)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===di&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AM(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){const S=w.program;n.uniformBlockBinding(M,S)}function l(M,w){let S=s[M.id];S===void 0&&(x(M),S=d(M),s[M.id]=S,M.addEventListener("dispose",p));const D=w.program;n.updateUBOMapping(M,D);const A=t.render.frame;o[M.id]!==A&&(u(M),o[M.id]=A)}function d(M){const w=h();M.__bindingPointIndex=w;const S=i.createBuffer(),D=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],S=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,C=S.length;A<C;A++){const O=Array.isArray(S[A])?S[A]:[S[A]];for(let P=0,_=O.length;P<_;P++){const v=O[P];if(f(v,A,P,D)===!0){const F=v.__offset,L=Array.isArray(v.value)?v.value:[v.value];let B=0;for(let H=0;H<L.length;H++){const k=L[H],J=y(k);typeof k=="number"||typeof k=="boolean"?(v.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,F+B,v.__data)):k.isMatrix3?(v.__data[0]=k.elements[0],v.__data[1]=k.elements[1],v.__data[2]=k.elements[2],v.__data[3]=0,v.__data[4]=k.elements[3],v.__data[5]=k.elements[4],v.__data[6]=k.elements[5],v.__data[7]=0,v.__data[8]=k.elements[6],v.__data[9]=k.elements[7],v.__data[10]=k.elements[8],v.__data[11]=0):(k.toArray(v.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,w,S,D){const A=M.value,C=w+"_"+S;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:D[C]=A.clone(),!0;{const O=D[C];if(typeof A=="number"||typeof A=="boolean"){if(O!==A)return D[C]=A,!0}else if(O.equals(A)===!1)return O.copy(A),!0}return!1}function x(M){const w=M.uniforms;let S=0;const D=16;for(let C=0,O=w.length;C<O;C++){const P=Array.isArray(w[C])?w[C]:[w[C]];for(let _=0,v=P.length;_<v;_++){const F=P[_],L=Array.isArray(F.value)?F.value:[F.value];for(let B=0,H=L.length;B<H;B++){const k=L[B],J=y(k),X=S%D,at=X%J.boundary,pt=X+at;S+=at,pt!==0&&D-pt<J.storage&&(S+=D-pt),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=J.storage}}}const A=S%D;return A>0&&(S+=D-A),M.__size=S,M.__cache={},this}function y(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function p(M){const w=M.target;w.removeEventListener("dispose",p);const S=r.indexOf(w.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class RM{constructor(t={}){const{canvas:e=m_(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),x=new Int32Array(4);let y=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Ao,this.toneMappingExposure=1;const w=this;let S=!1,D=0,A=0,C=null,O=-1,P=null;const _=new Ke,v=new Ke;let F=null;const L=new ie(0);let B=0,H=e.width,k=e.height,J=1,X=null,at=null;const pt=new Ke(0,0,H,k),rt=new Ke(0,0,H,k);let St=!1;const zt=new Ih;let lt=!1,xt=!1;const Dt=new Fe,Ft=new Fe,te=new W,Qt=new Ke,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function dt(){return C===null?J:1}let E=n;function tt(I,V){return e.getContext(I,V)}try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vh}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ot,!1),E===null){const V="webgl2";if(E=tt(V,I),E===null)throw tt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let j,Z,ct,gt,bt,U,T,G,ut,yt,_t,Ht,Bt,mt,fe,It,wt,ft,Pt,At,Jt,Wt,pe,$;function Lt(){j=new Dv(E),j.init(),Wt=new xM(E,j),Z=new Av(E,j,t,Wt),ct=new mM(E),Z.reverseDepthBuffer&&ct.buffers.depth.setReversed(!0),gt=new Fv(E),bt=new tM,U=new _M(E,j,ct,bt,Z,Wt,gt),T=new Cv(w),G=new Lv(w),ut=new G_(E),pe=new Ev(E,ut),yt=new Uv(E,ut,gt,pe),_t=new Bv(E,yt,ut,gt),Pt=new Ov(E,Z,U),It=new Rv(bt),Ht=new Qy(w,T,G,j,Z,pe,It),Bt=new TM(w,bt),mt=new nM,fe=new cM(j),ft=new bv(w,T,G,ct,_t,u,c),wt=new fM(w,_t,Z),$=new AM(E,gt,Z,ct),At=new Tv(E,j,gt),Jt=new Nv(E,j,gt),gt.programs=Ht.programs,w.capabilities=Z,w.extensions=j,w.properties=bt,w.renderLists=mt,w.shadowMap=wt,w.state=ct,w.info=gt}Lt();const Q=new bM(w,E);this.xr=Q,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const I=j.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=j.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(H,k,!1))},this.getSize=function(I){return I.set(H,k)},this.setSize=function(I,V,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,k=V,e.width=Math.floor(I*J),e.height=Math.floor(V*J),K===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(H*J,k*J).floor()},this.setDrawingBufferSize=function(I,V,K){H=I,k=V,J=K,e.width=Math.floor(I*K),e.height=Math.floor(V*K),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(_)},this.getViewport=function(I){return I.copy(pt)},this.setViewport=function(I,V,K,it){I.isVector4?pt.set(I.x,I.y,I.z,I.w):pt.set(I,V,K,it),ct.viewport(_.copy(pt).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(rt)},this.setScissor=function(I,V,K,it){I.isVector4?rt.set(I.x,I.y,I.z,I.w):rt.set(I,V,K,it),ct.scissor(v.copy(rt).multiplyScalar(J).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(I){ct.setScissorTest(St=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){at=I},this.getClearColor=function(I){return I.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(I=!0,V=!0,K=!0){let it=0;if(I){let Y=!1;if(C!==null){const Mt=C.texture.format;Y=Mt===Ah||Mt===Th||Mt===Eh}if(Y){const Mt=C.texture.type,Vt=Mt===Js||Mt===ir||Mt===tc||Mt===jr||Mt===Mh||Mt===Sh,Kt=ft.getClearColor(),jt=ft.getClearAlpha(),ae=Kt.r,ue=Kt.g,re=Kt.b;Vt?(f[0]=ae,f[1]=ue,f[2]=re,f[3]=jt,E.clearBufferuiv(E.COLOR,0,f)):(x[0]=ae,x[1]=ue,x[2]=re,x[3]=jt,E.clearBufferiv(E.COLOR,0,x))}else it|=E.COLOR_BUFFER_BIT}V&&(it|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),K&&(it|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),mt.dispose(),fe.dispose(),bt.dispose(),T.dispose(),G.dispose(),_t.dispose(),pe.dispose(),$.dispose(),Ht.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",tn),Q.removeEventListener("sessionend",Yn),qe.stop()};function ht(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const I=gt.autoReset,V=wt.enabled,K=wt.autoUpdate,it=wt.needsUpdate,Y=wt.type;Lt(),gt.autoReset=I,wt.enabled=V,wt.autoUpdate=K,wt.needsUpdate=it,wt.type=Y}function ot(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Rt(I){const V=I.target;V.removeEventListener("dispose",Rt),Zt(V)}function Zt(I){le(I),bt.remove(I)}function le(I){const V=bt.get(I).programs;V!==void 0&&(V.forEach(function(K){Ht.releaseProgram(K)}),I.isShaderMaterial&&Ht.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,K,it,Y,Mt){V===null&&(V=Ct);const Vt=Y.isMesh&&Y.matrixWorld.determinant()<0,Kt=Ie(I,V,K,it,Y);ct.setMaterial(it,Vt);let jt=K.index,ae=1;if(it.wireframe===!0){if(jt=yt.getWireframeAttribute(K),jt===void 0)return;ae=2}const ue=K.drawRange,re=K.attributes.position;let Te=ue.start*ae,Ce=(ue.start+ue.count)*ae;Mt!==null&&(Te=Math.max(Te,Mt.start*ae),Ce=Math.min(Ce,(Mt.start+Mt.count)*ae)),jt!==null?(Te=Math.max(Te,0),Ce=Math.min(Ce,jt.count)):re!=null&&(Te=Math.max(Te,0),Ce=Math.min(Ce,re.count));const Ge=Ce-Te;if(Ge<0||Ge===1/0)return;pe.setup(Y,it,Kt,K,jt);let $n,De=At;if(jt!==null&&($n=ut.get(jt),De=Jt,De.setIndex($n)),Y.isMesh)it.wireframe===!0?(ct.setLineWidth(it.wireframeLinewidth*dt()),De.setMode(E.LINES)):De.setMode(E.TRIANGLES);else if(Y.isLine){let oe=it.linewidth;oe===void 0&&(oe=1),ct.setLineWidth(oe*dt()),Y.isLineSegments?De.setMode(E.LINES):Y.isLineLoop?De.setMode(E.LINE_LOOP):De.setMode(E.LINE_STRIP)}else Y.isPoints?De.setMode(E.POINTS):Y.isSprite&&De.setMode(E.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)De.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const oe=Y._multiDrawStarts,hn=Y._multiDrawCounts,xe=Y._multiDrawCount,vn=jt?ut.get(jt).bytesPerElement:1,fi=bt.get(it).currentProgram.getUniforms();for(let gn=0;gn<xe;gn++)fi.setValue(E,"_gl_DrawID",gn),De.render(oe[gn]/vn,hn[gn])}else if(Y.isInstancedMesh)De.renderInstances(Te,Ge,Y.count);else if(K.isInstancedBufferGeometry){const oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,hn=Math.min(K.instanceCount,oe);De.renderInstances(Te,Ge,hn)}else De.render(Te,Ge)};function ee(I,V,K){I.transparent===!0&&I.side===Ee&&I.forceSinglePass===!1?(I.side=di,I.needsUpdate=!0,Oe(I,V,K),I.side=Po,I.needsUpdate=!0,Oe(I,V,K),I.side=Ee):Oe(I,V,K)}this.compile=function(I,V,K=null){K===null&&(K=I),p=fe.get(K),p.init(V),M.push(p),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),I!==K&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const it=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Vt=0;Vt<Mt.length;Vt++){const Kt=Mt[Vt];ee(Kt,K,Y),it.add(Kt)}else ee(Mt,K,Y),it.add(Mt)}),M.pop(),p=null,it},this.compileAsync=function(I,V,K=null){const it=this.compile(I,V,K);return new Promise(Y=>{function Mt(){if(it.forEach(function(Vt){bt.get(Vt).currentProgram.isReady()&&it.delete(Vt)}),it.size===0){Y(I);return}setTimeout(Mt,10)}j.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let de=null;function cn(I){de&&de(I)}function tn(){qe.stop()}function Yn(){qe.start()}const qe=new f2;qe.setAnimationLoop(cn),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(I){de=I,Q.setAnimationLoop(I),I===null?qe.stop():qe.start()},Q.addEventListener("sessionstart",tn),Q.addEventListener("sessionend",Yn),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,V,C),p=fe.get(I,M.length),p.init(V),M.push(p),Ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),zt.setFromProjectionMatrix(Ft),xt=this.localClippingEnabled,lt=It.init(this.clippingPlanes,xt),y=mt.get(I,m.length),y.init(),m.push(y),Q.enabled===!0&&Q.isPresenting===!0){const Mt=w.xr.getDepthSensingMesh();Mt!==null&&ln(Mt,V,-1/0,w.sortObjects)}ln(I,V,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(X,at),Ut=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ut&&ft.addToRenderList(y,I),this.info.render.frame++,lt===!0&&It.beginShadows();const K=p.state.shadowsArray;wt.render(K,I,V),lt===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=y.opaque,Y=y.transmissive;if(p.setupLights(),V.isArrayCamera){const Mt=V.cameras;if(Y.length>0)for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++){const jt=Mt[Vt];Gi(it,Y,I,jt)}Ut&&ft.render(I);for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++){const jt=Mt[Vt];zn(y,I,jt,jt.viewport)}}else Y.length>0&&Gi(it,Y,I,V),Ut&&ft.render(I),zn(y,I,V);C!==null&&(U.updateMultisampleRenderTarget(C),U.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(w,I,V),pe.resetDefaultState(),O=-1,P=null,M.pop(),M.length>0?(p=M[M.length-1],lt===!0&&It.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ln(I,V,K,it){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||zt.intersectsSprite(I)){it&&Qt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ft);const Vt=_t.update(I),Kt=I.material;Kt.visible&&y.push(I,Vt,Kt,K,Qt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||zt.intersectsObject(I))){const Vt=_t.update(I),Kt=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Qt.copy(I.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Qt.copy(Vt.boundingSphere.center)),Qt.applyMatrix4(I.matrixWorld).applyMatrix4(Ft)),Array.isArray(Kt)){const jt=Vt.groups;for(let ae=0,ue=jt.length;ae<ue;ae++){const re=jt[ae],Te=Kt[re.materialIndex];Te&&Te.visible&&y.push(I,Vt,Te,K,Qt.z,re)}}else Kt.visible&&y.push(I,Vt,Kt,K,Qt.z,null)}}const Mt=I.children;for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++)ln(Mt[Vt],V,K,it)}function zn(I,V,K,it){const Y=I.opaque,Mt=I.transmissive,Vt=I.transparent;p.setupLightsView(K),lt===!0&&It.setGlobalState(w.clippingPlanes,K),it&&ct.viewport(_.copy(it)),Y.length>0&&Ve(Y,V,K),Mt.length>0&&Ve(Mt,V,K),Vt.length>0&&Ve(Vt,V,K),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Gi(I,V,K,it){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new Io(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ia:Js,minFilter:er,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[it.id],Vt=it.viewport||_;Mt.setSize(Vt.z,Vt.w);const Kt=w.getRenderTarget();w.setRenderTarget(Mt),w.getClearColor(L),B=w.getClearAlpha(),B<1&&w.setClearColor(16777215,.5),w.clear(),Ut&&ft.render(K);const jt=w.toneMapping;w.toneMapping=Ao;const ae=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),lt===!0&&It.setGlobalState(w.clippingPlanes,it),Ve(I,K,it),U.updateMultisampleRenderTarget(Mt),U.updateRenderTargetMipmap(Mt),j.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let re=0,Te=V.length;re<Te;re++){const Ce=V[re],Ge=Ce.object,$n=Ce.geometry,De=Ce.material,oe=Ce.group;if(De.side===Ee&&Ge.layers.test(it.layers)){const hn=De.side;De.side=di,De.needsUpdate=!0,Dn(Ge,K,it,$n,De,oe),De.side=hn,De.needsUpdate=!0,ue=!0}}ue===!0&&(U.updateMultisampleRenderTarget(Mt),U.updateRenderTargetMipmap(Mt))}w.setRenderTarget(Kt),w.setClearColor(L,B),ae!==void 0&&(it.viewport=ae),w.toneMapping=jt}function Ve(I,V,K){const it=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Mt=I.length;Y<Mt;Y++){const Vt=I[Y],Kt=Vt.object,jt=Vt.geometry,ae=it===null?Vt.material:it,ue=Vt.group;Kt.layers.test(K.layers)&&Dn(Kt,V,K,jt,ae,ue)}}function Dn(I,V,K,it,Y,Mt){I.onBeforeRender(w,V,K,it,Y,Mt),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(w,V,K,it,I,Mt),Y.transparent===!0&&Y.side===Ee&&Y.forceSinglePass===!1?(Y.side=di,Y.needsUpdate=!0,w.renderBufferDirect(K,V,it,Y,I,Mt),Y.side=Po,Y.needsUpdate=!0,w.renderBufferDirect(K,V,it,Y,I,Mt),Y.side=Ee):w.renderBufferDirect(K,V,it,Y,I,Mt),I.onAfterRender(w,V,K,it,Y,Mt)}function Oe(I,V,K){V.isScene!==!0&&(V=Ct);const it=bt.get(I),Y=p.state.lights,Mt=p.state.shadowsArray,Vt=Y.state.version,Kt=Ht.getParameters(I,Y.state,Mt,V,K),jt=Ht.getProgramCacheKey(Kt);let ae=it.programs;it.environment=I.isMeshStandardMaterial?V.environment:null,it.fog=V.fog,it.envMap=(I.isMeshStandardMaterial?G:T).get(I.envMap||it.environment),it.envMapRotation=it.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,ae===void 0&&(I.addEventListener("dispose",Rt),ae=new Map,it.programs=ae);let ue=ae.get(jt);if(ue!==void 0){if(it.currentProgram===ue&&it.lightsStateVersion===Vt)return Pe(I,Kt),ue}else Kt.uniforms=Ht.getUniforms(I),I.onBeforeCompile(Kt,w),ue=Ht.acquireProgram(Kt,jt),ae.set(jt,ue),it.uniforms=Kt.uniforms;const re=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(re.clippingPlanes=It.uniform),Pe(I,Kt),it.needsLights=Le(I),it.lightsStateVersion=Vt,it.needsLights&&(re.ambientLightColor.value=Y.state.ambient,re.lightProbe.value=Y.state.probe,re.directionalLights.value=Y.state.directional,re.directionalLightShadows.value=Y.state.directionalShadow,re.spotLights.value=Y.state.spot,re.spotLightShadows.value=Y.state.spotShadow,re.rectAreaLights.value=Y.state.rectArea,re.ltc_1.value=Y.state.rectAreaLTC1,re.ltc_2.value=Y.state.rectAreaLTC2,re.pointLights.value=Y.state.point,re.pointLightShadows.value=Y.state.pointShadow,re.hemisphereLights.value=Y.state.hemi,re.directionalShadowMap.value=Y.state.directionalShadowMap,re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,re.spotShadowMap.value=Y.state.spotShadowMap,re.spotLightMatrix.value=Y.state.spotLightMatrix,re.spotLightMap.value=Y.state.spotLightMap,re.pointShadowMap.value=Y.state.pointShadowMap,re.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=ue,it.uniformsList=null,ue}function ti(I){if(I.uniformsList===null){const V=I.currentProgram.getUniforms();I.uniformsList=ul.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function Pe(I,V){const K=bt.get(I);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Ie(I,V,K,it,Y){V.isScene!==!0&&(V=Ct),U.resetTextureUnits();const Mt=V.fog,Vt=it.isMeshStandardMaterial?V.environment:null,Kt=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Do,jt=(it.isMeshStandardMaterial?G:T).get(it.envMap||Vt),ae=it.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),re=!!K.morphAttributes.position,Te=!!K.morphAttributes.normal,Ce=!!K.morphAttributes.color;let Ge=Ao;it.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ge=w.toneMapping);const $n=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,De=$n!==void 0?$n.length:0,oe=bt.get(it),hn=p.state.lights;if(lt===!0&&(xt===!0||I!==P)){const pi=I===P&&it.id===O;It.setState(it,I,pi)}let xe=!1;it.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==hn.state.version||oe.outputColorSpace!==Kt||Y.isBatchedMesh&&oe.batching===!1||!Y.isBatchedMesh&&oe.batching===!0||Y.isBatchedMesh&&oe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&oe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&oe.instancing===!1||!Y.isInstancedMesh&&oe.instancing===!0||Y.isSkinnedMesh&&oe.skinning===!1||!Y.isSkinnedMesh&&oe.skinning===!0||Y.isInstancedMesh&&oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&oe.instancingMorph===!1&&Y.morphTexture!==null||oe.envMap!==jt||it.fog===!0&&oe.fog!==Mt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==It.numPlanes||oe.numIntersection!==It.numIntersection)||oe.vertexAlphas!==ae||oe.vertexTangents!==ue||oe.morphTargets!==re||oe.morphNormals!==Te||oe.morphColors!==Ce||oe.toneMapping!==Ge||oe.morphTargetsCount!==De)&&(xe=!0):(xe=!0,oe.__version=it.version);let vn=oe.currentProgram;xe===!0&&(vn=Oe(it,V,Y));let fi=!1,gn=!1,ca=!1;const fn=vn.getUniforms(),Wi=oe.uniforms;if(ct.useProgram(vn.program)&&(fi=!0,gn=!0,ca=!0),it.id!==O&&(O=it.id,gn=!0),fi||P!==I){Z.reverseDepthBuffer?(Dt.copy(I.projectionMatrix),__(Dt),x_(Dt),fn.setValue(E,"projectionMatrix",Dt)):fn.setValue(E,"projectionMatrix",I.projectionMatrix),fn.setValue(E,"viewMatrix",I.matrixWorldInverse);const pi=fn.map.cameraPosition;pi!==void 0&&pi.setValue(E,te.setFromMatrixPosition(I.matrixWorld)),Z.logarithmicDepthBuffer&&fn.setValue(E,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&fn.setValue(E,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,gn=!0,ca=!0)}if(Y.isSkinnedMesh){fn.setOptional(E,Y,"bindMatrix"),fn.setOptional(E,Y,"bindMatrixInverse");const pi=Y.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),fn.setValue(E,"boneTexture",pi.boneTexture,U))}Y.isBatchedMesh&&(fn.setOptional(E,Y,"batchingTexture"),fn.setValue(E,"batchingTexture",Y._matricesTexture,U),fn.setOptional(E,Y,"batchingIdTexture"),fn.setValue(E,"batchingIdTexture",Y._indirectTexture,U),fn.setOptional(E,Y,"batchingColorTexture"),Y._colorsTexture!==null&&fn.setValue(E,"batchingColorTexture",Y._colorsTexture,U));const lr=K.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&Pt.update(Y,K,vn),(gn||oe.receiveShadow!==Y.receiveShadow)&&(oe.receiveShadow=Y.receiveShadow,fn.setValue(E,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Wi.envMap.value=jt,Wi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&V.environment!==null&&(Wi.envMapIntensity.value=V.environmentIntensity),gn&&(fn.setValue(E,"toneMappingExposure",w.toneMappingExposure),oe.needsLights&&Be(Wi,ca),Mt&&it.fog===!0&&Bt.refreshFogUniforms(Wi,Mt),Bt.refreshMaterialUniforms(Wi,it,J,k,p.state.transmissionRenderTarget[I.id]),ul.upload(E,ti(oe),Wi,U)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ul.upload(E,ti(oe),Wi,U),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&fn.setValue(E,"center",Y.center),fn.setValue(E,"modelViewMatrix",Y.modelViewMatrix),fn.setValue(E,"normalMatrix",Y.normalMatrix),fn.setValue(E,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const pi=it.uniformsGroups;for(let dr=0,fc=pi.length;dr<fc;dr++){const la=pi[dr];$.update(la,vn),$.bind(la,vn)}}return vn}function Be(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function Le(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,V,K){bt.get(I.texture).__webglTexture=V,bt.get(I.depthTexture).__webglTexture=K;const it=bt.get(I);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=K===void 0,it.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,V){const K=bt.get(I);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,K=0){C=I,D=V,A=K;let it=!0,Y=null,Mt=!1,Vt=!1;if(I){const jt=bt.get(I);if(jt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(E.FRAMEBUFFER,null),it=!1;else if(jt.__webglFramebuffer===void 0)U.setupRenderTarget(I);else if(jt.__hasExternalTextures)U.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const re=I.depthTexture;if(jt.__boundDepthTexture!==re){if(re!==null&&bt.has(re)&&(I.width!==re.image.width||I.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(I)}}const ae=I.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Vt=!0);const ue=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ue[V])?Y=ue[V][K]:Y=ue[V],Mt=!0):I.samples>0&&U.useMultisampledRTT(I)===!1?Y=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(ue)?Y=ue[K]:Y=ue,_.copy(I.viewport),v.copy(I.scissor),F=I.scissorTest}else _.copy(pt).multiplyScalar(J).floor(),v.copy(rt).multiplyScalar(J).floor(),F=St;if(ct.bindFramebuffer(E.FRAMEBUFFER,Y)&&it&&ct.drawBuffers(I,Y),ct.viewport(_),ct.scissor(v),ct.setScissorTest(F),Mt){const jt=bt.get(I.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+V,jt.__webglTexture,K)}else if(Vt){const jt=bt.get(I.texture),ae=V||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,jt.__webglTexture,K||0,ae)}O=-1},this.readRenderTargetPixels=function(I,V,K,it,Y,Mt,Vt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){ct.bindFramebuffer(E.FRAMEBUFFER,Kt);try{const jt=I.texture,ae=jt.format,ue=jt.type;if(!Z.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-it&&K>=0&&K<=I.height-Y&&E.readPixels(V,K,it,Y,Wt.convert(ae),Wt.convert(ue),Mt)}finally{const jt=C!==null?bt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(I,V,K,it,Y,Mt,Vt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){const jt=I.texture,ae=jt.format,ue=jt.type;if(!Z.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=I.width-it&&K>=0&&K<=I.height-Y){ct.bindFramebuffer(E.FRAMEBUFFER,Kt);const re=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.bufferData(E.PIXEL_PACK_BUFFER,Mt.byteLength,E.STREAM_READ),E.readPixels(V,K,it,Y,Wt.convert(ae),Wt.convert(ue),0);const Te=C!==null?bt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,Te);const Ce=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await g_(E,Ce,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Mt),E.deleteBuffer(re),E.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,V=null,K=0){I.isTexture!==!0&&(hl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,I=arguments[1]);const it=Math.pow(2,-K),Y=Math.floor(I.image.width*it),Mt=Math.floor(I.image.height*it),Vt=V!==null?V.x:0,Kt=V!==null?V.y:0;U.setTexture2D(I,0),E.copyTexSubImage2D(E.TEXTURE_2D,K,0,0,Vt,Kt,Y,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(I,V,K=null,it=null,Y=0){I.isTexture!==!0&&(hl("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,I=arguments[1],V=arguments[2],Y=arguments[3]||0,K=null);let Mt,Vt,Kt,jt,ae,ue;K!==null?(Mt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Kt=K.min.x,jt=K.min.y):(Mt=I.image.width,Vt=I.image.height,Kt=0,jt=0),it!==null?(ae=it.x,ue=it.y):(ae=0,ue=0);const re=Wt.convert(V.format),Te=Wt.convert(V.type);U.setTexture2D(V,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,V.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,V.unpackAlignment);const Ce=E.getParameter(E.UNPACK_ROW_LENGTH),Ge=E.getParameter(E.UNPACK_IMAGE_HEIGHT),$n=E.getParameter(E.UNPACK_SKIP_PIXELS),De=E.getParameter(E.UNPACK_SKIP_ROWS),oe=E.getParameter(E.UNPACK_SKIP_IMAGES),hn=I.isCompressedTexture?I.mipmaps[Y]:I.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,hn.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,hn.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Kt),E.pixelStorei(E.UNPACK_SKIP_ROWS,jt),I.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Y,ae,ue,Mt,Vt,re,Te,hn.data):I.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Y,ae,ue,hn.width,hn.height,re,hn.data):E.texSubImage2D(E.TEXTURE_2D,Y,ae,ue,Mt,Vt,re,Te,hn),E.pixelStorei(E.UNPACK_ROW_LENGTH,Ce),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge),E.pixelStorei(E.UNPACK_SKIP_PIXELS,$n),E.pixelStorei(E.UNPACK_SKIP_ROWS,De),E.pixelStorei(E.UNPACK_SKIP_IMAGES,oe),Y===0&&V.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(I,V,K=null,it=null,Y=0){I.isTexture!==!0&&(hl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,it=arguments[1]||null,I=arguments[2],V=arguments[3],Y=arguments[4]||0);let Mt,Vt,Kt,jt,ae,ue,re,Te,Ce;const Ge=I.isCompressedTexture?I.mipmaps[Y]:I.image;K!==null?(Mt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Kt=K.max.z-K.min.z,jt=K.min.x,ae=K.min.y,ue=K.min.z):(Mt=Ge.width,Vt=Ge.height,Kt=Ge.depth,jt=0,ae=0,ue=0),it!==null?(re=it.x,Te=it.y,Ce=it.z):(re=0,Te=0,Ce=0);const $n=Wt.convert(V.format),De=Wt.convert(V.type);let oe;if(V.isData3DTexture)U.setTexture3D(V,0),oe=E.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)U.setTexture2DArray(V,0),oe=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,V.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,V.unpackAlignment);const hn=E.getParameter(E.UNPACK_ROW_LENGTH),xe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),vn=E.getParameter(E.UNPACK_SKIP_PIXELS),fi=E.getParameter(E.UNPACK_SKIP_ROWS),gn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ge.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,jt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ae),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ue),I.isDataTexture||I.isData3DTexture?E.texSubImage3D(oe,Y,re,Te,Ce,Mt,Vt,Kt,$n,De,Ge.data):V.isCompressedArrayTexture?E.compressedTexSubImage3D(oe,Y,re,Te,Ce,Mt,Vt,Kt,$n,Ge.data):E.texSubImage3D(oe,Y,re,Te,Ce,Mt,Vt,Kt,$n,De,Ge),E.pixelStorei(E.UNPACK_ROW_LENGTH,hn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,vn),E.pixelStorei(E.UNPACK_SKIP_ROWS,fi),E.pixelStorei(E.UNPACK_SKIP_IMAGES,gn),Y===0&&V.generateMipmaps&&E.generateMipmap(oe),ct.unbindTexture()},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&U.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?U.setTextureCube(I,0):I.isData3DTexture?U.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?U.setTexture2DArray(I,0):U.setTexture2D(I,0),ct.unbindTexture()},this.resetState=function(){D=0,A=0,C=null,ct.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ch?"display-p3":"srgb",e.unpackColorSpace=$e.workingColorSpace===Dl?"display-p3":"srgb"}}class ui{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new ui(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ci extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class CM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _i=new W;class bl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ls(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ls(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ls(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ls(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),o=Je(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new zi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dh extends sa{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Dr;const Na=new W,Ur=new W,Nr=new W,Fr=new Ot,Fa=new Ot,v2=new Fe,Xc=new W,Oa=new W,qc=new W,t1=new Ot,c0=new Ot,e1=new Ot;class n1 extends Ln{constructor(t=new dh){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Fn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new CM(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new bl(n,3,0,!1)),Dr.setAttribute("uv",new bl(n,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),v2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Nr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Yc(Xc.set(-.5,-.5,0),Nr,r,Ur,s,o),Yc(Oa.set(.5,-.5,0),Nr,r,Ur,s,o),Yc(qc.set(.5,.5,0),Nr,r,Ur,s,o),t1.set(0,0),c0.set(1,0),e1.set(1,1);let a=t.ray.intersectTriangle(Xc,Oa,qc,!1,Na);if(a===null&&(Yc(Oa.set(-.5,.5,0),Nr,r,Ur,s,o),c0.set(0,1),a=t.ray.intersectTriangle(Xc,qc,Oa,!1,Na),a===null))return;const c=t.ray.origin.distanceTo(Na);c<t.near||c>t.far||e.push({distance:c,point:Na.clone(),uv:Ki.getInterpolation(Na,Xc,Oa,qc,t1,c0,e1,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yc(i,t,e,n,s,o){Fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fa.x=o*Fr.x-s*Fr.y,Fa.y=s*Fr.x+o*Fr.y):Fa.copy(Fr),i.copy(t),i.x+=Fa.x,i.y+=Fa.y,i.applyMatrix4(v2)}class PM extends Qn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Ri,d=Ri,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class i1 extends zi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Or=new Fe,s1=new Fe,$c=[],o1=new ar,IM=new Fe,Ba=new g,za=new dc;class l0 extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new i1(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,IM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),o1.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(o1)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dc),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),za.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),t.ray.intersectsSphere(za)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Or),s1.multiplyMatrices(n,Or),Ba.matrixWorld=s1,Ba.raycast(t,$c);for(let r=0,a=$c.length;r<a;r++){const c=$c[r];c.instanceId=o,c.object=this,e.push(c)}$c.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new i1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new PM(new Float32Array(s*this.count),s,this.count,bh,Ts));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class nn extends Qn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ot:new W);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,s=[],o=[],r=[],a=new W,c=new Fe;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new W)}o[0]=new W,r[0]=new W;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Xn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Xn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dh extends Cs{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class LM extends Dh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Uh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Zc=new W,d0=new Uh,h0=new Uh,u0=new Uh;class y2 extends Cs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Zc.subVectors(s[0],s[1]).add(s[0]),l=Zc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Zc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),d0.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,y,p),h0.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,y,p),u0.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,y,p)}else this.curveType==="catmullrom"&&(d0.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),h0.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),u0.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(d0.calc(c),h0.calc(c),u0.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function r1(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function DM(i,t){const e=1-i;return e*e*t}function UM(i,t){return 2*(1-i)*i*t}function NM(i,t){return i*i*t}function $a(i,t,e,n){return DM(i,t)+UM(i,e)+NM(i,n)}function FM(i,t){const e=1-i;return e*e*e*t}function OM(i,t){const e=1-i;return 3*e*e*i*t}function BM(i,t){return 3*(1-i)*i*i*t}function zM(i,t){return i*i*i*t}function Za(i,t,e,n,s){return FM(i,t)+OM(i,e)+BM(i,n)+zM(i,s)}class M2 extends Cs{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Za(t,s.x,o.x,r.x,a.x),Za(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kM extends Cs{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Za(t,s.x,o.x,r.x,a.x),Za(t,s.y,o.y,r.y,a.y),Za(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S2 extends Cs{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class HM extends Cs{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b2 extends Cs{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set($a(t,s.x,o.x,r.x),$a(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class VM extends Cs{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set($a(t,s.x,o.x,r.x),$a(t,s.y,o.y,r.y),$a(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E2 extends Cs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(r1(a,c.x,l.x,d.x,h.x),r1(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}}var hh=Object.freeze({__proto__:null,ArcCurve:LM,CatmullRomCurve3:y2,CubicBezierCurve:M2,CubicBezierCurve3:kM,EllipseCurve:Dh,LineCurve:S2,LineCurve3:HM,QuadraticBezierCurve:b2,QuadraticBezierCurve3:VM,SplineCurve:E2});class GM extends Cs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new hh[s.type]().fromJSON(s))}return this}}class uh extends GM{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new S2(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new b2(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new M2(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new E2(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Dh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nh extends Fn{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new W,u=new Ot,f=new W,x=new W,y=new W;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let M=0;M<=e;M++){const w=n+M*d*s,S=Math.sin(w),D=Math.cos(w);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*S,h.y=t[A].y,h.z=t[A].x*D,r.push(h.x,h.y,h.z),u.x=M/e,u.y=A/(t.length-1),a.push(u.x,u.y);const C=c[3*A+0]*S,O=c[3*A+1],P=c[3*A+0]*D;l.push(C,O,P)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){const S=w+M*t.length,D=S,A=S+t.length,C=S+t.length+1,O=S+1;o.push(D,A,O),o.push(C,O,A)}this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nh(t.points,t.segments,t.phiStart,t.phiLength)}}class Bi extends Nh{constructor(t=1,e=1,n=4,s=8){const o=new uh;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Bi(t.radius,t.length,t.capSegments,t.radialSegments)}}class qn extends Fn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new W,d=new Ot;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class et extends Fn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const y=[],p=n/2;let m=0;M(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function M(){const S=new W,D=new W;let A=0;const C=(e-t)/n;for(let O=0;O<=o;O++){const P=[],_=O/o,v=_*(e-t)+t;for(let F=0;F<=s;F++){const L=F/s,B=L*c+a,H=Math.sin(B),k=Math.cos(B);D.x=v*H,D.y=-_*n+p,D.z=v*k,h.push(D.x,D.y,D.z),S.set(H,C,k).normalize(),u.push(S.x,S.y,S.z),f.push(L,1-_),P.push(x++)}y.push(P)}for(let O=0;O<s;O++)for(let P=0;P<o;P++){const _=y[P][O],v=y[P+1][O],F=y[P+1][O+1],L=y[P][O+1];t>0&&(d.push(_,v,L),A+=3),e>0&&(d.push(v,F,L),A+=3)}l.addGroup(m,A,0),m+=A}function w(S){const D=x,A=new Ot,C=new W;let O=0;const P=S===!0?t:e,_=S===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),x++;const v=x;for(let F=0;F<=s;F++){const B=F/s*c+a,H=Math.cos(B),k=Math.sin(B);C.x=P*k,C.y=p*_,C.z=P*H,h.push(C.x,C.y,C.z),u.push(0,_,0),A.x=H*.5+.5,A.y=k*.5*_+.5,f.push(A.x,A.y),x++}for(let F=0;F<s;F++){const L=D+F,B=v+F;S===!0?d.push(B,B+1,L):d.push(B+1,B,L),O+=3}l.addGroup(m,O,S===!0?1:2),m+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn extends et{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fh extends Fn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(o.slice(),3)),this.setAttribute("uv",new Xe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const w=new W,S=new W,D=new W;for(let A=0;A<e.length;A+=3)f(e[A+0],w),f(e[A+1],S),f(e[A+2],D),c(w,S,D,M)}function c(M,w,S,D){const A=D+1,C=[];for(let O=0;O<=A;O++){C[O]=[];const P=M.clone().lerp(S,O/A),_=w.clone().lerp(S,O/A),v=A-O;for(let F=0;F<=v;F++)F===0&&O===A?C[O][F]=P:C[O][F]=P.clone().lerp(_,F/v)}for(let O=0;O<A;O++)for(let P=0;P<2*(A-O)-1;P++){const _=Math.floor(P/2);P%2===0?(u(C[O][_+1]),u(C[O+1][_]),u(C[O][_])):(u(C[O][_+1]),u(C[O+1][_+1]),u(C[O+1][_]))}}function l(M){const w=new W;for(let S=0;S<o.length;S+=3)w.x=o[S+0],w.y=o[S+1],w.z=o[S+2],w.normalize().multiplyScalar(M),o[S+0]=w.x,o[S+1]=w.y,o[S+2]=w.z}function d(){const M=new W;for(let w=0;w<o.length;w+=3){M.x=o[w+0],M.y=o[w+1],M.z=o[w+2];const S=p(M)/2/Math.PI+.5,D=m(M)/Math.PI+.5;r.push(S,1-D)}x(),h()}function h(){for(let M=0;M<r.length;M+=6){const w=r[M+0],S=r[M+2],D=r[M+4],A=Math.max(w,S,D),C=Math.min(w,S,D);A>.9&&C<.1&&(w<.2&&(r[M+0]+=1),S<.2&&(r[M+2]+=1),D<.2&&(r[M+4]+=1))}}function u(M){o.push(M.x,M.y,M.z)}function f(M,w){const S=M*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function x(){const M=new W,w=new W,S=new W,D=new W,A=new Ot,C=new Ot,O=new Ot;for(let P=0,_=0;P<o.length;P+=9,_+=6){M.set(o[P+0],o[P+1],o[P+2]),w.set(o[P+3],o[P+4],o[P+5]),S.set(o[P+6],o[P+7],o[P+8]),A.set(r[_+0],r[_+1]),C.set(r[_+2],r[_+3]),O.set(r[_+4],r[_+5]),D.copy(M).add(w).add(S).divideScalar(3);const v=p(D);y(A,_+0,M,v),y(C,_+2,w,v),y(O,_+4,S,v)}}function y(M,w,S,D){D<0&&M.x===1&&(r[w]=M.x-1),S.x===0&&S.z===0&&(r[w]=D/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.vertices,t.indices,t.radius,t.details)}}class fh extends uh{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new uh().fromJSON(s))}return this}}const WM={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=T2(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,h,u,f;if(n&&(o=ZM(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let x=e;x<s;x+=e)h=i[x],u=i[x+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>d&&(d=u);f=Math.max(l-a,d-c),f=f!==0?32767/f:0}return nc(o,r,e,a,c,f,0),r}};function T2(i,t,e,n,s){let o,r;if(s===rS(i,t,e,n)>0)for(o=t;o<e;o+=n)r=a1(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=a1(o,i[o],i[o+1],r);return r&&Nl(r,r.next)&&(sc(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Nl(e,e.next)||mn(e.prev,e,e.next)===0)){if(sc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nc(i,t,e,n,s,o,r){if(!i)return;!r&&o&&tS(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?qM(i,n,s,o):XM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),sc(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=YM(sr(i),t,e),nc(i,t,e,n,s,o,2)):r===2&&$M(i,t,e,n,s,o):nc(sr(i),t,e,n,s,o,1);break}}}function XM(i){const t=i.prev,e=i,n=i.next;if(mn(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=h&&x.y<=f&&Vr(s,a,o,c,r,l,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function qM(i,t,e,n){const s=i.prev,o=i,r=i.next;if(mn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,h=o.y,u=r.y,f=a<c?a<l?a:l:c<l?c:l,x=d<h?d<u?d:u:h<u?h:u,y=a>c?a>l?a:l:c>l?c:l,p=d>h?d>u?d:u:h>u?h:u,m=ph(f,x,t,e,n),M=ph(y,p,t,e,n);let w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=M;){if(w.x>=f&&w.x<=y&&w.y>=x&&w.y<=p&&w!==s&&w!==r&&Vr(a,d,c,h,l,u,w.x,w.y)&&mn(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==r&&Vr(a,d,c,h,l,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=y&&w.y>=x&&w.y<=p&&w!==s&&w!==r&&Vr(a,d,c,h,l,u,w.x,w.y)&&mn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==r&&Vr(a,d,c,h,l,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function YM(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Nl(s,o)&&A2(s,n,n.next,o)&&ic(s,o)&&ic(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),sc(n),sc(n.next),n=i=o),n=n.next}while(n!==i);return sr(n)}function $M(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&iS(r,a)){let c=R2(r,a);r=sr(r,r.next),c=sr(c,c.next),nc(r,t,e,n,s,o,0),nc(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function ZM(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=T2(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(nS(l));for(s.sort(KM),o=0;o<s.length;o++)e=JM(s[o],e);return e}function KM(i,t){return i.x-t.x}function JM(i,t){const e=jM(i,t);if(!e)return t;const n=R2(e,i);return sr(n,n.next),sr(e,e.next)}function jM(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Vr(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),ic(e,i)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&QM(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function QM(i,t){return mn(i.prev,i,t.prev)<0&&mn(t.next,i,i.next)<0}function tS(i,t,e,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eS(s)}function eS(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vr(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function iS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sS(i,t)&&(ic(i,t)&&ic(t,i)&&oS(i,t)&&(mn(i.prev,i,t.prev)||mn(i,t.prev,t))||Nl(i,t)&&mn(i.prev,i,i.next)>0&&mn(t.prev,t,t.next)>0)}function mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Nl(i,t){return i.x===t.x&&i.y===t.y}function A2(i,t,e,n){const s=Jc(mn(i,t,e)),o=Jc(mn(i,t,n)),r=Jc(mn(e,n,i)),a=Jc(mn(e,n,t));return!!(s!==o&&r!==a||s===0&&Kc(i,e,t)||o===0&&Kc(i,n,t)||r===0&&Kc(e,i,n)||a===0&&Kc(e,t,n))}function Kc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jc(i){return i>0?1:i<0?-1:0}function sS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&A2(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ic(i,t){return mn(i.prev,i,i.next)<0?mn(i,t,i.next)>=0&&mn(i,i.prev,t)>=0:mn(i,t,i.prev)<0||mn(i,i.next,t)<0}function oS(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function R2(i,t){const e=new mh(i.i,i.x,i.y),n=new mh(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function a1(i,t,e,n){const s=new mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rS(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ka{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ka.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];c1(t),l1(n,t);let r=t.length;e.forEach(c1);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,l1(n,e[c]);const a=WM.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function c1(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function l1(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class El extends Fn{constructor(t=new fh([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:aS;let w,S=!1,D,A,C,O;m&&(w=m.getSpacedPoints(d),S=!0,u=!1,D=m.computeFrenetFrames(d,!1),A=new W,C=new W,O=new W),u||(p=0,f=0,x=0,y=0);const P=a.extractPoints(l);let _=P.shape;const v=P.holes;if(!Ka.isClockWise(_)){_=_.reverse();for(let dt=0,E=v.length;dt<E;dt++){const tt=v[dt];Ka.isClockWise(tt)&&(v[dt]=tt.reverse())}}const L=Ka.triangulateShape(_,v),B=_;for(let dt=0,E=v.length;dt<E;dt++){const tt=v[dt];_=_.concat(tt)}function H(dt,E,tt){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(E,tt)}const k=_.length,J=L.length;function X(dt,E,tt){let j,Z,ct;const gt=dt.x-E.x,bt=dt.y-E.y,U=tt.x-dt.x,T=tt.y-dt.y,G=gt*gt+bt*bt,ut=gt*T-bt*U;if(Math.abs(ut)>Number.EPSILON){const yt=Math.sqrt(G),_t=Math.sqrt(U*U+T*T),Ht=E.x-bt/yt,Bt=E.y+gt/yt,mt=tt.x-T/_t,fe=tt.y+U/_t,It=((mt-Ht)*T-(fe-Bt)*U)/(gt*T-bt*U);j=Ht+gt*It-dt.x,Z=Bt+bt*It-dt.y;const wt=j*j+Z*Z;if(wt<=2)return new Ot(j,Z);ct=Math.sqrt(wt/2)}else{let yt=!1;gt>Number.EPSILON?U>Number.EPSILON&&(yt=!0):gt<-Number.EPSILON?U<-Number.EPSILON&&(yt=!0):Math.sign(bt)===Math.sign(T)&&(yt=!0),yt?(j=-bt,Z=gt,ct=Math.sqrt(G)):(j=gt,Z=bt,ct=Math.sqrt(G/2))}return new Ot(j/ct,Z/ct)}const at=[];for(let dt=0,E=B.length,tt=E-1,j=dt+1;dt<E;dt++,tt++,j++)tt===E&&(tt=0),j===E&&(j=0),at[dt]=X(B[dt],B[tt],B[j]);const pt=[];let rt,St=at.concat();for(let dt=0,E=v.length;dt<E;dt++){const tt=v[dt];rt=[];for(let j=0,Z=tt.length,ct=Z-1,gt=j+1;j<Z;j++,ct++,gt++)ct===Z&&(ct=0),gt===Z&&(gt=0),rt[j]=X(tt[j],tt[ct],tt[gt]);pt.push(rt),St=St.concat(rt)}for(let dt=0;dt<p;dt++){const E=dt/p,tt=f*Math.cos(E*Math.PI/2),j=x*Math.sin(E*Math.PI/2)+y;for(let Z=0,ct=B.length;Z<ct;Z++){const gt=H(B[Z],at[Z],j);Ft(gt.x,gt.y,-tt)}for(let Z=0,ct=v.length;Z<ct;Z++){const gt=v[Z];rt=pt[Z];for(let bt=0,U=gt.length;bt<U;bt++){const T=H(gt[bt],rt[bt],j);Ft(T.x,T.y,-tt)}}}const zt=x+y;for(let dt=0;dt<k;dt++){const E=u?H(_[dt],St[dt],zt):_[dt];S?(C.copy(D.normals[0]).multiplyScalar(E.x),A.copy(D.binormals[0]).multiplyScalar(E.y),O.copy(w[0]).add(C).add(A),Ft(O.x,O.y,O.z)):Ft(E.x,E.y,0)}for(let dt=1;dt<=d;dt++)for(let E=0;E<k;E++){const tt=u?H(_[E],St[E],zt):_[E];S?(C.copy(D.normals[dt]).multiplyScalar(tt.x),A.copy(D.binormals[dt]).multiplyScalar(tt.y),O.copy(w[dt]).add(C).add(A),Ft(O.x,O.y,O.z)):Ft(tt.x,tt.y,h/d*dt)}for(let dt=p-1;dt>=0;dt--){const E=dt/p,tt=f*Math.cos(E*Math.PI/2),j=x*Math.sin(E*Math.PI/2)+y;for(let Z=0,ct=B.length;Z<ct;Z++){const gt=H(B[Z],at[Z],j);Ft(gt.x,gt.y,h+tt)}for(let Z=0,ct=v.length;Z<ct;Z++){const gt=v[Z];rt=pt[Z];for(let bt=0,U=gt.length;bt<U;bt++){const T=H(gt[bt],rt[bt],j);S?Ft(T.x,T.y+w[d-1].y,w[d-1].x+tt):Ft(T.x,T.y,h+tt)}}}lt(),xt();function lt(){const dt=s.length/3;if(u){let E=0,tt=k*E;for(let j=0;j<J;j++){const Z=L[j];te(Z[2]+tt,Z[1]+tt,Z[0]+tt)}E=d+p*2,tt=k*E;for(let j=0;j<J;j++){const Z=L[j];te(Z[0]+tt,Z[1]+tt,Z[2]+tt)}}else{for(let E=0;E<J;E++){const tt=L[E];te(tt[2],tt[1],tt[0])}for(let E=0;E<J;E++){const tt=L[E];te(tt[0]+k*d,tt[1]+k*d,tt[2]+k*d)}}n.addGroup(dt,s.length/3-dt,0)}function xt(){const dt=s.length/3;let E=0;Dt(B,E),E+=B.length;for(let tt=0,j=v.length;tt<j;tt++){const Z=v[tt];Dt(Z,E),E+=Z.length}n.addGroup(dt,s.length/3-dt,1)}function Dt(dt,E){let tt=dt.length;for(;--tt>=0;){const j=tt;let Z=tt-1;Z<0&&(Z=dt.length-1);for(let ct=0,gt=d+p*2;ct<gt;ct++){const bt=k*ct,U=k*(ct+1),T=E+j+bt,G=E+Z+bt,ut=E+Z+U,yt=E+j+U;Qt(T,G,ut,yt)}}}function Ft(dt,E,tt){c.push(dt),c.push(E),c.push(tt)}function te(dt,E,tt){Ct(dt),Ct(E),Ct(tt);const j=s.length/3,Z=M.generateTopUV(n,s,j-3,j-2,j-1);Ut(Z[0]),Ut(Z[1]),Ut(Z[2])}function Qt(dt,E,tt,j){Ct(dt),Ct(E),Ct(j),Ct(E),Ct(tt),Ct(j);const Z=s.length/3,ct=M.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);Ut(ct[0]),Ut(ct[1]),Ut(ct[3]),Ut(ct[1]),Ut(ct[2]),Ut(ct[3])}function Ct(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function Ut(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cS(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hh[s.type]().fromJSON(s)),new El(n,t.options)}}const aS={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new Ot(o,r),new Ot(a,c),new Ot(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new Ot(r,1-c),new Ot(l,1-h),new Ot(u,1-x),new Ot(y,1-m)]:[new Ot(a,1-c),new Ot(d,1-h),new Ot(f,1-x),new Ot(p,1-m)]}};function cS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fl extends Fh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fl(t.radius,t.detail)}}class Hi extends Fn{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new W,x=new Ot;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let y=0;y<s;y++){const p=y*(n+1);for(let m=0;m<n;m++){const M=m+p,w=M,S=M+n+1,D=M+n+2,A=M+1;a.push(w,S,A),a.push(S,D,A)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yt extends Fn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new W,u=new W,f=[],x=[],y=[],p=[];for(let m=0;m<=n;m++){const M=[],w=m/n;let S=0;m===0&&r===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let D=0;D<=e;D++){const A=D/e;h.x=-t*Math.cos(s+A*o)*Math.sin(r+w*a),h.y=t*Math.cos(r+w*a),h.z=t*Math.sin(s+A*o)*Math.sin(r+w*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),p.push(A+S,1-w),M.push(l++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const w=d[m][M+1],S=d[m][M],D=d[m+1][M],A=d[m+1][M+1];(m!==0||r>0)&&f.push(w,S,A),(m!==n-1||c<Math.PI)&&f.push(S,D,A)}this.setIndex(f),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Fn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new W,h=new W,u=new W;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const y=x/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(y),h.y=(t+e*Math.cos(p))*Math.sin(y),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const y=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,M=(s+1)*f+x;r.push(y,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $t extends sa{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=t2,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function jc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dS(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function d1(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function C2(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Ol{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class hS extends Ol{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zr,endingEnd:zr}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case kr:o=t,a=2*e-n;break;case wl:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kr:r=t,c=2*n-e;break;case wl:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,m=-u*p+2*u*y-u*x,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*x+1,w=(-1-f)*p+(1.5+f)*y+.5*x,S=f*p-f*y;for(let D=0;D!==a;++D)o[D]=m*r[d+D]+M*r[l+D]+w*r[c+D]+S*r[h+D];return o}}class P2 extends Ol{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class uS extends Ol{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ps{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jc(e,this.TimeBufferType),this.values=jc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jc(t.times,Array),values:jc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new P2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hS(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xl:e=this.InterpolantFactoryMethodDiscrete;break;case ah:e=this.InterpolantFactoryMethodLinear;break;case Dd:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return ah;case this.InterpolantFactoryMethodSmooth:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&lS(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dd,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const y=e[h+x];if(y!==e[u+x]||y!==e[f+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ps.prototype.TimeBufferType=Float32Array;Ps.prototype.ValueBufferType=Float32Array;Ps.prototype.DefaultInterpolation=ah;class ra extends Ps{constructor(t,e,n){super(t,e,n)}}ra.prototype.ValueTypeName="bool";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=xl;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;class I2 extends Ps{}I2.prototype.ValueTypeName="color";class oc extends Ps{}oc.prototype.ValueTypeName="number";class fS extends Ol{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Zs.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Bl extends Ps{InterpolantFactoryMethodLinear(t){return new fS(this.times,this.values,this.getValueSize(),t)}}Bl.prototype.ValueTypeName="quaternion";Bl.prototype.InterpolantFactoryMethodSmooth=void 0;class aa extends Ps{constructor(t,e,n){super(t,e,n)}}aa.prototype.ValueTypeName="string";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=xl;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;class Tl extends Ps{}Tl.prototype.ValueTypeName="vector";class Ja{constructor(t="",e=-1,n=[],s=Rh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=us(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(mS(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Ps.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=dS(c);c=d1(c,1,d),l=d1(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new oc(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,y){if(f.length!==0){const p=[],m=[];C2(f,p,m,x),p.length!==0&&y.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let y=0;y<u[x].morphTargets.length;y++)f[u[x].morphTargets[y]]=-1;for(const y in f){const p=[],m=[];for(let M=0;M!==u[x].morphTargets.length;++M){const w=u[x];p.push(w.time),m.push(w.morphTarget===y?1:0)}s.push(new oc(".morphTargetInfluence["+y+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(Tl,f+".position",u,"pos",s),n(Bl,f+".quaternion",u,"rot",s),n(Tl,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function pS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oc;case"vector":case"vector2":case"vector3":case"vector4":return Tl;case"color":return I2;case"quaternion":return Bl;case"bool":case"boolean":return ra;case"string":return aa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function mS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=pS(i.type);if(i.times===void 0){const e=[],n=[];C2(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const h1={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class gS{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null}}}const _S=new gS;class Oh{constructor(t){this.manager=t!==void 0?t:_S,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";class xS extends Oh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=h1.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=ec("img");function c(){d(),h1.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class rc extends Oh{constructor(t){super(t)}load(t,e,n,s){const o=new Qn,r=new xS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class hc extends Ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pi extends hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const f0=new Fe,u1=new W,f1=new W;class Bh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ih,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;u1.setFromMatrixPosition(t.matrixWorld),e.position.copy(u1),f1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(f1),e.updateMatrixWorld(),f0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(f0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(f0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wS extends Bh{constructor(){super(new vi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ta*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class gh extends hc{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new wS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const p1=new Fe,ka=new W,p0=new W;class vS extends Bh{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ka.setFromMatrixPosition(t.matrixWorld),n.position.copy(ka),p0.copy(n.position),p0.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(p0),n.updateMatrixWorld(),s.makeTranslation(-ka.x,-ka.y,-ka.z),p1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(p1)}}class we extends hc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class yS extends Bh{constructor(){super(new p2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Is extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new yS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fs extends hc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class MS{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=m1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=m1();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function m1(){return performance.now()}class SS{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Zs.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Zs.multiplyQuaternionsFlat(t,r,t,e,t,n),Zs.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const zh="\\[\\]\\.:\\/",bS=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",ES="[^"+zh.replace("\\.","")+"]",TS=/((?:WC+[\/:])*)/.source.replace("WC",kh),AS=/(WCOD+)?/.source.replace("WCOD",ES),RS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),CS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),PS=new RegExp("^"+TS+AS+RS+CS+"$"),IS=["material","materials","bones","map"];class LS{constructor(t,e,n){const s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class je{constructor(t,e,n){this.path=e,this.parsedPath=n||je.parseTrackName(e),this.node=je.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new je.Composite(t,e,n):new je(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bS,"")}static parseTrackName(t){const e=PS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);IS.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=je.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}je.Composite=LS;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class DS{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:zr,endingEnd:zr};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Vg:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case Rh:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Hg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===zg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=kr,s.endingEnd=kr):(t?s.endingStart=this.zeroSlopeAtStart?kr:zr:s.endingStart=wl,e?s.endingEnd=this.zeroSlopeAtEnd?kr:zr:s.endingEnd=wl)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const US=new Float32Array(1);class NS extends rr{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let x=d[f];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const y=e&&e._propertyBindings[h].binding.parsedPath;x=new SS(je.create(n,f,y),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new P2(new Float32Array(2),new Float32Array(2),1,US),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?Ja.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Rh),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new DS(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?Ja.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);const Ro=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],FS=Ro.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Hh=i=>Ro.find(t=>t.id===i),bs={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Al(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Fn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=g1(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let y=0;y<r[d].length;++y)f.push(r[d][y][u]);const x=g1(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function g1(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new zi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){const y=d.getComponent(u,x);a.setComponent(u+h,x,y)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Yo=14995624,m0=12757118,OS=12428156,BS=2832194,g0=7030054,Qc=3813414,_1=[4156248,3104122,7162671,9062970,4873579];let Ha=null;function zS(){if(Ha)return Ha;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ha=new nn(i),Ha.colorSpace=ve,Ha}function kS(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function HS(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=kS(r),d=new Map,h=(v,F)=>{d.has(F)||d.set(F,[]),d.get(F).push(v)},u=(v,F,L,B,H,k,J)=>{const X=new N(v,F,L);X.translate(H,k,J),h(X,B)},f=_1[Math.floor(l()*_1.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),y=n>=10;u(e+.24,1,s+.24,OS,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,M,m/2+.12,c-.12),u(p*.46,m-.12,.09,g0,M-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,g0,M+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,Yo,M-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,Yo,M+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,Yo,M,m+.3,c-.04),u(p+.9,.16,.55,m0,M,.25,c+.2),u(p+1.3,.15,.95,Yo,M,.13,c+.5);function w(v,F,L,B,H){u(L,B,.14,BS,v,F,c-.11),u(L+.34,.15,.34,Yo,v,F-B/2-.075,c-.02),u(L+.26,.18,.28,Yo,v,F+B/2+.09,c-.02),H&&(u(L*.48,B*.98,.07,f,v-L*.73,F,c+.07),u(L*.48,B*.98,.07,f,v+L*.73,F,c+.07))}const S=Math.max(1,Math.floor((n-3.6)/3)),D=1,A=1.45;for(let v=0;v<S;v++){const F=1.75+v*3;if(F+A/2>n-1)break;const L=e-1.4,B=Math.max(2,Math.round(L/2.9));for(let H=0;H<B;H++){const k=-L/2+L/(B-1||1)*H;v===0&&Math.abs(k-M)<p*.5+D*.9||x&&v===0||w(k,F,D,A,l()>.35)}}if(x){const v=Math.min(e*.72,9);u(v,2,.12,2042419,0,1.35,c-.08),u(v+.4,.24,.34,g0,0,2.5,c+.04);const F=Math.min(e*.84,11);u(F,.12,1.7,10115658,0,2.95,c+.85);for(let L=0;L<5;L++){const B=F/5;u(B*.5,.13,1.72,15260092,-F/2+B*(L+.5),2.95,c+.85)}}if(y){const F=Math.min(e*.52,5.2);u(F,.18,1.25,Yo,0,4.6,c+.62),u(F,.1,.12,Qc,0,4.6+1.02,c+1.2);for(let L=-2;L<=2;L++)u(.07,.9,.07,Qc,L*F/5,4.6+.56,c+1.2);u(.2,.5,1.2,m0,-F/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,m0,F/2-.3,4.6-.3,c+.5)}const C=M+(M>0?-1:1)*(p/2+.95);u(.1,.1,.34,Qc,C,3.02,c+.16),u(.26,.06,.26,Qc,C,3.24,c+.34);const O=new g(new N(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));O.position.set(C,3.08,c+.34),i.add(O);const P=zS(),_=new g(new be(2.9,3.4),new Nt({map:P,color:16758903,transparent:!0,opacity:.55,blending:$r,depthWrite:!1,toneMapped:!1}));_.position.set(C-.35,2.3,c+.05),i.add(_);for(const[v,F]of d){const L=Al(F,!1);if(!L)continue;const B=new g(L,a(v));B.castShadow=!0,B.receiveShadow=!0,i.add(B)}}class zl extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new vi;const n=this,s=e.color!==void 0?new ie(e.color):new ie(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||zl.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new So,h=new W,u=new W,f=new W,x=new Fe,y=new W(0,0,-1),p=new Ke,m=new W,M=new W,w=new Ke,S=new Fe,D=this.camera,A=new Io(o,r,{samples:l,type:ia}),C=new Rs({name:c.name!==void 0?c.name:"unspecified",uniforms:d2.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=A.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=S,this.material=C,this.onBeforeRender=function(O,P,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),x.extractRotation(_.matrixWorld),y.set(0,0,-1),y.applyMatrix4(x),y.add(f),M.subVectors(u,y),M.reflect(h).negate(),M.add(u),D.position.copy(m),D.up.set(0,1,0),D.up.applyMatrix4(x),D.up.reflect(h),D.lookAt(M),D.far=_.far,D.updateMatrixWorld(),D.projectionMatrix.copy(_.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(D.projectionMatrix),S.multiply(D.matrixWorldInverse),S.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(D.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const v=D.projectionMatrix;w.x=(Math.sign(p.x)+v.elements[8])/v.elements[0],w.y=(Math.sign(p.y)+v.elements[9])/v.elements[5],w.z=-1,w.w=(1+v.elements[10])/v.elements[14],p.multiplyScalar(2/p.dot(w)),v.elements[2]=p.x,v.elements[6]=p.y,v.elements[10]=p.z+1-a,v.elements[14]=p.w,n.visible=!1;const F=O.getRenderTarget(),L=O.xr.enabled,B=O.shadowMap.autoUpdate;O.xr.enabled=!1,O.shadowMap.autoUpdate=!1,O.setRenderTarget(A),O.state.buffers.depth.setMask(!0),O.autoClear===!1&&O.clear(),O.render(P,D),O.xr.enabled=L,O.shadowMap.autoUpdate=B,O.setRenderTarget(F);const H=_.viewport;H!==void 0&&O.state.viewport(H),n.visible=!0},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}zl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const _0={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function vt(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}function st(i,t,e,n,s){const o=new g(new N(i,t,e),vt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function x1(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new nn(o);return l.colorSpace=ve,l.wrapS=l.wrapT=Ze,l}let $o=null;function w1(){if($o)return $o;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return $o=new nn(t),$o.colorSpace=ve,$o.wrapS=$o.wrapT=Ze,$o}let ho=null;function VS(){if(ho)return ho;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return ho=new nn(i),ho.colorSpace=ve,ho.wrapS=ho.wrapT=Ze,ho.repeat.set(9,7),ho}let uo=null;function GS(){if(uo)return uo;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return uo=new nn(i),uo.colorSpace=ve,uo.wrapS=uo.wrapT=Ze,uo.repeat.set(16,3),uo}function WS(i=2.5,t=.62){const n=new be(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function v1(i,t,e=6){const n=new qt;n.position.set(i,0,t);const s=new g(new et(.17,.3,e,8),vt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=vt(4156218,{side:Ee}),r=new g(new Yt(.34,8,6),vt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new qt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new g(WS(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let fo=null;function XS(){if(fo)return fo;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return fo=new nn(i),fo.colorSpace=ve,fo.wrapS=fo.wrapT=Ze,fo.repeat.set(2.5,3.5),fo}function qS({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=_0,a=s/2,c=s/1.5,l=_0.plateCropBottom,d=c*(1-l),h=_0.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,y=(h.vTop-l)*c,p=-a+u,m=a+u,M=.6,w=new rc().load("/emy-world-3d/art/villa_front_wide.webp");w.colorSpace=ve,w.wrapS=w.wrapT=li;const S=vt(10980454),D=(R,b,z,q,nt,Tt,se,ne,kt,he)=>{const on=new be(b-R,q-z);let en;if(he)en=new g(on,S),en.rotation.y=Math.PI;else{const yn=w.clone();yn.needsUpdate=!0,yn.wrapS=yn.wrapT=li,yn.repeat.set(Tt-nt,ne-se),yn.offset.set(nt,se),en=new g(on,new Nt({map:yn,toneMapped:!1}))}en.position.set((R+b)/2,(z+q)/2,kt),en.receiveShadow=!he,i.add(en)};D(p,f,0,d,0,h.u0,l,1,o),D(x,m,0,d,h.u1,1,l,1,o),D(f,x,y,d,h.u0,h.u1,h.vTop,1,o),D(p,f,0,d,0,1,0,1,o-M,!0),D(x,m,0,d,0,1,0,1,o-M,!0),D(f,x,y,d,0,1,0,1,o-M,!0);const A=(R,b,z,q,nt)=>{const Tt=new g(new be(R,b),S);Tt.rotation.y=nt,Tt.position.set(z,q,o-M/2),i.add(Tt)};A(M,y,f,y/2,Math.PI/2),A(M,y,x,y/2,-Math.PI/2);const C=new g(new be(x-f,M),S);C.rotation.x=Math.PI/2,C.position.set((f+x)/2,y,o-M/2),i.add(C),[[p,f],[x,m]].forEach(([R,b])=>{const z=e((R+b)/2,o-M/2);t(z.x,z.z,b-R,M+.2)});const O=vt(2369068,{metalness:.5,roughness:.5}),P=y-.1,_=(x-f)/2;[-1,1].forEach(R=>{const b=new qt;b.position.set(R<0?f+.05:x-.05,0,o-.16),b.rotation.y=-R*1.18;for(let z=0;z<7;z++){const q=new g(new N(.05,P,.05),O);q.position.set(-R*(.14+z*(_-.28)/6),P/2+.04,0),q.castShadow=!0,b.add(q)}[.3,P*.55,P-.16].forEach(z=>{const q=new g(new N(_-.14,.06,.05),O);q.position.set(-R*_/2,z,0),b.add(q)}),i.add(b)});const v=o-r,F=new g(new N(s-1.2,.16,v),new $t({map:VS(),roughness:1}));F.position.set(0,.08,(o+r)/2),F.receiveShadow=!0,i.add(F);const L=-4.35,B=vt(14074266,{roughness:.9}),H=vt(5128233,{roughness:.97}),k=o-M,J=new g(new be(1.7,2),H);J.position.set(L,1.05,k+.02),i.add(J),[-1,1].forEach(R=>{const b=st(.22,2.15,.14,12560256);b.position.set(L+R*.96,1.075,k-.05),i.add(b);const z=st(.3,.22,.2,11573874);z.position.set(L+R*.96,.11,k-.08),i.add(z)});const X=new g(new et(1.07,1.07,.14,22,1,!1,0,Math.PI),B);X.rotation.x=Math.PI/2,X.position.set(L,2.15,k-.05),i.add(X);const at=new g(new et(.86,.86,.1,20,1,!1,0,Math.PI),H);at.rotation.x=Math.PI/2,at.position.set(L,2.15,k+.02),i.add(at);const pt=vt(3498031,{roughness:.9}),rt=vt(4485178,{roughness:.9}),St=vt(5340485,{roughness:.9});for(let R=0;R<76;R++){const b=R/75,z=.4+b*2.7,q=1.25*(1-b*.72),nt=Math.sin(R*2.3)*q+Math.sin(R*.7)*.25,Tt=.062+R*7%6*.015,se=new g(new Yt(Tt,6,4),[pt,rt,St][R%3]);se.position.set(-5.9+nt,z,k-.14-R*3%5*.055),se.scale.set(1,.72,.5),se.rotation.set(.3*Math.sin(R),R*.7,.4*Math.cos(R*1.3)),i.add(se)}const zt=st(1.7,.09,.46,13087114);zt.position.set(L,.45,k-.62),i.add(zt),[-.62,.62].forEach(R=>{const b=st(.16,.42,.4,11771256);b.position.set(L+R,.21,k-.62),i.add(b)});const lt=L+1.12,xt=k-.34,Dt=3092276,Ft=st(.05,.44,.3,Dt);Ft.position.set(lt,2.36,k-.14),i.add(Ft);const te=st(.05,.05,.32,Dt);te.position.set(lt,2.6,k-.26),i.add(te);const Qt=new g(new Pn(.2,.14,4),vt(Dt,{metalness:.5,roughness:.6}));Qt.rotation.y=Math.PI/4,Qt.position.set(lt,2.53,xt),i.add(Qt);const Ct=st(.26,.04,.26,Dt);Ct.position.set(lt,2.17,xt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([R,b])=>{const z=st(.024,.34,.024,Dt);z.position.set(lt+R*.1,2.35,xt+b*.1),i.add(z)});const Ut=new g(new N(.16,.3,.16),new $t({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Ut.position.set(lt,2.35,xt),i.add(Ut);const dt=new g(new Yt(.028,8,6),vt(Dt));dt.position.set(lt,2.62,xt),i.add(dt);const E=new we(16761478,2.6,6,2);E.position.set(lt,2.3,xt-.18),i.add(E);const tt=w1();tt.repeat.set(1.35,.62);const j=new $t({map:tt,roughness:.95}),Z={"-1":3.5,1:1.45};[-1,1].forEach(R=>{const b=Z[String(R)],z=new g(new N(.5,b,v),j);z.position.set(R*(a-.9),b/2,(o+r)/2),z.castShadow=!0,z.receiveShadow=!0,i.add(z);const q=st(.6,.26,v,10125401);q.position.set(R*(a-.9),.13,(o+r)/2),i.add(q);const nt=st(.66,.12,v,12757892);nt.position.set(R*(a-.9),b+.06,(o+r)/2),i.add(nt);const Tt=e(R*(a-.9),(o+r)/2);t(Tt.x,Tt.z,.6,v)});const ct=new qt;ct.position.set(0,0,14.4);const gt=3.6,bt=5,U=.45,T=new zl(new be(gt,bt),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});T.rotation.x=-Math.PI/2,T.position.y=.26,ct.add(T);const G=new g(new be(gt,bt),new Nt({map:XS(),transparent:!0,opacity:.34,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=.272,ct.add(G);const ut=G.material.map,yt=()=>{const R=performance.now();ut.offset.x=R*45e-6%1,ut.offset.y=R*28e-6%1,G.material.opacity=.3+Math.sin(R*7e-4)*.08,requestAnimationFrame(yt)};requestAnimationFrame(yt);const _t=new $t({map:GS(),roughness:.85}),Ht=.34;[[U,Ht,bt+U*2,-2.025,0],[U,Ht,bt+U*2,gt/2+U/2,0],[gt,Ht,U,0,bt/2+U/2],[gt,Ht,U,0,-2.725]].forEach(([R,b,z,q,nt])=>{const Tt=new g(new N(R,b,z),_t);Tt.position.set(q,b/2,nt),Tt.castShadow=!0,Tt.receiveShadow=!0,ct.add(Tt)});const mt=new Nt({color:3099216});[[gt+.1,.06,0,-2.53],[gt+.1,.06,0,bt/2+.03],[.06,bt,-1.83,0],[.06,bt,gt/2+.03,0]].forEach(([R,b,z,q])=>{const nt=new g(new N(R,.04,b),mt);nt.position.set(z,Ht-.01,q),ct.add(nt)}),i.add(ct);const fe=e(0,14.4);t(fe.x,fe.z,gt+U*2,bt+U*2),[-1,1].forEach(R=>{const b=st(1.9,.06,v-.6,13218959);b.position.set(R*3.35,.19,(o+r)/2),i.add(b)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([R,b])=>{const z=v1(R,b,6.5);i.add(z);const q=e(R,b);t(q.x,q.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([R,b])=>{const z=new g(new et(.5,.36,.8,10),vt(11036490));z.position.set(R,.4,b),z.castShadow=!0,i.add(z);const q=[4156216,4880962,3498031,5340485];for(let nt=0;nt<9;nt++){const Tt=nt/9*Math.PI*2+nt%3*.3,se=.28+nt*5%4*.045,ne=new g(new Yt(se,8,6),vt(q[nt%4]));ne.position.set(R+Math.cos(Tt)*.22,1.05+nt*3%5*.055,b+Math.sin(Tt)*.22),ne.scale.set(1,.72,1),ne.rotation.set(.4*Math.sin(Tt),Tt,.3*Math.cos(Tt)),ne.castShadow=!0,i.add(ne)}});const It=vt(11036490),wt=vt(5208644);vt(11023710);const ft=(R,b,z=1)=>{const q=new qt;q.position.set(R,0,b);const nt=new g(new et(.42*z,.3*z,.72*z,12),It);nt.position.y=.36*z,nt.castShadow=!0,q.add(nt);const Tt=[4156216,4880962,3498031];for(let ne=0;ne<11;ne++){const kt=new g(new Yt(.22*z,8,6),vt(Tt[ne%3])),he=ne/11*Math.PI*2+ne%4*.2,on=(.78+ne*7%6/10*.5)*z;kt.position.set(Math.cos(he)*(.16+ne*3%5/40)*z,on,Math.sin(he)*(.16+ne*5%5/40)*z),kt.scale.set(1,.55,.8),kt.rotation.set(.5*Math.sin(he),-he,.4*Math.cos(he)),kt.castShadow=!0,q.add(kt)}for(let ne=0;ne<3;ne++){const kt=new g(new Yt(.2*z,8,6),wt),he=ne/3*Math.PI*2+.6;kt.position.set(Math.cos(he)*.13*z,(1.05+ne%2*.14)*z,Math.sin(he)*.13*z),kt.scale.set(1,.75,1),q.add(kt)}i.add(q);const se=e(R,b);t(se.x,se.z,.9*z,.9*z)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([R,b,z])=>ft(R,b,z));const Pt=13877408,At=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([R,b])=>{const z=new qt;z.position.set(R,0,b),z.rotation.y=-.06;const q=st(.76,.09,2,At);q.position.y=.34,z.add(q);const nt=st(.66,.1,1.3,Pt,{roughness:.95});nt.position.set(0,.44,.32),z.add(nt);const Tt=st(.66,.1,.82,Pt,{roughness:.95});Tt.position.set(0,.66,-.66),Tt.rotation.x=.62,z.add(Tt),[-1,1].forEach(se=>{const ne=st(.06,.06,2,At);ne.position.set(se*.36,.44,0),z.add(ne)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([se,ne])=>{const kt=st(.07,.34,.07,At);kt.position.set(se,.17,ne),z.add(kt)}),i.add(z)});const Jt=8,pe=r-15,$={uA:.4362,uB:1,vA:.5166,vB:1},ht=Jt*2*($.vB-$.vA)*1024/(($.uB-$.uA)*1536),Et={x0:-5.23,x1:-3.47,top:2.9},ot=new rc().load("/emy-world-3d/art/villa_courtyard.webp");ot.colorSpace=ve,ot.wrapS=ot.wrapT=li,((R,b,z,q,nt,Tt,se,ne,kt,he,on,en,yn)=>{const Ji=ei=>se+(ei-b)/(z-b)*(ne-se),Pd=ei=>kt+ei/q*(he-kt),Aa=(ei,ji,ko,Mc,Sc,Ra,om,ag,cg,lg)=>{const rm=new be(ji-ei,Mc-ko);let Ca;if(lg)Ca=new g(rm,S),Ca.rotation.y=Math.PI;else{const xr=R.clone();xr.needsUpdate=!0,xr.wrapS=xr.wrapT=li,xr.repeat.set(Ra-Sc,ag-om),xr.offset.set(Sc,om),Ca=new g(rm,new Nt({map:xr,toneMapped:!1}))}Ca.position.set((ei+ji)/2,(ko+Mc)/2,cg),i.add(Ca)};[!1,!0].forEach(ei=>{const ji=ei?nt-Tt:nt;Aa(b,on,0,q,se,Ji(on),kt,he,ji,ei),Aa(en,z,0,q,Ji(en),ne,kt,he,ji,ei),Aa(on,en,yn,q,Ji(on),Ji(en),Pd(yn),he,ji,ei)});const sm=(ei,ji,ko,Mc,Sc)=>{const Ra=new g(new be(ei,ji),S);Ra.rotation.y=Sc,Ra.position.set(ko,Mc,nt-Tt/2),i.add(Ra)};sm(Tt,yn,on,yn/2,Math.PI/2),sm(Tt,yn,en,yn/2,-Math.PI/2);const Id=new g(new be(en-on,Tt),S);Id.rotation.x=Math.PI/2,Id.position.set((on+en)/2,yn,nt-Tt/2),i.add(Id),[[b,on],[en,z]].forEach(([ei,ji])=>{const ko=e((ei+ji)/2,nt-Tt/2);t(ko.x,ko.z,ji-ei,Tt+.2)})})(ot,-Jt,Jt,ht,r,.4,$.uA,$.uB,$.vA,$.vB,Et.x0,Et.x1,Et.top);const Zt=-Jt,le=.6,ee=-14,de=-7,cn=(R,b,z,q)=>{const nt=st(Jt*2+z,b,r+.35-de+z/2,q);nt.position.set(0,R,(r+.35+de)/2+z/4),i.add(nt);const Tt=st(Jt-le+z/2,b,de-ee+.35+z/2,q);Tt.position.set((le+Jt)/2+z/4,R,(de+ee-.35)/2),i.add(Tt)};cn(ht+.15,.35,0,10125148),cn(ht-.25,.4,.1,15259828);const tn=st(Jt*2-.4,.2,1.8,14205856);tn.position.set(0,.1,r+.9),tn.receiveShadow=!0,i.add(tn),[-1,1].forEach(R=>{const b=st(.14,Et.top,.56,12559484);b.position.set(R<0?Et.x0+.07:Et.x1-.07,Et.top/2,r-.2),i.add(b)});const Yn=st(Et.x1-Et.x0,.16,.56,12559484);Yn.position.set((Et.x0+Et.x1)/2,Et.top-.08,r-.2),i.add(Yn);const qe=Et.x1-Et.x0-.14,ln=Et.top-.26,zn=.07,Gi=6965803,Ve=9069112,Dn={roughness:.32,metalness:.72},Oe=new qt;Oe.position.set(Et.x0+.07,.02,r-.12),Oe.rotation.y=-1.02;const ti=st(qe,ln,zn,Gi,{roughness:.74});ti.position.set(-qe/2,ln/2,0),Oe.add(ti),[[qe*.6,ln*.3,-qe/2,ln*.3],[qe*.6,ln*.4,-qe/2,ln*.72]].forEach(([R,b,z,q])=>{[-1,1].forEach(nt=>{const Tt=st(R,b,.022,Ve,{roughness:.8});Tt.position.set(z,q,nt*(zn/2+.004)),Oe.add(Tt)})}),[-1,1].forEach(R=>{const b=R*(zn/2+.008),z=10516549;[-1,1].forEach(q=>{const nt=st(.075,ln,.016,z);nt.position.set(q<0?-.037:-1.5830000000000002,ln/2,b),Oe.add(nt)}),[.06,ln*.52,ln-.05].forEach(q=>{const nt=st(qe,.07,.016,z);nt.position.set(-qe/2,q,b),Oe.add(nt)})});const Pe=st(.014,ln-.06,zn+.02,11569746);Pe.position.set(-qe,ln/2,0),Oe.add(Pe),[-1,1].forEach(R=>{const b=st(.1,.24,.014,11569982,Dn);b.position.set(-1.4700000000000002,1.04,R*(zn/2+.018)),Oe.add(b);const z=st(.13,.032,.032,11569982,Dn);z.position.set(-1.4100000000000001,1.04,R*(zn/2+.048)),Oe.add(z)}),i.add(Oe);const Ie=(Et.x0+Et.x1)/2,Be=new we(16770236,42,24,2);Be.position.set(Ie,4.2,r+6),i.add(Be);const Le=new we(16767398,12,18,2);Le.position.set(Ie,1.9,r+3.2),i.add(Le);const I=new we(16765602,3,9,2);I.position.set(Ie,2.6,r-2.2),i.add(I);const V=Jt,K=pe,it=r,Y=3.9,Mt=.35;if(n){const R=e(-V,K),b=e(V,it);n(Math.min(R.x,b.x),Math.max(R.x,b.x),Math.min(R.z,b.z),Math.max(R.z,b.z),3.9)}const Vt=(()=>{const R=document.createElement("canvas");R.width=R.height=512;const b=R.getContext("2d"),z=7,q=512/z;for(let Tt=0;Tt<z;Tt++){const se=.88+Math.random()*.24;b.fillStyle=`rgb(${Math.round(150*se)},${Math.round(104*se)},${Math.round(66*se)})`,b.fillRect(0,Tt*q,512,q);for(let ne=0;ne<26;ne++){b.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,b.lineWidth=1;const kt=Tt*q+Math.random()*q;b.beginPath(),b.moveTo(0,kt);for(let he=0;he<=512;he+=32)b.lineTo(he,kt+Math.sin(he*.014+Tt*2)*1.6);b.stroke()}b.fillStyle="rgba(58,36,20,0.5)",b.fillRect(Tt*.29%1*512,Tt*q,2,q),b.fillStyle="rgba(52,32,18,0.45)",b.fillRect(0,Tt*q,512,2)}const nt=new nn(R);return nt.colorSpace=ve,nt.wrapS=nt.wrapT=Ze,nt.repeat.set(V*2/1.4,(it-K)/3),nt})(),Kt=new g(new N(V*2,.2,it-K),new $t({map:Vt,roughness:.72}));Kt.position.set(0,.1,(it+K)/2-.3),Kt.receiveShadow=!0,i.add(Kt);const jt=(()=>{const R=document.createElement("canvas");R.width=R.height=256;const b=R.getContext("2d"),z=b.createRadialGradient(128,128,10,128,128,176);z.addColorStop(0,"#efe0c2"),z.addColorStop(.55,"#d9c6a4"),z.addColorStop(1,"#b39a78"),b.fillStyle=z,b.fillRect(0,0,256,256);const q=new nn(R);return q.colorSpace=ve,q})(),ae=new $t({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),ue=(it+K)/2-.45+(it-K-.9)/2,re=(it+K)/2-.45-(it-K-.9)/2,Te=6.5,Ce=-1.9,Ge=-6.6,$n=(R,b,z,q)=>{const nt=new g(new N(b-R,.24,z-q),ae);nt.position.set((R+b)/2,Y,(z+q)/2),i.add(nt)};$n(-V-.2,Te,ue,re),$n(Te,V+.2,ue,Ce),$n(Te,V+.2,Ge,re);const De=it-K,oe=(it+K)/2,hn=w1().clone();hn.needsUpdate=!0,hn.wrapS=hn.wrapT=Ze,hn.repeat.set(1.1,.9);const xe=new $t({map:hn,bumpMap:hn,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(R=>{const b=new g(new N(Mt,ht,De),xe);b.position.set(R*V,ht/2,oe),b.receiveShadow=!0,i.add(b);const z=e(R*V,oe);t(z.x,z.z,Mt+.1,De)});const vn=5.7,fi=1.4,gn=2.3,ca=vn-fi/2,fn=vn+fi/2;for(const[R,b]of[[-V,ca],[fn,V]]){const z=b-R,q=new g(new N(z,ht,Mt),xe);q.position.set((R+b)/2,ht/2,K),q.receiveShadow=!0,i.add(q);const nt=e((R+b)/2,K);t(nt.x,nt.z,z,Mt+.1)}const Wi=new g(new N(fi,ht-gn,Mt),xe);Wi.position.set(vn,(ht+gn)/2,K),Wi.receiveShadow=!0,i.add(Wi);const lr=vt(13349261,{roughness:.95});[-1,1].forEach(R=>{const b=new g(new N(.05,gn,Mt+.04),lr);b.position.set(vn+R*(fi/2-.025),gn/2,K),i.add(b)});const pi=new g(new N(fi,.05,Mt+.04),lr);pi.position.set(vn,gn-.025,K),i.add(pi);const dr=vt(7031342,{roughness:.7});[-1,1].forEach(R=>{const b=new g(new N(.09,gn+.09,.06),dr);b.position.set(vn+R*(fi/2+.045),(gn+.09)/2,K+Mt/2+.03),i.add(b)});const fc=new g(new N(fi+.18,.09,.06),dr);fc.position.set(vn,gn+.045,K+Mt/2+.03),i.add(fc);const la=new g(new N(fi+.1,.03,Mt+.16),vt(9069112,{roughness:.6}));la.position.set(vn,.215,K),i.add(la);const ps=2.6,Qs=1.7,to=1.9,da=new $t({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Yh=new g(new N(.06,Qs,ps),da);Yh.position.set(-V+.235,to,1.2),i.add(Yh),[-1,1].forEach(R=>{const b=st(.1,Qs,.1,12559484);b.position.set(-V+.26,to,1.2+R*ps/2),i.add(b)});const $h=st(.28,.09,ps+.3,15919314);$h.position.set(-V+.16,to-Qs/2-.05,1.2),i.add($h);const Vl=(()=>{const R=document.createElement("canvas");R.width=512,R.height=336;const b=R.getContext("2d"),z=b.createLinearGradient(0,0,0,150);z.addColorStop(0,"#efb768"),z.addColorStop(.55,"#f6cf95"),z.addColorStop(1,"#f3d6a6"),b.fillStyle=z,b.fillRect(0,0,512,150),b.fillStyle="#c8a678",b.fillRect(0,132,512,34),b.fillStyle="#a98a60",b.fillRect(0,162,512,6);for(let kt=0;kt<30;kt++){const he=kt*43%540-14,on=120+kt*31%18;b.fillStyle="rgba(112,142,92,0.75)",b.beginPath(),b.ellipse(he,on,30+kt%3*10,14+kt%4*4,0,0,Math.PI*2),b.fill()}for(let kt=0;kt<22;kt++){const he=kt*61%560-24,on=150+kt*47%22;b.fillStyle=kt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",b.beginPath(),b.ellipse(he,on,34+kt%4*9,17+kt%3*5,0,0,Math.PI*2),b.fill()}b.strokeStyle="rgba(226,214,150,0.45)",b.lineWidth=3,b.beginPath(),b.moveTo(0,152);for(let kt=0;kt<=512;kt+=32)b.lineTo(kt,150+Math.sin(kt*.05)*5);b.stroke(),b.fillStyle="#d9c9a6",b.fillRect(0,176,512,10);const q=b.createLinearGradient(0,186,0,336);q.addColorStop(0,"#7fb0a8"),q.addColorStop(.5,"#5e9490"),q.addColorStop(1,"#3d6f74"),b.fillStyle=q,b.fillRect(0,186,512,150);const nt=b.createLinearGradient(0,186,0,280);nt.addColorStop(0,"rgba(247,214,164,0.45)"),nt.addColorStop(1,"rgba(247,214,164,0)"),b.fillStyle=nt,b.fillRect(0,186,512,94);for(let kt=0;kt<9;kt++){const he=196+kt*15,on=.3-kt*.022;for(let en=0;en<7;en++){const yn=26+kt*6,Ji=(en*79+kt*37)%512-20;b.fillStyle=`rgba(250,240,220,${on})`,b.fillRect(Ji,he+en*13%7,yn,2+kt*.4)}}const Tt=b.createLinearGradient(0,0,512,0);Tt.addColorStop(0,"rgba(40,26,14,0.34)"),Tt.addColorStop(.14,"rgba(40,26,14,0)"),Tt.addColorStop(.86,"rgba(40,26,14,0)"),Tt.addColorStop(1,"rgba(40,26,14,0.34)"),b.fillStyle=Tt,b.fillRect(0,0,512,336);const se=b.createLinearGradient(0,0,0,336);se.addColorStop(0,"rgba(40,26,14,0.30)"),se.addColorStop(.18,"rgba(40,26,14,0)"),se.addColorStop(.84,"rgba(40,26,14,0)"),se.addColorStop(1,"rgba(40,26,14,0.28)"),b.fillStyle=se,b.fillRect(0,0,512,336);const ne=new nn(R);return ne.colorSpace=ve,ne})(),Gl=new g(new be(ps,Qs),new Nt({map:Vl}));Gl.rotation.y=Math.PI/2,Gl.position.set(-V+.215,to,1.2),i.add(Gl),[[0,Qs/2+.05,ps+.3,.1],[0,-Qs/2-.05,ps+.3,.1]].forEach(([R,b,z,q])=>{const nt=st(.12,q,z,12559484);nt.position.set(-V+.25,to+R,1.2+b),i.add(nt)}),[-1,1].forEach(R=>{const b=st(.12,Qs+.2,.1,12559484);b.position.set(-V+.25,to,1.2+R*(ps/2+.05)),i.add(b)});const Zh=st(.08,.07,ps,12559484);Zh.position.set(-V+.265,to+Qs/2-.22,1.2),i.add(Zh);const Kh=new g(new N(.05,.04,.12),vt(12163672,{metalness:.25,roughness:.55}));Kh.position.set(-V+.25,to-.1,1.2),i.add(Kh);const Jh=(R,b,z,q,nt)=>{const Tt=new g(new be(z,q),new Nt({map:Vl}));Tt.rotation.y=R>0?Math.PI/2:-Math.PI/2,Tt.position.set(R*(-V+.215),nt,b),i.add(Tt);const se=new g(new N(.05,q,z),da);se.position.set(R*(-V+.235),nt,b),i.add(se),[-1,1].forEach(kt=>{const he=st(.12,q+.2,.1,12559484);he.position.set(R*(-V+.25),nt,b+kt*(z/2+.05)),i.add(he)}),[-1,1].forEach(kt=>{const he=st(.12,.1,z+.3,12559484);he.position.set(R*(-V+.25),nt+kt*(q/2+.05),b),i.add(he)});const ne=st(.3,.09,z+.3,15919314);ne.position.set(R*(-V+.16),nt-q/2-.05,b),i.add(ne)},q2=(()=>{const z=document.createElement("canvas");z.width=768,z.height=512;const q=z.getContext("2d"),nt=q.createLinearGradient(0,0,0,512*.72);nt.addColorStop(0,"#8c5f74"),nt.addColorStop(.42,"#e08a4e"),nt.addColorStop(.72,"#f6c884"),nt.addColorStop(1,"#f3d9a8"),q.fillStyle=nt,q.fillRect(0,0,768,512*.72);const Tt=q.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Tt.addColorStop(0,"rgba(255,244,208,0.95)"),Tt.addColorStop(.25,"rgba(255,206,130,0.55)"),Tt.addColorStop(1,"rgba(255,190,120,0)"),q.fillStyle=Tt,q.fillRect(0,0,768,512),q.fillStyle="rgba(126,86,84,0.55)",q.beginPath(),q.moveTo(0,512*.7);for(let kt=0;kt<=768;kt+=24)q.lineTo(kt,512*.7-Math.sin(kt*.006)*26-Math.sin(kt*.017)*12);q.lineTo(768,512),q.lineTo(0,512),q.closePath(),q.fill(),q.fillStyle="#6f5a44",q.fillRect(0,512*.78,768,512*.22);const se=q.createLinearGradient(0,512*.78,0,512);se.addColorStop(0,"rgba(240,196,132,0.85)"),se.addColorStop(1,"rgba(150,120,96,0.6)"),q.fillStyle=se,q.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([kt,he])=>{const on=768*kt,en=512*.79;q.strokeStyle="#4a3524",q.lineWidth=5*he,q.beginPath(),q.moveTo(on,en),q.quadraticCurveTo(on+8*he,en-90*he,on+2*he,en-170*he),q.stroke();for(let yn=0;yn<7;yn++){const Ji=-Math.PI*.9+yn/6*Math.PI*1.8,Pd=on+2*he+Math.cos(Ji)*70*he,Aa=en-170*he+Math.sin(Ji)*46*he+26*he;q.strokeStyle="#3f5b3a",q.lineWidth=3*he,q.beginPath(),q.moveTo(on+2*he,en-170*he),q.quadraticCurveTo(on+Math.cos(Ji)*40*he,en-180*he+Math.sin(Ji)*24*he,Pd,Aa),q.stroke()}});const ne=new nn(z);return ne.colorSpace=ve,ne})(),hr=2.9,ha=hr*512/768,jh=new g(new be(hr,ha),new $t({map:q2,roughness:.9,metalness:0}));jh.position.set(0,2.15,K+.2),i.add(jh);const Y2=vt(7031342);[[0,ha/2+.07,hr+.3,.14],[0,-ha/2-.07,hr+.3,.14],[hr/2+.07,0,.14,ha+.28],[-hr/2-.07,0,.14,ha+.28]].forEach(([R,b,z,q])=>{const nt=new g(new N(z,q,.1),Y2);nt.position.set(R,2.15+b,K+.22),i.add(nt)});const Uo=new qt;Uo.position.set(0,0,K+.55);const Qh=st(2.6,.82,.62,7031342);Qh.position.y=.55,Uo.add(Qh);const tu=st(2.72,.07,.68,8215096);tu.position.y=.99,Uo.add(tu),[-1,1].forEach(R=>{const b=new g(new Yt(.045,8,6),vt(12163672,{metalness:.25,roughness:.55}));b.position.set(R*.32,.6,.33),Uo.add(b)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([R,b,z])=>{const q=st(.1,z,.22,b);q.position.set(R,1.06+z/2,0),Uo.add(q)});const eu=new g(new et(.13,.09,.34,10),vt(10465448,{roughness:.5}));eu.position.set(.25,1.2,0),Uo.add(eu),i.add(Uo);const nu=e(0,K+.55);t(nu.x,nu.z,2.7,.7);const Ii=new qt;Ii.position.set(.4,0,-4.6);const Wl=13208212,iu=st(3.4,.5,1.1,Wl);iu.position.y=.45,Ii.add(iu);const su=st(3.4,1.05,.3,Wl);su.position.set(0,1.02,-.4),Ii.add(su),[-.82,.82].forEach(R=>{const b=st(1.5,.72,.2,14262438);b.position.set(R,1.02,-.24),b.rotation.x=-.06,Ii.add(b)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([R,b])=>{const z=st(.44,.44,.16,b);z.position.set(R,.86,-.1),z.rotation.z=.12*Math.sign(R),Ii.add(z)}),vt(12090243),[-.82,.82].forEach(R=>{const b=st(1.52,.16,1,14262438);b.position.set(R,.76,.02),Ii.add(b),[[0,.505],[0,-.505]].forEach(([,z])=>{const q=st(1.52,.018,.018,12090243);q.position.set(R,.845,.02+z),Ii.add(q)}),[-.76,.76].forEach(z=>{const q=st(.018,.018,1,12090243);q.position.set(R+z,.845,.02),Ii.add(q)})}),[-1,1].forEach(R=>{const b=st(.32,.74,1.1,Wl);b.position.set(R*1.65,.7,0);const z=st(.38,.1,1.16,14262438);z.position.set(R*1.65,1.06,0),Ii.add(z),Ii.add(b);const q=st(.7,.18,.8,15255236);q.position.set(R*.75,.78,.05),Ii.add(q)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([R,b])=>{const z=st(.12,.2,.12,5914406);z.position.set(R,.1,b),Ii.add(z)}),i.add(Ii);const $2=(()=>{const R=document.createElement("canvas");R.width=384,R.height=256;const b=R.getContext("2d");b.fillStyle="#8a3a3a",b.fillRect(0,0,384,256),b.fillStyle="#2f5a6a",b.fillRect(0,0,384,26),b.fillRect(0,230,384,26),b.fillStyle="#d8b878",b.fillRect(0,26,384,5),b.fillRect(0,225,384,5);for(let q=0;q<5;q++){const nt=44+q*74;b.beginPath(),b.moveTo(nt,128),b.lineTo(nt+26,92),b.lineTo(nt+52,128),b.lineTo(nt+26,164),b.closePath(),b.fill(),b.fillStyle="#8a3a3a",b.beginPath(),b.moveTo(nt+13,128),b.lineTo(nt+26,110),b.lineTo(nt+39,128),b.lineTo(nt+26,146),b.closePath(),b.fill(),b.fillStyle="#d8b878"}for(let q=0;q<2600;q++)b.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,b.fillRect(Math.random()*384,Math.random()*256,2,1);const z=new nn(R);return z.colorSpace=ve,z})(),ou=new g(new N(5.4,.05,3.6),new $t({map:$2,roughness:.95}));ou.position.set(0,.245,-2.4),i.add(ou);const ru=new g(new N(5.52,.03,3.72),vt(7286575));ru.position.set(0,.225,-2.4),i.add(ru);const pc=vt(15524038);[[0,V-.19,V*2,.06],[0,-V+.19,V*2,.06]].forEach(([R,b,z,q])=>{const nt=new g(new N(z,.14,q),pc);nt.position.set(R,.24,b),i.add(nt)}),[-1,1].forEach(R=>{const b=new g(new N(.06,.14,it-K-.4),pc);b.position.set(R*(V-.19),.24,oe),i.add(b)});const Z2=vt(14272932);[-1,1].forEach(R=>{const b=new g(new N(.14,2.5,.6),Z2);b.position.set(-V+.32,1.55,1.2+R*(ps/2+.28)),i.add(b)});const Xl=new g(new et(.035,.035,ps+1.5,8),vt(7031342));Xl.rotation.x=Math.PI/2,Xl.position.set(-V+.32,2.88,1.2),i.add(Xl);const ur=new qt;ur.position.set(0,0,-2.2);const au=st(1.8,.08,.95,8017462);au.position.y=.44,ur.add(au),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([R,b])=>{const z=st(.08,.42,.08,5914406);z.position.set(R,.21,b),ur.add(z)});const ql=st(.42,.05,.3,3829642);ql.position.set(-.35,.5,.05),ql.rotation.y=.2,ur.add(ql);const cu=new g(new et(.17,.1,.09,12),vt(13214812,{metalness:.6,roughness:.4}));cu.position.set(.4,.51,-.05),ur.add(cu),i.add(ur);const Yl=K+.9,lu=v1(-V+.9,Yl,2.1);lu.position.set(-V+.95,.2,Yl),i.add(lu);const du=new g(new et(.42,.32,.62,12),vt(11036490));du.position.set(-V+.95,.51,Yl),i.add(du);const ua=new qt;ua.position.set(V-.55,0,-3.2),[-1.4,0,1.4].forEach(R=>{const b=st(.35,2,.08,7031342);b.position.set(0,1,R),ua.add(b)}),[.6,1.2,1.8].forEach(R=>{const b=st(.42,.07,3,8018488);b.position.set(0,R,0),ua.add(b)}),[3829642,9058890,14203e3,4880962].forEach((R,b)=>{const z=st(.26,.3,.2,R);z.position.set(0,.78+b%2*.6,-1.2+b*.6),ua.add(z)}),i.add(ua);const hu=e(V-.55,-3.2);t(hu.x,hu.z,.5,3);const K2=8017203,fa=6045478,J2=(()=>{const R=document.createElement("canvas");R.width=256,R.height=256;const b=R.getContext("2d");b.fillStyle="#8a6238",b.fillRect(0,0,256,256);for(let q=0;q<90;q++){const nt=Math.random()*256;b.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,b.lineWidth=.6+Math.random()*1.6,b.beginPath(),b.moveTo(0,nt);for(let Tt=0;Tt<=256;Tt+=24)b.lineTo(Tt,nt+Math.sin(Tt*.03+q)*2.4);b.stroke()}for(let q=0;q<5;q++){const nt=Math.random()*256;b.strokeStyle="rgba(60,36,18,0.18)",b.lineWidth=2,b.beginPath(),b.moveTo(nt,0);for(let Tt=0;Tt<=256;Tt+=24)b.lineTo(nt+Math.sin(Tt*.04+q)*3,Tt);b.stroke()}const z=new nn(R);return z.colorSpace=ve,z.wrapS=z.wrapT=Ze,z})(),j2=new $t({color:16777215,map:J2,roughness:.62}),mi=new qt;mi.position.set(-V+1.1,0,1.2);const mc=new g(new N(1.18,.055,1.9),j2);mc.position.y=.76,mc.castShadow=!0,mc.receiveShadow=!0,mi.add(mc);const uu=new g(new N(1.24,.03,1.96),vt(fa,{roughness:.7}));uu.position.y=.727,mi.add(uu);const fu=st(.05,.11,1.86,fa);fu.position.set(.575,.665,0),mi.add(fu),[-1,1].forEach(R=>{const b=st(1.14,.11,.05,fa);b.position.set(0,.665,R*.905),mi.add(b)});const pu=st(.04,.15,.62,K2);pu.position.set(.6,.66,.34),mi.add(pu);const mu=new g(new Yt(.016,12,10),vt(11569982,{metalness:.72,roughness:.3}));mu.position.set(.635,.66,.34),mi.add(mu),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([R,b])=>{const z=st(.065,.7,.065,fa);z.position.set(R,.35,b),mi.add(z);const q=st(.085,.05,.085,fa);q.position.set(R,.025,b),mi.add(q)});const $l=st(.24,.035,.32,9383724);$l.position.set(-.05,.805,-.52),$l.rotation.y=.18,mi.add($l);const Zl=st(.22,.03,.3,3099243);Zl.position.set(-.03,.838,-.5),Zl.rotation.y=-.12,mi.add(Zl);const gu=new g(new et(.075,.09,.03,16),vt(11569982,{metalness:.7,roughness:.35}));gu.position.set(-.28,.8,.55),mi.add(gu);const _u=new g(new et(.012,.014,.34,10),vt(11569982,{metalness:.7,roughness:.35}));_u.position.set(-.28,.98,.55),mi.add(_u);const Kl=new g(new Pn(.15,.16,18,1,!0),vt(3104082,{roughness:.8,side:Ee}));Kl.position.set(-.28,1.2,.55),Kl.rotation.x=Math.PI,mi.add(Kl),i.add(mi);const xu=e(-V+1.1,1.2);t(xu.x,xu.z,1.3,2.1);const No=new qt;No.position.set(-V+2.15,0,1.2),No.rotation.y=-Math.PI/2;const wu=st(.44,.05,.42,7031342);wu.position.y=.45,No.add(wu),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([R,b])=>{const z=st(.045,.45,.045,6045478);z.position.set(R,.225,b),No.add(z)}),[-1,1].forEach(R=>{const b=st(.045,.55,.045,6045478);b.position.set(R*.19,.72,-.185),No.add(b)}),[.86,1.02].forEach((R,b)=>{const z=st(.34,b===0?.09:.07,.03,7031342);z.position.set(0,R,-.185),No.add(z)}),i.add(No);const vu=e(-V+2.15,1.2);t(vu.x,vu.z,.6,.6);const Fo=new qt;Fo.position.set(V-.66,0,1.9);const yu=11043663,Mu=st(.08,2.2,1.7,7032624);Mu.position.set(.21,1.1,0),Fo.add(Mu),[-1,1].forEach(R=>{const b=st(.5,2.2,.06,yu);b.position.set(0,1.1,R*.82),Fo.add(b)}),[.04,2.16].forEach(R=>{const b=st(.5,.08,1.7,yu);b.position.set(0,R,0),Fo.add(b)});const Su=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let R=0;R<4;R++){const b=.42+R*.52,z=st(.46,.05,1.6,9399362);z.position.set(0,b,0),Fo.add(z);let q=-.66,nt=0;for(;q<.6;){const Tt=.26+(R*7+nt*3)%5*.03,se=.06+(R+nt)%3*.02,ne=st(.26,Tt,se,Su[(R*3+nt)%Su.length]);ne.position.set(-.07,b+.03+Tt/2,q+se/2),Fo.add(ne),q+=se+.02,nt+=1}}i.add(Fo);const bu=e(V-.66,1.9);t(bu.x,bu.z,.6,1.8);const Oo=new qt;Oo.position.set(V-.95,.2,3.6);const Eu=new g(new et(.26,.19,.42,14),vt(11565650));Eu.position.y=.21,Oo.add(Eu);const Tu=new g(new et(.28,.27,.06,14),vt(10250821));Tu.position.y=.42,Oo.add(Tu);const Au=new g(new et(.24,.24,.04,12),vt(4863526));Au.position.y=.43,Oo.add(Au);const Q2=[4156218,4880962,3498031],tg=new Yt(1,8,6);for(let R=0;R<16;R++){const b=R/16*Math.PI*2+R%3*.2,z=.55+R*7%10/10*.75,q=new g(tg,vt(Q2[R%3]));q.scale.set(.1,.03,.19),q.position.set(Math.cos(b)*(.1+R*3%7/20),z,Math.sin(b)*(.1+R*5%7/20)),q.rotation.set(.5*Math.sin(b),-b,.35),q.castShadow=!0,Oo.add(q)}const Ru=new g(new et(.035,.05,.9,6),vt(5925690));Ru.position.y=.85,Oo.add(Ru),i.add(Oo);const eo=new qt;eo.position.set(3.5,0,-1.4),eo.rotation.y=-1.9;const Cu=st(.95,.42,.9,3103338);Cu.position.y=.46,eo.add(Cu);const Jl=st(.95,.85,.22,3103338);Jl.position.set(0,.92,-.36),Jl.rotation.x=-.1,eo.add(Jl),[-1,1].forEach(R=>{const b=st(.18,.3,.9,3103338);b.position.set(R*.47,.66,0),eo.add(b)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([R,b])=>{const z=st(.09,.26,.09,5914406);z.position.set(R,.13,b),eo.add(z)});const jl=st(.4,.4,.14,14203e3);jl.position.set(.1,.78,-.18),jl.rotation.z=.16,eo.add(jl),i.add(eo);const Pu=e(3.5,-1.4);t(Pu.x,Pu.z,1,1);const fr=new qt;fr.position.set(3.6,0,-2.6);const Iu=new g(new et(.38,.38,.06,16),vt(8215096));Iu.position.y=.56,fr.add(Iu);const Lu=new g(new et(.06,.08,.56,10),vt(5914406));Lu.position.y=.28,fr.add(Lu);const Du=new g(new et(.26,.3,.05,12),vt(5914406));Du.position.y=.03,fr.add(Du);const Uu=new g(new et(.07,.06,.11,10),vt(15261128));Uu.position.set(.12,.65,.05),fr.add(Uu),i.add(fr);const Nu=new g(new et(.22,.28,.06,12),vt(12163672,{metalness:.25,roughness:.55}));Nu.position.set(2.9,.24,-4.9),i.add(Nu);const Fu=new g(new et(.04,.04,1.5,8),vt(12163672,{metalness:.25,roughness:.55}));Fu.position.set(2.9,1,-4.9),i.add(Fu);const eg=vt(16179900,{side:Ee,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Ou=new g(new et(.27,.42,.36,24,1,!0),eg);Ou.position.set(2.9,1.85,-4.9),i.add(Ou);const Ql=new g(new In(.27,.012,6,24),vt(12163672,{metalness:.25,roughness:.55}));Ql.rotation.x=Math.PI/2,Ql.position.set(2.9,2.03,-4.9),i.add(Ql);const td=new g(new In(.42,.012,6,28),vt(12163672,{metalness:.25,roughness:.55}));td.rotation.x=Math.PI/2,td.position.set(2.9,1.67,-4.9),i.add(td);const Bu=new g(new Yt(.07,10,8),new $t({color:16774096,emissive:16764810,emissiveIntensity:.85}));Bu.position.set(2.9,1.78,-4.9),i.add(Bu);const zu=new we(16763274,9,9,2);zu.position.set(2.9,1.8,-4.9),i.add(zu);const ms=new qt,ed=Y-.62;ms.position.set(0,ed,-1.6);const gc=3813416,ku=new g(new et(.11,.14,.07,12),vt(gc));ku.position.y=Y-.16-ed,ms.add(ku);const Hu=new g(new et(.028,.028,.42,8),vt(gc));Hu.position.y=Y-.36-ed,ms.add(Hu);const Vu=new g(new et(.135,.115,.2,16),vt(gc));Vu.position.y=0,ms.add(Vu);const Gu=new g(new et(.06,.1,.06,14),vt(gc));Gu.position.y=-.13,ms.add(Gu);for(let R=0;R<4;R++){const b=R/4*Math.PI*2,z=st(.24,.022,.05,4864556);z.position.set(Math.cos(b)*.2,-.04,Math.sin(b)*.2),z.rotation.y=-b,ms.add(z);const q=st(.86,.024,.2,8017462);q.position.set(Math.cos(b)*.66,-.04,Math.sin(b)*.66),q.rotation.y=-b,q.rotation.z=.08,ms.add(q)}const nd=new g(new Yt(.11,14,10),new $t({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));nd.position.y=-.2,nd.scale.set(1,.8,1),ms.add(nd),i.add(ms);const id=new we(16768176,19,13,2);id.position.set(0,Y-.5,.5),i.add(id);const Wu=new g(new et(.3,.22,.14,12),vt(3813416));Wu.position.set(0,Y-.55,.5),i.add(Wu);const pa=vt(15260866,{roughness:.92});[-1,1].forEach(R=>{const b=new g(new N(.14,.16,it-K-.1),pa);b.position.set(R*(V-.07),Y-.22,oe),i.add(b)}),[K+.07,it-.07].forEach(R=>{const b=new g(new N(V*2-.1,.16,.14),pa);b.position.set(0,Y-.22,R),i.add(b)});const Xu=new g(new et(.42,.46,.06,20),pa);Xu.position.set(0,Y-.145,.5),i.add(Xu);const qu=(R,b,z)=>{const q=document.createElement("canvas");q.width=160,q.height=210;const nt=q.getContext("2d"),Tt=nt.createLinearGradient(0,0,0,150);Tt.addColorStop(0,R),Tt.addColorStop(1,b),nt.fillStyle=Tt,nt.fillRect(0,0,160,150),nt.fillStyle="rgba(255,238,200,0.85)",nt.beginPath(),nt.arc(104,96,15,0,Math.PI*2),nt.fill(),nt.fillStyle=z,nt.beginPath(),nt.moveTo(0,150),nt.bezierCurveTo(40,132,92,156,160,138),nt.lineTo(160,210),nt.lineTo(0,210),nt.closePath(),nt.fill(),nt.fillStyle="rgba(60,40,24,0.55)",nt.beginPath(),nt.moveTo(0,168),nt.bezierCurveTo(50,158,100,178,160,164),nt.lineTo(160,210),nt.lineTo(0,210),nt.closePath(),nt.fill(),nt.strokeStyle="rgba(48,32,20,0.8)",nt.lineWidth=3,nt.beginPath(),nt.moveTo(44,168),nt.quadraticCurveTo(40,140,46,122),nt.stroke(),nt.lineWidth=2;for(let ne=0;ne<6;ne++){const kt=-.35-ne*.42;nt.beginPath(),nt.moveTo(46,122),nt.quadraticCurveTo(46+Math.cos(kt)*16,122+Math.sin(kt)*16,46+Math.cos(kt)*26,122+Math.sin(kt)*26+7),nt.stroke()}const se=new nn(q);return se.colorSpace=ve,se};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([R,b,z,q,nt])=>{const Tt=.9*b,se=1.18*b,ne=new g(new N(Tt,se,.06),vt(11569982,{metalness:.45,roughness:.45}));ne.position.set(R,2.12,K+.21),i.add(ne);const kt=new g(new be(Tt-.14,se-.14),new $t({map:qu(z,q,nt),roughness:.9}));kt.position.set(R,2.12,K+.245),i.add(kt)});const Ds=7,gs=K-Ds,kn=(K+gs)/2,sd=new g(new N(V*2,.2,Ds),new $t({map:Vt,roughness:.72}));sd.position.set(0,.1,kn),sd.receiveShadow=!0,i.add(sd);const Yu=new g(new N(V*2+.4,.24,Ds),new $t({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Yu.position.set(0,Y,kn),i.add(Yu);const ma=Y+.15,no=1.05;[-1,1].forEach(R=>{if(R<0){const z=new g(new N(Mt,ma,Ds),xe);z.position.set(R*V,ma/2,kn),z.receiveShadow=!0,i.add(z);const q=new g(new N(Mt,no,Ds),xe);q.position.set(R*V,ma+no/2,kn),q.receiveShadow=!0,i.add(q)}else{const z=new g(new N(Mt,ht,Ds),xe);z.position.set(R*V,ht/2,kn),z.receiveShadow=!0,i.add(z)}const b=e(R*V,kn);t(b.x,b.z,Mt+.1,Ds)});const od=new g(new N(V-.6,ht,Mt),xe);od.position.set((.6+V)/2,ht/2,gs),od.receiveShadow=!0,i.add(od);const rd=new g(new N(V+.6,ma+no,Mt),xe);rd.position.set((-V+.6)/2,(ma+no)/2,gs),rd.receiveShadow=!0,i.add(rd);const $u=e(0,gs);if(t($u.x,$u.z,V*2,Mt+.1),[[0,K-.19,V*2,.06],[0,gs+.19,V*2,.06]].forEach(([R,b,z,q])=>{const nt=new g(new N(z,.14,q),pc);nt.position.set(R,.07,b),i.add(nt)}),[-1,1].forEach(R=>{const b=new g(new N(.06,.14,Ds),pc);b.position.set(R*(V-.19),.07,kn),i.add(b)}),n){const R=e(-V,gs),b=e(V,K);n(Math.min(R.x,b.x),Math.max(R.x,b.x),Math.min(R.z,b.z),Math.max(R.z,b.z),3.9)}const Zu=7031342,Xi=new qt;Xi.position.set(-4.4,0,kn-.6);const Ku=st(2,.34,2.3,Zu);Ku.position.y=.2,Xi.add(Ku);const Ju=st(2.14,1.05,.12,Zu);Ju.position.set(0,.75,-1.16),Xi.add(Ju);const ju=st(1.9,.24,2.16,15919832);ju.position.y=.48,Xi.add(ju);const Qu=st(2.02,.2,1.62,13208163);Qu.position.set(0,.62,.34),Xi.add(Qu);const tf=st(2.02,.3,.06,12089941);tf.position.set(0,.52,1.16),Xi.add(tf);const ef=st(1.98,.1,.34,16249316);ef.position.set(0,.73,-.5),Xi.add(ef);const nf=st(2.04,.08,.5,3104090);nf.position.set(0,.73,.86),Xi.add(nf),[-.46,.46].forEach(R=>{const b=st(.8,.22,.44,16249316);b.position.set(R,.74,-.92),b.rotation.x=-.3,Xi.add(b)});const ad=st(.52,.3,.14,11891279);ad.position.set(.02,.79,-.62),ad.rotation.x=-.22,Xi.add(ad),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([R,b])=>{const z=st(.12,.2,.12,4862496);z.position.set(R,.1,b),Xi.add(z)}),i.add(Xi);const sf=e(-4.4,kn-.6);t(sf.x,sf.z,2.1,2.4);const ng=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([R,b])=>{const z=st(.48,.52,.42,ng);z.position.set(R,.26,b),i.add(z);const q=new g(new Yt(.025,8,6),vt(12163672,{metalness:.3,roughness:.5}));q.position.set(R,.34,b+.22),i.add(q);const nt=new g(new et(.09,.11,.04,12),vt(12163672,{metalness:.3,roughness:.5}));nt.position.set(R,.54,b),i.add(nt);const Tt=new g(new et(.018,.018,.26,8),vt(12163672,{metalness:.3,roughness:.5}));Tt.position.set(R,.68,b),i.add(Tt);const se=new g(new et(.13,.17,.18,16,1,!0),vt(16179900,{side:Ee,emissive:16757575,emissiveIntensity:.25,roughness:.95}));se.position.set(R,.86,b),i.add(se);const ne=e(R,b);t(ne.x,ne.z,.5,.45)});const pr=new qt;pr.position.set(-V+.42,0,kn-1.6);const of=st(.72,2.3,2.2,9069112);of.position.y=1.15,pr.add(of),[-.54,.54].forEach(R=>{const b=st(.06,2.14,1,10252352);b.position.set(.38,1.15,R),pr.add(b);const z=new g(new et(.016,.016,.16,8),vt(12163672,{metalness:.5,roughness:.4}));z.position.set(.44,1.15,R+(R<0?.42:-.42)),pr.add(z)});const rf=st(.8,.06,2.26,8017203);rf.position.y=2.33,pr.add(rf),i.add(pr);const af=e(-V+.42,kn-1.6);t(af.x,af.z,.8,2.3);const cf=new g(new N(3.4,.03,3),new $t({color:9067082,roughness:.95}));cf.position.set(-4.4,.225,kn-.4),i.add(cf);const lf=st(1.5,.36,.46,7031342);lf.position.set(-4.4,.34,kn+1.15),i.add(lf);const df=new we(16768176,13,11,2);df.position.set(-4.4,Y-.6,kn-.4),i.add(df);const hf=new g(new et(.02,.02,.5,6),vt(3813416));hf.position.set(-4.4,Y-.3,kn-.4),i.add(hf);const uf=new g(new et(.24,.3,.26,18,1,!0),vt(16179900,{side:Ee,emissive:16757575,emissiveIntensity:.3,roughness:.95}));uf.position.set(-4.4,Y-.62,kn-.4),i.add(uf),[-1,1].forEach(R=>{const b=new g(new N(.14,.16,Ds-.1),pa);b.position.set(R*(V-.07),Y-.22,kn),i.add(b)}),[gs+.07,K-.07].forEach(R=>{const b=new g(new N(V*2-.1,.16,.14),pa);b.position.set(0,Y-.22,R),i.add(b)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([R,b,z,q,nt])=>{const Tt=.9*b,se=1.18*b,ne=new g(new N(Tt,se,.06),vt(11569982,{metalness:.45,roughness:.45}));ne.position.set(R,2.05,gs+.21),i.add(ne);const kt=new g(new be(Tt-.14,se-.14),new $t({map:qu(z,q,nt),roughness:.9}));kt.position.set(R,2.05,gs+.245),i.add(kt)});const mr=.6,gr=V,ff=gs,pf=K,_s=(mr+gr)/2,Qe=(ff+pf)/2,ga=Qe-.2,_a=1.15;{const R=ga-_a/2,b=ga+_a/2;for(const[Tt,se]of[[ff,R],[b,pf]]){const ne=se-Tt,kt=new g(new N(Mt,ht,ne),xe);kt.position.set(mr,ht/2,(Tt+se)/2),kt.receiveShadow=!0,i.add(kt);const he=e(mr,(Tt+se)/2);t(he.x,he.z,Mt+.1,ne)}const z=new g(new N(Mt,ht-2.3,_a),xe);z.position.set(mr,(ht+2.3)/2,ga),z.receiveShadow=!0,i.add(z);const q=vt(13349261,{roughness:.95});[-1,1].forEach(Tt=>{const se=new g(new N(Mt+.04,2.3,.05),q);se.position.set(mr,1.15,ga+Tt*(_a/2-.025)),i.add(se)});const nt=new g(new N(Mt+.04,.05,_a),q);nt.position.set(mr,2.275,ga),i.add(nt)}const mf=vt(8215100,{roughness:.7}),ig=vt(14275268,{roughness:.5}),sg=vt(15393750,{roughness:.45}),Li=gr-.35,cd=new g(new N(.6,.82,4.4),mf);cd.position.set(Li,.41,Qe-.3),cd.castShadow=!0,i.add(cd);const ld=new g(new N(.66,.06,4.5),ig);ld.position.set(Li,.85,Qe-.3),ld.receiveShadow=!0,i.add(ld);const gf=new g(new N(.04,.55,4.4),sg);gf.position.set(gr-.08,1.16,Qe-.3),i.add(gf);{const R=e(Li,Qe-.3);t(R.x,R.z,.7,4.5)}for(let R=0;R<5;R++){const b=Qe-2.4+R*.9,z=new g(new N(.03,.72,.8),vt(9069892,{roughness:.6}));z.position.set(Li-.31,.43,b),i.add(z);const q=new g(new N(.03,.03,.12),vt(4011568,{metalness:.5,roughness:.4}));q.position.set(Li-.34,.62,b+.3),i.add(q)}const _f=new g(new N(.42,.04,.5),vt(12172994,{metalness:.6,roughness:.35}));_f.position.set(Li,.83,Qe-1.5),i.add(_f);const xf=new g(new et(.018,.018,.26,8),vt(13225682,{metalness:.7,roughness:.3}));xf.position.set(gr-.2,.98,Qe-1.5),i.add(xf);const wf=new g(new N(.55,.04,.55),vt(3025962,{roughness:.4}));wf.position.set(Li,.88,Qe+.7),i.add(wf);for(const[R,b]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const z=new g(new et(.075,.075,.015,12),vt(1776153,{roughness:.5}));z.position.set(Li+R,.905,Qe+.7+b),i.add(z)}const vf=new g(new N(.5,.16,.62),vt(13159632,{metalness:.5,roughness:.4}));vf.position.set(Li,1.9,Qe+.7),i.add(vf);const yf=new g(new N(.24,.55,.24),vt(13159632,{metalness:.5,roughness:.4}));yf.position.set(Li,2.25,Qe+.7),i.add(yf);const dd=new g(new N(.34,.72,1.9),mf);dd.position.set(gr-.2,1.85,Qe-1.9),dd.castShadow=!0,i.add(dd);for(let R=0;R<2;R++){const b=new g(new N(.03,.62,.9),vt(9069892,{roughness:.6}));b.position.set(gr-.38,1.85,Qe-2.35+R*.92),i.add(b)}const hd=new g(new N(.72,1.75,.72),vt(14673126,{roughness:.35,metalness:.25}));hd.position.set(Li,.88,Qe+1.35),hd.castShadow=!0,i.add(hd);const Mf=new g(new N(.74,.02,.74),vt(11120820,{metalness:.4,roughness:.4}));Mf.position.set(Li,1.12,Qe+1.35),i.add(Mf);{const R=e(Li,Qe+1.35);t(R.x,R.z,.8,.8)}const ud=new g(new N(1.05,.06,.85),vt(9135168,{roughness:.55}));ud.position.set(_s-.5,.74,Qe-.2),ud.castShadow=!0,i.add(ud);for(const[R,b]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const z=new g(new N(.06,.72,.06),vt(7294771,{roughness:.6}));z.position.set(_s-.5+R,.36,Qe-.2+b),i.add(z)}{const R=e(_s-.5,Qe-.2);t(R.x,R.z,1.1,.9)}[-1,1].forEach(R=>{const b=new g(new N(.42,.05,.42),vt(10122576,{roughness:.6}));b.position.set(_s-.5,.45,Qe-.2+R*.72),i.add(b);const z=new g(new N(.42,.45,.05),vt(10122576,{roughness:.6}));z.position.set(_s-.5,.68,Qe-.2+R*.93),i.add(z),[-1,1].forEach(q=>{const nt=new g(new N(.04,.44,.04),vt(7294771,{roughness:.6}));nt.position.set(_s-.5+q*.18,.22,Qe-.2+R*.72),i.add(nt)})}),[-.55,.35].forEach(R=>{const b=new g(new et(.008,.008,.5,6),vt(2827808));b.position.set(_s-.5+R,Y-.35,Qe-.2),i.add(b);const z=new g(new Pn(.14,.16,12,1,!0),vt(12083514,{roughness:.6,side:Ee}));z.position.set(_s-.5+R,Y-.62,Qe-.2),i.add(z);const q=new g(new Yt(.045,10,8),new $t({color:16774102,emissive:16767392,emissiveIntensity:1.6}));q.position.set(_s-.5+R,Y-.68,Qe-.2),i.add(q)});const Sf=new we(16768176,10,8,2);Sf.position.set(_s-.3,Y-.75,Qe-.2),i.add(Sf);const Bo=-2.6,xa=.6,xs=-9.8,_r=-7,fd=(Bo+xa)/2,wa=(xs+_r)/2,pd=15002087,bf=x1(6,6,"rgb(226,232,230)","#b9c2c0",8);bf.repeat.set((xa-Bo)/1.2,(_r-xs)/1.2);const md=new g(new N(xa-Bo,.02,_r-xs),new $t({map:bf,roughness:.55}));md.position.set(fd,.215,wa),md.receiveShadow=!0,i.add(md);const Ef=st(.1,Y,_r-xs,pd);Ef.position.set(Bo-.05,Y/2,wa),i.add(Ef);const _c=.9,xc=-.6;[[Bo,xc-_c/2],[xc+_c/2,xa]].forEach(([R,b])=>{const z=st(b-R,Y,.1,pd);z.position.set((R+b)/2,Y/2,xs-.05),i.add(z);const q=e((R+b)/2,xs-.05);t(q.x,q.z,b-R,.2)});const Tf=st(_c,Y-2.1,.1,pd);Tf.position.set(xc,2.1+(Y-2.1)/2,xs-.05),i.add(Tf),[-1,1].forEach(R=>{const b=st(.07,2.1,.15,15262422);b.position.set(xc+R*(_c/2),1.05,xs-.05),i.add(b)});const Af=e(Bo-.05,wa);t(Af.x,Af.z,.2,_r-xs),n(Bo,xa,xs,_r,Y);const gd=16250867,Rf=st(.26,.36,.4,gd);Rf.position.set(.36,.3,-8.9),i.add(Rf);const Cf=st(.36,.14,.44,gd);Cf.position.set(.34,.47,-8.9),i.add(Cf);const Pf=st(.4,.05,.46,16777215);Pf.position.set(.34,.56,-8.9),i.add(Pf);const If=st(.16,.52,.42,gd);If.position.set(.52,.62,-8.9),i.add(If);const Lf=st(.2,.04,.44,15526628);Lf.position.set(.52,.9,-8.9),i.add(Lf);const Df=st(.62,.48,.42,9069112);Df.position.set(-1.9,.52,-9.55),i.add(Df);const Uf=st(.68,.06,.46,15921386);Uf.position.set(-1.9,.79,-9.55),i.add(Uf);const Nf=st(.44,.1,.3,16777215);Nf.position.set(-1.9,.87,-9.55),i.add(Nf);const Ff=new g(new et(.022,.022,.22,10),vt(13159630,{metalness:.8,roughness:.25}));Ff.position.set(-1.9,1,-9.72),i.add(Ff);const Of=st(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Of.position.set(-1.9,1.11,-9.64),i.add(Of);const Bf=st(.62,.82,.04,14149354,{metalness:.9,roughness:.08});Bf.position.set(-1.9,1.78,-9.76),i.add(Bf);const zf=st(.7,.9,.03,12559484);zf.position.set(-1.9,1.78,-9.79),i.add(zf);const kf=st(1.1,.08,1,15659762);kf.position.set(-2.05,.18,-7.5),i.add(kf);const Hf=st(.03,1.9,1,13360352);Hf.position.set(-2.56,1.35,-7.5),i.add(Hf);const Vf=new g(new N(.04,1.9,1),da);Vf.position.set(-1.5,1.15,-7.5),i.add(Vf);const Gf=new g(new N(1.1,1.9,.04),da);Gf.position.set(-2.05,1.15,-8),i.add(Gf);const Wf=st(.3,.04,.04,13159630,{metalness:.8,roughness:.25});Wf.position.set(-2.42,2.1,-7.5),i.add(Wf);const Xf=new g(new et(.09,.07,.06,14),vt(13159630,{metalness:.8,roughness:.25}));Xf.position.set(-2.28,2.06,-7.5),i.add(Xf);const _d=new g(new et(.018,.018,.6,8),vt(13159630,{metalness:.8,roughness:.25}));_d.rotation.x=Math.PI/2,_d.position.set(-2.5,1.35,-8.9),i.add(_d),[10467504,14205864].forEach((R,b)=>{const z=st(.08,.5,.22,R);z.position.set(-2.5,1.1,-8.72-b*.26),i.add(z)});const qf=new g(new et(.22,.22,.05,16),vt(16643810,{emissive:16773840,emissiveIntensity:.5}));qf.position.set(fd,Y-.04,wa),i.add(qf);const Yf=new we(15397631,7,6,2);Yf.position.set(fd,Y-.35,wa),i.add(Yf),Jh(1,kn+2,2.2,1.5,1.95),Jh(-1,Qe+2.65,1.4,1.4,1.95);const We=Y+.15,Us=9.05,$f=7031342,xd=14,wd=(We-.2)/xd,vd=(Ce-Ge)/xd;for(let R=0;R<xd;R++){const b=Ce-vd*(R+.5),z=.2+wd*(R+1),q=st(1.5,.06,vd+.04,$f);q.position.set(Te+.75,z,b),i.add(q);const nt=st(1.5,wd,.04,5913894);nt.position.set(Te+.75,z-wd/2,b+vd/2),i.add(nt)}const yd=st(.08,.22,Ce-Ge,5913894);yd.position.set(Te+.04,We/2+.1,(Ce+Ge)/2),yd.rotation.x=0,i.add(yd);for(let R=0;R<=4;R++){const b=R/4,z=Ce-(Ce-Ge)*b,q=.2+(We-.2)*b,nt=st(.05,.95,.05,$f);nt.position.set(Te+1.46,q+.5,z),i.add(nt)}const Md=st(.05,.05,Math.hypot(Ce-Ge,We-.2),9069112);Md.position.set(Te+1.46,We/2+.95,(Ce+Ge)/2),Md.rotation.x=Math.atan2(We-.2,Ce-Ge),i.add(Md);const Sd=st(V*2,.3,7,13216124);Sd.position.set(0,We-.15,-10.5),Sd.receiveShadow=!0,i.add(Sd);const Zf=st(2,.3,.9,13216124);Zf.position.set(Te+.75,We-.15,-6.75),i.add(Zf),n(-V,V,-14,-7,Us);const gi=.6,Ns=V,va=-14,bd=-7,wc=15260868,Kf=st(Ns-7.5,Us-We,.12,wc);Kf.position.set((7.5+Ns)/2,(We+Us)/2,bd),i.add(Kf);const Jf=st(6.5-gi,Us-We,.12,wc);Jf.position.set((gi+6.5)/2,(We+Us)/2,bd),i.add(Jf);const jf=st(1,Us-7,.12,wc);jf.position.set(7,7+(Us-7)/2,bd),i.add(jf);const Qf=st(.12,Us-We,7,wc);Qf.position.set(gi,(We+Us)/2,-10.5),i.add(Qf);const tp=new g(new N(Ns-gi,.06,7),new $t({map:Vt,roughness:.75}));tp.position.set((gi+Ns)/2,We+.03,-10.5),i.add(tp);const ya=1.9,Ma=1.5,Sa=6,ep=new g(new be(ya,Ma),new Nt({map:Vl}));ep.position.set((gi+Ns)/2+.6,Sa,va+.22),i.add(ep);const np=new g(new N(ya,Ma,.05),da);np.position.set((gi+Ns)/2+.6,Sa,va+.26),i.add(np),[[-1,0],[1,0]].forEach(([R])=>{const b=st(.1,Ma+.2,.12,12559484);b.position.set((gi+Ns)/2+.6+R*(ya/2+.05),Sa,va+.3),i.add(b)}),[[0,-1],[0,1]].forEach(([,R])=>{const b=st(ya+.3,.1,.12,12559484);b.position.set((gi+Ns)/2+.6,Sa+R*(Ma/2+.05),va+.3),i.add(b)});const ip=st(ya+.3,.08,.26,15919314);ip.position.set((gi+Ns)/2+.6,Sa-Ma/2-.05,va+.32),i.add(ip);const Ue=new qt;Ue.position.y=We+.06,i.add(Ue);const zo=new qt;zo.position.set(6.4,0,-12.6);const sp=st(1.25,.3,2.1,9069112);sp.position.y=.18,zo.add(sp);const op=st(1.15,.22,1.98,16249316);op.position.y=.44,zo.add(op);const rp=st(1.2,.14,1.5,14196904);rp.position.set(0,.55,.2),zo.add(rp);const Ed=st(.7,.16,.36,16644334);Ed.position.set(0,.6,-.78),Ed.rotation.x=-.25,zo.add(Ed);const ap=st(1.35,.9,.1,9069112);ap.position.set(0,.6,-1.05),zo.add(ap),Ue.add(zo);const cp=st(1.5,.06,.6,8017203);cp.position.set(2,.75,-13.55),Ue.add(cp),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([R,b])=>{const z=st(.07,.72,.07,5913894);z.position.set(2+R,.38,-13.55+b),Ue.add(z)});const lp=st(.46,.06,.46,10252352);lp.position.set(2,.46,-12.9),Ue.add(lp);const dp=st(.46,.5,.06,10252352);dp.position.set(2,.72,-12.68),Ue.add(dp);const hp=st(1.1,2,.6,10252352);hp.position.set(1.3,1,-7.6),Ue.add(hp);const up=st(2.4,.03,1.8,12160378);up.position.set(4.4,.03,-10.6),Ue.add(up);const Td=st(.6,.14,.32,15984342);Td.position.set(.1,.58,-.72),Td.rotation.x=-.22,Ue.add(Td);const fp=st(1.24,.1,.42,3104090);fp.position.set(6.4,.62,-11.75),Ue.add(fp);const pp=st(1.28,.12,2.12,8017203);pp.position.set(6.4,.09,-12.6),Ue.add(pp);const mp=st(.44,.5,.44,9069112);mp.position.set(7.6,.25,-11.9),Ue.add(mp);const gp=new g(new et(.06,.08,.2,10),vt(12559484,{metalness:.3,roughness:.5}));gp.position.set(7.6,.6,-11.9),Ue.add(gp);const _p=new g(new et(.13,.16,.18,14,1,!0),vt(16179900,{side:Ee,emissive:16764820,emissiveIntensity:.55}));_p.position.set(7.6,.8,-11.9),Ue.add(_p),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([R,b])=>{const z=st(.045,.44,.045,5913894);z.position.set(2+R,.22,-12.9+b),Ue.add(z)});const xp=new g(new et(.07,.09,.05,12),vt(3104090));xp.position.set(1.45,.8,-13.6),Ue.add(xp);const wp=new g(new et(.018,.018,.42,8),vt(3104090));wp.position.set(1.45,1,-13.6),Ue.add(wp);const Ad=new g(new Pn(.12,.16,12,1,!0),vt(3104090,{side:Ee}));Ad.position.set(1.45,1.2,-13.55),Ad.rotation.x=.5,Ue.add(Ad),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([R,b],z)=>{const q=st(.24,.045,.17,R);q.position.set(2.35,.79+b+z*.045,-13.62),Ue.add(q)});const vp=new g(new et(.045,.04,.11,10),vt(12601404));vp.position.set(2.62,.83,-13.45),Ue.add(vp);const Rd=st(.22,.02,.28,15919314);Rd.position.set(1.95,.79,-13.35),Rd.rotation.y=.2,Ue.add(Rd),[-1,1].forEach(R=>{const b=st(.52,1.9,.03,9069112);b.position.set(1.3+R*.28,1,-7.6+.31),Ue.add(b);const z=new g(new Yt(.035,8,6),vt(12163672,{metalness:.3,roughness:.5}));z.position.set(1.3+R*.06,1,-7.6+.35),Ue.add(z)});const yp=st(.22,.04,1.3,9069112);yp.position.set(.74,1.5,-10.4),Ue.add(yp);const Mp=st(.22,.04,1.3,9069112);Mp.position.set(.74,2.05,-10.4),Ue.add(Mp),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((R,b)=>{const z=.2+b%3*.05,q=st(.16,z,.055,R);q.position.set(.74,1.52+z/2,-10.95+b*.16),Ue.add(q)}),[4020843,9259580,13216124].forEach((R,b)=>{const z=st(.15,.18,.05,R);z.position.set(.74,2.07+.09,-10.2+b*.15),Ue.add(z)});const Sp=st(.03,.82,.62,15919314);Sp.position.set(.68,2.5,-8.9),Ue.add(Sp);const bp=st(.02,.62,.44,12601404);bp.position.set(.7,2.5,-8.9),Ue.add(bp),[-1,1].forEach(R=>{const b=st(.34,1.9,.06,15919314);b.position.set(5.4+R*1.02,5.9,-13.72),Ue.add(b)});const Ep=st(2.7,.05,.05,5913894);Ep.position.set(5.4,6.88,-13.72),Ue.add(Ep);const Tp=new g(new et(.2,.17,.26,12),vt(11896666,{roughness:.98}));Tp.position.set(2.4,.13,-7.9),Ue.add(Tp);const Ap=new we(16770752,9,8,2);Ap.position.set(4.4,7.9,-10.5),i.add(Ap);const Rp=new g(new et(.22,.28,.24,16,1,!0),vt(16179900,{side:Ee,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Rp.position.set(4.4,8.05,-10.5),i.add(Rp);const Cp=new g(new et(.015,.015,.9,6),vt(3813416));Cp.position.set(4.4,8.6,-10.5),i.add(Cp);const Pp=x1(7,7,"rgb(206,168,124)","#9c7a52",12);Pp.repeat.set((gi-Zt)/2.1,(de-ee)/2.1);const Cd=new g(new N(gi-Zt-.1,.04,de-ee-.1),new $t({map:Pp,roughness:.8}));Cd.position.set((Zt+gi)/2,We+.02,(ee+de)/2),Cd.receiveShadow=!0,i.add(Cd);const Ip=(R,b,z,q)=>{const nt=st(R,.08,b,15259828);nt.position.set(z,We+no+.04,q),i.add(nt)};Ip(.5,de-ee,Zt+.08,(ee+de)/2),Ip(gi-Zt,.5,(Zt+gi)/2,ee+.08),[[-5.6,-9],[-4.4,-9]].forEach(([R,b])=>{const z=st(.6,.08,.6,10252352);z.position.set(R,We+.46,b),i.add(z);const q=st(.52,.06,.52,9259580);q.position.set(R,We+.52,b),i.add(q);const nt=st(.6,.5,.07,10252352);nt.position.set(R,We+.72,b-.3),i.add(nt),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([Tt,se])=>{const ne=st(.05,.46,.05,5913894);ne.position.set(R+Tt,We+.23,b+se),i.add(ne)})});const Lp=new g(new et(.34,.34,.05,18),vt(10252352));Lp.position.set(-5,We+.56,-9.9),i.add(Lp);const Dp=new g(new et(.05,.09,.55,10),vt(5913894));Dp.position.set(-5,We+.28,-9.9),i.add(Dp);const Up=new g(new et(.05,.04,.09,12),vt(15919314));Up.position.set(-4.9,We+.63,-9.85),i.add(Up);const Np=new g(new et(.3,.23,.44,14),vt(11891279));Np.position.set(-7,We+.22,-13.2),i.add(Np);const Fp=new g(new et(.045,.06,.7,8),vt(7031342));Fp.position.set(-7,We+.78,-13.2),i.add(Fp);for(let R=0;R<7;R++){const b=R*.9,z=st(.46,.05,.16,5208646);z.position.set(-7+Math.cos(b)*.2,We+1.06+R%3*.12,-13.2+Math.sin(b)*.2),z.rotation.y=b,z.rotation.z=.35,i.add(z)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([R,b])=>{const z=new g(new et(.15,.11,.24,12),vt(11891279));z.position.set(R,We+no+.12,b),i.add(z);const q=new g(new Yt(.18,10,8),vt(5208646));q.position.set(R,We+no+.34,b),i.add(q);for(let nt=0;nt<4;nt++){const Tt=new g(new Yt(.045,6,5),vt(12601404));Tt.position.set(R+Math.cos(nt*1.6)*.12,We+no+.4+nt%2*.06,b+Math.sin(nt*1.6)*.12),i.add(Tt)}});const vc=(Et.x0+Et.x1)/2,ws=it-.1,og=(()=>{const R=document.createElement("canvas");R.width=128,R.height=256;const b=R.getContext("2d");b.fillStyle="#8d4a3c",b.fillRect(0,0,128,256);for(let q=0;q<256;q+=32)b.fillStyle="rgba(232,214,180,0.85)",b.fillRect(10,q+6,108,5),b.fillStyle="rgba(46,74,72,0.8)",b.fillRect(10,q+17,108,4);b.strokeStyle="rgba(240,226,196,0.9)",b.lineWidth=5,b.strokeRect(6,6,116,244);const z=new nn(R);return z.colorSpace=ve,z})(),Op=new g(new N(1.6,.05,3.4),new $t({map:og,roughness:.96}));Op.position.set(vc,.245,ws-1.9),i.add(Op);const io=-V+.42,vs=ws-3.3,Bp=st(.4,.07,1.7,8215096);Bp.position.set(io,.86,vs),i.add(Bp),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([R,b])=>{const z=st(.07,.83,.07,5913894);z.position.set(io+R*.14,.415,vs+b),i.add(z)});const zp=st(.34,.05,1.5,8215096);zp.position.set(io,.3,vs),i.add(zp);const kp=new g(new et(.19,.16,.24,12),vt(11896666,{roughness:.98}));kp.position.set(io,.45,vs-.45),i.add(kp);const Hp=new g(new Yt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),vt(10465448,{roughness:.4}));Hp.position.set(io,.97,vs+.5),i.add(Hp);const Vp=new g(new et(.08,.11,.3,12),vt(12559484,{metalness:.3,roughness:.5}));Vp.position.set(io,1.05,vs-.3),i.add(Vp);const Gp=new g(new et(.17,.21,.24,14,1,!0),vt(15918278,{side:Ee,emissive:16767392,emissiveIntensity:.25}));Gp.position.set(io,1.32,vs-.3),i.add(Gp);const Wp=e(io,vs);t(Wp.x,Wp.z,.5,1.8);const Xp=st(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});Xp.position.set(-V+.2,1.85,vs),i.add(Xp);const qp=st(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});qp.position.set(-V+.18,1.85,vs),i.add(qp);const yc=Et.x1+1,Yp=st(1.2,.09,.4,10252352);Yp.position.set(yc,.44,ws-.28),i.add(Yp),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([R,b])=>{const z=st(.07,.42,.07,5913894);z.position.set(yc+R,.21,ws-.28+b*.13),i.add(z)}),[[-.22,7031342],[.16,7031342]].forEach(([R,b])=>{const z=st(.12,.03,.3,b);z.position.set(yc+R,.24,ws-.3),i.add(z)});const $p=e(yc,ws-.28);t($p.x,$p.z,1.3,.5);const ba=-V+.6,Ea=ws-.7,Zp=new g(new et(.055,.065,1.78,10),vt(4862240));Zp.position.set(ba,.89,Ea),i.add(Zp);const Kp=new g(new et(.22,.24,.05,14),vt(4862240));Kp.position.set(ba,.03,Ea),i.add(Kp);for(let R=0;R<4;R++){const b=R/4*Math.PI*2,z=st(.07,.07,.3,4862240);z.position.set(ba+Math.cos(b)*.13,1.62,Ea+Math.sin(b)*.13),z.rotation.y=-b,i.add(z)}const Jp=st(.16,.72,.05,9259580);Jp.position.set(ba+.24,1.28,Ea+.04),i.add(Jp);const jp=e(ba,Ea);t(jp.x,jp.z,.5,.5);const Qp=new we(16766882,16,9,2);Qp.position.set(vc,Y-.7,ws-1.7),i.add(Qp);const tm=new g(new et(.014,.014,.55,6),vt(3813416));tm.position.set(vc,Y-.28,ws-1.7),i.add(tm);const em=new g(new et(.13,.2,.2,14,1,!0),vt(15918278,{side:Ee,emissive:16767392,emissiveIntensity:.5}));em.position.set(vc,Y-.62,ws-1.7),i.add(em),i.updateMatrixWorld(!0);const rg=new Fe().copy(i.matrixWorld).invert(),Ta=new Map,nm=[];i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.keepMesh)return;const b=R.material;if(!b||Array.isArray(b)||b.map||b.transparent||b.uniforms||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;Ta.has(b.uuid)||Ta.set(b.uuid,{mat:b,geos:[],meshes:[]});const z=R.geometry.clone();z.applyMatrix4(new Fe().multiplyMatrices(rg,R.matrixWorld)),Ta.get(b.uuid).geos.push(z),Ta.get(b.uuid).meshes.push(R)});let im=0;return Ta.forEach(({mat:R,geos:b,meshes:z})=>{if(b.length<2){b.forEach(Tt=>Tt.dispose());return}const q=Al(b,!1);if(b.forEach(Tt=>Tt.dispose()),!q)return;const nt=new g(q,R);nt.castShadow=!0,nt.receiveShadow=!0,i.add(nt),im+=z.length,z.forEach(Tt=>nm.push(Tt))}),nm.forEach(R=>{R.parent&&R.parent.remove(R)}),i.userData.mergedFrom=im,{fan:ms,roomLight:id}}const Mi=new Map,y1='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function uc(i,t){const e=new nn(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ze,e.repeat.set(t[0],t[1])),e}function L2(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Mi.has(a))return Mi.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${y1}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${y1}`;l.fillText(i,e/2,n/2+n*.04);const u=uc(c);return Mi.set(a,u),u}function YS(){const i="sand";if(Mi.has(i))return Mi.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=uc(t,[40,40]);return Mi.set(i,n),n}function M1(){const i="stone";if(Mi.has(i))return Mi.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=uc(t,[1,1]);return n.wrapS=n.wrapT=Ze,Mi.set(i,n),n}function S1(i="plain"){const t=`sidewin-${i}`;if(Mi.has(t))return Mi.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,x=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=uc(s);return Mi.set(t,h),h}function x0(){const i="plaster";if(Mi.has(i))return Mi.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=uc(e,[1,1]);return o.wrapS=o.wrapT=Ze,Mi.set(i,o),o}const $S={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},ZS={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},b1=1,fl=.15,jo=.22,tl=.8/(1-fl-jo),Zo=3.8,E1=3.1,T1=3,A1={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},KS={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},R1=.46,JS=.86,jS=new rc;let pl=0,Vh;const QS=new Promise(i=>{Vh=i});function Va(i,t){pl+=1;const e=jS.load(i,()=>{pl-=1,t&&t(e),pl===0&&Vh()});return e.colorSpace=ve,e.anisotropy=4,e}const w0=new Map;function He(i,t={}){const e=i+JSON.stringify(t);return w0.has(e)||w0.set(e,new $t({color:i,roughness:.9,metalness:0,...t})),w0.get(e)}function ce(i,t,e,n,s){return new g(new N(i,t,e),He(n,s))}const Zi={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},C1={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Zi.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function P1(i,t=6,e=1.5,n={}){const s=L2(i,n);return new g(new be(t,e),new Nt({map:s,toneMapped:!1}))}function tb(i=5){const t=new qt,e=new g(new et(.16,.26,i,6),He(10122576));e.position.y=i/2,t.add(e);const n=He(6261317,{side:Ee});for(let s=0;s<6;s++){const o=new g(new Pn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function eb(){const i=new qt,t=He(3354682),e=new g(new et(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new et(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new et(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new et(.075,.105,.2,6),new $t({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new qn(1.5,18),new Nt({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new Pn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new Yt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function nb(i){const t=[],e=[],n=(E,tt,j,Z,ct)=>e.push({minX:E,maxX:tt,minZ:j,maxZ:Z,ceilY:ct}),s=[],o=new Map,r=[],a=new g(new be(900,900),new $t({color:Zi.sand,map:YS(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(E,tt,j,Z)=>{t.push({minX:E-j/2,maxX:E+j/2,minZ:tt-Z/2,maxZ:tt+Z/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:Zi.wall,kind:"generic"},f=(E,tt)=>tt.slot||(tt.h>0&&E.facade?Math.min(tt.h,Zo)*tl:tt.w),x=[],y=[],p=[];Ro.forEach((E,tt)=>{const j=C1[E.id]||u,Z={pl:E,cf:j,w:f(E,j)};j.h>0?(tt%2===0?x:y).push(Z):p.push(Z)});const m=new Map,M=[];let w=0,S=0;function D(E,tt){let Z=-(E.reduce((ct,gt)=>ct+gt.w,0)+h*Math.max(0,E.length-1))/2;w=Math.min(w,Z);for(const ct of E){const gt=Z+ct.w/2,bt=tt===0?-1:1;m.set(ct.pl.id,{x:gt,z:bt*(l+d+(ct.cf.setback||0)+ct.cf.d/2),facing:tt}),Z+=ct.w+h,S=Math.max(S,Z)}}D(x,Math.PI),D(y,0),p.forEach((E,tt)=>{const j=tt%2===0?1:-1;m.set(E.pl.id,{x:-70+tt*42,z:j*(l+d+E.cf.d/2+46),facing:j>0?Math.PI:0})});for(const E of Ro){const tt=C1[E.id]||u,j=m.get(E.id)||{x:E.x*b1,z:E.z*b1,facing:0},Z=j.x,ct=j.z,gt=j.facing,bt=Math.cos(gt),U=Math.sin(gt),T=(ot,Rt)=>({x:Z+ot*bt+Rt*U,z:ct-ot*U+Rt*bt}),G=new qt;if(G.position.set(Z,.12,ct),G.rotation.y=gt,i.add(G),E.id==="villa"){qS({group:G,addCollider:c,toWorld:T,addInterior:n}),M.push({x:Z,side:Math.sign(ct)||1,gap:17.5}),M.push({x:Z,side:-(Math.sign(ct)||1),gap:6.5});const ot=T(0,22.5);o.set(E.id,{place:E,center:{x:Z,z:ct},entrance:{x:ot.x,z:ot.z},group:G});continue}const ut=tt.w+6,yt=tt.d+6,_t=M1().clone();_t.needsUpdate=!0,_t.wrapS=_t.wrapT=Ze,_t.repeat.set(ut/2,yt/4);const Ht=new g(new N(ut,.12,yt),new $t({color:13349778,map:_t,roughness:1}));Ht.position.set(Z,.06,ct),i.add(Ht),s.push({minX:Z-ut/2,maxX:Z+ut/2,minZ:ct-yt/2,maxZ:ct+yt/2,h:.12});const Bt=new g(new N(ut+.4,.18,yt+.4),He(12889734));Bt.position.set(Z,.09,ct),Bt.renderOrder=-1,i.add(Bt);const mt=tt.d,fe=E.facade?A1[E.id]:null,It=fe?E1*T1:0,wt=fe?Math.max(1,Math.min(3,Math.round((tt.h-Zo)/It))):0,ft=fe?Zo+wt*It+.5:tt.h;ft>0&&M.push({x:Z,side:Math.sign(ct)||1});const Pt=ft>0&&E.facade?Va("/emy-world-3d/"+E.facade):null,At=fe?Va("/emy-world-3d/art/storeys/g_"+E.id+".webp"):null,Jt=E.facade?KS[E.id]:null,Wt=Jt?Va("/emy-world-3d/art/storeys/"+Jt+".webp"):null,pe=Zo*(tt.band||1),$=Pt?Math.min(ft,pe):0,Lt=$*tl,Q=tt.slot||(Pt?Lt:tt.w);if(Pt&&(Pt.wrapS=Pt.wrapT=li,Pt.repeat.set(1,1-fl-jo),Pt.offset.set(0,jo)),ft>0){if(Pt){const ot=x0().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=Ze,ot.repeat.set(Math.max(1,mt/9),Math.max(1,ft/9));const Rt=$S[E.id]||15786178,Zt=[0,.16,.3,.09,.22][E.id.length%5],le=new ie(Rt).lerp(new ie(8019778),Zt).getHex(),ee=le,de=new $t({color:le,map:ot,roughness:.95}),cn=He(10125148),tn=new g(new N(Q,ft,mt),[de,de,cn,de,de,de]);tn.position.y=ft/2,tn.castShadow=!0,tn.receiveShadow=!0,G.add(tn);const Yn=new g(new be(Lt,$),new Nt({map:Pt,toneMapped:!1}));Yn.position.set(0,$/2,mt/2+.01),G.add(Yn),[-1,1].forEach(Pe=>{for(let Ie=.7;Ie<ft-.3;Ie+=1.3){const Be=ce(.28,1.05,.3,14271131);Be.position.set(Pe*(Q/2-.04),Ie,mt/2-.15),G.add(Be)}});const qe=ce(Q+.2,.8,mt+.2,new ie(le).multiplyScalar(.82).getHex());qe.position.y=.4,G.add(qe),[-1,1].forEach(Pe=>{const Ie=ce(.32,.3,mt+.34,ee);Ie.position.set(Pe*(Q/2+.05),ft-.15,0),G.add(Ie)});const ln=ft>12?5:4,zn=Math.max(2,Math.round(mt/2.7)),Gi=14996142,Ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Pe=>{for(let Le=0;Le<ln;Le++){const I=2.4+Le*((ft-3.4)/Math.max(1,ln-1));for(let V=0;V<zn;V++){const K=-mt/2+mt/(zn+1)*(V+1),it=(Le*3+V)%5,Y=ce(.12,1.66,1.26,Gi);Y.position.set(Pe*(Q/2+.06),I,K),G.add(Y);const Mt=new $t({map:S1(it===0?"shutters":it===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Vt=new g(new N(.08,1.4,1),Mt);Vt.position.set(Pe*(Q/2+.035),I,K),G.add(Vt);const Kt=ce(.34,.12,1.42,14206108);if(Kt.position.set(Pe*(Q/2+.1),I-.9,K),G.add(Kt),it===2||it===3){const jt=Ve[(Le+V)%Ve.length];[-1,1].forEach(ae=>{const ue=ce(.07,1.4,.44,jt);ue.position.set(Pe*(Q/2+.1),I,K+ae*.42),G.add(ue)})}if(it===4){const jt=ce(.4,.42,.66,14078922);jt.position.set(Pe*(Q/2+.26),I-.58,K),G.add(jt);const ae=ce(.03,.34,.58,9407620);ae.position.set(Pe*(Q/2+.47),I-.58,K),G.add(ae)}}}const Ie=new g(new et(.07,.07,ft,6),He(9274488));Ie.position.set(Pe*(Q/2+.1),ft/2,mt/2-.3),G.add(Ie);const Be=ce(.02,2.2+ft%1.7,1.5,7034176,{transparent:!0,opacity:.1});Be.position.set(Pe*(Q/2+.02),1.2,-mt/2+1.6),G.add(Be)}),At){const Pe=It*.8,Ie=Math.min(1,Lt/Pe);for(let Be=0;Be<wt;Be++){const Le=Be===0?At:At.clone();Le.needsUpdate=!0,Le.wrapS=Le.wrapT=li;const I=Be%2===1;Le.repeat.set(I?-Ie:Ie,1),Le.offset.set(I?(1+Ie)/2:(1-Ie)/2,0);const V=new g(new be(Lt,It),new Nt({map:Le,toneMapped:!1}));V.position.set(0,$+It*(Be+.5),mt/2+.012+Be*.002),G.add(V)}}if(!At&&ft>$+1.4){const Pe=Math.max(2,Math.round(Q/2.2));for(let Ie=$+1.5;Ie+1.2<ft;Ie+=3)for(let Be=0;Be<Pe;Be++){const Le=-Q/2+Q/(Pe+1)*(Be+1),I=(Math.round(Ie)+Be)%3===1?"shutters":"plain",V=S1(I),K=new $t({map:V,roughness:.55,metalness:.05}),it=new g(new N(1.15,1.55,.1),K);it.position.set(Le,Ie,mt/2+.05),G.add(it);const Y=ce(1.35,.12,.3,15258798);Y.position.set(Le,Ie-.84,mt/2+.09),G.add(Y)}}if(Wt){Wt.wrapS=Wt.wrapT=li;const Pe=JS-R1;Wt.repeat.set(1,Pe),Wt.offset.set(0,R1);const Ie=1.5/Pe,Be=Lt/Ie,Le=new g(new be(Lt,Be),new $t({map:Wt,color:ZS[E.id]||16777215,roughness:1,metalness:0}));Le.position.set(0,ft-.1+Be/2,mt/2+.02),G.add(Le)}const Dn=ce(Q-.24,.25,mt-.24,9137997);Dn.position.y=ft+.45,G.add(Dn);const Oe=ce(Lt+1.2,.3,1.6,14469540);Oe.position.set(0,.15,mt/2+.7),G.add(Oe);const ti=ce(Lt+1.2,.06,1.65,9270096);ti.position.set(0,.03,mt/2+.7),G.add(ti)}else{const ot=x0().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=Ze,ot.repeat.set(Math.max(1,Q/9),Math.max(1,ft/9));const Rt=new $t({color:tt.color,map:ot,roughness:.95}),Zt=new g(new N(Q,ft,mt),Rt);Zt.position.y=ft/2,Zt.castShadow=!0,Zt.receiveShadow=!0,G.add(Zt);const le=ce(Q+.6,.5,mt+.6,15984328);le.position.y=ft+.2,G.add(le);const ee=[...E.id].reduce((de,cn)=>de+cn.charCodeAt(0),7);HS(G,{w:Q,h:ft,d:mt,kind:tt.kind,seed:ee,mat:He})}c(Z,ct,Q,mt)}if(ft===0&&E.facade){const ot=Zo,Rt=5,Zt=Zo*tl,le=Va("/emy-world-3d/"+E.facade);le.wrapS=le.wrapT=li,le.repeat.set(.94,1-fl-jo),le.offset.set(.03,jo);const ee=ct>0?Math.PI:0,de=new qt;de.position.set(Z,.12,ct-Math.sign(ct)*(mt/2+3.2)),de.rotation.y=ee,i.add(de);const cn=x0().clone();cn.needsUpdate=!0,cn.wrapS=cn.wrapT=Ze,cn.repeat.set(Math.max(1,Rt/9),Math.max(1,ot/9));const tn=new $t({color:15786178,map:cn,roughness:.95}),Yn=He(10125148),qe=new g(new N(Zt,ot,Rt),[tn,tn,Yn,tn,tn,tn]);qe.position.y=ot/2,qe.castShadow=!0,qe.receiveShadow=!0,de.add(qe);const ln=new g(new be(Zt*1.16,ot*1.16),new Nt({map:le,toneMapped:!1}));ln.position.set(0,ot/2,Rt/2+.01),de.add(ln),[-1,1].forEach(Be=>{for(let Le=.7;Le<ot-.3;Le+=1.3){const I=ce(.26,1.05,.28,14271131);I.position.set(Be*(Zt/2-.04),Le,Rt/2-.14),de.add(I)}});const zn=ce(Zt+.1,.16,Rt+.1,14271648);zn.position.y=ot+.08,de.add(zn);const Gi=ce(Zt+.06,.18,Rt+.06,9137997);Gi.position.y=ot+.25,de.add(Gi);const Ve=ce(Zt+.5,.16,1,14469540);Ve.position.set(0,.08,Rt/2+.5),de.add(Ve);const Dn=1.15,Oe=2.15,ti=14205856,Pe=ce(Dn,Oe,.26,2365970);Pe.position.set(0,Oe/2,Rt/2+.02),de.add(Pe),[-1,1].forEach(Be=>{const Le=ce(.14,Oe+.12,.34,ti);Le.position.set(Be*(Dn/2+.07),(Oe+.12)/2,Rt/2+.05),de.add(Le)});const Ie=ce(Dn+.42,.2,.38,ti);Ie.position.set(0,Oe+.22,Rt/2+.05),de.add(Ie),c(de.position.x,de.position.z,Zt,Rt)}if(!Pt){const ot=Math.min(Q*.2,2.6),Rt=P1(E.name,ot,ot*.26);Rt.position.set(0,ft>0?Math.min(ft*.62,ft-1.6):2.2,mt/2+.22),G.add(Rt);const Zt=ce(ot+.3,ot*.26+.3,.12,Zi.ink);Zt.position.set(0,Rt.position.y,mt/2+.06),G.add(Zt),ft===0&&[-1,1].forEach(le=>{const ee=ce(.1,Rt.position.y,.1,9071172);ee.position.set(le*(ot/2-.08),Rt.position.y/2,mt/2+.2),G.add(ee)})}if(!Pt||tt.kind==="villa")switch(tt.kind){case"cinema":{const ot=ce(Q*.8,2.2,1.2,Zi.ink);ot.position.set(0,3.4,mt/2+.7),G.add(ot);const Rt=P1(E.name,Math.min(Q*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Rt.position.set(0,3.4,mt/2+1.32),G.add(Rt);for(let le=0;le<4;le++){const ee=ce(Q*.16,.12,1.6,le%2?Zi.cream:Zi.rose);ee.position.set(-Q*.28+le*Q*.19,2.1,mt/2+1),G.add(ee)}const Zt=ce(3.4,2.4,.2,3811908);Zt.position.set(0,1.2,mt/2+.08),G.add(Zt);break}case"museum":{for(let ot=0;ot<4;ot++){const Rt=ce(Q*.9-ot*1.6,.3,1.4,15786950);Rt.position.set(0,.15+ot*.3,mt/2+1.6-ot*1.2),G.add(Rt)}for(let ot=0;ot<6;ot++){const Rt=new g(new et(.45,.5,ft*.8,10),He(15918794));Rt.position.set(-Q*.36+ot*(Q*.72)/5,ft*.4,mt/2+.9),G.add(Rt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Rt,Zt],le)=>{const ee=new g(new Pn(Rt,Zt,4),He(14469020));ee.rotation.y=Math.PI/4,ee.position.set(-12+le*13,Zt/2,-4+le*3),G.add(ee)});break}case"mosque":{const ot=new g(new Yt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),He(15326400));ot.position.set(0,ft,0),G.add(ot);const Rt=new g(new Pn(.25,1.6,8),He(Zi.gold));Rt.position.set(0,ft+4.7,0),G.add(Rt),[-1,1].forEach(Zt=>{const le=new g(new et(.55,.75,16,8),He(15524036));le.position.set(Zt*(Q/2+1.2),8,mt/2-1),G.add(le);const ee=new g(new Pn(.8,1.8,8),He(Zi.gold));ee.position.set(Zt*(Q/2+1.2),16.8,mt/2-1),G.add(ee)});break}case"arches":{for(let ot=0;ot<5;ot++){const Rt=ce(1,ft*.7,1,15918794);Rt.position.set(-Q*.36+ot*(Q*.72)/4,ft*.35,mt/2+1),G.add(Rt)}break}case"cairoTower":{const ot=new g(new et(2.2,3.2,40,12),He(15129021));ot.position.y=20,G.add(ot);const Rt=new g(new et(4.4,3.4,3.2,12),He(15787208));Rt.position.y=33,G.add(Rt);const Zt=new g(new et(.6,1.2,8,8),He(Zi.gold));Zt.position.y=39,G.add(Zt);break}case"warehouse":{for(let ot=0;ot<3;ot++){const Rt=new g(new et(.55,.55,1.2,10),He([14048384,7317718,16767370][ot]));Rt.position.set(-3+ot*2.2,.6,mt/2+2.2),G.add(Rt)}break}case"villa":{const ot=tt.setback||0,Rt=mt/2+ot,Zt=14207400,le=15260864,ee=1.15,de=ce(Q-.8,.12,ot-.6,Zt);de.position.set(0,.06,mt/2+ot/2),G.add(de);const cn=ce(3.2,.14,ot-.4,le);cn.position.set(0,.08,mt/2+ot/2),G.add(cn);const tn=2.4,Yn=(Q-2*tn)/2;[-1,1].forEach(Ve=>{const Dn=ce(Yn,ee,.45,le);Dn.position.set(Ve*(tn+Yn/2),ee/2,Rt-.3),G.add(Dn);const Oe=ce(Yn+.16,.14,.62,14470575);Oe.position.set(Ve*(tn+Yn/2),ee+.07,Rt-.3),G.add(Oe);const ti=T(Ve*(tn+Yn/2),Rt-.3);c(ti.x,ti.z,Yn,.5);const Pe=ce(.9,2.7,.9,le);Pe.position.set(Ve*tn,1.35,Rt-.3),G.add(Pe);const Ie=ce(1.1,.16,1.1,14470575);Ie.position.set(Ve*tn,2.76,Rt-.3),G.add(Ie);const Be=new g(new Yt(.22,10,8),He(15128762));Be.position.set(Ve*tn,3,Rt-.3),G.add(Be);const Le=T(Ve*tn,Rt-.3);c(Le.x,Le.z,1,1);const I=new qt;I.position.set(Ve*tn,0,Rt-.35),I.rotation.y=Ve*1.15;for(let Y=0;Y<5;Y++){const Mt=ce(.05,2.1,.05,2828848);Mt.position.set(Ve*(.25+Y*.32),1.1,0),I.add(Mt)}[.25,2.05].forEach(Y=>{const Mt=ce(1.7,.06,.05,2828848);Mt.position.set(Ve*1.05,Y,0),I.add(Mt)}),G.add(I);const V=ce(.45,1.7,ot,le);V.position.set(Ve*(Q/2-.25),.85,mt/2+ot/2),G.add(V);const K=ce(.6,.14,ot,14470575);K.position.set(Ve*(Q/2-.25),1.75,mt/2+ot/2),G.add(K);const it=T(Ve*(Q/2-.25),mt/2+ot/2);c(it.x,it.z,.55,ot)});const qe=new qt;qe.position.set(6.6,0,mt/2+ot*.55);const ln=ce(6.2,.1,4,6271186,{roughness:.15,metalness:.15});ln.position.y=.05,qe.add(ln),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Ve,Dn,Oe,ti])=>{const Pe=ce(Oe,.34,ti,14997434);Pe.position.set(Ve,.17,Dn),qe.add(Pe)}),G.add(qe);const zn=T(6.6,mt/2+ot*.55);c(zn.x,zn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Ve,Dn])=>{const Oe=T(Ve,mt/2+ot*Dn);St(Oe.x,Oe.z,5)});const Gi=new g(new Yt(.18,10,8),He(16769968,{emissive:16757575,emissiveIntensity:1.2}));Gi.position.set(2.6,2.9,mt/2+.3),G.add(Gi);break}case"cafe":{const ot=ce(Q*.9,.2,2.4,Zi.rose);ot.position.set(0,3.2,mt/2+1.1),G.add(ot);for(let Rt=0;Rt<3;Rt++){const Zt=new g(new et(.55,.55,.1,12),He(16182488));Zt.position.set(-3.2+Rt*3.2,.85,mt/2+2.6),G.add(Zt);const le=new g(new et(.08,.08,.85,6),He(7034176));le.position.set(-3.2+Rt*3.2,.42,mt/2+2.6),G.add(le)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const ot=He(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Rt,Zt,le,ee])=>{const de=new g(new N(le||.4,1.2,ee||.4),ot);de.position.set(Rt,.6,Zt),G.add(de)});break}case"gas":{const ot=ce(12,.5,8,15918794);ot.position.set(0,4.6,0),G.add(ot),[-3,3].forEach(Rt=>{const Zt=ce(.9,1.8,.6,14048384);Zt.position.set(Rt,.9,0),G.add(Zt)});break}case"garden":{const ot=new g(new In(2.6,.25,6,16,Math.PI),He(Zi.rose));ot.position.set(0,2.6,0),G.add(ot);for(let Rt=0;Rt<4;Rt++){const Zt=ce(.8,.1,.8,16182488);Zt.position.set(-6+Rt*4,.55,5),G.add(Zt)}break}case"hall":{const ot=new g(new et(6,6,Q*.9,16,1,!0,0,Math.PI),He(15260864,{side:Ee}));ot.rotation.z=Math.PI/2,ot.position.set(0,ft*.8,0),G.add(ot);break}}const ht=T(0,mt/2+2.5),Et={x:ht.x,z:ht.z};o.set(E.id,{place:E,center:{x:Z,z:ct},entrance:Et,group:G})}const C=S-w+26+54*2,O=(w+S)/2,P=M1().clone();P.needsUpdate=!0,P.wrapS=P.wrapT=Ze,P.repeat.set(C/4,l*2/4);const _=new g(new N(C,.12,l*2),new $t({color:10129539,map:P,roughness:1}));_.position.set(O,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:O-C/2,maxX:O+C/2,minZ:-l,maxZ:l,h:.06});const v=1.15;[-1,1].forEach(E=>{const tt=[];for(let ct=O-C/2;ct<O+C/2;ct+=v+.06){const gt=new N(v,.2,.36);gt.translate(ct+v/2,.1,E*(l+.18)),tt.push(gt)}const j=Al(tt,!1),Z=new g(j,He(13616038));Z.receiveShadow=!0,Z.castShadow=!0,i.add(Z)});const F=new Map;function L(E,tt,j,Z){const ct=E.uuid+"|"+tt+"|"+j+"|"+Z;let gt=F.get(ct);return gt||(gt=E.clone(),gt.needsUpdate=!0,gt.wrapS=Ze,gt.wrapT=li,gt.repeat.set(tt,j),gt.offset.set(0,Z),F.set(ct,gt)),gt}const B=new Map;function H(E,tt){let j=B.get(E);j||(j={done:!1,subs:[],tex:null},B.set(E,j),Va(E,Z=>{j.tex=Z,j.done=!0,j.subs.forEach(ct=>ct(Z)),j.subs.length=0})),j.done?tt(j.tex):j.subs.push(tt)}const k=Ro.filter(E=>E.facade&&A1[E.id]);[1,-1].forEach(E=>{let tt=E>0?S+h:w-h;for(let j=0;j<15;j++){const Z=8+j*7%6,ct=8+j*5%9+j%4*2,gt=10+j*3%5;[-1,1].forEach(bt=>{const U=tt+E*Z/2,T=bt*(l+d+gt/2+j%3*1.4),G=new qt;G.position.set(U,.12,T),G.rotation.y=bt>0?Math.PI:0,i.add(G);const ut=k[(j*5+(bt>0?3:0)+(E>0?7:0))%k.length],yt="/emy-world-3d/"+ut.facade,_t="/emy-world-3d/art/storeys/g_"+ut.id+".webp",Ht=[16777215,16182492,15391942,16643302,15720909,15918290],Bt=Ht[(j+(bt>0?2:0)+(E>0?4:0))%Ht.length],mt=Math.min(Zo,Math.max(2.6,ct-2.2)),fe=E1*T1,It=Math.max(1,Math.min(3,Math.round((ct-mt)/fe))),wt=It*fe,ft=mt+wt,Pt=mt*tl,At=He(10125148),Jt=[{i:0,w:gt},{i:1,w:gt},{i:4,w:Z},{i:5,w:Z}],Wt=[At,At,At,At,At,At],pe=[At,At,At,At,At,At];Jt.forEach(Q=>{Wt[Q.i]=new Nt({color:Bt,toneMapped:!1}),pe[Q.i]=new Nt({color:Bt,toneMapped:!1})});const $=new g(new N(Z,mt,gt),Wt);if($.position.y=mt/2,G.add($),wt>.4){const Q=new g(new N(Z,wt,gt),pe);Q.position.y=mt+wt/2,G.add(Q)}H(yt,Q=>{Jt.forEach(ht=>{const Et=Wt[ht.i];Et.map=L(Q,Math.max(1,Math.round(ht.w/Pt)),1-fl-jo,jo),Et.needsUpdate=!0})}),H(_t,Q=>{Jt.forEach(ht=>{const Et=pe[ht.i];Et.map=L(Q,Math.max(1,Math.round(ht.w/(fe*.8))),It,0),Et.needsUpdate=!0})});const Lt=ce(Z+.4,.42,gt+.4,11047290);Lt.position.set(U,ft+.21,T),i.add(Lt),c(U,T,Z,gt)}),tt+=E*(Z+h)}});const J=9071172,X=7032625;function at(E,tt,j=.62,Z=0){const ct=new qt,gt=ce(j,j,j,J);gt.position.y=j/2,ct.add(gt),[-1,1].forEach(U=>{const T=ce(j*.08,j*.9,j*1.02,X);T.position.set(U*j*.32,j/2,0),ct.add(T)});const bt=ce(j*1.02,j*.08,j*1.02,X);return bt.position.y=j*.96,ct.add(bt),ct.position.set(E,.12,tt),ct.rotation.y=Z,i.add(ct),c(E,tt,j,j),ct}function pt(E,tt,j){const Z=new qt,ct=ce(1.7,.09,.46,J);ct.position.y=.45,Z.add(ct);const gt=ce(1.7,.42,.08,J);return gt.position.set(0,.72,-.19),Z.add(gt),[-.72,.72].forEach(bt=>{const U=ce(.1,.45,.42,X);U.position.set(bt,.22,0),Z.add(U)}),Z.position.set(E,.12,tt),Z.rotation.y=j,i.add(Z),c(E,tt,1.7,.6),Z}function rt(E,tt,j){const Z=new qt,ct=ce(2,.16,1.1,J);ct.position.y=.78,Z.add(ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([bt,U])=>{const T=ce(.08,.34,.08,X);T.position.set(bt*.92,.98,U*.48),Z.add(T)}),[-.72,.72].forEach(bt=>{const U=new g(new et(.42,.42,.1,14),He(4863268));U.rotation.z=Math.PI/2,U.position.set(bt,.42,.6),Z.add(U)});const gt=ce(.08,.08,1.5,X);return gt.position.set(0,.62,-1.2),gt.rotation.x=-.16,Z.add(gt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([bt,U],T)=>{const G=new g(new Yt(.24,10,8),He(T%2?13215864:14205850));G.scale.set(1,.8,.9),G.position.set(bt,.98,U),Z.add(G)}),Z.position.set(E,.12,tt),Z.rotation.y=j,i.add(Z),c(E,tt,2,1.2),Z}function St(E,tt,j=4.4){const Z=new qt,ct=new g(new et(.13,.2,j*.55,8),He(8018490));ct.position.y=j*.28,Z.add(ct);const gt=He(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([bt,U,T,G])=>{const ut=new g(new Yt(1*G,10,8),gt);ut.position.set(bt,j*U,T),ut.scale.set(1.1,.9,1.1),Z.add(ut)}),Z.position.set(E,.12,tt),i.add(Z),c(E,tt,.5,.5),Z}const zt=(E,tt,j=2.4)=>{let Z=E;for(let ct=0;ct<12;ct++){const gt=M.find(bt=>bt.side===tt&&Math.abs(bt.x-Z)<(bt.gap||j));if(!gt)break;Z=gt.x+(gt.gap||j)}return Z},lt=14,xt=Math.ceil((O-C/2+6)/lt)*lt;for(let E=xt;E<O+C/2-6;E+=lt)[-1,1].forEach(tt=>{const j=eb(),Z=tt*(l+.75);j.position.set(zt(E+(tt>0?0:lt/2),tt),.12,Z),i.add(j),c(j.position.x,Z,.5,.5)});for(let E=xt-5;E<O+C/2-8;E+=27)[-1,1].forEach(tt=>{const j=tb(5.2),Z=tt*(l+.9);j.position.set(zt(E+(tt>0?9:0),tt),.12,Z),i.add(j),c(j.position.x,Z,.6,.6)});const Dt=l+1,Ft=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[E,tt,j,Z]of Ft){const ct=j*Dt,gt=zt(tt,j);E==="crate"?at(gt,ct,.6,Z):E==="bench"?pt(gt,ct,j>0?Math.PI:0):E==="cart"?rt(gt,ct,j>0?Math.PI:0):St(gt,ct,Z)}const te=(E,tt)=>{let j=0;for(const Z of s)E>Z.minX&&E<Z.maxX&&tt>Z.minZ&&tt<Z.maxZ&&(j=Math.max(j,Z.h));return j};i.updateMatrixWorld(!0);const Qt=new Map;i.traverse(E=>{if(!E.isMesh||!E.geometry||E.userData.dynamic)return;const tt=E.material;if(!tt||Array.isArray(tt)||tt.transparent||tt.uniforms||tt.map||!E.geometry.getAttribute("uv")||!E.geometry.getAttribute("normal"))return;Qt.has(tt.uuid)||Qt.set(tt.uuid,{mat:tt,geos:[],meshes:[]});const j=Qt.get(tt.uuid),Z=E.geometry.clone();Z.applyMatrix4(E.matrixWorld),j.geos.push(Z),j.meshes.push(E)});let Ct=0,Ut=0;Qt.forEach(({mat:E,geos:tt,meshes:j})=>{if(tt.length<2){tt.forEach(gt=>gt.dispose());return}const Z=Al(tt,!1);if(!Z){tt.forEach(gt=>gt.dispose());return}tt.forEach(gt=>gt.dispose());const ct=new g(Z,E);ct.castShadow=!0,ct.receiveShadow=!0,ct.name="merged-static",i.add(ct),j.forEach(gt=>{gt.parent&&gt.parent.remove(gt)}),Ct+=j.length,Ut+=j.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Ut};const dt=E=>r.forEach(tt=>tt(E));return pl===0&&Vh(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:te,update:dt,ready:QS}}const I1={skin:15779488,hair:7161134};function Zn(i,t={}){return new $t({color:i,roughness:.85,metalness:0,...t})}function ib(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new nn(t);return o.wrapS=o.wrapT=Ze,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Hs(i,t,e,n,s){const o=new qt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Vn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function D2(i={}){const{height:t=1,skin:e=I1.skin,hair:n=I1.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new qt,h=new qt;h.name="body",d.add(h);const u=Zn(e,{roughness:.72}),f=Zn(n,{roughness:.9}),x=ib(3),y=Zn(s,{roughness:.92,map:x}),p=Zn(o,{roughness:.92,map:x}),m=Zn(r,{roughness:.6}),M=Zn(new ie(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),w=Zn(new ie(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),S=Hs(h,"hips",0,.62,0),D=Hs(S,"torso",0,0,0),A=new g(new et(.08,.076,.12,16),y);A.position.y=.06,D.add(A);const C=new g(new et(.104,.08,.19,16),y);C.position.y=.195,C.scale.set(1,1,.7),D.add(C);for(const wt of[1,-1]){const ft=new g(new Yt(.03,12,10),y);ft.position.set(.088*wt,.262,0),ft.scale.set(1.1,.75,.85),D.add(ft)}const O=new g(new et(.04,.055,.045,14),y);O.position.y=.286,D.add(O);const P=new g(new In(.041,.007,6,16),M);P.position.y=.306,P.rotation.x=Math.PI/2,D.add(P);const _=new g(new N(.012,.1,.008),M);_.position.set(0,.225,.07),D.add(_);const v=Zn(3090982,{roughness:.4});for(let wt=0;wt<3;wt++){const ft=new g(new Yt(.0055,10,8),v);ft.position.set(0,.19+wt*.033,.075),ft.scale.set(1,1,.55),D.add(ft)}const F=new g(new et(.085,.082,.026,16),M);if(F.position.y=.004,D.add(F),c){const wt=new et(.084,.168,.27,40,6,!0),ft=wt.attributes.position;for(let Wt=0;Wt<ft.count;Wt++){const pe=ft.getX(Wt),$=ft.getY(Wt),Lt=ft.getZ(Wt),Q=Math.atan2(Lt,pe),ht=(.135-$)/.27,Et=1+.045*Math.sin(Q*11)*ht+.02*Math.sin(Q*23)*ht;ft.setX(Wt,pe*Et),ft.setZ(Wt,Lt*Et),ft.setY(Wt,$-.012*ht*ht)}wt.computeVertexNormals();const Pt=new g(wt,p);Pt.position.y=-.115,Pt.material.side=Ee,S.add(Pt);const At=new g(new et(.099,.096,.04,28),w);At.position.y=.014,S.add(At);const Jt=new g(new In(.169,.006,6,28),w);Jt.rotation.x=Math.PI/2,Jt.position.y=-.252,S.add(Jt)}else{const wt=new g(new et(.079,.098,.17,14),p);wt.position.y=-.072,S.add(wt)}const L=Hs(D,"neck",0,.3,0);Vn(L,new et(.026,.03,.055,10),u,.018);const B=Hs(L,"head",0,.055,0),H=.075,k=H*.9;Vn(B,new Yt(H,22,18),u,k).scale.set(.9,1.06,.94);const X=Math.PI/2,at=1.5,pt=new g(new Yt(H*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);pt.position.y=k+.001,pt.scale.set(.94,1.06,.97),B.add(pt);const rt=new g(new Yt(H*1.045,30,20,X+at/2,Math.PI*2-at,Math.PI*.26,Math.PI*.2),f);rt.position.y=k+.001,rt.scale.set(.94,1.06,.97),B.add(rt);const St=new g(new Yt(H*1.045,30,20,X+at/2,Math.PI*2-at,Math.PI*.4,Math.PI*.46),f);St.position.y=k,St.scale.set(.94,1.06,.97),B.add(St);const zt=new g(new Yt(H*.86,26,16),f);zt.position.set(0,k+.029,.02),zt.scale.set(1.06,.4,1),zt.rotation.x=-.22,B.add(zt);for(const wt of[1,-1]){const ft=new g(new Yt(.016,8,6),u);ft.position.set(.07*wt,k-.004,-.004),ft.scale.set(.5,1,.8),B.add(ft)}if(c){const wt=Math.PI*(.72+l*2.2),ft=new g(new Yt(H*.99,30,24,X+at/2,Math.PI*2-at,0,wt),f);ft.position.set(0,k-.004,-.01),ft.scale.set(1,1.42,1.03),ft.material.side=Ee,B.add(ft)}const lt=(wt,ft)=>{const Pt=wt/.0675,At=(ft-k)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Pt*Pt-At*At))},xt=Zn(16183783,{roughness:.26}),Dt=Zn(4861724,{roughness:.22}),Ft=Zn(1707784,{roughness:.18}),te=Zn(16776696,{roughness:.08}),Qt=Zn(2824720,{roughness:.5}),Ct=Zn(new ie(e).multiplyScalar(.9).getHex(),{roughness:.6}),Ut=Zn(new ie(e).multiplyScalar(.46).getHex(),{roughness:.65}),dt=Zn(new ie(e).multiplyScalar(.84).getHex(),{roughness:.8}),E=k+.009,tt=.027;for(const wt of[1,-1]){const ft=tt*wt,Pt=lt(tt,E)-.0075;Vn(B,new Yt(.0185,14,10),dt,E+.001,ft,Pt-.006).scale.set(1.05,.86,.5),Vn(B,new Yt(.0155,16,12),xt,E,ft,Pt).scale.set(1,.86,.56),Vn(B,new Yt(.009,14,12),Dt,E-4e-4,ft,Pt+.0145).scale.set(1,1,.35),Vn(B,new Yt(.005,12,10),Ft,E-4e-4,ft,Pt+.017).scale.set(1,1,.3),Vn(B,new Yt(.0022,8,8),te,E+.004,ft-.003,Pt+.0182).scale.set(1,1,.6);const Lt=Vn(B,new Yt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,E+.0016,ft,Pt+.0012);Lt.scale.set(1.08,.92,.74),Lt.rotation.x=-.44,Vn(B,new Yt(.0135,12,10),dt,E+.0135,ft,Pt+.002).scale.set(1.15,.34,.42);const ht=Vn(B,new In(.0138,.0019,5,14,Math.PI*.95),Qt,E+.0092,ft,Pt+.0062);ht.rotation.z=Math.PI*.04;const Et=Vn(B,new In(.0114,.0024,5,12,Math.PI*.62),Qt,E+.0182,ft,Pt+.0015);Et.scale.set(1.25,1,.55),Et.rotation.z=Math.PI*.19}const j=lt(0,k+.002);Vn(B,new Bi(.0055,.02,3,8),u,k-.004,0,j-.001).scale.set(.9,1,.8),Vn(B,new Yt(.0066,14,12),u,k-.0155,0,j+.0025).scale.set(1.3,.52,.85),Vn(B,new Yt(.0072,10,8),dt,k-.0225,0,j+.001).scale.set(1.15,.4,.6);const bt=k-.0335,U=lt(0,bt)-.001;Vn(B,new Yt(.0105,14,12),Ct,bt+.0022,0,U+.001).scale.set(1.36,.21,.28),Vn(B,new Yt(.0105,14,12),Ct,bt-.0026,0,U+.0015).scale.set(1.24,.26,.3),Vn(B,new N(.03,.0034,.005),Ut,bt,0,U+.0026);for(const wt of[1,-1])Vn(B,new Yt(.0037,8,8),Ut,bt+.0016,.0148*wt,U+.0015).scale.set(1,.7,.6);function ut(wt){const ft=wt==="L"?1:-1,Pt=Hs(D,`shoulder${wt}`,.086*ft,.252,0);Pt.rotation.z=.13*ft;const At=new g(new Yt(.032,16,12),y);At.position.set(0,.004,0),At.scale.set(1.15,.95,1.05),Pt.add(At);const Jt=new g(new Bi(.028,.085,3,10),y);Jt.position.y=-.062,Pt.add(Jt);const Wt=new g(new et(.0315,.0305,.028,14),M);Wt.position.y=-.114,Pt.add(Wt);const pe=Hs(Pt,`elbow${wt}`,0,-.126,0);pe.rotation.x=.16;const $=new g(new Bi(.0235,.105,3,10),u);$.position.y=-.078,pe.add($);const Lt=new qt;Lt.name=`hand${wt}`,Lt.position.y=-.152;const Q=new g(new Bi(.0195,.03,3,10),u);Q.position.y=-.014,Q.scale.set(1.05,1,.66),Lt.add(Q);for(let Et=0;Et<4;Et++){const ot=new g(new Bi(.0062,.032,2,6),u);ot.position.set(-.0125+Et*.0086,-.05,.001),ot.rotation.z=(Et-1.5)*.06,ot.rotation.x=.1,Lt.add(ot)}const ht=new g(new Bi(.0072,.024,2,6),u);return ht.position.set(.02,-.026,.007),ht.rotation.z=-.95,Lt.add(ht),pe.add(Lt),{shoulder:Pt,elbow:pe}}ut("L"),ut("R");function yt(wt){const ft=wt==="L"?1:-1,Pt=Hs(S,`hip${wt}`,.046*ft,-.02,0),At=new g(new Bi(.04,.2,3,9),c?u:p);if(At.position.y=-.12,Pt.add(At),!c){const Lt=new g(new et(.038,.036,.02,12),w);Lt.position.y=-.255,Pt.add(Lt)}const Jt=Hs(Pt,`knee${wt}`,0,-.28,0),Wt=new g(new Bi(.032,.2,3,9),u);Wt.position.y=-.11,Jt.add(Wt);const pe=Hs(Jt,`ankle${wt}`,0,-.28,0),$=new g(new N(.07,.045,.125),m);return $.position.set(0,-.014,.028),pe.add($),{hip:Pt,knee:Jt,ankle:pe}}if(yt("L"),yt("R"),a){const wt=Zn(a,{roughness:.7}),ft=new N(.036,.36,.018),Pt=new g(ft,wt);Pt.position.set(.046,.148,.061),Pt.rotation.z=-.6,Pt.rotation.x=.04,D.add(Pt);const At=new g(ft,wt);At.position.set(.046,.148,-.061),At.rotation.z=.6,At.rotation.x=-.04,D.add(At);const Jt=new g(new N(.036,.022,.15),wt);Jt.position.set(-.057,.297,0),Jt.rotation.z=.06,D.add(Jt);const Wt=new g(new N(.15,.13,.07),wt);Wt.position.set(.155,-.055,-.015),Wt.rotation.z=-.08,S.add(Wt);const pe=new g(new N(.155,.045,.075),wt);pe.position.set(.155,.008,-.015),pe.rotation.z=-.08,S.add(pe)}const _t=new g(new qn(.34,18),new Nt({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));_t.rotation.x=-Math.PI/2,_t.position.y=.015,d.add(_t),d.scale.setScalar(t);const Ht=new NS(h),Bt=sb(),mt={idle:Ht.clipAction(Bt.idle),walk:Ht.clipAction(Bt.walk),run:Ht.clipAction(Bt.run)};mt.idle.play();let fe="idle";function It(wt,ft=.18){if(fe===wt)return;const Pt=mt[wt];if(!Pt)return;const At=mt[fe];Pt.reset(),Pt.setEffectiveWeight(1),Pt.play(),At&&At.crossFadeTo(Pt,ft,!1),fe=wt}return{root:d,mixer:Ht,actions:mt,play:It,get current(){return fe},shadow:_t}}function ze(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new oc(`${i}.${t}`,e,s)}function sb(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],y=new Ja("walk",.95,[ze("hipL","rotation[x]",t,n),ze("hipR","rotation[x]",t,s),ze("kneeL","rotation[x]",t,o),ze("kneeR","rotation[x]",t,r),ze("ankleL","rotation[x]",t,a),ze("ankleR","rotation[x]",t,c),ze("shoulderL","rotation[x]",t,l),ze("shoulderR","rotation[x]",t,d),ze("elbowL","rotation[x]",t,h),ze("elbowR","rotation[x]",t,u),ze("hips","position[y]",t,f),ze("hips","rotation[z]",t,x),ze("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),ze("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),ze("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new Ja("run",.62,[ze("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),ze("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),ze("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),ze("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),ze("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),ze("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),ze("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),ze("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),ze("hips","position[y]",i,[.6,.65,.6,.65,.6]),ze("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),ze("torso","rotation[z]",i,[.07,0,-.07,0,.07]),ze("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Ja("idle",3.6,[ze("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),ze("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),ze("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:y,run:p,idle:m}}function Vi(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new $t({color:11969670,roughness:.95}),d=new $t({color:9075296,roughness:.95});[-1,1].forEach(O=>{const P=new g(new N(.34,c,.42),d);P.position.set(O*(e/2+.17),c/2,o),i.add(P)});const h=new g(new N(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new $t({color:13812644,roughness:.9});[-1,1].forEach(O=>{const P=new g(new N(.26,c+.3,.16),u);P.position.set(O*(e/2+.55),(c+.3)/2,o+.26),i.add(P)});const f=new g(new N(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const x=new g(new N(a,.2,r+.4),new $t({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const y=new g(new N(e+.3,.06,.24),d);y.position.set(0,.03,o+.1),i.add(y),[-1,1].forEach(O=>{const P=new g(new N(.3,c,r),l);P.position.set(O*(a/2),c/2,o+r/2),i.add(P)});const p=new g(new N(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new N(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const M=Math.min(a-1.2,3),w=new g(new be(M,2.4),new Nt({color:16773327,side:Ee}));w.position.set(0,c*.5,o+r-.22),i.add(w);const S=new g(new N(.06,2.4,.05),u);S.position.set(0,c*.5,o+r-.21),i.add(S);const D=new g(new N(M+.3,.12,.24),d);D.position.set(0,c*.5-1.26,o+r-.3),i.add(D);const A=new g(new N(e+1,4.2,.3),l);A.position.set(0,c+2.1,o+.06),i.add(A);const C=new we(16768168,1.2,11,1.6);C.position.set(0,c*.7,o+r*.55),i.add(C)}const xi=18,Sn=17,bn=6;function Ae(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}let po=null;function ob(){if(po)return po;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return po=new nn(i),po.colorSpace=ve,po.wrapS=po.wrapT=Ze,po.repeat.set(3,3),po}function el(i,t,e){const n=new qt;n.position.set(i,0,t);const s=new g(new N(1.1,1,1.1),Ae(14998472));s.position.y=.5,n.add(s);const o=new g(new N(1.2,.06,1.2),Ae(13352870));o.position.y=1.03,n.add(o);const r=new g(new N(1.04,1,1.04),new $t({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new N(1.08,.05,1.08),Ae(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new N(.62,.02,.62),Ae(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function rb(){const i=new qt,t=new g(new et(.14,.1,.34,12),Ae(11822394));t.position.y=.17,i.add(t);const e=new g(new et(.07,.12,.12,12),Ae(11033138));return e.position.y=.38,i.add(e),i}function ab(){const i=new qt,t=new g(new et(.11,.15,.36,8),Ae(3095108));t.position.y=.18,i.add(t);const e=new g(new Yt(.1,10,8),Ae(3819088));return e.position.y=.42,i.add(e),i}function cb(){const i=new qt,t=new g(new Yt(.16,12,10),Ae(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function lb(){const i=new qt,t=new g(new et(.2,.12,.14,14),Ae(9071162));return t.position.y=.08,i.add(t),i}function L1(i,t,e,n){const s=new qt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new N(.9,1.1,.9),Ae(14208438));o.position.y=.55,s.add(o);const r=new g(new et(.22,.3,1.1,10),Ae(e));r.position.y=1.65,s.add(r);const a=new g(new Yt(.2,12,10),Ae(e));return a.position.y=2.32,s.add(a),s}function db(i){const t=new Ci;t.background=new ie(2760984),t.fog=new ui(2760984,34,70);const e={minX:-xi/2+.6,maxX:xi/2-.6,minZ:-Sn/2+.6,maxZ:Sn/2-.6},n=new g(new N(xi,.2,Sn),new $t({map:ob(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new N(xi,.24,Sn),Ae(7035464));s.position.y=bn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new N(xi,.34,.4),Ae(6048828));Ut.position.set(0,bn-.2,Ct*3.4),t.add(Ut)}for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new N(.4,.3,Sn),Ae(6048828));Ut.position.set(Ct*3.6,bn-.22,0),t.add(Ut)}const o=Ae(12364428),r=Ae(9402974),a=(Ct,Ut,dt,E,tt,j)=>{const Z=new g(new N(Ct,Ut,dt),o);return Z.position.set(E,tt,j),t.add(Z),Z};a(xi,bn,.3,0,bn/2,-Sn/2),a(.3,bn,Sn,-xi/2,bn/2,0),a(.3,bn,Sn,xi/2,bn/2,0);const c=3;[[-10.5/2,0],[(xi/2+c/2)/2,0]].forEach(([Ct])=>{a(xi/2-c/2,bn,.3,Ct,bn/2,Sn/2)});const l=new g(new N(c,bn-2.9,.3),o);l.position.set(0,bn-(bn-2.9)/2,Sn/2),t.add(l),Vi(t,{D:Sn,doorW:3,H:bn}),[[-xi/2+.2,0],[xi/2-.2,0]].forEach(([Ct])=>{const Ut=new g(new N(.12,.5,Sn),r);Ut.position.set(Ct,.25,0),t.add(Ut)});const d=new g(new N(xi,.5,.12),r);d.position.set(0,.25,-Sn/2+.2),t.add(d);const h=new g(new N(xi/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,Sn/2-.2),t.add(h);const u=h.clone();u.position.x=(xi/2+c/2)/2,t.add(u);const f=3.4,x=f*(1200/960),y=.85+x/2;if(i.interior){const Ct=new rc().load("/emy-world-3d/"+i.interior);Ct.colorSpace=ve;const Ut=new g(new be(f,x),new Nt({map:Ct,toneMapped:!1}));Ut.position.set(0,y,-Sn/2+.19),t.add(Ut);const dt=Ae(3811868,{roughness:.6});[[0,x/2+.09,f+.36,.18],[0,-x/2-.09,f+.36,.18]].forEach(([tt,j,Z,ct])=>{const gt=new g(new N(Z,ct,.14),dt);gt.position.set(tt,y+j,-Sn/2+.22),t.add(gt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([tt])=>{const j=new g(new N(.18,x+.36,.14),dt);j.position.set(tt,y,-Sn/2+.22),t.add(j)});const E=new g(new N(.7,.34,.05),Ae(2761504));E.position.set(f/2+.9,1.9,-Sn/2+.18),t.add(E)}t.add(el(-6.4,-4.6,rb())),t.add(el(-6.4,-1.2,ab())),t.add(el(6.4,-4.6,cb())),t.add(el(6.4,-1.2,lb())),t.add(L1(-5.2,3.4,4871520,.5)),t.add(L1(5.2,3.4,5917244,-.5));const p=new qt;p.position.set(0,0,1.6);const m=Ae(7166526),M=Ae(9270344),w=Ae(13214812,{metalness:.45,roughness:.45}),S=new g(new N(1.4,.35,3),m);S.position.y=.18,p.add(S);const D=new g(new N(1.15,.85,2.7),M);D.position.y=.78,p.add(D);const A=new g(new N(1.24,.12,2.8),m);A.position.y=1.27,p.add(A);const C=new g(new N(1.06,.14,2.5),M);C.position.y=1.39,p.add(C),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Ut])=>{const dt=new g(new N(.1,.9,.1),w);dt.position.set(Ct,.8,Ut),p.add(dt)}),[.42,1.08].forEach(Ct=>{const Ut=new g(new N(1.19,.05,2.74),w);Ut.position.set(0,Ct,0),p.add(Ut)});const O=new g(new N(.86,.62,.06),w);O.position.set(0,1.1,-1.36),p.add(O),[-1,1].forEach(Ct=>{const Ut=new g(new N(.07,.03,.03),Ae(1776152));Ut.position.set(Ct*.08,1.16,-1.41),p.add(Ut);const dt=new g(new N(.09,.02,.03),Ae(2375790));dt.position.set(Ct*.08,1.2,-1.41),p.add(dt)});const P=new g(new N(.045,.1,.04),m);P.position.set(0,1.1,-1.41),p.add(P),t.add(p);const _=new qt;_.position.set(0,0,-5.8);const v=new g(new et(.55,.65,1.1,12),Ae(14208438));v.position.y=.55,_.add(v),_.scale.setScalar(1.4);const F=Ae(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),L=Ae(11041826,{metalness:.7,roughness:.4}),B=Ae(2375790,{metalness:.25,roughness:.65}),H=new g(new et(.06,.08,.34,8),L);H.position.set(0,1.24,0),_.add(H);const k=new g(new N(.46,.54,.1),F);k.position.set(0,1.62,0),_.add(k);const J=new g(new N(.54,.26,.16),B);J.position.set(0,1.94,-.02),_.add(J);for(let Ct=0;Ct<4;Ct++){const Ut=new g(new N(.055,.26,.02),L);Ut.position.set(-.19+Ct*.125,1.94,.07),_.add(Ut)}[-1,1].forEach(Ct=>{const Ut=new g(new N(.11,.06,.04),Ae(1776152));Ut.position.set(Ct*.1,1.69,.06),_.add(Ut);const dt=new g(new N(.13,.03,.04),B);dt.position.set(Ct*.1,1.75,.06),_.add(dt)});const X=new g(new N(.07,.14,.07),L);X.position.set(0,1.6,.07),_.add(X);const at=new g(new N(.13,.03,.04),Ae(7031326));at.position.set(0,1.49,.06),_.add(at);const pt=new g(new N(.1,.16,.07),B);pt.position.set(0,1.38,.05),_.add(pt),t.add(_);const rt=Ae(3813416,{metalness:.5,roughness:.5}),St=Ae(8003368);for(let Ct=0;Ct<5;Ct++){const Ut=new g(new et(.05,.06,.95,8),rt);Ut.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Ut);const dt=new g(new Yt(.08,8,6),Ae(13214812,{metalness:.6,roughness:.4}));if(dt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(dt),Ct<4){const E=new g(new et(.03,.03,1.6,6),St);E.rotation.z=Math.PI/2,E.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(E)}}[-1,1].forEach(Ct=>{const Ut=new qt;Ut.position.set(Ct*7.4,0,5.6);const dt=new g(new N(.6,.14,2.4),Ae(7031344));dt.position.y=.46,Ut.add(dt),[-.9,.9].forEach(E=>{const tt=new g(new N(.5,.44,.16),Ae(4862752));tt.position.set(0,.22,E),Ut.add(tt)}),t.add(Ut)});const zt=new Pi(16771532,6969930,1.15);t.add(zt),[-5.2,0,5.2].forEach(Ct=>{const Ut=new we(16769720,26,20,2);Ut.position.set(0,bn-.9,Ct),t.add(Ut);const dt=new g(new et(.42,.3,.16,12),Ae(3813416));dt.position.set(0,bn-.62,Ct),t.add(dt);const E=new g(new Yt(.16,10,8),Ae(16773328,{emissive:16767392,emissiveIntensity:1.8}));E.position.set(0,bn-.78,Ct),t.add(E)});const lt=new gh(16770752,40,12,.62,.7,1.6);lt.position.set(0,bn-.7,-4.6),lt.target.position.set(0,y,-Sn/2),t.add(lt),t.add(lt.target);const xt=new gh(16768160,34,10,.5,.75,1.6);xt.position.set(0,bn-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Dt=new qt;Dt.position.set(0,0,-4);const Ft=new g(new In(1,.07,8,26),Ae(16767370,{emissive:16767370,emissiveIntensity:.5}));Ft.rotation.x=-Math.PI/2,Ft.position.y=.05,Dt.add(Ft),t.add(Dt);let te=0;const Qt=Ct=>{te+=Ct,Ft.scale.setScalar(1+Math.sin(te*3)*.04),_.rotation.y=Math.sin(te*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:Sn/2-1.2,r:1.6},update:Qt}}const ns=18,_n=22,si=8.4;function Vs(i,t={}){return new $t({color:i,roughness:.92,metalness:.02,...t})}let mo=null;function hb(){if(mo)return mo;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return mo=new nn(i),mo.colorSpace=ve,mo.wrapS=mo.wrapT=Ze,mo.repeat.set(2,3),mo}function ub(i){const t=new Ci;t.background=new ie(2759958),t.fog=new ui(2759958,30,60),t.add(new fs(16773336,.85));const e=new Pi(16771528,6965812,.7);t.add(e);const n=new Is(16769712,.55);n.position.set(4,9,6),t.add(n);const s=Vs(13351060),o=Vs(10259050),r=Vs(5913126),a=Vs(13214812,{metalness:.5,roughness:.45}),c=new g(new N(ns,.2,_n),o);c.position.y=-.1,t.add(c);const l=new g(new be(ns-4.6,_n-4),new $t({map:hb(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(H,k,J,X,at,pt)=>{const rt=new g(new N(X,at,pt),s);return rt.position.set(H,k,J),t.add(rt),rt};d(0,si/2,-_n/2,ns,si,.4),d(-ns/2,si/2,0,.4,si,_n),d(ns/2,si/2,0,.4,si,_n);const h=3.4;[-1,1].forEach(H=>{d(H*(ns/2+h/2)/2,si/2,_n/2,ns/2-h/2,si,.4)}),d(0,si-.5,_n/2,h,1,.4),Vi(t,{D:_n,doorW:h,H:si});const u=new g(new N(ns,.3,_n),Vs(9271900));u.position.y=si,t.add(u);for(let H=-4;H<=4;H++){const k=new g(new N(ns-.6,.34,.5),r);k.position.set(0,si-.3,H*2.4),t.add(k)}const f=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(H=>{const k=H*6.4;f.forEach(J=>{const X=new g(new N(.8,x,.8),s);X.position.set(k,x/2,J),t.add(X);const at=new g(new N(1.05,.22,1.05),o);at.position.set(k,x+.11,J),t.add(at)});for(let J=0;J<f.length-1;J++){const X=(f[J+1]-f[J])/2-.4,at=new g(new In(X,.22,8,14,Math.PI),s);at.position.set(k,x+.22,(f[J]+f[J+1])/2),at.rotation.y=Math.PI/2,t.add(at);const pt=new g(new N(.36,.5,X*2+.8),s);pt.position.set(k,x+X+.4,(f[J]+f[J+1])/2),t.add(pt)}});const y=new g(new N(2.2,3.6,.5),Vs(3099196));y.position.set(0,1.8,-_n/2+.3),t.add(y);const p=new g(new qn(1.1,22,0,Math.PI),Vs(3099196));p.position.set(0,3.6,-_n/2+.52),t.add(p);const m=new g(new N(2.4,.18,.7),o);m.position.set(0,.09,-_n/2+.85),t.add(m);const M=new g(new N(.24,3.6,.3),a);M.position.set(-1.2,1.8,-_n/2+.5),t.add(M);const w=M.clone();w.position.x=1.2,t.add(w);const S=new g(new In(1.2,.13,8,16,Math.PI),a);S.position.set(0,3.6,-_n/2+.5),t.add(S);for(let H=0;H<3;H++){const k=new g(new N(1.9,.26,.7),r);k.position.set(3.1,.13+H*.26,-_n/2+1.2+H*.7),t.add(k)}const D=new g(new N(1.9,1.5,1.4),r);D.position.set(3.1,.78+.75,-_n/2+3.4),t.add(D);const A=new $t({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),C=[];[-6,0,6].forEach(H=>{const k=new g(new et(.03,.03,2.2,6),Vs(3025444));k.position.set(0,si-1.1,H),t.add(k);const J=new g(new Yt(.3,12,10),A);J.position.set(0,si-2.5,H),J.scale.set(1,1.25,1),t.add(J);const X=new g(new et(.16,.22,.18,8),Vs(9071162,{metalness:.6,roughness:.4}));X.position.set(0,si-2.18,H),t.add(X),C.push(J)});const O=new we(16761466,1.6,30,1.5);O.position.set(0,si-2.6,0),t.add(O);const P=new we(16766880,1.1,22,1.6);P.position.set(0,3.2,-_n/2+2.2),t.add(P);const _=new qt;_.position.set(0,0,-_n/2+4.2);const v=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.55,side:Ee}));v.rotation.x=-Math.PI/2,v.position.y=.06,_.add(v),t.add(_);const F={minX:-ns/2+.7,maxX:ns/2-.7,minZ:-_n/2+.7,maxZ:_n/2-.7};let L=0;const B=H=>{L+=H,v.scale.setScalar(1+Math.sin(L*2.4)*.05),C.forEach((k,J)=>{k.material.emissiveIntensity=1+Math.sin(L*1.7+J)*.12})};return{scene:t,bounds:F,camDist:10,hotspot:{x:0,z:-_n/2+4.2,r:2.4},door:{x:0,z:_n/2-1.4,r:1.8},update:B}}const Si=15,bi=28,Ei=10;function Yi(i,t={}){return new $t({color:i,roughness:.95,metalness:.02,...t})}let go=null;function fb(){if(go)return go;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return go=new nn(i),go.colorSpace=ve,go.wrapS=go.wrapT=Ze,go.repeat.set(3,2),go}function pb(i){const t=new Ci;t.background=new ie(1905934),t.fog=new ui(1905934,34,62),t.add(new fs(16769976,.8));const e=new Pi(16769200,4863520,.45);t.add(e);const n=new $t({map:fb(),roughness:.95}),s=Yi(11770478),o=Yi(9271376),r=Yi(4866104),a=new g(new N(Si,.2,bi),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const v=new g(new N(Si,.02,.06),o);v.position.set(0,.01,-bi/2+2+_*4),t.add(v)}const c=(_,v,F,L,B,H)=>{const k=new g(new N(L,B,H),n);k.position.set(_,v,F),t.add(k)};c(0,Ei/2,-bi/2,Si,Ei,.6),c(-Si/2,Ei/2,0,.6,Ei,bi),c(Si/2,Ei/2,0,.6,Ei,bi);const l=3.2;[-1,1].forEach(_=>{c(_*(Si/2+l/2)/2,Ei/2,bi/2,Si/2-l/2,Ei,.6)}),c(0,Ei-.6,bi/2,l,1.2,.6);for(let _=0;_<4;_++){const v=_*.5;[-1,1].forEach(F=>{const L=new g(new N(.7,.5,bi-.6),s);L.position.set(F*(Si/2-.35-v),Ei-.25-_*.5,0),t.add(L);const B=new g(new N(.12,.1,bi-.6),o);B.position.set(F*(Si/2-.7-v),Ei-.5-_*.5,0),t.add(B)})}const d=new g(new N(Si-4.4,.4,bi-.6),Yi(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,Ei-2.2,0),t.add(d);const h=new we(16767400,1.1,28,1.4);h.position.set(0,Ei-4.6,2),t.add(h);const u=new g(new qn(2,26),new Nt({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new gh(16773328,2.2,26,.55,.6,1.2);f.position.set(0,Ei-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const x=new $t({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),y=[];[-8,0,8].forEach(_=>{[-1,1].forEach(v=>{const F=new g(new et(.34,.2,.34,10),Yi(7033394,{metalness:.4}));F.position.set(v*5.4,1.1,_),t.add(F);const L=new g(new et(.1,.14,1,8),Yi(5915944));L.position.set(v*5.4,.5,_),t.add(L);const B=new g(new Pn(.2,.5,8),x.clone());B.position.set(v*5.4,1.5,_),t.add(B),y.push(B)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(v=>{const F=new g(new et(.42,.48,5.4,10),s);F.position.set(v*4.4,2.7,_),t.add(F);const L=new g(new N(1.1,.3,1.1),o);L.position.set(v*4.4,.15,_),t.add(L)})}),[-5,5].forEach(_=>{const v=new we(16764820,.9,20,1.5);v.position.set(0,3.2,_),t.add(v)}),[-1,1].forEach(_=>{[-6,2].forEach(v=>{const F=new g(new N(.12,2.4,4.2),Yi(9333564));F.position.set(_*(Si/2-.36),3.2,v),t.add(F);for(let L=0;L<3;L++)for(let B=0;B<7;B++){const H=new g(new N(.06,.16+(L+B)%3*.06,.3),Yi(5125664));H.position.set(_*(Si/2-.42),2.4+L*.62,v-1.6+B*.54),t.add(H)}})});const p=new g(new N(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new N(6.2,.08,7.2),Yi(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const M=new g(new N(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const w=new g(new N(2.02,.18,3.52),Yi(3879724));w.position.set(0,1.5,-10.2),t.add(w);const S=new g(new N(1.96,.1,3.46),Yi(7167820));S.position.set(0,1.42,-10.2),t.add(S),[-2,2].forEach(_=>{const v=new g(new et(.22,.3,.7,10),Yi(14208436));v.position.set(_,.35+.35,-9.4),t.add(v)}),Vi(t,{D:bi,doorW:l,H:7});const D=new qt;D.position.set(0,0,-6.6);const A=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));A.rotation.x=-Math.PI/2,A.position.y=.06,D.add(A),t.add(D);const C={minX:-Si/2+.9,maxX:Si/2-.9,minZ:-bi/2+.9,maxZ:bi/2-.9};let O=0;const P=_=>{O+=_,A.scale.setScalar(1+Math.sin(O*2.6)*.05),y.forEach((v,F)=>{v.scale.set(1,1+Math.sin(O*6+F)*.12,1),v.material.emissiveIntensity=1.2+Math.sin(O*7+F*2)*.25})};return{scene:t,bounds:C,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:bi/2-1.6,r:1.8},update:P}}const Ni=17,xn=21,is=8.5;function ss(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}function mb(i){const t=new Ci;t.background=new ie(2828838),t.fog=new ui(2828838,34,60),t.add(new fs(16774109,.85));const e=new Pi(16777215,6971472,.55);t.add(e);const n=new Is(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=ss(14274488),o=ss(8016434),r=ss(6044706),a=ss(10126436),c=new g(new N(Ni,.2,xn),a);c.position.y=-.1,t.add(c);const l=(P,_,v,F,L,B)=>{const H=new g(new N(F,L,B),s);H.position.set(P,_,v),t.add(H)};l(0,is/2,-xn/2,Ni,is,.4),l(-Ni/2,is/2,0,.4,is,xn),l(Ni/2,is/2,0,.4,is,xn);const d=3.2;[-1,1].forEach(P=>{l(P*(Ni/2+d/2)/2,is/2,xn/2,Ni/2-d/2,is,.4)}),l(0,is-.5,xn/2,d,1,.4);const h=new g(new N(Ni,.3,xn),ss(14998731));h.position.y=is,t.add(h);const u=new Nt({color:16049864});for(let P=0;P<4;P++){const _=new g(new be(2.2,3.4),u);_.position.set(-Ni/2+.22,4.6,-6+P*4.4),_.rotation.y=Math.PI/2,t.add(_);const v=new g(new N(.06,3.4,.1),s);v.position.set(-Ni/2+.24,4.6,-6+P*4.4),t.add(v)}[-4,4].forEach(P=>{const _=new we(16771524,.75,22,1.5);_.position.set(-2,6.4,P),t.add(_)});const f=new g(new N(Ni-2,.4,4.2),o);f.position.set(0,.2,-xn/2+2.6),t.add(f);const x=new g(new N(7.4,2.6,.14),ss(2240552));x.position.set(0,3,-xn/2+.35),t.add(x);const y=new g(new N(7.9,3,.1),r);y.position.set(0,3,-xn/2+.26),t.add(y);for(let P=0;P<5;P++){const _=new g(new N(1.2+P%3*1.1,.05,.02),ss(15262934));_.position.set(-2.6+P*1.3,3.7-P*.42,-xn/2+.44),t.add(_)}const p=new g(new N(7.6,.1,.3),r);p.position.set(0,1.66,-xn/2+.42),t.add(p);const m=new g(new N(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-xn/2+2.4),t.add(m);const M=new g(new N(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-xn/2+2.4),M.rotation.x=-.2,t.add(M);const w=6;for(let P=0;P<w;P++){const _=-xn/2+6.6+P*1.85,v=P*.36,F=new g(new N(Ni-2.4,v+.36,1.85),ss(11575944));F.position.set(0,(v+.36)/2-.18,_),t.add(F);for(let L=-2;L<=2;L++){const B=L*3.1,H=new g(new N(1.9,.09,.6),o);H.position.set(B,v+.72,_-.45),t.add(H);const k=new g(new N(1.9,.42,.06),o);k.position.set(B,v+.48,_-.73),t.add(k),[-.8,.8].forEach(pt=>{const rt=new g(new N(.08,.7,.5),r);rt.position.set(B+pt,v+.36,_-.45),t.add(rt)});const J=new g(new N(.5,.09,.46),ss(4872810));J.position.set(B,v+.44,_+.16),t.add(J);const X=new g(new N(.5,.46,.07),ss(4872810));X.position.set(B,v+.68,_+.37),t.add(X);const at=new g(new N(.07,.4,.07),ss(3819088));at.position.set(B,v+.25,_+.16),t.add(at)}}Vi(t,{D:xn,doorW:d,H:is});const S=new qt;S.position.set(0,0,-xn/2+5.4);const D=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));D.rotation.x=-Math.PI/2,D.position.y=.06,S.add(D),t.add(S);const A={minX:-Ni/2+.8,maxX:Ni/2-.8,minZ:-xn/2+.8,maxZ:xn/2-.8};let C=0;const O=P=>{C+=P,D.scale.setScalar(1+Math.sin(C*2.5)*.05)};return{scene:t,bounds:A,camDist:10,hotspot:{x:0,z:-xn/2+5.4,r:2.4},door:{x:0,z:xn/2-1.5,r:1.8},update:O}}const En=20,pn=26,Gs=11,Ti=4.4;function Gn(i,t={}){return new $t({color:i,roughness:.85,metalness:.03,...t})}let _o=null;function gb(){if(_o)return _o;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return _o=new nn(i),_o.colorSpace=ve,_o.wrapS=_o.wrapT=Ze,_o.repeat.set(6,8),_o}function _b(i){const t=new Ci;t.background=new ie(3354668),t.fog=new ui(3354668,40,70),t.add(new fs(16774370,.95));const e=new Pi(16777215,9077362,.6);t.add(e);const n=new $t({map:gb(),roughness:.7}),s=Gn(15130576),o=Gn(9080726,{metalness:.6,roughness:.35}),r=new $t({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new N(En,.2,pn),n);a.position.y=-.1,t.add(a);const c=(P,_,v,F,L,B,H=s)=>{const k=new g(new N(F,L,B),H);k.position.set(P,_,v),t.add(k)};c(0,Gs/2,-pn/2,En,Gs,.4);const l=3.4;[-1,1].forEach(P=>{c(P*(En/2+l/2)/2,Gs/2,pn/2,En/2-l/2,Gs,.4)}),c(0,Gs-.6,pn/2,l,1.2,.4);const d=new g(new N(En-3.6,.1,pn-6),new Nt({color:16183520}));d.position.set(0,Gs-.6,-1),t.add(d);for(let P=-3;P<=3;P++){const _=new g(new N(En-3.4,.14,.12),o);_.position.set(0,Gs-.65,P*3.2-1),t.add(_)}for(let P=-1;P<=1;P++){const _=new we(16773332,.9,26,1.4);_.position.set(0,Gs-2.4,P*7),t.add(_)}[-1,1].forEach(P=>{const _=new g(new N(6.2,.3,pn-2),Gn(14208956));_.position.set(P*(En/2-3.1),Ti,0),t.add(_);for(let L=-pn/2+2;L<=pn/2-2;L+=2.2){const B=new g(new N(.08,1,.08),o);B.position.set(P*(En/2-6.2),Ti+.65,L),t.add(B)}const v=new g(new N(.1,.1,pn-2),o);v.position.set(P*(En/2-6.2),Ti+1.15,0),t.add(v);const F=new g(new N(.06,.06,pn-2),o);F.position.set(P*(En/2-6.2),Ti+.65,0),t.add(F)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let P=-pn/2+3.6;P<=pn/2-3.6;P+=4.4)u.push(P);const f=3.6,x=2.2,y=[{y0:.15,y1:3.35,top:Ti},{y0:Ti+.15,y1:Ti+2.95,top:Gs}],p=(P,_,v,F,L,B,H=s)=>{const k=new g(new N(F,L,B),H);k.position.set(P,_,v),t.add(k)};[-1,1].forEach(P=>{const _=P*(En/2+.2);y.forEach((v,F)=>{let L=-pn/2;u.forEach(B=>{const H=B-f/2;H>L&&p(_,(v.y0+v.top)/2,(L+H)/2,.4,v.top-v.y0,H-L),p(_,(v.y1+v.top)/2,B,.4,v.top-v.y1,f),L=B+f/2}),L<pn/2&&p(_,(v.y0+v.top)/2,(L+pn/2)/2,.4,v.top-v.y0,pn/2-L),F===0&&p(_,.075,0,.4,.15,pn)}),u.forEach((v,F)=>{y.forEach(L=>{const B=P*(En/2-.2),H=P*(En/2-x);p(H,L.y0+1.6,v,.12,3.2,f,Gn(14208956)),[-1,1].forEach(rt=>{p(P*(En/2-x/2),L.y0+1.6,v+rt*(f/2),x,3.2,.12,Gn(13616562))}),p(P*(En/2-x/2),L.y0-.06,v,x,.12,f,Gn(12168857)),p(P*(En/2-x/2),L.y0+3.2,v,x,.1,f,Gn(14208956));const k=new g(new N(x-.3,.08,.5),new Nt({color:16773324}));k.position.set(P*(En/2-x/2),L.y0+3.1,v),t.add(k),[1,1.9].forEach(rt=>{p(H-P*.35,L.y0+rt,v,.6,.07,f-.6,Gn(9076589))});for(let rt=-1;rt<=1;rt++){const St=new g(new N(.35,.38,.45),Gn([11687498,4876938,11573850][rt+1]));St.position.set(H-P*.35,L.y0+1.26,v+rt*1.1),t.add(St);const zt=new g(new N(.35,.3,.4),Gn([6982234,9067130,10517066][rt+1]));zt.position.set(H-P*.35,L.y0+.62,v+rt*1.1),t.add(zt)}const J=new g(new N(.08,3,f-.2),r);J.position.set(B-P*.04,L.y0+1.55,v),t.add(J),[-.9,.9].forEach(rt=>{const St=new g(new N(.1,3,.09),o);St.position.set(B-P*.05,L.y0+1.55,v+rt),t.add(St)});const X=new g(new N(.09,2.3,.9),Gn(3093560));X.position.set(B-P*.05,L.y0+1.15,v+1),t.add(X);const at=new g(new N(.14,.62,f-.4),Gn(h[(F+(L.y0>1?2:0))%h.length]));at.position.set(B-P*.08,L.y1+.42,v),t.add(at);const pt=new g(new N(.18,.1,f),o);pt.position.set(B-P*.06,L.y1+.06,v),t.add(pt)})})});const m=new qt;m.position.set(-En/2+5.6,0,-2);const M=8,w=new g(new N(2.2,.14,M),Gn(10133670,{metalness:.4}));w.position.set(0,Ti/2,M/2),w.rotation.x=-Math.atan2(Ti,M),m.add(w);for(let P=0;P<12;P++){const _=new g(new N(2,.12,.42),o),v=P/11;_.position.set(0,.2+v*Ti,.4+v*(M-.8)),m.add(_)}[-1,1].forEach(P=>{const _=new g(new N(.1,.12,M+.6),o);_.position.set(P*1.1,Ti/2+1,M/2),_.rotation.x=-Math.atan2(Ti,M),m.add(_);const v=new g(new N(.06,.85,M+.6),Gn(3815994));v.position.set(P*1.12,Ti/2+.55,M/2),v.rotation.x=-Math.atan2(Ti,M),m.add(v)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([P,_])=>{const v=new g(new et(.85,.7,.7,12),Gn(11577490));v.position.set(P,.35,_),t.add(v);const F=new g(new et(.75,.75,.08,12),Gn(4141606));F.position.set(P,.72,_),t.add(F);const L=new g(new Yt(.72,10,8),Gn(4155962));L.position.set(P,1.15,_),L.scale.set(1,.85,1),t.add(L)}),[3,-3].forEach(P=>{const _=new g(new N(2.6,.14,.6),Gn(9071172));_.position.set(2.4,.45,P),t.add(_),[-1,1].forEach(v=>{const F=new g(new N(.12,.45,.5),o);F.position.set(2.4+v*1.1,.22,P),t.add(F)})}),Vi(t,{D:pn,doorW:l,H:7});const S=new qt;S.position.set(0,0,-pn/2+7);const D=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));D.rotation.x=-Math.PI/2,D.position.y=.06,S.add(D),t.add(S);const A={minX:-En/2+.9,maxX:En/2-.9,minZ:-pn/2+.9,maxZ:pn/2-.9};let C=0;const O=P=>{C+=P,D.scale.setScalar(1+Math.sin(C*2.4)*.05)};return{scene:t,bounds:A,camDist:11,hotspot:{x:0,z:-pn/2+7,r:2.4},door:{x:0,z:pn/2-1.6,r:1.8},update:O}}const Fi=16,Un=24,$i=9;function Ko(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}function xb(i){const t=new Ci;t.background=new ie(1841689),t.fog=new ui(1841689,30,52),t.add(new fs(16773340,1.05)),t.add(new Pi(12373468,3813418,.55));const e=Ko(3814703),n=Ko(4867132),s=Ko(5918788),o=Ko(1710103),r=new g(new N(Fi,.2,Un),e);r.position.y=-.1,t.add(r);const a=(X,at,pt,rt,St,zt,lt)=>{const xt=new g(new N(rt,St,zt),lt);return xt.position.set(X,at,pt),t.add(xt),xt};a(0,$i/2,-Un/2,Fi,$i,.4,n),a(-Fi/2,$i/2,0,.4,$i,Un,n),a(Fi/2,$i/2,0,.4,$i,Un,n);const c=3;[-1,1].forEach(X=>{a(X*(Fi/2+c/2)/2,$i/2,Un/2,Fi/2-c/2,$i,.4,n)}),a(0,$i-.5,Un/2,c,1,.4,n),a(0,$i,0,Fi,.3,Un,Ko(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new nn(l);u.colorSpace=ve;const f=new g(new be(10.4,5.4),new Nt({map:u}));f.position.set(0,3.5,-Un/2+.55),t.add(f),a(0,3.5,-Un/2+.42,11.2,6.2,.2,o),a(0,.55,-Un/2+.5,11.2,.9,.6,o);const x=new we(12572906,1.5,30,1.6);x.position.set(0,3.6,-Un/2+2.2),t.add(x),[-1,1].forEach(X=>{for(let at=0;at<4;at++){const pt=new g(new et(.22,.22,6.4,8),Ko(8006196));pt.position.set(X*(5.4+at*.42),3.4,-Un/2+.75),t.add(pt)}});const y=9,p=1.9,m=.3,M=-Un/2+6.2;for(let X=0;X<y;X++){const at=X*m,pt=M+X*p,rt=new g(new N(Fi-1.2,at+.4,p),e);rt.position.set(0,(at+.4)/2-.2,pt),t.add(rt);const St=new g(new N(Fi-1.4,.05,.1),new Nt({color:6969924}));St.position.set(0,at+.2,pt-p/2+.06),t.add(St)}const w=10,S=Ko(9056058,{roughness:.95}),D=new N(.58,.14,.5),A=new N(.58,.62,.12),C=new N(.5,.18,.1),O=new l0(D,S,y*w),P=new l0(A,S,y*w),_=new l0(C,S,y*w),v=new Fe;let F=0;for(let X=0;X<y;X++){const at=X*m,pt=M+X*p+.35;for(let rt=0;rt<w;rt++){const St=(rt-(w-1)/2)*.86;v.makeTranslation(St,at+.55,pt),O.setMatrixAt(F,v),v.makeTranslation(St,at+.9,pt+.26),P.setMatrixAt(F,v),v.makeTranslation(St,at+1.24,pt+.28),_.setMatrixAt(F,v),F++}}[O,P,_].forEach(X=>{X.instanceMatrix.needsUpdate=!0,t.add(X)}),[-1,1].forEach(X=>{for(let at=0;at<7;at++){const pt=-Un/2+2.4+at*3.1;a(X*(Fi/2-.35),3.4,pt,.3,4.4,2.2,s)}for(let at=0;at<8;at++){const pt=-Un/2+1.6+at*3;a(X*(Fi/2-.2),3.4,pt,.18,6.4,.3,o)}}),[-6,0,6].forEach(X=>{[-3.4,3.4].forEach(pt=>{const rt=new g(new qn(.28,12),new Nt({color:16771520}));rt.rotation.x=Math.PI/2,rt.position.set(pt,$i-.18,X),t.add(rt)});const at=new we(16768174,.5,18,1.6);at.position.set(0,$i-.8,X),t.add(at)}),Vi(t,{D:Un,doorW:c,H:6.5});const L=new qt;L.position.set(0,0,M-1.7);const B=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.45,side:Ee}));B.rotation.x=-Math.PI/2,B.position.y=.06,L.add(B),t.add(L);const H={minX:-Fi/2+.9,maxX:Fi/2-.9,minZ:-Un/2+.9,maxZ:Un/2-.9};let k=0;const J=X=>{k+=X,B.scale.setScalar(1+Math.sin(k*2.2)*.05)};return{scene:t,bounds:H,camDist:12,hotspot:{x:0,z:M-1.7,r:2.4},door:{x:0,z:Un/2-1.6,r:1.8},update:J}}const Ai=18,ke=22,ys=8;function Kn(i,t={}){return new $t({color:i,roughness:.85,metalness:.05,...t})}function wb(i){const t=new Ci;t.background=new ie(1446681),t.fog=new ui(1446681,28,48),t.add(new fs(11577032,1)),t.add(new Pi(10127040,2760744,.8));const e=Kn(4274764),n=Kn(1315350),s=Kn(9080726,{metalness:.6,roughness:.35}),o=(p,m,M,w,S,D,A)=>{const C=new g(new N(w,S,D),A);return C.position.set(p,m,M),t.add(C),C};o(0,0,0,Ai,.2,ke,n).position.y=-.1,o(0,ys/2,-ke/2,Ai,ys,.4,e),o(-Ai/2,ys/2,0,.4,ys,ke,e),o(Ai/2,ys/2,0,.4,ys,ke,e);const r=3.2;[-1,1].forEach(p=>{o(p*(Ai/2+r/2)/2,ys/2,ke/2,Ai/2-r/2,ys,.4,e)}),o(0,ys-.5,ke/2,r,1,.4,e),o(0,ys,0,Ai,.3,ke,Kn(1972770)),o(0,.45,-ke/2+2.8,11.5,.9,5,Kn(5326430)),o(0,.92,-ke/2+5.2,11.5,.08,.3,s),o(0,4,-ke/2+.62,11.6,6.6,.1,Kn(6036522));for(let p=0;p<12;p++){const m=new g(new et(.48,.48,6.6,10),Kn(8004664));m.position.set(-5.2+p*.95,4,-ke/2+.85),m.scale.z=.55,t.add(m)}const a=new we(16769728,1,18,1.4);a.position.set(0,5,-ke/2+3.2),t.add(a),o(0,6.2,-ke/2+1.4,12.4,.18,.18,s),o(0,6.2,-ke/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((p,m)=>{const M=-4.6+m*2.3,w=new g(new et(.24,.3,.5,10),n);w.position.set(M,6,-ke/2+2.4),w.rotation.x=.45,t.add(w);const S=new g(new qn(.22,10),new Nt({color:p}));S.position.set(M,5.75,-ke/2+2.28),S.rotation.x=-Math.PI/2+.45,t.add(S);const D=new we(p,.75,16,1.6);D.position.set(M,5.4,-ke/2+3.6),t.add(D)}),o(0,1.45,-ke/2+2.4,3.2,1.1,.9,Kn(3024947)),o(0,2.05,-ke/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(p=>{o(p,2.15,-ke/2+2.4,.9,.12,.7,Kn(3816004));const m=new g(new et(.16,.16,.05,12),s);m.position.set(p,2.24,-ke/2+2.4),t.add(m)}),[-6.4,6.4].forEach(p=>{o(p,1.6,-ke/2+2.6,1.1,3.2,1,Kn(4537424)),[-.7,0,.7].forEach(m=>{const M=new g(new et(.3,.3,.08,12),Kn(4868690));M.rotation.z=Math.PI/2,M.position.set(p-Math.sign(p)*.58,1.6+m,-ke/2+2.6),t.add(M)})});const l=[16732064,5227775,16765519,9395455,5242800];for(let p=0;p<6;p++)for(let m=0;m<6;m++){const M=(p*7+m*3)%4!==0,w=new g(new N(1.05,.06,1.05),new Nt({color:M?l[(p+m)%l.length]:2762032}));w.position.set((p-2.5)*1.1,.04,-ke/2+8.2+m*1.1),t.add(w)}o(-Ai/2+1,.55,2,1.4,1.1,9,Kn(3813176)),o(-Ai/2+1,1.14,2,1.6,.08,9.2,s);for(let p=0;p<12;p++){const m=new g(new et(.07,.09,.34,8),Kn([6982234,9067066,5925514][p%3]));m.position.set(-Ai/2+1,1.35,-2.2+p*.72),t.add(m)}for(let p=0;p<4;p++){const m=new g(new et(.26,.26,.1,10),Kn(9058890));m.position.set(-Ai/2+2.4,.75,-1.6+p*1.9),t.add(m);const M=new g(new et(.05,.05,.75,8),s);M.position.set(-Ai/2+2.4,.37,-1.6+p*1.9),t.add(M)}const d=[16732064,16765519,5227775,5242800,9395455];for(let p=0;p<16;p++){const m=new g(new Yt(.34,10,8),Kn(d[p%d.length],{roughness:.35}));m.position.set(-6+p%8*1.7,6.6+p%3*.4,-ke/2+1.2+Math.floor(p/8)*.7),m.scale.set(1,1.15,1),t.add(m);const M=new g(new N(.015,1.6,.015),Kn(14209728));M.position.set(m.position.x,m.position.y-1.2,m.position.z),t.add(M)}[[-3,4],[3,4],[0,8]].forEach(([p,m])=>{const M=new g(new Pn(.55,.5,12,1,!0),Kn(2762032));M.position.set(p,5.6,m),t.add(M);const w=new g(new Yt(.18,10,8),new Nt({color:16769192}));w.position.set(p,5.35,m),t.add(w);const S=new we(16767392,.6,16,1.5);S.position.set(p,5.2,m),t.add(S)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([p,m,M])=>{const w=new we(m,M,26,1.3);w.position.set(p,5,-ke/2+6),t.add(w)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([p,m,M])=>{const w=new we(m,M,22,1.3);w.position.set(p,4.4,3.5),t.add(w)}),Vi(t,{D:ke,doorW:r,H:6.5});const h=new qt;h.position.set(0,0,-ke/2+7.4);const u=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));u.rotation.x=-Math.PI/2,u.position.y=.1,h.add(u),t.add(h);const f={minX:-Ai/2+.9,maxX:Ai/2-.9,minZ:-ke/2+.9,maxZ:ke/2-.9};let x=0;const y=p=>{x+=p,u.scale.setScalar(1+Math.sin(x*3)*.06)};return{scene:t,bounds:f,camDist:11,hotspot:{x:0,z:-ke/2+7.4,r:2.4},door:{x:0,z:ke/2-1.6,r:1.8},update:y}}const Tn=22,oi=20,Br=8;function Nn(i,t={}){return new $t({color:i,roughness:.8,metalness:.05,...t})}function vb(i){const t=new Ci;t.background=new ie(12374754),t.fog=new ui(12374754,46,74),t.add(new fs(16777215,.95)),t.add(new Pi(14478591,10130564,.85));const e=new Is(16773848,.75);e.position.set(-9,14,8),t.add(e);const n=Nn(9407361),s=Nn(15262938),o=Nn(11549236),r=Nn(3355962),a=(w,S,D,A,C,O,P)=>{const _=new g(new N(A,C,O),P);return _.position.set(w,S,D),t.add(_),_};a(0,-.1,0,Tn,.2,oi,n),[-3.3,3.3].forEach(w=>{const S=new g(new N(.16,.02,oi-2),new Nt({color:15262412}));S.position.set(w,.02,0),t.add(S)}),[-6.6,0,6.6].forEach(w=>{const S=new g(new N(4.6,.02,.16),new Nt({color:14202954}));S.position.set(w+2.3,.02,-6.6),t.add(S)}),a(0,Br/2,-oi/2,Tn,Br,.4,Nn(14209732)),a(-Tn/2,1.4,0,.4,2.8,oi,Nn(14209732)),a(Tn/2,1.4,0,.4,2.8,oi,Nn(14209732));const c=3.4;[-1,1].forEach(w=>{a(w*(Tn/2+c/2)/2,Br/2,oi/2,Tn/2-c/2,Br,.4,Nn(14209732))}),a(0,Br-.5,oi/2,c,1,.4,Nn(14209732));const l=new g(new be(Tn,oi),new Nt({color:14215412}));l.rotation.x=Math.PI/2,l.position.y=Br-.02,t.add(l);const d=5.4;a(0,d,-2,Tn-2.4,.5,12,Nn(13815232)),a(0,d-.1,4,Tn-2.4,.7,.25,o),a(0,d-.1,-8,Tn-2.4,.7,.25,o),[-1,1].forEach(w=>{a(w*(Tn/2-1.6),d-.1,-2,.25,.7,12,o),[-6.5,2.5].forEach(S=>{const D=new g(new et(.28,.28,d,10),s);D.position.set(w*(Tn/2-1.6),d/2,S),t.add(D)})});for(let w=0;w<4;w++){const S=new g(new N(Tn-4,.1,.34),new Nt({color:16774882}));S.position.set(0,d-.3,-6.6+w*3.2),t.add(S)}[[-5,-3],[5,-3],[0,4]].forEach(([w,S])=>{const D=new we(16773334,.65,20,1.4);D.position.set(w,d-.8,S),t.add(D)}),[-6.6,0,6.6].forEach((w,S)=>{a(w,.09,-3,1.4,.18,6.4,Nn(13157562)),a(w,1.05,-3.6,.9,1.9,.75,s),a(w,1.55,-3.6+.4,.62,.5,.06,new Nt({color:2767432})),a(w,2.1,-3.6,1,.5,.85,o);const D=new g(new et(.05,.05,.9,8),r);D.position.set(w+.5,1.6,-3.5),t.add(D),a(w+.5,1.1,-3.5,.12,.3,.14,r);const A=new g(new et(.22,.2,.7,10),Nn(4155978));A.position.set(w+.9,.35,-1),t.add(A),S===1&&(a(w+2.3,.75,-3.4,1.9,.7,4.4,Nn(9056052)),a(w+2.3,1.35,-3.9,1.75,.55,2.2,Nn(6956072)),a(w+2.3,1.42,-3.9,1.86,.42,2.3,new Nt({color:10469580})),a(w+2.3,1.4,-3.4+1.15,1.5,.36,.1,new Nt({color:9417924})),a(w+2.3,1.4,-3.4-1.15,1.5,.36,.1,new Nt({color:9417924})),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([C,O])=>{const P=new g(new et(.34,.34,.24,12),r);P.rotation.z=Math.PI/2,P.position.set(w+2.3+C*.95,.34,-3.4+O*1.5),t.add(P)}))});const h=-Tn/2+3.4,u=-oi/2+3.2;a(h,1.4,u,5.2,2.8,4.4,s),a(h,1.6,u+2.15,4.6,1.6,.1,new Nt({color:9417924})),a(h-2.55,1.6,u,.1,1.6,3.8,new Nt({color:9417924})),a(h,.55,u-1.6,4.6,1.1,.5,Nn(9071172)),a(h,1.14,u-1.6,4.8,.08,.6,Nn(10123860));for(let w=0;w<3;w++){a(h,1.5+w*.5,u-2,4.2,.06,.35,Nn(12630180));for(let S=0;S<7;S++){const D=new g(new et(.07,.07,.22,8),Nn([11553338,3828400,4889178,11573818][S%4]));D.position.set(h-1.8+S*.6,1.66+w*.5,u-2),t.add(D)}}const f=new we(16773848,.6,12,1.4);f.position.set(h,2.6,u),t.add(f),a(Tn/2-1.6,2.6,-oi/2+2,.3,5.2,1.6,s),a(Tn/2-1.75,4.4,-oi/2+2,.12,1.6,1.4,new Nt({color:2771578})),a(Tn/2-1.75,3,-oi/2+2,.12,.9,1.3,new Nt({color:15262938})),a(-Tn/2+1.2,.8,2.6,.8,1.6,.7,Nn(4872810)),Vi(t,{D:oi,doorW:c,H:6.5});const x=new qt;x.position.set(2.6,0,-3);const y=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y),t.add(x);const p={minX:-Tn/2+.9,maxX:Tn/2-.9,minZ:-oi/2+.9,maxZ:oi/2-.9};let m=0;const M=w=>{m+=w,y.scale.setScalar(1+Math.sin(m*2.4)*.05)};return{scene:t,bounds:p,camDist:12,hotspot:{x:2.6,z:-3,r:2.4},door:{x:0,z:oi/2-1.6,r:1.8},update:M}}const Wn=26,An=22,Oi=9;function Ne(i,t={}){return new $t({color:i,roughness:.8,metalness:.05,...t})}function yb(i){const t=new Ci;t.background=new ie(13622760),t.fog=new ui(13622760,90,160),t.add(new fs(16777215,.95)),t.add(new Pi(15003903,10130568,.8));const e=new Is(16774368,.6);e.position.set(-10,12,6),t.add(e);const n=Ne(13617597),s=Ne(14999250);Ne(3817286);const o=Ne(10133670,{metalness:.6,roughness:.35}),r=(rt,St,zt,lt,xt,Dt,Ft)=>{const te=new g(new N(lt,xt,Dt),Ft);return te.position.set(rt,St,zt),t.add(te),te};r(0,-.1,0,Wn,.2,An,n),r(0,Oi/2,-An/2,Wn,Oi,.4,s),r(Wn/2,Oi/2,0,.4,Oi,An,s);const a=3.6;[-1,1].forEach(rt=>{r(rt*(Wn/2+a/2)/2,Oi/2,An/2,Wn/2-a/2,Oi,.4,s)}),r(0,Oi-.6,An/2,a,1.2,.4,s),r(0,Oi,0,Wn,.3,An,Ne(15525852));const c=new Nt({color:14478068}),l=new g(new be(60,26),c);l.rotation.y=Math.PI/2,l.position.set(-Wn/2-26,7,0),t.add(l);const d=new g(new N(24,.2,40),Ne(10263702));d.position.set(-Wn/2-12,-.1,0),t.add(d);for(let rt=0;rt<8;rt++){const St=new g(new N(.24,Oi-1.4,.18),Ne(12104358));St.position.set(-Wn/2+.3,Oi/2+.2,-An/2+1.6+rt*2.6),t.add(St)}r(-Wn/2+.4,.7,0,.5,1.4,An-1.6,Ne(13157044)),r(-Wn/2+.4,Oi-.5,0,.5,.6,An-1.6,Ne(13157044));const h=new g(new N(11,.2,22),Ne(9145222));h.position.set(-Wn/2-5.2,.4,-2),t.add(h);for(let rt=0;rt<5;rt++){const St=new g(new N(.18,.04,3.2),Ne(15131346));St.position.set(-Wn/2-2.6,.52,-8+rt*3.6),t.add(St)}const u=-Wn/2-3.4,f=new g(new et(2,2,15,18),Ne(15921906));f.rotation.x=Math.PI/2,f.position.set(u,3.4,1),t.add(f);const x=new g(new et(2.02,2.02,15,18,1,!0,Math.PI,Math.PI),Ne(11120307));x.rotation.x=Math.PI/2,x.position.set(u,3.4,1),t.add(x);const y=new g(new N(.16,.34,12.6),Ne(2765112));y.position.set(u+1.95,4,1),t.add(y);for(let rt=0;rt<16;rt++){const St=new g(new N(.1,.26,.26),Ne(1909801));St.position.set(u+2.02,4,-4.6+rt*.78),t.add(St)}const p=new g(new N(.1,.16,13.4),Ne(11549236));p.position.set(u+1.96,2.9,1),t.add(p);const m=new g(new Pn(2,3.2,18),Ne(15921906));m.rotation.x=Math.PI/2,m.position.set(u,3.4,-8.6),t.add(m);const M=new fh;M.moveTo(0,0),M.lineTo(0,4.6),M.lineTo(3,0),M.closePath();const w=new El(M,{depth:.3,bevelEnabled:!1}),S=new g(w,Ne(11549236));S.rotation.y=Math.PI/2,S.position.set(u+.15,4.6,-6.9),t.add(S);const D=new fh;D.moveTo(.1,1.9),D.lineTo(.1,2.7),D.lineTo(1.35,1.9),D.closePath();const A=new El(D,{depth:.34,bevelEnabled:!1}),C=new g(A,Ne(15921906));C.rotation.y=Math.PI/2,C.position.set(u+.13,4.6,-6.9),t.add(C);const O=new g(new N(.3,.3,5.4),Ne(15263978));O.position.set(u,3.6,-8.4),t.add(O);const P=new g(new Pn(2,3,18),Ne(15921906));P.rotation.x=-Math.PI/2,P.position.set(u,3.4,9.8),t.add(P);const _=new g(new et(.9,.9,3.4,14),Ne(14211290));_.rotation.x=Math.PI/2,_.position.set(u+2.4,1.7,2.6),t.add(_);const v=new g(new qn(.82,14),Ne(2304560));v.rotation.y=Math.PI/2,v.position.set(u+2.42,1.7,4.32),t.add(v);const F=new g(new N(.26,.3,6),Ne(15000806));F.position.set(u+1,2.6,1),F.rotation.z=-.06,t.add(F),[[-5.2],[3.6]].forEach(([rt])=>{const St=new g(new et(.1,.1,1.5,8),Ne(9212310));St.position.set(u+.6,1.6,rt),t.add(St);const zt=new g(new et(.55,.55,.3,12),Ne(2369580));zt.rotation.z=Math.PI/2,zt.position.set(u+.6,.85,rt),t.add(zt)});const L=new g(new N(2.6,1.5,1.6),Ne(13157560));L.position.set(-Wn/2-1.3,2.6,6.2),t.add(L);const B=new g(new be(80,30),new Nt({color:14478068}));B.rotation.y=Math.PI/2,B.position.set(-Wn/2-40,8,0),t.add(B);for(let rt=0;rt<6;rt++){const St=-9.5+rt*3.8;r(St,.55,-An/2+1.5,3,1.1,.9,Ne(12104358)),r(St,1.14,-An/2+1.5,3.2,.08,1.1,Ne(14209734)),r(St,1.75,-An/2+1.05,.5,.5,.1,new Nt({color:2767432})),r(St,2.35,-An/2+.7,3.4,.5,.1,new Nt({color:2050666})),r(St,2.05,-An/2+.8,.12,1,.12,o)}const H=6.4;r(0,H,-2,8,2,.25,Ne(1712688)),[-.6,-.15,.3,.75].forEach(rt=>{r(0,H+rt,-1.86,7.4,.18,.04,new Nt({color:14214304}))}),r(-2.4,H+1.15,-2,.06,.5,.06,o),r(2.4,H+1.15,-2,.06,.5,.06,o),[-1,1].forEach(rt=>{for(let St=0;St<3;St++){const zt=2+St*2.2;for(let lt=0;lt<4;lt++){const xt=rt*(2.2+lt*.62);r(xt,.45,zt,.56,.1,1.7,Ne(3820122)),r(xt,.72,zt-.75,.56,.5,.1,Ne(3820122))}}});for(let rt=0;rt<4;rt++){const St=-8+rt*1.8,zt=new g(new et(.06,.06,1,8),o);zt.position.set(St,.5,4.4),t.add(zt);const lt=new g(new et(.18,.18,.06,10),o);if(lt.position.set(St,.03,4.4),t.add(lt),rt<3){const xt=new g(new N(1.8,.07,.02),Ne(9058890));xt.position.set(St+.9,.9,4.4),t.add(xt)}}[[-6,2],[0,2],[6,2],[-6,-6],[6,-6]].forEach(([rt,St])=>{const zt=new g(new N(3,.08,1),new Nt({color:16775400}));zt.position.set(rt,Oi-.22,St),t.add(zt)}),[[-6,0],[6,0]].forEach(([rt,St])=>{const zt=new we(16773848,.6,24,1.4);zt.position.set(rt,Oi-1,St),t.add(zt)}),Vi(t,{D:An,doorW:a,H:6.5});const k=new qt;k.position.set(0,0,-An/2+5);const J=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));J.rotation.x=-Math.PI/2,J.position.y=.06,k.add(J),t.add(k);const X={minX:-Wn/2+.9,maxX:Wn/2-.9,minZ:-An/2+.9,maxZ:An/2-.9};let at=0;const pt=rt=>{at+=rt,J.scale.setScalar(1+Math.sin(at*2.3)*.05)};return{scene:t,bounds:X,camDist:13,hotspot:{x:0,z:-An/2+5,r:2.4},door:{x:0,z:An/2-1.6,r:1.8},update:pt}}const ri=30,ai=26,Jn=11;function ye(i,t={}){return new $t({color:i,roughness:.8,metalness:.05,...t})}function Mb(i){const t=new Ci;t.background=new ie(13161692),t.fog=new ui(13161692,70,130),t.add(new fs(16777215,.95)),t.add(new Pi(15134968,10130568,.85));const e=new Is(16773848,.7);e.position.set(-10,16,10),t.add(e);const n=ye(11117722),s=ye(14867920);ye(15526886);const o=ye(3356219),r=ye(11023406),a=ye(9409948,{metalness:.5,roughness:.45}),c=(P,_,v,F,L,B,H)=>{const k=new g(new N(F,L,B),H);return k.position.set(P,_,v),t.add(k),k};c(0,-.1,0,ri,.2,ai,n),c(0,-.16,-9.6,ri,.2,6.4,ye(7039074));for(let P=0;P<34;P++)c(-ri/2+.6+P*.88,.02,-9.6,.3,.14,6.2,ye(6116168));[-10.9,-8.3].forEach(P=>{c(0,.14,P,ri,.14,.16,a)}),c(0,.12,-6.3,ri,.24,.6,s),c(0,.03,-6.85,ri,.02,.24,new Nt({color:14202954}));for(let P=0;P<8;P++)c(-12+P*3.4,.03,-5.2,1.4,.02,.14,new Nt({color:14202954}));c(0,Jn/2,-ai/2,ri,Jn,.5,s),c(-ri/2,Jn/2,0,.5,Jn,ai,s),c(ri/2,Jn/2,0,.5,Jn,ai,s);const l=3.6;[-1,1].forEach(P=>{c(P*(ri/2+l/2)/2,Jn/2,ai/2,ri/2-l/2,Jn,.5,s)}),c(0,Jn-.7,ai/2,l,1.4,.5,s),c(0,Jn,0,ri,.3,ai,ye(14209734));for(let P=0;P<7;P++){const _=-11+P*3.8,v=new g(new In(9.4,.14,6,18,Math.PI),a);v.position.set(0,Jn-6.4,_),v.rotation.z=0,v.scale.set(1,.52,1),t.add(v),c(0,Jn-5.6,_,.1,.1,.1,a)}[-1,1].forEach(P=>{const _=new g(new N(ri,.18,9.4),ye(12894132));_.position.set(0,Jn-2.6,P*4.4),_.rotation.x=P*.3,t.add(_)}),c(0,Jn-2.2,0,ri-2,.1,1.5,new Nt({color:15266552})),[-12,-6,6,12].forEach(P=>{[-3,6.6].forEach(_=>{c(P,Jn/2-1.6,_,.42,Jn-3.2,.42,ye(12104356)),c(P,Jn-3.3,_,1.1,.3,1.1,ye(10130568))})}),[-9,-3,3,9].forEach(P=>{const _=new g(new Pn(.62,.4,12),ye(10133670));_.position.set(P,6.6,1.6),t.add(_);const v=new g(new Yt(.22,10,8),new Nt({color:16773327}));v.position.set(P,6.36,1.6),t.add(v)});const d=new we(16773330,.5,26,1.6);d.position.set(0,6.2,1.6),t.add(d);const h=-9.5,u=(P,_)=>{c(P,2.6,h,_,2.4,2.9,ye(4156242)),c(P,3.9,h,_-.2,.42,2.5,ye(14210764)),c(P,1.35,h,_,.3,2.7,o),c(P,3.05,h+1.48,_-.5,1,.06,ye(15262932));const v=Math.floor((_-1.2)/.95);for(let L=0;L<v;L++){const B=P-(_-1.4)/2+L*((_-1.4)/Math.max(1,v-1));c(B,3.08,h+1.52,.62,.72,.05,ye(2767428))}[-1,1].forEach(L=>{c(P+L*(_-.9)/2,2.5,h+1.5,.8,2,.06,ye(3100994)),c(P+L*(_-.9)/2,3,h+1.54,.5,.6,.04,ye(2767428))}),[-1,1].forEach(L=>{const B=P+L*(_/2-2.2);c(B,.95,h,1.9,.5,2.2,o),[-.7,.7].forEach(H=>{[-.75,.75].forEach(k=>{const J=new g(new et(.44,.44,.18,12),ye(2829874));J.rotation.x=Math.PI/2,J.rotation.z=Math.PI/2,J.position.set(B+k,.44,h+H),t.add(J)})})});const F=new we(16771512,.25,10,1.8);F.position.set(P,3.1,h+1),t.add(F)};u(-4.6,11.4),u(-13.4,6.4);const f=8.6;c(f,2.5,h,9.4,2.3,2.9,ye(10104618)),c(f,3.85,h,8.8,.4,2.5,ye(14210764)),c(f,1.3,h,9.4,.3,2.7,o),c(f+3.4,3.1,h,2.4,2.8,2.9,ye(10104618)),c(f+4.55,3.5,h,.1,1.2,2.2,ye(1976883)),[-1,1].forEach(P=>{c(f+3.4,3.5,h+P*1.48,1.6,1,.06,ye(1976883))}),c(f+5,1.9,h,1,1.1,2.6,ye(9054758)),[-.9,.9].forEach(P=>{const _=new g(new qn(.2,12),new Nt({color:16774872}));_.rotation.y=Math.PI/2,_.position.set(f+5.52,1.95,h+P),t.add(_)}),c(f,2.05,h+1.48,8.6,.3,.05,ye(15262932)),c(f-1,3,h+1.52,1.5,.7,.05,ye(15262932)),c(f-4.9,1.7,h,.5,.7,1.6,o),c(f-1.6,4.5,h,.1,.8,.1,a),c(f-1.6,5,h,1.6,.1,.1,a),c(-3.6,5,-1.6,5.6,2,.24,o);const x=new g(new be(5.3,1.75),new Nt({color:1055266}));x.position.set(-3.6,5,-1.46),t.add(x);for(let P=0;P<4;P++)c(-5.8,5.55-P*.36,-1.45,3,.12,.03,new Nt({color:14202954})),c(-1.9,5.55-P*.36,-1.45,1.1,.12,.03,new Nt({color:5949600}));c(-3.6,6.35,-1.6,5.9,.2,.34,a),[-1,1].forEach(P=>c(-3.6+P*2.6,6.6,-1.6,.1,.6,.1,a));const y=new g(new et(.85,.85,.24,24),o);y.rotation.x=Math.PI/2,y.position.set(6.5,6.4,-2.2),t.add(y);const p=new g(new qn(.72,24),new Nt({color:16052970}));p.position.set(6.5,6.4,-2.07),t.add(p),[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(P=>{c(6.5+Math.sin(P)*.55,6.4+Math.cos(P)*.55,-2.05,.06,.16,.03,o)});const m=c(6.5,6.4+.22,-2.04,.05,.44,.03,o);m.rotation.z=.4;const M=c(6.5,6.4+.3,-2.03,.04,.6,.03,o);M.rotation.z=-1.1,[-9,-4.5,0,4.5,9].forEach(P=>{c(P,1.5,-ai/2+.6,3,1,.7,ye(9407104)),c(P,2.15,-ai/2+.62,3.2,.3,.8,s);for(let _=0;_<7;_++)c(P-1.2+_*.4,2.5,-ai/2+.72,.05,.9,.05,ye(10133670));c(P,3.5,-ai/2+.45,2.4,.9,.1,ye(2771562)),c(P,3.5,-ai/2+.5,1.4,.2,.04,new Nt({color:14209728}))}),[-8,-2,4,10].forEach(P=>{c(P,.45,1,2.6,.16,.8,ye(9071178)),c(P,.72,.62,2.6,.5,.12,ye(9071178)),[-1.1,1.1].forEach(_=>c(P+_,.22,1,.12,.44,.7,o))});const w=c(-11,.9,4.2,1.6,.2,.9,ye(10133670));w.position.y=.85,c(-11,1.35,3.8,.08,.9,.08,ye(10133670)),[-.6,.6].forEach(P=>{const _=new g(new et(.22,.22,.1,10),o);_.rotation.z=Math.PI/2,_.position.set(-11+P,.55,4.2),t.add(_)}),c(-9.4,.35,4.4,.7,.7,.5,ye(10111546)),c(-9.4,.85,4.4,.6,.4,.45,ye(3824250)),c(-12.5,1.1,8,3.4,2.2,2,ye(13156526)),c(-12.5,2.35,8,3.8,.3,2.4,r),c(-12.5,1.55,7,3,.2,.5,ye(9077880));for(let P=0;P<6;P++)c(-13.7+P*.5,1.95,6.95,.24,.3,.2,ye([11553338,3828400,4889178][P%3]));c(-12.5,3,8,2,.6,.1,new Nt({color:15262416})),Vi(t,{D:ai,doorW:l,H:6.5});const S=new qt;S.position.set(0,0,-4.4);const D=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));D.rotation.x=-Math.PI/2,D.position.y=.06,S.add(D),t.add(S);const A={minX:-ri/2+1,maxX:ri/2-1,minZ:-ai/2+1,maxZ:ai/2-1};let C=0;const O=P=>{C+=P,D.scale.setScalar(1+Math.sin(C*2.4)*.05)};return{scene:t,bounds:A,camDist:14,hotspot:{x:0,z:-4.4,r:2.4},door:{x:0,z:ai/2-1.6,r:1.8},update:O}}const Ms=6.5,Rn=11.4;function ci(i,t={}){return new $t({color:i,roughness:.8,metalness:.05,...t})}function Sb(i){const t=new Ci;t.background=new ie(14207152),t.fog=new ui(14207152,60,150),t.add(new fs(16777215,.9)),t.add(new Pi(16773340,10130568,.8));const e=new Is(16771524,.85);e.position.set(-12,10,14),t.add(e);const n=ci(9075298),s=ci(14208440),o=ci(3356219),r=ci(11569722,{metalness:.6,roughness:.4}),a=ci(10133670,{metalness:.5,roughness:.4}),c=(H,k,J,X,at,pt,rt)=>{const St=new g(new N(X,at,pt),rt);return St.position.set(H,k,J),t.add(St),St},l=new g(new et(Rn+.6,Rn+.6,.3,40),n);l.position.y=-.15,t.add(l);const d=new g(new et(Rn+.6,Rn+.6,.4,40),s);d.position.y=Ms,t.add(d);const h=new g(new et(Rn,Rn,1.05,40,1,!0),ci(13287336));h.position.y=.52,t.add(h);const u=new g(new et(Rn,Rn,Ms-1.05,40,1,!0),new Nt({color:13621460,transparent:!0,opacity:.16,side:Ee}));u.position.y=1.05+(Ms-1.05)/2,t.add(u);for(let H=0;H<20;H++){const k=H/20*Math.PI*2,J=new g(new N(.14,Ms-1.05,.14),s);J.position.set(Math.sin(k)*Rn,1.05+(Ms-1.05)/2,Math.cos(k)*Rn),J.rotation.y=k,t.add(J)}const f=new g(new In(Rn-.05,.06,6,44),r);f.rotation.x=Math.PI/2,f.position.y=1.08,t.add(f);const x=new g(new et(4.2,4.2,Ms,28),ci(12103064));x.position.y=Ms/2,t.add(x);const y=new g(new et(4.26,4.26,.5,28),new Nt({color:16049864}));y.position.y=4.6,t.add(y),[0,Math.PI].forEach(H=>{const k=new g(new N(1.8,2.4,.16),r);k.position.set(Math.sin(H)*4.25,1.2,Math.cos(H)*4.25),k.rotation.y=H,t.add(k);const J=new g(new N(.06,2.4,.2),o);J.position.set(Math.sin(H)*4.3,1.2,Math.cos(H)*4.3),J.rotation.y=H,t.add(J)}),[0,Math.PI].forEach(H=>{const k=new g(new N(.9,.26,.1),new Nt({color:16756810}));k.position.set(Math.sin(H)*4.28,2.65,Math.cos(H)*4.28),k.rotation.y=H,t.add(k)});for(let H=0;H<5;H++){const k=H/5*Math.PI*2+.5,J=Math.sin(k)*6,X=Math.cos(k)*6,at=c(J,.46,X,2.2,.14,.62,ci(9071178));at.rotation.y=k;const pt=c(J-Math.sin(k)*.3,.78,X-Math.cos(k)*.3,2.2,.5,.1,ci(9071178));pt.rotation.y=k}const p=c(4.2,.9,-7.6,.5,1.8,.5,a);p.rotation.y=.6;const m=new g(new et(.24,.28,1.3,12),r);m.rotation.z=1.1,m.position.set(4.2,1.95,-7.6),t.add(m),c(-6.4,.55,-5.2,2.6,1.1,1.1,ci(13155750)),c(-6.4,1.18,-5.2,2.8,.1,1.3,s);for(let H=0;H<5;H++)c(-7.4+H*.5,1.3,-5.2,.3,.24,.06,ci([14207144,11553338,3828400][H%3]));c(-6.4,2.5,-5.2,2.6,.1,.9,ci(11553338)),[-7.4,-5.4].forEach(H=>c(H,1.85,-5.2,.08,1.3,.08,a));for(let H=0;H<12;H++){const k=H/12*Math.PI*2,J=new g(new qn(.26,12),new Nt({color:16773844}));J.rotation.x=Math.PI/2,J.position.set(Math.sin(k)*8.6,Ms-.22,Math.cos(k)*8.6),t.add(J)}const M=new we(16773330,.55,26,1.6);M.position.set(0,4.4,6.5),t.add(M);const w=new g(new et(90,90,.4,30),ci(11050116));w.position.y=-10,t.add(w);const S=[9075302,8022614,10127988,7299410];let D=7;const A=()=>(D=(D*1103515245+12345)%2147483648,D/2147483648);for(let H=0;H<44;H++){const k=A()*Math.PI*2,J=18+A()*44,X=4+A()*9,at=3+A()*5,pt=new g(new N(at,X,at),ci(S[H%4]));if(pt.position.set(Math.sin(k)*J,-10+X/2,Math.cos(k)*J),t.add(pt),J<40){const rt=new g(new N(at*.7,X*.55,.1),new Nt({color:H%3===0?15915168:4872806}));rt.position.set(Math.sin(k)*(J-at/2-.06),-10+X/2,Math.cos(k)*(J-at/2-.06)),rt.rotation.y=k,t.add(rt)}}const C=new g(new N(34,.2,9),new Nt({color:4881034}));C.position.set(-14,-9.7,-42),C.rotation.y=.4,t.add(C);const O=new g(new et(88,88,30,30,1,!0),new Nt({color:14207152,side:di}));O.position.y=1,t.add(O);const P=3.2;c(0,Ms/2,Rn-.1,P+1.4,Ms,.4,ci(13287336)),c(0,2.4,Rn+.06,P,3.4,.12,ci(9075298)),c(0,2.4,Rn+.13,P-.4,2.6,.08,new Nt({color:15260868})),Vi(t,{D:Rn*2,doorW:P,H:5.4});const _=new qt;_.position.set(0,0,-8.2);const v=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));v.rotation.x=-Math.PI/2,v.position.y=.06,_.add(v),t.add(_);const F={minX:-Rn+.9,maxX:Rn-.9,minZ:-Rn+.9,maxZ:Rn-.9};let L=0;const B=H=>{L+=H,v.scale.setScalar(1+Math.sin(L*2.4)*.05)};return{scene:t,bounds:F,camDist:12,hotspot:{x:0,z:-8.2,r:2.4},door:{x:0,z:Rn-1.6,r:1.8},update:B}}const Ye=22,rn=20,os=6.6;function Cn(i,t={}){return new $t({color:i,roughness:.85,metalness:.05,...t})}const jn=[12597547,14721834,2783834,2775706,13662762,9058938,15262420,3817286];function bb(i){const t=new Ci;t.background=new ie(13488852),t.fog=new ui(13488852,40,70),t.add(new fs(16777215,.95)),t.add(new Pi(15660280,10130568,.8));const e=new Is(16773848,.7);e.position.set(-8,12,8),t.add(e);const n=Cn(10263188),s=Cn(14210248),o=Cn(9409948,{metalness:.5,roughness:.45}),r=Cn(3817286),a=Cn(9071172),c=(A,C,O,P,_,v,F)=>{const L=new g(new N(P,_,v),F);return L.position.set(A,C,O),t.add(L),L};c(0,-.1,0,Ye,.2,rn,n);let l=11;const d=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);for(let A=0;A<26;A++){const C=new g(new qn(.18+d()*.4,10),new Nt({color:jn[A%jn.length]}));C.rotation.x=-Math.PI/2,C.position.set(-Ye/2+1.5+d()*(Ye-3),.02,-rn/2+1.5+d()*(rn-3)),t.add(C)}c(0,os/2,-rn/2,Ye,os,.4,s),c(-Ye/2,os/2,0,.4,os,rn,s),c(Ye/2,os/2,0,.4,os,rn,s);const h=3.4;[-1,1].forEach(A=>{c(A*(Ye/2+h/2)/2,os/2,rn/2,Ye/2-h/2,os,.4,s)}),c(0,os-.5,rn/2,h,1,.4,s),c(0,os,0,Ye,.3,rn,Cn(14999764)),[-6,0,6].forEach(A=>{c(A,os-.3,0,.3,.12,rn-4,new Nt({color:16052444}))});const u=new we(16774370,.5,26,1.6);u.position.set(0,4.6,2),t.add(u);const f=(A,C,O,P,_,v,F=0)=>{const L=new g(new et(P,P,_,12),Cn(v,{metalness:.35,roughness:.5}));L.position.set(A,C,O),L.rotation.y=F,t.add(L);const B=new g(new et(P+.02,P+.02,.05,12),o);return B.position.set(A,C+_/2,O),t.add(B),L};for(let A=0;A<5;A++){const C=-8.4+A*4.2;[-1.6,1.6].forEach(O=>c(C+O*.9,1.6,-rn/2+1.4,.12,3.2,.12,o));for(let O=0;O<4;O++){const P=.5+O*.95;c(C,P,-rn/2+1.4,3.4,.1,1.2,o);for(let _=0;_<5;_++){const v=C-1.35+_*.68,F=jn[(A*3+O+_)%jn.length];f(v,P+.25,-rn/2+1.2,.2,.4,F),_%2===0&&f(v,P+.62,-rn/2+1.6,.18,.3,jn[(A+_+2)%jn.length])}}c(C,.46,-rn/2+2,3.2,.14,.04,new Nt({color:15789280}))}for(let A=0;A<7;A++)for(let C=0;C<4;C++)c(-Ye/2+.35,1.2+C*.62,-6.5+A*.62,.06,.5,.5,Cn(jn[(A+C*2)%jn.length]));c(-Ye/2+.3,2.6,-4.6,.1,.12,5.6,a),c(Ye/2-2.2,.5,-2.5,3,.1,1.4,a),[-1,1].forEach(A=>c(Ye/2-2.2+A*1.2,.25,-2.5,.1,.5,1.2,o)),c(Ye/2-2.6,1.25,-2.5,.9,1.4,.9,Cn(2775706,{metalness:.4})),c(Ye/2-2.6,2.05,-2.5,1,.2,1,r),c(Ye/2-2.6,1.85,-2.5,.5,.3,.1,new Nt({color:15262416})),f(Ye/2-1.3,.72,-2.2,.22,.34,13662762),f(Ye/2-1,.72,-2.8,.2,.3,2783834),c(Ye/2-3.4,.62,-2.5,.6,.14,.5,o),c(Ye/2-3.4,.78,-2.9,.4,.18,.1,r),c(-6.4,.55,4.6,4.4,1.1,1,Cn(12102028)),c(-6.4,1.16,4.6,4.6,.1,1.2,a),c(-4.6,1.45,4.6,.7,.5,.6,r),c(-4.6,1.75,4.35,.5,.3,.06,new Nt({color:9097376}));for(let A=0;A<6;A++)c(-7.8+A*.32,1.3,4.6,.26,.16,.3,Cn(jn[A]));[[-9.2,.22,6.2],[-8.7,.22,6.2],[-9.2,.22,6.7],[-8.7,.66,6.45],[-9.2,.66,6.2]].forEach(([A,C,O],P)=>{f(A,C,O,.24,.42,jn[P%jn.length])}),c(5.2,.45,3.4,1.2,.1,.7,o),[-.5,.5].forEach(A=>c(5.2+A,.22,3.4,.1,.45,.6,o));const x=new g(new et(.32,.28,.42,12),Cn(15262420));x.position.set(5.2,.72,3.4),t.add(x);const y=new g(new N(.9,4.2,.12),a);y.position.set(8.2,2.1,-rn/2+2.2),y.rotation.z=.1,t.add(y);for(let A=0;A<7;A++)c(8.2,.6+A*.55,-rn/2+2.16,.7,.07,.1,a);c(1.5,.1,-2,2.2,.16,1.8,a),c(1,.55,-2.3,.9,.75,.9,Cn(11569754)),c(2.1,.45,-1.7,.8,.6,.8,Cn(10517066)),c(1.2,1.15,-2.3,.7,.5,.7,Cn(12096608)),c(Ye/2-.3,2.6,4.6,.12,2.4,3.4,Cn(15789280));for(let A=0;A<4;A++)for(let C=0;C<5;C++)c(Ye/2-.38,1.8+C*.42,3.3+A*.8,.05,.34,.66,Cn(jn[(A*2+C)%jn.length]));c(Ye/2-1.1,.55,3.2,1.4,.1,.9,a),[-.5,.5].forEach(A=>c(Ye/2-1.1+A,.27,3.2,.1,.55,.8,o));const p=new g(new et(.36,.3,.7,12),Cn(4872806));p.position.set(Ye/2-1.1,.95,2.4),t.add(p);for(let A=0;A<7;A++){const C=new g(new et(.03,.03,.9,6),a);C.position.set(Ye/2-1.3+A*.09,1.5,2.4+A%3*.06),C.rotation.z=.12*(A%2?1:-1),t.add(C)}c(Ye/2-.32,1.3,6.4,.1,.1,2,o);for(let A=0;A<5;A++){const C=new g(new et(.09,.09,.34,8),Cn(15262420));C.position.set(Ye/2-.42,1,5.6+A*.4),t.add(C)}c(-7,1.7,rn/2-.35,6,.12,.7,o),c(-7,2.5,rn/2-.35,6,.12,.7,o);for(let A=0;A<9;A++)f(-9.7+A*.68,1.96,rn/2-.35,.2,.4,jn[A%jn.length]),A<8&&f(-9.7+A*.68,2.76,rn/2-.35,.18,.34,jn[(A+3)%jn.length]);[-9.6,-9.6,-8.8].forEach((A,C)=>{const O=new g(new et(.3,.26,.44,12),Cn(C===2?2775706:15262420));O.position.set(A,.24+(C===2?.44:0),rn/2-1.4),t.add(O)}),Vi(t,{D:rn,doorW:h,H:6});const m=new qt;m.position.set(3.4,0,1.4);const M=new g(new Hi(1.5,1.85,28),new Nt({color:16767370,transparent:!0,opacity:.5,side:Ee}));M.rotation.x=-Math.PI/2,M.position.y=.06,m.add(M),t.add(m);const w={minX:-Ye/2+.9,maxX:Ye/2-.9,minZ:-rn/2+.9,maxZ:rn/2-.9};let S=0;const D=A=>{S+=A,M.scale.setScalar(1+Math.sin(S*2.4)*.05)};return{scene:t,bounds:w,camDist:11,hotspot:{x:3.4,z:1.4,r:2.4},door:{x:0,z:rn/2-1.6,r:1.8},update:D}}const Eb={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function _e(i,t={}){return new $t({color:i,roughness:.9,metalness:0,...t})}let xo=null;function Tb(){if(xo)return xo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return xo=new nn(i),xo.colorSpace=ve,xo.wrapS=xo.wrapT=Ze,xo.repeat.set(5,12),xo}let wo=null;function Ab(){if(wo)return wo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return wo=new nn(i),wo.colorSpace=ve,wo.wrapS=wo.wrapT=Ze,wo.repeat.set(4,14),wo}let vo=null;function Rb(){if(vo)return vo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return vo=new nn(i),vo.colorSpace=ve,vo.wrapS=vo.wrapT=Ze,vo.repeat.set(4,14),vo}let yo=null;function Cb(){if(yo)return yo;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return yo=new nn(i),yo.colorSpace=ve,yo.wrapS=yo.wrapT=Ze,yo.repeat.set(1,6),yo}function Pb(i){if(i.id==="gem")return db(i);if(i.id==="mosque")return ub();if(i.id==="pyramids")return pb();if(i.id==="uni")return mb();if(i.id==="mall")return _b();if(i.id==="cinema")return xb();if(i.id==="party")return wb();if(i.id==="station")return vb();if(i.id==="airport")return yb();if(i.id==="train")return Mb();if(i.id==="tower")return Sb();if(i.id==="ashrafco")return bb();const t=new Ci;t.background=new ie(2365478),t.fog=new ui(2365478,26,48);const e=Eb[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new N(a,.2,c),_e(5521978)),u=new g(new N(2.4,.04,c-1),_e(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new $t({map:Cb(),roughness:1})),t.add(u));const f=_e(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([L,B,H,k,J,X])=>{const at=new g(new N(k,J,X),f);at.position.set(L,B,H),t.add(at)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([F,L])=>{const B=new g(new N(a/2-x/2,l,.3),f);B.position.set(F,l/2,L),t.add(B)});const y=new g(new N(x,.8,.3),f);y.position.set(0,l-.4,c/2),t.add(y),Vi(t,{D:c,doorW:x,H:l});const p=new g(new N(a,.2,c),_e(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let F=0;F<5;F++){const L=new g(new N(a,.22,.3),_e(2760218));L.position.set(0,l-.16,-c/2+2.6+F*5.2),t.add(L)}[6,-2,-9].forEach(F=>{const L=new we(16763274,7,14,2);L.position.set(0,l-.8,F),t.add(L)}),[-1,1].forEach(F=>{for(let L=0;L<9;L++){const B=new g(new Yt(.07,6,5),_e(16767392,{emissive:16757575,emissiveIntensity:1.6}));B.position.set(F*(a/2-1.9),l-.7,-c/2+2+L*2.8),t.add(B)}})}if(i.interior){const F=new rc().load("/emy-world-3d/"+i.interior);F.colorSpace=ve;const L=960/1200,B=a/l;o?(F.repeat.set(1,l/a*L),F.offset.set(0,.22)):s?(F.repeat.set(1,l/a*L),F.offset.set(0,.3)):n?(F.repeat.set(1,l/a*L),F.offset.set(0,.47)):B>L?(F.repeat.set(L/B,1),F.offset.set((1-L/B)/2,0)):(F.repeat.set(1,B/L),F.offset.set(0,(1-B/L)/2));const H=new g(new be(a-.3,l-.2),new Nt({map:F,toneMapped:!1}));H.position.set(0,(l-.2)/2,-c/2+.19),t.add(H)}const m=new g(new be(6,1.7),new Nt({map:L2(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const pt=new g(new be(11,5.4),new Nt({color:16773839}));pt.position.set(0,2.6,-c/2+.3),t.add(pt);const rt=new g(new N(11.8,6.2,.3),_e(1774112));rt.position.set(0,2.6,-c/2+.05),t.add(rt)}const F=_e(6039090),L=_e(6958138),B=_e(2756632),H=5,k=4,J=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),X=_e(2831696),at=_e(9068357);for(let pt=0;pt<H;pt++)for(const rt of[-1,1])for(let St=0;St<k;St++){const zt=rt*(1.7+St*.92),lt=-4.9+pt*1.5,xt=.06+pt*.13,Dt=new qt;Dt.position.set(zt,xt,lt),t.add(Dt);const Ft=new g(new N(.66,xt+.06,.7),B);Ft.position.y=-(xt+.06)/2+.02,Dt.add(Ft);const te=new g(new N(.64,.16,.6),F);te.position.set(0,.3,.02),Dt.add(te);const Qt=new g(new N(.64,.62,.13),L);Qt.position.set(0,.6,-.24),Qt.rotation.x=-.14,Dt.add(Qt);const Ct=new g(new N(.5,.16,.14),F);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Dt.add(Ct);for(const Ut of[-1,1]){const dt=new g(new N(.09,.12,.58),B);dt.position.set(Ut*.365,.44,0),Dt.add(dt)}if(J.has(`${pt}-${rt>0?1:0}-${St}`)){const Ut=new g(new Bi(.16,.22,3,10),X);Ut.position.set(0,.62,-.06),Ut.scale.set(1,1,.7),Dt.add(Ut);const dt=new g(new Yt(.095,12,10),at);dt.position.set(0,.94,-.08),Dt.add(dt);const E=new g(new Yt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),_e(2759700));E.position.set(0,.95,-.09),Dt.add(E);for(const tt of[-1,1]){const j=new g(new Bi(.075,.22,3,8),X);j.position.set(tt*.1,.4,.2),j.rotation.x=Math.PI*.42,Dt.add(j)}}}}else if(r){h.material=new $t({map:o?Rb():s?Ab():Tb(),roughness:1});const F=_e(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(H=>{[-1,1].forEach(k=>{const J=H.z0-H.z1,X=new g(new N(.4,l,J),F);if(X.position.set(k*H.x,l/2,(H.z0+H.z1)/2),t.add(X),H.x>a/2-2.5){const at=new g(new N(.1,.5,J-.4),_e(o?9187130:s?3108730:12077119));at.position.set(k*(H.x-.24),2.9,(H.z0+H.z1)/2),t.add(at)}})});const B=new g(new N(a,l,.4),F);if(B.position.set(0,l/2,-c/2-.1),t.add(B),n){const H=new qt;H.position.set(-3.1,0,7.5);const k=new g(new N(2.6,2.5,2.2),_e(15786696));k.position.y=1.25,H.add(k);for(let St=0;St<5;St++){const zt=new g(new N(.5,2.5,2.22),_e(St%2?12077119:15786696));zt.position.set(-1.04+St*.52,1.25,0),H.add(zt)}const J=new g(new N(2.8,.14,2.4),_e(15258798));J.position.y=1.05,H.add(J);const X=new g(new N(2.9,.12,1.1),_e(12077119));X.position.set(0,2.7,1.5),X.rotation.x=-.22,H.add(X),t.add(H);const at=new qt;at.position.set(3.2,0,5.5);const pt=new g(new N(1.8,.1,.5),_e(9071172));pt.position.y=.45,at.add(pt);const rt=new g(new N(1.8,.45,.1),_e(9071172));rt.position.set(0,.75,-.2),at.add(rt),[-.7,.7].forEach(St=>{const zt=new g(new N(.12,.45,.42),_e(7032625));zt.position.set(St,.22,0),at.add(zt)}),t.add(at)}(s||o)&&([-2.6,2.6].forEach((H,k)=>{const J=new qt;J.position.set(H,0,o?k?.4:3.8:k?4.6:8.4);const X=new g(new et(.72,.72,.08,20),_e(15127472));X.position.y=.74,J.add(X);const at=new g(new et(.07,.09,.74,8),_e(4864556));at.position.y=.37,J.add(at);const pt=new g(new et(.34,.34,.06,12),_e(3812900));pt.position.y=.03,J.add(pt),[-1,1].forEach(rt=>{const St=new g(new N(.5,.06,.5),_e(9071172));St.position.set(rt*.95,.46,0),J.add(St);const zt=new g(new N(.06,.5,.5),_e(9071172));zt.position.set(rt*1.18,.72,0),J.add(zt);const lt=new g(new N(.44,.44,.06),_e(7032625));lt.position.set(rt*.95,.22,0),J.add(lt)}),t.add(J)}),[-1,1].forEach(H=>{const k=new g(new et(.42,.32,.7,10),_e(11037002));k.position.set(H*(a/2-1.6),.35,2.2),t.add(k);const J=new g(new Yt(.55,10,8),_e(4156218));J.position.set(H*(a/2-1.6),1.05,2.2),t.add(J)})),[8,1,-6].forEach(H=>{[-1,1].forEach(k=>{const J=new g(new et(.07,.09,3.2,8),_e(3813414));J.position.set(k*(a/2-.9),1.6,H),t.add(J);const X=new g(new Yt(.16,10,8),_e(16767392,{emissive:16757575,emissiveIntensity:1.4}));X.position.set(k*(a/2-.9),3.3,H),t.add(X);const at=new we(16760954,5,11,2);at.position.set(k*(a/2-.9),3.2,H),t.add(at)})})}else if(e==="gallery"){for(let F=0;F<4;F++){const L=new g(new N(1.6,1.1,1.6),_e(15128248));L.position.set(-3.9+F*2.6,.55,-4.6),t.add(L);const B=new g(new N(1.2,1.2,1.2),_e(10475240,{transparent:!0,opacity:.35,roughness:.1}));B.position.set(-3.9+F*2.6,1.8,-4.6),t.add(B);const H=new g(new Fl(.32,0),_e(16767370,{emissive:6967840}));H.position.set(-3.9+F*2.6,1.8,-4.6),t.add(H)}[-1,1].forEach(F=>{const L=new g(new et(.5,.55,l,10),_e(15128248));L.position.set(F*(a/2-.8),l/2,2),t.add(L)})}else{const F=new g(new et(1.4,1.4,.15,16),_e(15128248));F.position.set(0,.9,-4.5),t.add(F);const L=new g(new et(.16,.16,.9,8),_e(7034176));L.position.set(0,.45,-4.5),t.add(L);const B=new g(new N(5,2.4,.5),_e(9136970));B.position.set(-5,1.2,-c/2+.5),t.add(B);const H=new g(new qn(2.4,20),_e(14048384));H.rotation.x=-Math.PI/2,H.position.set(0,.02,-2.5),t.add(H)}const M=new qt;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const w=new g(new In(r?.9:1.2,r?.07:.09,8,24),_e(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));w.rotation.x=-Math.PI/2,w.position.y=.06,M.add(w);const S=new g(new qn(r?.55:.75,20),_e(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));S.rotation.x=-Math.PI/2,S.position.y=.03,M.add(S);const D=new we(16763274,n?2.5:5,6,2);if(D.position.set(0,1.2,0),M.add(D),r){const F=new g(new et(.02,.02,2.2,6),_e(2761504));F.position.y=l-1.1,M.add(F);const L=new g(new Pn(.5,.42,12,1,!0),_e(9071162,{side:Ee}));L.position.y=l-2.3,M.add(L);const B=new g(new Yt(.15,10,8),_e(16769968,{emissive:16760944,emissiveIntensity:1.6}));B.position.y=l-2.45,M.add(B)}t.add(M);const A=new Pi(16770756,4864564,1.25);t.add(A);const C=new we(16763274,15,r?22:20,2);if(C.position.set(0,l-.6,r?6:1),t.add(C),!r){const F=new we(16765600,12,16,2);F.position.set(0,l-1.4,c/2-3.2),t.add(F)}const O=new we(11059455,40,20,2);O.position.set(0,3,-c/2+1.4),t.add(O);const P=new we(16752320,24,18,2);P.position.set(-5,2.6,-4),t.add(P);let _=0;const v=F=>{_+=F,S.scale.setScalar(1+Math.sin(_*2.2)*.08),w.scale.setScalar(1+Math.sin(_*3)*.04),D.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:v}}const ml=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],ac=ml.length;let nl=null;function D1(){if(nl)return nl;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),nl=new nn(i),nl}function Ws(i,t={}){return new $t({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function Ib(i,t){const e=new qt,n=Ws(t),s=Ws(new ie(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Ws(1781611),r=Ws(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new et(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new Yt(.055,8,6),Ws(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const x=f/8*Math.PI*2,y=new g(new N(.014,.3,.014),o);y.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(y)}const l=new g(new Pn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new Yt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new et(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new In(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new et(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new et(.078,.078,.06,14),Ws(8004624));r.position.y=.12,e.add(r);const a=new g(new et(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new et(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new et(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new et(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new Yt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new et(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new et(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new Yt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Ws(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new Fl(.072,0),r),u=new W(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new Bi(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new Yt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new Pn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new In(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new N(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new et(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new et(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new et(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new qn(.105,20),Ws(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new Yt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new et(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new et(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new N(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new Yt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new In(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new et(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new et(.155,.155,.012,16),Ws(16250086));r.position.y=.265,e.add(r);const a=new g(new In(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new et(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new et(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new N(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let Mo=null;function Lb(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;Mo=Mo||new t,Mo.state==="suspended"&&Mo.resume();const e=Mo.currentTime;[880,1320].forEach((n,s)=>{const o=Mo.createOscillator(),r=Mo.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(Mo.destination),o.start(a),o.stop(a+.36)})}catch{}}function Db({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(y,p,m,M,w){const S=new qt;S.position.set(p,m,M);const D=Ib(y.kind,y.color);D.scale.setScalar(.75),S.add(D);const A=[];D.traverse(P=>{P.isMesh&&P.material&&P.material.emissiveIntensity!==void 0&&A.push(P.material)});const C=new n1(new dh({map:D1(),color:y.color,transparent:!0,blending:$r,depthWrite:!1,opacity:.32}));C.scale.setScalar(.8),C.position.y=.18,S.add(C),w.add(S);const O={def:y,group:S,glow:C,mats:A,baseY:m,phase:Math.random()*6.28,scene:w};return n.push(O),O}function c(y){y.scene.remove(y.group),y.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(y);p>=0&&n.splice(p,1)}function l(y,p,m){const M=[];for(let w=0;w<14;w++){const S=new n1(new dh({map:D1(),color:m,transparent:!0,blending:$r,depthWrite:!1,opacity:1})),D=Math.random()*Math.PI*2,A=.6+Math.random()*1.4;S.position.copy(p),S.scale.setScalar(.14+Math.random()*.1),S.userData.v=new W(Math.cos(D)*(.6+Math.random()),A,Math.sin(D)*(.6+Math.random())),y.add(S),M.push(S)}s.push({sprites:M,life:0})}function d(y){const p=y.group.position.clone();p.y+=.25;const m=y.scene,M=y.def.color;c(y),l(m,p,M),Lb(e.size),e.has(y.def.id)||e.add(y.def.id),i&&i(y.def,e.size),e.size>=ac&&!r&&(r=!0,t&&t())}function h(y,p){ml.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const M=p.places.get(m.street.near);if(!M)return;const w=M.entrance.x-M.center.x,S=M.entrance.z-M.center.z,D=Math.hypot(w,S)||1,A=w/D,C=S/D,O=M.entrance.x+A*2.6-C*m.street.side*3.4,P=M.entrance.z+C*2.6+A*m.street.side*3.4,_=(p.heightAt(O,P)||0)+.78;a(m,O,_,P,y)})}function u(y,p){ml.filter(m=>m.place===y).forEach(m=>{if(e.has(m.id)||n.some(D=>D.def.id===m.id))return;const M=p.bounds,w=m.side*Math.max(1.2,M.maxX-1.9),S=M.minZ+m.depth*(M.maxZ-M.minZ);a(m,w,.78,S,p.scene)})}function f(y,p,m){o+=y;for(let M=n.length-1;M>=0;M--){const w=n[M];if(!(w.scene===m))continue;w.group.position.y=w.baseY+Math.sin(o*1.7+w.phase)*.07,w.group.rotation.y+=y*.9;const D=.55+.45*Math.sin(o*2.4+w.phase);w.glow.scale.setScalar(.72+D*.3),w.glow.material.opacity=.22+D*.22;for(const O of w.mats)O.emissiveIntensity=.34+D*.42;const A=w.group.position.x-p.x,C=w.group.position.z-p.z;A*A+C*C<1.15*1.15&&d(w)}for(let M=s.length-1;M>=0;M--){const w=s[M];w.life+=y;const S=w.life/.85;for(const D of w.sprites)D.position.addScaledVector(D.userData.v,y),D.userData.v.y-=y*2.2,D.material.opacity=Math.max(0,1-S);if(S>=1){for(const D of w.sprites)D.parent&&D.parent.remove(D),D.material.dispose();s.splice(M,1)}}}function x(y){e.clear(),(y||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=ac}return{addStreet:h,addInterior:u,update:f,setFound:x,get found(){return e},get count(){return e.size},get items(){return ml},live:n}}function Ub(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new nn(i);return n.colorSpace=ve,n.wrapS=n.wrapT=Ze,n.repeat.set(18,18),n}function Nb(){const i=new qt,t=new $t({color:7031342,roughness:.85}),e=new $t({color:14272676,roughness:.8}),n=new $t({color:15918797,roughness:.95,side:Ee,emissive:16767392,emissiveIntensity:.12}),s=new g(new N(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const x=new g(new Pn(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,f*3.4),i.add(x)});const o=new g(new N(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const x=new g(new N(.1,.16,5.2),e);x.position.set(f*1.1,.6,0),i.add(x)});const r=new g(new et(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new et(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new Fn,n),l=new Fn;l.setAttribute("position",new Xe([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new Yt(.14,10,8),new $t({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new et(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new we(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function Fb({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new be(300,340),new $t({map:Ub(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new $t({color:12428926,roughness:1}),o=new g(new N(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new $t({color:8018490,roughness:.95}),a=new g(new N(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let y=0;y<4;y++)[-1,1].forEach(p=>{const m=new g(new et(.13,.13,1.6,7),r);m.position.set(t+1.5+y*4,e+.1,p*1.5),i.add(m)});const c=Nb();c.visible=!1,i.add(c);const l=new y2([new W(t+8,0,0),new W(t+26,0,6),new W(t+48,0,-18),new W(t+40,0,-52),new W(t+10,0,-46),new W(t+2,0,-8),new W(t+8,0,0)]);let d=0,h=!1;const u=42,f=new W,x=new W;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(y,p,m){if(!h)return null;d=Math.min(1,d+y/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),x),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(x.x-f.x,x.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const w=new W(Math.sin(M),0,Math.cos(M)),S=c.position.y+.56;return p.position.set(f.x+w.x*.6,S,f.z+w.z*.6),p.rotation.y=M,m&&(m.position.set(f.x-w.x*1.1+w.z*.5,S,f.z-w.z*1.1-w.x*.5),m.rotation.y=M),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const an=i=>document.getElementById(i),U2="emyworld3d.save.v1",$s=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),me={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Xa=!1;const na=an("game"),Ls=new RM({canvas:na,antialias:!0,powerPreference:"high-performance"});Ls.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ls.setSize(window.innerWidth,window.innerHeight);Ls.outputColorSpace=ve;Ls.toneMapping=G1;Ls.toneMappingExposure=1.12;Ls.shadowMap.enabled=!0;Ls.shadowMap.type=H1;const yi=new vi(58,window.innerWidth/window.innerHeight,.1,500),sn=new Ci;sn.background=new ie(16238224);sn.fog=new ui(16238224,110,420);const ja=new W(-.62,.3,-.72).normalize(),N2=new g(new Yt(320,32,20),new Rs({side:di,depthWrite:!1,uniforms:{top:{value:new ie(3878758)},mid:{value:new ie(13197662)},low:{value:new ie(16758906)},bot:{value:new ie(16769200)},sunDir:{value:ja}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));sn.add(N2);const Rl=new g(new qn(7,32),new Nt({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Cl=new g(new qn(15,32),new Nt({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:$r}));Rl.renderOrder=-2;Cl.renderOrder=-3;sn.add(Cl);sn.add(Rl);const Ob=new Pi(16769725,11044703,1.75);sn.add(Ob);const hi=new Is(16761466,2.4);hi.position.copy(ja).multiplyScalar(90);hi.castShadow=!0;hi.shadow.mapSize.set(1024,1024);hi.shadow.camera.left=-42;hi.shadow.camera.right=42;hi.shadow.camera.top=42;hi.shadow.camera.bottom=-42;hi.shadow.camera.near=1;hi.shadow.camera.far=220;hi.shadow.bias=-8e-4;hi.shadow.normalBias=.04;sn.add(hi);sn.add(hi.target);const F2=new Is(10467040,.5);F2.position.set(30,18,40);sn.add(F2);const O2=new Is(16760970,.95);O2.position.set(34,26,88);sn.add(O2);const _h=new qt,Bb=new Nt({color:8215122,fog:!0}),U1=new Nt({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new N(s,n,s),i%3===0?U1:Bb);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,_h.add(o),i%7===0){const r=new g(new et(.9,1.5,n+14,8),U1);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),_h.add(r)}}sn.add(_h);const un=nb(sn),cr=Db({onPick:(i,t)=>{me.found.push(i.id),Lo(),ki(),js(`وجدت ${i.name} — ${$s(t)} من ${$s(ac)}`,3e3)},onAllFound:()=>{me.unlockedRide=!0,ki(),js("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Gh(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Gh(sn);await Promise.race([un.ready,new Promise(i=>setTimeout(i,5e3))]);cr.addStreet(sn,un);let xh=-1/0;un.places.forEach(i=>{xh=Math.max(xh,i.center.x)});const cc=Fb({scene:sn,dockX:xh+18}),Xt=D2({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=D2({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});sn.add(Xt.root);sn.add(ge.root);Gh(Xt.root);Gh(ge.root);const Pl=Math.PI/2,Es=new W(-20,.06,0);Xt.root.position.copy(Es);Xt.root.rotation.y=Pl;ge.root.position.set(Es.x+1.2,.12,Es.z+1.6);const nr=new qt,kl=new g(new In(1.6,.1,8,30),new Nt({color:16767370,transparent:!0,opacity:.95}));kl.rotation.x=-Math.PI/2;kl.position.y=.16;const Wh=new g(new et(.8,.8,8,14,1,!0),new Nt({color:16767370,transparent:!0,opacity:.14,side:Ee,depthWrite:!1}));Wh.position.y=4;nr.add(kl,Wh);sn.add(nr);const Re={yaw:Pl+Math.PI,pitch:.33,dist:10.5},wn=new W(Es.x,1.2,Es.z);let B2=-10,qr="third";const rs=new URLSearchParams(location.search);if(rs.has("px")){const i=parseFloat(rs.get("px")),t=parseFloat(rs.get("pz")),e=un.heightAt(i,t);Xt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),Re.yaw=parseFloat(rs.get("yaw")||"0"),Re.pitch=parseFloat(rs.get("pitch")||"0.33"),Re.dist=parseFloat(rs.get("dist")||"10.5"),wn.set(i,1.2,t),rs.has("pyaw")&&(Xt.root.rotation.y=parseFloat(rs.get("pyaw")))}const N1=rs.has("pyaw")?parseFloat(rs.get("pyaw")):null;function v0(i){for(const t of un.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const il={x:-14.45,z:-28.2},zb={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(zb).map(([i,t])=>[i,{pos:[t.pos[0]+il.x,t.pos[1],t.pos[2]+il.z],target:[t.target[0]+il.x,t.target[1],t.target[2]+il.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function kb(i){if(window.__freeCam){const r=window.__freeCam;yi.position.set(r.pos[0],r.pos[1],r.pos[2]),yi.lookAt(r.target[0],r.target[1],r.target[2]),Xt.root.visible=!1,ge.root.visible=!1;return}if(qr==="first"){const r=Xt.root.position.clone();r.y+=1.62;const a=new W(Math.sin(Xt.root.rotation.y),0,Math.cos(Xt.root.rotation.y));r.addScaledVector(a,.14),yi.position.copy(r);const c=new W(-Math.sin(Re.yaw)*Math.cos(Re.pitch),-Math.sin(Re.pitch),-Math.cos(Re.yaw)*Math.cos(Re.pitch));yi.lookAt(r.clone().add(c)),Xt.root.visible=!1;return}Xt.root.visible=!0;const t=(un.interiors||[]).find(r=>wn.x>r.minX&&wn.x<r.maxX&&wn.z>r.minZ&&wn.z<r.maxZ),e=t?Math.min(Re.dist,4.4):Re.dist,n=new W(Math.sin(Re.yaw)*Math.cos(Re.pitch),Math.sin(Re.pitch),Math.cos(Re.yaw)*Math.cos(Re.pitch)).multiplyScalar(e);let s=wn.clone().add(n);if(or==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=wn.clone().add(r.clone().multiplyScalar(e*c));if(v0(l))break;a=l}a?s=a:(s=wn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=wn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Ys.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Ys.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),or==="interior"&&hs){const r=hs.bounds,a=Ys.clamp(s.x,r.minX+.4,r.maxX-.4),c=Ys.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(v0(s)){const r=s.clone().sub(wn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=wn.clone().add(r.clone().multiplyScalar(c));if(!v0(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);yi.position.lerp(s,o),yi.lookAt(wn)}const Ks={x:0,y:0,active:!1},as=new Set,Yr=an("joyBase"),Hb=an("joyKnob");let Il=null,wh={x:0,y:0};const Ga=46;function z2(i,t){Hb.style.transform=`translate(${i}px, ${t}px)`}Yr.addEventListener("pointerdown",i=>{Il=i.pointerId;const t=Yr.getBoundingClientRect();wh={x:t.left+t.width/2,y:t.top+t.height/2},Yr.setPointerCapture(i.pointerId),H2(i),i.preventDefault()});Yr.addEventListener("pointermove",i=>{i.pointerId===Il&&H2(i)});function k2(i){i.pointerId===Il&&(Il=null,Ks.x=0,Ks.y=0,Ks.active=!1,z2(0,0))}Yr.addEventListener("pointerup",k2);Yr.addEventListener("pointercancel",k2);function H2(i){let t=i.clientX-wh.x,e=i.clientY-wh.y;const n=Math.hypot(t,e);n>Ga&&(t=t/n*Ga,e=e/n*Ga),z2(t,e),Ks.x=t/Ga,Ks.y=-e/Ga,Ks.active=!0}let lc=null,gl={x:0,y:0};na.addEventListener("pointerdown",i=>{lc=i.pointerId,gl={x:i.clientX,y:i.clientY},na.setPointerCapture(i.pointerId)});na.addEventListener("pointermove",i=>{if(i.pointerId!==lc)return;const t=i.clientX-gl.x,e=i.clientY-gl.y;gl={x:i.clientX,y:i.clientY},Re.yaw-=t*.006,Re.pitch=Ys.clamp(Re.pitch+e*.004,.08,1),B2=performance.now()/1e3});na.addEventListener("pointerup",i=>{i.pointerId===lc&&(lc=null)});na.addEventListener("pointercancel",()=>{lc=null});window.addEventListener("keydown",i=>as.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>as.delete(i.key.toLowerCase()));function Vb(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let F1=null;function js(i,t=3600){const e=an("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(F1),F1=setTimeout(()=>e.classList.add("hidden"),t)}function Lo(){an("coins").textContent=$s(me.coins),an("stops").textContent=`محطة ${$s(me.stopsDone)} / ١٣`;const i=me.love>=15?3:me.love>=10?2:me.love>=5?1:0;an("love").textContent=`القرب: ${bs.loveTiers[i]}`,an("found").textContent=`${$s(me.found.length)} / ${$s(ac)}`}function Co(i,t){const e=an("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function ki(){if(Xa)try{localStorage.setItem(U2,JSON.stringify({v:1,coins:me.coins,love:me.love,stopsDone:me.stopsDone,visited:me.visited,found:me.found,x:Xt.root.position.x,z:Xt.root.position.z,inside:me.inside,cam:qr,introSeen:me.introSeen,savedAt:Date.now()}))}catch{}}function Gb(){try{const i=localStorage.getItem(U2);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function Wb(i){me.coins=i.coins||0,me.love=i.love||0,me.stopsDone=i.stopsDone||0,me.visited=Array.isArray(i.visited)?i.visited.slice():[],me.found=Array.isArray(i.found)?i.found.slice():[],cr.setFound(me.found),me.introSeen=!!i.introSeen,i.cam&&G2(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Xt.root.position.set(i.x,un.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,un.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),wn.set(i.x,1.2,i.z)),Lo(),i.inside&&Hh(i.inside)&&qh(i.inside,!0)}function Xb(){me.coins=0,me.love=0,me.stopsDone=0,me.visited=[],me.found=[],cr.setFound([]),Xt.root.position.copy(Es),ge.root.position.set(Es.x+1.2,.12,Es.z+1.6),wn.set(Es.x,1.2,Es.z),Xt.root.rotation.y=Pl,Re.yaw=Pl+Math.PI,Lo()}function O1({title:i,lines:t=[],buttons:e=[]}){an("ovTitle").textContent=i;const n=an("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=an("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),an("overlay").classList.remove("hidden")}function sl(){an("overlay").classList.add("hidden")}function qb(){const i=an("placesList");i.innerHTML="";let t=null,e=null;if(me.inside)t=me.inside,e="in";else{let s=1/0;Ro.forEach(o=>{const r=un.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Xt.root.position.x,r.entrance.z-Xt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(Ro.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(me.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?$s(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{an("placesPanel").classList.add("hidden"),me.inside&&Hl(!0);const l=un.places.get(s.id);Xt.root.position.set(l.entrance.x,un.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),wn.set(l.entrance.x,1.2,l.entrance.z),Xh(l,l.entrance.x,l.entrance.z),js(s.blurb,5200),ki()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}an("placesBtn").onclick=()=>{an("placesPanel").classList.remove("hidden"),qb()};an("closePlaces").onclick=()=>an("placesPanel").classList.add("hidden");const y0=new Map;let hs=null,or="street";function Xh(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Xt.root.rotation.y=Math.atan2(n,s),Re.yaw=Math.atan2(-n,-s))}function qh(i,t=!1){const e=Hh(i);if(!e)return;if(!y0.has(i)){const s=Pb(e);cr.addInterior(i,s),y0.set(i,s)}const n=y0.get(i);hs=n,or="interior",me.inside=i,sn.remove(Xt.root),sn.remove(ge.root),sn.remove(nr),n.scene.add(Xt.root),n.scene.add(ge.root),Xt.root.position.set(0,0,1.6),Xt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),wn.set(0,1.6,1.6),Re.dist=n.camDist||11,Re.yaw=0,Re.pitch=.33,an("exitBtn").classList.remove("hidden"),Co(null),t||js(e.blurb,4200),ki()}function Hl(i=!1){const t=me.inside;if(!t)return;const e=un.places.get(t);hs.scene.remove(Xt.root),hs.scene.remove(ge.root),sn.add(Xt.root),sn.add(ge.root),sn.add(nr),Xt.root.position.set(e.entrance.x,un.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),wn.set(e.entrance.x,1.2,e.entrance.z),Xh(e,e.entrance.x,e.entrance.z+2.2),Re.dist=11,or="street",me.inside=null,hs=null,an("exitBtn").classList.add("hidden"),Co(null),i||ki()}an("exitBtn").onclick=()=>Hl(!1);function V2(){cc.active||(or==="interior"&&Hl(!0),cc.start(),Re.yaw=-Math.PI/2,Re.pitch=.26,Re.dist=9.5,js("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function Yb(){const i=un.places.get("nile");i&&(Xt.root.position.set(i.entrance.x,un.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),wn.set(i.entrance.x,1.2,i.entrance.z),Xh(i,i.entrance.x,i.entrance.z+2.2),Re.dist=11,js("وصلنا المرسى تاني",3600),ki())}function G2(i,t){qr=i==="first"?"first":"third",Xt.root.visible=qr==="third",an("camBtn").textContent=qr==="third"?"أول شخص":"خلف الشخص",t||ki()}an("camBtn").onclick=()=>G2(qr==="third"?"first":"third",!1);function $b(){return FS.find(i=>!me.visited.includes(i.id))||null}function Zb(i){if(me.visited.includes(i.id))return;me.visited.push(i.id),me.stopsDone=me.visited.length,me.coins+=5,Lo();const t=13-me.stopsDone;js(`محطة ${$s(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${$s(t)}`:" · خلصت الجولة!"}`,4200),ki()}const bo=new W;let B1=0,ol=0,M0=0;function W2(){let i=Ks.x,t=Ks.y,e=Math.hypot(i,t);return e<.12&&(i=(as.has("d")||as.has("arrowright")?1:0)-(as.has("a")||as.has("arrowleft")?1:0),t=(as.has("w")||as.has("arrowup")?1:0)-(as.has("s")||as.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Qa(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function _l(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,Vb(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Qa(i.root.rotation.y,r,Math.min(1,n*12))}function Kb(i){const{ix:t,iy:e,mag:n}=W2(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new W(-Math.sin(Re.yaw),0,-Math.cos(Re.yaw)),u=new W(Math.cos(Re.yaw),0,-Math.sin(Re.yaw));bo.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||as.has("shift");const f=o?5.2:2.3;_l(Xt,bo,f,i,un.colliders,un.heightAt),Xt.play(o?"run":"walk"),Xt.mixer.timeScale=Ys.clamp(f/(o?3.23:1.6),.7,1.9),M0+=f*i,performance.now()/1e3-B2>1.1&&(Re.yaw=Qa(Re.yaw,Xt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new W(-bo.x,0,-bo.z).multiplyScalar(.35),y=new W(bo.z,0,-bo.x).multiplyScalar(.5),p=Xt.root.position.clone().add(x).add(y),m=p.clone().sub(ge.root.position);m.y=0;const M=m.length();if(M>14)ge.root.position.set(p.x,Xt.root.position.y,p.z),ge.play("idle");else if(M>.35){const w=m.normalize(),S=Math.min(f*1.15,6.2);_l(ge,w,S,i,un.colliders,un.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=Qa(ge.root.rotation.y,Xt.root.rotation.y,Math.min(1,i*4));ol+=i,ol>17&&(ol=0,js(bs.emyLines[B1%bs.emyLines.length],4200),B1+=1)}else{Xt.play("idle");const l=new W(Math.sin(Xt.root.rotation.y),0,Math.cos(Xt.root.rotation.y)),d=Xt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new W(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(ge.root.position);h.y=0;const u=h.length();if(u>8)ge.root.position.set(d.x,Xt.root.position.y,d.z),ge.root.rotation.y=Xt.root.rotation.y,ge.play("idle");else if(u>.26){const f=h.normalize();_l(ge,f,1.9,i,un.colliders,un.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=Qa(ge.root.rotation.y,Xt.root.rotation.y,Math.min(1,i*4));ol=0}wn.lerp(new W(Xt.root.position.x,Xt.root.position.y+1.25,Xt.root.position.z),Math.min(1,i*8));const r=$b();if(r){const l=un.places.get(r.id);nr.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(M0*1.6)*.06;kl.scale.setScalar(d),Wh.material.opacity=.1+Math.sin(M0*1.6)*.03,nr.visible=!0}else nr.visible=!1;let a=null,c=1e9;for(const l of Ro){const d=un.places.get(l.id),h=Math.hypot(d.entrance.x-Xt.root.position.x,d.entrance.z-Xt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&Zb(a.place),a.place.id==="villa"?Co(null):Co(a.place.enterLabel,()=>qh(a.place.id))):Co(null),cr.update(i,Xt.root.position,sn),un.update(i)}function Jb(i){const{ix:t,iy:e,mag:n}=W2();if(n>.12){const c=t/n,l=e/n,d=new W(-Math.sin(Re.yaw),0,-Math.cos(Re.yaw)),h=new W(Math.cos(Re.yaw),0,-Math.sin(Re.yaw));bo.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=Xt.root.position.clone();_l(Xt,bo,u,i,[],()=>0);const x=hs.bounds;Xt.root.position.x=Ys.clamp(Xt.root.position.x,x.minX,x.maxX),Xt.root.position.z=Ys.clamp(Xt.root.position.z,x.minZ,x.maxZ-1.6),Xt.play("walk"),Xt.mixer.timeScale=Ys.clamp(u/1.6,.7,1.9);const y=f.clone().sub(ge.root.position);if(y.y=0,y.length()>.5){const p=y.normalize();ge.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),ge.root.rotation.y=Qa(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Xt.play("idle"),ge.play("idle");wn.lerp(new W(Xt.root.position.x,Xt.root.position.y+1.15,Xt.root.position.z),Math.min(1,i*8));const o=hs.hotspot,r=Math.hypot(Xt.root.position.x-o.x,Xt.root.position.z-o.z),a=Hh(me.inside);r<o.r+.8?me.inside==="nile"&&me.found.length>=ac?Co("اركب الفلوكة",()=>V2()):Co(a.hotspotLabel,()=>{me.coins+=2,me.love+=1,Lo(),js(`${a.hotspotLabel} — +٢ عملة`,3200),ki()}):Co(bs.exit,()=>Hl(!1)),cr.update(i,Xt.root.position,hs.scene),hs.update(i)}const jb=new MS;let z1=!1;function X2(){const i=Math.min(jb.getDelta(),.05);if(cc.active){const e=cc.update(i,Xt.root,ge.root);wn.lerp(new W(Xt.root.position.x,Xt.root.position.y+1.15,Xt.root.position.z),Math.min(1,i*8)),Xt.play("idle"),ge.play("idle"),e&&e.done&&Yb()}else or==="street"?Kb(i):Jb(i);N1!==null&&(Xt.root.rotation.y=N1),kb(i),Xt.mixer.update(i),ge.mixer.update(i);const t=Xt.root.position;hi.position.copy(t).addScaledVector(ja,90),hi.target.position.copy(t),hi.target.updateMatrixWorld(),N2.position.copy(yi.position),Cl.position.copy(yi.position).addScaledVector(ja,300),Rl.position.copy(yi.position).addScaledVector(ja,300),Cl.lookAt(yi.position),Rl.lookAt(yi.position),Ls.render(or==="street"?sn:hs.scene,yi),z1||(z1=!0,an("loading").classList.add("hidden"),Qb()),requestAnimationFrame(X2)}function Qb(){if(rs.has("px")){sl(),me.introSeen=!0,Xa=!0,Lo();return}const i=Gb();i&&i.introSeen?O1({title:bs.resume,lines:[],buttons:[{label:bs.resumeYes,cls:"primary",onClick:()=>{sl(),Xa=!0,Wb(i)}},{label:bs.resumeNo,cls:"ghost",onClick:()=>{sl(),Xb(),me.introSeen=!0,Xa=!0,ki()}}]}):O1({title:bs.title,lines:bs.intro,buttons:[{label:bs.start,cls:"primary",onClick:()=>{sl(),me.introSeen=!0,Xa=!0,ki()}}]}),Lo()}window.__dbg={player:Xt,emy:ge,cam:Re,camera:yi,scene:sn,renderer:Ls,input:Ks,enterPlace:qh,collectibles:cr,ride:cc,startRide:V2,state:me,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{yi.aspect=window.innerWidth/window.innerHeight,yi.updateProjectionMatrix(),Ls.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&ki()});window.addEventListener("pagehide",ki);Lo();X2();
