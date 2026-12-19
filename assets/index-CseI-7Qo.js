(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zd="169",Og=0,k0=1,Bg=2,mm=1,gm=2,qi=3,Cs=0,Yn=1,$e=2,Es=0,Bo=1,Go=2,H0=3,V0=4,zg=5,Js=100,kg=101,Hg=102,Vg=103,Gg=104,Wg=200,Xg=201,qg=202,Yg=203,od=204,rd=205,$g=206,Kg=207,Zg=208,Jg=209,jg=210,Qg=211,t1=212,e1=213,n1=214,ad=0,cd=1,ld=2,Wo=3,dd=4,hd=5,ud=6,fd=7,_m=0,i1=1,s1=2,Ts=0,o1=1,r1=2,a1=3,vm=4,c1=5,l1=6,d1=7,xm=300,Xo=301,qo=302,pd=303,md=304,gc=306,Ke=1e3,En=1001,gd=1002,ai=1003,h1=1004,ua=1005,gi=1006,ml=1007,Qs=1008,Qi=1009,wm=1010,ym=1011,qr=1012,Jd=1013,eo=1014,Yi=1015,jo=1016,jd=1017,Qd=1018,Yo=1020,Mm=35902,Sm=1021,bm=1022,vi=1023,Em=1024,Tm=1025,zo=1026,$o=1027,Am=1028,th=1029,Rm=1030,eh=1031,nh=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,_d=35840,vd=35841,xd=35842,wd=35843,yd=36196,Md=37492,Sd=37496,bd=37808,Ed=37809,Td=37810,Ad=37811,Rd=37812,Cd=37813,Pd=37814,Id=37815,Ld=37816,Dd=37817,Ud=37818,Nd=37819,Fd=37820,Od=37821,Ka=36492,Bd=36494,zd=36495,Cm=36283,kd=36284,Hd=36285,Vd=36286,u1=2200,f1=2201,p1=2202,ic=2300,Gd=2301,gl=2302,No=2400,Fo=2401,sc=2402,ih=2500,m1=2501,g1=3200,_1=3201,Pm=0,v1=1,bs="",Me="srgb",Ls="srgb-linear",sh="display-p3",_c="display-p3-linear",oc="linear",nn="srgb",rc="rec709",ac="p3",_o=7680,G0=519,x1=512,w1=513,y1=514,Im=515,M1=516,S1=517,b1=518,E1=519,Wd=35044,W0="300 es",$i=2e3,cc=2001;class so{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let X0=1234567;const zr=Math.PI/180,Ko=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function T1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function A1(i,t,e){return i!==t?(e-i)/(t-i):0}function kr(i,t,e){return(1-e)*i+e*t}function R1(i,t,e,n){return kr(i,t,1-Math.exp(-e*n))}function C1(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function P1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function I1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function L1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function D1(i,t){return i+Math.random()*(t-i)}function U1(i){return i*(.5-Math.random())}function N1(i){i!==void 0&&(X0=i);let t=X0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function F1(i){return i*zr}function O1(i){return i*Ko}function B1(i){return(i&i-1)===0&&i!==0}function z1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function k1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function H1(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ki={DEG2RAD:zr,RAD2DEG:Ko,generateUUID:Pi,clamp:bn,euclideanModulo:oh,mapLinear:T1,inverseLerp:A1,lerp:kr,damp:R1,pingpong:C1,smoothstep:P1,smootherstep:I1,randInt:L1,randFloat:D1,randFloatSpread:U1,seededRandom:N1,degToRad:F1,radToDeg:O1,isPowerOfTwo:B1,ceilPowerOfTwo:z1,floorPowerOfTwo:k1,setQuaternionFromProperEuler:H1,normalize:Ve,denormalize:_i};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,s,o,r,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],w=s[0],p=s[3],m=s[6],y=s[1],M=s[4],T=s[7],U=s[2],D=s[5],I=s[8];return o[0]=r*w+a*y+c*U,o[3]=r*p+a*M+c*D,o[6]=r*m+a*T+c*I,o[1]=l*w+d*y+h*U,o[4]=l*p+d*M+h*D,o[7]=l*m+d*T+h*I,o[2]=u*w+f*y+g*U,o[5]=u*p+f*M+g*D,o[8]=u*m+f*T+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/g;return t[0]=h*w,t[1]=(s*l-d*n)*w,t[2]=(a*n-s*r)*w,t[3]=u*w,t[4]=(d*e-s*c)*w,t[5]=(s*o-a*e)*w,t[6]=f*w,t[7]=(n*c-l*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new xe;function Lm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function V1(){const i=Yr("canvas");return i.style.display="block",i}const q0={};function Za(i){i in q0||(q0[i]=!0,console.warn(i))}function G1(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function W1(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function X1(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Y0=new xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),$0=new xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Er={[Ls]:{transfer:oc,primaries:rc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Me]:{transfer:nn,primaries:rc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[_c]:{transfer:oc,primaries:ac,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3($0),fromReference:i=>i.applyMatrix3(Y0)},[sh]:{transfer:nn,primaries:ac,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3($0),fromReference:i=>i.applyMatrix3(Y0).convertLinearToSRGB()}},q1=new Set([Ls,_c]),ze={enabled:!0,_workingColorSpace:Ls,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!q1.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Er[t].toReference,s=Er[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Er[i].primaries},getTransfer:function(i){return i===bs?oc:Er[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Er[t].luminanceCoefficients)}};function ko(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vo;class Y1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vo===void 0&&(vo=Yr("canvas")),vo.width=t.width,vo.height=t.height;const n=vo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ko(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ko(e[n]/255)*255):e[n]=ko(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $1=0;class Dm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(xl(s[r].image)):o.push(xl(s[r]))}else o=xl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Y1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let K1=0;class Nn extends so{constructor(t=Nn.DEFAULT_IMAGE,e=Nn.DEFAULT_MAPPING,n=En,s=En,o=gi,r=Qs,a=vi,c=Qi,l=Nn.DEFAULT_ANISOTROPY,d=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Pi(),this.name="",this.source=new Dm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case gd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case gd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=xm;Nn.DEFAULT_ANISOTROPY=1;class He{constructor(t=0,e=0,n=0,s=1){He.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],w=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,T=(f+1)/2,U=(m+1)/2,D=(d+u)/4,I=(h+w)/4,k=(g+p)/4;return M>T&&M>U?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=D/n,o=I/n):T>U?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=D/s,o=k/s):U<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),n=I/o,s=k/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-w)*(h-w)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-w)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Z1 extends so{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Dm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ps extends Z1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Um extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class J1 extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],g=o[r+2],w=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=w;return}if(h!==w||c!==u||l!==f||d!==g){let p=1-a;const m=c*u+l*f+d*g+h*w,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const U=Math.sqrt(M),D=Math.atan2(U,m*y);p=Math.sin(p*D)/U,a=Math.sin(a*D)/U}const T=a*y;if(c=c*p+u*T,l=l*p+f*T,d=d*p+g*T,h=h*p+w*T,p===1-a){const U=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=U,l*=U,d*=U,h*=U}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*h+c*f-l*u,t[e+1]=c*g+d*u+l*h-a*f,t[e+2]=l*g+d*f+a*u-c*h,t[e+3]=d*g-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(K0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(K0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new N,K0=new Ji;class jr{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,hi):hi.fromBufferAttribute(o,r),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),pa.subVectors(this.max,Tr),xo.subVectors(t.a,Tr),wo.subVectors(t.b,Tr),yo.subVectors(t.c,Tr),as.subVectors(wo,xo),cs.subVectors(yo,wo),ks.subVectors(xo,yo);let e=[0,-as.z,as.y,0,-cs.z,cs.y,0,-ks.z,ks.y,as.z,0,-as.x,cs.z,0,-cs.x,ks.z,0,-ks.x,-as.y,as.x,0,-cs.y,cs.x,0,-ks.y,ks.x,0];return!yl(e,xo,wo,yo,pa)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,xo,wo,yo,pa))?!1:(ma.crossVectors(as,cs),e=[ma.x,ma.y,ma.z],yl(e,xo,wo,yo,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zi=[new N,new N,new N,new N,new N,new N,new N,new N],hi=new N,fa=new jr,xo=new N,wo=new N,yo=new N,as=new N,cs=new N,ks=new N,Tr=new N,pa=new N,ma=new N,Hs=new N;function yl(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Hs.fromArray(i,o);const a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=t.dot(Hs),l=e.dot(Hs),d=n.dot(Hs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const j1=new jr,Ar=new N,Ml=new N;class rh{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):j1.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);const e=Ar.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Ml)),this.expandByPoint(Ar.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new N,Sl=new N,ga=new N,ls=new N,bl=new N,_a=new N,El=new N;class Q1{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sl.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(Sl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ga),a=ls.dot(this.direction),c=-ls.dot(ga),l=ls.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*c-a,u=r*a-c,g=o*d,h>=0)if(u>=-g)if(u<=g){const w=1/d;h*=w,u*=w,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector(ga,u),f}intersectSphere(t,e){ki.subVectors(t.center,this.origin);const n=ki.dot(this.direction),s=ki.dot(ki)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,o){bl.subVectors(e,t),_a.subVectors(n,t),El.crossVectors(bl,_a);let r=this.direction.dot(El),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ls.subVectors(this.origin,t);const c=a*this.direction.dot(_a.crossVectors(ls,_a));if(c<0)return null;const l=a*this.direction.dot(bl.cross(ls));if(l<0||c+l>r)return null;const d=-a*ls.dot(El);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,g,w,p){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,g,w,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,g,w,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=w,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),o=1/Mo.setFromMatrixColumn(t,1).length(),r=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,g=a*d,w=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,g=l*d,w=l*h;e[0]=u+w*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=w+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,g=l*d,w=l*h;e[0]=u-w*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=w-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=a*d,w=a*h;e[0]=c*d,e[4]=g*l-f,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,g=a*c,w=a*l;e[0]=c*d,e[4]=w-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+g,e[10]=u-w*h}else if(t.order==="XZY"){const u=r*c,f=r*l,g=a*c,w=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+w,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t_,t,e_)}lookAt(t,e,n){const s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ds.crossVectors(n,Jn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ds.crossVectors(n,Jn)),ds.normalize(),va.crossVectors(Jn,ds),s[0]=ds.x,s[4]=va.x,s[8]=Jn.x,s[1]=ds.y,s[5]=va.y,s[9]=Jn.y,s[2]=ds.z,s[6]=va.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],w=n[6],p=n[10],m=n[14],y=n[3],M=n[7],T=n[11],U=n[15],D=s[0],I=s[4],k=s[8],et=s[12],x=s[1],E=s[5],F=s[9],z=s[13],G=s[2],j=s[6],B=s[10],tt=s[14],$=s[3],pt=s[7],Et=s[11],Ct=s[15];return o[0]=r*D+a*x+c*G+l*$,o[4]=r*I+a*E+c*j+l*pt,o[8]=r*k+a*F+c*B+l*Et,o[12]=r*et+a*z+c*tt+l*Ct,o[1]=d*D+h*x+u*G+f*$,o[5]=d*I+h*E+u*j+f*pt,o[9]=d*k+h*F+u*B+f*Et,o[13]=d*et+h*z+u*tt+f*Ct,o[2]=g*D+w*x+p*G+m*$,o[6]=g*I+w*E+p*j+m*pt,o[10]=g*k+w*F+p*B+m*Et,o[14]=g*et+w*z+p*tt+m*Ct,o[3]=y*D+M*x+T*G+U*$,o[7]=y*I+M*E+T*j+U*pt,o[11]=y*k+M*F+T*B+U*Et,o[15]=y*et+M*z+T*tt+U*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],w=t[7],p=t[11],m=t[15];return g*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+w*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],w=t[13],p=t[14],m=t[15],y=h*p*l-w*u*l+w*c*f-a*p*f-h*c*m+a*u*m,M=g*u*l-d*p*l-g*c*f+r*p*f+d*c*m-r*u*m,T=d*w*l-g*h*l+g*a*f-r*w*f-d*a*m+r*h*m,U=g*h*c-d*w*c-g*a*u+r*w*u+d*a*p-r*h*p,D=e*y+n*M+s*T+o*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/D;return t[0]=y*I,t[1]=(w*u*o-h*p*o-w*s*f+n*p*f+h*s*m-n*u*m)*I,t[2]=(a*p*o-w*c*o+w*s*l-n*p*l-a*s*m+n*c*m)*I,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*I,t[4]=M*I,t[5]=(d*p*o-g*u*o+g*s*f-e*p*f-d*s*m+e*u*m)*I,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*I,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*I,t[8]=T*I,t[9]=(g*h*o-d*w*o-g*n*f+e*w*f+d*n*m-e*h*m)*I,t[10]=(r*w*o-g*a*o+g*n*l-e*w*l-r*n*m+e*a*m)*I,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*I,t[12]=U*I,t[13]=(d*w*s-g*h*s+g*n*u-e*w*u-d*n*p+e*h*p)*I,t[14]=(g*a*s-r*w*s-g*n*c+e*w*c+r*n*p-e*a*p)*I,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,g=o*h,w=r*d,p=r*h,m=a*h,y=c*l,M=c*d,T=c*h,U=n.x,D=n.y,I=n.z;return s[0]=(1-(w+m))*U,s[1]=(f+T)*U,s[2]=(g-M)*U,s[3]=0,s[4]=(f-T)*D,s[5]=(1-(u+m))*D,s[6]=(p+y)*D,s[7]=0,s[8]=(g+M)*I,s[9]=(p-y)*I,s[10]=(1-(u+w))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Mo.set(s[0],s[1],s[2]).length();const r=Mo.set(s[4],s[5],s[6]).length(),a=Mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const l=1/o,d=1/r,h=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=d,ui.elements[5]*=d,ui.elements[6]*=d,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,e.setFromRotationMatrix(ui),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=$i){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===$i)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===cc)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=$i){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let g,w;if(a===$i)g=(r+o)*h,w=-2*h;else if(a===cc)g=o*h,w=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=w,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mo=new N,ui=new We,t_=new N(0,0,0),e_=new N(1,1,1),ds=new N,va=new N,Jn=new N,Z0=new We,J0=new Ji;class Ii{constructor(t=0,e=0,n=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Z0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Z0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return J0.setFromEuler(this),this.setFromQuaternion(J0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Nm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let n_=0;const j0=new N,So=new Ji,Hi=new We,xa=new N,Rr=new N,i_=new N,s_=new Ji,Q0=new N(1,0,0),tp=new N(0,1,0),ep=new N(0,0,1),np={type:"added"},o_={type:"removed"},bo={type:"childadded",child:null},Tl={type:"childremoved",child:null};class mn extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const t=new N,e=new Ii,n=new Ji,s=new N(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new xe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(Q0,t)}rotateY(t){return this.rotateOnAxis(tp,t)}rotateZ(t){return this.rotateOnAxis(ep,t)}translateOnAxis(t,e){return j0.copy(t).applyQuaternion(this.quaternion),this.position.add(j0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Q0,t)}translateY(t){return this.translateOnAxis(tp,t)}translateZ(t){return this.translateOnAxis(ep,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Rr,xa,this.up):Hi.lookAt(xa,Rr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),So.setFromRotationMatrix(Hi),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(np),bo.child=t,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o_),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(np),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,i_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,s_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}mn.DEFAULT_UP=new N(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new N,Vi=new N,Al=new N,Gi=new N,Eo=new N,To=new N,ip=new N,Rl=new N,Cl=new N,Pl=new N,Il=new He,Ll=new He,Dl=new He;class ri{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){fi.subVectors(s,e),Vi.subVectors(n,e),Al.subVectors(t,e);const r=fi.dot(fi),a=fi.dot(Vi),c=fi.dot(Al),l=Vi.dot(Vi),d=Vi.dot(Al),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,g=(r*d-a*c)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Gi.x),c.addScaledVector(r,Gi.y),c.addScaledVector(a,Gi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Il.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Dl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Il,o.x),r.addScaledVector(Ll,o.y),r.addScaledVector(Dl,o.z),r}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Vi.subVectors(t,e),fi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),fi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Eo.subVectors(s,n),To.subVectors(o,n),Rl.subVectors(t,n);const c=Eo.dot(Rl),l=To.dot(Rl);if(c<=0&&l<=0)return e.copy(n);Cl.subVectors(t,s);const d=Eo.dot(Cl),h=To.dot(Cl);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Eo,r);Pl.subVectors(t,o);const f=Eo.dot(Pl),g=To.dot(Pl);if(g>=0&&f<=g)return e.copy(o);const w=f*l-c*g;if(w<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(To,a);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return ip.subVectors(o,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(ip,a);const m=1/(p+w+u);return r=w*m,a=u*m,e.copy(n).addScaledVector(Eo,r).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=oh(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ul(r,o,t+1/3),this.g=Ul(r,o,t),this.b=Ul(r,o,t-1/3)}return ze.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Fm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}copyLinearToSRGB(t){return this.r=vl(t.r),this.g=vl(t.g),this.b=vl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ze.fromWorkingColorSpace(Dn.copy(this),t),Math.round(bn(Dn.r*255,0,255))*65536+Math.round(bn(Dn.g*255,0,255))*256+Math.round(bn(Dn.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(Dn.copy(this),e);const n=Dn.r,s=Dn.g,o=Dn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Me){ze.fromWorkingColorSpace(Dn.copy(this),t);const e=Dn.r,n=Dn.g,s=Dn.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(wa);const n=kr(hs.h,wa.h,e),s=kr(hs.s,wa.s,e),o=kr(hs.l,wa.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new ae;ae.NAMES=Fm;let r_=0;class Qo extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Bo,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=od,this.blendDst=rd,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bo&&(n.blending=this.blending),this.side!==Cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==od&&(n.blendSrc=this.blendSrc),this.blendDst!==rd&&(n.blendDst=this.blendDst),this.blendEquation!==Js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==G0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_o&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_o&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_o&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends Qo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=_m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const un=new N,ya=new zt;class ci{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wd,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),o=Ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wd&&(t.usage=this.usage),t}}class Om extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bm extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qe extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}}let a_=0;const si=new We,Nl=new mn,Ao=new N,jn=new jr,Cr=new jr,Mn=new N;class Cn extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lm(t)?Bm:Om)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new xe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Qe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rh);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(jn.min,Cr.min),jn.expandByPoint(Mn),Mn.addVectors(jn.max,Cr.max),jn.expandByPoint(Mn)):(jn.expandByPoint(Cr.min),jn.expandByPoint(Cr.max))}jn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Mn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Mn.fromBufferAttribute(a,l),c&&(Ao.fromBufferAttribute(t,l),Mn.add(Ao)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new N,c[k]=new N;const l=new N,d=new N,h=new N,u=new zt,f=new zt,g=new zt,w=new N,p=new N;function m(k,et,x){l.fromBufferAttribute(n,k),d.fromBufferAttribute(n,et),h.fromBufferAttribute(n,x),u.fromBufferAttribute(o,k),f.fromBufferAttribute(o,et),g.fromBufferAttribute(o,x),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(w.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(E),a[k].add(w),a[et].add(w),a[x].add(w),c[k].add(p),c[et].add(p),c[x].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let k=0,et=y.length;k<et;++k){const x=y[k],E=x.start,F=x.count;for(let z=E,G=E+F;z<G;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new N,T=new N,U=new N,D=new N;function I(k){U.fromBufferAttribute(s,k),D.copy(U);const et=a[k];M.copy(et),M.sub(U.multiplyScalar(U.dot(et))).normalize(),T.crossVectors(D,et);const E=T.dot(c[k])<0?-1:1;r.setXYZW(k,M.x,M.y,M.z,E)}for(let k=0,et=y.length;k<et;++k){const x=y[k],E=x.start,F=x.count;for(let z=E,G=E+F;z<G;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new N,o=new N,r=new N,a=new N,c=new N,l=new N,d=new N,h=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),w=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let w=0,p=c.length;w<p;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*d;for(let m=0;m<d;m++)u[g++]=l[f++]}return new ci(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Cn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sp=new We,Vs=new Q1,Ma=new rh,op=new N,Sa=new N,ba=new N,Ea=new N,Fl=new N,Ta=new N,rp=new N,Aa=new N;class v extends mn{constructor(t=new Cn,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ta.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(Fl.fromBufferAttribute(h,t),r?Ta.addScaledVector(Fl,d):Ta.addScaledVector(Fl.sub(e),d))}e.add(Ta)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(o),Vs.copy(t.ray).recast(t.near),!(Ma.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ma,op)===null||Vs.origin.distanceToSquared(op)>(t.far-t.near)**2))&&(sp.copy(o).invert(),Vs.copy(t.ray).applyMatrix4(sp),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,w=u.length;g<w;g++){const p=u[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=y,U=M;T<U;T+=3){const D=a.getX(T),I=a.getX(T+1),k=a.getX(T+2);s=Ra(this,m,t,n,l,d,h,D,I,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=g,m=w;p<m;p+=3){const y=a.getX(p),M=a.getX(p+1),T=a.getX(p+2);s=Ra(this,r,t,n,l,d,h,y,M,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,w=u.length;g<w;g++){const p=u[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=y,U=M;T<U;T+=3){const D=T,I=T+1,k=T+2;s=Ra(this,m,t,n,l,d,h,D,I,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=g,m=w;p<m;p+=3){const y=p,M=p+1,T=p+2;s=Ra(this,r,t,n,l,d,h,y,M,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function c_(i,t,e,n,s,o,r,a){let c;if(t.side===Yn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Cs,a),c===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Aa);return l<e.near||l>e.far?null:{distance:l,point:Aa.clone(),object:i}}function Ra(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Sa),i.getVertexPosition(c,ba),i.getVertexPosition(l,Ea);const d=c_(i,t,e,n,Sa,ba,Ea,rp);if(d){const h=new N;ri.getBarycoord(rp,Sa,ba,Ea,h),s&&(d.uv=ri.getInterpolatedAttribute(s,a,c,l,h,new zt)),o&&(d.uv1=ri.getInterpolatedAttribute(o,a,c,l,h,new zt)),r&&(d.normal=ri.getInterpolatedAttribute(r,a,c,l,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new N,materialIndex:0};ri.getNormal(Sa,ba,Ea,u.normal),d.face=u,d.barycoord=h}return d}class Q extends Cn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(h,2));function g(w,p,m,y,M,T,U,D,I,k,et){const x=T/I,E=U/k,F=T/2,z=U/2,G=D/2,j=I+1,B=k+1;let tt=0,$=0;const pt=new N;for(let Et=0;Et<B;Et++){const Ct=Et*E-z;for(let Kt=0;Kt<j;Kt++){const Qt=Kt*x-F;pt[w]=Qt*y,pt[p]=Ct*M,pt[m]=G,l.push(pt.x,pt.y,pt.z),pt[w]=0,pt[p]=0,pt[m]=D>0?1:-1,d.push(pt.x,pt.y,pt.z),h.push(Kt/I),h.push(1-Et/k),tt+=1}}for(let Et=0;Et<k;Et++)for(let Ct=0;Ct<I;Ct++){const Kt=u+Ct+j*Et,Qt=u+Ct+j*(Et+1),it=u+(Ct+1)+j*(Et+1),Mt=u+(Ct+1)+j*Et;c.push(Kt,Qt,Mt),c.push(Qt,it,Mt),$+=6}a.addGroup(f,$,et),f+=$,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Q(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Gn(i){const t={};for(let e=0;e<i.length;e++){const n=Zo(i[e]);for(const s in n)t[s]=n[s]}return t}function l_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const km={clone:Zo,merge:Gn};var d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends Qo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zo(t.uniforms),this.uniformsGroups=l_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hm extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new N,ap=new zt,cp=new zt;class Wn extends Hm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,ap,cp),e.subVectors(cp,ap)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ro=-90,Co=1;class u_ extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(Ro,Co,t,e);s.layers=this.layers,this.add(s);const o=new Wn(Ro,Co,t,e);o.layers=this.layers,this.add(o);const r=new Wn(Ro,Co,t,e);r.layers=this.layers,this.add(r);const a=new Wn(Ro,Co,t,e);a.layers=this.layers,this.add(a);const c=new Wn(Ro,Co,t,e);c.layers=this.layers,this.add(c);const l=new Wn(Ro,Co,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vm extends Nn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Xo,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class f_ extends Ps{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Q(5,5,5),o=new Li({name:"CubemapFromEquirect",uniforms:Zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Es});o.uniforms.tEquirect.value=e;const r=new v(s,o),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=gi),new u_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Ol=new N,p_=new N,m_=new xe;class Ms{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ol.subVectors(n,e).cross(p_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||m_.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new rh,Ca=new N;class ah{constructor(t=new Ms,e=new Ms,n=new Ms,s=new Ms,o=new Ms,r=new Ms){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$i){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],g=s[9],w=s[10],p=s[11],m=s[12],y=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-o,u-l,p-f,T-m).normalize(),n[1].setComponents(c+o,u+l,p+f,T+m).normalize(),n[2].setComponents(c+r,u+d,p+g,T+y).normalize(),n[3].setComponents(c-r,u-d,p-g,T-y).normalize(),n[4].setComponents(c-a,u-h,p-w,T-M).normalize(),e===$i)n[5].setComponents(c+a,u+h,p+w,T+M).normalize();else if(e===cc)n[5].setComponents(a,h,w,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gm(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function g_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],w=h[f];w.start<=g.start+g.count+1?g.count=Math.max(g.count,w.start+w.count-g.start):(++u,h[u]=w)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const w=h[f];i.bufferSubData(l,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Te extends Cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],g=[],w=[],p=[];for(let m=0;m<d;m++){const y=m*u-r;for(let M=0;M<l;M++){const T=M*h-o;g.push(T,-y,0),w.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const M=y+l*m,T=y+l*(m+1),U=y+1+l*(m+1),D=y+1+l*m;f.push(M,T,D),f.push(T,U,D)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(w,3)),this.setAttribute("uv",new Qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E_=`#ifdef USE_BATCHING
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k_=`#define PI 3.141592653589793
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
} // validated`,H_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`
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
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s2=`#ifdef USE_GRADIENTMAP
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
}`,o2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c2=`uniform bool receiveShadow;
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
#endif`,l2=`#ifdef USE_ENVMAP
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
#endif`,d2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p2=`PhysicalMaterial material;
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
#endif`,m2=`struct PhysicalMaterial {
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
}`,g2=`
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
#endif`,_2=`#if defined( RE_IndirectDiffuse )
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
#endif`,v2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T2=`#if defined( USE_POINTS_UV )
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
#endif`,A2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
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
#endif`,D2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z2=`#ifdef USE_NORMALMAP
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
#endif`,k2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,$v=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:__,alphahash_pars_fragment:v_,alphamap_fragment:x_,alphamap_pars_fragment:w_,alphatest_fragment:y_,alphatest_pars_fragment:M_,aomap_fragment:S_,aomap_pars_fragment:b_,batching_pars_vertex:E_,batching_vertex:T_,begin_vertex:A_,beginnormal_vertex:R_,bsdfs:C_,iridescence_fragment:P_,bumpmap_pars_fragment:I_,clipping_planes_fragment:L_,clipping_planes_pars_fragment:D_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:N_,color_fragment:F_,color_pars_fragment:O_,color_pars_vertex:B_,color_vertex:z_,common:k_,cube_uv_reflection_fragment:H_,defaultnormal_vertex:V_,displacementmap_pars_vertex:G_,displacementmap_vertex:W_,emissivemap_fragment:X_,emissivemap_pars_fragment:q_,colorspace_fragment:Y_,colorspace_pars_fragment:$_,envmap_fragment:K_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:J_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:l2,envmap_vertex:Q_,fog_vertex:t2,fog_pars_vertex:e2,fog_fragment:n2,fog_pars_fragment:i2,gradientmap_pars_fragment:s2,lightmap_pars_fragment:o2,lights_lambert_fragment:r2,lights_lambert_pars_fragment:a2,lights_pars_begin:c2,lights_toon_fragment:d2,lights_toon_pars_fragment:h2,lights_phong_fragment:u2,lights_phong_pars_fragment:f2,lights_physical_fragment:p2,lights_physical_pars_fragment:m2,lights_fragment_begin:g2,lights_fragment_maps:_2,lights_fragment_end:v2,logdepthbuf_fragment:x2,logdepthbuf_pars_fragment:w2,logdepthbuf_pars_vertex:y2,logdepthbuf_vertex:M2,map_fragment:S2,map_pars_fragment:b2,map_particle_fragment:E2,map_particle_pars_fragment:T2,metalnessmap_fragment:A2,metalnessmap_pars_fragment:R2,morphinstance_vertex:C2,morphcolor_vertex:P2,morphnormal_vertex:I2,morphtarget_pars_vertex:L2,morphtarget_vertex:D2,normal_fragment_begin:U2,normal_fragment_maps:N2,normal_pars_fragment:F2,normal_pars_vertex:O2,normal_vertex:B2,normalmap_pars_fragment:z2,clearcoat_normal_fragment_begin:k2,clearcoat_normal_fragment_maps:H2,clearcoat_pars_fragment:V2,iridescence_pars_fragment:G2,opaque_fragment:W2,packing:X2,premultiplied_alpha_fragment:q2,project_vertex:Y2,dithering_fragment:$2,dithering_pars_fragment:K2,roughnessmap_fragment:Z2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:j2,shadowmap_pars_vertex:Q2,shadowmap_vertex:tv,shadowmask_pars_fragment:ev,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:ov,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:cv,tonemapping_pars_fragment:lv,transmission_fragment:dv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:fv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:_v,backgroundCube_vert:vv,backgroundCube_frag:xv,cube_vert:wv,cube_frag:yv,depth_vert:Mv,depth_frag:Sv,distanceRGBA_vert:bv,distanceRGBA_frag:Ev,equirect_vert:Tv,equirect_frag:Av,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Uv,meshmatcap_frag:Nv,meshnormal_vert:Fv,meshnormal_frag:Ov,meshphong_vert:Bv,meshphong_frag:zv,meshphysical_vert:kv,meshphysical_frag:Hv,meshtoon_vert:Vv,meshtoon_frag:Gv,points_vert:Wv,points_frag:Xv,shadow_vert:qv,shadow_frag:Yv,sprite_vert:$v,sprite_frag:Kv},Ut={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ai={basic:{uniforms:Gn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Gn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Gn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Gn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Gn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Gn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Gn([Ut.points,Ut.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Gn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Gn([Ut.common,Ut.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Gn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Gn([Ut.sprite,Ut.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Gn([Ut.common,Ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Gn([Ut.lights,Ut.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Ai.physical={uniforms:Gn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Pa={r:0,b:0,g:0},Ws=new Ii,Zv=new We;function Jv(i,t,e,n,s,o,r){const a=new ae(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function w(y){let M=!1;const T=g(y);T===null?m(a,c):T&&T.isColor&&(m(T,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){const T=g(M);T&&(T.isCubeTexture||T.mapping===gc)?(d===void 0&&(d=new v(new Q(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Zo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ws.copy(M.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(Ws)),d.material.toneMapped=ze.getTransfer(T.colorSpace)!==nn,(h!==T||u!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new v(new Te(2,2),new Li({name:"BackgroundMaterial",uniforms:Zo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ze.getTransfer(T.colorSpace)!==nn,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Pa,zm(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:w,addToRenderList:p}}function jv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(x,E,F,z,G){let j=!1;const B=h(z,F,E);o!==B&&(o=B,l(o.object)),j=f(x,z,F,G),j&&g(x,z,F,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,T(x,E,F,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,E,F){const z=F.wireframe===!0;let G=n[x.id];G===void 0&&(G={},n[x.id]=G);let j=G[E.id];j===void 0&&(j={},G[E.id]=j);let B=j[z];return B===void 0&&(B=u(c()),j[z]=B),B}function u(x){const E=[],F=[],z=[];for(let G=0;G<e;G++)E[G]=0,F[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,E,F,z){const G=o.attributes,j=E.attributes;let B=0;const tt=F.getAttributes();for(const $ in tt)if(tt[$].location>=0){const Et=G[$];let Ct=j[$];if(Ct===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(Ct=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(Ct=x.instanceColor)),Et===void 0||Et.attribute!==Ct||Ct&&Et.data!==Ct.data)return!0;B++}return o.attributesNum!==B||o.index!==z}function g(x,E,F,z){const G={},j=E.attributes;let B=0;const tt=F.getAttributes();for(const $ in tt)if(tt[$].location>=0){let Et=j[$];Et===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(Et=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(Et=x.instanceColor));const Ct={};Ct.attribute=Et,Et&&Et.data&&(Ct.data=Et.data),G[$]=Ct,B++}o.attributes=G,o.attributesNum=B,o.index=z}function w(){const x=o.newAttributes;for(let E=0,F=x.length;E<F;E++)x[E]=0}function p(x){m(x,0)}function m(x,E){const F=o.newAttributes,z=o.enabledAttributes,G=o.attributeDivisors;F[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),G[x]!==E&&(i.vertexAttribDivisor(x,E),G[x]=E)}function y(){const x=o.newAttributes,E=o.enabledAttributes;for(let F=0,z=E.length;F<z;F++)E[F]!==x[F]&&(i.disableVertexAttribArray(F),E[F]=0)}function M(x,E,F,z,G,j,B){B===!0?i.vertexAttribIPointer(x,E,F,G,j):i.vertexAttribPointer(x,E,F,z,G,j)}function T(x,E,F,z){w();const G=z.attributes,j=F.getAttributes(),B=E.defaultAttributeValues;for(const tt in j){const $=j[tt];if($.location>=0){let pt=G[tt];if(pt===void 0&&(tt==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),tt==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor)),pt!==void 0){const Et=pt.normalized,Ct=pt.itemSize,Kt=t.get(pt);if(Kt===void 0)continue;const Qt=Kt.buffer,it=Kt.type,Mt=Kt.bytesPerElement,It=it===i.INT||it===i.UNSIGNED_INT||pt.gpuType===Jd;if(pt.isInterleavedBufferAttribute){const Nt=pt.data,oe=Nt.stride,Yt=pt.offset;if(Nt.isInstancedInterleavedBuffer){for(let fe=0;fe<$.locationSize;fe++)m($.location+fe,Nt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let fe=0;fe<$.locationSize;fe++)p($.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let fe=0;fe<$.locationSize;fe++)M($.location+fe,Ct/$.locationSize,it,Et,oe*Mt,(Yt+Ct/$.locationSize*fe)*Mt,It)}else{if(pt.isInstancedBufferAttribute){for(let Nt=0;Nt<$.locationSize;Nt++)m($.location+Nt,pt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)p($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Nt=0;Nt<$.locationSize;Nt++)M($.location+Nt,Ct/$.locationSize,it,Et,Ct*Mt,Ct/$.locationSize*Nt*Mt,It)}}else if(B!==void 0){const Et=B[tt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv($.location,Et);break;case 3:i.vertexAttrib3fv($.location,Et);break;case 4:i.vertexAttrib4fv($.location,Et);break;default:i.vertexAttrib1fv($.location,Et)}}}}y()}function U(){k();for(const x in n){const E=n[x];for(const F in E){const z=E[F];for(const G in z)d(z[G].object),delete z[G];delete E[F]}delete n[x]}}function D(x){if(n[x.id]===void 0)return;const E=n[x.id];for(const F in E){const z=E[F];for(const G in z)d(z[G].object),delete z[G];delete E[F]}delete n[x.id]}function I(x){for(const E in n){const F=n[E];if(F[x.id]===void 0)continue;const z=F[x.id];for(const G in z)d(z[G].object),delete z[G];delete F[x.id]}}function k(){et(),r=!0,o!==s&&(o=s,l(o.object))}function et(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:et,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:p,disableUnusedAttributes:y}}function Qv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let w=0;w<h;w++)g+=d[w];for(let w=0;w<u.length;w++)e.update(g,n,u[w])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tx(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(I){return!(I!==vi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const k=I===jo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Qi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Yi&&!k)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:U,maxSamples:D}}function ex(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ms,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||o&&!p)o?d(null):l();else{const y=o?0:n,M=y*4;let T=m.clippingState||null;c.value=T,T=d(g,u,M,f);for(let U=0;U!==M;++U)T[U]=e[U];m.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const w=h!==null?h.length:0;let p=null;if(w!==0){if(p=c.value,g!==!0||p===null){const m=f+w*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,T=f;M!==w;++M,T+=4)r.copy(h[M]).applyMatrix4(y,a),r.normal.toArray(p,T),p[T+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}function nx(i){let t=new WeakMap;function e(r,a){return a===pd?r.mapping=Xo:a===md&&(r.mapping=qo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===pd||a===md)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new f_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Wm extends Hm{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Oo=4,lp=[.125,.215,.35,.446,.526,.582],js=20,Bl=new Wm,dp=new ae;let zl=null,kl=0,Hl=0,Vl=!1;const Ks=(1+Math.sqrt(5))/2,Po=1/Ks,hp=[new N(-Ks,Po,0),new N(Ks,Po,0),new N(-Po,0,Ks),new N(Po,0,Ks),new N(0,Ks,-Po),new N(0,Ks,Po),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class up{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,kl,Hl),this._renderer.xr.enabled=Vl,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xo||t.mapping===qo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:jo,format:vi,colorSpace:Ls,depthBuffer:!1},s=fp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ix(o)),this._blurMaterial=sx(o,t,e)}return s}_compileMaterial(t){const e=new v(this._lodPlanes[0],t);this._renderer.compile(e,Bl)}_sceneToCubeUV(t,e,n,s){const a=new Wn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(dp),d.toneMapping=Ts,d.autoClear=!1;const f=new ke({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),g=new v(new Q,f);let w=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,w=!0):(f.color.copy(dp),w=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;Ia(s,y*M,m>2?M:0,M,M),d.setRenderTarget(s),w&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xo||t.mapping===qo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new v(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Bl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=hp[(s-o-1)%hp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new v(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*js-1),w=o/g,p=isFinite(o)?1+Math.floor(d*w):js;p>js&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${js}`);const m=[];let y=0;for(let I=0;I<js;++I){const k=I/w,et=Math.exp(-k*k/2);m.push(et),I===0?y+=et:I<p&&(y+=2*et)}for(let I=0;I<m.length;I++)m[I]=m[I]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const T=this._sizeLods[s],U=3*T*(s>M-Oo?s-M+Oo:0),D=4*(this._cubeSize-T);Ia(e,U,D,3*T,2*T),c.setRenderTarget(e),c.render(h,Bl)}}function ix(i){const t=[],e=[],n=[];let s=i;const o=i-Oo+1+lp.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Oo?c=lp[r-i+Oo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,w=3,p=2,m=1,y=new Float32Array(w*g*f),M=new Float32Array(p*g*f),T=new Float32Array(m*g*f);for(let D=0;D<f;D++){const I=D%3*2/3-1,k=D>2?0:-1,et=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];y.set(et,w*g*D),M.set(u,p*g*D);const x=[D,D,D,D,D,D];T.set(x,m*g*D)}const U=new Cn;U.setAttribute("position",new ci(y,w)),U.setAttribute("uv",new ci(M,p)),U.setAttribute("faceIndex",new ci(T,m)),t.push(U),s>Oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fp(i,t,e){const n=new Ps(i,t,e);return n.texture.mapping=gc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sx(i,t,e){const n=new Float32Array(js),s=new N(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function pp(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function mp(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function ox(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pd||c===md,d=c===Xo||c===qo;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new up(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new up(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function rx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Za("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const w=u.morphAttributes[g];for(let p=0,m=w.length;p<m;p++)t.remove(w[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const w=f[g];for(let p=0,m=w.length;p<m;p++)t.update(w[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,g=h.attributes.position;let w=0;if(f!==null){const y=f.array;w=f.version;for(let M=0,T=y.length;M<T;M+=3){const U=y[M+0],D=y[M+1],I=y[M+2];u.push(U,D,D,I,I,U)}}else if(g!==void 0){const y=g.array;w=g.version;for(let M=0,T=y.length/3-1;M<T;M+=3){const U=M+0,D=M+1,I=M+2;u.push(U,D,D,I,I,U)}}else return;const p=new(Lm(u)?Bm:Om)(u,1);p.version=w;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function cx(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,u*r,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(u,f,g,w){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],w[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,w,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y];for(let y=0;y<w.length;y++)e.update(m,n,w[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function lx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dx(i,t,e){const n=new WeakMap,s=new He;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let et=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",et)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),w===!0&&(M=3);let T=a.attributes.position.count*M,U=1;T>t.maxTextureSize&&(U=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const D=new Float32Array(T*U*4*h),I=new Um(D,T,U,h);I.type=Yi,I.needsUpdate=!0;const k=M*4;for(let x=0;x<h;x++){const E=p[x],F=m[x],z=y[x],G=T*U*4*x;for(let j=0;j<E.count;j++){const B=j*k;f===!0&&(s.fromBufferAttribute(E,j),D[G+B+0]=s.x,D[G+B+1]=s.y,D[G+B+2]=s.z,D[G+B+3]=0),g===!0&&(s.fromBufferAttribute(F,j),D[G+B+4]=s.x,D[G+B+5]=s.y,D[G+B+6]=s.z,D[G+B+7]=0),w===!0&&(s.fromBufferAttribute(z,j),D[G+B+8]=s.x,D[G+B+9]=s.y,D[G+B+10]=s.z,D[G+B+11]=z.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new zt(T,U)},n.set(a,u),a.addEventListener("dispose",et)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let w=0;w<l.length;w++)f+=l[w];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function hx(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Xm extends Nn{constructor(t,e,n,s,o,r,a,c,l,d=zo){if(d!==zo&&d!==$o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===zo&&(n=eo),n===void 0&&d===$o&&(n=Yo),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ai,this.minFilter=c!==void 0?c:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qm=new Nn,gp=new Xm(1,1),Ym=new Um,$m=new J1,Km=new Vm,_p=[],vp=[],xp=new Float32Array(16),wp=new Float32Array(9),yp=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=_p[s];if(o===void 0&&(o=new Float32Array(s),_p[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vc(i,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ux(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function gx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),xn(e,n)}}function _x(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;wp.set(n),i.uniformMatrix3fv(this.addr,!1,wp),xn(e,n)}}function vx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),xn(e,n)}}function xx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function Sx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function Ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function Tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Ax(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(gp.compareFunction=Im,o=gp):o=qm,e.setTexture2D(t||o,s)}function Rx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$m,s)}function Cx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Km,s)}function Px(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ym,s)}function Ix(i){switch(i){case 5126:return ux;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return xx;case 35667:case 35671:return wx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(i,t){i.uniform1fv(this.addr,t)}function Dx(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ux(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Nx(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Fx(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ox(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bx(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zx(i,t){i.uniform1iv(this.addr,t)}function kx(i,t){i.uniform2iv(this.addr,t)}function Hx(i,t){i.uniform3iv(this.addr,t)}function Vx(i,t){i.uniform4iv(this.addr,t)}function Gx(i,t){i.uniform1uiv(this.addr,t)}function Wx(i,t){i.uniform2uiv(this.addr,t)}function Xx(i,t){i.uniform3uiv(this.addr,t)}function qx(i,t){i.uniform4uiv(this.addr,t)}function Yx(i,t,e){const n=this.cache,s=t.length,o=vc(e,s);vn(n,o)||(i.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||qm,o[r])}function $x(i,t,e){const n=this.cache,s=t.length,o=vc(e,s);vn(n,o)||(i.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||$m,o[r])}function Kx(i,t,e){const n=this.cache,s=t.length,o=vc(e,s);vn(n,o)||(i.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Km,o[r])}function Zx(i,t,e){const n=this.cache,s=t.length,o=vc(e,s);vn(n,o)||(i.uniform1iv(this.addr,o),xn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ym,o[r])}function Jx(i){switch(i){case 5126:return Lx;case 35664:return Dx;case 35665:return Ux;case 35666:return Nx;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Zx}}class jx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}}class Qx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}}class tw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function Mp(i,t){i.seq.push(t),i.map[t.id]=t}function ew(i,t,e){const n=i.name,s=n.length;for(Gl.lastIndex=0;;){const o=Gl.exec(n),r=Gl.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Mp(e,l===void 0?new jx(a,i,t):new Qx(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new tw(a),Mp(e,h)),e=h}}}class Ja{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);ew(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Sp(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const nw=37297;let iw=0;function sw(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function ow(i){const t=ze.getPrimaries(ze.workingColorSpace),e=ze.getPrimaries(i);let n;switch(t===e?n="":t===ac&&e===rc?n="LinearDisplayP3ToLinearSRGB":t===rc&&e===ac&&(n="LinearSRGBToLinearDisplayP3"),i){case Ls:case _c:return[n,"LinearTransferOETF"];case Me:case sh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bp(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+sw(i.getShaderSource(t),r)}else return s}function rw(i,t){const e=ow(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function aw(i,t){let e;switch(t){case o1:e="Linear";break;case r1:e="Reinhard";break;case a1:e="Cineon";break;case vm:e="ACESFilmic";break;case l1:e="AgX";break;case d1:e="Neutral";break;case c1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new N;function cw(){ze.getLuminanceCoefficients(La);const i=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function dw(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hw(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Or(i){return i!==""}function Ep(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(i){return i.replace(uw,pw)}const fw=new Map;function pw(i,t){let e=ve[t];if(e===void 0){const n=fw.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xd(e)}const mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(mw,gw)}function gw(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Rp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _w(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function vw(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xo:case qo:t="ENVMAP_TYPE_CUBE";break;case gc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xw(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qo:t="ENVMAP_MODE_REFRACTION";break}return t}function ww(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _m:t="ENVMAP_BLENDING_MULTIPLY";break;case i1:t="ENVMAP_BLENDING_MIX";break;case s1:t="ENVMAP_BLENDING_ADD";break}return t}function yw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mw(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=_w(e),l=vw(e),d=xw(e),h=ww(e),u=yw(e),f=lw(e),g=dw(o),w=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`)):(p=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),m=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ts?"#define TONE_MAPPING":"",e.toneMapping!==Ts?ve.tonemapping_pars_fragment:"",e.toneMapping!==Ts?aw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,rw("linearToOutputTexel",e.outputColorSpace),cw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),r=Xd(r),r=Ep(r,e),r=Tp(r,e),a=Xd(a),a=Ep(a,e),a=Tp(a,e),r=Ap(r),a=Ap(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===W0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===W0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=y+p+r,T=y+m+a,U=Sp(s,s.VERTEX_SHADER,M),D=Sp(s,s.FRAGMENT_SHADER,T);s.attachShader(w,U),s.attachShader(w,D),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function I(E){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(w).trim(),z=s.getShaderInfoLog(U).trim(),G=s.getShaderInfoLog(D).trim();let j=!0,B=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,U,D);else{const tt=bp(s,U,"vertex"),$=bp(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+tt+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||G==="")&&(B=!1);B&&(E.diagnostics={runnable:j,programLog:F,vertexShader:{log:z,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(U),s.deleteShader(D),k=new Ja(s,w),et=hw(s,w)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let et;this.getAttributes=function(){return et===void 0&&I(this),et};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(w,nw)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iw++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=U,this.fragmentShader=D,this}let Sw=0;class bw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ew(t),e.set(t,n)),n}}class Ew{constructor(t){this.id=Sw++,this.code=t,this.usedTimes=0}}function Tw(i,t,e,n,s,o,r){const a=new Nm,c=new bw,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,E,F,z,G){const j=z.fog,B=G.geometry,tt=x.isMeshStandardMaterial?z.environment:null,$=(x.isMeshStandardMaterial?e:t).get(x.envMap||tt),pt=$&&$.mapping===gc?$.image.height:null,Et=w[x.type];x.precision!==null&&(g=s.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const Ct=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Kt=Ct!==void 0?Ct.length:0;let Qt=0;B.morphAttributes.position!==void 0&&(Qt=1),B.morphAttributes.normal!==void 0&&(Qt=2),B.morphAttributes.color!==void 0&&(Qt=3);let it,Mt,It,Nt;if(Et){const ie=Ai[Et];it=ie.vertexShader,Mt=ie.fragmentShader}else it=x.vertexShader,Mt=x.fragmentShader,c.update(x),It=c.getVertexShaderID(x),Nt=c.getFragmentShaderID(x);const oe=i.getRenderTarget(),Yt=G.isInstancedMesh===!0,fe=G.isBatchedMesh===!0,ge=!!x.map,ue=!!x.matcap,R=!!$,gt=!!x.aoMap,st=!!x.lightMap,at=!!x.bumpMap,ht=!!x.normalMap,Tt=!!x.displacementMap,Rt=!!x.emissiveMap,C=!!x.metalnessMap,S=!!x.roughnessMap,O=x.anisotropy>0,ct=x.clearcoat>0,xt=x.dispersion>0,dt=x.iridescence>0,Bt=x.sheen>0,Pt=x.transmission>0,lt=O&&!!x.anisotropyMap,he=ct&&!!x.clearcoatMap,bt=ct&&!!x.clearcoatNormalMap,ft=ct&&!!x.clearcoatRoughnessMap,rt=dt&&!!x.iridescenceMap,St=dt&&!!x.iridescenceThicknessMap,wt=Bt&&!!x.sheenColorMap,Gt=Bt&&!!x.sheenRoughnessMap,Ft=!!x.specularMap,ce=!!x.specularColorMap,W=!!x.specularIntensityMap,At=Pt&&!!x.transmissionMap,q=Pt&&!!x.thicknessMap,nt=!!x.gradientMap,_t=!!x.alphaMap,J=x.alphaTest>0,yt=!!x.alphaHash,kt=!!x.extensions;let ne=Ts;x.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Xt={shaderID:Et,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:Mt,defines:x.defines,customVertexShaderID:It,customFragmentShaderID:Nt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:fe,batchingColor:fe&&G._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&G.instanceColor!==null,instancingMorph:Yt&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ls,alphaToCoverage:!!x.alphaToCoverage,map:ge,matcap:ue,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:pt,aoMap:gt,lightMap:st,bumpMap:at,normalMap:ht,displacementMap:f&&Tt,emissiveMap:Rt,normalMapObjectSpace:ht&&x.normalMapType===v1,normalMapTangentSpace:ht&&x.normalMapType===Pm,metalnessMap:C,roughnessMap:S,anisotropy:O,anisotropyMap:lt,clearcoat:ct,clearcoatMap:he,clearcoatNormalMap:bt,clearcoatRoughnessMap:ft,dispersion:xt,iridescence:dt,iridescenceMap:rt,iridescenceThicknessMap:St,sheen:Bt,sheenColorMap:wt,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:ce,specularIntensityMap:W,transmission:Pt,transmissionMap:At,thicknessMap:q,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Bo&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:J,alphaHash:yt,combine:x.combine,mapUv:ge&&p(x.map.channel),aoMapUv:gt&&p(x.aoMap.channel),lightMapUv:st&&p(x.lightMap.channel),bumpMapUv:at&&p(x.bumpMap.channel),normalMapUv:ht&&p(x.normalMap.channel),displacementMapUv:Tt&&p(x.displacementMap.channel),emissiveMapUv:Rt&&p(x.emissiveMap.channel),metalnessMapUv:C&&p(x.metalnessMap.channel),roughnessMapUv:S&&p(x.roughnessMap.channel),anisotropyMapUv:lt&&p(x.anisotropyMap.channel),clearcoatMapUv:he&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:bt&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&p(x.sheenRoughnessMap.channel),specularMapUv:Ft&&p(x.specularMap.channel),specularColorMapUv:ce&&p(x.specularColorMap.channel),specularIntensityMapUv:W&&p(x.specularIntensityMap.channel),transmissionMapUv:At&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:_t&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ht||O),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(ge||_t),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:Qt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ge&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===nn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$e,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)E.push(F),E.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(M(E,x),T(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function M(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function T(x,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),x.push(a.mask)}function U(x){const E=w[x.type];let F;if(E){const z=Ai[E];F=km.clone(z.uniforms)}else F=x.uniforms;return F}function D(x,E){let F;for(let z=0,G=d.length;z<G;z++){const j=d[z];if(j.cacheKey===E){F=j,++F.usedTimes;break}}return F===void 0&&(F=new Mw(i,E,x,o),d.push(F)),F}function I(x){if(--x.usedTimes===0){const E=d.indexOf(x);d[E]=d[d.length-1],d.pop(),x.destroy()}}function k(x){c.remove(x)}function et(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:U,acquireProgram:D,releaseProgram:I,releaseShaderCache:k,programs:d,dispose:et}}function Aw(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Rw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pp(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,g,w,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:w,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=w,m.group=p),t++,m}function a(h,u,f,g,w,p){const m=r(h,u,f,g,w,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,g,w,p){const m=r(h,u,f,g,w,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||Rw),n.length>1&&n.sort(u||Cp),s.length>1&&s.sort(u||Cp)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Cw(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Pp,i.set(n,[r])):s>=o.length?(r=new Pp,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ae};break;case"SpotLight":e={position:new N,direction:new N,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Iw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lw=0;function Dw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uw(i){const t=new Pw,e=Iw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,o=new We,r=new We;function a(l){let d=0,h=0,u=0;for(let et=0;et<9;et++)n.probe[et].set(0,0,0);let f=0,g=0,w=0,p=0,m=0,y=0,M=0,T=0,U=0,D=0,I=0;l.sort(Dw);for(let et=0,x=l.length;et<x;et++){const E=l[et],F=E.color,z=E.intensity,G=E.distance,j=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=F.r*z,h+=F.g*z,u+=F.b*z;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],z);I++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const tt=E.shadow,$=e.get(E);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=B,f++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(F).multiplyScalar(z),B.distance=G,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[w]=B;const tt=E.shadow;if(E.map&&(n.spotLightMap[U]=E.map,U++,tt.updateMatrices(E),E.castShadow&&D++),n.spotLightMatrix[w]=tt.matrix,E.castShadow){const $=e.get(E);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,n.spotShadow[w]=$,n.spotShadowMap[w]=j,T++}w++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(F).multiplyScalar(z),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=B,p++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const tt=E.shadow,$=e.get(E);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,$.shadowCameraNear=tt.camera.near,$.shadowCameraFar=tt.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=B,g++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(z),B.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const k=n.hash;(k.directionalLength!==f||k.pointLength!==g||k.spotLength!==w||k.rectAreaLength!==p||k.hemiLength!==m||k.numDirectionalShadows!==y||k.numPointShadows!==M||k.numSpotShadows!==T||k.numSpotMaps!==U||k.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=w,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=T+U-D,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,k.directionalLength=f,k.pointLength=g,k.spotLength=w,k.rectAreaLength=p,k.hemiLength=m,k.numDirectionalShadows=y,k.numPointShadows=M,k.numSpotShadows=T,k.numSpotMaps=U,k.numLightProbes=I,n.version=Lw++)}function c(l,d){let h=0,u=0,f=0,g=0,w=0;const p=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const M=l[m];if(M.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(M.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const T=n.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){const T=n.hemi[w];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),w++}}}return{setup:a,setupView:c,state:n}}function Ip(i){const t=new Uw(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Nw(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Ip(i),t.set(s,[a])):o>=r.length?(a=new Ip(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Fw extends Qo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ow extends Qo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zw=`uniform sampler2D shadow_pass;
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
}`;function kw(i,t,e){let n=new ah;const s=new zt,o=new zt,r=new He,a=new Fw({depthPacking:_1}),c=new Ow,l={},d=e.maxTextureSize,h={[Cs]:Yn,[Yn]:Cs,[$e]:$e},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Bw,fragmentShader:zw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Cn;g.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new v(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mm;let m=this.type;this.render=function(D,I,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const et=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Es),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=m!==qi&&this.type===qi,G=m===qi&&this.type!==qi;for(let j=0,B=D.length;j<B;j++){const tt=D[j],$=tt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const pt=$.getFrameExtents();if(s.multiply(pt),o.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/pt.x),s.x=o.x*pt.x,$.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/pt.y),s.y=o.y*pt.y,$.mapSize.y=o.y)),$.map===null||z===!0||G===!0){const Ct=this.type!==qi?{minFilter:ai,magFilter:ai}:{};$.map!==null&&$.map.dispose(),$.map=new Ps(s.x,s.y,Ct),$.map.texture.name=tt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const Et=$.getViewportCount();for(let Ct=0;Ct<Et;Ct++){const Kt=$.getViewport(Ct);r.set(o.x*Kt.x,o.y*Kt.y,o.x*Kt.z,o.y*Kt.w),F.viewport(r),$.updateMatrices(tt,Ct),n=$.getFrustum(),T(I,k,$.camera,tt,this.type)}$.isPointLightShadow!==!0&&this.type===qi&&y($,k),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(et,x,E)};function y(D,I){const k=t.update(w);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Ps(s.x,s.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(I,null,k,u,w,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(I,null,k,f,w,null)}function M(D,I,k,et){let x=null;const E=k.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(E!==void 0)x=E;else if(x=k.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const F=x.uuid,z=I.uuid;let G=l[F];G===void 0&&(G={},l[F]=G);let j=G[z];j===void 0&&(j=x.clone(),G[z]=j,I.addEventListener("dispose",U)),x=j}if(x.visible=I.visible,x.wireframe=I.wireframe,et===qi?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:h[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,k.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=i.properties.get(x);F.light=k}return x}function T(D,I,k,et,x){if(D.visible===!1)return;if(D.layers.test(I.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&x===qi)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,D.matrixWorld);const z=t.update(D),G=D.material;if(Array.isArray(G)){const j=z.groups;for(let B=0,tt=j.length;B<tt;B++){const $=j[B],pt=G[$.materialIndex];if(pt&&pt.visible){const Et=M(D,pt,et,x);D.onBeforeShadow(i,D,I,k,z,Et,$),i.renderBufferDirect(k,null,z,Et,D,$),D.onAfterShadow(i,D,I,k,z,Et,$)}}}else if(G.visible){const j=M(D,G,et,x);D.onBeforeShadow(i,D,I,k,z,j,null),i.renderBufferDirect(k,null,z,j,D,null),D.onAfterShadow(i,D,I,k,z,j,null)}}const F=D.children;for(let z=0,G=F.length;z<G;z++)T(F[z],I,k,et,x)}function U(D){D.target.removeEventListener("dispose",U);for(const k in l){const et=l[k],x=D.target.uuid;x in et&&(et[x].dispose(),delete et[x])}}}const Hw={[ad]:cd,[ld]:ud,[dd]:fd,[Wo]:hd,[cd]:ad,[ud]:ld,[fd]:dd,[hd]:Wo};function Vw(i){function t(){let W=!1;const At=new He;let q=null;const nt=new He(0,0,0,0);return{setMask:function(_t){q!==_t&&!W&&(i.colorMask(_t,_t,_t,_t),q=_t)},setLocked:function(_t){W=_t},setClear:function(_t,J,yt,kt,ne){ne===!0&&(_t*=kt,J*=kt,yt*=kt),At.set(_t,J,yt,kt),nt.equals(At)===!1&&(i.clearColor(_t,J,yt,kt),nt.copy(At))},reset:function(){W=!1,q=null,nt.set(-1,0,0,0)}}}function e(){let W=!1,At=!1,q=null,nt=null,_t=null;return{setReversed:function(J){At=J},setTest:function(J){J?It(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(J){q!==J&&!W&&(i.depthMask(J),q=J)},setFunc:function(J){if(At&&(J=Hw[J]),nt!==J){switch(J){case ad:i.depthFunc(i.NEVER);break;case cd:i.depthFunc(i.ALWAYS);break;case ld:i.depthFunc(i.LESS);break;case Wo:i.depthFunc(i.LEQUAL);break;case dd:i.depthFunc(i.EQUAL);break;case hd:i.depthFunc(i.GEQUAL);break;case ud:i.depthFunc(i.GREATER);break;case fd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=J}},setLocked:function(J){W=J},setClear:function(J){_t!==J&&(i.clearDepth(J),_t=J)},reset:function(){W=!1,q=null,nt=null,_t=null}}}function n(){let W=!1,At=null,q=null,nt=null,_t=null,J=null,yt=null,kt=null,ne=null;return{setTest:function(Xt){W||(Xt?It(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Xt){At!==Xt&&!W&&(i.stencilMask(Xt),At=Xt)},setFunc:function(Xt,ie,tn){(q!==Xt||nt!==ie||_t!==tn)&&(i.stencilFunc(Xt,ie,tn),q=Xt,nt=ie,_t=tn)},setOp:function(Xt,ie,tn){(J!==Xt||yt!==ie||kt!==tn)&&(i.stencilOp(Xt,ie,tn),J=Xt,yt=ie,kt=tn)},setLocked:function(Xt){W=Xt},setClear:function(Xt){ne!==Xt&&(i.clearStencil(Xt),ne=Xt)},reset:function(){W=!1,At=null,q=null,nt=null,_t=null,J=null,yt=null,kt=null,ne=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,g=!1,w=null,p=null,m=null,y=null,M=null,T=null,U=null,D=new ae(0,0,0),I=0,k=!1,et=null,x=null,E=null,F=null,z=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,B=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(tt)[1]),j=B>=1):tt.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),j=B>=2);let $=null,pt={};const Et=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Kt=new He().fromArray(Et),Qt=new He().fromArray(Ct);function it(W,At,q,nt){const _t=new Uint8Array(4),J=i.createTexture();i.bindTexture(W,J),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<q;yt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(At+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return J}const Mt={};Mt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),It(i.DEPTH_TEST),o.setFunc(Wo),st(!1),at(k0),It(i.CULL_FACE),R(Es);function It(W){l[W]!==!0&&(i.enable(W),l[W]=!0)}function Nt(W){l[W]!==!1&&(i.disable(W),l[W]=!1)}function oe(W,At){return d[W]!==At?(i.bindFramebuffer(W,At),d[W]=At,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Yt(W,At){let q=u,nt=!1;if(W){q=h.get(At),q===void 0&&(q=[],h.set(At,q));const _t=W.textures;if(q.length!==_t.length||q[0]!==i.COLOR_ATTACHMENT0){for(let J=0,yt=_t.length;J<yt;J++)q[J]=i.COLOR_ATTACHMENT0+J;q.length=_t.length,nt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,nt=!0);nt&&i.drawBuffers(q)}function fe(W){return f!==W?(i.useProgram(W),f=W,!0):!1}const ge={[Js]:i.FUNC_ADD,[kg]:i.FUNC_SUBTRACT,[Hg]:i.FUNC_REVERSE_SUBTRACT};ge[Vg]=i.MIN,ge[Gg]=i.MAX;const ue={[Wg]:i.ZERO,[Xg]:i.ONE,[qg]:i.SRC_COLOR,[od]:i.SRC_ALPHA,[jg]:i.SRC_ALPHA_SATURATE,[Zg]:i.DST_COLOR,[$g]:i.DST_ALPHA,[Yg]:i.ONE_MINUS_SRC_COLOR,[rd]:i.ONE_MINUS_SRC_ALPHA,[Jg]:i.ONE_MINUS_DST_COLOR,[Kg]:i.ONE_MINUS_DST_ALPHA,[Qg]:i.CONSTANT_COLOR,[t1]:i.ONE_MINUS_CONSTANT_COLOR,[e1]:i.CONSTANT_ALPHA,[n1]:i.ONE_MINUS_CONSTANT_ALPHA};function R(W,At,q,nt,_t,J,yt,kt,ne,Xt){if(W===Es){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(It(i.BLEND),g=!0),W!==zg){if(W!==w||Xt!==k){if((p!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),p=Js,M=Js),Xt)switch(W){case Bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.ONE,i.ONE);break;case H0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case V0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case H0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case V0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}m=null,y=null,T=null,U=null,D.set(0,0,0),I=0,w=W,k=Xt}return}_t=_t||At,J=J||q,yt=yt||nt,(At!==p||_t!==M)&&(i.blendEquationSeparate(ge[At],ge[_t]),p=At,M=_t),(q!==m||nt!==y||J!==T||yt!==U)&&(i.blendFuncSeparate(ue[q],ue[nt],ue[J],ue[yt]),m=q,y=nt,T=J,U=yt),(kt.equals(D)===!1||ne!==I)&&(i.blendColor(kt.r,kt.g,kt.b,ne),D.copy(kt),I=ne),w=W,k=!1}function gt(W,At){W.side===$e?Nt(i.CULL_FACE):It(i.CULL_FACE);let q=W.side===Yn;At&&(q=!q),st(q),W.blending===Bo&&W.transparent===!1?R(Es):R(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const nt=W.stencilWrite;r.setTest(nt),nt&&(r.setMask(W.stencilWriteMask),r.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),r.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Tt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(W){et!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),et=W)}function at(W){W!==Og?(It(i.CULL_FACE),W!==x&&(W===k0?i.cullFace(i.BACK):W===Bg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),x=W}function ht(W){W!==E&&(j&&i.lineWidth(W),E=W)}function Tt(W,At,q){W?(It(i.POLYGON_OFFSET_FILL),(F!==At||z!==q)&&(i.polygonOffset(At,q),F=At,z=q)):Nt(i.POLYGON_OFFSET_FILL)}function Rt(W){W?It(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function C(W){W===void 0&&(W=i.TEXTURE0+G-1),$!==W&&(i.activeTexture(W),$=W)}function S(W,At,q){q===void 0&&($===null?q=i.TEXTURE0+G-1:q=$);let nt=pt[q];nt===void 0&&(nt={type:void 0,texture:void 0},pt[q]=nt),(nt.type!==W||nt.texture!==At)&&($!==q&&(i.activeTexture(q),$=q),i.bindTexture(W,At||Mt[W]),nt.type=W,nt.texture=At)}function O(){const W=pt[$];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(W){Kt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Kt.copy(W))}function wt(W){Qt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Qt.copy(W))}function Gt(W,At){let q=c.get(At);q===void 0&&(q=new WeakMap,c.set(At,q));let nt=q.get(W);nt===void 0&&(nt=i.getUniformBlockIndex(At,W.name),q.set(W,nt))}function Ft(W,At){const nt=c.get(At).get(W);a.get(At)!==nt&&(i.uniformBlockBinding(At,nt,W.__bindingPointIndex),a.set(At,nt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},$=null,pt={},d={},h=new WeakMap,u=[],f=null,g=!1,w=null,p=null,m=null,y=null,M=null,T=null,U=null,D=new ae(0,0,0),I=0,k=!1,et=null,x=null,E=null,F=null,z=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:It,disable:Nt,bindFramebuffer:oe,drawBuffers:Yt,useProgram:fe,setBlending:R,setMaterial:gt,setFlipSided:st,setCullFace:at,setLineWidth:ht,setPolygonOffset:Tt,setScissorTest:Rt,activeTexture:C,bindTexture:S,unbindTexture:O,compressedTexImage2D:ct,compressedTexImage3D:xt,texImage2D:ft,texImage3D:rt,updateUBOMapping:Gt,uniformBlockBinding:Ft,texStorage2D:he,texStorage3D:bt,texSubImage2D:dt,texSubImage3D:Bt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:lt,scissor:St,viewport:wt,reset:ce}}function Lp(i,t,e,n){const s=Gw(n);switch(e){case Sm:return i*t;case Em:return i*t;case Tm:return i*t*2;case Am:return i*t/s.components*s.byteLength;case th:return i*t/s.components*s.byteLength;case Rm:return i*t*2/s.components*s.byteLength;case eh:return i*t*2/s.components*s.byteLength;case bm:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case nh:return i*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vd:case wd:return Math.max(i,16)*Math.max(t,8)/4;case _d:case xd:return Math.max(i,8)*Math.max(t,8)/2;case yd:case Md:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ed:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Td:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rd:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cd:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pd:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Id:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ld:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dd:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ud:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nd:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fd:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Od:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ka:case Bd:case zd:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cm:case kd:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hd:case Vd:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gw(i){switch(i){case Qi:case wm:return{byteLength:1,components:1};case qr:case ym:case jo:return{byteLength:2,components:1};case jd:case Qd:return{byteLength:2,components:4};case eo:case Jd:case Yi:return{byteLength:4,components:1};case Mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ww(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Yr("canvas")}function w(C,S,O){let ct=1;const xt=Rt(C);if((xt.width>O||xt.height>O)&&(ct=O/Math.max(xt.width,xt.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const dt=Math.floor(ct*xt.width),Bt=Math.floor(ct*xt.height);h===void 0&&(h=g(dt,Bt));const Pt=S?g(dt,Bt):h;return Pt.width=dt,Pt.height=Bt,Pt.getContext("2d").drawImage(C,0,0,dt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+dt+"x"+Bt+")."),Pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==ai&&C.minFilter!==gi}function m(C){i.generateMipmap(C)}function y(C,S,O,ct,xt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt=S;if(S===i.RED&&(O===i.FLOAT&&(dt=i.R32F),O===i.HALF_FLOAT&&(dt=i.R16F),O===i.UNSIGNED_BYTE&&(dt=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.R8UI),O===i.UNSIGNED_SHORT&&(dt=i.R16UI),O===i.UNSIGNED_INT&&(dt=i.R32UI),O===i.BYTE&&(dt=i.R8I),O===i.SHORT&&(dt=i.R16I),O===i.INT&&(dt=i.R32I)),S===i.RG&&(O===i.FLOAT&&(dt=i.RG32F),O===i.HALF_FLOAT&&(dt=i.RG16F),O===i.UNSIGNED_BYTE&&(dt=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.RG8UI),O===i.UNSIGNED_SHORT&&(dt=i.RG16UI),O===i.UNSIGNED_INT&&(dt=i.RG32UI),O===i.BYTE&&(dt=i.RG8I),O===i.SHORT&&(dt=i.RG16I),O===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),O===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),O===i.UNSIGNED_INT&&(dt=i.RGB32UI),O===i.BYTE&&(dt=i.RGB8I),O===i.SHORT&&(dt=i.RGB16I),O===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),O===i.UNSIGNED_INT&&(dt=i.RGBA32UI),O===i.BYTE&&(dt=i.RGBA8I),O===i.SHORT&&(dt=i.RGBA16I),O===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),S===i.RGBA){const Bt=xt?oc:ze.getTransfer(ct);O===i.FLOAT&&(dt=i.RGBA32F),O===i.HALF_FLOAT&&(dt=i.RGBA16F),O===i.UNSIGNED_BYTE&&(dt=Bt===nn?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(C,S){let O;return C?S===null||S===eo||S===Yo?O=i.DEPTH24_STENCIL8:S===Yi?O=i.DEPTH32F_STENCIL8:S===qr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===eo||S===Yo?O=i.DEPTH_COMPONENT24:S===Yi?O=i.DEPTH_COMPONENT32F:S===qr&&(O=i.DEPTH_COMPONENT16),O}function T(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==ai&&C.minFilter!==gi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function U(C){const S=C.target;S.removeEventListener("dispose",U),I(S),S.isVideoTexture&&d.delete(S)}function D(C){const S=C.target;S.removeEventListener("dispose",D),et(S)}function I(C){const S=n.get(C);if(S.__webglInit===void 0)return;const O=C.source,ct=u.get(O);if(ct){const xt=ct[S.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&k(C),Object.keys(ct).length===0&&u.delete(O)}n.remove(C)}function k(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const O=C.source,ct=u.get(O);delete ct[S.__cacheKey],r.memory.textures--}function et(C){const S=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let xt=0;xt<S.__webglFramebuffer[ct].length;xt++)i.deleteFramebuffer(S.__webglFramebuffer[ct][xt]);else i.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=C.textures;for(let ct=0,xt=O.length;ct<xt;ct++){const dt=n.get(O[ct]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(O[ct])}n.remove(C)}let x=0;function E(){x=0}function F(){const C=x;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),x+=1,C}function z(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function G(C,S){const O=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const ct=C.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(O,C,S);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function j(C,S){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Qt(O,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function B(C,S){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Qt(O,C,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function tt(C,S){const O=n.get(C);if(C.version>0&&O.__version!==C.version){it(O,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}const $={[Ke]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[gd]:i.MIRRORED_REPEAT},pt={[ai]:i.NEAREST,[h1]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},Et={[x1]:i.NEVER,[E1]:i.ALWAYS,[w1]:i.LESS,[Im]:i.LEQUAL,[y1]:i.EQUAL,[b1]:i.GEQUAL,[M1]:i.GREATER,[S1]:i.NOTEQUAL};function Ct(C,S){if(S.type===Yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gi||S.magFilter===ml||S.magFilter===ua||S.magFilter===Qs||S.minFilter===gi||S.minFilter===ml||S.minFilter===ua||S.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ai||S.minFilter!==ua&&S.minFilter!==Qs||S.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Kt(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U));const ct=S.source;let xt=u.get(ct);xt===void 0&&(xt={},u.set(ct,xt));const dt=z(S);if(dt!==C.__cacheKey){xt[dt]===void 0&&(xt[dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),xt[dt].usedTimes++;const Bt=xt[C.__cacheKey];Bt!==void 0&&(xt[C.__cacheKey].usedTimes--,Bt.usedTimes===0&&k(S)),C.__cacheKey=dt,C.__webglTexture=xt[dt].texture}return O}function Qt(C,S,O){let ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=i.TEXTURE_3D);const xt=Kt(C,S),dt=S.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+O);const Bt=n.get(dt);if(dt.version!==Bt.__version||xt===!0){e.activeTexture(i.TEXTURE0+O);const Pt=ze.getPrimaries(ze.workingColorSpace),lt=S.colorSpace===bs?null:ze.getPrimaries(S.colorSpace),he=S.colorSpace===bs||Pt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let bt=w(S.image,!1,s.maxTextureSize);bt=Tt(S,bt);const ft=o.convert(S.format,S.colorSpace),rt=o.convert(S.type);let St=y(S.internalFormat,ft,rt,S.colorSpace,S.isVideoTexture);Ct(ct,S);let wt;const Gt=S.mipmaps,Ft=S.isVideoTexture!==!0,ce=Bt.__version===void 0||xt===!0,W=dt.dataReady,At=T(S,bt);if(S.isDepthTexture)St=M(S.format===$o,S.type),ce&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,St,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,St,bt.width,bt.height,0,ft,rt,null));else if(S.isDataTexture)if(Gt.length>0){Ft&&ce&&e.texStorage2D(i.TEXTURE_2D,At,St,Gt[0].width,Gt[0].height);for(let q=0,nt=Gt.length;q<nt;q++)wt=Gt[q],Ft?W&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,ft,rt,wt.data):e.texImage2D(i.TEXTURE_2D,q,St,wt.width,wt.height,0,ft,rt,wt.data);S.generateMipmaps=!1}else Ft?(ce&&e.texStorage2D(i.TEXTURE_2D,At,St,bt.width,bt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,ft,rt,bt.data)):e.texImage2D(i.TEXTURE_2D,0,St,bt.width,bt.height,0,ft,rt,bt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,Gt[0].width,Gt[0].height,bt.depth);for(let q=0,nt=Gt.length;q<nt;q++)if(wt=Gt[q],S.format!==vi)if(ft!==null)if(Ft){if(W)if(S.layerUpdates.size>0){const _t=Lp(wt.width,wt.height,S.format,S.type);for(const J of S.layerUpdates){const yt=wt.data.subarray(J*_t/wt.data.BYTES_PER_ELEMENT,(J+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,J,wt.width,wt.height,1,ft,yt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,bt.depth,ft,wt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,St,wt.width,wt.height,bt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,bt.depth,ft,rt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,St,wt.width,wt.height,bt.depth,0,ft,rt,wt.data)}else{Ft&&ce&&e.texStorage2D(i.TEXTURE_2D,At,St,Gt[0].width,Gt[0].height);for(let q=0,nt=Gt.length;q<nt;q++)wt=Gt[q],S.format!==vi?ft!==null?Ft?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,ft,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,St,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?W&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,ft,rt,wt.data):e.texImage2D(i.TEXTURE_2D,q,St,wt.width,wt.height,0,ft,rt,wt.data)}else if(S.isDataArrayTexture)if(Ft){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,bt.width,bt.height,bt.depth),W)if(S.layerUpdates.size>0){const q=Lp(bt.width,bt.height,S.format,S.type);for(const nt of S.layerUpdates){const _t=bt.data.subarray(nt*q/bt.data.BYTES_PER_ELEMENT,(nt+1)*q/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,bt.width,bt.height,1,ft,rt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,ft,rt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,bt.width,bt.height,bt.depth,0,ft,rt,bt.data);else if(S.isData3DTexture)Ft?(ce&&e.texStorage3D(i.TEXTURE_3D,At,St,bt.width,bt.height,bt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,ft,rt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,St,bt.width,bt.height,bt.depth,0,ft,rt,bt.data);else if(S.isFramebufferTexture){if(ce)if(Ft)e.texStorage2D(i.TEXTURE_2D,At,St,bt.width,bt.height);else{let q=bt.width,nt=bt.height;for(let _t=0;_t<At;_t++)e.texImage2D(i.TEXTURE_2D,_t,St,q,nt,0,ft,rt,null),q>>=1,nt>>=1}}else if(Gt.length>0){if(Ft&&ce){const q=Rt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,At,St,q.width,q.height)}for(let q=0,nt=Gt.length;q<nt;q++)wt=Gt[q],Ft?W&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ft,rt,wt):e.texImage2D(i.TEXTURE_2D,q,St,ft,rt,wt);S.generateMipmaps=!1}else if(Ft){if(ce){const q=Rt(bt);e.texStorage2D(i.TEXTURE_2D,At,St,q.width,q.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,rt,bt)}else e.texImage2D(i.TEXTURE_2D,0,St,ft,rt,bt);p(S)&&m(ct),Bt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function it(C,S,O){if(S.image.length!==6)return;const ct=Kt(C,S),xt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const dt=n.get(xt);if(xt.version!==dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+O);const Bt=ze.getPrimaries(ze.workingColorSpace),Pt=S.colorSpace===bs?null:ze.getPrimaries(S.colorSpace),lt=S.colorSpace===bs||Bt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const he=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let nt=0;nt<6;nt++)!he&&!bt?ft[nt]=w(S.image[nt],!0,s.maxCubemapSize):ft[nt]=bt?S.image[nt].image:S.image[nt],ft[nt]=Tt(S,ft[nt]);const rt=ft[0],St=o.convert(S.format,S.colorSpace),wt=o.convert(S.type),Gt=y(S.internalFormat,St,wt,S.colorSpace),Ft=S.isVideoTexture!==!0,ce=dt.__version===void 0||ct===!0,W=xt.dataReady;let At=T(S,rt);Ct(i.TEXTURE_CUBE_MAP,S);let q;if(he){Ft&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Gt,rt.width,rt.height);for(let nt=0;nt<6;nt++){q=ft[nt].mipmaps;for(let _t=0;_t<q.length;_t++){const J=q[_t];S.format!==vi?St!==null?Ft?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,J.width,J.height,St,J.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Gt,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,J.width,J.height,St,wt,J.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Gt,J.width,J.height,0,St,wt,J.data)}}}else{if(q=S.mipmaps,Ft&&ce){q.length>0&&At++;const nt=Rt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Gt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(bt){Ft?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ft[nt].width,ft[nt].height,St,wt,ft[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Gt,ft[nt].width,ft[nt].height,0,St,wt,ft[nt].data);for(let _t=0;_t<q.length;_t++){const yt=q[_t].image[nt].image;Ft?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,yt.width,yt.height,St,wt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Gt,yt.width,yt.height,0,St,wt,yt.data)}}else{Ft?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St,wt,ft[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Gt,St,wt,ft[nt]);for(let _t=0;_t<q.length;_t++){const J=q[_t];Ft?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,St,wt,J.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Gt,St,wt,J.image[nt])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),dt.__version=xt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Mt(C,S,O,ct,xt,dt){const Bt=o.convert(O.format,O.colorSpace),Pt=o.convert(O.type),lt=y(O.internalFormat,Bt,Pt,O.colorSpace);if(!n.get(S).__hasExternalTextures){const bt=Math.max(1,S.width>>dt),ft=Math.max(1,S.height>>dt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,dt,lt,bt,ft,S.depth,0,Bt,Pt,null):e.texImage2D(xt,dt,lt,bt,ft,0,Bt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,xt,n.get(O).__webglTexture,0,st(S)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,xt,n.get(O).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(C,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const ct=S.depthTexture,xt=ct&&ct.isDepthTexture?ct.type:null,dt=M(S.stencilBuffer,xt),Bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=st(S);at(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,dt,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,C)}else{const ct=S.textures;for(let xt=0;xt<ct.length;xt++){const dt=ct[xt],Bt=o.convert(dt.format,dt.colorSpace),Pt=o.convert(dt.type),lt=y(dt.internalFormat,Bt,Pt,dt.colorSpace),he=st(S);O&&at(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,lt,S.width,S.height):at(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);const ct=n.get(S.depthTexture).__webglTexture,xt=st(S);if(S.depthTexture.format===zo)at(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(S.depthTexture.format===$o)at(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function oe(C){const S=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const ct=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){const xt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",xt)};ct.addEventListener("dispose",xt),S.__depthDisposeCallback=xt}S.__boundDepthTexture=ct}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,C)}else if(O){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=i.createRenderbuffer(),It(S.__webglDepthbuffer[ct],C,!1);else{const xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,C,!1);else{const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(C,S,O){const ct=n.get(C);S!==void 0&&Mt(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&oe(C)}function fe(C){const S=C.texture,O=n.get(C),ct=n.get(S);C.addEventListener("dispose",D);const xt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,Bt=xt.length>1;if(Bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=S.version,r.memory.textures++),dt){O.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[Pt]=[];for(let lt=0;lt<S.mipmaps.length;lt++)O.__webglFramebuffer[Pt][lt]=i.createFramebuffer()}else O.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)O.__webglFramebuffer[Pt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let Pt=0,lt=xt.length;Pt<lt;Pt++){const he=n.get(xt[Pt]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&at(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Pt=0;Pt<xt.length;Pt++){const lt=xt[Pt];O.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Pt]);const he=o.convert(lt.format,lt.colorSpace),bt=o.convert(lt.type),ft=y(lt.internalFormat,he,bt,lt.colorSpace,C.isXRRenderTarget===!0),rt=st(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,O.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),It(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,S);for(let Pt=0;Pt<6;Pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)Mt(O.__webglFramebuffer[Pt][lt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,lt);else Mt(O.__webglFramebuffer[Pt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Pt=0,lt=xt.length;Pt<lt;Pt++){const he=xt[Pt],bt=n.get(he);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),Ct(i.TEXTURE_2D,he),Mt(O.__webglFramebuffer,C,he,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),p(he)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Pt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,ct.__webglTexture),Ct(Pt,S),S.mipmaps&&S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)Mt(O.__webglFramebuffer[lt],C,S,i.COLOR_ATTACHMENT0,Pt,lt);else Mt(O.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Pt,0);p(S)&&m(Pt),e.unbindTexture()}C.depthBuffer&&oe(C)}function ge(C){const S=C.textures;for(let O=0,ct=S.length;O<ct;O++){const xt=S[O];if(p(xt)){const dt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Bt=n.get(xt).__webglTexture;e.bindTexture(dt,Bt),m(dt),e.unbindTexture()}}}const ue=[],R=[];function gt(C){if(C.samples>0){if(at(C)===!1){const S=C.textures,O=C.width,ct=C.height;let xt=i.COLOR_BUFFER_BIT;const dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(C),Pt=S.length>1;if(Pt)for(let lt=0;lt<S.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let lt=0;lt<S.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[lt]);const he=n.get(S[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,O,ct,0,0,O,ct,xt,i.NEAREST),c===!0&&(ue.length=0,R.length=0,ue.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ue.push(dt),R.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let lt=0;lt<S.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[lt]);const he=n.get(S[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function st(C){return Math.min(s.maxSamples,C.samples)}function at(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(C){const S=r.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function Tt(C,S){const O=C.colorSpace,ct=C.format,xt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Ls&&O!==bs&&(ze.getTransfer(O)===nn?(ct!==vi||xt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=E,this.setTexture2D=G,this.setTexture2DArray=j,this.setTexture3D=B,this.setTextureCube=tt,this.rebindTextures=Yt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=at}function Xw(i,t){function e(n,s=bs){let o;const r=ze.getTransfer(s);if(n===Qi)return i.UNSIGNED_BYTE;if(n===jd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wm)return i.BYTE;if(n===ym)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Jd)return i.INT;if(n===eo)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===jo)return i.HALF_FLOAT;if(n===Sm)return i.ALPHA;if(n===bm)return i.RGB;if(n===vi)return i.RGBA;if(n===Em)return i.LUMINANCE;if(n===Tm)return i.LUMINANCE_ALPHA;if(n===zo)return i.DEPTH_COMPONENT;if(n===$o)return i.DEPTH_STENCIL;if(n===Am)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Rm)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(r===nn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_d||n===vd||n===xd||n===wd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===_d)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yd||n===Md||n===Sd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===yd||n===Md)return r===nn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Sd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bd||n===Ed||n===Td||n===Ad||n===Rd||n===Cd||n===Pd||n===Id||n===Ld||n===Dd||n===Ud||n===Nd||n===Fd||n===Od)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===bd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ed)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Td)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ad)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Id)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ld)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ud)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Od)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Bd||n===zd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ka)return r===nn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cm||n===kd||n===Hd||n===Vd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ka)return o.COMPRESSED_RED_RGTC1_EXT;if(n===kd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class qw extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yw={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const w of t.hand.values()){const p=e.getJointPose(w,n),m=this._getHandJoint(l,w);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yw)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kw=`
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

}`;class Zw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Nn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Li({vertexShader:$w,fragmentShader:Kw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new v(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jw extends so{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const w=new Zw,p=e.getContextAttributes();let m=null,y=null;const M=[],T=[],U=new zt;let D=null;const I=new Wn;I.layers.enable(1),I.viewport=new He;const k=new Wn;k.layers.enable(2),k.viewport=new He;const et=[I,k],x=new qw;x.layers.enable(1),x.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Mt=M[it];return Mt===void 0&&(Mt=new Wl,M[it]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(it){let Mt=M[it];return Mt===void 0&&(Mt=new Wl,M[it]=Mt),Mt.getGripSpace()},this.getHand=function(it){let Mt=M[it];return Mt===void 0&&(Mt=new Wl,M[it]=Mt),Mt.getHandSpace()};function z(it){const Mt=T.indexOf(it.inputSource);if(Mt===-1)return;const It=M[Mt];It!==void 0&&(It.update(it.inputSource,it.frame,l||r),It.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let it=0;it<M.length;it++){const Mt=T[it];Mt!==null&&(T[it]=null,M[it].disconnect(Mt))}E=null,F=null,w.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,y=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const Mt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ps(f.framebufferWidth,f.framebufferHeight,{format:vi,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Mt=null,It=null,Nt=null;p.depth&&(Nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=p.stencil?$o:zo,It=p.stencil?Yo:eo);const oe={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ps(u.textureWidth,u.textureHeight,{format:vi,type:Qi,depthTexture:new Xm(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function j(it){for(let Mt=0;Mt<it.removed.length;Mt++){const It=it.removed[Mt],Nt=T.indexOf(It);Nt>=0&&(T[Nt]=null,M[Nt].disconnect(It))}for(let Mt=0;Mt<it.added.length;Mt++){const It=it.added[Mt];let Nt=T.indexOf(It);if(Nt===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=T.length){T.push(It),Nt=Yt;break}else if(T[Yt]===null){T[Yt]=It,Nt=Yt;break}if(Nt===-1)break}const oe=M[Nt];oe&&oe.connect(It)}}const B=new N,tt=new N;function $(it,Mt,It){B.setFromMatrixPosition(Mt.matrixWorld),tt.setFromMatrixPosition(It.matrixWorld);const Nt=B.distanceTo(tt),oe=Mt.projectionMatrix.elements,Yt=It.projectionMatrix.elements,fe=oe[14]/(oe[10]-1),ge=oe[14]/(oe[10]+1),ue=(oe[9]+1)/oe[5],R=(oe[9]-1)/oe[5],gt=(oe[8]-1)/oe[0],st=(Yt[8]+1)/Yt[0],at=fe*gt,ht=fe*st,Tt=Nt/(-gt+st),Rt=Tt*-gt;if(Mt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Rt),it.translateZ(Tt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),oe[10]===-1)it.projectionMatrix.copy(Mt.projectionMatrix),it.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{const C=fe+Tt,S=ge+Tt,O=at-Rt,ct=ht+(Nt-Rt),xt=ue*ge/S*C,dt=R*ge/S*C;it.projectionMatrix.makePerspective(O,ct,xt,dt,C,S),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function pt(it,Mt){Mt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Mt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Mt=it.near,It=it.far;w.texture!==null&&(w.depthNear>0&&(Mt=w.depthNear),w.depthFar>0&&(It=w.depthFar)),x.near=k.near=I.near=Mt,x.far=k.far=I.far=It,(E!==x.near||F!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,F=x.far);const Nt=it.parent,oe=x.cameras;pt(x,Nt);for(let Yt=0;Yt<oe.length;Yt++)pt(oe[Yt],Nt);oe.length===2?$(x,I,k):x.projectionMatrix.copy(I.projectionMatrix),Et(it,x,Nt)};function Et(it,Mt,It){It===null?it.matrix.copy(Mt.matrixWorld):(it.matrix.copy(It.matrixWorld),it.matrix.invert(),it.matrix.multiply(Mt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Mt.projectionMatrix),it.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ko*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(it){c=it,u!==null&&(u.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(x)};let Ct=null;function Kt(it,Mt){if(d=Mt.getViewerPose(l||r),g=Mt,d!==null){const It=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;It.length!==x.cameras.length&&(x.cameras.length=0,Nt=!0);for(let Yt=0;Yt<It.length;Yt++){const fe=It[Yt];let ge=null;if(f!==null)ge=f.getViewport(fe);else{const R=h.getViewSubImage(u,fe);ge=R.viewport,Yt===0&&(t.setRenderTargetTextures(y,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let ue=et[Yt];ue===void 0&&(ue=new Wn,ue.layers.enable(Yt),ue.viewport=new He,et[Yt]=ue),ue.matrix.fromArray(fe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(fe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ge.x,ge.y,ge.width,ge.height),Yt===0&&(x.matrix.copy(ue.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Nt===!0&&x.cameras.push(ue)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const Yt=h.getDepthInformation(It[0]);Yt&&Yt.isValid&&Yt.texture&&w.init(t,Yt,s.renderState)}}for(let It=0;It<M.length;It++){const Nt=T[It],oe=M[It];Nt!==null&&oe!==void 0&&oe.update(Nt,Mt,l||r)}Ct&&Ct(it,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}const Qt=new Gm;Qt.setAnimationLoop(Kt),this.setAnimationLoop=function(it){Ct=it},this.dispose=function(){}}}const Xs=new Ii,jw=new We;function Qw(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,zm(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),w(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),M=y.envMap,T=y.envMapRotation;M&&(p.envMap.value=M,Xs.copy(T),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),p.envMapRotation.value.setFromMatrix4(jw.makeRotationFromEuler(Xs)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function w(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const T=M.program;n.uniformBlockBinding(y,T)}function l(y,M){let T=s[y.id];T===void 0&&(g(y),T=d(y),s[y.id]=T,y.addEventListener("dispose",p));const U=M.program;n.updateUBOMapping(y,U);const D=t.render.frame;o[y.id]!==D&&(u(y),o[y.id]=D)}function d(y){const M=h();y.__bindingPointIndex=M;const T=i.createBuffer(),U=y.__size,D=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,U,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=s[y.id],T=y.uniforms,U=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let D=0,I=T.length;D<I;D++){const k=Array.isArray(T[D])?T[D]:[T[D]];for(let et=0,x=k.length;et<x;et++){const E=k[et];if(f(E,D,et,U)===!0){const F=E.__offset,z=Array.isArray(E.value)?E.value:[E.value];let G=0;for(let j=0;j<z.length;j++){const B=z[j],tt=w(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,F+G,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,T,U){const D=y.value,I=M+"_"+T;if(U[I]===void 0)return typeof D=="number"||typeof D=="boolean"?U[I]=D:U[I]=D.clone(),!0;{const k=U[I];if(typeof D=="number"||typeof D=="boolean"){if(k!==D)return U[I]=D,!0}else if(k.equals(D)===!1)return k.copy(D),!0}return!1}function g(y){const M=y.uniforms;let T=0;const U=16;for(let I=0,k=M.length;I<k;I++){const et=Array.isArray(M[I])?M[I]:[M[I]];for(let x=0,E=et.length;x<E;x++){const F=et[x],z=Array.isArray(F.value)?F.value:[F.value];for(let G=0,j=z.length;G<j;G++){const B=z[G],tt=w(B),$=T%U,pt=$%tt.boundary,Et=$+pt;T+=pt,Et!==0&&U-Et<tt.storage&&(T+=U-Et),F.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=tt.storage}}}const D=T%U;return D>0&&(T+=U-D),y.__size=T,y.__cache={},this}function w(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const T=r.indexOf(M.__bindingPointIndex);r.splice(T,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class ey{constructor(t={}){const{canvas:e=V1(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),g=new Int32Array(4);let w=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=Ts,this.toneMappingExposure=1;const M=this;let T=!1,U=0,D=0,I=null,k=-1,et=null;const x=new He,E=new He;let F=null;const z=new ae(0);let G=0,j=e.width,B=e.height,tt=1,$=null,pt=null;const Et=new He(0,0,j,B),Ct=new He(0,0,j,B);let Kt=!1;const Qt=new ah;let it=!1,Mt=!1;const It=new We,Nt=new We,oe=new N,Yt=new He,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function ue(){return I===null?tt:1}let R=n;function gt(A,L){return e.getContext(A,L)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zd}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",J,!1),R===null){const L="webgl2";if(R=gt(L,A),R===null)throw gt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let st,at,ht,Tt,Rt,C,S,O,ct,xt,dt,Bt,Pt,lt,he,bt,ft,rt,St,wt,Gt,Ft,ce,W;function At(){st=new rx(R),st.init(),Ft=new Xw(R,st),at=new tx(R,st,t,Ft),ht=new Vw(R),at.reverseDepthBuffer&&ht.buffers.depth.setReversed(!0),Tt=new lx(R),Rt=new Aw,C=new Ww(R,st,ht,Rt,at,Ft,Tt),S=new nx(M),O=new ox(M),ct=new g_(R),ce=new jv(R,ct),xt=new ax(R,ct,Tt,ce),dt=new hx(R,xt,ct,Tt),St=new dx(R,at,C),bt=new ex(Rt),Bt=new Tw(M,S,O,st,at,ce,bt),Pt=new Qw(M,Rt),lt=new Cw,he=new Nw(st),rt=new Jv(M,S,O,ht,dt,u,c),ft=new kw(M,dt,at),W=new ty(R,Tt,at,ht),wt=new Qv(R,st,Tt),Gt=new cx(R,st,Tt),Tt.programs=Bt.programs,M.capabilities=at,M.extensions=st,M.properties=Rt,M.renderLists=lt,M.shadowMap=ft,M.state=ht,M.info=Tt}At();const q=new Jw(M,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize(j,B,!1))},this.getSize=function(A){return A.set(j,B)},this.setSize=function(A,L,X=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,B=L,e.width=Math.floor(A*tt),e.height=Math.floor(L*tt),X===!0&&(e.style.width=A+"px",e.style.height=L+"px"),this.setViewport(0,0,A,L)},this.getDrawingBufferSize=function(A){return A.set(j*tt,B*tt).floor()},this.setDrawingBufferSize=function(A,L,X){j=A,B=L,tt=X,e.width=Math.floor(A*X),e.height=Math.floor(L*X),this.setViewport(0,0,A,L)},this.getCurrentViewport=function(A){return A.copy(x)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,L,X,K){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,L,X,K),ht.viewport(x.copy(Et).multiplyScalar(tt).round())},this.getScissor=function(A){return A.copy(Ct)},this.setScissor=function(A,L,X,K){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,L,X,K),ht.scissor(E.copy(Ct).multiplyScalar(tt).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(A){ht.setScissorTest(Kt=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(A=!0,L=!0,X=!0){let K=0;if(A){let V=!1;if(I!==null){const mt=I.texture.format;V=mt===nh||mt===eh||mt===th}if(V){const mt=I.texture.type,Dt=mt===Qi||mt===eo||mt===qr||mt===Yo||mt===jd||mt===Qd,Ht=rt.getClearColor(),Wt=rt.getClearAlpha(),te=Ht.r,re=Ht.g,jt=Ht.b;Dt?(f[0]=te,f[1]=re,f[2]=jt,f[3]=Wt,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=te,g[1]=re,g[2]=jt,g[3]=Wt,R.clearBufferiv(R.COLOR,0,g))}else K|=R.COLOR_BUFFER_BIT}L&&(K|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(K|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",J,!1),lt.dispose(),he.dispose(),Rt.dispose(),S.dispose(),O.dispose(),dt.dispose(),ce.dispose(),W.dispose(),Bt.dispose(),q.dispose(),q.removeEventListener("sessionstart",qe),q.removeEventListener("sessionend",Tn),Be.stop()};function nt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Tt.autoReset,L=ft.enabled,X=ft.autoUpdate,K=ft.needsUpdate,V=ft.type;At(),Tt.autoReset=A,ft.enabled=L,ft.autoUpdate=X,ft.needsUpdate=K,ft.type=V}function J(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){const L=A.target;L.removeEventListener("dispose",yt),kt(L)}function kt(A){ne(A),Rt.remove(A)}function ne(A){const L=Rt.get(A).programs;L!==void 0&&(L.forEach(function(X){Bt.releaseProgram(X)}),A.isShaderMaterial&&Bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,L,X,K,V,mt){L===null&&(L=fe);const Dt=V.isMesh&&V.matrixWorld.determinant()<0,Ht=Ee(A,L,X,K,V);ht.setMaterial(K,Dt);let Wt=X.index,te=1;if(K.wireframe===!0){if(Wt=xt.getWireframeAttribute(X),Wt===void 0)return;te=2}const re=X.drawRange,jt=X.attributes.position;let we=re.start*te,Se=(re.start+re.count)*te;mt!==null&&(we=Math.max(we,mt.start*te),Se=Math.min(Se,(mt.start+mt.count)*te)),Wt!==null?(we=Math.max(we,0),Se=Math.min(Se,Wt.count)):jt!=null&&(we=Math.max(we,0),Se=Math.min(Se,jt.count));const Fe=Se-we;if(Fe<0||Fe===1/0)return;ce.setup(V,K,Ht,X,Wt);let An,Re=wt;if(Wt!==null&&(An=ct.get(Wt),Re=Gt,Re.setIndex(An)),V.isMesh)K.wireframe===!0?(ht.setLineWidth(K.wireframeLinewidth*ue()),Re.setMode(R.LINES)):Re.setMode(R.TRIANGLES);else if(V.isLine){let Jt=K.linewidth;Jt===void 0&&(Jt=1),ht.setLineWidth(Jt*ue()),V.isLineSegments?Re.setMode(R.LINES):V.isLineLoop?Re.setMode(R.LINE_LOOP):Re.setMode(R.LINE_STRIP)}else V.isPoints?Re.setMode(R.POINTS):V.isSprite&&Re.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Re.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Re.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Jt=V._multiDrawStarts,sn=V._multiDrawCounts,_e=V._multiDrawCount,dn=Wt?ct.get(Wt).bytesPerElement:1,On=Rt.get(K).currentProgram.getUniforms();for(let cn=0;cn<_e;cn++)On.setValue(R,"_gl_DrawID",cn),Re.render(Jt[cn]/dn,sn[cn])}else if(V.isInstancedMesh)Re.renderInstances(we,Fe,V.count);else if(X.isInstancedBufferGeometry){const Jt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,sn=Math.min(X.instanceCount,Jt);Re.renderInstances(we,Fe,sn)}else Re.render(we,Fe)};function Xt(A,L,X){A.transparent===!0&&A.side===$e&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,Ie(A,L,X),A.side=Cs,A.needsUpdate=!0,Ie(A,L,X),A.side=$e):Ie(A,L,X)}this.compile=function(A,L,X=null){X===null&&(X=A),p=he.get(X),p.init(L),y.push(p),X.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==X&&A.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const mt=V.material;if(mt)if(Array.isArray(mt))for(let Dt=0;Dt<mt.length;Dt++){const Ht=mt[Dt];Xt(Ht,X,V),K.add(Ht)}else Xt(mt,X,V),K.add(mt)}),y.pop(),p=null,K},this.compileAsync=function(A,L,X=null){const K=this.compile(A,L,X);return new Promise(V=>{function mt(){if(K.forEach(function(Dt){Rt.get(Dt).currentProgram.isReady()&&K.delete(Dt)}),K.size===0){V(A);return}setTimeout(mt,10)}st.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ie=null;function tn(A){ie&&ie(A)}function qe(){Be.stop()}function Tn(){Be.start()}const Be=new Gm;Be.setAnimationLoop(tn),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(A){ie=A,q.setAnimationLoop(A),A===null?Be.stop():Be.start()},q.addEventListener("sessionstart",qe),q.addEventListener("sessionend",Tn),this.render=function(A,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(L),L=q.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,L,I),p=he.get(A,y.length),p.init(L),y.push(p),Nt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Qt.setFromProjectionMatrix(Nt),Mt=this.localClippingEnabled,it=bt.init(this.clippingPlanes,Mt),w=lt.get(A,m.length),w.init(),m.push(w),q.enabled===!0&&q.isPresenting===!0){const mt=M.xr.getDepthSensingMesh();mt!==null&&en(mt,L,-1/0,M.sortObjects)}en(A,L,0,M.sortObjects),w.finish(),M.sortObjects===!0&&w.sort($,pt),ge=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ge&&rt.addToRenderList(w,A),this.info.render.frame++,it===!0&&bt.beginShadows();const X=p.state.shadowsArray;ft.render(X,A,L),it===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=w.opaque,V=w.transmissive;if(p.setupLights(),L.isArrayCamera){const mt=L.cameras;if(V.length>0)for(let Dt=0,Ht=mt.length;Dt<Ht;Dt++){const Wt=mt[Dt];ei(K,V,A,Wt)}ge&&rt.render(A);for(let Dt=0,Ht=mt.length;Dt<Ht;Dt++){const Wt=mt[Dt];wn(w,A,Wt,Wt.viewport)}}else V.length>0&&ei(K,V,A,L),ge&&rt.render(A),wn(w,A,L);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,L),ce.resetDefaultState(),k=-1,et=null,y.pop(),y.length>0?(p=y[y.length-1],it===!0&&bt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?w=m[m.length-1]:w=null};function en(A,L,X,K){if(A.visible===!1)return;if(A.layers.test(L.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(L);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Qt.intersectsSprite(A)){K&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);const Dt=dt.update(A),Ht=A.material;Ht.visible&&w.push(A,Dt,Ht,X,Yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Qt.intersectsObject(A))){const Dt=dt.update(A),Ht=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Yt.copy(Dt.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ht)){const Wt=Dt.groups;for(let te=0,re=Wt.length;te<re;te++){const jt=Wt[te],we=Ht[jt.materialIndex];we&&we.visible&&w.push(A,Dt,we,X,Yt.z,jt)}}else Ht.visible&&w.push(A,Dt,Ht,X,Yt.z,null)}}const mt=A.children;for(let Dt=0,Ht=mt.length;Dt<Ht;Dt++)en(mt[Dt],L,X,K)}function wn(A,L,X,K){const V=A.opaque,mt=A.transmissive,Dt=A.transparent;p.setupLightsView(X),it===!0&&bt.setGlobalState(M.clippingPlanes,X),K&&ht.viewport(x.copy(K)),V.length>0&&Ne(V,L,X),mt.length>0&&Ne(mt,L,X),Dt.length>0&&Ne(Dt,L,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ei(A,L,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Ps(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?jo:Qi,minFilter:Qs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const mt=p.state.transmissionRenderTarget[K.id],Dt=K.viewport||x;mt.setSize(Dt.z,Dt.w);const Ht=M.getRenderTarget();M.setRenderTarget(mt),M.getClearColor(z),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),ge&&rt.render(X);const Wt=M.toneMapping;M.toneMapping=Ts;const te=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),it===!0&&bt.setGlobalState(M.clippingPlanes,K),Ne(A,X,K),C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt),st.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let jt=0,we=L.length;jt<we;jt++){const Se=L[jt],Fe=Se.object,An=Se.geometry,Re=Se.material,Jt=Se.group;if(Re.side===$e&&Fe.layers.test(K.layers)){const sn=Re.side;Re.side=Yn,Re.needsUpdate=!0,gn(Fe,X,K,An,Re,Jt),Re.side=sn,Re.needsUpdate=!0,re=!0}}re===!0&&(C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt))}M.setRenderTarget(Ht),M.setClearColor(z,G),te!==void 0&&(K.viewport=te),M.toneMapping=Wt}function Ne(A,L,X){const K=L.isScene===!0?L.overrideMaterial:null;for(let V=0,mt=A.length;V<mt;V++){const Dt=A[V],Ht=Dt.object,Wt=Dt.geometry,te=K===null?Dt.material:K,re=Dt.group;Ht.layers.test(X.layers)&&gn(Ht,L,X,Wt,te,re)}}function gn(A,L,X,K,V,mt){A.onBeforeRender(M,L,X,K,V,mt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(M,L,X,K,A,mt),V.transparent===!0&&V.side===$e&&V.forceSinglePass===!1?(V.side=Yn,V.needsUpdate=!0,M.renderBufferDirect(X,L,K,V,A,mt),V.side=Cs,V.needsUpdate=!0,M.renderBufferDirect(X,L,K,V,A,mt),V.side=$e):M.renderBufferDirect(X,L,K,V,A,mt),A.onAfterRender(M,L,X,K,V,mt)}function Ie(A,L,X){L.isScene!==!0&&(L=fe);const K=Rt.get(A),V=p.state.lights,mt=p.state.shadowsArray,Dt=V.state.version,Ht=Bt.getParameters(A,V.state,mt,L,X),Wt=Bt.getProgramCacheKey(Ht);let te=K.programs;K.environment=A.isMeshStandardMaterial?L.environment:null,K.fog=L.fog,K.envMap=(A.isMeshStandardMaterial?O:S).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?L.environmentRotation:A.envMapRotation,te===void 0&&(A.addEventListener("dispose",yt),te=new Map,K.programs=te);let re=te.get(Wt);if(re!==void 0){if(K.currentProgram===re&&K.lightsStateVersion===Dt)return be(A,Ht),re}else Ht.uniforms=Bt.getUniforms(A),A.onBeforeCompile(Ht,M),re=Bt.acquireProgram(Ht,Wt),te.set(Wt,re),K.uniforms=Ht.uniforms;const jt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=bt.uniform),be(A,Ht),K.needsLights=Ae(A),K.lightsStateVersion=Dt,K.needsLights&&(jt.ambientLightColor.value=V.state.ambient,jt.lightProbe.value=V.state.probe,jt.directionalLights.value=V.state.directional,jt.directionalLightShadows.value=V.state.directionalShadow,jt.spotLights.value=V.state.spot,jt.spotLightShadows.value=V.state.spotShadow,jt.rectAreaLights.value=V.state.rectArea,jt.ltc_1.value=V.state.rectAreaLTC1,jt.ltc_2.value=V.state.rectAreaLTC2,jt.pointLights.value=V.state.point,jt.pointLightShadows.value=V.state.pointShadow,jt.hemisphereLights.value=V.state.hemi,jt.directionalShadowMap.value=V.state.directionalShadowMap,jt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,jt.spotShadowMap.value=V.state.spotShadowMap,jt.spotLightMatrix.value=V.state.spotLightMatrix,jt.spotLightMap.value=V.state.spotLightMap,jt.pointShadowMap.value=V.state.pointShadowMap,jt.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=re,K.uniformsList=null,re}function Pn(A){if(A.uniformsList===null){const L=A.currentProgram.getUniforms();A.uniformsList=Ja.seqWithValue(L.seq,A.uniforms)}return A.uniformsList}function be(A,L){const X=Rt.get(A);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Ee(A,L,X,K,V){L.isScene!==!0&&(L=fe),C.resetTextureUnits();const mt=L.fog,Dt=K.isMeshStandardMaterial?L.environment:null,Ht=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ls,Wt=(K.isMeshStandardMaterial?O:S).get(K.envMap||Dt),te=K.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,re=!!X.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),jt=!!X.morphAttributes.position,we=!!X.morphAttributes.normal,Se=!!X.morphAttributes.color;let Fe=Ts;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Fe=M.toneMapping);const An=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Re=An!==void 0?An.length:0,Jt=Rt.get(K),sn=p.state.lights;if(it===!0&&(Mt===!0||A!==et)){const Bn=A===et&&K.id===k;bt.setState(K,A,Bn)}let _e=!1;K.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==sn.state.version||Jt.outputColorSpace!==Ht||V.isBatchedMesh&&Jt.batching===!1||!V.isBatchedMesh&&Jt.batching===!0||V.isBatchedMesh&&Jt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Jt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Jt.instancing===!1||!V.isInstancedMesh&&Jt.instancing===!0||V.isSkinnedMesh&&Jt.skinning===!1||!V.isSkinnedMesh&&Jt.skinning===!0||V.isInstancedMesh&&Jt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Jt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Jt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Jt.instancingMorph===!1&&V.morphTexture!==null||Jt.envMap!==Wt||K.fog===!0&&Jt.fog!==mt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==bt.numPlanes||Jt.numIntersection!==bt.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==re||Jt.morphTargets!==jt||Jt.morphNormals!==we||Jt.morphColors!==Se||Jt.toneMapping!==Fe||Jt.morphTargetsCount!==Re)&&(_e=!0):(_e=!0,Jt.__version=K.version);let dn=Jt.currentProgram;_e===!0&&(dn=Ie(K,L,V));let On=!1,cn=!1,ir=!1;const rn=dn.getUniforms(),ni=Jt.uniforms;if(ht.useProgram(dn.program)&&(On=!0,cn=!0,ir=!0),K.id!==k&&(k=K.id,cn=!0),On||et!==A){at.reverseDepthBuffer?(It.copy(A.projectionMatrix),W1(It),X1(It),rn.setValue(R,"projectionMatrix",It)):rn.setValue(R,"projectionMatrix",A.projectionMatrix),rn.setValue(R,"viewMatrix",A.matrixWorldInverse);const Bn=rn.map.cameraPosition;Bn!==void 0&&Bn.setValue(R,oe.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&rn.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&rn.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,cn=!0,ir=!0)}if(V.isSkinnedMesh){rn.setOptional(R,V,"bindMatrix"),rn.setOptional(R,V,"bindMatrixInverse");const Bn=V.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),rn.setValue(R,"boneTexture",Bn.boneTexture,C))}V.isBatchedMesh&&(rn.setOptional(R,V,"batchingTexture"),rn.setValue(R,"batchingTexture",V._matricesTexture,C),rn.setOptional(R,V,"batchingIdTexture"),rn.setValue(R,"batchingIdTexture",V._indirectTexture,C),rn.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&rn.setValue(R,"batchingColorTexture",V._colorsTexture,C));const ro=X.morphAttributes;if((ro.position!==void 0||ro.normal!==void 0||ro.color!==void 0)&&St.update(V,X,dn),(cn||Jt.receiveShadow!==V.receiveShadow)&&(Jt.receiveShadow=V.receiveShadow,rn.setValue(R,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ni.envMap.value=Wt,ni.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&L.environment!==null&&(ni.envMapIntensity.value=L.environmentIntensity),cn&&(rn.setValue(R,"toneMappingExposure",M.toneMappingExposure),Jt.needsLights&&Le(ni,ir),mt&&K.fog===!0&&Pt.refreshFogUniforms(ni,mt),Pt.refreshMaterialUniforms(ni,K,tt,B,p.state.transmissionRenderTarget[A.id]),Ja.upload(R,Pn(Jt),ni,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ja.upload(R,Pn(Jt),ni,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&rn.setValue(R,"center",V.center),rn.setValue(R,"modelViewMatrix",V.modelViewMatrix),rn.setValue(R,"normalMatrix",V.normalMatrix),rn.setValue(R,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Bn=K.uniformsGroups;for(let ao=0,ea=Bn.length;ao<ea;ao++){const sr=Bn[ao];W.update(sr,dn),W.bind(sr,dn)}}return dn}function Le(A,L){A.ambientLightColor.needsUpdate=L,A.lightProbe.needsUpdate=L,A.directionalLights.needsUpdate=L,A.directionalLightShadows.needsUpdate=L,A.pointLights.needsUpdate=L,A.pointLightShadows.needsUpdate=L,A.spotLights.needsUpdate=L,A.spotLightShadows.needsUpdate=L,A.rectAreaLights.needsUpdate=L,A.hemisphereLights.needsUpdate=L}function Ae(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,L,X){Rt.get(A.texture).__webglTexture=L,Rt.get(A.depthTexture).__webglTexture=X;const K=Rt.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=X===void 0,K.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,L){const X=Rt.get(A);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(A,L=0,X=0){I=A,U=L,D=X;let K=!0,V=null,mt=!1,Dt=!1;if(A){const Wt=Rt.get(A);if(Wt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(R.FRAMEBUFFER,null),K=!1;else if(Wt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Wt.__hasExternalTextures)C.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const jt=A.depthTexture;if(Wt.__boundDepthTexture!==jt){if(jt!==null&&Rt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const te=A.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Dt=!0);const re=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[L])?V=re[L][X]:V=re[L],mt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?V=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?V=re[X]:V=re,x.copy(A.viewport),E.copy(A.scissor),F=A.scissorTest}else x.copy(Et).multiplyScalar(tt).floor(),E.copy(Ct).multiplyScalar(tt).floor(),F=Kt;if(ht.bindFramebuffer(R.FRAMEBUFFER,V)&&K&&ht.drawBuffers(A,V),ht.viewport(x),ht.scissor(E),ht.setScissorTest(F),mt){const Wt=Rt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,Wt.__webglTexture,X)}else if(Dt){const Wt=Rt.get(A.texture),te=L||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.__webglTexture,X||0,te)}k=-1},this.readRenderTargetPixels=function(A,L,X,K,V,mt,Dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){ht.bindFramebuffer(R.FRAMEBUFFER,Ht);try{const Wt=A.texture,te=Wt.format,re=Wt.type;if(!at.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=A.width-K&&X>=0&&X<=A.height-V&&R.readPixels(L,X,K,V,Ft.convert(te),Ft.convert(re),mt)}finally{const Wt=I!==null?Rt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,L,X,K,V,mt,Dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){const Wt=A.texture,te=Wt.format,re=Wt.type;if(!at.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=A.width-K&&X>=0&&X<=A.height-V){ht.bindFramebuffer(R.FRAMEBUFFER,Ht);const jt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,jt),R.bufferData(R.PIXEL_PACK_BUFFER,mt.byteLength,R.STREAM_READ),R.readPixels(L,X,K,V,Ft.convert(te),Ft.convert(re),0);const we=I!==null?Rt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,we);const Se=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await G1(R,Se,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,jt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,mt),R.deleteBuffer(jt),R.deleteSync(Se),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,L=null,X=0){A.isTexture!==!0&&(Za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,A=arguments[1]);const K=Math.pow(2,-X),V=Math.floor(A.image.width*K),mt=Math.floor(A.image.height*K),Dt=L!==null?L.x:0,Ht=L!==null?L.y:0;C.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Dt,Ht,V,mt),ht.unbindTexture()},this.copyTextureToTexture=function(A,L,X=null,K=null,V=0){A.isTexture!==!0&&(Za("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],L=arguments[2],V=arguments[3]||0,X=null);let mt,Dt,Ht,Wt,te,re;X!==null?(mt=X.max.x-X.min.x,Dt=X.max.y-X.min.y,Ht=X.min.x,Wt=X.min.y):(mt=A.image.width,Dt=A.image.height,Ht=0,Wt=0),K!==null?(te=K.x,re=K.y):(te=0,re=0);const jt=Ft.convert(L.format),we=Ft.convert(L.type);C.setTexture2D(L,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);const Se=R.getParameter(R.UNPACK_ROW_LENGTH),Fe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),An=R.getParameter(R.UNPACK_SKIP_PIXELS),Re=R.getParameter(R.UNPACK_SKIP_ROWS),Jt=R.getParameter(R.UNPACK_SKIP_IMAGES),sn=A.isCompressedTexture?A.mipmaps[V]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,sn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,sn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ht),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,V,te,re,mt,Dt,jt,we,sn.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,V,te,re,sn.width,sn.height,jt,sn.data):R.texSubImage2D(R.TEXTURE_2D,V,te,re,mt,Dt,jt,we,sn),R.pixelStorei(R.UNPACK_ROW_LENGTH,Se),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,An),R.pixelStorei(R.UNPACK_SKIP_ROWS,Re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Jt),V===0&&L.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(A,L,X=null,K=null,V=0){A.isTexture!==!0&&(Za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,K=arguments[1]||null,A=arguments[2],L=arguments[3],V=arguments[4]||0);let mt,Dt,Ht,Wt,te,re,jt,we,Se;const Fe=A.isCompressedTexture?A.mipmaps[V]:A.image;X!==null?(mt=X.max.x-X.min.x,Dt=X.max.y-X.min.y,Ht=X.max.z-X.min.z,Wt=X.min.x,te=X.min.y,re=X.min.z):(mt=Fe.width,Dt=Fe.height,Ht=Fe.depth,Wt=0,te=0,re=0),K!==null?(jt=K.x,we=K.y,Se=K.z):(jt=0,we=0,Se=0);const An=Ft.convert(L.format),Re=Ft.convert(L.type);let Jt;if(L.isData3DTexture)C.setTexture3D(L,0),Jt=R.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)C.setTexture2DArray(L,0),Jt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);const sn=R.getParameter(R.UNPACK_ROW_LENGTH),_e=R.getParameter(R.UNPACK_IMAGE_HEIGHT),dn=R.getParameter(R.UNPACK_SKIP_PIXELS),On=R.getParameter(R.UNPACK_SKIP_ROWS),cn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Fe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,te),R.pixelStorei(R.UNPACK_SKIP_IMAGES,re),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Jt,V,jt,we,Se,mt,Dt,Ht,An,Re,Fe.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(Jt,V,jt,we,Se,mt,Dt,Ht,An,Fe.data):R.texSubImage3D(Jt,V,jt,we,Se,mt,Dt,Ht,An,Re,Fe),R.pixelStorei(R.UNPACK_ROW_LENGTH,sn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_e),R.pixelStorei(R.UNPACK_SKIP_PIXELS,dn),R.pixelStorei(R.UNPACK_SKIP_ROWS,On),R.pixelStorei(R.UNPACK_SKIP_IMAGES,cn),V===0&&L.generateMipmaps&&R.generateMipmap(Jt),ht.unbindTexture()},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){U=0,D=0,I=null,ht.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===sh?"display-p3":"srgb",e.unpackColorSpace=ze.workingColorSpace===_c?"display-p3":"srgb"}}class Qr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new Qr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lh extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ny{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wd,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Hn=new N;class lc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),o=Ve(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new lc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qd extends Qo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Io;const Pr=new N,Lo=new N,Do=new N,Uo=new zt,Ir=new zt,Zm=new We,Da=new N,Lr=new N,Ua=new N,Dp=new zt,Xl=new zt,Up=new zt;class Np extends mn{constructor(t=new qd){if(super(),this.isSprite=!0,this.type="Sprite",Io===void 0){Io=new Cn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ny(e,5);Io.setIndex([0,1,2,0,2,3]),Io.setAttribute("position",new lc(n,3,0,!1)),Io.setAttribute("uv",new lc(n,2,3,!1))}this.geometry=Io,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),Zm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Do.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Do.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Na(Da.set(-.5,-.5,0),Do,r,Lo,s,o),Na(Lr.set(.5,-.5,0),Do,r,Lo,s,o),Na(Ua.set(.5,.5,0),Do,r,Lo,s,o),Dp.set(0,0),Xl.set(1,0),Up.set(1,1);let a=t.ray.intersectTriangle(Da,Lr,Ua,!1,Pr);if(a===null&&(Na(Lr.set(-.5,.5,0),Do,r,Lo,s,o),Xl.set(0,1),a=t.ray.intersectTriangle(Da,Ua,Lr,!1,Pr),a===null))return;const c=t.ray.origin.distanceTo(Pr);c<t.near||c>t.far||e.push({distance:c,point:Pr.clone(),uv:ri.getInterpolation(Pr,Da,Lr,Ua,Dp,Xl,Up,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Na(i,t,e,n,s,o){Uo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ir.x=o*Uo.x-s*Uo.y,Ir.y=s*Uo.x+o*Uo.y):Ir.copy(Uo),i.copy(t),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(Zm)}class an extends Nn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Di{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new zt:new N);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,s=[],o=[],r=[],a=new N,c=new We;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new N)}o[0]=new N,r[0]=new N;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(bn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(bn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dh extends Di{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new zt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class iy extends dh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function hh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Fa=new N,ql=new hh,Yl=new hh,$l=new hh;class Jm extends Di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Fa.subVectors(s[0],s[1]).add(s[0]),l=Fa);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Fa.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),w=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),ql.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,w,p),Yl.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,w,p),$l.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,w,p)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Yl.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),$l.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(ql.calc(c),Yl.calc(c),$l.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fp(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function sy(i,t){const e=1-i;return e*e*t}function oy(i,t){return 2*(1-i)*i*t}function ry(i,t){return i*i*t}function Hr(i,t,e,n){return sy(i,t)+oy(i,e)+ry(i,n)}function ay(i,t){const e=1-i;return e*e*e*t}function cy(i,t){const e=1-i;return 3*e*e*i*t}function ly(i,t){return 3*(1-i)*i*i*t}function dy(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return ay(i,t)+cy(i,e)+ly(i,n)+dy(i,s)}class jm extends Di{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Vr(t,s.x,o.x,r.x,a.x),Vr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hy extends Di{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Vr(t,s.x,o.x,r.x,a.x),Vr(t,s.y,o.y,r.y,a.y),Vr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qm extends Di{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uy extends Di{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tg extends Di{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Hr(t,s.x,o.x,r.x),Hr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fy extends Di{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Hr(t,s.x,o.x,r.x),Hr(t,s.y,o.y,r.y),Hr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eg extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Fp(a,c.x,l.x,d.x,h.x),Fp(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new zt().fromArray(s))}return this}}var Op=Object.freeze({__proto__:null,ArcCurve:iy,CatmullRomCurve3:Jm,CubicBezierCurve:jm,CubicBezierCurve3:hy,EllipseCurve:dh,LineCurve:Qm,LineCurve3:uy,QuadraticBezierCurve:tg,QuadraticBezierCurve3:fy,SplineCurve:eg});class py extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Op[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Op[s.type]().fromJSON(s))}return this}}class my extends py{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qm(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new tg(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new jm(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new eg(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new dh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uh extends Cn{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=bn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new N,u=new zt,f=new N,g=new N,w=new N;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,w.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(w.x,w.y,w.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),c.push(f.x,f.y,f.z),w.copy(g)}for(let y=0;y<=e;y++){const M=n+y*d*s,T=Math.sin(M),U=Math.cos(M);for(let D=0;D<=t.length-1;D++){h.x=t[D].x*T,h.y=t[D].y,h.z=t[D].x*U,r.push(h.x,h.y,h.z),u.x=y/e,u.y=D/(t.length-1),a.push(u.x,u.y);const I=c[3*D+0]*T,k=c[3*D+1],et=c[3*D+0]*U;l.push(I,k,et)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const T=M+y*t.length,U=T,D=T+t.length,I=T+t.length+1,k=T+1;o.push(U,D,k),o.push(I,k,D)}this.setIndex(o),this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.points,t.segments,t.phiStart,t.phiLength)}}class Qn extends uh{constructor(t=1,e=1,n=4,s=8){const o=new my;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Qn(t.radius,t.length,t.capSegments,t.radialSegments)}}class ts extends Cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new N,d=new zt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ot extends Cn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let g=0;const w=[],p=n/2;let m=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function y(){const T=new N,U=new N;let D=0;const I=(e-t)/n;for(let k=0;k<=o;k++){const et=[],x=k/o,E=x*(e-t)+t;for(let F=0;F<=s;F++){const z=F/s,G=z*c+a,j=Math.sin(G),B=Math.cos(G);U.x=E*j,U.y=-x*n+p,U.z=E*B,h.push(U.x,U.y,U.z),T.set(j,I,B).normalize(),u.push(T.x,T.y,T.z),f.push(z,1-x),et.push(g++)}w.push(et)}for(let k=0;k<s;k++)for(let et=0;et<o;et++){const x=w[et][k],E=w[et+1][k],F=w[et+1][k+1],z=w[et][k+1];t>0&&(d.push(x,E,z),D+=3),e>0&&(d.push(E,F,z),D+=3)}l.addGroup(m,D,0),m+=D}function M(T){const U=g,D=new zt,I=new N;let k=0;const et=T===!0?t:e,x=T===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*x,0),u.push(0,x,0),f.push(.5,.5),g++;const E=g;for(let F=0;F<=s;F++){const G=F/s*c+a,j=Math.cos(G),B=Math.sin(G);I.x=et*B,I.y=p*x,I.z=et*j,h.push(I.x,I.y,I.z),u.push(0,x,0),D.x=j*.5+.5,D.y=B*.5*x+.5,f.push(D.x,D.y),g++}for(let F=0;F<s;F++){const z=U+F,G=E+F;T===!0?d.push(G,G+1,z):d.push(G+1,G,z),k+=3}l.addGroup(m,k,T===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qn extends ot{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new qn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fh extends Cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(o.slice(),3)),this.setAttribute("uv",new Qe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new N,T=new N,U=new N;for(let D=0;D<e.length;D+=3)f(e[D+0],M),f(e[D+1],T),f(e[D+2],U),c(M,T,U,y)}function c(y,M,T,U){const D=U+1,I=[];for(let k=0;k<=D;k++){I[k]=[];const et=y.clone().lerp(T,k/D),x=M.clone().lerp(T,k/D),E=D-k;for(let F=0;F<=E;F++)F===0&&k===D?I[k][F]=et:I[k][F]=et.clone().lerp(x,F/E)}for(let k=0;k<D;k++)for(let et=0;et<2*(D-k)-1;et++){const x=Math.floor(et/2);et%2===0?(u(I[k][x+1]),u(I[k+1][x]),u(I[k][x])):(u(I[k][x+1]),u(I[k+1][x+1]),u(I[k+1][x]))}}function l(y){const M=new N;for(let T=0;T<o.length;T+=3)M.x=o[T+0],M.y=o[T+1],M.z=o[T+2],M.normalize().multiplyScalar(y),o[T+0]=M.x,o[T+1]=M.y,o[T+2]=M.z}function d(){const y=new N;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const T=p(y)/2/Math.PI+.5,U=m(y)/Math.PI+.5;r.push(T,1-U)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],T=r[y+2],U=r[y+4],D=Math.max(M,T,U),I=Math.min(M,T,U);D>.9&&I<.1&&(M<.2&&(r[y+0]+=1),T<.2&&(r[y+2]+=1),U<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function f(y,M){const T=y*3;M.x=t[T+0],M.y=t[T+1],M.z=t[T+2]}function g(){const y=new N,M=new N,T=new N,U=new N,D=new zt,I=new zt,k=new zt;for(let et=0,x=0;et<o.length;et+=9,x+=6){y.set(o[et+0],o[et+1],o[et+2]),M.set(o[et+3],o[et+4],o[et+5]),T.set(o[et+6],o[et+7],o[et+8]),D.set(r[x+0],r[x+1]),I.set(r[x+2],r[x+3]),k.set(r[x+4],r[x+5]),U.copy(y).add(M).add(T).divideScalar(3);const E=p(U);w(D,x+0,y,E),w(I,x+2,M,E),w(k,x+4,T,E)}}function w(y,M,T,U){U<0&&y.x===1&&(r[M]=y.x-1),T.x===0&&T.z===0&&(r[M]=U/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.vertices,t.indices,t.radius,t.details)}}class xc extends fh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xc(t.radius,t.detail)}}class Vt extends Cn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new N,u=new N,f=[],g=[],w=[],p=[];for(let m=0;m<=n;m++){const y=[],M=m/n;let T=0;m===0&&r===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let U=0;U<=e;U++){const D=U/e;h.x=-t*Math.cos(s+D*o)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(s+D*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),p.push(D+T,1-M),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const M=d[m][y+1],T=d[m][y],U=d[m+1][y],D=d[m+1][y+1];(m!==0||r>0)&&f.push(M,T,D),(m!==n-1||c<Math.PI)&&f.push(T,U,D)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(w,3)),this.setAttribute("uv",new Qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Un extends Cn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new N,h=new N,u=new N;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const w=g/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(w),h.y=(t+e*Math.cos(p))*Math.sin(w),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const w=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(w,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class le extends Qo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pm,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Oa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _y(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Bp(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function ng(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class wc{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class vy extends wc{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Fo:o=t,a=2*e-n;break;case sc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fo:r=t,c=2*n-e;break;case sc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),w=g*g,p=w*g,m=-u*p+2*u*w-u*g,y=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*w+.5*g,T=f*p-f*w;for(let U=0;U!==a;++U)o[U]=m*r[d+U]+y*r[l+U]+M*r[c+U]+T*r[h+U];return o}}class ig extends wc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class xy extends wc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ui{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oa(e,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oa(t.times,Array),values:Oa(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ig(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vy(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ic:e=this.InterpolantFactoryMethodDiscrete;break;case Gd:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ic;case this.InterpolantFactoryMethodLinear:return Gd;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&gy(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const w=e[h+g];if(w!==e[u+g]||w!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Gd;class er extends Ui{constructor(t,e,n){super(t,e,n)}}er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ic;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;class sg extends Ui{}sg.prototype.ValueTypeName="color";class $r extends Ui{}$r.prototype.ValueTypeName="number";class wy extends wc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Ji.slerpFlat(o,0,r,l-a,r,l,c);return o}}class yc extends Ui{InterpolantFactoryMethodLinear(t){return new wy(this.times,this.values,this.getValueSize(),t)}}yc.prototype.ValueTypeName="quaternion";yc.prototype.InterpolantFactoryMethodSmooth=void 0;class nr extends Ui{constructor(t,e,n){super(t,e,n)}}nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ic;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class dc extends Ui{}dc.prototype.ValueTypeName="vector";class Gr{constructor(t="",e=-1,n=[],s=ih){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Pi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(My(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Ui.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=_y(c);c=Bp(c,1,d),l=Bp(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new $r(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,w){if(f.length!==0){const p=[],m=[];ng(f,p,m,g),p.length!==0&&w.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let w=0;w<u[g].morphTargets.length;w++)f[u[g].morphTargets[w]]=-1;for(const w in f){const p=[],m=[];for(let y=0;y!==u[g].morphTargets.length;++y){const M=u[g];p.push(M.time),m.push(M.morphTarget===w?1:0)}s.push(new $r(".morphTargetInfluence["+w+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(dc,f+".position",u,"pos",s),n(yc,f+".quaternion",u,"rot",s),n(dc,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function yy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $r;case"vector":case"vector2":case"vector3":case"vector4":return dc;case"color":return sg;case"quaternion":return yc;case"bool":case"boolean":return er;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function My(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=yy(i.type);if(i.times===void 0){const e=[],n=[];ng(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const zp={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Sy{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const by=new Sy;class ph{constructor(t){this.manager=t!==void 0?t:by,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ph.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ey extends ph{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=zp.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Yr("img");function c(){d(),zp.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class no extends ph{constructor(t){super(t)}load(t,e,n,s){const o=new Nn,r=new Ey(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Mc extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mh extends Mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kl=new We,kp=new N,Hp=new N;class gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kp.setFromMatrixPosition(t.matrixWorld),e.position.copy(kp),Hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hp),e.updateMatrixWorld(),Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ty extends gh{constructor(){super(new Wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ko*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Vp extends Mc{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ty}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gp=new We,Dr=new N,Zl=new N;class Ay extends gh{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Dr),Zl.copy(n.position),Zl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zl),n.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gp)}}class pn extends Mc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ay}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ry extends gh{constructor(){super(new Wm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _h extends Mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ry}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Cy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wp(){return performance.now()}class Py{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Ji.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Ji.multiplyQuaternionsFlat(t,r,t,e,t,n),Ji.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const vh="\\[\\]\\.:\\/",Iy=new RegExp("["+vh+"]","g"),xh="[^"+vh+"]",Ly="[^"+vh.replace("\\.","")+"]",Dy=/((?:WC+[\/:])*)/.source.replace("WC",xh),Uy=/(WCOD+)?/.source.replace("WCOD",Ly),Ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Oy=new RegExp("^"+Dy+Uy+Ny+Fy+"$"),By=["material","materials","bones","map"];class zy{constructor(t,e,n){const s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ge{constructor(t,e,n){this.path=e,this.parsedPath=n||Ge.parseTrackName(e),this.node=Ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ge.Composite(t,e,n):new Ge(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(t){const e=Oy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);By.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Ge.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ge.Composite=zy;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ky{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:No,endingEnd:No};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=f1,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case m1:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case ih:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===p1;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===u1){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Fo,s.endingEnd=Fo):(t?s.endingStart=this.zeroSlopeAtStart?Fo:No:s.endingStart=sc,e?s.endingEnd=this.zeroSlopeAtEnd?Fo:No:s.endingEnd=sc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const Hy=new Float32Array(1);class Vy extends so{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let g=d[f];if(g!==void 0)++g.referenceCount,r[h]=g;else{if(g=r[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const w=e&&e._propertyBindings[h].binding.parsedPath;g=new Py(Ge.create(n,f,w),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),r[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new ig(new Float32Array(2),new Float32Array(2),1,Hy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?Gr.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=ih),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new ky(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?Gr.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zd);const As=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],Gy=As.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),wh=i=>As.find(t=>t.id===i),Ri={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function hc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Cn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=Xp(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let w=0;w<r[d].length;++w)f.push(r[d][w][u]);const g=Xp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Xp(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new ci(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let g=0;g<e;g++){const w=d.getComponent(u,g);a.setComponent(u+h,g,w)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const qs=14995624,Jl=12757118,Wy=12428156,Xy=2832194,jl=7030054,Ba=3813414,qp=[4156248,3104122,7162671,9062970,4873579];let Ur=null;function qy(){if(Ur)return Ur;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ur=new an(i),Ur.colorSpace=Me,Ur}function Yy(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function $y(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=Yy(r),d=new Map,h=(E,F)=>{d.has(F)||d.set(F,[]),d.get(F).push(E)},u=(E,F,z,G,j,B,tt)=>{const $=new Q(E,F,z);$.translate(j,B,tt),h($,G)},f=qp[Math.floor(l()*qp.length)],g=["cafe","mall","warehouse","gas","hall"].includes(o),w=n>=10;u(e+.24,1,s+.24,Wy,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,y=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,y,m/2+.12,c-.12),u(p*.46,m-.12,.09,jl,y-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,jl,y+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,qs,y-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,qs,y+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,qs,y,m+.3,c-.04),u(p+.9,.16,.55,Jl,y,.25,c+.2),u(p+1.3,.15,.95,qs,y,.13,c+.5);function M(E,F,z,G,j){u(z,G,.14,Xy,E,F,c-.11),u(z+.34,.15,.34,qs,E,F-G/2-.075,c-.02),u(z+.26,.18,.28,qs,E,F+G/2+.09,c-.02),j&&(u(z*.48,G*.98,.07,f,E-z*.73,F,c+.07),u(z*.48,G*.98,.07,f,E+z*.73,F,c+.07))}const T=Math.max(1,Math.floor((n-3.6)/3)),U=1,D=1.45;for(let E=0;E<T;E++){const F=1.75+E*3;if(F+D/2>n-1)break;const z=e-1.4,G=Math.max(2,Math.round(z/2.9));for(let j=0;j<G;j++){const B=-z/2+z/(G-1||1)*j;E===0&&Math.abs(B-y)<p*.5+U*.9||g&&E===0||M(B,F,U,D,l()>.35)}}if(g){const E=Math.min(e*.72,9);u(E,2,.12,2042419,0,1.35,c-.08),u(E+.4,.24,.34,jl,0,2.5,c+.04);const F=Math.min(e*.84,11);u(F,.12,1.7,10115658,0,2.95,c+.85);for(let z=0;z<5;z++){const G=F/5;u(G*.5,.13,1.72,15260092,-F/2+G*(z+.5),2.95,c+.85)}}if(w){const F=Math.min(e*.52,5.2);u(F,.18,1.25,qs,0,4.6,c+.62),u(F,.1,.12,Ba,0,4.6+1.02,c+1.2);for(let z=-2;z<=2;z++)u(.07,.9,.07,Ba,z*F/5,4.6+.56,c+1.2);u(.2,.5,1.2,Jl,-F/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,Jl,F/2-.3,4.6-.3,c+.5)}const I=y+(y>0?-1:1)*(p/2+.95);u(.1,.1,.34,Ba,I,3.02,c+.16),u(.26,.06,.26,Ba,I,3.24,c+.34);const k=new v(new Q(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));k.position.set(I,3.08,c+.34),i.add(k);const et=qy(),x=new v(new Te(2.9,3.4),new ke({map:et,color:16758903,transparent:!0,opacity:.55,blending:Go,depthWrite:!1,toneMapped:!1}));x.position.set(I-.35,2.3,c+.05),i.add(x);for(const[E,F]of d){const z=hc(F,!1);if(!z)continue;const G=new v(z,a(E));G.castShadow=!0,G.receiveShadow=!0,i.add(G)}}class Sc extends v{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Wn;const n=this,s=e.color!==void 0?new ae(e.color):new ae(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Sc.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new Ms,h=new N,u=new N,f=new N,g=new We,w=new N(0,0,-1),p=new He,m=new N,y=new N,M=new He,T=new We,U=this.camera,D=new Ps(o,r,{samples:l,type:jo}),I=new Li({name:c.name!==void 0?c.name:"unspecified",uniforms:km.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=D.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=T,this.material=I,this.onBeforeRender=function(k,et,x){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(x.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),g.extractRotation(x.matrixWorld),w.set(0,0,-1),w.applyMatrix4(g),w.add(f),y.subVectors(u,w),y.reflect(h).negate(),y.add(u),U.position.copy(m),U.up.set(0,1,0),U.up.applyMatrix4(g),U.up.reflect(h),U.lookAt(y),U.far=x.far,U.updateMatrixWorld(),U.projectionMatrix.copy(x.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(U.projectionMatrix),T.multiply(U.matrixWorldInverse),T.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(U.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const E=U.projectionMatrix;M.x=(Math.sign(p.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(p.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],p.multiplyScalar(2/p.dot(M)),E.elements[2]=p.x,E.elements[6]=p.y,E.elements[10]=p.z+1-a,E.elements[14]=p.w,n.visible=!1;const F=k.getRenderTarget(),z=k.xr.enabled,G=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(D),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(et,U),k.xr.enabled=z,k.shadowMap.autoUpdate=G,k.setRenderTarget(F);const j=x.viewport;j!==void 0&&k.state.viewport(j),n.visible=!0},this.getRenderTarget=function(){return D},this.dispose=function(){D.dispose(),n.material.dispose()}}}Sc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Ql={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function ut(i,t={}){return new le({color:i,roughness:.9,metalness:.02,...t})}function Z(i,t,e,n,s){const o=new v(new Q(i,t,e),ut(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function Yp(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(g=>Math.min(255,Math.round(+g*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new an(o);return l.colorSpace=Me,l.wrapS=l.wrapT=Ke,l}let Ys=null;function $p(){if(Ys)return Ys;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Ys=new an(t),Ys.colorSpace=Me,Ys.wrapS=Ys.wrapT=Ke,Ys}let fs=null;function Ky(){if(fs)return fs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return fs=new an(i),fs.colorSpace=Me,fs.wrapS=fs.wrapT=Ke,fs.repeat.set(9,7),fs}let ps=null;function Zy(){if(ps)return ps;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return ps=new an(i),ps.colorSpace=Me,ps.wrapS=ps.wrapT=Ke,ps.repeat.set(16,3),ps}function Jy(i=2.5,t=.62){const n=new Te(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function Kp(i,t,e=6){const n=new Zt;n.position.set(i,0,t);const s=new v(new ot(.17,.3,e,8),ut(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=ut(4156218,{side:$e}),r=new v(new Vt(.34,8,6),ut(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Zt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new v(Jy(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let ms=null;function jy(){if(ms)return ms;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return ms=new an(i),ms.colorSpace=Me,ms.wrapS=ms.wrapT=Ke,ms.repeat.set(2.5,3.5),ms}function Qy({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=Ql,a=s/2,c=s/1.5,l=Ql.plateCropBottom,d=c*(1-l),h=Ql.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,g=(h.u1-.5)*s+u,w=(h.vTop-l)*c,p=-a+u,m=a+u,y=.6,M=new no().load("/emy-world-3d/art/villa_front_wide.webp");M.colorSpace=Me,M.wrapS=M.wrapT=En;const T=ut(10980454),U=(b,_,P,H,Y,vt,$t,qt,Lt,se)=>{const Je=new Te(_-b,H-P);let Ye;if(se)Ye=new v(Je,T),Ye.rotation.y=Math.PI;else{const hn=M.clone();hn.needsUpdate=!0,hn.wrapS=hn.wrapT=En,hn.repeat.set(vt-Y,qt-$t),hn.offset.set(Y,$t),Ye=new v(Je,new ke({map:hn,toneMapped:!1}))}Ye.position.set((b+_)/2,(P+H)/2,Lt),Ye.receiveShadow=!se,i.add(Ye)};U(p,f,0,d,0,h.u0,l,1,o),U(g,m,0,d,h.u1,1,l,1,o),U(f,g,w,d,h.u0,h.u1,h.vTop,1,o),U(p,f,0,d,0,1,0,1,o-y,!0),U(g,m,0,d,0,1,0,1,o-y,!0),U(f,g,w,d,0,1,0,1,o-y,!0);const D=(b,_,P,H,Y)=>{const vt=new v(new Te(b,_),T);vt.rotation.y=Y,vt.position.set(P,H,o-y/2),i.add(vt)};D(y,w,f,w/2,Math.PI/2),D(y,w,g,w/2,-Math.PI/2);const I=new v(new Te(g-f,y),T);I.rotation.x=Math.PI/2,I.position.set((f+g)/2,w,o-y/2),i.add(I),[[p,f],[g,m]].forEach(([b,_])=>{const P=e((b+_)/2,o-y/2);t(P.x,P.z,_-b,y+.2)});const k=ut(2369068,{metalness:.5,roughness:.5}),et=w-.1,x=(g-f)/2;[-1,1].forEach(b=>{const _=new Zt;_.position.set(b<0?f+.05:g-.05,0,o-.16),_.rotation.y=-b*1.18;for(let P=0;P<7;P++){const H=new v(new Q(.05,et,.05),k);H.position.set(-b*(.14+P*(x-.28)/6),et/2+.04,0),H.castShadow=!0,_.add(H)}[.3,et*.55,et-.16].forEach(P=>{const H=new v(new Q(x-.14,.06,.05),k);H.position.set(-b*x/2,P,0),_.add(H)}),i.add(_)});const E=o-r,F=new v(new Q(s-1.2,.16,E),new le({map:Ky(),roughness:1}));F.position.set(0,.08,(o+r)/2),F.receiveShadow=!0,i.add(F);const z=-4.35,G=ut(14074266,{roughness:.9}),j=ut(5128233,{roughness:.97}),B=o-y,tt=new v(new Te(1.7,2),j);tt.position.set(z,1.05,B+.02),i.add(tt),[-1,1].forEach(b=>{const _=Z(.22,2.15,.14,12560256);_.position.set(z+b*.96,1.075,B-.05),i.add(_);const P=Z(.3,.22,.2,11573874);P.position.set(z+b*.96,.11,B-.08),i.add(P)});const $=new v(new ot(1.07,1.07,.14,22,1,!1,0,Math.PI),G);$.rotation.x=Math.PI/2,$.position.set(z,2.15,B-.05),i.add($);const pt=new v(new ot(.86,.86,.1,20,1,!1,0,Math.PI),j);pt.rotation.x=Math.PI/2,pt.position.set(z,2.15,B+.02),i.add(pt);const Et=ut(3498031,{roughness:.9}),Ct=ut(4485178,{roughness:.9}),Kt=ut(5340485,{roughness:.9});for(let b=0;b<76;b++){const _=b/75,P=.4+_*2.7,H=1.25*(1-_*.72),Y=Math.sin(b*2.3)*H+Math.sin(b*.7)*.25,vt=.062+b*7%6*.015,$t=new v(new Vt(vt,6,4),[Et,Ct,Kt][b%3]);$t.position.set(-5.9+Y,P,B-.14-b*3%5*.055),$t.scale.set(1,.72,.5),$t.rotation.set(.3*Math.sin(b),b*.7,.4*Math.cos(b*1.3)),i.add($t)}const Qt=Z(1.7,.09,.46,13087114);Qt.position.set(z,.45,B-.62),i.add(Qt),[-.62,.62].forEach(b=>{const _=Z(.16,.42,.4,11771256);_.position.set(z+b,.21,B-.62),i.add(_)});const it=z+1.12,Mt=B-.34,It=3092276,Nt=Z(.05,.44,.3,It);Nt.position.set(it,2.36,B-.14),i.add(Nt);const oe=Z(.05,.05,.32,It);oe.position.set(it,2.6,B-.26),i.add(oe);const Yt=new v(new qn(.2,.14,4),ut(It,{metalness:.5,roughness:.6}));Yt.rotation.y=Math.PI/4,Yt.position.set(it,2.53,Mt),i.add(Yt);const fe=Z(.26,.04,.26,It);fe.position.set(it,2.17,Mt),i.add(fe),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([b,_])=>{const P=Z(.024,.34,.024,It);P.position.set(it+b*.1,2.35,Mt+_*.1),i.add(P)});const ge=new v(new Q(.16,.3,.16),new le({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));ge.position.set(it,2.35,Mt),i.add(ge);const ue=new v(new Vt(.028,8,6),ut(It));ue.position.set(it,2.62,Mt),i.add(ue);const R=new pn(16761478,2.6,6,2);R.position.set(it,2.3,Mt-.18),i.add(R);const gt=$p();gt.repeat.set(1.35,.62);const st=new le({map:gt,roughness:.95}),at={"-1":3.5,1:1.45};[-1,1].forEach(b=>{const _=at[String(b)],P=new v(new Q(.5,_,E),st);P.position.set(b*(a-.9),_/2,(o+r)/2),P.castShadow=!0,P.receiveShadow=!0,i.add(P);const H=Z(.6,.26,E,10125401);H.position.set(b*(a-.9),.13,(o+r)/2),i.add(H);const Y=Z(.66,.12,E,12757892);Y.position.set(b*(a-.9),_+.06,(o+r)/2),i.add(Y);const vt=e(b*(a-.9),(o+r)/2);t(vt.x,vt.z,.6,E)});const ht=new Zt;ht.position.set(0,0,14.4);const Tt=3.6,Rt=5,C=.45,S=new Sc(new Te(Tt,Rt),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});S.rotation.x=-Math.PI/2,S.position.y=.26,ht.add(S);const O=new v(new Te(Tt,Rt),new ke({map:jy(),transparent:!0,opacity:.34,depthWrite:!1}));O.rotation.x=-Math.PI/2,O.position.y=.272,ht.add(O);const ct=O.material.map,xt=()=>{const b=performance.now();ct.offset.x=b*45e-6%1,ct.offset.y=b*28e-6%1,O.material.opacity=.3+Math.sin(b*7e-4)*.08,requestAnimationFrame(xt)};requestAnimationFrame(xt);const dt=new le({map:Zy(),roughness:.85}),Bt=.34;[[C,Bt,Rt+C*2,-2.025,0],[C,Bt,Rt+C*2,Tt/2+C/2,0],[Tt,Bt,C,0,Rt/2+C/2],[Tt,Bt,C,0,-2.725]].forEach(([b,_,P,H,Y])=>{const vt=new v(new Q(b,_,P),dt);vt.position.set(H,_/2,Y),vt.castShadow=!0,vt.receiveShadow=!0,ht.add(vt)});const lt=new ke({color:3099216});[[Tt+.1,.06,0,-2.53],[Tt+.1,.06,0,Rt/2+.03],[.06,Rt,-1.83,0],[.06,Rt,Tt/2+.03,0]].forEach(([b,_,P,H])=>{const Y=new v(new Q(b,.04,_),lt);Y.position.set(P,Bt-.01,H),ht.add(Y)}),i.add(ht);const he=e(0,14.4);t(he.x,he.z,Tt+C*2,Rt+C*2),[-1,1].forEach(b=>{const _=Z(1.9,.06,E-.6,13218959);_.position.set(b*3.35,.19,(o+r)/2),i.add(_)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([b,_])=>{const P=Kp(b,_,6.5);i.add(P);const H=e(b,_);t(H.x,H.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([b,_])=>{const P=new v(new ot(.5,.36,.8,10),ut(11036490));P.position.set(b,.4,_),P.castShadow=!0,i.add(P);const H=[4156216,4880962,3498031,5340485];for(let Y=0;Y<9;Y++){const vt=Y/9*Math.PI*2+Y%3*.3,$t=.28+Y*5%4*.045,qt=new v(new Vt($t,8,6),ut(H[Y%4]));qt.position.set(b+Math.cos(vt)*.22,1.05+Y*3%5*.055,_+Math.sin(vt)*.22),qt.scale.set(1,.72,1),qt.rotation.set(.4*Math.sin(vt),vt,.3*Math.cos(vt)),qt.castShadow=!0,i.add(qt)}});const bt=ut(11036490),ft=ut(5208644);ut(11023710);const rt=(b,_,P=1)=>{const H=new Zt;H.position.set(b,0,_);const Y=new v(new ot(.42*P,.3*P,.72*P,12),bt);Y.position.y=.36*P,Y.castShadow=!0,H.add(Y);const vt=[4156216,4880962,3498031];for(let qt=0;qt<11;qt++){const Lt=new v(new Vt(.22*P,8,6),ut(vt[qt%3])),se=qt/11*Math.PI*2+qt%4*.2,Je=(.78+qt*7%6/10*.5)*P;Lt.position.set(Math.cos(se)*(.16+qt*3%5/40)*P,Je,Math.sin(se)*(.16+qt*5%5/40)*P),Lt.scale.set(1,.55,.8),Lt.rotation.set(.5*Math.sin(se),-se,.4*Math.cos(se)),Lt.castShadow=!0,H.add(Lt)}for(let qt=0;qt<3;qt++){const Lt=new v(new Vt(.2*P,8,6),ft),se=qt/3*Math.PI*2+.6;Lt.position.set(Math.cos(se)*.13*P,(1.05+qt%2*.14)*P,Math.sin(se)*.13*P),Lt.scale.set(1,.75,1),H.add(Lt)}i.add(H);const $t=e(b,_);t($t.x,$t.z,.9*P,.9*P)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([b,_,P])=>rt(b,_,P));const St=13877408,wt=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([b,_])=>{const P=new Zt;P.position.set(b,0,_),P.rotation.y=-.06;const H=Z(.76,.09,2,wt);H.position.y=.34,P.add(H);const Y=Z(.66,.1,1.3,St,{roughness:.95});Y.position.set(0,.44,.32),P.add(Y);const vt=Z(.66,.1,.82,St,{roughness:.95});vt.position.set(0,.66,-.66),vt.rotation.x=.62,P.add(vt),[-1,1].forEach($t=>{const qt=Z(.06,.06,2,wt);qt.position.set($t*.36,.44,0),P.add(qt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([$t,qt])=>{const Lt=Z(.07,.34,.07,wt);Lt.position.set($t,.17,qt),P.add(Lt)}),i.add(P)});const Gt=8,ce=r-15,W={uA:.4362,uB:1,vA:.5166,vB:1},nt=Gt*2*(W.vB-W.vA)*1024/((W.uB-W.uA)*1536),_t={x0:-5.23,x1:-3.47,top:2.9},J=new no().load("/emy-world-3d/art/villa_courtyard.webp");J.colorSpace=Me,J.wrapS=J.wrapT=En,((b,_,P,H,Y,vt,$t,qt,Lt,se,Je,Ye,hn)=>{const li=In=>$t+(In-_)/(P-_)*(qt-$t),fl=In=>Lt+In/H*(se-Lt),Mr=(In,di,zs,da,ha,Sr,B0,Ug,Ng,Fg)=>{const z0=new Te(di-In,da-zs);let br;if(Fg)br=new v(z0,T),br.rotation.y=Math.PI;else{const go=b.clone();go.needsUpdate=!0,go.wrapS=go.wrapT=En,go.repeat.set(Sr-ha,Ug-B0),go.offset.set(ha,B0),br=new v(z0,new ke({map:go,toneMapped:!1}))}br.position.set((In+di)/2,(zs+da)/2,Ng),i.add(br)};[!1,!0].forEach(In=>{const di=In?Y-vt:Y;Mr(_,Je,0,H,$t,li(Je),Lt,se,di,In),Mr(Ye,P,0,H,li(Ye),qt,Lt,se,di,In),Mr(Je,Ye,hn,H,li(Je),li(Ye),fl(hn),se,di,In)});const O0=(In,di,zs,da,ha)=>{const Sr=new v(new Te(In,di),T);Sr.rotation.y=ha,Sr.position.set(zs,da,Y-vt/2),i.add(Sr)};O0(vt,hn,Je,hn/2,Math.PI/2),O0(vt,hn,Ye,hn/2,-Math.PI/2);const pl=new v(new Te(Ye-Je,vt),T);pl.rotation.x=Math.PI/2,pl.position.set((Je+Ye)/2,hn,Y-vt/2),i.add(pl),[[_,Je],[Ye,P]].forEach(([In,di])=>{const zs=e((In+di)/2,Y-vt/2);t(zs.x,zs.z,di-In,vt+.2)})})(J,-Gt,Gt,nt,r,.4,W.uA,W.uB,W.vA,W.vB,_t.x0,_t.x1,_t.top);const kt=-Gt,ne=.6,Xt=-14,ie=-7,tn=(b,_,P,H)=>{const Y=Z(Gt*2+P,_,r+.35-ie+P/2,H);Y.position.set(0,b,(r+.35+ie)/2+P/4),i.add(Y);const vt=Z(Gt-ne+P/2,_,ie-Xt+.35+P/2,H);vt.position.set((ne+Gt)/2+P/4,b,(ie+Xt-.35)/2),i.add(vt)};tn(nt+.15,.35,0,10125148),tn(nt-.25,.4,.1,15259828);const qe=Z(Gt*2-.4,.2,1.8,14205856);qe.position.set(0,.1,r+.9),qe.receiveShadow=!0,i.add(qe),[-1,1].forEach(b=>{const _=Z(.14,_t.top,.56,12559484);_.position.set(b<0?_t.x0+.07:_t.x1-.07,_t.top/2,r-.2),i.add(_)});const Tn=Z(_t.x1-_t.x0,.16,.56,12559484);Tn.position.set((_t.x0+_t.x1)/2,_t.top-.08,r-.2),i.add(Tn);const Be=_t.x1-_t.x0-.14,en=_t.top-.26,wn=.07,ei=6965803,Ne=9069112,gn={roughness:.32,metalness:.72},Ie=new Zt;Ie.position.set(_t.x0+.07,.02,r-.12),Ie.rotation.y=-1.02;const Pn=Z(Be,en,wn,ei,{roughness:.74});Pn.position.set(-Be/2,en/2,0),Ie.add(Pn),[[Be*.6,en*.3,-Be/2,en*.3],[Be*.6,en*.4,-Be/2,en*.72]].forEach(([b,_,P,H])=>{[-1,1].forEach(Y=>{const vt=Z(b,_,.022,Ne,{roughness:.8});vt.position.set(P,H,Y*(wn/2+.004)),Ie.add(vt)})}),[-1,1].forEach(b=>{const _=b*(wn/2+.008),P=10516549;[-1,1].forEach(H=>{const Y=Z(.075,en,.016,P);Y.position.set(H<0?-.037:-1.5830000000000002,en/2,_),Ie.add(Y)}),[.06,en*.52,en-.05].forEach(H=>{const Y=Z(Be,.07,.016,P);Y.position.set(-Be/2,H,_),Ie.add(Y)})});const be=Z(.014,en-.06,wn+.02,11569746);be.position.set(-Be,en/2,0),Ie.add(be),[-1,1].forEach(b=>{const _=Z(.1,.24,.014,11569982,gn);_.position.set(-1.4700000000000002,1.04,b*(wn/2+.018)),Ie.add(_);const P=Z(.13,.032,.032,11569982,gn);P.position.set(-1.4100000000000001,1.04,b*(wn/2+.048)),Ie.add(P)}),i.add(Ie);const Ee=(_t.x0+_t.x1)/2,Le=new pn(16770236,42,24,2);Le.position.set(Ee,4.2,r+6),i.add(Le);const Ae=new pn(16767398,12,18,2);Ae.position.set(Ee,1.9,r+3.2),i.add(Ae);const A=new pn(16765602,3,9,2);A.position.set(Ee,2.6,r-2.2),i.add(A);const L=Gt,X=ce,K=r,V=3.9,mt=.35;if(n){const b=e(-L,X),_=e(L,K);n(Math.min(b.x,_.x),Math.max(b.x,_.x),Math.min(b.z,_.z),Math.max(b.z,_.z),3.9)}const Dt=(()=>{const b=document.createElement("canvas");b.width=b.height=512;const _=b.getContext("2d"),P=7,H=512/P;for(let vt=0;vt<P;vt++){const $t=.88+Math.random()*.24;_.fillStyle=`rgb(${Math.round(150*$t)},${Math.round(104*$t)},${Math.round(66*$t)})`,_.fillRect(0,vt*H,512,H);for(let qt=0;qt<26;qt++){_.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,_.lineWidth=1;const Lt=vt*H+Math.random()*H;_.beginPath(),_.moveTo(0,Lt);for(let se=0;se<=512;se+=32)_.lineTo(se,Lt+Math.sin(se*.014+vt*2)*1.6);_.stroke()}_.fillStyle="rgba(58,36,20,0.5)",_.fillRect(vt*.29%1*512,vt*H,2,H),_.fillStyle="rgba(52,32,18,0.45)",_.fillRect(0,vt*H,512,2)}const Y=new an(b);return Y.colorSpace=Me,Y.wrapS=Y.wrapT=Ke,Y.repeat.set(L*2/1.4,(K-X)/3),Y})(),Ht=new v(new Q(L*2,.2,K-X),new le({map:Dt,roughness:.72}));Ht.position.set(0,.1,(K+X)/2-.3),Ht.receiveShadow=!0,i.add(Ht);const Wt=(()=>{const b=document.createElement("canvas");b.width=b.height=256;const _=b.getContext("2d"),P=_.createRadialGradient(128,128,10,128,128,176);P.addColorStop(0,"#efe0c2"),P.addColorStop(.55,"#d9c6a4"),P.addColorStop(1,"#b39a78"),_.fillStyle=P,_.fillRect(0,0,256,256);const H=new an(b);return H.colorSpace=Me,H})(),te=new le({map:Wt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),re=(K+X)/2-.45+(K-X-.9)/2,jt=(K+X)/2-.45-(K-X-.9)/2,we=6.5,Se=-1.9,Fe=-6.6,An=(b,_,P,H)=>{const Y=new v(new Q(_-b,.24,P-H),te);Y.position.set((b+_)/2,V,(P+H)/2),i.add(Y)};An(-L-.2,we,re,jt),An(we,L+.2,re,Se),An(we,L+.2,Fe,jt);const Re=K-X,Jt=(K+X)/2,sn=$p().clone();sn.needsUpdate=!0,sn.wrapS=sn.wrapT=Ke,sn.repeat.set(1.1,.9);const _e=new le({map:sn,bumpMap:sn,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(b=>{const _=new v(new Q(mt,nt,Re),_e);_.position.set(b*L,nt/2,Jt),_.receiveShadow=!0,i.add(_);const P=e(b*L,Jt);t(P.x,P.z,mt+.1,Re)});const dn=5.7,On=1.4,cn=2.3,ir=dn-On/2,rn=dn+On/2;for(const[b,_]of[[-L,ir],[rn,L]]){const P=_-b,H=new v(new Q(P,nt,mt),_e);H.position.set((b+_)/2,nt/2,X),H.receiveShadow=!0,i.add(H);const Y=e((b+_)/2,X);t(Y.x,Y.z,P,mt+.1)}const ni=new v(new Q(On,nt-cn,mt),_e);ni.position.set(dn,(nt+cn)/2,X),ni.receiveShadow=!0,i.add(ni);const ro=ut(13349261,{roughness:.95});[-1,1].forEach(b=>{const _=new v(new Q(.05,cn,mt+.04),ro);_.position.set(dn+b*(On/2-.025),cn/2,X),i.add(_)});const Bn=new v(new Q(On,.05,mt+.04),ro);Bn.position.set(dn,cn-.025,X),i.add(Bn);const ao=ut(7031342,{roughness:.7});[-1,1].forEach(b=>{const _=new v(new Q(.09,cn+.09,.06),ao);_.position.set(dn+b*(On/2+.045),(cn+.09)/2,X+mt/2+.03),i.add(_)});const ea=new v(new Q(On+.18,.09,.06),ao);ea.position.set(dn,cn+.045,X+mt/2+.03),i.add(ea);const sr=new v(new Q(On+.1,.03,mt+.16),ut(9069112,{roughness:.6}));sr.position.set(dn,.215,X),i.add(sr);const wi=2.6,ns=1.7,is=1.9,or=new le({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Th=new v(new Q(.06,ns,wi),or);Th.position.set(-L+.235,is,1.2),i.add(Th),[-1,1].forEach(b=>{const _=Z(.1,ns,.1,12559484);_.position.set(-L+.26,is,1.2+b*wi/2),i.add(_)});const Ah=Z(.28,.09,wi+.3,15919314);Ah.position.set(-L+.16,is-ns/2-.05,1.2),i.add(Ah);const Tc=(()=>{const b=document.createElement("canvas");b.width=512,b.height=336;const _=b.getContext("2d"),P=_.createLinearGradient(0,0,0,150);P.addColorStop(0,"#efb768"),P.addColorStop(.55,"#f6cf95"),P.addColorStop(1,"#f3d6a6"),_.fillStyle=P,_.fillRect(0,0,512,150),_.fillStyle="#c8a678",_.fillRect(0,132,512,34),_.fillStyle="#a98a60",_.fillRect(0,162,512,6);for(let Lt=0;Lt<30;Lt++){const se=Lt*43%540-14,Je=120+Lt*31%18;_.fillStyle="rgba(112,142,92,0.75)",_.beginPath(),_.ellipse(se,Je,30+Lt%3*10,14+Lt%4*4,0,0,Math.PI*2),_.fill()}for(let Lt=0;Lt<22;Lt++){const se=Lt*61%560-24,Je=150+Lt*47%22;_.fillStyle=Lt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",_.beginPath(),_.ellipse(se,Je,34+Lt%4*9,17+Lt%3*5,0,0,Math.PI*2),_.fill()}_.strokeStyle="rgba(226,214,150,0.45)",_.lineWidth=3,_.beginPath(),_.moveTo(0,152);for(let Lt=0;Lt<=512;Lt+=32)_.lineTo(Lt,150+Math.sin(Lt*.05)*5);_.stroke(),_.fillStyle="#d9c9a6",_.fillRect(0,176,512,10);const H=_.createLinearGradient(0,186,0,336);H.addColorStop(0,"#7fb0a8"),H.addColorStop(.5,"#5e9490"),H.addColorStop(1,"#3d6f74"),_.fillStyle=H,_.fillRect(0,186,512,150);const Y=_.createLinearGradient(0,186,0,280);Y.addColorStop(0,"rgba(247,214,164,0.45)"),Y.addColorStop(1,"rgba(247,214,164,0)"),_.fillStyle=Y,_.fillRect(0,186,512,94);for(let Lt=0;Lt<9;Lt++){const se=196+Lt*15,Je=.3-Lt*.022;for(let Ye=0;Ye<7;Ye++){const hn=26+Lt*6,li=(Ye*79+Lt*37)%512-20;_.fillStyle=`rgba(250,240,220,${Je})`,_.fillRect(li,se+Ye*13%7,hn,2+Lt*.4)}}const vt=_.createLinearGradient(0,0,512,0);vt.addColorStop(0,"rgba(40,26,14,0.34)"),vt.addColorStop(.14,"rgba(40,26,14,0)"),vt.addColorStop(.86,"rgba(40,26,14,0)"),vt.addColorStop(1,"rgba(40,26,14,0.34)"),_.fillStyle=vt,_.fillRect(0,0,512,336);const $t=_.createLinearGradient(0,0,0,336);$t.addColorStop(0,"rgba(40,26,14,0.30)"),$t.addColorStop(.18,"rgba(40,26,14,0)"),$t.addColorStop(.84,"rgba(40,26,14,0)"),$t.addColorStop(1,"rgba(40,26,14,0.28)"),_.fillStyle=$t,_.fillRect(0,0,512,336);const qt=new an(b);return qt.colorSpace=Me,qt})(),Ac=new v(new Te(wi,ns),new ke({map:Tc}));Ac.rotation.y=Math.PI/2,Ac.position.set(-L+.215,is,1.2),i.add(Ac),[[0,ns/2+.05,wi+.3,.1],[0,-ns/2-.05,wi+.3,.1]].forEach(([b,_,P,H])=>{const Y=Z(.12,H,P,12559484);Y.position.set(-L+.25,is+b,1.2+_),i.add(Y)}),[-1,1].forEach(b=>{const _=Z(.12,ns+.2,.1,12559484);_.position.set(-L+.25,is,1.2+b*(wi/2+.05)),i.add(_)});const Rh=Z(.08,.07,wi,12559484);Rh.position.set(-L+.265,is+ns/2-.22,1.2),i.add(Rh);const Ch=new v(new Q(.05,.04,.12),ut(12163672,{metalness:.25,roughness:.55}));Ch.position.set(-L+.25,is-.1,1.2),i.add(Ch);const Ph=(b,_,P,H,Y)=>{const vt=new v(new Te(P,H),new ke({map:Tc}));vt.rotation.y=b>0?Math.PI/2:-Math.PI/2,vt.position.set(b*(-L+.215),Y,_),i.add(vt);const $t=new v(new Q(.05,H,P),or);$t.position.set(b*(-L+.235),Y,_),i.add($t),[-1,1].forEach(Lt=>{const se=Z(.12,H+.2,.1,12559484);se.position.set(b*(-L+.25),Y,_+Lt*(P/2+.05)),i.add(se)}),[-1,1].forEach(Lt=>{const se=Z(.12,.1,P+.3,12559484);se.position.set(b*(-L+.25),Y+Lt*(H/2+.05),_),i.add(se)});const qt=Z(.3,.09,P+.3,15919314);qt.position.set(b*(-L+.16),Y-H/2-.05,_),i.add(qt)},xg=(()=>{const P=document.createElement("canvas");P.width=768,P.height=512;const H=P.getContext("2d"),Y=H.createLinearGradient(0,0,0,512*.72);Y.addColorStop(0,"#8c5f74"),Y.addColorStop(.42,"#e08a4e"),Y.addColorStop(.72,"#f6c884"),Y.addColorStop(1,"#f3d9a8"),H.fillStyle=Y,H.fillRect(0,0,768,512*.72);const vt=H.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);vt.addColorStop(0,"rgba(255,244,208,0.95)"),vt.addColorStop(.25,"rgba(255,206,130,0.55)"),vt.addColorStop(1,"rgba(255,190,120,0)"),H.fillStyle=vt,H.fillRect(0,0,768,512),H.fillStyle="rgba(126,86,84,0.55)",H.beginPath(),H.moveTo(0,512*.7);for(let Lt=0;Lt<=768;Lt+=24)H.lineTo(Lt,512*.7-Math.sin(Lt*.006)*26-Math.sin(Lt*.017)*12);H.lineTo(768,512),H.lineTo(0,512),H.closePath(),H.fill(),H.fillStyle="#6f5a44",H.fillRect(0,512*.78,768,512*.22);const $t=H.createLinearGradient(0,512*.78,0,512);$t.addColorStop(0,"rgba(240,196,132,0.85)"),$t.addColorStop(1,"rgba(150,120,96,0.6)"),H.fillStyle=$t,H.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Lt,se])=>{const Je=768*Lt,Ye=512*.79;H.strokeStyle="#4a3524",H.lineWidth=5*se,H.beginPath(),H.moveTo(Je,Ye),H.quadraticCurveTo(Je+8*se,Ye-90*se,Je+2*se,Ye-170*se),H.stroke();for(let hn=0;hn<7;hn++){const li=-Math.PI*.9+hn/6*Math.PI*1.8,fl=Je+2*se+Math.cos(li)*70*se,Mr=Ye-170*se+Math.sin(li)*46*se+26*se;H.strokeStyle="#3f5b3a",H.lineWidth=3*se,H.beginPath(),H.moveTo(Je+2*se,Ye-170*se),H.quadraticCurveTo(Je+Math.cos(li)*40*se,Ye-180*se+Math.sin(li)*24*se,fl,Mr),H.stroke()}});const qt=new an(P);return qt.colorSpace=Me,qt})(),co=2.9,rr=co*512/768,Ih=new v(new Te(co,rr),new le({map:xg,roughness:.9,metalness:0}));Ih.position.set(0,2.15,X+.2),i.add(Ih);const wg=ut(7031342);[[0,rr/2+.07,co+.3,.14],[0,-rr/2-.07,co+.3,.14],[co/2+.07,0,.14,rr+.28],[-co/2-.07,0,.14,rr+.28]].forEach(([b,_,P,H])=>{const Y=new v(new Q(P,H,.1),wg);Y.position.set(b,2.15+_,X+.22),i.add(Y)});const Ds=new Zt;Ds.position.set(0,0,X+.55);const Lh=Z(2.6,.82,.62,7031342);Lh.position.y=.55,Ds.add(Lh);const Dh=Z(2.72,.07,.68,8215096);Dh.position.y=.99,Ds.add(Dh),[-1,1].forEach(b=>{const _=new v(new Vt(.045,8,6),ut(12163672,{metalness:.25,roughness:.55}));_.position.set(b*.32,.6,.33),Ds.add(_)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([b,_,P])=>{const H=Z(.1,P,.22,_);H.position.set(b,1.06+P/2,0),Ds.add(H)});const Uh=new v(new ot(.13,.09,.34,10),ut(10465448,{roughness:.5}));Uh.position.set(.25,1.2,0),Ds.add(Uh),i.add(Ds);const Nh=e(0,X+.55);t(Nh.x,Nh.z,2.7,.7);const Kn=new Zt;Kn.position.set(.4,0,-4.6);const Rc=13208212,Fh=Z(3.4,.5,1.1,Rc);Fh.position.y=.45,Kn.add(Fh);const Oh=Z(3.4,1.05,.3,Rc);Oh.position.set(0,1.02,-.4),Kn.add(Oh),[-.82,.82].forEach(b=>{const _=Z(1.5,.72,.2,14262438);_.position.set(b,1.02,-.24),_.rotation.x=-.06,Kn.add(_)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([b,_])=>{const P=Z(.44,.44,.16,_);P.position.set(b,.86,-.1),P.rotation.z=.12*Math.sign(b),Kn.add(P)}),ut(12090243),[-.82,.82].forEach(b=>{const _=Z(1.52,.16,1,14262438);_.position.set(b,.76,.02),Kn.add(_),[[0,.505],[0,-.505]].forEach(([,P])=>{const H=Z(1.52,.018,.018,12090243);H.position.set(b,.845,.02+P),Kn.add(H)}),[-.76,.76].forEach(P=>{const H=Z(.018,.018,1,12090243);H.position.set(b+P,.845,.02),Kn.add(H)})}),[-1,1].forEach(b=>{const _=Z(.32,.74,1.1,Rc);_.position.set(b*1.65,.7,0);const P=Z(.38,.1,1.16,14262438);P.position.set(b*1.65,1.06,0),Kn.add(P),Kn.add(_);const H=Z(.7,.18,.8,15255236);H.position.set(b*.75,.78,.05),Kn.add(H)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([b,_])=>{const P=Z(.12,.2,.12,5914406);P.position.set(b,.1,_),Kn.add(P)}),i.add(Kn);const yg=(()=>{const b=document.createElement("canvas");b.width=384,b.height=256;const _=b.getContext("2d");_.fillStyle="#8a3a3a",_.fillRect(0,0,384,256),_.fillStyle="#2f5a6a",_.fillRect(0,0,384,26),_.fillRect(0,230,384,26),_.fillStyle="#d8b878",_.fillRect(0,26,384,5),_.fillRect(0,225,384,5);for(let H=0;H<5;H++){const Y=44+H*74;_.beginPath(),_.moveTo(Y,128),_.lineTo(Y+26,92),_.lineTo(Y+52,128),_.lineTo(Y+26,164),_.closePath(),_.fill(),_.fillStyle="#8a3a3a",_.beginPath(),_.moveTo(Y+13,128),_.lineTo(Y+26,110),_.lineTo(Y+39,128),_.lineTo(Y+26,146),_.closePath(),_.fill(),_.fillStyle="#d8b878"}for(let H=0;H<2600;H++)_.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,_.fillRect(Math.random()*384,Math.random()*256,2,1);const P=new an(b);return P.colorSpace=Me,P})(),Bh=new v(new Q(5.4,.05,3.6),new le({map:yg,roughness:.95}));Bh.position.set(0,.245,-2.4),i.add(Bh);const zh=new v(new Q(5.52,.03,3.72),ut(7286575));zh.position.set(0,.225,-2.4),i.add(zh);const na=ut(15524038);[[0,L-.19,L*2,.06],[0,-L+.19,L*2,.06]].forEach(([b,_,P,H])=>{const Y=new v(new Q(P,.14,H),na);Y.position.set(b,.24,_),i.add(Y)}),[-1,1].forEach(b=>{const _=new v(new Q(.06,.14,K-X-.4),na);_.position.set(b*(L-.19),.24,Jt),i.add(_)});const Mg=ut(14272932);[-1,1].forEach(b=>{const _=new v(new Q(.14,2.5,.6),Mg);_.position.set(-L+.32,1.55,1.2+b*(wi/2+.28)),i.add(_)});const Cc=new v(new ot(.035,.035,wi+1.5,8),ut(7031342));Cc.rotation.x=Math.PI/2,Cc.position.set(-L+.32,2.88,1.2),i.add(Cc);const lo=new Zt;lo.position.set(0,0,-2.2);const kh=Z(1.8,.08,.95,8017462);kh.position.y=.44,lo.add(kh),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([b,_])=>{const P=Z(.08,.42,.08,5914406);P.position.set(b,.21,_),lo.add(P)});const Pc=Z(.42,.05,.3,3829642);Pc.position.set(-.35,.5,.05),Pc.rotation.y=.2,lo.add(Pc);const Hh=new v(new ot(.17,.1,.09,12),ut(13214812,{metalness:.6,roughness:.4}));Hh.position.set(.4,.51,-.05),lo.add(Hh),i.add(lo);const Vh=Kp(-L+.9,-X-.9+0,2.1);Vh.position.set(-L+.95,.2,-X-.9),i.add(Vh);const Gh=new v(new ot(.42,.32,.62,12),ut(11036490));Gh.position.set(-L+.95,.51,-X-.9),i.add(Gh);const ar=new Zt;ar.position.set(L-.55,0,-3.2),[-1.4,0,1.4].forEach(b=>{const _=Z(.35,2,.08,7031342);_.position.set(0,1,b),ar.add(_)}),[.6,1.2,1.8].forEach(b=>{const _=Z(.42,.07,3,8018488);_.position.set(0,b,0),ar.add(_)}),[3829642,9058890,14203e3,4880962].forEach((b,_)=>{const P=Z(.26,.3,.2,b);P.position.set(0,.78+_%2*.6,-1.2+_*.6),ar.add(P)}),i.add(ar);const Wh=e(L-.55,-3.2);t(Wh.x,Wh.z,.5,3);const Sg=8017203,cr=6045478,bg=(()=>{const b=document.createElement("canvas");b.width=256,b.height=256;const _=b.getContext("2d");_.fillStyle="#8a6238",_.fillRect(0,0,256,256);for(let H=0;H<90;H++){const Y=Math.random()*256;_.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,_.lineWidth=.6+Math.random()*1.6,_.beginPath(),_.moveTo(0,Y);for(let vt=0;vt<=256;vt+=24)_.lineTo(vt,Y+Math.sin(vt*.03+H)*2.4);_.stroke()}for(let H=0;H<5;H++){const Y=Math.random()*256;_.strokeStyle="rgba(60,36,18,0.18)",_.lineWidth=2,_.beginPath(),_.moveTo(Y,0);for(let vt=0;vt<=256;vt+=24)_.lineTo(Y+Math.sin(vt*.04+H)*3,vt);_.stroke()}const P=new an(b);return P.colorSpace=Me,P.wrapS=P.wrapT=Ke,P})(),Eg=new le({color:16777215,map:bg,roughness:.62}),zn=new Zt;zn.position.set(-L+1.1,0,1.2);const ia=new v(new Q(1.18,.055,1.9),Eg);ia.position.y=.76,ia.castShadow=!0,ia.receiveShadow=!0,zn.add(ia);const Xh=new v(new Q(1.24,.03,1.96),ut(cr,{roughness:.7}));Xh.position.y=.727,zn.add(Xh);const qh=Z(.05,.11,1.86,cr);qh.position.set(.575,.665,0),zn.add(qh),[-1,1].forEach(b=>{const _=Z(1.14,.11,.05,cr);_.position.set(0,.665,b*.905),zn.add(_)});const Yh=Z(.04,.15,.62,Sg);Yh.position.set(.6,.66,.34),zn.add(Yh);const $h=new v(new Vt(.016,12,10),ut(11569982,{metalness:.72,roughness:.3}));$h.position.set(.635,.66,.34),zn.add($h),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([b,_])=>{const P=Z(.065,.7,.065,cr);P.position.set(b,.35,_),zn.add(P);const H=Z(.085,.05,.085,cr);H.position.set(b,.025,_),zn.add(H)});const Ic=Z(.24,.035,.32,9383724);Ic.position.set(-.05,.805,-.52),Ic.rotation.y=.18,zn.add(Ic);const Lc=Z(.22,.03,.3,3099243);Lc.position.set(-.03,.838,-.5),Lc.rotation.y=-.12,zn.add(Lc);const Kh=new v(new ot(.075,.09,.03,16),ut(11569982,{metalness:.7,roughness:.35}));Kh.position.set(-.28,.8,.55),zn.add(Kh);const Zh=new v(new ot(.012,.014,.34,10),ut(11569982,{metalness:.7,roughness:.35}));Zh.position.set(-.28,.98,.55),zn.add(Zh);const Dc=new v(new qn(.15,.16,18,1,!0),ut(3104082,{roughness:.8,side:$e}));Dc.position.set(-.28,1.2,.55),Dc.rotation.x=Math.PI,zn.add(Dc),i.add(zn);const Jh=e(-L+1.1,1.2);t(Jh.x,Jh.z,1.3,2.1);const Us=new Zt;Us.position.set(-L+2.15,0,1.2),Us.rotation.y=-Math.PI/2;const jh=Z(.44,.05,.42,7031342);jh.position.y=.45,Us.add(jh),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([b,_])=>{const P=Z(.045,.45,.045,6045478);P.position.set(b,.225,_),Us.add(P)}),[-1,1].forEach(b=>{const _=Z(.045,.55,.045,6045478);_.position.set(b*.19,.72,-.185),Us.add(_)}),[.86,1.02].forEach((b,_)=>{const P=Z(.34,_===0?.09:.07,.03,7031342);P.position.set(0,b,-.185),Us.add(P)}),i.add(Us);const Qh=e(-L+2.15,1.2);t(Qh.x,Qh.z,.6,.6);const Ns=new Zt;Ns.position.set(L-.66,0,1.9);const tu=11043663,eu=Z(.08,2.2,1.7,7032624);eu.position.set(.21,1.1,0),Ns.add(eu),[-1,1].forEach(b=>{const _=Z(.5,2.2,.06,tu);_.position.set(0,1.1,b*.82),Ns.add(_)}),[.04,2.16].forEach(b=>{const _=Z(.5,.08,1.7,tu);_.position.set(0,b,0),Ns.add(_)});const nu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let b=0;b<4;b++){const _=.42+b*.52,P=Z(.46,.05,1.6,9399362);P.position.set(0,_,0),Ns.add(P);let H=-.66,Y=0;for(;H<.6;){const vt=.26+(b*7+Y*3)%5*.03,$t=.06+(b+Y)%3*.02,qt=Z(.26,vt,$t,nu[(b*3+Y)%nu.length]);qt.position.set(-.07,_+.03+vt/2,H+$t/2),Ns.add(qt),H+=$t+.02,Y+=1}}i.add(Ns);const iu=e(L-.66,1.9);t(iu.x,iu.z,.6,1.8);const Fs=new Zt;Fs.position.set(L-.95,.2,3.6);const su=new v(new ot(.26,.19,.42,14),ut(11565650));su.position.y=.21,Fs.add(su);const ou=new v(new ot(.28,.27,.06,14),ut(10250821));ou.position.y=.42,Fs.add(ou);const ru=new v(new ot(.24,.24,.04,12),ut(4863526));ru.position.y=.43,Fs.add(ru);const Tg=[4156218,4880962,3498031],Ag=new Vt(1,8,6);for(let b=0;b<16;b++){const _=b/16*Math.PI*2+b%3*.2,P=.55+b*7%10/10*.75,H=new v(Ag,ut(Tg[b%3]));H.scale.set(.1,.03,.19),H.position.set(Math.cos(_)*(.1+b*3%7/20),P,Math.sin(_)*(.1+b*5%7/20)),H.rotation.set(.5*Math.sin(_),-_,.35),H.castShadow=!0,Fs.add(H)}const au=new v(new ot(.035,.05,.9,6),ut(5925690));au.position.y=.85,Fs.add(au),i.add(Fs);const ss=new Zt;ss.position.set(3.5,0,-1.4),ss.rotation.y=-1.9;const cu=Z(.95,.42,.9,3103338);cu.position.y=.46,ss.add(cu);const Uc=Z(.95,.85,.22,3103338);Uc.position.set(0,.92,-.36),Uc.rotation.x=-.1,ss.add(Uc),[-1,1].forEach(b=>{const _=Z(.18,.3,.9,3103338);_.position.set(b*.47,.66,0),ss.add(_)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([b,_])=>{const P=Z(.09,.26,.09,5914406);P.position.set(b,.13,_),ss.add(P)});const Nc=Z(.4,.4,.14,14203e3);Nc.position.set(.1,.78,-.18),Nc.rotation.z=.16,ss.add(Nc),i.add(ss);const lu=e(3.5,-1.4);t(lu.x,lu.z,1,1);const ho=new Zt;ho.position.set(3.6,0,-2.6);const du=new v(new ot(.38,.38,.06,16),ut(8215096));du.position.y=.56,ho.add(du);const hu=new v(new ot(.06,.08,.56,10),ut(5914406));hu.position.y=.28,ho.add(hu);const uu=new v(new ot(.26,.3,.05,12),ut(5914406));uu.position.y=.03,ho.add(uu);const fu=new v(new ot(.07,.06,.11,10),ut(15261128));fu.position.set(.12,.65,.05),ho.add(fu),i.add(ho);const pu=new v(new ot(.22,.28,.06,12),ut(12163672,{metalness:.25,roughness:.55}));pu.position.set(2.9,.24,-4.9),i.add(pu);const mu=new v(new ot(.04,.04,1.5,8),ut(12163672,{metalness:.25,roughness:.55}));mu.position.set(2.9,1,-4.9),i.add(mu);const Rg=ut(16179900,{side:$e,emissive:16757575,emissiveIntensity:.28,roughness:.95}),gu=new v(new ot(.27,.42,.36,24,1,!0),Rg);gu.position.set(2.9,1.85,-4.9),i.add(gu);const Fc=new v(new Un(.27,.012,6,24),ut(12163672,{metalness:.25,roughness:.55}));Fc.rotation.x=Math.PI/2,Fc.position.set(2.9,2.03,-4.9),i.add(Fc);const Oc=new v(new Un(.42,.012,6,28),ut(12163672,{metalness:.25,roughness:.55}));Oc.rotation.x=Math.PI/2,Oc.position.set(2.9,1.67,-4.9),i.add(Oc);const _u=new v(new Vt(.07,10,8),new le({color:16774096,emissive:16764810,emissiveIntensity:.85}));_u.position.set(2.9,1.78,-4.9),i.add(_u);const vu=new pn(16763274,9,9,2);vu.position.set(2.9,1.8,-4.9),i.add(vu);const yi=new Zt,Bc=V-.62;yi.position.set(0,Bc,-1.6);const sa=3813416,xu=new v(new ot(.11,.14,.07,12),ut(sa));xu.position.y=V-.16-Bc,yi.add(xu);const wu=new v(new ot(.028,.028,.42,8),ut(sa));wu.position.y=V-.36-Bc,yi.add(wu);const yu=new v(new ot(.135,.115,.2,16),ut(sa));yu.position.y=0,yi.add(yu);const Mu=new v(new ot(.06,.1,.06,14),ut(sa));Mu.position.y=-.13,yi.add(Mu);for(let b=0;b<4;b++){const _=b/4*Math.PI*2,P=Z(.24,.022,.05,4864556);P.position.set(Math.cos(_)*.2,-.04,Math.sin(_)*.2),P.rotation.y=-_,yi.add(P);const H=Z(.86,.024,.2,8017462);H.position.set(Math.cos(_)*.66,-.04,Math.sin(_)*.66),H.rotation.y=-_,H.rotation.z=.08,yi.add(H)}const zc=new v(new Vt(.11,14,10),new le({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));zc.position.y=-.2,zc.scale.set(1,.8,1),yi.add(zc),i.add(yi);const kc=new pn(16768176,19,13,2);kc.position.set(0,V-.5,.5),i.add(kc);const Su=new v(new ot(.3,.22,.14,12),ut(3813416));Su.position.set(0,V-.55,.5),i.add(Su);const lr=ut(15260866,{roughness:.92});[-1,1].forEach(b=>{const _=new v(new Q(.14,.16,K-X-.1),lr);_.position.set(b*(L-.07),V-.22,Jt),i.add(_)}),[X+.07,K-.07].forEach(b=>{const _=new v(new Q(L*2-.1,.16,.14),lr);_.position.set(0,V-.22,b),i.add(_)});const bu=new v(new ot(.42,.46,.06,20),lr);bu.position.set(0,V-.145,.5),i.add(bu);const Eu=(b,_,P)=>{const H=document.createElement("canvas");H.width=160,H.height=210;const Y=H.getContext("2d"),vt=Y.createLinearGradient(0,0,0,150);vt.addColorStop(0,b),vt.addColorStop(1,_),Y.fillStyle=vt,Y.fillRect(0,0,160,150),Y.fillStyle="rgba(255,238,200,0.85)",Y.beginPath(),Y.arc(104,96,15,0,Math.PI*2),Y.fill(),Y.fillStyle=P,Y.beginPath(),Y.moveTo(0,150),Y.bezierCurveTo(40,132,92,156,160,138),Y.lineTo(160,210),Y.lineTo(0,210),Y.closePath(),Y.fill(),Y.fillStyle="rgba(60,40,24,0.55)",Y.beginPath(),Y.moveTo(0,168),Y.bezierCurveTo(50,158,100,178,160,164),Y.lineTo(160,210),Y.lineTo(0,210),Y.closePath(),Y.fill(),Y.strokeStyle="rgba(48,32,20,0.8)",Y.lineWidth=3,Y.beginPath(),Y.moveTo(44,168),Y.quadraticCurveTo(40,140,46,122),Y.stroke(),Y.lineWidth=2;for(let qt=0;qt<6;qt++){const Lt=-.35-qt*.42;Y.beginPath(),Y.moveTo(46,122),Y.quadraticCurveTo(46+Math.cos(Lt)*16,122+Math.sin(Lt)*16,46+Math.cos(Lt)*26,122+Math.sin(Lt)*26+7),Y.stroke()}const $t=new an(H);return $t.colorSpace=Me,$t};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([b,_,P,H,Y])=>{const vt=.9*_,$t=1.18*_,qt=new v(new Q(vt,$t,.06),ut(11569982,{metalness:.45,roughness:.45}));qt.position.set(b,2.12,X+.21),i.add(qt);const Lt=new v(new Te(vt-.14,$t-.14),new le({map:Eu(P,H,Y),roughness:.9}));Lt.position.set(b,2.12,X+.245),i.add(Lt)});const Fi=7,Mi=X-Fi,yn=(X+Mi)/2,Hc=new v(new Q(L*2,.2,Fi),new le({map:Dt,roughness:.72}));Hc.position.set(0,.1,yn),Hc.receiveShadow=!0,i.add(Hc);const Tu=new v(new Q(L*2+.4,.24,Fi),new le({map:Wt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Tu.position.set(0,V,yn),i.add(Tu);const dr=V+.15,os=1.05;[-1,1].forEach(b=>{if(b<0){const P=new v(new Q(mt,dr,Fi),_e);P.position.set(b*L,dr/2,yn),P.receiveShadow=!0,i.add(P);const H=new v(new Q(mt,os,Fi),_e);H.position.set(b*L,dr+os/2,yn),H.receiveShadow=!0,i.add(H)}else{const P=new v(new Q(mt,nt,Fi),_e);P.position.set(b*L,nt/2,yn),P.receiveShadow=!0,i.add(P)}const _=e(b*L,yn);t(_.x,_.z,mt+.1,Fi)});const Vc=new v(new Q(L-.6,nt,mt),_e);Vc.position.set((.6+L)/2,nt/2,Mi),Vc.receiveShadow=!0,i.add(Vc);const Gc=new v(new Q(L+.6,dr+os,mt),_e);Gc.position.set((-L+.6)/2,(dr+os)/2,Mi),Gc.receiveShadow=!0,i.add(Gc);const Au=e(0,Mi);if(t(Au.x,Au.z,L*2,mt+.1),[[0,X-.19,L*2,.06],[0,Mi+.19,L*2,.06]].forEach(([b,_,P,H])=>{const Y=new v(new Q(P,.14,H),na);Y.position.set(b,.07,_),i.add(Y)}),[-1,1].forEach(b=>{const _=new v(new Q(.06,.14,Fi),na);_.position.set(b*(L-.19),.07,yn),i.add(_)}),n){const b=e(-L,Mi),_=e(L,X);n(Math.min(b.x,_.x),Math.max(b.x,_.x),Math.min(b.z,_.z),Math.max(b.z,_.z),3.9)}const Ru=7031342,ii=new Zt;ii.position.set(-4.4,0,yn-.6);const Cu=Z(2,.34,2.3,Ru);Cu.position.y=.2,ii.add(Cu);const Pu=Z(2.14,1.05,.12,Ru);Pu.position.set(0,.75,-1.16),ii.add(Pu);const Iu=Z(1.9,.24,2.16,15919832);Iu.position.y=.48,ii.add(Iu);const Lu=Z(2.02,.2,1.62,13208163);Lu.position.set(0,.62,.34),ii.add(Lu);const Du=Z(2.02,.3,.06,12089941);Du.position.set(0,.52,1.16),ii.add(Du);const Uu=Z(1.98,.1,.34,16249316);Uu.position.set(0,.73,-.5),ii.add(Uu);const Nu=Z(2.04,.08,.5,3104090);Nu.position.set(0,.73,.86),ii.add(Nu),[-.46,.46].forEach(b=>{const _=Z(.8,.22,.44,16249316);_.position.set(b,.74,-.92),_.rotation.x=-.3,ii.add(_)});const Wc=Z(.52,.3,.14,11891279);Wc.position.set(.02,.79,-.62),Wc.rotation.x=-.22,ii.add(Wc),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([b,_])=>{const P=Z(.12,.2,.12,4862496);P.position.set(b,.1,_),ii.add(P)}),i.add(ii);const Fu=e(-4.4,yn-.6);t(Fu.x,Fu.z,2.1,2.4);const Cg=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([b,_])=>{const P=Z(.48,.52,.42,Cg);P.position.set(b,.26,_),i.add(P);const H=new v(new Vt(.025,8,6),ut(12163672,{metalness:.3,roughness:.5}));H.position.set(b,.34,_+.22),i.add(H);const Y=new v(new ot(.09,.11,.04,12),ut(12163672,{metalness:.3,roughness:.5}));Y.position.set(b,.54,_),i.add(Y);const vt=new v(new ot(.018,.018,.26,8),ut(12163672,{metalness:.3,roughness:.5}));vt.position.set(b,.68,_),i.add(vt);const $t=new v(new ot(.13,.17,.18,16,1,!0),ut(16179900,{side:$e,emissive:16757575,emissiveIntensity:.25,roughness:.95}));$t.position.set(b,.86,_),i.add($t);const qt=e(b,_);t(qt.x,qt.z,.5,.45)});const uo=new Zt;uo.position.set(-L+.42,0,yn-1.6);const Ou=Z(.72,2.3,2.2,9069112);Ou.position.y=1.15,uo.add(Ou),[-.54,.54].forEach(b=>{const _=Z(.06,2.14,1,10252352);_.position.set(.38,1.15,b),uo.add(_);const P=new v(new ot(.016,.016,.16,8),ut(12163672,{metalness:.5,roughness:.4}));P.position.set(.44,1.15,b+(b<0?.42:-.42)),uo.add(P)});const Bu=Z(.8,.06,2.26,8017203);Bu.position.y=2.33,uo.add(Bu),i.add(uo);const zu=e(-L+.42,yn-1.6);t(zu.x,zu.z,.8,2.3);const ku=new v(new Q(3.4,.03,3),new le({color:9067082,roughness:.95}));ku.position.set(-4.4,.225,yn-.4),i.add(ku);const Hu=Z(1.5,.36,.46,7031342);Hu.position.set(-4.4,.34,yn+1.15),i.add(Hu);const Vu=new pn(16768176,13,11,2);Vu.position.set(-4.4,V-.6,yn-.4),i.add(Vu);const Gu=new v(new ot(.02,.02,.5,6),ut(3813416));Gu.position.set(-4.4,V-.3,yn-.4),i.add(Gu);const Wu=new v(new ot(.24,.3,.26,18,1,!0),ut(16179900,{side:$e,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Wu.position.set(-4.4,V-.62,yn-.4),i.add(Wu),[-1,1].forEach(b=>{const _=new v(new Q(.14,.16,Fi-.1),lr);_.position.set(b*(L-.07),V-.22,yn),i.add(_)}),[Mi+.07,X-.07].forEach(b=>{const _=new v(new Q(L*2-.1,.16,.14),lr);_.position.set(0,V-.22,b),i.add(_)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([b,_,P,H,Y])=>{const vt=.9*_,$t=1.18*_,qt=new v(new Q(vt,$t,.06),ut(11569982,{metalness:.45,roughness:.45}));qt.position.set(b,2.05,Mi+.21),i.add(qt);const Lt=new v(new Te(vt-.14,$t-.14),new le({map:Eu(P,H,Y),roughness:.9}));Lt.position.set(b,2.05,Mi+.245),i.add(Lt)});const fo=.6,po=L,Xu=Mi,qu=X,Si=(fo+po)/2,Xe=(Xu+qu)/2,hr=Xe-.2,ur=1.15;{const b=hr-ur/2,_=hr+ur/2;for(const[vt,$t]of[[Xu,b],[_,qu]]){const qt=$t-vt,Lt=new v(new Q(mt,nt,qt),_e);Lt.position.set(fo,nt/2,(vt+$t)/2),Lt.receiveShadow=!0,i.add(Lt);const se=e(fo,(vt+$t)/2);t(se.x,se.z,mt+.1,qt)}const P=new v(new Q(mt,nt-2.3,ur),_e);P.position.set(fo,(nt+2.3)/2,hr),P.receiveShadow=!0,i.add(P);const H=ut(13349261,{roughness:.95});[-1,1].forEach(vt=>{const $t=new v(new Q(mt+.04,2.3,.05),H);$t.position.set(fo,1.15,hr+vt*(ur/2-.025)),i.add($t)});const Y=new v(new Q(mt+.04,.05,ur),H);Y.position.set(fo,2.275,hr),i.add(Y)}const Yu=ut(8215100,{roughness:.7}),Pg=ut(14275268,{roughness:.5}),Ig=ut(15393750,{roughness:.45}),Zn=po-.35,Xc=new v(new Q(.6,.82,4.4),Yu);Xc.position.set(Zn,.41,Xe-.3),Xc.castShadow=!0,i.add(Xc);const qc=new v(new Q(.66,.06,4.5),Pg);qc.position.set(Zn,.85,Xe-.3),qc.receiveShadow=!0,i.add(qc);const $u=new v(new Q(.04,.55,4.4),Ig);$u.position.set(po-.08,1.16,Xe-.3),i.add($u);{const b=e(Zn,Xe-.3);t(b.x,b.z,.7,4.5)}for(let b=0;b<5;b++){const _=Xe-2.4+b*.9,P=new v(new Q(.03,.72,.8),ut(9069892,{roughness:.6}));P.position.set(Zn-.31,.43,_),i.add(P);const H=new v(new Q(.03,.03,.12),ut(4011568,{metalness:.5,roughness:.4}));H.position.set(Zn-.34,.62,_+.3),i.add(H)}const Ku=new v(new Q(.42,.04,.5),ut(12172994,{metalness:.6,roughness:.35}));Ku.position.set(Zn,.83,Xe-1.5),i.add(Ku);const Zu=new v(new ot(.018,.018,.26,8),ut(13225682,{metalness:.7,roughness:.3}));Zu.position.set(po-.2,.98,Xe-1.5),i.add(Zu);const Ju=new v(new Q(.55,.04,.55),ut(3025962,{roughness:.4}));Ju.position.set(Zn,.88,Xe+.7),i.add(Ju);for(const[b,_]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const P=new v(new ot(.075,.075,.015,12),ut(1776153,{roughness:.5}));P.position.set(Zn+b,.905,Xe+.7+_),i.add(P)}const ju=new v(new Q(.5,.16,.62),ut(13159632,{metalness:.5,roughness:.4}));ju.position.set(Zn,1.9,Xe+.7),i.add(ju);const Qu=new v(new Q(.24,.55,.24),ut(13159632,{metalness:.5,roughness:.4}));Qu.position.set(Zn,2.25,Xe+.7),i.add(Qu);const Yc=new v(new Q(.34,.72,1.9),Yu);Yc.position.set(po-.2,1.85,Xe-1.9),Yc.castShadow=!0,i.add(Yc);for(let b=0;b<2;b++){const _=new v(new Q(.03,.62,.9),ut(9069892,{roughness:.6}));_.position.set(po-.38,1.85,Xe-2.35+b*.92),i.add(_)}const $c=new v(new Q(.72,1.75,.72),ut(14673126,{roughness:.35,metalness:.25}));$c.position.set(Zn,.88,Xe+1.35),$c.castShadow=!0,i.add($c);const tf=new v(new Q(.74,.02,.74),ut(11120820,{metalness:.4,roughness:.4}));tf.position.set(Zn,1.12,Xe+1.35),i.add(tf);{const b=e(Zn,Xe+1.35);t(b.x,b.z,.8,.8)}const Kc=new v(new Q(1.05,.06,.85),ut(9135168,{roughness:.55}));Kc.position.set(Si-.5,.74,Xe-.2),Kc.castShadow=!0,i.add(Kc);for(const[b,_]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const P=new v(new Q(.06,.72,.06),ut(7294771,{roughness:.6}));P.position.set(Si-.5+b,.36,Xe-.2+_),i.add(P)}{const b=e(Si-.5,Xe-.2);t(b.x,b.z,1.1,.9)}[-1,1].forEach(b=>{const _=new v(new Q(.42,.05,.42),ut(10122576,{roughness:.6}));_.position.set(Si-.5,.45,Xe-.2+b*.72),i.add(_);const P=new v(new Q(.42,.45,.05),ut(10122576,{roughness:.6}));P.position.set(Si-.5,.68,Xe-.2+b*.93),i.add(P),[-1,1].forEach(H=>{const Y=new v(new Q(.04,.44,.04),ut(7294771,{roughness:.6}));Y.position.set(Si-.5+H*.18,.22,Xe-.2+b*.72),i.add(Y)})}),[-.55,.35].forEach(b=>{const _=new v(new ot(.008,.008,.5,6),ut(2827808));_.position.set(Si-.5+b,V-.35,Xe-.2),i.add(_);const P=new v(new qn(.14,.16,12,1,!0),ut(12083514,{roughness:.6,side:$e}));P.position.set(Si-.5+b,V-.62,Xe-.2),i.add(P);const H=new v(new Vt(.045,10,8),new le({color:16774102,emissive:16767392,emissiveIntensity:1.6}));H.position.set(Si-.5+b,V-.68,Xe-.2),i.add(H)});const ef=new pn(16768176,10,8,2);ef.position.set(Si-.3,V-.75,Xe-.2),i.add(ef);const Os=-2.6,fr=.6,bi=-9.8,mo=-7,Zc=(Os+fr)/2,pr=(bi+mo)/2,Jc=15002087,nf=Yp(6,6,"rgb(226,232,230)","#b9c2c0",8);nf.repeat.set((fr-Os)/1.2,(mo-bi)/1.2);const jc=new v(new Q(fr-Os,.02,mo-bi),new le({map:nf,roughness:.55}));jc.position.set(Zc,.215,pr),jc.receiveShadow=!0,i.add(jc);const sf=Z(.1,V,mo-bi,Jc);sf.position.set(Os-.05,V/2,pr),i.add(sf);const oa=.9,ra=-.6;[[Os,ra-oa/2],[ra+oa/2,fr]].forEach(([b,_])=>{const P=Z(_-b,V,.1,Jc);P.position.set((b+_)/2,V/2,bi-.05),i.add(P);const H=e((b+_)/2,bi-.05);t(H.x,H.z,_-b,.2)});const of=Z(oa,V-2.1,.1,Jc);of.position.set(ra,2.1+(V-2.1)/2,bi-.05),i.add(of),[-1,1].forEach(b=>{const _=Z(.07,2.1,.15,15262422);_.position.set(ra+b*(oa/2),1.05,bi-.05),i.add(_)});const rf=e(Os-.05,pr);t(rf.x,rf.z,.2,mo-bi),n(Os,fr,bi,mo,V);const Qc=16250867,af=Z(.26,.36,.4,Qc);af.position.set(.36,.3,-8.9),i.add(af);const cf=Z(.36,.14,.44,Qc);cf.position.set(.34,.47,-8.9),i.add(cf);const lf=Z(.4,.05,.46,16777215);lf.position.set(.34,.56,-8.9),i.add(lf);const df=Z(.16,.52,.42,Qc);df.position.set(.52,.62,-8.9),i.add(df);const hf=Z(.2,.04,.44,15526628);hf.position.set(.52,.9,-8.9),i.add(hf);const uf=Z(.62,.48,.42,9069112);uf.position.set(-1.9,.52,-9.55),i.add(uf);const ff=Z(.68,.06,.46,15921386);ff.position.set(-1.9,.79,-9.55),i.add(ff);const pf=Z(.44,.1,.3,16777215);pf.position.set(-1.9,.87,-9.55),i.add(pf);const mf=new v(new ot(.022,.022,.22,10),ut(13159630,{metalness:.8,roughness:.25}));mf.position.set(-1.9,1,-9.72),i.add(mf);const gf=Z(.05,.04,.16,13159630,{metalness:.8,roughness:.25});gf.position.set(-1.9,1.11,-9.64),i.add(gf);const _f=Z(.62,.82,.04,14149354,{metalness:.9,roughness:.08});_f.position.set(-1.9,1.78,-9.76),i.add(_f);const vf=Z(.7,.9,.03,12559484);vf.position.set(-1.9,1.78,-9.79),i.add(vf);const xf=Z(1.1,.08,1,15659762);xf.position.set(-2.05,.18,-7.5),i.add(xf);const wf=Z(.03,1.9,1,13360352);wf.position.set(-2.56,1.35,-7.5),i.add(wf);const yf=new v(new Q(.04,1.9,1),or);yf.position.set(-1.5,1.15,-7.5),i.add(yf);const Mf=new v(new Q(1.1,1.9,.04),or);Mf.position.set(-2.05,1.15,-8),i.add(Mf);const Sf=Z(.3,.04,.04,13159630,{metalness:.8,roughness:.25});Sf.position.set(-2.42,2.1,-7.5),i.add(Sf);const bf=new v(new ot(.09,.07,.06,14),ut(13159630,{metalness:.8,roughness:.25}));bf.position.set(-2.28,2.06,-7.5),i.add(bf);const tl=new v(new ot(.018,.018,.6,8),ut(13159630,{metalness:.8,roughness:.25}));tl.rotation.x=Math.PI/2,tl.position.set(-2.5,1.35,-8.9),i.add(tl),[10467504,14205864].forEach((b,_)=>{const P=Z(.08,.5,.22,b);P.position.set(-2.5,1.1,-8.72-_*.26),i.add(P)});const Ef=new v(new ot(.22,.22,.05,16),ut(16643810,{emissive:16773840,emissiveIntensity:.5}));Ef.position.set(Zc,V-.04,pr),i.add(Ef);const Tf=new pn(15397631,7,6,2);Tf.position.set(Zc,V-.35,pr),i.add(Tf),Ph(1,yn+2,2.2,1.5,1.95),Ph(-1,Xe+2.65,1.4,1.4,1.95);const Oe=V+.15,Oi=9.05,Af=7031342,el=14,nl=(Oe-.2)/el,il=(Se-Fe)/el;for(let b=0;b<el;b++){const _=Se-il*(b+.5),P=.2+nl*(b+1),H=Z(1.5,.06,il+.04,Af);H.position.set(we+.75,P,_),i.add(H);const Y=Z(1.5,nl,.04,5913894);Y.position.set(we+.75,P-nl/2,_+il/2),i.add(Y)}const sl=Z(.08,.22,Se-Fe,5913894);sl.position.set(we+.04,Oe/2+.1,(Se+Fe)/2),sl.rotation.x=0,i.add(sl);for(let b=0;b<=4;b++){const _=b/4,P=Se-(Se-Fe)*_,H=.2+(Oe-.2)*_,Y=Z(.05,.95,.05,Af);Y.position.set(we+1.46,H+.5,P),i.add(Y)}const ol=Z(.05,.05,Math.hypot(Se-Fe,Oe-.2),9069112);ol.position.set(we+1.46,Oe/2+.95,(Se+Fe)/2),ol.rotation.x=Math.atan2(Oe-.2,Se-Fe),i.add(ol);const rl=Z(L*2,.3,7,13216124);rl.position.set(0,Oe-.15,-10.5),rl.receiveShadow=!0,i.add(rl);const Rf=Z(2,.3,.9,13216124);Rf.position.set(we+.75,Oe-.15,-6.75),i.add(Rf),n(-L,L,-14,-7,Oi);const kn=.6,Bi=L,mr=-14,al=-7,aa=15260868,Cf=Z(Bi-7.5,Oi-Oe,.12,aa);Cf.position.set((7.5+Bi)/2,(Oe+Oi)/2,al),i.add(Cf);const Pf=Z(6.5-kn,Oi-Oe,.12,aa);Pf.position.set((kn+6.5)/2,(Oe+Oi)/2,al),i.add(Pf);const If=Z(1,Oi-7,.12,aa);If.position.set(7,7+(Oi-7)/2,al),i.add(If);const Lf=Z(.12,Oi-Oe,7,aa);Lf.position.set(kn,(Oe+Oi)/2,-10.5),i.add(Lf);const Df=new v(new Q(Bi-kn,.06,7),new le({map:Dt,roughness:.75}));Df.position.set((kn+Bi)/2,Oe+.03,-10.5),i.add(Df);const gr=1.9,_r=1.5,vr=6,Uf=new v(new Te(gr,_r),new ke({map:Tc}));Uf.position.set((kn+Bi)/2+.6,vr,mr+.22),i.add(Uf);const Nf=new v(new Q(gr,_r,.05),or);Nf.position.set((kn+Bi)/2+.6,vr,mr+.26),i.add(Nf),[[-1,0],[1,0]].forEach(([b])=>{const _=Z(.1,_r+.2,.12,12559484);_.position.set((kn+Bi)/2+.6+b*(gr/2+.05),vr,mr+.3),i.add(_)}),[[0,-1],[0,1]].forEach(([,b])=>{const _=Z(gr+.3,.1,.12,12559484);_.position.set((kn+Bi)/2+.6,vr+b*(_r/2+.05),mr+.3),i.add(_)});const Ff=Z(gr+.3,.08,.26,15919314);Ff.position.set((kn+Bi)/2+.6,vr-_r/2-.05,mr+.32),i.add(Ff);const Ce=new Zt;Ce.position.y=Oe+.06,i.add(Ce);const Bs=new Zt;Bs.position.set(6.4,0,-12.6);const Of=Z(1.25,.3,2.1,9069112);Of.position.y=.18,Bs.add(Of);const Bf=Z(1.15,.22,1.98,16249316);Bf.position.y=.44,Bs.add(Bf);const zf=Z(1.2,.14,1.5,14196904);zf.position.set(0,.55,.2),Bs.add(zf);const cl=Z(.7,.16,.36,16644334);cl.position.set(0,.6,-.78),cl.rotation.x=-.25,Bs.add(cl);const kf=Z(1.35,.9,.1,9069112);kf.position.set(0,.6,-1.05),Bs.add(kf),Ce.add(Bs);const Hf=Z(1.5,.06,.6,8017203);Hf.position.set(2,.75,-13.55),Ce.add(Hf),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([b,_])=>{const P=Z(.07,.72,.07,5913894);P.position.set(2+b,.38,-13.55+_),Ce.add(P)});const Vf=Z(.46,.06,.46,10252352);Vf.position.set(2,.46,-12.9),Ce.add(Vf);const Gf=Z(.46,.5,.06,10252352);Gf.position.set(2,.72,-12.68),Ce.add(Gf);const Wf=Z(1.1,2,.6,10252352);Wf.position.set(1.3,1,-7.6),Ce.add(Wf);const Xf=Z(2.4,.03,1.8,12160378);Xf.position.set(4.4,.03,-10.6),Ce.add(Xf);const ll=Z(.6,.14,.32,15984342);ll.position.set(.1,.58,-.72),ll.rotation.x=-.22,Ce.add(ll);const qf=Z(1.24,.1,.42,3104090);qf.position.set(6.4,.62,-11.75),Ce.add(qf);const Yf=Z(1.28,.12,2.12,8017203);Yf.position.set(6.4,.09,-12.6),Ce.add(Yf);const $f=Z(.44,.5,.44,9069112);$f.position.set(7.6,.25,-11.9),Ce.add($f);const Kf=new v(new ot(.06,.08,.2,10),ut(12559484,{metalness:.3,roughness:.5}));Kf.position.set(7.6,.6,-11.9),Ce.add(Kf);const Zf=new v(new ot(.13,.16,.18,14,1,!0),ut(16179900,{side:$e,emissive:16764820,emissiveIntensity:.55}));Zf.position.set(7.6,.8,-11.9),Ce.add(Zf),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([b,_])=>{const P=Z(.045,.44,.045,5913894);P.position.set(2+b,.22,-12.9+_),Ce.add(P)});const Jf=new v(new ot(.07,.09,.05,12),ut(3104090));Jf.position.set(1.45,.8,-13.6),Ce.add(Jf);const jf=new v(new ot(.018,.018,.42,8),ut(3104090));jf.position.set(1.45,1,-13.6),Ce.add(jf);const dl=new v(new qn(.12,.16,12,1,!0),ut(3104090,{side:$e}));dl.position.set(1.45,1.2,-13.55),dl.rotation.x=.5,Ce.add(dl),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([b,_],P)=>{const H=Z(.24,.045,.17,b);H.position.set(2.35,.79+_+P*.045,-13.62),Ce.add(H)});const Qf=new v(new ot(.045,.04,.11,10),ut(12601404));Qf.position.set(2.62,.83,-13.45),Ce.add(Qf);const hl=Z(.22,.02,.28,15919314);hl.position.set(1.95,.79,-13.35),hl.rotation.y=.2,Ce.add(hl),[-1,1].forEach(b=>{const _=Z(.52,1.9,.03,9069112);_.position.set(1.3+b*.28,1,-7.6+.31),Ce.add(_);const P=new v(new Vt(.035,8,6),ut(12163672,{metalness:.3,roughness:.5}));P.position.set(1.3+b*.06,1,-7.6+.35),Ce.add(P)});const t0=Z(.22,.04,1.3,9069112);t0.position.set(.74,1.5,-10.4),Ce.add(t0);const e0=Z(.22,.04,1.3,9069112);e0.position.set(.74,2.05,-10.4),Ce.add(e0),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((b,_)=>{const P=.2+_%3*.05,H=Z(.16,P,.055,b);H.position.set(.74,1.52+P/2,-10.95+_*.16),Ce.add(H)}),[4020843,9259580,13216124].forEach((b,_)=>{const P=Z(.15,.18,.05,b);P.position.set(.74,2.07+.09,-10.2+_*.15),Ce.add(P)});const n0=Z(.03,.82,.62,15919314);n0.position.set(.68,2.5,-8.9),Ce.add(n0);const i0=Z(.02,.62,.44,12601404);i0.position.set(.7,2.5,-8.9),Ce.add(i0),[-1,1].forEach(b=>{const _=Z(.34,1.9,.06,15919314);_.position.set(5.4+b*1.02,5.9,-13.72),Ce.add(_)});const s0=Z(2.7,.05,.05,5913894);s0.position.set(5.4,6.88,-13.72),Ce.add(s0);const o0=new v(new ot(.2,.17,.26,12),ut(11896666,{roughness:.98}));o0.position.set(2.4,.13,-7.9),Ce.add(o0);const r0=new pn(16770752,9,8,2);r0.position.set(4.4,7.9,-10.5),i.add(r0);const a0=new v(new ot(.22,.28,.24,16,1,!0),ut(16179900,{side:$e,emissive:16757575,emissiveIntensity:.3,roughness:.95}));a0.position.set(4.4,8.05,-10.5),i.add(a0);const c0=new v(new ot(.015,.015,.9,6),ut(3813416));c0.position.set(4.4,8.6,-10.5),i.add(c0);const l0=Yp(7,7,"rgb(206,168,124)","#9c7a52",12);l0.repeat.set((kn-kt)/2.1,(ie-Xt)/2.1);const ul=new v(new Q(kn-kt-.1,.04,ie-Xt-.1),new le({map:l0,roughness:.8}));ul.position.set((kt+kn)/2,Oe+.02,(Xt+ie)/2),ul.receiveShadow=!0,i.add(ul);const d0=(b,_,P,H)=>{const Y=Z(b,.08,_,15259828);Y.position.set(P,Oe+os+.04,H),i.add(Y)};d0(.5,ie-Xt,kt+.08,(Xt+ie)/2),d0(kn-kt,.5,(kt+kn)/2,Xt+.08),[[-5.6,-9],[-4.4,-9]].forEach(([b,_])=>{const P=Z(.6,.08,.6,10252352);P.position.set(b,Oe+.46,_),i.add(P);const H=Z(.52,.06,.52,9259580);H.position.set(b,Oe+.52,_),i.add(H);const Y=Z(.6,.5,.07,10252352);Y.position.set(b,Oe+.72,_-.3),i.add(Y),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([vt,$t])=>{const qt=Z(.05,.46,.05,5913894);qt.position.set(b+vt,Oe+.23,_+$t),i.add(qt)})});const h0=new v(new ot(.34,.34,.05,18),ut(10252352));h0.position.set(-5,Oe+.56,-9.9),i.add(h0);const u0=new v(new ot(.05,.09,.55,10),ut(5913894));u0.position.set(-5,Oe+.28,-9.9),i.add(u0);const f0=new v(new ot(.05,.04,.09,12),ut(15919314));f0.position.set(-4.9,Oe+.63,-9.85),i.add(f0);const p0=new v(new ot(.3,.23,.44,14),ut(11891279));p0.position.set(-7,Oe+.22,-13.2),i.add(p0);const m0=new v(new ot(.045,.06,.7,8),ut(7031342));m0.position.set(-7,Oe+.78,-13.2),i.add(m0);for(let b=0;b<7;b++){const _=b*.9,P=Z(.46,.05,.16,5208646);P.position.set(-7+Math.cos(_)*.2,Oe+1.06+b%3*.12,-13.2+Math.sin(_)*.2),P.rotation.y=_,P.rotation.z=.35,i.add(P)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([b,_])=>{const P=new v(new ot(.15,.11,.24,12),ut(11891279));P.position.set(b,Oe+os+.12,_),i.add(P);const H=new v(new Vt(.18,10,8),ut(5208646));H.position.set(b,Oe+os+.34,_),i.add(H);for(let Y=0;Y<4;Y++){const vt=new v(new Vt(.045,6,5),ut(12601404));vt.position.set(b+Math.cos(Y*1.6)*.12,Oe+os+.4+Y%2*.06,_+Math.sin(Y*1.6)*.12),i.add(vt)}});const ca=(_t.x0+_t.x1)/2,Ei=K-.1,Lg=(()=>{const b=document.createElement("canvas");b.width=128,b.height=256;const _=b.getContext("2d");_.fillStyle="#8d4a3c",_.fillRect(0,0,128,256);for(let H=0;H<256;H+=32)_.fillStyle="rgba(232,214,180,0.85)",_.fillRect(10,H+6,108,5),_.fillStyle="rgba(46,74,72,0.8)",_.fillRect(10,H+17,108,4);_.strokeStyle="rgba(240,226,196,0.9)",_.lineWidth=5,_.strokeRect(6,6,116,244);const P=new an(b);return P.colorSpace=Me,P})(),g0=new v(new Q(1.6,.05,3.4),new le({map:Lg,roughness:.96}));g0.position.set(ca,.245,Ei-1.9),i.add(g0);const rs=-L+.42,Ti=Ei-3.3,_0=Z(.4,.07,1.7,8215096);_0.position.set(rs,.86,Ti),i.add(_0),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([b,_])=>{const P=Z(.07,.83,.07,5913894);P.position.set(rs+b*.14,.415,Ti+_),i.add(P)});const v0=Z(.34,.05,1.5,8215096);v0.position.set(rs,.3,Ti),i.add(v0);const x0=new v(new ot(.19,.16,.24,12),ut(11896666,{roughness:.98}));x0.position.set(rs,.45,Ti-.45),i.add(x0);const w0=new v(new Vt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),ut(10465448,{roughness:.4}));w0.position.set(rs,.97,Ti+.5),i.add(w0);const y0=new v(new ot(.08,.11,.3,12),ut(12559484,{metalness:.3,roughness:.5}));y0.position.set(rs,1.05,Ti-.3),i.add(y0);const M0=new v(new ot(.17,.21,.24,14,1,!0),ut(15918278,{side:$e,emissive:16767392,emissiveIntensity:.25}));M0.position.set(rs,1.32,Ti-.3),i.add(M0);const S0=e(rs,Ti);t(S0.x,S0.z,.5,1.8);const b0=Z(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});b0.position.set(-L+.2,1.85,Ti),i.add(b0);const E0=Z(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});E0.position.set(-L+.18,1.85,Ti),i.add(E0);const la=_t.x1+1,T0=Z(1.2,.09,.4,10252352);T0.position.set(la,.44,Ei-.28),i.add(T0),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([b,_])=>{const P=Z(.07,.42,.07,5913894);P.position.set(la+b,.21,Ei-.28+_*.13),i.add(P)}),[[-.22,7031342],[.16,7031342]].forEach(([b,_])=>{const P=Z(.12,.03,.3,_);P.position.set(la+b,.24,Ei-.3),i.add(P)});const A0=e(la,Ei-.28);t(A0.x,A0.z,1.3,.5);const xr=-L+.6,wr=Ei-.7,R0=new v(new ot(.055,.065,1.78,10),ut(4862240));R0.position.set(xr,.89,wr),i.add(R0);const C0=new v(new ot(.22,.24,.05,14),ut(4862240));C0.position.set(xr,.03,wr),i.add(C0);for(let b=0;b<4;b++){const _=b/4*Math.PI*2,P=Z(.07,.07,.3,4862240);P.position.set(xr+Math.cos(_)*.13,1.62,wr+Math.sin(_)*.13),P.rotation.y=-_,i.add(P)}const P0=Z(.16,.72,.05,9259580);P0.position.set(xr+.24,1.28,wr+.04),i.add(P0);const I0=e(xr,wr);t(I0.x,I0.z,.5,.5);const L0=new pn(16766882,16,9,2);L0.position.set(ca,V-.7,Ei-1.7),i.add(L0);const D0=new v(new ot(.014,.014,.55,6),ut(3813416));D0.position.set(ca,V-.28,Ei-1.7),i.add(D0);const U0=new v(new ot(.13,.2,.2,14,1,!0),ut(15918278,{side:$e,emissive:16767392,emissiveIntensity:.5}));U0.position.set(ca,V-.62,Ei-1.7),i.add(U0),i.updateMatrixWorld(!0);const Dg=new We().copy(i.matrixWorld).invert(),yr=new Map,N0=[];i.traverse(b=>{if(!b.isMesh||!b.geometry||b.userData.keepMesh)return;const _=b.material;if(!_||Array.isArray(_)||_.map||_.transparent||_.uniforms||!b.geometry.getAttribute("uv")||!b.geometry.getAttribute("normal"))return;yr.has(_.uuid)||yr.set(_.uuid,{mat:_,geos:[],meshes:[]});const P=b.geometry.clone();P.applyMatrix4(new We().multiplyMatrices(Dg,b.matrixWorld)),yr.get(_.uuid).geos.push(P),yr.get(_.uuid).meshes.push(b)});let F0=0;return yr.forEach(({mat:b,geos:_,meshes:P})=>{if(_.length<2){_.forEach(vt=>vt.dispose());return}const H=hc(_,!1);if(_.forEach(vt=>vt.dispose()),!H)return;const Y=new v(H,b);Y.castShadow=!0,Y.receiveShadow=!0,i.add(Y),F0+=P.length,P.forEach(vt=>N0.push(vt))}),N0.forEach(b=>{b.parent&&b.parent.remove(b)}),i.userData.mergedFrom=F0,{fan:yi,roomLight:kc}}const $n=new Map,Zp='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function ta(i,t){const e=new an(i);return e.colorSpace=Me,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ke,e.repeat.set(t[0],t[1])),e}function og(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if($n.has(a))return $n.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${Zp}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${Zp}`;l.fillText(i,e/2,n/2+n*.04);const u=ta(c);return $n.set(a,u),u}function tM(){const i="sand";if($n.has(i))return $n.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=ta(t,[40,40]);return $n.set(i,n),n}function Jp(){const i="stone";if($n.has(i))return $n.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=ta(t,[1,1]);return n.wrapS=n.wrapT=Ke,$n.set(i,n),n}function jp(i="plain"){const t=`sidewin-${i}`;if($n.has(t))return $n.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,g=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,g)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=ta(s);return $n.set(t,h),h}function td(){const i="plaster";if($n.has(i))return $n.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=ta(e,[1,1]);return o.wrapS=o.wrapT=Ke,$n.set(i,o),o}const eM={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},nM={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},Qp=1,ja=.15,Zs=.22,za=.8/(1-ja-Zs),$s=3.8,tm=3.1,em=3,nm={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},iM={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},im=.46,sM=.86,oM=new no;let Qa=0,yh;const rM=new Promise(i=>{yh=i});function Nr(i,t){Qa+=1;const e=oM.load(i,()=>{Qa-=1,t&&t(e),Qa===0&&yh()});return e.colorSpace=Me,e.anisotropy=4,e}const ed=new Map;function Ue(i,t={}){const e=i+JSON.stringify(t);return ed.has(e)||ed.set(e,new le({color:i,roughness:.9,metalness:0,...t})),ed.get(e)}function ee(i,t,e,n,s){return new v(new Q(i,t,e),Ue(n,s))}const oi={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},sm={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:oi.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function om(i,t=6,e=1.5,n={}){const s=og(i,n);return new v(new Te(t,e),new ke({map:s,toneMapped:!1}))}function aM(i=5){const t=new Zt,e=new v(new ot(.16,.26,i,6),Ue(10122576));e.position.y=i/2,t.add(e);const n=Ue(6261317,{side:$e});for(let s=0;s<6;s++){const o=new v(new qn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function cM(){const i=new Zt,t=Ue(3354682),e=new v(new ot(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new v(new ot(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new v(new ot(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new v(new ot(.075,.105,.2,6),new le({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new v(new ts(1.5,18),new ke({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new v(new qn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new v(new Vt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function lM(i){const t=[],e=[],n=(R,gt,st,at,ht)=>e.push({minX:R,maxX:gt,minZ:st,maxZ:at,ceilY:ht}),s=[],o=new Map,r=[],a=new v(new Te(900,900),new le({color:oi.sand,map:tM(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,gt,st,at)=>{t.push({minX:R-st/2,maxX:R+st/2,minZ:gt-at/2,maxZ:gt+at/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:oi.wall,kind:"generic"},f=(R,gt)=>gt.slot||(gt.h>0&&R.facade?Math.min(gt.h,$s)*za:gt.w),g=[],w=[],p=[];As.forEach((R,gt)=>{const st=sm[R.id]||u,at={pl:R,cf:st,w:f(R,st)};st.h>0?(gt%2===0?g:w).push(at):p.push(at)});const m=new Map,y=[];let M=0,T=0;function U(R,gt){let at=-(R.reduce((ht,Tt)=>ht+Tt.w,0)+h*Math.max(0,R.length-1))/2;M=Math.min(M,at);for(const ht of R){const Tt=at+ht.w/2,Rt=gt===0?-1:1;m.set(ht.pl.id,{x:Tt,z:Rt*(l+d+(ht.cf.setback||0)+ht.cf.d/2),facing:gt}),at+=ht.w+h,T=Math.max(T,at)}}U(g,Math.PI),U(w,0),p.forEach((R,gt)=>{const st=gt%2===0?1:-1;m.set(R.pl.id,{x:-70+gt*42,z:st*(l+d+R.cf.d/2+46),facing:st>0?Math.PI:0})});for(const R of As){const gt=sm[R.id]||u,st=m.get(R.id)||{x:R.x*Qp,z:R.z*Qp,facing:0},at=st.x,ht=st.z,Tt=st.facing,Rt=Math.cos(Tt),C=Math.sin(Tt),S=(J,yt)=>({x:at+J*Rt+yt*C,z:ht-J*C+yt*Rt}),O=new Zt;if(O.position.set(at,.12,ht),O.rotation.y=Tt,i.add(O),R.id==="villa"){Qy({group:O,addCollider:c,toWorld:S,addInterior:n}),y.push({x:at,side:Math.sign(ht)||1,gap:17.5}),y.push({x:at,side:-(Math.sign(ht)||1),gap:6.5});const J=S(0,22.5);o.set(R.id,{place:R,center:{x:at,z:ht},entrance:{x:J.x,z:J.z},group:O});continue}const ct=gt.w+6,xt=gt.d+6,dt=Jp().clone();dt.needsUpdate=!0,dt.wrapS=dt.wrapT=Ke,dt.repeat.set(ct/2,xt/4);const Bt=new v(new Q(ct,.12,xt),new le({color:13349778,map:dt,roughness:1}));Bt.position.set(at,.06,ht),i.add(Bt),s.push({minX:at-ct/2,maxX:at+ct/2,minZ:ht-xt/2,maxZ:ht+xt/2,h:.12});const Pt=new v(new Q(ct+.4,.18,xt+.4),Ue(12889734));Pt.position.set(at,.09,ht),Pt.renderOrder=-1,i.add(Pt);const lt=gt.d,he=R.facade?nm[R.id]:null,bt=he?tm*em:0,ft=he?Math.max(1,Math.min(3,Math.round((gt.h-$s)/bt))):0,rt=he?$s+ft*bt+.5:gt.h;rt>0&&y.push({x:at,side:Math.sign(ht)||1});const St=rt>0&&R.facade?Nr("/emy-world-3d/"+R.facade):null,wt=he?Nr("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,Gt=R.facade?iM[R.id]:null,Ft=Gt?Nr("/emy-world-3d/art/storeys/"+Gt+".webp"):null,ce=$s*(gt.band||1),W=St?Math.min(rt,ce):0,At=W*za,q=gt.slot||(St?At:gt.w);if(St&&(St.wrapS=St.wrapT=En,St.repeat.set(1,1-ja-Zs),St.offset.set(0,Zs)),rt>0){if(St){const J=td().clone();J.needsUpdate=!0,J.wrapS=J.wrapT=Ke,J.repeat.set(Math.max(1,lt/9),Math.max(1,rt/9));const yt=eM[R.id]||15786178,kt=[0,.16,.3,.09,.22][R.id.length%5],ne=new ae(yt).lerp(new ae(8019778),kt).getHex(),Xt=ne,ie=new le({color:ne,map:J,roughness:.95}),tn=Ue(10125148),qe=new v(new Q(q,rt,lt),[ie,ie,tn,ie,ie,ie]);qe.position.y=rt/2,qe.castShadow=!0,qe.receiveShadow=!0,O.add(qe);const Tn=new v(new Te(At,W),new ke({map:St,toneMapped:!1}));Tn.position.set(0,W/2,lt/2+.01),O.add(Tn),[-1,1].forEach(be=>{for(let Ee=.7;Ee<rt-.3;Ee+=1.3){const Le=ee(.28,1.05,.3,14271131);Le.position.set(be*(q/2-.04),Ee,lt/2-.15),O.add(Le)}});const Be=ee(q+.2,.8,lt+.2,new ae(ne).multiplyScalar(.82).getHex());Be.position.y=.4,O.add(Be),[-1,1].forEach(be=>{const Ee=ee(.32,.3,lt+.34,Xt);Ee.position.set(be*(q/2+.05),rt-.15,0),O.add(Ee)});const en=rt>12?5:4,wn=Math.max(2,Math.round(lt/2.7)),ei=14996142,Ne=[7307116,9068354,6254458,10123854];if([-1,1].forEach(be=>{for(let Ae=0;Ae<en;Ae++){const A=2.4+Ae*((rt-3.4)/Math.max(1,en-1));for(let L=0;L<wn;L++){const X=-lt/2+lt/(wn+1)*(L+1),K=(Ae*3+L)%5,V=ee(.12,1.66,1.26,ei);V.position.set(be*(q/2+.06),A,X),O.add(V);const mt=new le({map:jp(K===0?"shutters":K===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Dt=new v(new Q(.08,1.4,1),mt);Dt.position.set(be*(q/2+.035),A,X),O.add(Dt);const Ht=ee(.34,.12,1.42,14206108);if(Ht.position.set(be*(q/2+.1),A-.9,X),O.add(Ht),K===2||K===3){const Wt=Ne[(Ae+L)%Ne.length];[-1,1].forEach(te=>{const re=ee(.07,1.4,.44,Wt);re.position.set(be*(q/2+.1),A,X+te*.42),O.add(re)})}if(K===4){const Wt=ee(.4,.42,.66,14078922);Wt.position.set(be*(q/2+.26),A-.58,X),O.add(Wt);const te=ee(.03,.34,.58,9407620);te.position.set(be*(q/2+.47),A-.58,X),O.add(te)}}}const Ee=new v(new ot(.07,.07,rt,6),Ue(9274488));Ee.position.set(be*(q/2+.1),rt/2,lt/2-.3),O.add(Ee);const Le=ee(.02,2.2+rt%1.7,1.5,7034176,{transparent:!0,opacity:.1});Le.position.set(be*(q/2+.02),1.2,-lt/2+1.6),O.add(Le)}),wt){const be=bt*.8,Ee=Math.min(1,At/be);for(let Le=0;Le<ft;Le++){const Ae=Le===0?wt:wt.clone();Ae.needsUpdate=!0,Ae.wrapS=Ae.wrapT=En;const A=Le%2===1;Ae.repeat.set(A?-Ee:Ee,1),Ae.offset.set(A?(1+Ee)/2:(1-Ee)/2,0);const L=new v(new Te(At,bt),new ke({map:Ae,toneMapped:!1}));L.position.set(0,W+bt*(Le+.5),lt/2+.012+Le*.002),O.add(L)}}if(!wt&&rt>W+1.4){const be=Math.max(2,Math.round(q/2.2));for(let Ee=W+1.5;Ee+1.2<rt;Ee+=3)for(let Le=0;Le<be;Le++){const Ae=-q/2+q/(be+1)*(Le+1),A=(Math.round(Ee)+Le)%3===1?"shutters":"plain",L=jp(A),X=new le({map:L,roughness:.55,metalness:.05}),K=new v(new Q(1.15,1.55,.1),X);K.position.set(Ae,Ee,lt/2+.05),O.add(K);const V=ee(1.35,.12,.3,15258798);V.position.set(Ae,Ee-.84,lt/2+.09),O.add(V)}}if(Ft){Ft.wrapS=Ft.wrapT=En;const be=sM-im;Ft.repeat.set(1,be),Ft.offset.set(0,im);const Ee=1.5/be,Le=At/Ee,Ae=new v(new Te(At,Le),new le({map:Ft,color:nM[R.id]||16777215,roughness:1,metalness:0}));Ae.position.set(0,rt-.1+Le/2,lt/2+.02),O.add(Ae)}const gn=ee(q-.24,.25,lt-.24,9137997);gn.position.y=rt+.45,O.add(gn);const Ie=ee(At+1.2,.3,1.6,14469540);Ie.position.set(0,.15,lt/2+.7),O.add(Ie);const Pn=ee(At+1.2,.06,1.65,9270096);Pn.position.set(0,.03,lt/2+.7),O.add(Pn)}else{const J=td().clone();J.needsUpdate=!0,J.wrapS=J.wrapT=Ke,J.repeat.set(Math.max(1,q/9),Math.max(1,rt/9));const yt=new le({color:gt.color,map:J,roughness:.95}),kt=new v(new Q(q,rt,lt),yt);kt.position.y=rt/2,kt.castShadow=!0,kt.receiveShadow=!0,O.add(kt);const ne=ee(q+.6,.5,lt+.6,15984328);ne.position.y=rt+.2,O.add(ne);const Xt=[...R.id].reduce((ie,tn)=>ie+tn.charCodeAt(0),7);$y(O,{w:q,h:rt,d:lt,kind:gt.kind,seed:Xt,mat:Ue})}c(at,ht,q,lt)}if(rt===0&&R.facade){const J=$s,yt=5,kt=$s*za,ne=Nr("/emy-world-3d/"+R.facade);ne.wrapS=ne.wrapT=En,ne.repeat.set(.94,1-ja-Zs),ne.offset.set(.03,Zs);const Xt=ht>0?Math.PI:0,ie=new Zt;ie.position.set(at,.12,ht-Math.sign(ht)*(lt/2+3.2)),ie.rotation.y=Xt,i.add(ie);const tn=td().clone();tn.needsUpdate=!0,tn.wrapS=tn.wrapT=Ke,tn.repeat.set(Math.max(1,yt/9),Math.max(1,J/9));const qe=new le({color:15786178,map:tn,roughness:.95}),Tn=Ue(10125148),Be=new v(new Q(kt,J,yt),[qe,qe,Tn,qe,qe,qe]);Be.position.y=J/2,Be.castShadow=!0,Be.receiveShadow=!0,ie.add(Be);const en=new v(new Te(kt*1.16,J*1.16),new ke({map:ne,toneMapped:!1}));en.position.set(0,J/2,yt/2+.01),ie.add(en),[-1,1].forEach(Le=>{for(let Ae=.7;Ae<J-.3;Ae+=1.3){const A=ee(.26,1.05,.28,14271131);A.position.set(Le*(kt/2-.04),Ae,yt/2-.14),ie.add(A)}});const wn=ee(kt+.1,.16,yt+.1,14271648);wn.position.y=J+.08,ie.add(wn);const ei=ee(kt+.06,.18,yt+.06,9137997);ei.position.y=J+.25,ie.add(ei);const Ne=ee(kt+.5,.16,1,14469540);Ne.position.set(0,.08,yt/2+.5),ie.add(Ne);const gn=1.15,Ie=2.15,Pn=14205856,be=ee(gn,Ie,.26,2365970);be.position.set(0,Ie/2,yt/2+.02),ie.add(be),[-1,1].forEach(Le=>{const Ae=ee(.14,Ie+.12,.34,Pn);Ae.position.set(Le*(gn/2+.07),(Ie+.12)/2,yt/2+.05),ie.add(Ae)});const Ee=ee(gn+.42,.2,.38,Pn);Ee.position.set(0,Ie+.22,yt/2+.05),ie.add(Ee),c(ie.position.x,ie.position.z,kt,yt)}if(!St){const J=Math.min(q*.2,2.6),yt=om(R.name,J,J*.26);yt.position.set(0,rt>0?Math.min(rt*.62,rt-1.6):2.2,lt/2+.22),O.add(yt);const kt=ee(J+.3,J*.26+.3,.12,oi.ink);kt.position.set(0,yt.position.y,lt/2+.06),O.add(kt),rt===0&&[-1,1].forEach(ne=>{const Xt=ee(.1,yt.position.y,.1,9071172);Xt.position.set(ne*(J/2-.08),yt.position.y/2,lt/2+.2),O.add(Xt)})}if(!St||gt.kind==="villa")switch(gt.kind){case"cinema":{const J=ee(q*.8,2.2,1.2,oi.ink);J.position.set(0,3.4,lt/2+.7),O.add(J);const yt=om(R.name,Math.min(q*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});yt.position.set(0,3.4,lt/2+1.32),O.add(yt);for(let ne=0;ne<4;ne++){const Xt=ee(q*.16,.12,1.6,ne%2?oi.cream:oi.rose);Xt.position.set(-q*.28+ne*q*.19,2.1,lt/2+1),O.add(Xt)}const kt=ee(3.4,2.4,.2,3811908);kt.position.set(0,1.2,lt/2+.08),O.add(kt);break}case"museum":{for(let J=0;J<4;J++){const yt=ee(q*.9-J*1.6,.3,1.4,15786950);yt.position.set(0,.15+J*.3,lt/2+1.6-J*1.2),O.add(yt)}for(let J=0;J<6;J++){const yt=new v(new ot(.45,.5,rt*.8,10),Ue(15918794));yt.position.set(-q*.36+J*(q*.72)/5,rt*.4,lt/2+.9),O.add(yt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([yt,kt],ne)=>{const Xt=new v(new qn(yt,kt,4),Ue(14469020));Xt.rotation.y=Math.PI/4,Xt.position.set(-12+ne*13,kt/2,-4+ne*3),O.add(Xt)});break}case"mosque":{const J=new v(new Vt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Ue(15326400));J.position.set(0,rt,0),O.add(J);const yt=new v(new qn(.25,1.6,8),Ue(oi.gold));yt.position.set(0,rt+4.7,0),O.add(yt),[-1,1].forEach(kt=>{const ne=new v(new ot(.55,.75,16,8),Ue(15524036));ne.position.set(kt*(q/2+1.2),8,lt/2-1),O.add(ne);const Xt=new v(new qn(.8,1.8,8),Ue(oi.gold));Xt.position.set(kt*(q/2+1.2),16.8,lt/2-1),O.add(Xt)});break}case"arches":{for(let J=0;J<5;J++){const yt=ee(1,rt*.7,1,15918794);yt.position.set(-q*.36+J*(q*.72)/4,rt*.35,lt/2+1),O.add(yt)}break}case"cairoTower":{const J=new v(new ot(2.2,3.2,40,12),Ue(15129021));J.position.y=20,O.add(J);const yt=new v(new ot(4.4,3.4,3.2,12),Ue(15787208));yt.position.y=33,O.add(yt);const kt=new v(new ot(.6,1.2,8,8),Ue(oi.gold));kt.position.y=39,O.add(kt);break}case"warehouse":{for(let J=0;J<3;J++){const yt=new v(new ot(.55,.55,1.2,10),Ue([14048384,7317718,16767370][J]));yt.position.set(-3+J*2.2,.6,lt/2+2.2),O.add(yt)}break}case"villa":{const J=gt.setback||0,yt=lt/2+J,kt=14207400,ne=15260864,Xt=1.15,ie=ee(q-.8,.12,J-.6,kt);ie.position.set(0,.06,lt/2+J/2),O.add(ie);const tn=ee(3.2,.14,J-.4,ne);tn.position.set(0,.08,lt/2+J/2),O.add(tn);const qe=2.4,Tn=(q-2*qe)/2;[-1,1].forEach(Ne=>{const gn=ee(Tn,Xt,.45,ne);gn.position.set(Ne*(qe+Tn/2),Xt/2,yt-.3),O.add(gn);const Ie=ee(Tn+.16,.14,.62,14470575);Ie.position.set(Ne*(qe+Tn/2),Xt+.07,yt-.3),O.add(Ie);const Pn=S(Ne*(qe+Tn/2),yt-.3);c(Pn.x,Pn.z,Tn,.5);const be=ee(.9,2.7,.9,ne);be.position.set(Ne*qe,1.35,yt-.3),O.add(be);const Ee=ee(1.1,.16,1.1,14470575);Ee.position.set(Ne*qe,2.76,yt-.3),O.add(Ee);const Le=new v(new Vt(.22,10,8),Ue(15128762));Le.position.set(Ne*qe,3,yt-.3),O.add(Le);const Ae=S(Ne*qe,yt-.3);c(Ae.x,Ae.z,1,1);const A=new Zt;A.position.set(Ne*qe,0,yt-.35),A.rotation.y=Ne*1.15;for(let V=0;V<5;V++){const mt=ee(.05,2.1,.05,2828848);mt.position.set(Ne*(.25+V*.32),1.1,0),A.add(mt)}[.25,2.05].forEach(V=>{const mt=ee(1.7,.06,.05,2828848);mt.position.set(Ne*1.05,V,0),A.add(mt)}),O.add(A);const L=ee(.45,1.7,J,ne);L.position.set(Ne*(q/2-.25),.85,lt/2+J/2),O.add(L);const X=ee(.6,.14,J,14470575);X.position.set(Ne*(q/2-.25),1.75,lt/2+J/2),O.add(X);const K=S(Ne*(q/2-.25),lt/2+J/2);c(K.x,K.z,.55,J)});const Be=new Zt;Be.position.set(6.6,0,lt/2+J*.55);const en=ee(6.2,.1,4,6271186,{roughness:.15,metalness:.15});en.position.y=.05,Be.add(en),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Ne,gn,Ie,Pn])=>{const be=ee(Ie,.34,Pn,14997434);be.position.set(Ne,.17,gn),Be.add(be)}),O.add(Be);const wn=S(6.6,lt/2+J*.55);c(wn.x,wn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Ne,gn])=>{const Ie=S(Ne,lt/2+J*gn);Kt(Ie.x,Ie.z,5)});const ei=new v(new Vt(.18,10,8),Ue(16769968,{emissive:16757575,emissiveIntensity:1.2}));ei.position.set(2.6,2.9,lt/2+.3),O.add(ei);break}case"cafe":{const J=ee(q*.9,.2,2.4,oi.rose);J.position.set(0,3.2,lt/2+1.1),O.add(J);for(let yt=0;yt<3;yt++){const kt=new v(new ot(.55,.55,.1,12),Ue(16182488));kt.position.set(-3.2+yt*3.2,.85,lt/2+2.6),O.add(kt);const ne=new v(new ot(.08,.08,.85,6),Ue(7034176));ne.position.set(-3.2+yt*3.2,.42,lt/2+2.6),O.add(ne)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const J=Ue(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([yt,kt,ne,Xt])=>{const ie=new v(new Q(ne||.4,1.2,Xt||.4),J);ie.position.set(yt,.6,kt),O.add(ie)});break}case"gas":{const J=ee(12,.5,8,15918794);J.position.set(0,4.6,0),O.add(J),[-3,3].forEach(yt=>{const kt=ee(.9,1.8,.6,14048384);kt.position.set(yt,.9,0),O.add(kt)});break}case"garden":{const J=new v(new Un(2.6,.25,6,16,Math.PI),Ue(oi.rose));J.position.set(0,2.6,0),O.add(J);for(let yt=0;yt<4;yt++){const kt=ee(.8,.1,.8,16182488);kt.position.set(-6+yt*4,.55,5),O.add(kt)}break}case"hall":{const J=new v(new ot(6,6,q*.9,16,1,!0,0,Math.PI),Ue(15260864,{side:$e}));J.rotation.z=Math.PI/2,J.position.set(0,rt*.8,0),O.add(J);break}}const nt=S(0,lt/2+2.5),_t={x:nt.x,z:nt.z};o.set(R.id,{place:R,center:{x:at,z:ht},entrance:_t,group:O})}const I=T-M+26+54*2,k=(M+T)/2,et=Jp().clone();et.needsUpdate=!0,et.wrapS=et.wrapT=Ke,et.repeat.set(I/4,l*2/4);const x=new v(new Q(I,.12,l*2),new le({color:10129539,map:et,roughness:1}));x.position.set(k,0,0),x.receiveShadow=!0,i.add(x),s.push({minX:k-I/2,maxX:k+I/2,minZ:-l,maxZ:l,h:.06});const E=1.15;[-1,1].forEach(R=>{const gt=[];for(let ht=k-I/2;ht<k+I/2;ht+=E+.06){const Tt=new Q(E,.2,.36);Tt.translate(ht+E/2,.1,R*(l+.18)),gt.push(Tt)}const st=hc(gt,!1),at=new v(st,Ue(13616038));at.receiveShadow=!0,at.castShadow=!0,i.add(at)});const F=new Map;function z(R,gt,st,at){const ht=R.uuid+"|"+gt+"|"+st+"|"+at;let Tt=F.get(ht);return Tt||(Tt=R.clone(),Tt.needsUpdate=!0,Tt.wrapS=Ke,Tt.wrapT=En,Tt.repeat.set(gt,st),Tt.offset.set(0,at),F.set(ht,Tt)),Tt}const G=new Map;function j(R,gt){let st=G.get(R);st||(st={done:!1,subs:[],tex:null},G.set(R,st),Nr(R,at=>{st.tex=at,st.done=!0,st.subs.forEach(ht=>ht(at)),st.subs.length=0})),st.done?gt(st.tex):st.subs.push(gt)}const B=As.filter(R=>R.facade&&nm[R.id]);[1,-1].forEach(R=>{let gt=R>0?T+h:M-h;for(let st=0;st<15;st++){const at=8+st*7%6,ht=8+st*5%9+st%4*2,Tt=10+st*3%5;[-1,1].forEach(Rt=>{const C=gt+R*at/2,S=Rt*(l+d+Tt/2+st%3*1.4),O=new Zt;O.position.set(C,.12,S),O.rotation.y=Rt>0?Math.PI:0,i.add(O);const ct=B[(st*5+(Rt>0?3:0)+(R>0?7:0))%B.length],xt="/emy-world-3d/"+ct.facade,dt="/emy-world-3d/art/storeys/g_"+ct.id+".webp",Bt=[16777215,16182492,15391942,16643302,15720909,15918290],Pt=Bt[(st+(Rt>0?2:0)+(R>0?4:0))%Bt.length],lt=Math.min($s,Math.max(2.6,ht-2.2)),he=tm*em,bt=Math.max(1,Math.min(3,Math.round((ht-lt)/he))),ft=bt*he,rt=lt+ft,St=lt*za,wt=Ue(10125148),Gt=[{i:0,w:Tt},{i:1,w:Tt},{i:4,w:at},{i:5,w:at}],Ft=[wt,wt,wt,wt,wt,wt],ce=[wt,wt,wt,wt,wt,wt];Gt.forEach(q=>{Ft[q.i]=new ke({color:Pt,toneMapped:!1}),ce[q.i]=new ke({color:Pt,toneMapped:!1})});const W=new v(new Q(at,lt,Tt),Ft);if(W.position.y=lt/2,O.add(W),ft>.4){const q=new v(new Q(at,ft,Tt),ce);q.position.y=lt+ft/2,O.add(q)}j(xt,q=>{Gt.forEach(nt=>{const _t=Ft[nt.i];_t.map=z(q,Math.max(1,Math.round(nt.w/St)),1-ja-Zs,Zs),_t.needsUpdate=!0})}),j(dt,q=>{Gt.forEach(nt=>{const _t=ce[nt.i];_t.map=z(q,Math.max(1,Math.round(nt.w/(he*.8))),bt,0),_t.needsUpdate=!0})});const At=ee(at+.4,.42,Tt+.4,11047290);At.position.set(C,rt+.21,S),i.add(At),c(C,S,at,Tt)}),gt+=R*(at+h)}});const tt=9071172,$=7032625;function pt(R,gt,st=.62,at=0){const ht=new Zt,Tt=ee(st,st,st,tt);Tt.position.y=st/2,ht.add(Tt),[-1,1].forEach(C=>{const S=ee(st*.08,st*.9,st*1.02,$);S.position.set(C*st*.32,st/2,0),ht.add(S)});const Rt=ee(st*1.02,st*.08,st*1.02,$);return Rt.position.y=st*.96,ht.add(Rt),ht.position.set(R,.12,gt),ht.rotation.y=at,i.add(ht),c(R,gt,st,st),ht}function Et(R,gt,st){const at=new Zt,ht=ee(1.7,.09,.46,tt);ht.position.y=.45,at.add(ht);const Tt=ee(1.7,.42,.08,tt);return Tt.position.set(0,.72,-.19),at.add(Tt),[-.72,.72].forEach(Rt=>{const C=ee(.1,.45,.42,$);C.position.set(Rt,.22,0),at.add(C)}),at.position.set(R,.12,gt),at.rotation.y=st,i.add(at),c(R,gt,1.7,.6),at}function Ct(R,gt,st){const at=new Zt,ht=ee(2,.16,1.1,tt);ht.position.y=.78,at.add(ht),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Rt,C])=>{const S=ee(.08,.34,.08,$);S.position.set(Rt*.92,.98,C*.48),at.add(S)}),[-.72,.72].forEach(Rt=>{const C=new v(new ot(.42,.42,.1,14),Ue(4863268));C.rotation.z=Math.PI/2,C.position.set(Rt,.42,.6),at.add(C)});const Tt=ee(.08,.08,1.5,$);return Tt.position.set(0,.62,-1.2),Tt.rotation.x=-.16,at.add(Tt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([Rt,C],S)=>{const O=new v(new Vt(.24,10,8),Ue(S%2?13215864:14205850));O.scale.set(1,.8,.9),O.position.set(Rt,.98,C),at.add(O)}),at.position.set(R,.12,gt),at.rotation.y=st,i.add(at),c(R,gt,2,1.2),at}function Kt(R,gt,st=4.4){const at=new Zt,ht=new v(new ot(.13,.2,st*.55,8),Ue(8018490));ht.position.y=st*.28,at.add(ht);const Tt=Ue(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([Rt,C,S,O])=>{const ct=new v(new Vt(1*O,10,8),Tt);ct.position.set(Rt,st*C,S),ct.scale.set(1.1,.9,1.1),at.add(ct)}),at.position.set(R,.12,gt),i.add(at),c(R,gt,.5,.5),at}const Qt=(R,gt,st=2.4)=>{let at=R;for(let ht=0;ht<12;ht++){const Tt=y.find(Rt=>Rt.side===gt&&Math.abs(Rt.x-at)<(Rt.gap||st));if(!Tt)break;at=Tt.x+(Tt.gap||st)}return at},it=14,Mt=Math.ceil((k-I/2+6)/it)*it;for(let R=Mt;R<k+I/2-6;R+=it)[-1,1].forEach(gt=>{const st=cM(),at=gt*(l+.75);st.position.set(Qt(R+(gt>0?0:it/2),gt),.12,at),i.add(st),c(st.position.x,at,.5,.5)});for(let R=Mt-5;R<k+I/2-8;R+=27)[-1,1].forEach(gt=>{const st=aM(5.2),at=gt*(l+.9);st.position.set(Qt(R+(gt>0?9:0),gt),.12,at),i.add(st),c(st.position.x,at,.6,.6)});const It=l+1,Nt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,gt,st,at]of Nt){const ht=st*It,Tt=Qt(gt,st);R==="crate"?pt(Tt,ht,.6,at):R==="bench"?Et(Tt,ht,st>0?Math.PI:0):R==="cart"?Ct(Tt,ht,st>0?Math.PI:0):Kt(Tt,ht,at)}const oe=(R,gt)=>{let st=0;for(const at of s)R>at.minX&&R<at.maxX&&gt>at.minZ&&gt<at.maxZ&&(st=Math.max(st,at.h));return st};i.updateMatrixWorld(!0);const Yt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const gt=R.material;if(!gt||Array.isArray(gt)||gt.transparent||gt.uniforms||gt.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;Yt.has(gt.uuid)||Yt.set(gt.uuid,{mat:gt,geos:[],meshes:[]});const st=Yt.get(gt.uuid),at=R.geometry.clone();at.applyMatrix4(R.matrixWorld),st.geos.push(at),st.meshes.push(R)});let fe=0,ge=0;Yt.forEach(({mat:R,geos:gt,meshes:st})=>{if(gt.length<2){gt.forEach(Tt=>Tt.dispose());return}const at=hc(gt,!1);if(!at){gt.forEach(Tt=>Tt.dispose());return}gt.forEach(Tt=>Tt.dispose());const ht=new v(at,R);ht.castShadow=!0,ht.receiveShadow=!0,ht.name="merged-static",i.add(ht),st.forEach(Tt=>{Tt.parent&&Tt.parent.remove(Tt)}),fe+=st.length,ge+=st.length-1}),i.userData.mergeReport={mergedMeshes:fe,savedCalls:ge};const ue=R=>r.forEach(gt=>gt(R));return Qa===0&&yh(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:oe,update:ue,ready:rM}}const rm={skin:15779488,hair:7161134};function Rn(i,t={}){return new le({color:i,roughness:.85,metalness:0,...t})}function dM(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new an(t);return o.wrapS=o.wrapT=Ke,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Wi(i,t,e,n,s){const o=new Zt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Sn(i,t,e,n=0,s=0,o=0){const r=new v(t,e);return r.position.set(s,n,o),i.add(r),r}function rg(i={}){const{height:t=1,skin:e=rm.skin,hair:n=rm.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Zt,h=new Zt;h.name="body",d.add(h);const u=Rn(e,{roughness:.72}),f=Rn(n,{roughness:.9}),g=dM(3),w=Rn(s,{roughness:.92,map:g}),p=Rn(o,{roughness:.92,map:g}),m=Rn(r,{roughness:.6}),y=Rn(new ae(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),M=Rn(new ae(o).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),T=Wi(h,"hips",0,.62,0),U=Wi(T,"torso",0,0,0),D=new v(new ot(.08,.076,.12,16),w);D.position.y=.06,U.add(D);const I=new v(new ot(.104,.08,.19,16),w);I.position.y=.195,I.scale.set(1,1,.7),U.add(I);for(const ft of[1,-1]){const rt=new v(new Vt(.03,12,10),w);rt.position.set(.088*ft,.262,0),rt.scale.set(1.1,.75,.85),U.add(rt)}const k=new v(new ot(.04,.055,.045,14),w);k.position.y=.286,U.add(k);const et=new v(new Un(.041,.007,6,16),y);et.position.y=.306,et.rotation.x=Math.PI/2,U.add(et);const x=new v(new Q(.012,.1,.008),y);x.position.set(0,.225,.07),U.add(x);const E=Rn(3090982,{roughness:.4});for(let ft=0;ft<3;ft++){const rt=new v(new Vt(.0055,10,8),E);rt.position.set(0,.19+ft*.033,.075),rt.scale.set(1,1,.55),U.add(rt)}const F=new v(new ot(.085,.082,.026,16),y);if(F.position.y=.004,U.add(F),c){const ft=new ot(.084,.168,.27,40,6,!0),rt=ft.attributes.position;for(let Ft=0;Ft<rt.count;Ft++){const ce=rt.getX(Ft),W=rt.getY(Ft),At=rt.getZ(Ft),q=Math.atan2(At,ce),nt=(.135-W)/.27,_t=1+.045*Math.sin(q*11)*nt+.02*Math.sin(q*23)*nt;rt.setX(Ft,ce*_t),rt.setZ(Ft,At*_t),rt.setY(Ft,W-.012*nt*nt)}ft.computeVertexNormals();const St=new v(ft,p);St.position.y=-.115,St.material.side=$e,T.add(St);const wt=new v(new ot(.099,.096,.04,28),M);wt.position.y=.014,T.add(wt);const Gt=new v(new Un(.169,.006,6,28),M);Gt.rotation.x=Math.PI/2,Gt.position.y=-.252,T.add(Gt)}else{const ft=new v(new ot(.079,.098,.17,14),p);ft.position.y=-.072,T.add(ft)}const z=Wi(U,"neck",0,.3,0);Sn(z,new ot(.026,.03,.055,10),u,.018);const G=Wi(z,"head",0,.055,0),j=.075,B=j*.9;Sn(G,new Vt(j,22,18),u,B).scale.set(.9,1.06,.94);const $=Math.PI/2,pt=1.5,Et=new v(new Vt(j*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Et.position.y=B+.001,Et.scale.set(.94,1.06,.97),G.add(Et);const Ct=new v(new Vt(j*1.045,30,20,$+pt/2,Math.PI*2-pt,Math.PI*.26,Math.PI*.2),f);Ct.position.y=B+.001,Ct.scale.set(.94,1.06,.97),G.add(Ct);const Kt=new v(new Vt(j*1.045,30,20,$+pt/2,Math.PI*2-pt,Math.PI*.4,Math.PI*.46),f);Kt.position.y=B,Kt.scale.set(.94,1.06,.97),G.add(Kt);const Qt=new v(new Vt(j*.86,26,16),f);Qt.position.set(0,B+.029,.02),Qt.scale.set(1.06,.4,1),Qt.rotation.x=-.22,G.add(Qt);for(const ft of[1,-1]){const rt=new v(new Vt(.016,8,6),u);rt.position.set(.07*ft,B-.004,-.004),rt.scale.set(.5,1,.8),G.add(rt)}if(c){const ft=Math.PI*(.72+l*2.2),rt=new v(new Vt(j*.99,30,24,$+pt/2,Math.PI*2-pt,0,ft),f);rt.position.set(0,B-.004,-.01),rt.scale.set(1,1.42,1.03),rt.material.side=$e,G.add(rt)}const it=(ft,rt)=>{const St=ft/.0675,wt=(rt-B)/.0795;return .0705*Math.sqrt(Math.max(.02,1-St*St-wt*wt))},Mt=Rn(16183783,{roughness:.26}),It=Rn(4861724,{roughness:.22}),Nt=Rn(1707784,{roughness:.18}),oe=Rn(16776696,{roughness:.08}),Yt=Rn(2824720,{roughness:.5}),fe=Rn(new ae(e).multiplyScalar(.9).getHex(),{roughness:.6}),ge=Rn(new ae(e).multiplyScalar(.46).getHex(),{roughness:.65}),ue=Rn(new ae(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=B+.009,gt=.027;for(const ft of[1,-1]){const rt=gt*ft,St=it(gt,R)-.0075;Sn(G,new Vt(.0185,14,10),ue,R+.001,rt,St-.006).scale.set(1.05,.86,.5),Sn(G,new Vt(.0155,16,12),Mt,R,rt,St).scale.set(1,.86,.56),Sn(G,new Vt(.009,14,12),It,R-4e-4,rt,St+.0145).scale.set(1,1,.35),Sn(G,new Vt(.005,12,10),Nt,R-4e-4,rt,St+.017).scale.set(1,1,.3),Sn(G,new Vt(.0022,8,8),oe,R+.004,rt-.003,St+.0182).scale.set(1,1,.6);const At=Sn(G,new Vt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,R+.0016,rt,St+.0012);At.scale.set(1.08,.92,.74),At.rotation.x=-.44,Sn(G,new Vt(.0135,12,10),ue,R+.0135,rt,St+.002).scale.set(1.15,.34,.42);const nt=Sn(G,new Un(.0138,.0019,5,14,Math.PI*.95),Yt,R+.0092,rt,St+.0062);nt.rotation.z=Math.PI*.04;const _t=Sn(G,new Un(.0114,.0024,5,12,Math.PI*.62),Yt,R+.0182,rt,St+.0015);_t.scale.set(1.25,1,.55),_t.rotation.z=Math.PI*.19}const st=it(0,B+.002);Sn(G,new Qn(.0055,.02,3,8),u,B-.004,0,st-.001).scale.set(.9,1,.8),Sn(G,new Vt(.0066,14,12),u,B-.0155,0,st+.0025).scale.set(1.3,.52,.85),Sn(G,new Vt(.0072,10,8),ue,B-.0225,0,st+.001).scale.set(1.15,.4,.6);const Rt=B-.0335,C=it(0,Rt)-.001;Sn(G,new Vt(.0105,14,12),fe,Rt+.0022,0,C+.001).scale.set(1.36,.21,.28),Sn(G,new Vt(.0105,14,12),fe,Rt-.0026,0,C+.0015).scale.set(1.24,.26,.3),Sn(G,new Q(.03,.0034,.005),ge,Rt,0,C+.0026);for(const ft of[1,-1])Sn(G,new Vt(.0037,8,8),ge,Rt+.0016,.0148*ft,C+.0015).scale.set(1,.7,.6);function ct(ft){const rt=ft==="L"?1:-1,St=Wi(U,`shoulder${ft}`,.086*rt,.252,0);St.rotation.z=.13*rt;const wt=new v(new Vt(.032,16,12),w);wt.position.set(0,.004,0),wt.scale.set(1.15,.95,1.05),St.add(wt);const Gt=new v(new Qn(.028,.085,3,10),w);Gt.position.y=-.062,St.add(Gt);const Ft=new v(new ot(.0315,.0305,.028,14),y);Ft.position.y=-.114,St.add(Ft);const ce=Wi(St,`elbow${ft}`,0,-.126,0);ce.rotation.x=.16;const W=new v(new Qn(.0235,.105,3,10),u);W.position.y=-.078,ce.add(W);const At=new Zt;At.name=`hand${ft}`,At.position.y=-.152;const q=new v(new Qn(.0195,.03,3,10),u);q.position.y=-.014,q.scale.set(1.05,1,.66),At.add(q);for(let _t=0;_t<4;_t++){const J=new v(new Qn(.0062,.032,2,6),u);J.position.set(-.0125+_t*.0086,-.05,.001),J.rotation.z=(_t-1.5)*.06,J.rotation.x=.1,At.add(J)}const nt=new v(new Qn(.0072,.024,2,6),u);return nt.position.set(.02,-.026,.007),nt.rotation.z=-.95,At.add(nt),ce.add(At),{shoulder:St,elbow:ce}}ct("L"),ct("R");function xt(ft){const rt=ft==="L"?1:-1,St=Wi(T,`hip${ft}`,.046*rt,-.02,0),wt=new v(new Qn(.04,.2,3,9),c?u:p);if(wt.position.y=-.12,St.add(wt),!c){const At=new v(new ot(.038,.036,.02,12),M);At.position.y=-.255,St.add(At)}const Gt=Wi(St,`knee${ft}`,0,-.28,0),Ft=new v(new Qn(.032,.2,3,9),u);Ft.position.y=-.11,Gt.add(Ft);const ce=Wi(Gt,`ankle${ft}`,0,-.28,0),W=new v(new Q(.07,.045,.125),m);return W.position.set(0,-.014,.028),ce.add(W),{hip:St,knee:Gt,ankle:ce}}if(xt("L"),xt("R"),a){const ft=Rn(a,{roughness:.7}),rt=new Q(.036,.36,.018),St=new v(rt,ft);St.position.set(.046,.148,.061),St.rotation.z=-.6,St.rotation.x=.04,U.add(St);const wt=new v(rt,ft);wt.position.set(.046,.148,-.061),wt.rotation.z=.6,wt.rotation.x=-.04,U.add(wt);const Gt=new v(new Q(.036,.022,.15),ft);Gt.position.set(-.057,.297,0),Gt.rotation.z=.06,U.add(Gt);const Ft=new v(new Q(.15,.13,.07),ft);Ft.position.set(.155,-.055,-.015),Ft.rotation.z=-.08,T.add(Ft);const ce=new v(new Q(.155,.045,.075),ft);ce.position.set(.155,.008,-.015),ce.rotation.z=-.08,T.add(ce)}const dt=new v(new ts(.34,18),new ke({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));dt.rotation.x=-Math.PI/2,dt.position.y=.015,d.add(dt),d.scale.setScalar(t);const Bt=new Vy(h),Pt=hM(),lt={idle:Bt.clipAction(Pt.idle),walk:Bt.clipAction(Pt.walk),run:Bt.clipAction(Pt.run)};lt.idle.play();let he="idle";function bt(ft,rt=.18){if(he===ft)return;const St=lt[ft];if(!St)return;const wt=lt[he];St.reset(),St.setEffectiveWeight(1),St.play(),wt&&wt.crossFadeTo(St,rt,!1),he=ft}return{root:d,mixer:Bt,actions:lt,play:bt,get current(){return he},shadow:dt}}function De(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new $r(`${i}.${t}`,e,s)}function hM(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=y=>y.slice(4,8).concat(y.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],w=new Gr("walk",.95,[De("hipL","rotation[x]",t,n),De("hipR","rotation[x]",t,s),De("kneeL","rotation[x]",t,o),De("kneeR","rotation[x]",t,r),De("ankleL","rotation[x]",t,a),De("ankleR","rotation[x]",t,c),De("shoulderL","rotation[x]",t,l),De("shoulderR","rotation[x]",t,d),De("elbowL","rotation[x]",t,h),De("elbowR","rotation[x]",t,u),De("hips","position[y]",t,f),De("hips","rotation[z]",t,g),De("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),De("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),De("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new Gr("run",.62,[De("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),De("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),De("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),De("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),De("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),De("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),De("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),De("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),De("hips","position[y]",i,[.6,.65,.6,.65,.6]),De("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),De("torso","rotation[z]",i,[.07,0,-.07,0,.07]),De("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Gr("idle",3.6,[De("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),De("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),De("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:w,run:p,idle:m}}const Vn=18,fn=17,_n=6;function Pe(i,t={}){return new le({color:i,roughness:.9,metalness:.02,...t})}let gs=null;function uM(){if(gs)return gs;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return gs=new an(i),gs.colorSpace=Me,gs.wrapS=gs.wrapT=Ke,gs.repeat.set(3,3),gs}function ka(i,t,e){const n=new Zt;n.position.set(i,0,t);const s=new v(new Q(1.1,1,1.1),Pe(14998472));s.position.y=.5,n.add(s);const o=new v(new Q(1.2,.06,1.2),Pe(13352870));o.position.y=1.03,n.add(o);const r=new v(new Q(1.04,1,1.04),new le({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new v(new Q(1.08,.05,1.08),Pe(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function fM(){const i=new Zt,t=new v(new ot(.14,.1,.34,12),Pe(11822394));t.position.y=.17,i.add(t);const e=new v(new ot(.07,.12,.12,12),Pe(11033138));return e.position.y=.38,i.add(e),i}function pM(){const i=new Zt,t=new v(new ot(.11,.15,.36,8),Pe(3095108));t.position.y=.18,i.add(t);const e=new v(new Vt(.1,10,8),Pe(3819088));return e.position.y=.42,i.add(e),i}function mM(){const i=new Zt,t=new v(new Vt(.16,12,10),Pe(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function gM(){const i=new Zt,t=new v(new ot(.2,.12,.14,14),Pe(9071162));return t.position.y=.08,i.add(t),i}function am(i,t,e,n){const s=new Zt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new v(new Q(.9,1.1,.9),Pe(14208438));o.position.y=.55,s.add(o);const r=new v(new ot(.22,.3,1.1,10),Pe(e));r.position.y=1.65,s.add(r);const a=new v(new Vt(.2,12,10),Pe(e));return a.position.y=2.32,s.add(a),s}function _M(i){const t=new lh;t.background=new ae(2760984),t.fog=new Qr(2760984,34,70);const e={minX:-Vn/2+.6,maxX:Vn/2-.6,minZ:-fn/2+.6,maxZ:fn/2-.6},n=new v(new Q(Vn,.2,fn),new le({map:uM(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new v(new Q(Vn,.24,fn),Pe(7035464));s.position.y=_n,t.add(s);for(let B=-2;B<=2;B++){const tt=new v(new Q(Vn,.34,.4),Pe(6048828));tt.position.set(0,_n-.2,B*3.4),t.add(tt)}for(let B=-2;B<=2;B++){const tt=new v(new Q(.4,.3,fn),Pe(6048828));tt.position.set(B*3.6,_n-.22,0),t.add(tt)}const o=Pe(12364428),r=Pe(9402974),a=(B,tt,$,pt,Et,Ct)=>{const Kt=new v(new Q(B,tt,$),o);return Kt.position.set(pt,Et,Ct),t.add(Kt),Kt};a(Vn,_n,.3,0,_n/2,-fn/2),a(.3,_n,fn,-Vn/2,_n/2,0),a(.3,_n,fn,Vn/2,_n/2,0);const c=3;[[-10.5/2,0],[(Vn/2+c/2)/2,0]].forEach(([B])=>{a(Vn/2-c/2,_n,.3,B,_n/2,fn/2)});const l=new v(new Q(c,_n-2.9,.3),o);l.position.set(0,_n-(_n-2.9)/2,fn/2),t.add(l),[[-Vn/2+.2,0],[Vn/2-.2,0]].forEach(([B])=>{const tt=new v(new Q(.12,.5,fn),r);tt.position.set(B,.25,0),t.add(tt)});const d=new v(new Q(Vn,.5,.12),r);d.position.set(0,.25,-fn/2+.2),t.add(d);const h=new v(new Q(Vn/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,fn/2-.2),t.add(h);const u=h.clone();if(u.position.x=(Vn/2+c/2)/2,t.add(u),i.facade){const B=new no().load("/emy-world-3d/"+i.facade);B.colorSpace=Me,B.wrapS=B.wrapT=En;const tt=5.8,$=tt/.8,pt=new v(new Te(tt,$),new ke({map:B,toneMapped:!1}));pt.position.set(0,$/2-.35,fn/2+.2),pt.rotation.y=Math.PI,t.add(pt)}const f=3.4,g=f*(1200/960),w=.85+g/2;if(i.interior){const B=new no().load("/emy-world-3d/"+i.interior);B.colorSpace=Me;const tt=new v(new Te(f,g),new ke({map:B,toneMapped:!1}));tt.position.set(0,w,-fn/2+.19),t.add(tt);const $=Pe(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([Et,Ct,Kt,Qt])=>{const it=new v(new Q(Kt,Qt,.14),$);it.position.set(Et,w+Ct,-fn/2+.22),t.add(it)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Et])=>{const Ct=new v(new Q(.18,g+.36,.14),$);Ct.position.set(Et,w,-fn/2+.22),t.add(Ct)});const pt=new v(new Q(.7,.34,.05),Pe(2761504));pt.position.set(f/2+.9,1.9,-fn/2+.18),t.add(pt)}t.add(ka(-6.4,-4.6,fM())),t.add(ka(-6.4,-1.2,pM())),t.add(ka(6.4,-4.6,mM())),t.add(ka(6.4,-1.2,gM())),t.add(am(-5.2,3.4,4871520,.5)),t.add(am(5.2,3.4,5917244,-.5));const p=new Zt;p.position.set(0,0,1.6);const m=new v(new Q(1.4,.35,3),Pe(9073488));m.position.y=.18,p.add(m);const y=new v(new Q(1.15,.85,2.7),Pe(12163683));y.position.y=.78,p.add(y);const M=new v(new Q(1.2,.16,2.78),Pe(10256204));M.position.y=1.28,p.add(M);for(let B=0;B<3;B++){const tt=new v(new Q(1.2,.09,.14),Pe(14203e3));tt.position.set(0,.95,-.9+B*.9),p.add(tt)}t.add(p);const T=new Zt;T.position.set(0,0,-5.8);const U=new v(new ot(.55,.65,1.1,12),Pe(14208438));U.position.y=.55,T.add(U);const D=new v(new Vt(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Pe(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));D.position.y=1.55,D.rotation.x=Math.PI,D.scale.set(1,1.15,.8),T.add(D),t.add(T);const I=Pe(3813416,{metalness:.5,roughness:.5}),k=Pe(8003368);for(let B=0;B<5;B++){const tt=new v(new ot(.05,.06,.95,8),I);tt.position.set(-3.2+B*1.6,.47,-4.3),t.add(tt);const $=new v(new Vt(.08,8,6),Pe(13214812,{metalness:.6,roughness:.4}));if($.position.set(-3.2+B*1.6,.98,-4.3),t.add($),B<4){const pt=new v(new ot(.03,.03,1.6,6),k);pt.rotation.z=Math.PI/2,pt.position.set(-3.2+B*1.6+.8,.86,-4.3),t.add(pt)}}[-1,1].forEach(B=>{const tt=new Zt;tt.position.set(B*7.4,0,5.6);const $=new v(new Q(.6,.14,2.4),Pe(7031344));$.position.y=.46,tt.add($),[-.9,.9].forEach(pt=>{const Et=new v(new Q(.5,.44,.16),Pe(4862752));Et.position.set(0,.22,pt),tt.add(Et)}),t.add(tt)});const et=new mh(16771532,6969930,1.15);t.add(et),[-5.2,0,5.2].forEach(B=>{const tt=new pn(16769720,26,20,2);tt.position.set(0,_n-.9,B),t.add(tt);const $=new v(new ot(.42,.3,.16,12),Pe(3813416));$.position.set(0,_n-.62,B),t.add($);const pt=new v(new Vt(.16,10,8),Pe(16773328,{emissive:16767392,emissiveIntensity:1.8}));pt.position.set(0,_n-.78,B),t.add(pt)});const x=new Vp(16770752,40,12,.62,.7,1.6);x.position.set(0,_n-.7,-4.6),x.target.position.set(0,w,-fn/2),t.add(x),t.add(x.target);const E=new Vp(16768160,34,10,.5,.75,1.6);E.position.set(0,_n-.8,-3.6),E.target.position.set(0,1.5,-5.8),t.add(E),t.add(E.target);const F=new Zt;F.position.set(0,0,-4);const z=new v(new Un(1,.07,8,26),Pe(16767370,{emissive:16767370,emissiveIntensity:.5}));z.rotation.x=-Math.PI/2,z.position.y=.05,F.add(z),t.add(F);let G=0;const j=B=>{G+=B,z.scale.setScalar(1+Math.sin(G*3)*.04),D.rotation.y=Math.sin(G*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:fn/2-1.2,r:1.6},update:j}}const vM={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function me(i,t={}){return new le({color:i,roughness:.9,metalness:0,...t})}let _s=null;function xM(){if(_s)return _s;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return _s=new an(i),_s.colorSpace=Me,_s.wrapS=_s.wrapT=Ke,_s.repeat.set(5,12),_s}let vs=null;function wM(){if(vs)return vs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return vs=new an(i),vs.colorSpace=Me,vs.wrapS=vs.wrapT=Ke,vs.repeat.set(4,14),vs}let xs=null;function yM(){if(xs)return xs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return xs=new an(i),xs.colorSpace=Me,xs.wrapS=xs.wrapT=Ke,xs.repeat.set(4,14),xs}let ws=null;function MM(){if(ws)return ws;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return ws=new an(i),ws.colorSpace=Me,ws.wrapS=ws.wrapT=Ke,ws.repeat.set(1,6),ws}function SM(i){if(i.id==="gem")return _M(i);const t=new lh;t.background=new ae(2365478),t.fog=new Qr(2365478,26,48);const e=vM[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new v(new Q(a,.2,c),me(5521978)),u=new v(new Q(2.4,.04,c-1),me(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new le({map:MM(),roughness:1})),t.add(u));const f=me(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([z,G,j,B,tt,$])=>{const pt=new v(new Q(B,tt,$),f);pt.position.set(z,G,j),t.add(pt)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([F,z])=>{const G=new v(new Q(a/2-g/2,l,.3),f);G.position.set(F,l/2,z),t.add(G)});const w=new v(new Q(g,.8,.3),f);if(w.position.set(0,l-.4,c/2),t.add(w),i.facade){const F=new no().load("/emy-world-3d/"+i.facade);F.colorSpace=Me,F.wrapS=F.wrapT=En;const z=5.8,G=z/.8,j=new v(new Te(z,G),new ke({map:F,toneMapped:!1}));j.position.set(0,G/2-.35,c/2+.2),j.rotation.y=Math.PI,t.add(j)}const p=new v(new Q(a,.2,c),me(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let F=0;F<5;F++){const z=new v(new Q(a,.22,.3),me(2760218));z.position.set(0,l-.16,-c/2+2.6+F*5.2),t.add(z)}[6,-2,-9].forEach(F=>{const z=new pn(16763274,7,14,2);z.position.set(0,l-.8,F),t.add(z)}),[-1,1].forEach(F=>{for(let z=0;z<9;z++){const G=new v(new Vt(.07,6,5),me(16767392,{emissive:16757575,emissiveIntensity:1.6}));G.position.set(F*(a/2-1.9),l-.7,-c/2+2+z*2.8),t.add(G)}})}if(i.interior){const F=new no().load("/emy-world-3d/"+i.interior);F.colorSpace=Me;const z=960/1200,G=a/l;o?(F.repeat.set(1,l/a*z),F.offset.set(0,.22)):s?(F.repeat.set(1,l/a*z),F.offset.set(0,.3)):n?(F.repeat.set(1,l/a*z),F.offset.set(0,.47)):G>z?(F.repeat.set(z/G,1),F.offset.set((1-z/G)/2,0)):(F.repeat.set(1,G/z),F.offset.set(0,(1-G/z)/2));const j=new v(new Te(a-.3,l-.2),new ke({map:F,toneMapped:!1}));j.position.set(0,(l-.2)/2,-c/2+.19),t.add(j)}const m=new v(new Te(6,1.7),new ke({map:og(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Et=new v(new Te(11,5.4),new ke({color:16773839}));Et.position.set(0,2.6,-c/2+.3),t.add(Et);const Ct=new v(new Q(11.8,6.2,.3),me(1774112));Ct.position.set(0,2.6,-c/2+.05),t.add(Ct)}const F=me(6039090),z=me(6958138),G=me(2756632),j=5,B=4,tt=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),$=me(2831696),pt=me(9068357);for(let Et=0;Et<j;Et++)for(const Ct of[-1,1])for(let Kt=0;Kt<B;Kt++){const Qt=Ct*(1.7+Kt*.92),it=-4.9+Et*1.5,Mt=.06+Et*.13,It=new Zt;It.position.set(Qt,Mt,it),t.add(It);const Nt=new v(new Q(.66,Mt+.06,.7),G);Nt.position.y=-(Mt+.06)/2+.02,It.add(Nt);const oe=new v(new Q(.64,.16,.6),F);oe.position.set(0,.3,.02),It.add(oe);const Yt=new v(new Q(.64,.62,.13),z);Yt.position.set(0,.6,-.24),Yt.rotation.x=-.14,It.add(Yt);const fe=new v(new Q(.5,.16,.14),F);fe.position.set(0,.92,-.28),fe.rotation.x=-.14,It.add(fe);for(const ge of[-1,1]){const ue=new v(new Q(.09,.12,.58),G);ue.position.set(ge*.365,.44,0),It.add(ue)}if(tt.has(`${Et}-${Ct>0?1:0}-${Kt}`)){const ge=new v(new Qn(.16,.22,3,10),$);ge.position.set(0,.62,-.06),ge.scale.set(1,1,.7),It.add(ge);const ue=new v(new Vt(.095,12,10),pt);ue.position.set(0,.94,-.08),It.add(ue);const R=new v(new Vt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),me(2759700));R.position.set(0,.95,-.09),It.add(R);for(const gt of[-1,1]){const st=new v(new Qn(.075,.22,3,8),$);st.position.set(gt*.1,.4,.2),st.rotation.x=Math.PI*.42,It.add(st)}}}}else if(r){h.material=new le({map:o?yM():s?wM():xM(),roughness:1});const F=me(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(j=>{[-1,1].forEach(B=>{const tt=j.z0-j.z1,$=new v(new Q(.4,l,tt),F);if($.position.set(B*j.x,l/2,(j.z0+j.z1)/2),t.add($),j.x>a/2-2.5){const pt=new v(new Q(.1,.5,tt-.4),me(o?9187130:s?3108730:12077119));pt.position.set(B*(j.x-.24),2.9,(j.z0+j.z1)/2),t.add(pt)}})});const G=new v(new Q(a,l,.4),F);if(G.position.set(0,l/2,-c/2-.1),t.add(G),n){const j=new Zt;j.position.set(-3.1,0,7.5);const B=new v(new Q(2.6,2.5,2.2),me(15786696));B.position.y=1.25,j.add(B);for(let Kt=0;Kt<5;Kt++){const Qt=new v(new Q(.5,2.5,2.22),me(Kt%2?12077119:15786696));Qt.position.set(-1.04+Kt*.52,1.25,0),j.add(Qt)}const tt=new v(new Q(2.8,.14,2.4),me(15258798));tt.position.y=1.05,j.add(tt);const $=new v(new Q(2.9,.12,1.1),me(12077119));$.position.set(0,2.7,1.5),$.rotation.x=-.22,j.add($),t.add(j);const pt=new Zt;pt.position.set(3.2,0,5.5);const Et=new v(new Q(1.8,.1,.5),me(9071172));Et.position.y=.45,pt.add(Et);const Ct=new v(new Q(1.8,.45,.1),me(9071172));Ct.position.set(0,.75,-.2),pt.add(Ct),[-.7,.7].forEach(Kt=>{const Qt=new v(new Q(.12,.45,.42),me(7032625));Qt.position.set(Kt,.22,0),pt.add(Qt)}),t.add(pt)}(s||o)&&([-2.6,2.6].forEach((j,B)=>{const tt=new Zt;tt.position.set(j,0,o?B?.4:3.8:B?4.6:8.4);const $=new v(new ot(.72,.72,.08,20),me(15127472));$.position.y=.74,tt.add($);const pt=new v(new ot(.07,.09,.74,8),me(4864556));pt.position.y=.37,tt.add(pt);const Et=new v(new ot(.34,.34,.06,12),me(3812900));Et.position.y=.03,tt.add(Et),[-1,1].forEach(Ct=>{const Kt=new v(new Q(.5,.06,.5),me(9071172));Kt.position.set(Ct*.95,.46,0),tt.add(Kt);const Qt=new v(new Q(.06,.5,.5),me(9071172));Qt.position.set(Ct*1.18,.72,0),tt.add(Qt);const it=new v(new Q(.44,.44,.06),me(7032625));it.position.set(Ct*.95,.22,0),tt.add(it)}),t.add(tt)}),[-1,1].forEach(j=>{const B=new v(new ot(.42,.32,.7,10),me(11037002));B.position.set(j*(a/2-1.6),.35,2.2),t.add(B);const tt=new v(new Vt(.55,10,8),me(4156218));tt.position.set(j*(a/2-1.6),1.05,2.2),t.add(tt)})),[8,1,-6].forEach(j=>{[-1,1].forEach(B=>{const tt=new v(new ot(.07,.09,3.2,8),me(3813414));tt.position.set(B*(a/2-.9),1.6,j),t.add(tt);const $=new v(new Vt(.16,10,8),me(16767392,{emissive:16757575,emissiveIntensity:1.4}));$.position.set(B*(a/2-.9),3.3,j),t.add($);const pt=new pn(16760954,5,11,2);pt.position.set(B*(a/2-.9),3.2,j),t.add(pt)})})}else if(e==="gallery"){for(let F=0;F<4;F++){const z=new v(new Q(1.6,1.1,1.6),me(15128248));z.position.set(-3.9+F*2.6,.55,-4.6),t.add(z);const G=new v(new Q(1.2,1.2,1.2),me(10475240,{transparent:!0,opacity:.35,roughness:.1}));G.position.set(-3.9+F*2.6,1.8,-4.6),t.add(G);const j=new v(new xc(.32,0),me(16767370,{emissive:6967840}));j.position.set(-3.9+F*2.6,1.8,-4.6),t.add(j)}[-1,1].forEach(F=>{const z=new v(new ot(.5,.55,l,10),me(15128248));z.position.set(F*(a/2-.8),l/2,2),t.add(z)})}else{const F=new v(new ot(1.4,1.4,.15,16),me(15128248));F.position.set(0,.9,-4.5),t.add(F);const z=new v(new ot(.16,.16,.9,8),me(7034176));z.position.set(0,.45,-4.5),t.add(z);const G=new v(new Q(5,2.4,.5),me(9136970));G.position.set(-5,1.2,-c/2+.5),t.add(G);const j=new v(new ts(2.4,20),me(14048384));j.rotation.x=-Math.PI/2,j.position.set(0,.02,-2.5),t.add(j)}const y=new Zt;y.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const M=new v(new Un(r?.9:1.2,r?.07:.09,8,24),me(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));M.rotation.x=-Math.PI/2,M.position.y=.06,y.add(M);const T=new v(new ts(r?.55:.75,20),me(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));T.rotation.x=-Math.PI/2,T.position.y=.03,y.add(T);const U=new pn(16763274,n?2.5:5,6,2);if(U.position.set(0,1.2,0),y.add(U),r){const F=new v(new ot(.02,.02,2.2,6),me(2761504));F.position.y=l-1.1,y.add(F);const z=new v(new qn(.5,.42,12,1,!0),me(9071162,{side:$e}));z.position.y=l-2.3,y.add(z);const G=new v(new Vt(.15,10,8),me(16769968,{emissive:16760944,emissiveIntensity:1.6}));G.position.y=l-2.45,y.add(G)}t.add(y);const D=new mh(16770756,4864564,1.25);t.add(D);const I=new pn(16763274,15,r?22:20,2);if(I.position.set(0,l-.6,r?6:1),t.add(I),!r){const F=new pn(16765600,12,16,2);F.position.set(0,l-1.4,c/2-3.2),t.add(F)}const k=new pn(11059455,40,20,2);k.position.set(0,3,-c/2+1.4),t.add(k);const et=new pn(16752320,24,18,2);et.position.set(-5,2.6,-4),t.add(et);let x=0;const E=F=>{x+=F,T.scale.setScalar(1+Math.sin(x*2.2)*.08),M.scale.setScalar(1+Math.sin(x*3)*.04),U.intensity=11+Math.sin(x*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:y.position.x,z:y.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:E}}const tc=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Kr=tc.length;let Ha=null;function cm(){if(Ha)return Ha;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ha=new an(i),Ha}function Xi(i,t={}){return new le({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function bM(i,t){const e=new Zt,n=Xi(t),s=Xi(new ae(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Xi(1781611),r=Xi(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new v(new ot(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new v(new Vt(.055,8,6),Xi(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,w=new v(new Q(.014,.3,.014),o);w.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(w)}const l=new v(new qn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new v(new Vt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new v(new ot(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new v(new Un(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new v(new ot(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new v(new ot(.078,.078,.06,14),Xi(8004624));r.position.y=.12,e.add(r);const a=new v(new ot(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new v(new ot(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new v(new ot(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new v(new ot(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new v(new Vt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new v(new ot(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new v(new ot(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new v(new Vt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Xi(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new v(new xc(.072,0),r),u=new N(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new v(new Qn(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new v(new Vt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new v(new qn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new v(new Un(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new v(new Q(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new v(new ot(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new v(new ot(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new v(new ot(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new v(new ts(.105,20),Xi(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new v(new Vt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new v(new ot(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new v(new ot(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new v(new Q(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new v(new Vt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new v(new Un(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new v(new ot(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new v(new ot(.155,.155,.012,16),Xi(16250086));r.position.y=.265,e.add(r);const a=new v(new Un(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new v(new ot(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new v(new ot(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new v(new Q(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let ys=null;function EM(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;ys=ys||new t,ys.state==="suspended"&&ys.resume();const e=ys.currentTime;[880,1320].forEach((n,s)=>{const o=ys.createOscillator(),r=ys.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(ys.destination),o.start(a),o.stop(a+.36)})}catch{}}function TM({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(w,p,m,y,M){const T=new Zt;T.position.set(p,m,y);const U=bM(w.kind,w.color);U.scale.setScalar(.75),T.add(U);const D=[];U.traverse(et=>{et.isMesh&&et.material&&et.material.emissiveIntensity!==void 0&&D.push(et.material)});const I=new Np(new qd({map:cm(),color:w.color,transparent:!0,blending:Go,depthWrite:!1,opacity:.32}));I.scale.setScalar(.8),I.position.y=.18,T.add(I),M.add(T);const k={def:w,group:T,glow:I,mats:D,baseY:m,phase:Math.random()*6.28,scene:M};return n.push(k),k}function c(w){w.scene.remove(w.group),w.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(w);p>=0&&n.splice(p,1)}function l(w,p,m){const y=[];for(let M=0;M<14;M++){const T=new Np(new qd({map:cm(),color:m,transparent:!0,blending:Go,depthWrite:!1,opacity:1})),U=Math.random()*Math.PI*2,D=.6+Math.random()*1.4;T.position.copy(p),T.scale.setScalar(.14+Math.random()*.1),T.userData.v=new N(Math.cos(U)*(.6+Math.random()),D,Math.sin(U)*(.6+Math.random())),w.add(T),y.push(T)}s.push({sprites:y,life:0})}function d(w){const p=w.group.position.clone();p.y+=.25;const m=w.scene,y=w.def.color;c(w),l(m,p,y),EM(e.size),e.has(w.def.id)||e.add(w.def.id),i&&i(w.def,e.size),e.size>=Kr&&!r&&(r=!0,t&&t())}function h(w,p){tc.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const y=p.places.get(m.street.near);if(!y)return;const M=y.entrance.x-y.center.x,T=y.entrance.z-y.center.z,U=Math.hypot(M,T)||1,D=M/U,I=T/U,k=y.entrance.x+D*2.6-I*m.street.side*3.4,et=y.entrance.z+I*2.6+D*m.street.side*3.4,x=(p.heightAt(k,et)||0)+.78;a(m,k,x,et,w)})}function u(w,p){tc.filter(m=>m.place===w).forEach(m=>{if(e.has(m.id)||n.some(U=>U.def.id===m.id))return;const y=p.bounds,M=m.side*Math.max(1.2,y.maxX-1.9),T=y.minZ+m.depth*(y.maxZ-y.minZ);a(m,M,.78,T,p.scene)})}function f(w,p,m){o+=w;for(let y=n.length-1;y>=0;y--){const M=n[y];if(!(M.scene===m))continue;M.group.position.y=M.baseY+Math.sin(o*1.7+M.phase)*.07,M.group.rotation.y+=w*.9;const U=.55+.45*Math.sin(o*2.4+M.phase);M.glow.scale.setScalar(.72+U*.3),M.glow.material.opacity=.22+U*.22;for(const k of M.mats)k.emissiveIntensity=.34+U*.42;const D=M.group.position.x-p.x,I=M.group.position.z-p.z;D*D+I*I<1.15*1.15&&d(M)}for(let y=s.length-1;y>=0;y--){const M=s[y];M.life+=w;const T=M.life/.85;for(const U of M.sprites)U.position.addScaledVector(U.userData.v,w),U.userData.v.y-=w*2.2,U.material.opacity=Math.max(0,1-T);if(T>=1){for(const U of M.sprites)U.parent&&U.parent.remove(U),U.material.dispose();s.splice(y,1)}}}function g(w){e.clear(),(w||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Kr}return{addStreet:h,addInterior:u,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return tc},live:n}}function AM(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new an(i);return n.colorSpace=Me,n.wrapS=n.wrapT=Ke,n.repeat.set(18,18),n}function RM(){const i=new Zt,t=new le({color:7031342,roughness:.85}),e=new le({color:14272676,roughness:.8}),n=new le({color:15918797,roughness:.95,side:$e,emissive:16767392,emissiveIntensity:.12}),s=new v(new Q(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new v(new qn(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const o=new v(new Q(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const g=new v(new Q(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const r=new v(new ot(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new v(new ot(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new v(new Cn,n),l=new Cn;l.setAttribute("position",new Qe([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new v(new Vt(.14,10,8),new le({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new v(new ot(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new pn(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function CM({scene:i,dockX:t,groundHeight:e=0}){const n=new v(new Te(300,340),new le({map:AM(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new le({color:12428926,roughness:1}),o=new v(new Q(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new le({color:8018490,roughness:.95}),a=new v(new Q(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let w=0;w<4;w++)[-1,1].forEach(p=>{const m=new v(new ot(.13,.13,1.6,7),r);m.position.set(t+1.5+w*4,e+.1,p*1.5),i.add(m)});const c=RM();c.visible=!1,i.add(c);const l=new Jm([new N(t+8,0,0),new N(t+26,0,6),new N(t+48,0,-18),new N(t+40,0,-52),new N(t+10,0,-46),new N(t+2,0,-8),new N(t+8,0,0)]);let d=0,h=!1;const u=42,f=new N,g=new N;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(w,p,m){if(!h)return null;d=Math.min(1,d+w/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const y=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=y,c.rotation.z=Math.sin(performance.now()/1400)*.012;const M=new N(Math.sin(y),0,Math.cos(y)),T=c.position.y+.56;return p.position.set(f.x+M.x*.6,T,f.z+M.z*.6),p.rotation.y=y,m&&(m.position.set(f.x-M.x*1.1+M.z*.5,T,f.z-M.z*1.1-M.x*.5),m.rotation.y=y),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const je=i=>document.getElementById(i),ag="emyworld3d.save.v1",Zi=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),de={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Br=!1;const Jo=je("game"),Ni=new ey({canvas:Jo,antialias:!0,powerPreference:"high-performance"});Ni.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ni.setSize(window.innerWidth,window.innerHeight);Ni.outputColorSpace=Me;Ni.toneMapping=vm;Ni.toneMappingExposure=1.12;Ni.shadowMap.enabled=!0;Ni.shadowMap.type=gm;const Xn=new Wn(58,window.innerWidth/window.innerHeight,.1,500),Ze=new lh;Ze.background=new ae(16238224);Ze.fog=new Qr(16238224,110,420);const Wr=new N(-.62,.3,-.72).normalize(),cg=new v(new Vt(320,32,20),new Li({side:Yn,depthWrite:!1,uniforms:{top:{value:new ae(3878758)},mid:{value:new ae(13197662)},low:{value:new ae(16758906)},bot:{value:new ae(16769200)},sunDir:{value:Wr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Ze.add(cg);const uc=new v(new ts(7,32),new ke({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),fc=new v(new ts(15,32),new ke({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Go}));uc.renderOrder=-2;fc.renderOrder=-3;Ze.add(fc);Ze.add(uc);const PM=new mh(16769725,11044703,1.75);Ze.add(PM);const Fn=new _h(16761466,2.4);Fn.position.copy(Wr).multiplyScalar(90);Fn.castShadow=!0;Fn.shadow.mapSize.set(1024,1024);Fn.shadow.camera.left=-42;Fn.shadow.camera.right=42;Fn.shadow.camera.top=42;Fn.shadow.camera.bottom=-42;Fn.shadow.camera.near=1;Fn.shadow.camera.far=220;Fn.shadow.bias=-8e-4;Fn.shadow.normalBias=.04;Ze.add(Fn);Ze.add(Fn.target);const lg=new _h(10467040,.5);lg.position.set(30,18,40);Ze.add(lg);const dg=new _h(16760970,.95);dg.position.set(34,26,88);Ze.add(dg);const Yd=new Zt,IM=new ke({color:8215122,fog:!0}),lm=new ke({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new v(new Q(s,n,s),i%3===0?lm:IM);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Yd.add(o),i%7===0){const r=new v(new ot(.9,1.5,n+14,8),lm);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Yd.add(r)}}Ze.add(Yd);const on=lM(Ze),oo=TM({onPick:(i,t)=>{de.found.push(i.id),Is(),ti(),es(`وجدت ${i.name} — ${Zi(t)} من ${Zi(Kr)}`,3e3)},onAllFound:()=>{de.unlockedRide=!0,ti(),es("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Mh(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Mh(Ze);await Promise.race([on.ready,new Promise(i=>setTimeout(i,5e3))]);oo.addStreet(Ze,on);let $d=-1/0;on.places.forEach(i=>{$d=Math.max($d,i.center.x)});const Zr=CM({scene:Ze,dockX:$d+18}),Ot=rg({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),pe=rg({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Ze.add(Ot.root);Ze.add(pe.root);Mh(Ot.root);Mh(pe.root);const pc=Math.PI/2,Ci=new N(-20,.06,0);Ot.root.position.copy(Ci);Ot.root.rotation.y=pc;pe.root.position.set(Ci.x+1.2,.12,Ci.z+1.6);const to=new Zt,bc=new v(new Un(1.6,.1,8,30),new ke({color:16767370,transparent:!0,opacity:.95}));bc.rotation.x=-Math.PI/2;bc.position.y=.16;const Sh=new v(new ot(.8,.8,8,14,1,!0),new ke({color:16767370,transparent:!0,opacity:.14,side:$e,depthWrite:!1}));Sh.position.y=4;to.add(bc,Sh);Ze.add(to);const ye={yaw:pc+Math.PI,pitch:.33,dist:10.5},ln=new N(Ci.x,1.2,Ci.z);let hg=-10,Ho="third";const pi=new URLSearchParams(location.search);if(pi.has("px")){const i=parseFloat(pi.get("px")),t=parseFloat(pi.get("pz")),e=on.heightAt(i,t);Ot.root.position.set(i,e,t),pe.root.position.set(i+1.3,e,t+1.7),ye.yaw=parseFloat(pi.get("yaw")||"0"),ye.pitch=parseFloat(pi.get("pitch")||"0.33"),ye.dist=parseFloat(pi.get("dist")||"10.5"),ln.set(i,1.2,t),pi.has("pyaw")&&(Ot.root.rotation.y=parseFloat(pi.get("pyaw")))}const dm=pi.has("pyaw")?parseFloat(pi.get("pyaw")):null;function nd(i){for(const t of on.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const Va={x:-14.45,z:-28.2},LM={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-1.2,1.5,-12],target:[-7.4,1.1,-10]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.55,1.6,-9.55],target:[-1.6,1.05,-7.2]},bathroom_in:{pos:[.35,1.55,-7.35],target:[-2.2,1.2,-9.5]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[3,1.7,-.2],target:[7.3,3.2,-6.2]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.2,5.6,-7.9],target:[-3,5,-13.4]}};window.__views=Object.fromEntries(Object.entries(LM).map(([i,t])=>[i,{pos:[t.pos[0]+Va.x,t.pos[1],t.pos[2]+Va.z],target:[t.target[0]+Va.x,t.target[1],t.target[2]+Va.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function DM(i){if(window.__freeCam){const r=window.__freeCam;Xn.position.set(r.pos[0],r.pos[1],r.pos[2]),Xn.lookAt(r.target[0],r.target[1],r.target[2]),Ot.root.visible=!1,pe.root.visible=!1;return}if(Ho==="first"){const r=Ot.root.position.clone();r.y+=1.62;const a=new N(Math.sin(Ot.root.rotation.y),0,Math.cos(Ot.root.rotation.y));r.addScaledVector(a,.14),Xn.position.copy(r);const c=new N(-Math.sin(ye.yaw)*Math.cos(ye.pitch),-Math.sin(ye.pitch),-Math.cos(ye.yaw)*Math.cos(ye.pitch));Xn.lookAt(r.clone().add(c)),Ot.root.visible=!1;return}Ot.root.visible=!0;const t=(on.interiors||[]).find(r=>ln.x>r.minX&&ln.x<r.maxX&&ln.z>r.minZ&&ln.z<r.maxZ),e=t?Math.min(ye.dist,4.4):ye.dist,n=new N(Math.sin(ye.yaw)*Math.cos(ye.pitch),Math.sin(ye.pitch),Math.cos(ye.yaw)*Math.cos(ye.pitch)).multiplyScalar(e);let s=ln.clone().add(n);if(io==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=ln.clone().add(r.clone().multiplyScalar(e*c));if(nd(l))break;a=l}a?s=a:(s=ln.clone().add(r.clone().multiplyScalar(e*.22)),s.y=ln.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Ki.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Ki.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),io==="interior"&&xi){const r=xi.bounds,a=Ki.clamp(s.x,r.minX+.4,r.maxX-.4),c=Ki.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(nd(s)){const r=s.clone().sub(ln),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=ln.clone().add(r.clone().multiplyScalar(c));if(!nd(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);Xn.position.lerp(s,o),Xn.lookAt(ln)}const ji={x:0,y:0,active:!1},mi=new Set,Vo=je("joyBase"),UM=je("joyKnob");let mc=null,Kd={x:0,y:0};const Fr=46;function ug(i,t){UM.style.transform=`translate(${i}px, ${t}px)`}Vo.addEventListener("pointerdown",i=>{mc=i.pointerId;const t=Vo.getBoundingClientRect();Kd={x:t.left+t.width/2,y:t.top+t.height/2},Vo.setPointerCapture(i.pointerId),pg(i),i.preventDefault()});Vo.addEventListener("pointermove",i=>{i.pointerId===mc&&pg(i)});function fg(i){i.pointerId===mc&&(mc=null,ji.x=0,ji.y=0,ji.active=!1,ug(0,0))}Vo.addEventListener("pointerup",fg);Vo.addEventListener("pointercancel",fg);function pg(i){let t=i.clientX-Kd.x,e=i.clientY-Kd.y;const n=Math.hypot(t,e);n>Fr&&(t=t/n*Fr,e=e/n*Fr),ug(t,e),ji.x=t/Fr,ji.y=-e/Fr,ji.active=!0}let Jr=null,ec={x:0,y:0};Jo.addEventListener("pointerdown",i=>{Jr=i.pointerId,ec={x:i.clientX,y:i.clientY},Jo.setPointerCapture(i.pointerId)});Jo.addEventListener("pointermove",i=>{if(i.pointerId!==Jr)return;const t=i.clientX-ec.x,e=i.clientY-ec.y;ec={x:i.clientX,y:i.clientY},ye.yaw-=t*.006,ye.pitch=Ki.clamp(ye.pitch+e*.004,.08,1),hg=performance.now()/1e3});Jo.addEventListener("pointerup",i=>{i.pointerId===Jr&&(Jr=null)});Jo.addEventListener("pointercancel",()=>{Jr=null});window.addEventListener("keydown",i=>mi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>mi.delete(i.key.toLowerCase()));function NM(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let hm=null;function es(i,t=3600){const e=je("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(hm),hm=setTimeout(()=>e.classList.add("hidden"),t)}function Is(){je("coins").textContent=Zi(de.coins),je("stops").textContent=`محطة ${Zi(de.stopsDone)} / ١٣`;const i=de.love>=15?3:de.love>=10?2:de.love>=5?1:0;je("love").textContent=`القرب: ${Ri.loveTiers[i]}`,je("found").textContent=`${Zi(de.found.length)} / ${Zi(Kr)}`}function Rs(i,t){const e=je("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function ti(){if(Br)try{localStorage.setItem(ag,JSON.stringify({v:1,coins:de.coins,love:de.love,stopsDone:de.stopsDone,visited:de.visited,found:de.found,x:Ot.root.position.x,z:Ot.root.position.z,inside:de.inside,cam:Ho,introSeen:de.introSeen,savedAt:Date.now()}))}catch{}}function FM(){try{const i=localStorage.getItem(ag);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function OM(i){de.coins=i.coins||0,de.love=i.love||0,de.stopsDone=i.stopsDone||0,de.visited=Array.isArray(i.visited)?i.visited.slice():[],de.found=Array.isArray(i.found)?i.found.slice():[],oo.setFound(de.found),de.introSeen=!!i.introSeen,i.cam&&gg(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Ot.root.position.set(i.x,on.heightAt(i.x,i.z),i.z),pe.root.position.set(i.x+1.2,on.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),ln.set(i.x,1.2,i.z)),Is(),i.inside&&wh(i.inside)&&Eh(i.inside,!0)}function BM(){de.coins=0,de.love=0,de.stopsDone=0,de.visited=[],de.found=[],oo.setFound([]),Ot.root.position.copy(Ci),pe.root.position.set(Ci.x+1.2,.12,Ci.z+1.6),ln.set(Ci.x,1.2,Ci.z),Ot.root.rotation.y=pc,ye.yaw=pc+Math.PI,Is()}function um({title:i,lines:t=[],buttons:e=[]}){je("ovTitle").textContent=i;const n=je("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=je("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),je("overlay").classList.remove("hidden")}function Ga(){je("overlay").classList.add("hidden")}function zM(){const i=je("placesList");i.innerHTML="";let t=null,e=null;if(de.inside)t=de.inside,e="in";else{let s=1/0;As.forEach(o=>{const r=on.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Ot.root.position.x,r.entrance.z-Ot.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(As.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(de.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Zi(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{je("placesPanel").classList.add("hidden"),de.inside&&Ec(!0);const l=on.places.get(s.id);Ot.root.position.set(l.entrance.x,on.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),pe.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),ln.set(l.entrance.x,1.2,l.entrance.z),bh(l,l.entrance.x,l.entrance.z),es(s.blurb,5200),ti()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}je("placesBtn").onclick=()=>{je("placesPanel").classList.remove("hidden"),zM()};je("closePlaces").onclick=()=>je("placesPanel").classList.add("hidden");const id=new Map;let xi=null,io="street";function bh(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Ot.root.rotation.y=Math.atan2(n,s),ye.yaw=Math.atan2(-n,-s))}function Eh(i,t=!1){const e=wh(i);if(!e)return;if(!id.has(i)){const s=SM(e);oo.addInterior(i,s),id.set(i,s)}const n=id.get(i);xi=n,io="interior",de.inside=i,Ze.remove(Ot.root),Ze.remove(pe.root),Ze.remove(to),n.scene.add(Ot.root),n.scene.add(pe.root),Ot.root.position.set(0,0,1.6),Ot.root.rotation.y=Math.PI,pe.root.position.set(1.7,0,2.7),ln.set(0,1.6,1.6),ye.dist=n.camDist||11,ye.yaw=0,ye.pitch=.33,je("exitBtn").classList.remove("hidden"),Rs(null),t||es(e.blurb,4200),ti()}function Ec(i=!1){const t=de.inside;if(!t)return;const e=on.places.get(t);xi.scene.remove(Ot.root),xi.scene.remove(pe.root),Ze.add(Ot.root),Ze.add(pe.root),Ze.add(to),Ot.root.position.set(e.entrance.x,on.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),pe.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),ln.set(e.entrance.x,1.2,e.entrance.z),bh(e,e.entrance.x,e.entrance.z+2.2),ye.dist=11,io="street",de.inside=null,xi=null,je("exitBtn").classList.add("hidden"),Rs(null),i||ti()}je("exitBtn").onclick=()=>Ec(!1);function mg(){Zr.active||(io==="interior"&&Ec(!0),Zr.start(),ye.yaw=-Math.PI/2,ye.pitch=.26,ye.dist=9.5,es("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function kM(){const i=on.places.get("nile");i&&(Ot.root.position.set(i.entrance.x,on.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),pe.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),ln.set(i.entrance.x,1.2,i.entrance.z),bh(i,i.entrance.x,i.entrance.z+2.2),ye.dist=11,es("وصلنا المرسى تاني",3600),ti())}function gg(i,t){Ho=i==="first"?"first":"third",Ot.root.visible=Ho==="third",je("camBtn").textContent=Ho==="third"?"أول شخص":"خلف الشخص",t||ti()}je("camBtn").onclick=()=>gg(Ho==="third"?"first":"third",!1);function HM(){return Gy.find(i=>!de.visited.includes(i.id))||null}function VM(i){if(de.visited.includes(i.id))return;de.visited.push(i.id),de.stopsDone=de.visited.length,de.coins+=5,Is();const t=13-de.stopsDone;es(`محطة ${Zi(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Zi(t)}`:" · خلصت الجولة!"}`,4200),ti()}const Ss=new N;let fm=0,Wa=0,sd=0;function _g(){let i=ji.x,t=ji.y,e=Math.hypot(i,t);return e<.12&&(i=(mi.has("d")||mi.has("arrowright")?1:0)-(mi.has("a")||mi.has("arrowleft")?1:0),t=(mi.has("w")||mi.has("arrowup")?1:0)-(mi.has("s")||mi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Xr(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function nc(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,NM(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Xr(i.root.rotation.y,r,Math.min(1,n*12))}function GM(i){const{ix:t,iy:e,mag:n}=_g(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new N(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw)),u=new N(Math.cos(ye.yaw),0,-Math.sin(ye.yaw));Ss.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||mi.has("shift");const f=o?5.2:2.3;nc(Ot,Ss,f,i,on.colliders,on.heightAt),Ot.play(o?"run":"walk"),Ot.mixer.timeScale=Ki.clamp(f/(o?3.23:1.6),.7,1.9),sd+=f*i,performance.now()/1e3-hg>1.1&&(ye.yaw=Xr(ye.yaw,Ot.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new N(-Ss.x,0,-Ss.z).multiplyScalar(.35),w=new N(Ss.z,0,-Ss.x).multiplyScalar(.5),p=Ot.root.position.clone().add(g).add(w),m=p.clone().sub(pe.root.position);m.y=0;const y=m.length();if(y>14)pe.root.position.set(p.x,Ot.root.position.y,p.z),pe.play("idle");else if(y>.35){const M=m.normalize(),T=Math.min(f*1.15,6.2);nc(pe,M,T,i,on.colliders,on.heightAt),pe.play(o?"run":"walk"),pe.mixer.timeScale=pe.current==="run"?1.05:.95+Math.min(n,1)*.35}else pe.play("idle"),pe.root.rotation.y=Xr(pe.root.rotation.y,Ot.root.rotation.y,Math.min(1,i*4));Wa+=i,Wa>17&&(Wa=0,es(Ri.emyLines[fm%Ri.emyLines.length],4200),fm+=1)}else{Ot.play("idle");const l=new N(Math.sin(Ot.root.rotation.y),0,Math.cos(Ot.root.rotation.y)),d=Ot.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new N(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(pe.root.position);h.y=0;const u=h.length();if(u>8)pe.root.position.set(d.x,Ot.root.position.y,d.z),pe.root.rotation.y=Ot.root.rotation.y,pe.play("idle");else if(u>.26){const f=h.normalize();nc(pe,f,1.9,i,on.colliders,on.heightAt),pe.play("walk"),pe.mixer.timeScale=1.15}else pe.play("idle"),pe.root.rotation.y=Xr(pe.root.rotation.y,Ot.root.rotation.y,Math.min(1,i*4));Wa=0}ln.lerp(new N(Ot.root.position.x,Ot.root.position.y+1.25,Ot.root.position.z),Math.min(1,i*8));const r=HM();if(r){const l=on.places.get(r.id);to.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(sd*1.6)*.06;bc.scale.setScalar(d),Sh.material.opacity=.1+Math.sin(sd*1.6)*.03,to.visible=!0}else to.visible=!1;let a=null,c=1e9;for(const l of As){const d=on.places.get(l.id),h=Math.hypot(d.entrance.x-Ot.root.position.x,d.entrance.z-Ot.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&VM(a.place),a.place.id==="villa"?Rs(null):Rs(a.place.enterLabel,()=>Eh(a.place.id))):Rs(null),oo.update(i,Ot.root.position,Ze),on.update(i)}function WM(i){const{ix:t,iy:e,mag:n}=_g();if(n>.12){const c=t/n,l=e/n,d=new N(-Math.sin(ye.yaw),0,-Math.cos(ye.yaw)),h=new N(Math.cos(ye.yaw),0,-Math.sin(ye.yaw));Ss.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=Ot.root.position.clone();nc(Ot,Ss,u,i,[],()=>0);const g=xi.bounds;Ot.root.position.x=Ki.clamp(Ot.root.position.x,g.minX,g.maxX),Ot.root.position.z=Ki.clamp(Ot.root.position.z,g.minZ,g.maxZ-1.6),Ot.play("walk"),Ot.mixer.timeScale=Ki.clamp(u/1.6,.7,1.9);const w=f.clone().sub(pe.root.position);if(w.y=0,w.length()>.5){const p=w.normalize();pe.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),pe.root.rotation.y=Xr(pe.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),pe.play("walk")}else pe.play("idle")}else Ot.play("idle"),pe.play("idle");ln.lerp(new N(Ot.root.position.x,Ot.root.position.y+1.15,Ot.root.position.z),Math.min(1,i*8));const o=xi.hotspot,r=Math.hypot(Ot.root.position.x-o.x,Ot.root.position.z-o.z),a=wh(de.inside);r<o.r+.8?de.inside==="nile"&&de.found.length>=Kr?Rs("اركب الفلوكة",()=>mg()):Rs(a.hotspotLabel,()=>{de.coins+=2,de.love+=1,Is(),es(`${a.hotspotLabel} — +٢ عملة`,3200),ti()}):Rs(Ri.exit,()=>Ec(!1)),oo.update(i,Ot.root.position,xi.scene),xi.update(i)}const XM=new Cy;let pm=!1;function vg(){const i=Math.min(XM.getDelta(),.05);if(Zr.active){const e=Zr.update(i,Ot.root,pe.root);ln.lerp(new N(Ot.root.position.x,Ot.root.position.y+1.15,Ot.root.position.z),Math.min(1,i*8)),Ot.play("idle"),pe.play("idle"),e&&e.done&&kM()}else io==="street"?GM(i):WM(i);dm!==null&&(Ot.root.rotation.y=dm),DM(i),Ot.mixer.update(i),pe.mixer.update(i);const t=Ot.root.position;Fn.position.copy(t).addScaledVector(Wr,90),Fn.target.position.copy(t),Fn.target.updateMatrixWorld(),cg.position.copy(Xn.position),fc.position.copy(Xn.position).addScaledVector(Wr,300),uc.position.copy(Xn.position).addScaledVector(Wr,300),fc.lookAt(Xn.position),uc.lookAt(Xn.position),Ni.render(io==="street"?Ze:xi.scene,Xn),pm||(pm=!0,je("loading").classList.add("hidden"),qM()),requestAnimationFrame(vg)}function qM(){if(pi.has("px")){Ga(),de.introSeen=!0,Br=!0,Is();return}const i=FM();i&&i.introSeen?um({title:Ri.resume,lines:[],buttons:[{label:Ri.resumeYes,cls:"primary",onClick:()=>{Ga(),Br=!0,OM(i)}},{label:Ri.resumeNo,cls:"ghost",onClick:()=>{Ga(),BM(),de.introSeen=!0,Br=!0,ti()}}]}):um({title:Ri.title,lines:Ri.intro,buttons:[{label:Ri.start,cls:"primary",onClick:()=>{Ga(),de.introSeen=!0,Br=!0,ti()}}]}),Is()}window.__dbg={player:Ot,emy:pe,cam:ye,camera:Xn,scene:Ze,renderer:Ni,input:ji,enterPlace:Eh,collectibles:oo,ride:Zr,startRide:mg,state:de,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{Xn.aspect=window.innerWidth/window.innerHeight,Xn.updateProjectionMatrix(),Ni.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&ti()});window.addEventListener("pagehide",ti);Is();vg();
