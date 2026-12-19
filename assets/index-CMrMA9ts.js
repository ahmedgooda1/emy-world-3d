(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hd="169",dg=0,p0=1,hg=2,Vp=1,Gp=2,Xi=3,As=0,Hn=1,en=2,Ss=0,Oo=1,Vo=2,m0=3,g0=4,ug=5,Zs=100,fg=101,pg=102,mg=103,gg=104,_g=200,vg=201,xg=202,yg=203,Zl=204,Jl=205,wg=206,Mg=207,Sg=208,bg=209,Eg=210,Tg=211,Ag=212,Rg=213,Cg=214,jl=0,Ql=1,td=2,Go=3,ed=4,nd=5,id=6,sd=7,Wp=0,Pg=1,Ig=2,bs=0,Lg=1,Dg=2,Ug=3,Xp=4,Ng=5,Fg=6,Og=7,qp=300,Wo=301,Xo=302,od=303,rd=304,uc=306,$e=1e3,Mn=1001,ad=1002,oi=1003,Bg=1004,ca=1005,gi=1006,rl=1007,js=1008,ji=1009,Yp=1010,$p=1011,Vr=1012,Vd=1013,to=1014,qi=1015,Jo=1016,Gd=1017,Wd=1018,qo=1020,Kp=35902,Zp=1021,Jp=1022,vi=1023,jp=1024,Qp=1025,Bo=1026,Yo=1027,tm=1028,Xd=1029,em=1030,qd=1031,Yd=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,cd=35840,ld=35841,dd=35842,hd=35843,ud=36196,fd=37492,pd=37496,md=37808,gd=37809,_d=37810,vd=37811,xd=37812,yd=37813,wd=37814,Md=37815,Sd=37816,bd=37817,Ed=37818,Td=37819,Ad=37820,Rd=37821,Xa=36492,Cd=36494,Pd=36495,nm=36283,Id=36284,Ld=36285,Dd=36286,zg=2200,kg=2201,Hg=2202,Qa=2300,Ud=2301,al=2302,Uo=2400,No=2401,tc=2402,$d=2500,Vg=2501,Gg=3200,Wg=3201,im=0,Xg=1,Ms="",be="srgb",Ps="srgb-linear",Kd="display-p3",fc="display-p3-linear",ec="linear",tn="srgb",nc="rec709",ic="p3",go=7680,_0=519,qg=512,Yg=513,$g=514,sm=515,Kg=516,Zg=517,Jg=518,jg=519,Nd=35044,v0="300 es",Yi=2e3,sc=2001;class io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let x0=1234567;const Nr=Math.PI/180,$o=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function wn(i,t,e){return Math.max(t,Math.min(e,i))}function Zd(i,t){return(i%t+t)%t}function Qg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function t1(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function e1(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function n1(i,t=1){return t-Math.abs(Zd(i,t*2)-t)}function i1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function s1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function o1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function r1(i,t){return i+Math.random()*(t-i)}function a1(i){return i*(.5-Math.random())}function c1(i){i!==void 0&&(x0=i);let t=x0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l1(i){return i*Nr}function d1(i){return i*$o}function h1(i){return(i&i-1)===0&&i!==0}function u1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function f1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p1(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),h=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $i={DEG2RAD:Nr,RAD2DEG:$o,generateUUID:Ai,clamp:wn,euclideanModulo:Zd,mapLinear:Qg,inverseLerp:t1,lerp:Fr,damp:e1,pingpong:n1,smoothstep:i1,smootherstep:s1,randInt:o1,randFloat:r1,randFloatSpread:a1,seededRandom:c1,degToRad:l1,radToDeg:d1,isPowerOfTwo:h1,ceilPowerOfTwo:u1,floorPowerOfTwo:f1,setQuaternionFromProperEuler:p1,normalize:Be,denormalize:_i};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],w=s[1],M=s[4],A=s[7],L=s[2],I=s[5],P=s[8];return o[0]=r*v+a*w+c*L,o[3]=r*p+a*M+c*I,o[6]=r*m+a*A+c*P,o[1]=l*v+d*w+u*L,o[4]=l*p+d*M+u*I,o[7]=l*m+d*A+u*P,o[2]=h*v+f*w+g*L,o[5]=h*p+f*M+g*I,o[8]=h*m+f*A+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,h=a*c-d*o,f=l*o-r*c,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*r)*v,t[3]=h*v,t[4]=(d*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cl=new ye;function om(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m1(){const i=Gr("canvas");return i.style.display="block",i}const y0={};function qa(i){i in y0||(y0[i]=!0,console.warn(i))}function g1(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function _1(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function v1(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const w0=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),M0=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wr={[Ps]:{transfer:ec,primaries:nc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[be]:{transfer:tn,primaries:nc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[fc]:{transfer:ec,primaries:ic,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(M0),fromReference:i=>i.applyMatrix3(w0)},[Kd]:{transfer:tn,primaries:ic,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(M0),fromReference:i=>i.applyMatrix3(w0).convertLinearToSRGB()}},x1=new Set([Ps,fc]),Ue={enabled:!0,_workingColorSpace:Ps,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!x1.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=wr[t].toReference,s=wr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return wr[i].primaries},getTransfer:function(i){return i===Ms?ec:wr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(wr[t].luminanceCoefficients)}};function zo(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ll(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _o;class y1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_o===void 0&&(_o=Gr("canvas")),_o.width=t.width,_o.height=t.height;const n=_o.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_o}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=zo(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zo(e[n]/255)*255):e[n]=zo(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let w1=0;class rm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(dl(s[r].image)):o.push(dl(s[r]))}else o=dl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?y1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let M1=0;class In extends io{constructor(t=In.DEFAULT_IMAGE,e=In.DEFAULT_MAPPING,n=Mn,s=Mn,o=gi,r=js,a=vi,c=ji,l=In.DEFAULT_ANISOTROPY,d=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Ai(),this.name="",this.source=new rm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case ad:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case ad:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=qp;In.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,A=(f+1)/2,L=(m+1)/2,I=(d+h)/4,P=(u+v)/4,z=(g+p)/4;return M>A&&M>L?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=I/n,o=P/n):A>L?A<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(A),n=I/s,o=z/s):L<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),n=P/o,s=z/o),this.set(n,s,o,e),this}let w=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-v)/w,this.z=(h-d)/w,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class S1 extends io{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new In(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new rm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends S1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class am extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class b1 extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const h=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||l!==f||d!==g){let p=1-a;const m=c*h+l*f+d*g+u*v,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const L=Math.sqrt(M),I=Math.atan2(L,m*w);p=Math.sin(p*I)/L,a=Math.sin(a*I)/L}const A=a*w;if(c=c*p+h*A,l=l*p+f*A,d=d*p+g*A,u=u*p+v*A,p===1-a){const L=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=L,l*=L,d*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],h=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*u+c*f-l*h,t[e+1]=c*g+d*h+l*u-a*f,t[e+2]=l*g+d*f+a*h-c*u,t[e+3]=d*g-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),h=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(S0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(S0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hl=new U,S0=new Zi;class $r{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,hi):hi.fromBufferAttribute(o,r),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),da.subVectors(this.max,Mr),vo.subVectors(t.a,Mr),xo.subVectors(t.b,Mr),yo.subVectors(t.c,Mr),os.subVectors(xo,vo),rs.subVectors(yo,xo),zs.subVectors(vo,yo);let e=[0,-os.z,os.y,0,-rs.z,rs.y,0,-zs.z,zs.y,os.z,0,-os.x,rs.z,0,-rs.x,zs.z,0,-zs.x,-os.y,os.x,0,-rs.y,rs.x,0,-zs.y,zs.x,0];return!ul(e,vo,xo,yo,da)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,vo,xo,yo,da))?!1:(ha.crossVectors(os,rs),e=[ha.x,ha.y,ha.z],ul(e,vo,xo,yo,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bi=[new U,new U,new U,new U,new U,new U,new U,new U],hi=new U,la=new $r,vo=new U,xo=new U,yo=new U,os=new U,rs=new U,zs=new U,Mr=new U,da=new U,ha=new U,ks=new U;function ul(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ks.fromArray(i,o);const a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=t.dot(ks),l=e.dot(ks),d=n.dot(ks);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const E1=new $r,Sr=new U,fl=new U;class Jd{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):E1.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);const e=Sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(fl)),this.expandByPoint(Sr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zi=new U,pl=new U,ua=new U,as=new U,ml=new U,fa=new U,gl=new U;class T1{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),as.copy(this.origin).sub(pl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ua),a=as.dot(this.direction),c=-as.dot(ua),l=as.lengthSq(),d=Math.abs(1-r*r);let u,h,f,g;if(d>0)if(u=r*c-a,h=r*a-c,g=o*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+r*h+2*a)+h*(r*u+h+2*c)+l}else h=o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h=-o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-r*o+a)),h=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(u=Math.max(0,-(r*o+a)),h=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l);else h=r>0?-o:o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pl).addScaledVector(ua,h),f}intersectSphere(t,e){zi.subVectors(t.center,this.origin);const n=zi.dot(this.direction),s=zi.dot(zi)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(o=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(o=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,o){ml.subVectors(e,t),fa.subVectors(n,t),gl.crossVectors(ml,fa);let r=this.direction.dot(gl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;as.subVectors(this.origin,t);const c=a*this.direction.dot(fa.crossVectors(as,fa));if(c<0)return null;const l=a*this.direction.dot(ml.cross(as));if(l<0||c+l>r)return null;const d=-a*as.dot(gl);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p)}set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wo.setFromMatrixColumn(t,0).length(),o=1/wo.setFromMatrixColumn(t,1).length(),r=1/wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=v+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=v-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=g*l-f,e[8]=h*l+v,e[1]=c*u,e[5]=v*l+h,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-h*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+v,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A1,t,R1)}lookAt(t,e,n){const s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),cs.crossVectors(n,Kn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),cs.crossVectors(n,Kn)),cs.normalize(),pa.crossVectors(Kn,cs),s[0]=cs.x,s[4]=pa.x,s[8]=Kn.x,s[1]=cs.y,s[5]=pa.y,s[9]=Kn.y,s[2]=cs.z,s[6]=pa.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],w=n[3],M=n[7],A=n[11],L=n[15],I=s[0],P=s[4],z=s[8],et=s[12],_=s[1],E=s[5],N=s[9],B=s[13],k=s[2],Z=s[6],O=s[10],tt=s[14],Y=s[3],ft=s[7],Et=s[11],Pt=s[15];return o[0]=r*I+a*_+c*k+l*Y,o[4]=r*P+a*E+c*Z+l*ft,o[8]=r*z+a*N+c*O+l*Et,o[12]=r*et+a*B+c*tt+l*Pt,o[1]=d*I+u*_+h*k+f*Y,o[5]=d*P+u*E+h*Z+f*ft,o[9]=d*z+u*N+h*O+f*Et,o[13]=d*et+u*B+h*tt+f*Pt,o[2]=g*I+v*_+p*k+m*Y,o[6]=g*P+v*E+p*Z+m*ft,o[10]=g*z+v*N+p*O+m*Et,o[14]=g*et+v*B+p*tt+m*Pt,o[3]=w*I+M*_+A*k+L*Y,o[7]=w*P+M*E+A*Z+L*ft,o[11]=w*z+M*N+A*O+L*Et,o[15]=w*et+M*B+A*tt+L*Pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*h+n*l*h+s*a*f-n*c*f)+v*(+e*c*f-e*l*h+o*r*h-s*r*f+s*l*d-o*c*d)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*u+e*a*h+s*r*u-n*r*h+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],w=u*p*l-v*h*l+v*c*f-a*p*f-u*c*m+a*h*m,M=g*h*l-d*p*l-g*c*f+r*p*f+d*c*m-r*h*m,A=d*v*l-g*u*l+g*a*f-r*v*f-d*a*m+r*u*m,L=g*u*c-d*v*c-g*a*h+r*v*h+d*a*p-r*u*p,I=e*w+n*M+s*A+o*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return t[0]=w*P,t[1]=(v*h*o-u*p*o-v*s*f+n*p*f+u*s*m-n*h*m)*P,t[2]=(a*p*o-v*c*o+v*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(u*c*o-a*h*o-u*s*l+n*h*l+a*s*f-n*c*f)*P,t[4]=M*P,t[5]=(d*p*o-g*h*o+g*s*f-e*p*f-d*s*m+e*h*m)*P,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*h*o-d*c*o+d*s*l-e*h*l-r*s*f+e*c*f)*P,t[8]=A*P,t[9]=(g*u*o-d*v*o-g*n*f+e*v*f+d*n*m-e*u*m)*P,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*f-e*a*f)*P,t[12]=L*P,t[13]=(d*v*s-g*u*s+g*n*h-e*v*h-d*n*p+e*u*p)*P,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*p-e*a*p)*P,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*h+e*a*h)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,h=o*l,f=o*d,g=o*u,v=r*d,p=r*u,m=a*u,w=c*l,M=c*d,A=c*u,L=n.x,I=n.y,P=n.z;return s[0]=(1-(v+m))*L,s[1]=(f+A)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(f-A)*I,s[5]=(1-(h+m))*I,s[6]=(p+w)*I,s[7]=0,s[8]=(g+M)*P,s[9]=(p-w)*P,s[10]=(1-(h+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=wo.set(s[0],s[1],s[2]).length();const r=wo.set(s[4],s[5],s[6]).length(),a=wo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const l=1/o,d=1/r,u=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=d,ui.elements[5]*=d,ui.elements[6]*=d,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Yi){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===Yi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===sc)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Yi){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),h=(e+t)*l,f=(n+s)*d;let g,v;if(a===Yi)g=(r+o)*u,v=-2*u;else if(a===sc)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wo=new U,ui=new ke,A1=new U(0,0,0),R1=new U(1,1,1),cs=new U,pa=new U,Kn=new U,b0=new ke,E0=new Zi;class Ri{constructor(t=0,e=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return b0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(b0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return E0.setFromEuler(this),this.setFromQuaternion(E0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class cm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let C1=0;const T0=new U,Mo=new Zi,ki=new ke,ma=new U,br=new U,P1=new U,I1=new Zi,A0=new U(1,0,0),R0=new U(0,1,0),C0=new U(0,0,1),P0={type:"added"},L1={type:"removed"},So={type:"childadded",child:null},_l={type:"childremoved",child:null};class fn extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const t=new U,e=new Ri,n=new Zi,s=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new ye}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(A0,t)}rotateY(t){return this.rotateOnAxis(R0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return T0.copy(t).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(A0,t)}translateY(t){return this.translateOnAxis(R0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(br,ma,this.up):ki.lookAt(ma,br,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(ki),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(P0),So.child=t,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L1),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(P0),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,P1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,I1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}fn.DEFAULT_UP=new U(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new U,Hi=new U,vl=new U,Vi=new U,bo=new U,Eo=new U,I0=new U,xl=new U,yl=new U,wl=new U,Ml=new Fe,Sl=new Fe,bl=new Fe;class si{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){fi.subVectors(s,e),Hi.subVectors(n,e),vl.subVectors(t,e);const r=fi.dot(fi),a=fi.dot(Hi),c=fi.dot(vl),l=Hi.dot(Hi),d=Hi.dot(vl),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const h=1/u,f=(l*c-a*d)*h,g=(r*d-a*c)*h;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Vi.x),c.addScaledVector(r,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ml,o.x),r.addScaledVector(Sl,o.y),r.addScaledVector(bl,o.z),r}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Hi.subVectors(t,e),fi.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),fi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return si.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;bo.subVectors(s,n),Eo.subVectors(o,n),xl.subVectors(t,n);const c=bo.dot(xl),l=Eo.dot(xl);if(c<=0&&l<=0)return e.copy(n);yl.subVectors(t,s);const d=bo.dot(yl),u=Eo.dot(yl);if(d>=0&&u<=d)return e.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(bo,r);wl.subVectors(t,o);const f=bo.dot(wl),g=Eo.dot(wl);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Eo,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return I0.subVectors(o,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(I0,a);const m=1/(p+v+h);return r=v*m,a=h*m,e.copy(n).addScaledVector(bo,r).addScaledVector(Eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ga={h:0,s:0,l:0};function El(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=Zd(t,1),e=wn(e,0,1),n=wn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=El(r,o,t+1/3),this.g=El(r,o,t),this.b=El(r,o,t-1/3)}return Ue.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}copyLinearToSRGB(t){return this.r=ll(t.r),this.g=ll(t.g),this.b=ll(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Ue.fromWorkingColorSpace(Cn.copy(this),t),Math.round(wn(Cn.r*255,0,255))*65536+Math.round(wn(Cn.g*255,0,255))*256+Math.round(wn(Cn.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Cn.copy(this),e);const n=Cn.r,s=Cn.g,o=Cn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=be){Ue.fromWorkingColorSpace(Cn.copy(this),t);const e=Cn.r,n=Cn.g,s=Cn.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(ga);const n=Fr(ls.h,ga.h,e),s=Fr(ls.s,ga.s,e),o=Fr(ls.l,ga.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new ce;ce.NAMES=lm;let D1=0;class jo extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Oo,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oo&&(n.blending=this.blending),this.side!==As&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==Zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Go&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==go&&(n.stencilFail=this.stencilFail),this.stencilZFail!==go&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==go&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends jo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dn=new U,_a=new kt;class ri{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nd,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),o=Be(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nd&&(t.usage=this.usage),t}}class dm extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hm extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ze extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}}let U1=0;const ni=new ke,Tl=new fn,To=new U,Zn=new $r,Er=new $r,xn=new U;class En extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(om(t)?hm:dm)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Ze(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Zn.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jd);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Zn.min,Er.min),Zn.expandByPoint(xn),xn.addVectors(Zn.max,Er.max),Zn.expandByPoint(xn)):(Zn.expandByPoint(Er.min),Zn.expandByPoint(Er.max))}Zn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)xn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)xn.fromBufferAttribute(a,l),c&&(To.fromBufferAttribute(t,l),xn.add(To)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new U,c[z]=new U;const l=new U,d=new U,u=new U,h=new kt,f=new kt,g=new kt,v=new U,p=new U;function m(z,et,_){l.fromBufferAttribute(n,z),d.fromBufferAttribute(n,et),u.fromBufferAttribute(n,_),h.fromBufferAttribute(o,z),f.fromBufferAttribute(o,et),g.fromBufferAttribute(o,_),d.sub(l),u.sub(l),f.sub(h),g.sub(h);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(E),a[z].add(v),a[et].add(v),a[_].add(v),c[z].add(p),c[et].add(p),c[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,et=w.length;z<et;++z){const _=w[z],E=_.start,N=_.count;for(let B=E,k=E+N;B<k;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new U,A=new U,L=new U,I=new U;function P(z){L.fromBufferAttribute(s,z),I.copy(L);const et=a[z];M.copy(et),M.sub(L.multiplyScalar(L.dot(et))).normalize(),A.crossVectors(I,et);const E=A.dot(c[z])<0?-1:1;r.setXYZW(z,M.x,M.y,M.z,E)}for(let z=0,et=w.length;z<et;++z){const _=w[z],E=_.start,N=_.count;for(let B=E,k=E+N;B<k;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new U,o=new U,r=new U,a=new U,c=new U,l=new U,d=new U,u=new U;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let m=0;m<d;m++)h[g++]=l[f++]}return new ri(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new En,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const L0=new ke,Hs=new T1,va=new Jd,D0=new U,xa=new U,ya=new U,wa=new U,Al=new U,Ma=new U,U0=new U,Sa=new U;class y extends fn{constructor(t=new En,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ma.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(Al.fromBufferAttribute(u,t),r?Ma.addScaledVector(Al,d):Ma.addScaledVector(Al.sub(e),d))}e.add(Ma)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(o),Hs.copy(t.ray).recast(t.near),!(va.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(va,D0)===null||Hs.origin.distanceToSquared(D0)>(t.far-t.near)**2))&&(L0.copy(o).invert(),Hs.copy(t.ray).applyMatrix4(L0),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let A=w,L=M;A<L;A+=3){const I=a.getX(A),P=a.getX(A+1),z=a.getX(A+2);s=ba(this,m,t,n,l,d,u,I,P,z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const w=a.getX(p),M=a.getX(p+1),A=a.getX(p+2);s=ba(this,r,t,n,l,d,u,w,M,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let A=w,L=M;A<L;A+=3){const I=A,P=A+1,z=A+2;s=ba(this,m,t,n,l,d,u,I,P,z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const w=p,M=p+1,A=p+2;s=ba(this,r,t,n,l,d,u,w,M,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function N1(i,t,e,n,s,o,r,a){let c;if(t.side===Hn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===As,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Sa);return l<e.near||l>e.far?null:{distance:l,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,xa),i.getVertexPosition(c,ya),i.getVertexPosition(l,wa);const d=N1(i,t,e,n,xa,ya,wa,U0);if(d){const u=new U;si.getBarycoord(U0,xa,ya,wa,u),s&&(d.uv=si.getInterpolatedAttribute(s,a,c,l,u,new kt)),o&&(d.uv1=si.getInterpolatedAttribute(o,a,c,l,u,new kt)),r&&(d.normal=si.getInterpolatedAttribute(r,a,c,l,u,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new U,materialIndex:0};si.getNormal(xa,ya,wa,h.normal),d.face=h,d.barycoord=u}return d}class j extends En{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(u,2));function g(v,p,m,w,M,A,L,I,P,z,et){const _=A/P,E=L/z,N=A/2,B=L/2,k=I/2,Z=P+1,O=z+1;let tt=0,Y=0;const ft=new U;for(let Et=0;Et<O;Et++){const Pt=Et*E-B;for(let Zt=0;Zt<Z;Zt++){const ne=Zt*_-N;ft[v]=ne*w,ft[p]=Pt*M,ft[m]=k,l.push(ft.x,ft.y,ft.z),ft[v]=0,ft[p]=0,ft[m]=I>0?1:-1,d.push(ft.x,ft.y,ft.z),u.push(Zt/P),u.push(1-Et/z),tt+=1}}for(let Et=0;Et<z;Et++)for(let Pt=0;Pt<P;Pt++){const Zt=h+Pt+Z*Et,ne=h+Pt+Z*(Et+1),it=h+(Pt+1)+Z*(Et+1),wt=h+(Pt+1)+Z*Et;c.push(Zt,ne,wt),c.push(ne,it,wt),Y+=6}a.addGroup(f,Y,et),f+=Y,h+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new j(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ko(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Bn(i){const t={};for(let e=0;e<i.length;e++){const n=Ko(i[e]);for(const s in n)t[s]=n[s]}return t}function F1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function um(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const fm={clone:Ko,merge:Bn};var O1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends jo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ko(t.uniforms),this.uniformsGroups=F1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class pm extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new U,N0=new kt,F0=new kt;class zn extends pm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,N0,F0),e.subVectors(F0,N0)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ao=-90,Ro=1;class z1 extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zn(Ao,Ro,t,e);s.layers=this.layers,this.add(s);const o=new zn(Ao,Ro,t,e);o.layers=this.layers,this.add(o);const r=new zn(Ao,Ro,t,e);r.layers=this.layers,this.add(r);const a=new zn(Ao,Ro,t,e);a.layers=this.layers,this.add(a);const c=new zn(Ao,Ro,t,e);c.layers=this.layers,this.add(c);const l=new zn(Ao,Ro,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mm extends In{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Wo,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class k1 extends Rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new j(5,5,5),o=new Ci({name:"CubemapFromEquirect",uniforms:Ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Ss});o.uniforms.tEquirect.value=e;const r=new y(s,o),a=e.minFilter;return e.minFilter===js&&(e.minFilter=gi),new z1(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Rl=new U,H1=new U,V1=new ye;class ys{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Rl.subVectors(n,e).cross(H1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||V1.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Jd,Ea=new U;class jd{constructor(t=new ys,e=new ys,n=new ys,s=new ys,o=new ys,r=new ys){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],w=s[13],M=s[14],A=s[15];if(n[0].setComponents(c-o,h-l,p-f,A-m).normalize(),n[1].setComponents(c+o,h+l,p+f,A+m).normalize(),n[2].setComponents(c+r,h+d,p+g,A+w).normalize(),n[3].setComponents(c-r,h-d,p-g,A-w).normalize(),n[4].setComponents(c-a,h-u,p-v,A-M).normalize(),e===Yi)n[5].setComponents(c+a,h+u,p+v,A+M).normalize();else if(e===sc)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gm(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function G1(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ae extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,h=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const w=m*h-r;for(let M=0;M<l;M++){const A=M*u-o;g.push(A,-w,0),v.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<a;w++){const M=w+l*m,A=w+l*(m+1),L=w+1+l*(m+1),I=w+1+l*m;f.push(M,A,I),f.push(A,L,I)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}var W1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X1=`#ifdef USE_ALPHAHASH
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
#endif`,q1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z1=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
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
#endif`,Q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,s_=`#ifdef USE_BUMPMAP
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,p_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`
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
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,V_=`struct PhysicalMaterial {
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
}`,G_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,t2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o2=`#ifdef USE_MORPHTARGETS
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
#endif`,r2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u2=`#ifdef USE_NORMALMAP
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
#endif`,f2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R2=`float getShadowMask() {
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
}`,C2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P2=`#ifdef USE_SKINNING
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
#endif`,I2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,D2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O2=`#ifdef USE_TRANSMISSION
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
#endif`,B2=`#ifdef USE_TRANSMISSION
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
#endif`,z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W2=`uniform sampler2D t2D;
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
}`,X2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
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
}`,Z2=`#if DEPTH_PACKING == 3200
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
}`,J2=`#define DISTANCE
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
}`,j2=`#define DISTANCE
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
}`,Q2=`varying vec3 vWorldDirection;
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
}`,vv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,xe={alphahash_fragment:W1,alphahash_pars_fragment:X1,alphamap_fragment:q1,alphamap_pars_fragment:Y1,alphatest_fragment:$1,alphatest_pars_fragment:K1,aomap_fragment:Z1,aomap_pars_fragment:J1,batching_pars_vertex:j1,batching_vertex:Q1,begin_vertex:t_,beginnormal_vertex:e_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:s_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:r_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:c_,color_fragment:l_,color_pars_fragment:d_,color_pars_vertex:h_,color_vertex:u_,common:f_,cube_uv_reflection_fragment:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:__,emissivemap_fragment:v_,emissivemap_pars_fragment:x_,colorspace_fragment:y_,colorspace_pars_fragment:w_,envmap_fragment:M_,envmap_common_pars_fragment:S_,envmap_pars_fragment:b_,envmap_pars_vertex:E_,envmap_physical_pars_fragment:F_,envmap_vertex:T_,fog_vertex:A_,fog_pars_vertex:R_,fog_fragment:C_,fog_pars_fragment:P_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:N_,lights_toon_fragment:O_,lights_toon_pars_fragment:B_,lights_phong_fragment:z_,lights_phong_pars_fragment:k_,lights_physical_fragment:H_,lights_physical_pars_fragment:V_,lights_fragment_begin:G_,lights_fragment_maps:W_,lights_fragment_end:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:$_,logdepthbuf_vertex:K_,map_fragment:Z_,map_pars_fragment:J_,map_particle_fragment:j_,map_particle_pars_fragment:Q_,metalnessmap_fragment:t2,metalnessmap_pars_fragment:e2,morphinstance_vertex:n2,morphcolor_vertex:i2,morphnormal_vertex:s2,morphtarget_pars_vertex:o2,morphtarget_vertex:r2,normal_fragment_begin:a2,normal_fragment_maps:c2,normal_pars_fragment:l2,normal_pars_vertex:d2,normal_vertex:h2,normalmap_pars_fragment:u2,clearcoat_normal_fragment_begin:f2,clearcoat_normal_fragment_maps:p2,clearcoat_pars_fragment:m2,iridescence_pars_fragment:g2,opaque_fragment:_2,packing:v2,premultiplied_alpha_fragment:x2,project_vertex:y2,dithering_fragment:w2,dithering_pars_fragment:M2,roughnessmap_fragment:S2,roughnessmap_pars_fragment:b2,shadowmap_pars_fragment:E2,shadowmap_pars_vertex:T2,shadowmap_vertex:A2,shadowmask_pars_fragment:R2,skinbase_vertex:C2,skinning_pars_vertex:P2,skinning_vertex:I2,skinnormal_vertex:L2,specularmap_fragment:D2,specularmap_pars_fragment:U2,tonemapping_fragment:N2,tonemapping_pars_fragment:F2,transmission_fragment:O2,transmission_pars_fragment:B2,uv_pars_fragment:z2,uv_pars_vertex:k2,uv_vertex:H2,worldpos_vertex:V2,background_vert:G2,background_frag:W2,backgroundCube_vert:X2,backgroundCube_frag:q2,cube_vert:Y2,cube_frag:$2,depth_vert:K2,depth_frag:Z2,distanceRGBA_vert:J2,distanceRGBA_frag:j2,equirect_vert:Q2,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:ov,meshlambert_frag:rv,meshmatcap_vert:av,meshmatcap_frag:cv,meshnormal_vert:lv,meshnormal_frag:dv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:_v,points_frag:vv,shadow_vert:xv,shadow_frag:yv,sprite_vert:wv,sprite_frag:Mv},Ft={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},bi={basic:{uniforms:Bn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Bn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Bn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Bn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Bn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Bn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Bn([Ft.points,Ft.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Bn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Bn([Ft.common,Ft.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Bn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Bn([Ft.sprite,Ft.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Bn([Ft.common,Ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Bn([Ft.lights,Ft.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};bi.physical={uniforms:Bn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Ta={r:0,b:0,g:0},Gs=new Ri,Sv=new ke;function bv(i,t,e,n,s,o,r){const a=new ce(0);let c=o===!0?0:1,l,d,u=null,h=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function v(w){let M=!1;const A=g(w);A===null?m(a,c):A&&A.isColor&&(m(A,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,M){const A=g(M);A&&(A.isCubeTexture||A.mapping===uc)?(d===void 0&&(d=new y(new j(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Ko(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Gs.copy(M.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Gs)),d.material.toneMapped=Ue.getTransfer(A.colorSpace)!==tn,(u!==A||h!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=A,h=A.version,f=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new y(new Ae(2,2),new Ci({name:"BackgroundMaterial",uniforms:Ko(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(A.colorSpace)!==tn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||h!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,h=A.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,M){w.getRGB(Ta,um(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:v,addToRenderList:p}}function Ev(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,r=!1;function a(_,E,N,B,k){let Z=!1;const O=u(B,N,E);o!==O&&(o=O,l(o.object)),Z=f(_,B,N,k),Z&&g(_,B,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,A(_,E,N,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,E,N){const B=N.wireframe===!0;let k=n[_.id];k===void 0&&(k={},n[_.id]=k);let Z=k[E.id];Z===void 0&&(Z={},k[E.id]=Z);let O=Z[B];return O===void 0&&(O=h(c()),Z[B]=O),O}function h(_){const E=[],N=[],B=[];for(let k=0;k<e;k++)E[k]=0,N[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,E,N,B){const k=o.attributes,Z=E.attributes;let O=0;const tt=N.getAttributes();for(const Y in tt)if(tt[Y].location>=0){const Et=k[Y];let Pt=Z[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Pt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Pt=_.instanceColor)),Et===void 0||Et.attribute!==Pt||Pt&&Et.data!==Pt.data)return!0;O++}return o.attributesNum!==O||o.index!==B}function g(_,E,N,B){const k={},Z=E.attributes;let O=0;const tt=N.getAttributes();for(const Y in tt)if(tt[Y].location>=0){let Et=Z[Y];Et===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Et=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Et=_.instanceColor));const Pt={};Pt.attribute=Et,Et&&Et.data&&(Pt.data=Et.data),k[Y]=Pt,O++}o.attributes=k,o.attributesNum=O,o.index=B}function v(){const _=o.newAttributes;for(let E=0,N=_.length;E<N;E++)_[E]=0}function p(_){m(_,0)}function m(_,E){const N=o.newAttributes,B=o.enabledAttributes,k=o.attributeDivisors;N[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),k[_]!==E&&(i.vertexAttribDivisor(_,E),k[_]=E)}function w(){const _=o.newAttributes,E=o.enabledAttributes;for(let N=0,B=E.length;N<B;N++)E[N]!==_[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function M(_,E,N,B,k,Z,O){O===!0?i.vertexAttribIPointer(_,E,N,k,Z):i.vertexAttribPointer(_,E,N,B,k,Z)}function A(_,E,N,B){v();const k=B.attributes,Z=N.getAttributes(),O=E.defaultAttributeValues;for(const tt in Z){const Y=Z[tt];if(Y.location>=0){let ft=k[tt];if(ft===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),ft!==void 0){const Et=ft.normalized,Pt=ft.itemSize,Zt=t.get(ft);if(Zt===void 0)continue;const ne=Zt.buffer,it=Zt.type,wt=Zt.bytesPerElement,Lt=it===i.INT||it===i.UNSIGNED_INT||ft.gpuType===Vd;if(ft.isInterleavedBufferAttribute){const Ot=ft.data,re=Ot.stride,Kt=ft.offset;if(Ot.isInstancedInterleavedBuffer){for(let pe=0;pe<Y.locationSize;pe++)m(Y.location+pe,Ot.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let pe=0;pe<Y.locationSize;pe++)p(Y.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let pe=0;pe<Y.locationSize;pe++)M(Y.location+pe,Pt/Y.locationSize,it,Et,re*wt,(Kt+Pt/Y.locationSize*pe)*wt,Lt)}else{if(ft.isInstancedBufferAttribute){for(let Ot=0;Ot<Y.locationSize;Ot++)m(Y.location+Ot,ft.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ot=0;Ot<Y.locationSize;Ot++)p(Y.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ot=0;Ot<Y.locationSize;Ot++)M(Y.location+Ot,Pt/Y.locationSize,it,Et,Pt*wt,Pt/Y.locationSize*Ot*wt,Lt)}}else if(O!==void 0){const Et=O[tt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(Y.location,Et);break;case 3:i.vertexAttrib3fv(Y.location,Et);break;case 4:i.vertexAttrib4fv(Y.location,Et);break;default:i.vertexAttrib1fv(Y.location,Et)}}}}w()}function L(){z();for(const _ in n){const E=n[_];for(const N in E){const B=E[N];for(const k in B)d(B[k].object),delete B[k];delete E[N]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;const E=n[_.id];for(const N in E){const B=E[N];for(const k in B)d(B[k].object),delete B[k];delete E[N]}delete n[_.id]}function P(_){for(const E in n){const N=n[E];if(N[_.id]===void 0)continue;const B=N[_.id];for(const k in B)d(B[k].object),delete B[k];delete N[_.id]}}function z(){et(),r=!0,o!==s&&(o=s,l(o.object))}function et(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:et,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function Tv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];for(let v=0;v<h.length;v++)e.update(g,n,h[v])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Av(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==vi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const z=P===Jo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ji&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==qi&&!z)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:A,vertexTextures:L,maxSamples:I}}function Rv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ys,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?d(null):l();else{const w=o?0:n,M=w*4;let A=m.clippingState||null;c.value=A,A=d(g,h,M,f);for(let L=0;L!==M;++L)A[L]=e[L];m.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,A=f;M!==v;++M,A+=4)r.copy(u[M]).applyMatrix4(w,a),r.normal.toArray(p,A),p[A+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Cv(i){let t=new WeakMap;function e(r,a){return a===od?r.mapping=Wo:a===rd&&(r.mapping=Xo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===od||a===rd)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new k1(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class _m extends pm{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fo=4,O0=[.125,.215,.35,.446,.526,.582],Js=20,Cl=new _m,B0=new ce;let Pl=null,Il=0,Ll=0,Dl=!1;const $s=(1+Math.sqrt(5))/2,Co=1/$s,z0=[new U(-$s,Co,0),new U($s,Co,0),new U(-Co,0,$s),new U(Co,0,$s),new U(0,$s,-Co),new U(0,$s,Co),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class k0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Il,Ll),this._renderer.xr.enabled=Dl,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wo||t.mapping===Xo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Jo,format:vi,colorSpace:Ps,depthBuffer:!1},s=H0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pv(o)),this._blurMaterial=Iv(o,t,e)}return s}_compileMaterial(t){const e=new y(this._lodPlanes[0],t);this._renderer.compile(e,Cl)}_sceneToCubeUV(t,e,n,s){const a=new zn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(B0),d.toneMapping=bs,d.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new y(new j,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(B0),v=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):w===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;Aa(s,w*M,m>2?M:0,M,M),d.setRenderTarget(s),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Wo||t.mapping===Xo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V0());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new y(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Aa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Cl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=z0[(s-o-1)%z0.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new y(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Js-1),v=o/g,p=isFinite(o)?1+Math.floor(d*v):Js;p>Js&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Js}`);const m=[];let w=0;for(let P=0;P<Js;++P){const z=P/v,et=Math.exp(-z*z/2);m.push(et),P===0?w+=et:P<p&&(w+=2*et)}for(let P=0;P<m.length;P++)m[P]=m[P]/w;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-n;const A=this._sizeLods[s],L=3*A*(s>M-Fo?s-M+Fo:0),I=4*(this._cubeSize-A);Aa(e,L,I,3*A,2*A),c.setRenderTarget(e),c.render(u,Cl)}}function Pv(i){const t=[],e=[],n=[];let s=i;const o=i-Fo+1+O0.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Fo?c=O0[r-i+Fo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,p=2,m=1,w=new Float32Array(v*g*f),M=new Float32Array(p*g*f),A=new Float32Array(m*g*f);for(let I=0;I<f;I++){const P=I%3*2/3-1,z=I>2?0:-1,et=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];w.set(et,v*g*I),M.set(h,p*g*I);const _=[I,I,I,I,I,I];A.set(_,m*g*I)}const L=new En;L.setAttribute("position",new ri(w,v)),L.setAttribute("uv",new ri(M,p)),L.setAttribute("faceIndex",new ri(A,m)),t.push(L),s>Fo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function H0(i,t,e){const n=new Rs(i,t,e);return n.texture.mapping=uc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Iv(i,t,e){const n=new Float32Array(Js),s=new U(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function V0(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function G0(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function Lv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===od||c===rd,d=c===Wo||c===Xo;if(l||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new k0(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new k0(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Dv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uv(i,t,e,n){const s={},o=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}h.removeEventListener("dispose",r),delete s[h.id];const f=o.get(h);f&&(t.remove(f),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const w=f.array;v=f.version;for(let M=0,A=w.length;M<A;M+=3){const L=w[M+0],I=w[M+1],P=w[M+2];h.push(L,I,I,P,P,L)}}else if(g!==void 0){const w=g.array;v=g.version;for(let M=0,A=w.length/3-1;M<A;M+=3){const L=M+0,I=M+1,P=M+2;h.push(L,I,I,P,P,L)}}else return;const p=new(om(h)?hm:dm)(h,1);p.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function d(u){const h=o.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Nv(i,t,e){let n;function s(h){n=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,f){i.drawElements(n,f,o,h*r),e.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,h*r,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(h,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,h,0,v,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w];for(let w=0;w<v.length;w++)e.update(m,n,v[w])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Fv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ov(i,t,e){const n=new WeakMap,s=new Fe;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let et=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",et)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let A=a.attributes.position.count*M,L=1;A>t.maxTextureSize&&(L=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const I=new Float32Array(A*L*4*u),P=new am(I,A,L,u);P.type=qi,P.needsUpdate=!0;const z=M*4;for(let _=0;_<u;_++){const E=p[_],N=m[_],B=w[_],k=A*L*4*_;for(let Z=0;Z<E.count;Z++){const O=Z*z;f===!0&&(s.fromBufferAttribute(E,Z),I[k+O+0]=s.x,I[k+O+1]=s.y,I[k+O+2]=s.z,I[k+O+3]=0),g===!0&&(s.fromBufferAttribute(N,Z),I[k+O+4]=s.x,I[k+O+5]=s.y,I[k+O+6]=s.z,I[k+O+7]=0),v===!0&&(s.fromBufferAttribute(B,Z),I[k+O+8]=s.x,I[k+O+9]=s.y,I[k+O+10]=s.z,I[k+O+11]=B.itemSize===4?s.w:1)}}h={count:u,texture:P,size:new kt(A,L)},n.set(a,h),a.addEventListener("dispose",et)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function Bv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class vm extends In{constructor(t,e,n,s,o,r,a,c,l,d=Bo){if(d!==Bo&&d!==Yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Bo&&(n=to),n===void 0&&d===Yo&&(n=qo),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:oi,this.minFilter=c!==void 0?c:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const xm=new In,W0=new vm(1,1),ym=new am,wm=new b1,Mm=new mm,X0=[],q0=[],Y0=new Float32Array(16),$0=new Float32Array(9),K0=new Float32Array(4);function Qo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=X0[s];if(o===void 0&&(o=new Float32Array(s),X0[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=q0[t];e===void 0&&(e=new Int32Array(t),q0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function Gv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;K0.set(n),i.uniformMatrix2fv(this.addr,!1,K0),_n(e,n)}}function Wv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;$0.set(n),i.uniformMatrix3fv(this.addr,!1,$0),_n(e,n)}}function Xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Y0.set(n),i.uniformMatrix4fv(this.addr,!1,Y0),_n(e,n)}}function qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function Zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(W0.compareFunction=sm,o=W0):o=xm,e.setTexture2D(t||o,s)}function ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wm,s)}function nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mm,s)}function ix(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ym,s)}function sx(i){switch(i){case 5126:return zv;case 35664:return kv;case 35665:return Hv;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Kv;case 5125:return Zv;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function ox(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){const e=Qo(t,this.size,2);i.uniform2fv(this.addr,e)}function ax(i,t){const e=Qo(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){const e=Qo(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){const e=Qo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dx(i,t){const e=Qo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){const e=Qo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function _x(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){const n=this.cache,s=t.length,o=pc(e,s);gn(n,o)||(i.uniform1iv(this.addr,o),_n(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||xm,o[r])}function wx(i,t,e){const n=this.cache,s=t.length,o=pc(e,s);gn(n,o)||(i.uniform1iv(this.addr,o),_n(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||wm,o[r])}function Mx(i,t,e){const n=this.cache,s=t.length,o=pc(e,s);gn(n,o)||(i.uniform1iv(this.addr,o),_n(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Mm,o[r])}function Sx(i,t,e){const n=this.cache,s=t.length,o=pc(e,s);gn(n,o)||(i.uniform1iv(this.addr,o),_n(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ym,o[r])}function bx(i){switch(i){case 5126:return ox;case 35664:return rx;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return dx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}class Ex{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}}class Tx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}}class Ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Ul=/(\w+)(\])?(\[|\.)?/g;function Z0(i,t){i.seq.push(t),i.map[t.id]=t}function Rx(i,t,e){const n=i.name,s=n.length;for(Ul.lastIndex=0;;){const o=Ul.exec(n),r=Ul.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Z0(e,l===void 0?new Ex(a,i,t):new Tx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ax(a),Z0(e,u)),e=u}}}class Ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Rx(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function J0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Cx=37297;let Px=0;function Ix(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Lx(i){const t=Ue.getPrimaries(Ue.workingColorSpace),e=Ue.getPrimaries(i);let n;switch(t===e?n="":t===ic&&e===nc?n="LinearDisplayP3ToLinearSRGB":t===nc&&e===ic&&(n="LinearSRGBToLinearDisplayP3"),i){case Ps:case fc:return[n,"LinearTransferOETF"];case be:case Kd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function j0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ix(i.getShaderSource(t),r)}else return s}function Dx(i,t){const e=Lx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ux(i,t){let e;switch(t){case Lg:e="Linear";break;case Dg:e="Reinhard";break;case Ug:e="Cineon";break;case Xp:e="ACESFilmic";break;case Fg:e="AgX";break;case Og:e="Neutral";break;case Ng:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new U;function Nx(){Ue.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Ox(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Dr(i){return i!==""}function Q0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(i){return i.replace(zx,Hx)}const kx=new Map;function Hx(i,t){let e=xe[t];if(e===void 0){const n=kx.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fd(e)}const Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(Vx,Gx)}function Gx(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function np(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Xx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wo:case Xo:t="ENVMAP_TYPE_CUBE";break;case uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xo:t="ENVMAP_MODE_REFRACTION";break}return t}function Yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wp:t="ENVMAP_BLENDING_MULTIPLY";break;case Pg:t="ENVMAP_BLENDING_MIX";break;case Ig:t="ENVMAP_BLENDING_ADD";break}return t}function $x(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Kx(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Wx(e),l=Xx(e),d=qx(e),u=Yx(e),h=$x(e),f=Fx(e),g=Ox(o),v=s.createProgram();let p,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`)):(p=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),m=[np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?xe.tonemapping_pars_fragment:"",e.toneMapping!==bs?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Dx("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),r=Fd(r),r=Q0(r,e),r=tp(r,e),a=Fd(a),a=Q0(a,e),a=tp(a,e),r=ep(r),a=ep(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=w+p+r,A=w+m+a,L=J0(s,s.VERTEX_SHADER,M),I=J0(s,s.FRAGMENT_SHADER,A);s.attachShader(v,L),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(E){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(L).trim(),k=s.getShaderInfoLog(I).trim();let Z=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,I);else{const tt=j0(s,L,"vertex"),Y=j0(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+tt+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||k==="")&&(O=!1);O&&(E.diagnostics={runnable:Z,programLog:N,vertexShader:{log:B,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(L),s.deleteShader(I),z=new Ya(s,v),et=Bx(s,v)}let z;this.getUniforms=function(){return z===void 0&&P(this),z};let et;this.getAttributes=function(){return et===void 0&&P(this),et};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Cx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=I,this}let Zx=0;class Jx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jx(t),e.set(t,n)),n}}class jx{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}}function Qx(i,t,e,n,s,o,r){const a=new cm,c=new Jx,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,E,N,B,k){const Z=B.fog,O=k.geometry,tt=_.isMeshStandardMaterial?B.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||tt),ft=Y&&Y.mapping===uc?Y.image.height:null,Et=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Pt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Zt=Pt!==void 0?Pt.length:0;let ne=0;O.morphAttributes.position!==void 0&&(ne=1),O.morphAttributes.normal!==void 0&&(ne=2),O.morphAttributes.color!==void 0&&(ne=3);let it,wt,Lt,Ot;if(Et){const fe=bi[Et];it=fe.vertexShader,wt=fe.fragmentShader}else it=_.vertexShader,wt=_.fragmentShader,c.update(_),Lt=c.getVertexShaderID(_),Ot=c.getFragmentShaderID(_);const re=i.getRenderTarget(),Kt=k.isInstancedMesh===!0,pe=k.isBatchedMesh===!0,_e=!!_.map,he=!!_.matcap,R=!!Y,pt=!!_.aoMap,st=!!_.lightMap,rt=!!_.bumpMap,ht=!!_.normalMap,Tt=!!_.displacementMap,Ct=!!_.emissiveMap,C=!!_.metalnessMap,b=!!_.roughnessMap,F=_.anisotropy>0,at=_.clearcoat>0,gt=_.dispersion>0,lt=_.iridescence>0,zt=_.sheen>0,It=_.transmission>0,ct=F&&!!_.anisotropyMap,de=at&&!!_.clearcoatMap,bt=at&&!!_.clearcoatNormalMap,ut=at&&!!_.clearcoatRoughnessMap,ot=lt&&!!_.iridescenceMap,St=lt&&!!_.iridescenceThicknessMap,_t=zt&&!!_.sheenColorMap,Xt=zt&&!!_.sheenRoughnessMap,Ut=!!_.specularMap,ae=!!_.specularColorMap,H=!!_.specularIntensityMap,At=It&&!!_.transmissionMap,X=It&&!!_.thicknessMap,nt=!!_.gradientMap,mt=!!_.alphaMap,K=_.alphaTest>0,vt=!!_.alphaHash,Gt=!!_.extensions;let se=bs;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(se=i.toneMapping);const Qt={shaderID:Et,shaderType:_.type,shaderName:_.name,vertexShader:it,fragmentShader:wt,defines:_.defines,customVertexShaderID:Lt,customFragmentShaderID:Ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:pe,batchingColor:pe&&k._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&k.instanceColor!==null,instancingMorph:Kt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ps,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:he,envMap:R,envMapMode:R&&Y.mapping,envMapCubeUVHeight:ft,aoMap:pt,lightMap:st,bumpMap:rt,normalMap:ht,displacementMap:f&&Tt,emissiveMap:Ct,normalMapObjectSpace:ht&&_.normalMapType===Xg,normalMapTangentSpace:ht&&_.normalMapType===im,metalnessMap:C,roughnessMap:b,anisotropy:F,anisotropyMap:ct,clearcoat:at,clearcoatMap:de,clearcoatNormalMap:bt,clearcoatRoughnessMap:ut,dispersion:gt,iridescence:lt,iridescenceMap:ot,iridescenceThicknessMap:St,sheen:zt,sheenColorMap:_t,sheenRoughnessMap:Xt,specularMap:Ut,specularColorMap:ae,specularIntensityMap:H,transmission:It,transmissionMap:At,thicknessMap:X,gradientMap:nt,opaque:_.transparent===!1&&_.blending===Oo&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:K,alphaHash:vt,combine:_.combine,mapUv:_e&&p(_.map.channel),aoMapUv:pt&&p(_.aoMap.channel),lightMapUv:st&&p(_.lightMap.channel),bumpMapUv:rt&&p(_.bumpMap.channel),normalMapUv:ht&&p(_.normalMap.channel),displacementMapUv:Tt&&p(_.displacementMap.channel),emissiveMapUv:Ct&&p(_.emissiveMap.channel),metalnessMapUv:C&&p(_.metalnessMap.channel),roughnessMapUv:b&&p(_.roughnessMap.channel),anisotropyMapUv:ct&&p(_.anisotropyMap.channel),clearcoatMapUv:de&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:bt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&p(_.sheenRoughnessMap.channel),specularMapUv:Ut&&p(_.specularMap.channel),specularColorMapUv:ae&&p(_.specularColorMap.channel),specularIntensityMapUv:H&&p(_.specularIntensityMap.channel),transmissionMapUv:At&&p(_.transmissionMap.channel),thicknessMapUv:X&&p(_.thicknessMap.channel),alphaMapUv:mt&&p(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ht||F),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(_e||mt),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Zt,morphTextureStride:ne,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&Ue.getTransfer(_.map.colorSpace)===tn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===Hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function w(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(M(E,_),A(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function M(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function A(_,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),_.push(a.mask)}function L(_){const E=v[_.type];let N;if(E){const B=bi[E];N=fm.clone(B.uniforms)}else N=_.uniforms;return N}function I(_,E){let N;for(let B=0,k=d.length;B<k;B++){const Z=d[B];if(Z.cacheKey===E){N=Z,++N.usedTimes;break}}return N===void 0&&(N=new Kx(i,E,_,o),d.push(N)),N}function P(_){if(--_.usedTimes===0){const E=d.indexOf(_);d[E]=d[d.length-1],d.pop(),_.destroy()}}function z(_){c.remove(_)}function et(){c.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:L,acquireProgram:I,releaseProgram:P,releaseShaderCache:z,programs:d,dispose:et}}function ty(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function ey(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ip(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sp(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,h,f,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||ey),n.length>1&&n.sort(h||ip),s.length>1&&s.sort(h||ip)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function ny(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new sp,i.set(n,[r])):s>=o.length?(r=new sp,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function iy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ce};break;case"SpotLight":e={position:new U,direction:new U,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function sy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let oy=0;function ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ay(i){const t=new iy,e=sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,o=new ke,r=new ke;function a(l){let d=0,u=0,h=0;for(let et=0;et<9;et++)n.probe[et].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,w=0,M=0,A=0,L=0,I=0,P=0;l.sort(ry);for(let et=0,_=l.length;et<_;et++){const E=l[et],N=E.color,B=E.intensity,k=E.distance,Z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=N.r*B,u+=N.g*B,h+=N.b*B;else if(E.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(E.sh.coefficients[O],B);P++}else if(E.isDirectionalLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const tt=E.shadow,Y=e.get(E);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=E.shadow.matrix,w++}n.directional[f]=O,f++}else if(E.isSpotLight){const O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(N).multiplyScalar(B),O.distance=k,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[v]=O;const tt=E.shadow;if(E.map&&(n.spotLightMap[L]=E.map,L++,tt.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[v]=tt.matrix,E.castShadow){const Y=e.get(E);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Z,A++}v++}else if(E.isRectAreaLight){const O=t.get(E);O.color.copy(N).multiplyScalar(B),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=O,p++}else if(E.isPointLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){const tt=E.shadow,Y=e.get(E);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=O,g++}else if(E.isHemisphereLight){const O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(B),O.groundColor.copy(E.groundColor).multiplyScalar(B),n.hemi[m]=O,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const z=n.hash;(z.directionalLength!==f||z.pointLength!==g||z.spotLength!==v||z.rectAreaLength!==p||z.hemiLength!==m||z.numDirectionalShadows!==w||z.numPointShadows!==M||z.numSpotShadows!==A||z.numSpotMaps!==L||z.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=A+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,z.directionalLength=f,z.pointLength=g,z.spotLength=v,z.rectAreaLength=p,z.hemiLength=m,z.numDirectionalShadows=w,z.numPointShadows=M,z.numSpotShadows=A,z.numSpotMaps=L,z.numLightProbes=P,n.version=oy++)}function c(l,d){let u=0,h=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,w=l.length;m<w;m++){const M=l[m];if(M.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(M.isSpotLight){const A=n.spot[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const A=n.rectArea[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const A=n.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const A=n.hemi[v];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function op(i){const t=new ay(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function cy(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new op(i),t.set(s,[a])):o>=r.length?(a=new op(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class ly extends jo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dy extends jo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function fy(i,t,e){let n=new jd;const s=new kt,o=new kt,r=new Fe,a=new ly({depthPacking:Wg}),c=new dy,l={},d=e.maxTextureSize,u={[As]:Hn,[Hn]:As,[en]:en},h=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new En;g.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new y(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vp;let m=this.type;this.render=function(I,P,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const et=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ss),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=m!==Xi&&this.type===Xi,k=m===Xi&&this.type!==Xi;for(let Z=0,O=I.length;Z<O;Z++){const tt=I[Z],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ft=Y.getFrameExtents();if(s.multiply(ft),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ft.x),s.x=o.x*ft.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ft.y),s.y=o.y*ft.y,Y.mapSize.y=o.y)),Y.map===null||B===!0||k===!0){const Pt=this.type!==Xi?{minFilter:oi,magFilter:oi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Rs(s.x,s.y,Pt),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const Et=Y.getViewportCount();for(let Pt=0;Pt<Et;Pt++){const Zt=Y.getViewport(Pt);r.set(o.x*Zt.x,o.y*Zt.y,o.x*Zt.z,o.y*Zt.w),N.viewport(r),Y.updateMatrices(tt,Pt),n=Y.getFrustum(),A(P,z,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===Xi&&w(Y,z),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(et,_,E)};function w(I,P){const z=t.update(v);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Rs(s.x,s.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(P,null,z,h,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(P,null,z,f,v,null)}function M(I,P,z,et){let _=null;const E=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(E!==void 0)_=E;else if(_=z.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const N=_.uuid,B=P.uuid;let k=l[N];k===void 0&&(k={},l[N]=k);let Z=k[B];Z===void 0&&(Z=_.clone(),k[B]=Z,P.addEventListener("dispose",L)),_=Z}if(_.visible=P.visible,_.wireframe=P.wireframe,et===Xi?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,z.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=i.properties.get(_);N.light=z}return _}function A(I,P,z,et,_){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Xi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);const B=t.update(I),k=I.material;if(Array.isArray(k)){const Z=B.groups;for(let O=0,tt=Z.length;O<tt;O++){const Y=Z[O],ft=k[Y.materialIndex];if(ft&&ft.visible){const Et=M(I,ft,et,_);I.onBeforeShadow(i,I,P,z,B,Et,Y),i.renderBufferDirect(z,null,B,Et,I,Y),I.onAfterShadow(i,I,P,z,B,Et,Y)}}}else if(k.visible){const Z=M(I,k,et,_);I.onBeforeShadow(i,I,P,z,B,Z,null),i.renderBufferDirect(z,null,B,Z,I,null),I.onAfterShadow(i,I,P,z,B,Z,null)}}const N=I.children;for(let B=0,k=N.length;B<k;B++)A(N[B],P,z,et,_)}function L(I){I.target.removeEventListener("dispose",L);for(const z in l){const et=l[z],_=I.target.uuid;_ in et&&(et[_].dispose(),delete et[_])}}}const py={[jl]:Ql,[td]:id,[ed]:sd,[Go]:nd,[Ql]:jl,[id]:td,[sd]:ed,[nd]:Go};function my(i){function t(){let H=!1;const At=new Fe;let X=null;const nt=new Fe(0,0,0,0);return{setMask:function(mt){X!==mt&&!H&&(i.colorMask(mt,mt,mt,mt),X=mt)},setLocked:function(mt){H=mt},setClear:function(mt,K,vt,Gt,se){se===!0&&(mt*=Gt,K*=Gt,vt*=Gt),At.set(mt,K,vt,Gt),nt.equals(At)===!1&&(i.clearColor(mt,K,vt,Gt),nt.copy(At))},reset:function(){H=!1,X=null,nt.set(-1,0,0,0)}}}function e(){let H=!1,At=!1,X=null,nt=null,mt=null;return{setReversed:function(K){At=K},setTest:function(K){K?Lt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(K){X!==K&&!H&&(i.depthMask(K),X=K)},setFunc:function(K){if(At&&(K=py[K]),nt!==K){switch(K){case jl:i.depthFunc(i.NEVER);break;case Ql:i.depthFunc(i.ALWAYS);break;case td:i.depthFunc(i.LESS);break;case Go:i.depthFunc(i.LEQUAL);break;case ed:i.depthFunc(i.EQUAL);break;case nd:i.depthFunc(i.GEQUAL);break;case id:i.depthFunc(i.GREATER);break;case sd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=K}},setLocked:function(K){H=K},setClear:function(K){mt!==K&&(i.clearDepth(K),mt=K)},reset:function(){H=!1,X=null,nt=null,mt=null}}}function n(){let H=!1,At=null,X=null,nt=null,mt=null,K=null,vt=null,Gt=null,se=null;return{setTest:function(Qt){H||(Qt?Lt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Qt){At!==Qt&&!H&&(i.stencilMask(Qt),At=Qt)},setFunc:function(Qt,fe,Je){(X!==Qt||nt!==fe||mt!==Je)&&(i.stencilFunc(Qt,fe,Je),X=Qt,nt=fe,mt=Je)},setOp:function(Qt,fe,Je){(K!==Qt||vt!==fe||Gt!==Je)&&(i.stencilOp(Qt,fe,Je),K=Qt,vt=fe,Gt=Je)},setLocked:function(Qt){H=Qt},setClear:function(Qt){se!==Qt&&(i.clearStencil(Qt),se=Qt)},reset:function(){H=!1,At=null,X=null,nt=null,mt=null,K=null,vt=null,Gt=null,se=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,w=null,M=null,A=null,L=null,I=new ce(0,0,0),P=0,z=!1,et=null,_=null,E=null,N=null,B=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,O=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=O>=1):tt.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=O>=2);let Y=null,ft={};const Et=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Zt=new Fe().fromArray(Et),ne=new Fe().fromArray(Pt);function it(H,At,X,nt){const mt=new Uint8Array(4),K=i.createTexture();i.bindTexture(H,K),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<X;vt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(At+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return K}const wt={};wt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(Go),st(!1),rt(p0),Lt(i.CULL_FACE),R(Ss);function Lt(H){l[H]!==!0&&(i.enable(H),l[H]=!0)}function Ot(H){l[H]!==!1&&(i.disable(H),l[H]=!1)}function re(H,At){return d[H]!==At?(i.bindFramebuffer(H,At),d[H]=At,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Kt(H,At){let X=h,nt=!1;if(H){X=u.get(At),X===void 0&&(X=[],u.set(At,X));const mt=H.textures;if(X.length!==mt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let K=0,vt=mt.length;K<vt;K++)X[K]=i.COLOR_ATTACHMENT0+K;X.length=mt.length,nt=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,nt=!0);nt&&i.drawBuffers(X)}function pe(H){return f!==H?(i.useProgram(H),f=H,!0):!1}const _e={[Zs]:i.FUNC_ADD,[fg]:i.FUNC_SUBTRACT,[pg]:i.FUNC_REVERSE_SUBTRACT};_e[mg]=i.MIN,_e[gg]=i.MAX;const he={[_g]:i.ZERO,[vg]:i.ONE,[xg]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[Eg]:i.SRC_ALPHA_SATURATE,[Sg]:i.DST_COLOR,[wg]:i.DST_ALPHA,[yg]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[bg]:i.ONE_MINUS_DST_COLOR,[Mg]:i.ONE_MINUS_DST_ALPHA,[Tg]:i.CONSTANT_COLOR,[Ag]:i.ONE_MINUS_CONSTANT_COLOR,[Rg]:i.CONSTANT_ALPHA,[Cg]:i.ONE_MINUS_CONSTANT_ALPHA};function R(H,At,X,nt,mt,K,vt,Gt,se,Qt){if(H===Ss){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(Lt(i.BLEND),g=!0),H!==ug){if(H!==v||Qt!==z){if((p!==Zs||M!==Zs)&&(i.blendEquation(i.FUNC_ADD),p=Zs,M=Zs),Qt)switch(H){case Oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.ONE,i.ONE);break;case m0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case m0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}m=null,w=null,A=null,L=null,I.set(0,0,0),P=0,v=H,z=Qt}return}mt=mt||At,K=K||X,vt=vt||nt,(At!==p||mt!==M)&&(i.blendEquationSeparate(_e[At],_e[mt]),p=At,M=mt),(X!==m||nt!==w||K!==A||vt!==L)&&(i.blendFuncSeparate(he[X],he[nt],he[K],he[vt]),m=X,w=nt,A=K,L=vt),(Gt.equals(I)===!1||se!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,se),I.copy(Gt),P=se),v=H,z=!1}function pt(H,At){H.side===en?Ot(i.CULL_FACE):Lt(i.CULL_FACE);let X=H.side===Hn;At&&(X=!X),st(X),H.blending===Oo&&H.transparent===!1?R(Ss):R(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const nt=H.stencilWrite;r.setTest(nt),nt&&(r.setMask(H.stencilWriteMask),r.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),r.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Tt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(H){et!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),et=H)}function rt(H){H!==dg?(Lt(i.CULL_FACE),H!==_&&(H===p0?i.cullFace(i.BACK):H===hg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),_=H}function ht(H){H!==E&&(Z&&i.lineWidth(H),E=H)}function Tt(H,At,X){H?(Lt(i.POLYGON_OFFSET_FILL),(N!==At||B!==X)&&(i.polygonOffset(At,X),N=At,B=X)):Ot(i.POLYGON_OFFSET_FILL)}function Ct(H){H?Lt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function C(H){H===void 0&&(H=i.TEXTURE0+k-1),Y!==H&&(i.activeTexture(H),Y=H)}function b(H,At,X){X===void 0&&(Y===null?X=i.TEXTURE0+k-1:X=Y);let nt=ft[X];nt===void 0&&(nt={type:void 0,texture:void 0},ft[X]=nt),(nt.type!==H||nt.texture!==At)&&(Y!==X&&(i.activeTexture(X),Y=X),i.bindTexture(H,At||wt[H]),nt.type=H,nt.texture=At)}function F(){const H=ft[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(H){Zt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Zt.copy(H))}function _t(H){ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function Xt(H,At){let X=c.get(At);X===void 0&&(X=new WeakMap,c.set(At,X));let nt=X.get(H);nt===void 0&&(nt=i.getUniformBlockIndex(At,H.name),X.set(H,nt))}function Ut(H,At){const nt=c.get(At).get(H);a.get(At)!==nt&&(i.uniformBlockBinding(At,nt,H.__bindingPointIndex),a.set(At,nt))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Y=null,ft={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,w=null,M=null,A=null,L=null,I=new ce(0,0,0),P=0,z=!1,et=null,_=null,E=null,N=null,B=null,Zt.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Lt,disable:Ot,bindFramebuffer:re,drawBuffers:Kt,useProgram:pe,setBlending:R,setMaterial:pt,setFlipSided:st,setCullFace:rt,setLineWidth:ht,setPolygonOffset:Tt,setScissorTest:Ct,activeTexture:C,bindTexture:b,unbindTexture:F,compressedTexImage2D:at,compressedTexImage3D:gt,texImage2D:ut,texImage3D:ot,updateUBOMapping:Xt,uniformBlockBinding:Ut,texStorage2D:de,texStorage3D:bt,texSubImage2D:lt,texSubImage3D:zt,compressedTexSubImage2D:It,compressedTexSubImage3D:ct,scissor:St,viewport:_t,reset:ae}}function rp(i,t,e,n){const s=gy(n);switch(e){case Zp:return i*t;case jp:return i*t;case Qp:return i*t*2;case tm:return i*t/s.components*s.byteLength;case Xd:return i*t/s.components*s.byteLength;case em:return i*t*2/s.components*s.byteLength;case qd:return i*t*2/s.components*s.byteLength;case Jp:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Yd:return i*t*4/s.components*s.byteLength;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ld:case hd:return Math.max(i,16)*Math.max(t,8)/4;case cd:case dd:return Math.max(i,8)*Math.max(t,8)/2;case ud:case fd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case md:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gd:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _d:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vd:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xd:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yd:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wd:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Md:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sd:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bd:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ed:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Td:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ad:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rd:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case Cd:case Pd:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nm:case Id:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ld:case Dd:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gy(i){switch(i){case ji:case Yp:return{byteLength:1,components:1};case Vr:case $p:case Jo:return{byteLength:2,components:1};case Gd:case Wd:return{byteLength:2,components:4};case to:case Vd:case qi:return{byteLength:4,components:1};case Kp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _y(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Gr("canvas")}function v(C,b,F){let at=1;const gt=Ct(C);if((gt.width>F||gt.height>F)&&(at=F/Math.max(gt.width,gt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const lt=Math.floor(at*gt.width),zt=Math.floor(at*gt.height);u===void 0&&(u=g(lt,zt));const It=b?g(lt,zt):u;return It.width=lt,It.height=zt,It.getContext("2d").drawImage(C,0,0,lt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+lt+"x"+zt+")."),It}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==oi&&C.minFilter!==gi}function m(C){i.generateMipmap(C)}function w(C,b,F,at,gt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt=b;if(b===i.RED&&(F===i.FLOAT&&(lt=i.R32F),F===i.HALF_FLOAT&&(lt=i.R16F),F===i.UNSIGNED_BYTE&&(lt=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(lt=i.R8UI),F===i.UNSIGNED_SHORT&&(lt=i.R16UI),F===i.UNSIGNED_INT&&(lt=i.R32UI),F===i.BYTE&&(lt=i.R8I),F===i.SHORT&&(lt=i.R16I),F===i.INT&&(lt=i.R32I)),b===i.RG&&(F===i.FLOAT&&(lt=i.RG32F),F===i.HALF_FLOAT&&(lt=i.RG16F),F===i.UNSIGNED_BYTE&&(lt=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(lt=i.RG8UI),F===i.UNSIGNED_SHORT&&(lt=i.RG16UI),F===i.UNSIGNED_INT&&(lt=i.RG32UI),F===i.BYTE&&(lt=i.RG8I),F===i.SHORT&&(lt=i.RG16I),F===i.INT&&(lt=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),F===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),F===i.UNSIGNED_INT&&(lt=i.RGB32UI),F===i.BYTE&&(lt=i.RGB8I),F===i.SHORT&&(lt=i.RGB16I),F===i.INT&&(lt=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),F===i.UNSIGNED_INT&&(lt=i.RGBA32UI),F===i.BYTE&&(lt=i.RGBA8I),F===i.SHORT&&(lt=i.RGBA16I),F===i.INT&&(lt=i.RGBA32I)),b===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),b===i.RGBA){const zt=gt?ec:Ue.getTransfer(at);F===i.FLOAT&&(lt=i.RGBA32F),F===i.HALF_FLOAT&&(lt=i.RGBA16F),F===i.UNSIGNED_BYTE&&(lt=zt===tn?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(C,b){let F;return C?b===null||b===to||b===qo?F=i.DEPTH24_STENCIL8:b===qi?F=i.DEPTH32F_STENCIL8:b===Vr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===to||b===qo?F=i.DEPTH_COMPONENT24:b===qi?F=i.DEPTH_COMPONENT32F:b===Vr&&(F=i.DEPTH_COMPONENT16),F}function A(C,b){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==oi&&C.minFilter!==gi?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){const b=C.target;b.removeEventListener("dispose",L),P(b),b.isVideoTexture&&d.delete(b)}function I(C){const b=C.target;b.removeEventListener("dispose",I),et(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const F=C.source,at=h.get(F);if(at){const gt=at[b.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&z(C),Object.keys(at).length===0&&h.delete(F)}n.remove(C)}function z(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const F=C.source,at=h.get(F);delete at[b.__cacheKey],r.memory.textures--}function et(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let gt=0;gt<b.__webglFramebuffer[at].length;gt++)i.deleteFramebuffer(b.__webglFramebuffer[at][gt]);else i.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)i.deleteFramebuffer(b.__webglFramebuffer[at]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const F=C.textures;for(let at=0,gt=F.length;at<gt;at++){const lt=n.get(F[at]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),r.memory.textures--),n.remove(F[at])}n.remove(C)}let _=0;function E(){_=0}function N(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function B(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function k(C,b){const F=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){const at=C.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(F,C,b);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function Z(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){ne(F,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function O(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){ne(F,C,b);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function tt(C,b){const F=n.get(C);if(C.version>0&&F.__version!==C.version){it(F,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}const Y={[$e]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[ad]:i.MIRRORED_REPEAT},ft={[oi]:i.NEAREST,[Bg]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[rl]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},Et={[qg]:i.NEVER,[jg]:i.ALWAYS,[Yg]:i.LESS,[sm]:i.LEQUAL,[$g]:i.EQUAL,[Jg]:i.GEQUAL,[Kg]:i.GREATER,[Zg]:i.NOTEQUAL};function Pt(C,b){if(b.type===qi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gi||b.magFilter===rl||b.magFilter===ca||b.magFilter===js||b.minFilter===gi||b.minFilter===rl||b.minFilter===ca||b.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ft[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===oi||b.minFilter!==ca&&b.minFilter!==js||b.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Zt(C,b){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L));const at=b.source;let gt=h.get(at);gt===void 0&&(gt={},h.set(at,gt));const lt=B(b);if(lt!==C.__cacheKey){gt[lt]===void 0&&(gt[lt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,F=!0),gt[lt].usedTimes++;const zt=gt[C.__cacheKey];zt!==void 0&&(gt[C.__cacheKey].usedTimes--,zt.usedTimes===0&&z(b)),C.__cacheKey=lt,C.__webglTexture=gt[lt].texture}return F}function ne(C,b,F){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);const gt=Zt(C,b),lt=b.source;e.bindTexture(at,C.__webglTexture,i.TEXTURE0+F);const zt=n.get(lt);if(lt.version!==zt.__version||gt===!0){e.activeTexture(i.TEXTURE0+F);const It=Ue.getPrimaries(Ue.workingColorSpace),ct=b.colorSpace===Ms?null:Ue.getPrimaries(b.colorSpace),de=b.colorSpace===Ms||It===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let bt=v(b.image,!1,s.maxTextureSize);bt=Tt(b,bt);const ut=o.convert(b.format,b.colorSpace),ot=o.convert(b.type);let St=w(b.internalFormat,ut,ot,b.colorSpace,b.isVideoTexture);Pt(at,b);let _t;const Xt=b.mipmaps,Ut=b.isVideoTexture!==!0,ae=zt.__version===void 0||gt===!0,H=lt.dataReady,At=A(b,bt);if(b.isDepthTexture)St=M(b.format===Yo,b.type),ae&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,St,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,St,bt.width,bt.height,0,ut,ot,null));else if(b.isDataTexture)if(Xt.length>0){Ut&&ae&&e.texStorage2D(i.TEXTURE_2D,At,St,Xt[0].width,Xt[0].height);for(let X=0,nt=Xt.length;X<nt;X++)_t=Xt[X],Ut?H&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,_t.width,_t.height,ut,ot,_t.data):e.texImage2D(i.TEXTURE_2D,X,St,_t.width,_t.height,0,ut,ot,_t.data);b.generateMipmaps=!1}else Ut?(ae&&e.texStorage2D(i.TEXTURE_2D,At,St,bt.width,bt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,ut,ot,bt.data)):e.texImage2D(i.TEXTURE_2D,0,St,bt.width,bt.height,0,ut,ot,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,Xt[0].width,Xt[0].height,bt.depth);for(let X=0,nt=Xt.length;X<nt;X++)if(_t=Xt[X],b.format!==vi)if(ut!==null)if(Ut){if(H)if(b.layerUpdates.size>0){const mt=rp(_t.width,_t.height,b.format,b.type);for(const K of b.layerUpdates){const vt=_t.data.subarray(K*mt/_t.data.BYTES_PER_ELEMENT,(K+1)*mt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,K,_t.width,_t.height,1,ut,vt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,_t.width,_t.height,bt.depth,ut,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,St,_t.width,_t.height,bt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,_t.width,_t.height,bt.depth,ut,ot,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,St,_t.width,_t.height,bt.depth,0,ut,ot,_t.data)}else{Ut&&ae&&e.texStorage2D(i.TEXTURE_2D,At,St,Xt[0].width,Xt[0].height);for(let X=0,nt=Xt.length;X<nt;X++)_t=Xt[X],b.format!==vi?ut!==null?Ut?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,_t.width,_t.height,ut,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,X,St,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?H&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,_t.width,_t.height,ut,ot,_t.data):e.texImage2D(i.TEXTURE_2D,X,St,_t.width,_t.height,0,ut,ot,_t.data)}else if(b.isDataArrayTexture)if(Ut){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,bt.width,bt.height,bt.depth),H)if(b.layerUpdates.size>0){const X=rp(bt.width,bt.height,b.format,b.type);for(const nt of b.layerUpdates){const mt=bt.data.subarray(nt*X/bt.data.BYTES_PER_ELEMENT,(nt+1)*X/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,bt.width,bt.height,1,ut,ot,mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,ut,ot,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,bt.width,bt.height,bt.depth,0,ut,ot,bt.data);else if(b.isData3DTexture)Ut?(ae&&e.texStorage3D(i.TEXTURE_3D,At,St,bt.width,bt.height,bt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,ut,ot,bt.data)):e.texImage3D(i.TEXTURE_3D,0,St,bt.width,bt.height,bt.depth,0,ut,ot,bt.data);else if(b.isFramebufferTexture){if(ae)if(Ut)e.texStorage2D(i.TEXTURE_2D,At,St,bt.width,bt.height);else{let X=bt.width,nt=bt.height;for(let mt=0;mt<At;mt++)e.texImage2D(i.TEXTURE_2D,mt,St,X,nt,0,ut,ot,null),X>>=1,nt>>=1}}else if(Xt.length>0){if(Ut&&ae){const X=Ct(Xt[0]);e.texStorage2D(i.TEXTURE_2D,At,St,X.width,X.height)}for(let X=0,nt=Xt.length;X<nt;X++)_t=Xt[X],Ut?H&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,ut,ot,_t):e.texImage2D(i.TEXTURE_2D,X,St,ut,ot,_t);b.generateMipmaps=!1}else if(Ut){if(ae){const X=Ct(bt);e.texStorage2D(i.TEXTURE_2D,At,St,X.width,X.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,ot,bt)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,ot,bt);p(b)&&m(at),zt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function it(C,b,F){if(b.image.length!==6)return;const at=Zt(C,b),gt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);const lt=n.get(gt);if(gt.version!==lt.__version||at===!0){e.activeTexture(i.TEXTURE0+F);const zt=Ue.getPrimaries(Ue.workingColorSpace),It=b.colorSpace===Ms?null:Ue.getPrimaries(b.colorSpace),ct=b.colorSpace===Ms||zt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const de=b.isCompressedTexture||b.image[0].isCompressedTexture,bt=b.image[0]&&b.image[0].isDataTexture,ut=[];for(let nt=0;nt<6;nt++)!de&&!bt?ut[nt]=v(b.image[nt],!0,s.maxCubemapSize):ut[nt]=bt?b.image[nt].image:b.image[nt],ut[nt]=Tt(b,ut[nt]);const ot=ut[0],St=o.convert(b.format,b.colorSpace),_t=o.convert(b.type),Xt=w(b.internalFormat,St,_t,b.colorSpace),Ut=b.isVideoTexture!==!0,ae=lt.__version===void 0||at===!0,H=gt.dataReady;let At=A(b,ot);Pt(i.TEXTURE_CUBE_MAP,b);let X;if(de){Ut&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Xt,ot.width,ot.height);for(let nt=0;nt<6;nt++){X=ut[nt].mipmaps;for(let mt=0;mt<X.length;mt++){const K=X[mt];b.format!==vi?St!==null?Ut?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,K.width,K.height,St,K.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,Xt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,K.width,K.height,St,_t,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,Xt,K.width,K.height,0,St,_t,K.data)}}}else{if(X=b.mipmaps,Ut&&ae){X.length>0&&At++;const nt=Ct(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Xt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(bt){Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ut[nt].width,ut[nt].height,St,_t,ut[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,ut[nt].width,ut[nt].height,0,St,_t,ut[nt].data);for(let mt=0;mt<X.length;mt++){const vt=X[mt].image[nt].image;Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,vt.width,vt.height,St,_t,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,Xt,vt.width,vt.height,0,St,_t,vt.data)}}else{Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St,_t,ut[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,St,_t,ut[nt]);for(let mt=0;mt<X.length;mt++){const K=X[mt];Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,St,_t,K.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,Xt,St,_t,K.image[nt])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),lt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function wt(C,b,F,at,gt,lt){const zt=o.convert(F.format,F.colorSpace),It=o.convert(F.type),ct=w(F.internalFormat,zt,It,F.colorSpace);if(!n.get(b).__hasExternalTextures){const bt=Math.max(1,b.width>>lt),ut=Math.max(1,b.height>>lt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,lt,ct,bt,ut,b.depth,0,zt,It,null):e.texImage2D(gt,lt,ct,bt,ut,0,zt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),rt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,gt,n.get(F).__webglTexture,0,st(b)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,gt,n.get(F).__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const at=b.depthTexture,gt=at&&at.isDepthTexture?at.type:null,lt=M(b.stencilBuffer,gt),zt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=st(b);rt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,lt,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,C)}else{const at=b.textures;for(let gt=0;gt<at.length;gt++){const lt=at[gt],zt=o.convert(lt.format,lt.colorSpace),It=o.convert(lt.type),ct=w(lt.internalFormat,zt,It,lt.colorSpace),de=st(b);F&&rt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ct,b.width,b.height):rt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);const at=n.get(b.depthTexture).__webglTexture,gt=st(b);if(b.depthTexture.format===Bo)rt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===Yo)rt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function re(C){const b=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const at=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){const gt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",gt)};at.addEventListener("dispose",gt),b.__depthDisposeCallback=gt}b.__boundDepthTexture=at}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ot(b.__webglFramebuffer,C)}else if(F){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),Lt(b.__webglDepthbuffer[at],C,!1);else{const gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Lt(b.__webglDepthbuffer,C,!1);else{const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,b,F){const at=n.get(C);b!==void 0&&wt(at.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&re(C)}function pe(C){const b=C.texture,F=n.get(C),at=n.get(b);C.addEventListener("dispose",I);const gt=C.textures,lt=C.isWebGLCubeRenderTarget===!0,zt=gt.length>1;if(zt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,r.memory.textures++),lt){F.__webglFramebuffer=[];for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[It]=[];for(let ct=0;ct<b.mipmaps.length;ct++)F.__webglFramebuffer[It][ct]=i.createFramebuffer()}else F.__webglFramebuffer[It]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let It=0;It<b.mipmaps.length;It++)F.__webglFramebuffer[It]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(zt)for(let It=0,ct=gt.length;It<ct;It++){const de=n.get(gt[It]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&rt(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let It=0;It<gt.length;It++){const ct=gt[It];F.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[It]);const de=o.convert(ct.format,ct.colorSpace),bt=o.convert(ct.type),ut=w(ct.internalFormat,de,bt,ct.colorSpace,C.isXRRenderTarget===!0),ot=st(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,ut,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,F.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,b);for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)wt(F.__webglFramebuffer[It][ct],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ct);else wt(F.__webglFramebuffer[It],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);p(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let It=0,ct=gt.length;It<ct;It++){const de=gt[It],bt=n.get(de);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),Pt(i.TEXTURE_2D,de),wt(F.__webglFramebuffer,C,de,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),p(de)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(It=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,at.__webglTexture),Pt(It,b),b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)wt(F.__webglFramebuffer[ct],C,b,i.COLOR_ATTACHMENT0,It,ct);else wt(F.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,It,0);p(b)&&m(It),e.unbindTexture()}C.depthBuffer&&re(C)}function _e(C){const b=C.textures;for(let F=0,at=b.length;F<at;F++){const gt=b[F];if(p(gt)){const lt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,zt=n.get(gt).__webglTexture;e.bindTexture(lt,zt),m(lt),e.unbindTexture()}}}const he=[],R=[];function pt(C){if(C.samples>0){if(rt(C)===!1){const b=C.textures,F=C.width,at=C.height;let gt=i.COLOR_BUFFER_BIT;const lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(C),It=b.length>1;if(It)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[ct]);const de=n.get(b[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,F,at,0,0,F,at,gt,i.NEAREST),c===!0&&(he.length=0,R.length=0,he.push(i.COLOR_ATTACHMENT0+ct),C.depthBuffer&&C.resolveDepthBuffer===!1&&(he.push(lt),R.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,zt.__webglColorRenderbuffer[ct]);const de=n.get(b[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(C){return Math.min(s.maxSamples,C.samples)}function rt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(C){const b=r.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Tt(C,b){const F=C.colorSpace,at=C.format,gt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Ps&&F!==Ms&&(Ue.getTransfer(F)===tn?(at!==vi||gt!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function Ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=E,this.setTexture2D=k,this.setTexture2DArray=Z,this.setTexture3D=O,this.setTextureCube=tt,this.rebindTextures=Kt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=rt}function vy(i,t){function e(n,s=Ms){let o;const r=Ue.getTransfer(s);if(n===ji)return i.UNSIGNED_BYTE;if(n===Gd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yp)return i.BYTE;if(n===$p)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===Vd)return i.INT;if(n===to)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===Jo)return i.HALF_FLOAT;if(n===Zp)return i.ALPHA;if(n===Jp)return i.RGB;if(n===vi)return i.RGBA;if(n===jp)return i.LUMINANCE;if(n===Qp)return i.LUMINANCE_ALPHA;if(n===Bo)return i.DEPTH_COMPONENT;if(n===Yo)return i.DEPTH_STENCIL;if(n===tm)return i.RED;if(n===Xd)return i.RED_INTEGER;if(n===em)return i.RG;if(n===qd)return i.RG_INTEGER;if(n===Yd)return i.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(r===tn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ha)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ha)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cd||n===ld||n===dd||n===hd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===cd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ld)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ud||n===fd||n===pd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ud||n===fd)return r===tn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===pd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===md||n===gd||n===_d||n===vd||n===xd||n===yd||n===wd||n===Md||n===Sd||n===bd||n===Ed||n===Td||n===Ad||n===Rd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===md)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_d)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Md)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ed)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Td)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ad)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rd)return r===tn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===Cd||n===Pd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Xa)return r===tn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nm||n===Id||n===Ld||n===Dd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Xa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Id)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ld)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class xy extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yy={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`;class Sy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new In,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ci({vertexShader:wy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new y(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class by extends io{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null;const v=new Sy,p=e.getContextAttributes();let m=null,w=null;const M=[],A=[],L=new kt;let I=null;const P=new zn;P.layers.enable(1),P.viewport=new Fe;const z=new zn;z.layers.enable(2),z.viewport=new Fe;const et=[P,z],_=new xy;_.layers.enable(1),_.layers.enable(2);let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let wt=M[it];return wt===void 0&&(wt=new Nl,M[it]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(it){let wt=M[it];return wt===void 0&&(wt=new Nl,M[it]=wt),wt.getGripSpace()},this.getHand=function(it){let wt=M[it];return wt===void 0&&(wt=new Nl,M[it]=wt),wt.getHandSpace()};function B(it){const wt=A.indexOf(it.inputSource);if(wt===-1)return;const Lt=M[wt];Lt!==void 0&&(Lt.update(it.inputSource,it.frame,l||r),Lt.dispatchEvent({type:it.type,data:it.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let it=0;it<M.length;it++){const wt=A[it];wt!==null&&(A[it]=null,M[it].disconnect(wt))}E=null,N=null,v.reset(),t.setRenderTarget(m),f=null,h=null,u=null,s=null,w=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const wt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Rs(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let wt=null,Lt=null,Ot=null;p.depth&&(Ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=p.stencil?Yo:Bo,Lt=p.stencil?qo:to);const re={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(re),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new Rs(h.textureWidth,h.textureHeight,{format:vi,type:ji,depthTexture:new vm(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(it){for(let wt=0;wt<it.removed.length;wt++){const Lt=it.removed[wt],Ot=A.indexOf(Lt);Ot>=0&&(A[Ot]=null,M[Ot].disconnect(Lt))}for(let wt=0;wt<it.added.length;wt++){const Lt=it.added[wt];let Ot=A.indexOf(Lt);if(Ot===-1){for(let Kt=0;Kt<M.length;Kt++)if(Kt>=A.length){A.push(Lt),Ot=Kt;break}else if(A[Kt]===null){A[Kt]=Lt,Ot=Kt;break}if(Ot===-1)break}const re=M[Ot];re&&re.connect(Lt)}}const O=new U,tt=new U;function Y(it,wt,Lt){O.setFromMatrixPosition(wt.matrixWorld),tt.setFromMatrixPosition(Lt.matrixWorld);const Ot=O.distanceTo(tt),re=wt.projectionMatrix.elements,Kt=Lt.projectionMatrix.elements,pe=re[14]/(re[10]-1),_e=re[14]/(re[10]+1),he=(re[9]+1)/re[5],R=(re[9]-1)/re[5],pt=(re[8]-1)/re[0],st=(Kt[8]+1)/Kt[0],rt=pe*pt,ht=pe*st,Tt=Ot/(-pt+st),Ct=Tt*-pt;if(wt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Ct),it.translateZ(Tt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),re[10]===-1)it.projectionMatrix.copy(wt.projectionMatrix),it.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{const C=pe+Tt,b=_e+Tt,F=rt-Ct,at=ht+(Ot-Ct),gt=he*_e/b*C,lt=R*_e/b*C;it.projectionMatrix.makePerspective(F,at,gt,lt,C,b),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ft(it,wt){wt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(wt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let wt=it.near,Lt=it.far;v.texture!==null&&(v.depthNear>0&&(wt=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),_.near=z.near=P.near=wt,_.far=z.far=P.far=Lt,(E!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,N=_.far);const Ot=it.parent,re=_.cameras;ft(_,Ot);for(let Kt=0;Kt<re.length;Kt++)ft(re[Kt],Ot);re.length===2?Y(_,P,z):_.projectionMatrix.copy(P.projectionMatrix),Et(it,_,Ot)};function Et(it,wt,Lt){Lt===null?it.matrix.copy(wt.matrixWorld):(it.matrix.copy(Lt.matrixWorld),it.matrix.invert(),it.matrix.multiply(wt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(wt.projectionMatrix),it.projectionMatrixInverse.copy(wt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=$o*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(it){c=it,h!==null&&(h.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Pt=null;function Zt(it,wt){if(d=wt.getViewerPose(l||r),g=wt,d!==null){const Lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Ot=!1;Lt.length!==_.cameras.length&&(_.cameras.length=0,Ot=!0);for(let Kt=0;Kt<Lt.length;Kt++){const pe=Lt[Kt];let _e=null;if(f!==null)_e=f.getViewport(pe);else{const R=u.getViewSubImage(h,pe);_e=R.viewport,Kt===0&&(t.setRenderTargetTextures(w,R.colorTexture,h.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(w))}let he=et[Kt];he===void 0&&(he=new zn,he.layers.enable(Kt),he.viewport=new Fe,et[Kt]=he),he.matrix.fromArray(pe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(pe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_e.x,_e.y,_e.width,_e.height),Kt===0&&(_.matrix.copy(he.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ot===!0&&_.cameras.push(he)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){const Kt=u.getDepthInformation(Lt[0]);Kt&&Kt.isValid&&Kt.texture&&v.init(t,Kt,s.renderState)}}for(let Lt=0;Lt<M.length;Lt++){const Ot=A[Lt],re=M[Lt];Ot!==null&&re!==void 0&&re.update(Ot,wt,l||r)}Pt&&Pt(it,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),g=null}const ne=new gm;ne.setAnimationLoop(Zt),this.setAnimationLoop=function(it){Pt=it},this.dispose=function(){}}}const Ws=new Ri,Ey=new ke;function Ty(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,um(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,M,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,A)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,w,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const w=t.get(m),M=w.envMap,A=w.envMapRotation;M&&(p.envMap.value=M,Ws.copy(A),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),p.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(Ws)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,w,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ay(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const A=M.program;n.uniformBlockBinding(w,A)}function l(w,M){let A=s[w.id];A===void 0&&(g(w),A=d(w),s[w.id]=A,w.addEventListener("dispose",p));const L=M.program;n.updateUBOMapping(w,L);const I=t.render.frame;o[w.id]!==I&&(h(w),o[w.id]=I)}function d(w){const M=u();w.__bindingPointIndex=M;const A=i.createBuffer(),L=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,A),A}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const M=s[w.id],A=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let I=0,P=A.length;I<P;I++){const z=Array.isArray(A[I])?A[I]:[A[I]];for(let et=0,_=z.length;et<_;et++){const E=z[et];if(f(E,I,et,L)===!0){const N=E.__offset,B=Array.isArray(E.value)?E.value:[E.value];let k=0;for(let Z=0;Z<B.length;Z++){const O=B[Z],tt=v(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,N+k,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,M,A,L){const I=w.value,P=M+"_"+A;if(L[P]===void 0)return typeof I=="number"||typeof I=="boolean"?L[P]=I:L[P]=I.clone(),!0;{const z=L[P];if(typeof I=="number"||typeof I=="boolean"){if(z!==I)return L[P]=I,!0}else if(z.equals(I)===!1)return z.copy(I),!0}return!1}function g(w){const M=w.uniforms;let A=0;const L=16;for(let P=0,z=M.length;P<z;P++){const et=Array.isArray(M[P])?M[P]:[M[P]];for(let _=0,E=et.length;_<E;_++){const N=et[_],B=Array.isArray(N.value)?N.value:[N.value];for(let k=0,Z=B.length;k<Z;k++){const O=B[k],tt=v(O),Y=A%L,ft=Y%tt.boundary,Et=Y+ft;A+=ft,Et!==0&&L-Et<tt.storage&&(A+=L-Et),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=A,A+=tt.storage}}}const I=A%L;return I>0&&(A+=L-I),w.__size=A,w.__cache={},this}function v(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){const M=w.target;M.removeEventListener("dispose",p);const A=r.indexOf(M.__bindingPointIndex);r.splice(A,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Ry{constructor(t={}){const{canvas:e=m1(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=bs,this.toneMappingExposure=1;const M=this;let A=!1,L=0,I=0,P=null,z=-1,et=null;const _=new Fe,E=new Fe;let N=null;const B=new ce(0);let k=0,Z=e.width,O=e.height,tt=1,Y=null,ft=null;const Et=new Fe(0,0,Z,O),Pt=new Fe(0,0,Z,O);let Zt=!1;const ne=new jd;let it=!1,wt=!1;const Lt=new ke,Ot=new ke,re=new U,Kt=new Fe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function he(){return P===null?tt:1}let R=n;function pt(S,V){return e.getContext(S,V)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hd}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",K,!1),R===null){const V="webgl2";if(R=pt(V,S),R===null)throw pt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let st,rt,ht,Tt,Ct,C,b,F,at,gt,lt,zt,It,ct,de,bt,ut,ot,St,_t,Xt,Ut,ae,H;function At(){st=new Dv(R),st.init(),Ut=new vy(R,st),rt=new Av(R,st,t,Ut),ht=new my(R),rt.reverseDepthBuffer&&ht.buffers.depth.setReversed(!0),Tt=new Fv(R),Ct=new ty,C=new _y(R,st,ht,Ct,rt,Ut,Tt),b=new Cv(M),F=new Lv(M),at=new G1(R),ae=new Ev(R,at),gt=new Uv(R,at,Tt,ae),lt=new Bv(R,gt,at,Tt),St=new Ov(R,rt,C),bt=new Rv(Ct),zt=new Qx(M,b,F,st,rt,ae,bt),It=new Ty(M,Ct),ct=new ny,de=new cy(st),ot=new bv(M,b,F,ht,lt,h,c),ut=new fy(M,lt,rt),H=new Ay(R,Tt,rt,ht),_t=new Tv(R,st,Tt),Xt=new Nv(R,st,Tt),Tt.programs=zt.programs,M.capabilities=rt,M.extensions=st,M.properties=Ct,M.renderLists=ct,M.shadowMap=ut,M.state=ht,M.info=Tt}At();const X=new by(M,R);this.xr=X,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(S){S!==void 0&&(tt=S,this.setSize(Z,O,!1))},this.getSize=function(S){return S.set(Z,O)},this.setSize=function(S,V,W=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,O=V,e.width=Math.floor(S*tt),e.height=Math.floor(V*tt),W===!0&&(e.style.width=S+"px",e.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(Z*tt,O*tt).floor()},this.setDrawingBufferSize=function(S,V,W){Z=S,O=V,tt=W,e.width=Math.floor(S*W),e.height=Math.floor(V*W),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(_)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,V,W,$){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,V,W,$),ht.viewport(_.copy(Et).multiplyScalar(tt).round())},this.getScissor=function(S){return S.copy(Pt)},this.setScissor=function(S,V,W,$){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,V,W,$),ht.scissor(E.copy(Pt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){ht.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){Y=S},this.setTransparentSort=function(S){ft=S},this.getClearColor=function(S){return S.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(S=!0,V=!0,W=!0){let $=0;if(S){let q=!1;if(P!==null){const Rt=P.texture.format;q=Rt===Yd||Rt===qd||Rt===Xd}if(q){const Rt=P.texture.type,Nt=Rt===ji||Rt===to||Rt===Vr||Rt===qo||Rt===Gd||Rt===Wd,Wt=ot.getClearColor(),Ht=ot.getClearAlpha(),ee=Wt.r,te=Wt.g,Vt=Wt.b;Nt?(f[0]=ee,f[1]=te,f[2]=Vt,f[3]=Ht,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=ee,g[1]=te,g[2]=Vt,g[3]=Ht,R.clearBufferiv(R.COLOR,0,g))}else $|=R.COLOR_BUFFER_BIT}V&&($|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",K,!1),ct.dispose(),de.dispose(),Ct.dispose(),b.dispose(),F.dispose(),lt.dispose(),ae.dispose(),H.dispose(),zt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Re),X.removeEventListener("sessionend",Ve),Ge.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=Tt.autoReset,V=ut.enabled,W=ut.autoUpdate,$=ut.needsUpdate,q=ut.type;At(),Tt.autoReset=S,ut.enabled=V,ut.autoUpdate=W,ut.needsUpdate=$,ut.type=q}function K(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function vt(S){const V=S.target;V.removeEventListener("dispose",vt),Gt(V)}function Gt(S){se(S),Ct.remove(S)}function se(S){const V=Ct.get(S).programs;V!==void 0&&(V.forEach(function(W){zt.releaseProgram(W)}),S.isShaderMaterial&&zt.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,W,$,q,Rt){V===null&&(V=pe);const Nt=q.isMesh&&q.matrixWorld.determinant()<0,Wt=Ce(S,V,W,$,q);ht.setMaterial($,Nt);let Ht=W.index,ee=1;if($.wireframe===!0){if(Ht=gt.getWireframeAttribute(W),Ht===void 0)return;ee=2}const te=W.drawRange,Vt=W.attributes.position;let Se=te.start*ee,Oe=(te.start+te.count)*ee;Rt!==null&&(Se=Math.max(Se,Rt.start*ee),Oe=Math.min(Oe,(Rt.start+Rt.count)*ee)),Ht!==null?(Se=Math.max(Se,0),Oe=Math.min(Oe,Ht.count)):Vt!=null&&(Se=Math.max(Se,0),Oe=Math.min(Oe,Vt.count));const je=Oe-Se;if(je<0||je===1/0)return;ae.setup(q,$,Wt,W,Ht);let vn,Ee=_t;if(Ht!==null&&(vn=at.get(Ht),Ee=Xt,Ee.setIndex(vn)),q.isMesh)$.wireframe===!0?(ht.setLineWidth($.wireframeLinewidth*he()),Ee.setMode(R.LINES)):Ee.setMode(R.TRIANGLES);else if(q.isLine){let Yt=$.linewidth;Yt===void 0&&(Yt=1),ht.setLineWidth(Yt*he()),q.isLineSegments?Ee.setMode(R.LINES):q.isLineLoop?Ee.setMode(R.LINE_LOOP):Ee.setMode(R.LINE_STRIP)}else q.isPoints?Ee.setMode(R.POINTS):q.isSprite&&Ee.setMode(R.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ee.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Yt=q._multiDrawStarts,qe=q._multiDrawCounts,we=q._multiDrawCount,cn=Ht?at.get(Ht).bytesPerElement:1,es=Ct.get($).currentProgram.getUniforms();for(let Dn=0;Dn<we;Dn++)es.setValue(R,"_gl_DrawID",Dn),Ee.render(Yt[Dn]/cn,qe[Dn])}else if(q.isInstancedMesh)Ee.renderInstances(Se,je,q.count);else if(W.isInstancedBufferGeometry){const Yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,qe=Math.min(W.instanceCount,Yt);Ee.renderInstances(Se,je,qe)}else Ee.render(Se,je)};function Qt(S,V,W){S.transparent===!0&&S.side===en&&S.forceSinglePass===!1?(S.side=Hn,S.needsUpdate=!0,nn(S,V,W),S.side=As,S.needsUpdate=!0,nn(S,V,W),S.side=en):nn(S,V,W)}this.compile=function(S,V,W=null){W===null&&(W=S),p=de.get(W),p.init(V),w.push(p),W.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),S!==W&&S.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const $=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Rt=q.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){const Wt=Rt[Nt];Qt(Wt,W,q),$.add(Wt)}else Qt(Rt,W,q),$.add(Rt)}),w.pop(),p=null,$},this.compileAsync=function(S,V,W=null){const $=this.compile(S,V,W);return new Promise(q=>{function Rt(){if($.forEach(function(Nt){Ct.get(Nt).currentProgram.isReady()&&$.delete(Nt)}),$.size===0){q(S);return}setTimeout(Rt,10)}st.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let fe=null;function Je(S){fe&&fe(S)}function Re(){Ge.stop()}function Ve(){Ge.start()}const Ge=new gm;Ge.setAnimationLoop(Je),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(S){fe=S,X.setAnimationLoop(S),S===null?Ge.stop():Ge.start()},X.addEventListener("sessionstart",Re),X.addEventListener("sessionend",Ve),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(V),V=X.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,V,P),p=de.get(S,w.length),p.init(V),w.push(p),Ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ne.setFromProjectionMatrix(Ot),wt=this.localClippingEnabled,it=bt.init(this.clippingPlanes,wt),v=ct.get(S,m.length),v.init(),m.push(v),X.enabled===!0&&X.isPresenting===!0){const Rt=M.xr.getDepthSensingMesh();Rt!==null&&Gn(Rt,V,-1/0,M.sortObjects)}Gn(S,V,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Y,ft),_e=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,_e&&ot.addToRenderList(v,S),this.info.render.frame++,it===!0&&bt.beginShadows();const W=p.state.shadowsArray;ut.render(W,S,V),it===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,q=v.transmissive;if(p.setupLights(),V.isArrayCamera){const Rt=V.cameras;if(q.length>0)for(let Nt=0,Wt=Rt.length;Nt<Wt;Nt++){const Ht=Rt[Nt];qn($,q,S,Ht)}_e&&ot.render(S);for(let Nt=0,Wt=Rt.length;Nt<Wt;Nt++){const Ht=Rt[Nt];Xn(v,S,Ht,Ht.viewport)}}else q.length>0&&qn($,q,S,V),_e&&ot.render(S),Xn(v,S,V);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(M,S,V),ae.resetDefaultState(),z=-1,et=null,w.pop(),w.length>0?(p=w[w.length-1],it===!0&&bt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Gn(S,V,W,$){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ne.intersectsSprite(S)){$&&Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ot);const Nt=lt.update(S),Wt=S.material;Wt.visible&&v.push(S,Nt,Wt,W,Kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ne.intersectsObject(S))){const Nt=lt.update(S),Wt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Kt.copy(S.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Kt.copy(Nt.boundingSphere.center)),Kt.applyMatrix4(S.matrixWorld).applyMatrix4(Ot)),Array.isArray(Wt)){const Ht=Nt.groups;for(let ee=0,te=Ht.length;ee<te;ee++){const Vt=Ht[ee],Se=Wt[Vt.materialIndex];Se&&Se.visible&&v.push(S,Nt,Se,W,Kt.z,Vt)}}else Wt.visible&&v.push(S,Nt,Wt,W,Kt.z,null)}}const Rt=S.children;for(let Nt=0,Wt=Rt.length;Nt<Wt;Nt++)Gn(Rt[Nt],V,W,$)}function Xn(S,V,W,$){const q=S.opaque,Rt=S.transmissive,Nt=S.transparent;p.setupLightsView(W),it===!0&&bt.setGlobalState(M.clippingPlanes,W),$&&ht.viewport(_.copy($)),q.length>0&&ve(q,V,W),Rt.length>0&&ve(Rt,V,W),Nt.length>0&&ve(Nt,V,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function qn(S,V,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Rs(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Jo:ji,minFilter:js,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Rt=p.state.transmissionRenderTarget[$.id],Nt=$.viewport||_;Rt.setSize(Nt.z,Nt.w);const Wt=M.getRenderTarget();M.setRenderTarget(Rt),M.getClearColor(B),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),_e&&ot.render(W);const Ht=M.toneMapping;M.toneMapping=bs;const ee=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),it===!0&&bt.setGlobalState(M.clippingPlanes,$),ve(S,W,$),C.updateMultisampleRenderTarget(Rt),C.updateRenderTargetMipmap(Rt),st.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Vt=0,Se=V.length;Vt<Se;Vt++){const Oe=V[Vt],je=Oe.object,vn=Oe.geometry,Ee=Oe.material,Yt=Oe.group;if(Ee.side===en&&je.layers.test($.layers)){const qe=Ee.side;Ee.side=Hn,Ee.needsUpdate=!0,pn(je,W,$,vn,Ee,Yt),Ee.side=qe,Ee.needsUpdate=!0,te=!0}}te===!0&&(C.updateMultisampleRenderTarget(Rt),C.updateRenderTargetMipmap(Rt))}M.setRenderTarget(Wt),M.setClearColor(B,k),ee!==void 0&&($.viewport=ee),M.toneMapping=Ht}function ve(S,V,W){const $=V.isScene===!0?V.overrideMaterial:null;for(let q=0,Rt=S.length;q<Rt;q++){const Nt=S[q],Wt=Nt.object,Ht=Nt.geometry,ee=$===null?Nt.material:$,te=Nt.group;Wt.layers.test(W.layers)&&pn(Wt,V,W,Ht,ee,te)}}function pn(S,V,W,$,q,Rt){S.onBeforeRender(M,V,W,$,q,Rt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(M,V,W,$,S,Rt),q.transparent===!0&&q.side===en&&q.forceSinglePass===!1?(q.side=Hn,q.needsUpdate=!0,M.renderBufferDirect(W,V,$,q,S,Rt),q.side=As,q.needsUpdate=!0,M.renderBufferDirect(W,V,$,q,S,Rt),q.side=en):M.renderBufferDirect(W,V,$,q,S,Rt),S.onAfterRender(M,V,W,$,q,Rt)}function nn(S,V,W){V.isScene!==!0&&(V=pe);const $=Ct.get(S),q=p.state.lights,Rt=p.state.shadowsArray,Nt=q.state.version,Wt=zt.getParameters(S,q.state,Rt,V,W),Ht=zt.getProgramCacheKey(Wt);let ee=$.programs;$.environment=S.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(S.isMeshStandardMaterial?F:b).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,ee===void 0&&(S.addEventListener("dispose",vt),ee=new Map,$.programs=ee);let te=ee.get(Ht);if(te!==void 0){if($.currentProgram===te&&$.lightsStateVersion===Nt)return Te(S,Wt),te}else Wt.uniforms=zt.getUniforms(S),S.onBeforeCompile(Wt,M),te=zt.acquireProgram(Wt,Ht),ee.set(Ht,te),$.uniforms=Wt.uniforms;const Vt=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Vt.clippingPlanes=bt.uniform),Te(S,Wt),$.needsLights=xt(S),$.lightsStateVersion=Nt,$.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.lightProbe.value=q.state.probe,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.directionalShadowMap.value=q.state.directionalShadowMap,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotShadowMap.value=q.state.spotShadowMap,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMap.value=q.state.pointShadowMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=te,$.uniformsList=null,te}function Sn(S){if(S.uniformsList===null){const V=S.currentProgram.getUniforms();S.uniformsList=Ya.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function Te(S,V){const W=Ct.get(S);W.outputColorSpace=V.outputColorSpace,W.batching=V.batching,W.batchingColor=V.batchingColor,W.instancing=V.instancing,W.instancingColor=V.instancingColor,W.instancingMorph=V.instancingMorph,W.skinning=V.skinning,W.morphTargets=V.morphTargets,W.morphNormals=V.morphNormals,W.morphColors=V.morphColors,W.morphTargetsCount=V.morphTargetsCount,W.numClippingPlanes=V.numClippingPlanes,W.numIntersection=V.numClipIntersection,W.vertexAlphas=V.vertexAlphas,W.vertexTangents=V.vertexTangents,W.toneMapping=V.toneMapping}function Ce(S,V,W,$,q){V.isScene!==!0&&(V=pe),C.resetTextureUnits();const Rt=V.fog,Nt=$.isMeshStandardMaterial?V.environment:null,Wt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ps,Ht=($.isMeshStandardMaterial?F:b).get($.envMap||Nt),ee=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,te=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!W.morphAttributes.position,Se=!!W.morphAttributes.normal,Oe=!!W.morphAttributes.color;let je=bs;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(je=M.toneMapping);const vn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=vn!==void 0?vn.length:0,Yt=Ct.get($),qe=p.state.lights;if(it===!0&&(wt===!0||S!==et)){const Un=S===et&&$.id===z;bt.setState($,S,Un)}let we=!1;$.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==qe.state.version||Yt.outputColorSpace!==Wt||q.isBatchedMesh&&Yt.batching===!1||!q.isBatchedMesh&&Yt.batching===!0||q.isBatchedMesh&&Yt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Yt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Yt.instancing===!1||!q.isInstancedMesh&&Yt.instancing===!0||q.isSkinnedMesh&&Yt.skinning===!1||!q.isSkinnedMesh&&Yt.skinning===!0||q.isInstancedMesh&&Yt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Yt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Yt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Yt.instancingMorph===!1&&q.morphTexture!==null||Yt.envMap!==Ht||$.fog===!0&&Yt.fog!==Rt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==ee||Yt.vertexTangents!==te||Yt.morphTargets!==Vt||Yt.morphNormals!==Se||Yt.morphColors!==Oe||Yt.toneMapping!==je||Yt.morphTargetsCount!==Ee)&&(we=!0):(we=!0,Yt.__version=$.version);let cn=Yt.currentProgram;we===!0&&(cn=nn($,V,q));let es=!1,Dn=!1,Is=!1;const sn=cn.getUniforms(),ai=Yt.uniforms;if(ht.useProgram(cn.program)&&(es=!0,Dn=!0,Is=!0),$.id!==z&&(z=$.id,Dn=!0),es||et!==S){rt.reverseDepthBuffer?(Lt.copy(S.projectionMatrix),_1(Lt),v1(Lt),sn.setValue(R,"projectionMatrix",Lt)):sn.setValue(R,"projectionMatrix",S.projectionMatrix),sn.setValue(R,"viewMatrix",S.matrixWorldInverse);const Un=sn.map.cameraPosition;Un!==void 0&&Un.setValue(R,re.setFromMatrixPosition(S.matrixWorld)),rt.logarithmicDepthBuffer&&sn.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&sn.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),et!==S&&(et=S,Dn=!0,Is=!0)}if(q.isSkinnedMesh){sn.setOptional(R,q,"bindMatrix"),sn.setOptional(R,q,"bindMatrixInverse");const Un=q.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),sn.setValue(R,"boneTexture",Un.boneTexture,C))}q.isBatchedMesh&&(sn.setOptional(R,q,"batchingTexture"),sn.setValue(R,"batchingTexture",q._matricesTexture,C),sn.setOptional(R,q,"batchingIdTexture"),sn.setValue(R,"batchingIdTexture",q._indirectTexture,C),sn.setOptional(R,q,"batchingColorTexture"),q._colorsTexture!==null&&sn.setValue(R,"batchingColorTexture",q._colorsTexture,C));const oo=W.morphAttributes;if((oo.position!==void 0||oo.normal!==void 0||oo.color!==void 0)&&St.update(q,W,cn),(Dn||Yt.receiveShadow!==q.receiveShadow)&&(Yt.receiveShadow=q.receiveShadow,sn.setValue(R,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ai.envMap.value=Ht,ai.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(ai.envMapIntensity.value=V.environmentIntensity),Dn&&(sn.setValue(R,"toneMappingExposure",M.toneMappingExposure),Yt.needsLights&&Ie(ai,Is),Rt&&$.fog===!0&&It.refreshFogUniforms(ai,Rt),It.refreshMaterialUniforms(ai,$,tt,O,p.state.transmissionRenderTarget[S.id]),Ya.upload(R,Sn(Yt),ai,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ya.upload(R,Sn(Yt),ai,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&sn.setValue(R,"center",q.center),sn.setValue(R,"modelViewMatrix",q.modelViewMatrix),sn.setValue(R,"normalMatrix",q.normalMatrix),sn.setValue(R,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Un=$.uniformsGroups;for(let ro=0,Qn=Un.length;ro<Qn;ro++){const ci=Un[ro];H.update(ci,cn),H.bind(ci,cn)}}return cn}function Ie(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function xt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,V,W){Ct.get(S.texture).__webglTexture=V,Ct.get(S.depthTexture).__webglTexture=W;const $=Ct.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,V){const W=Ct.get(S);W.__webglFramebuffer=V,W.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(S,V=0,W=0){P=S,L=V,I=W;let $=!0,q=null,Rt=!1,Nt=!1;if(S){const Ht=Ct.get(S);if(Ht.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Ht.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(Ht.__hasExternalTextures)C.rebindTextures(S,Ct.get(S.texture).__webglTexture,Ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Vt=S.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&Ct.has(Vt)&&(S.width!==Vt.image.width||S.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}const ee=S.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Nt=!0);const te=Ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(te[V])?q=te[V][W]:q=te[V],Rt=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?q=Ct.get(S).__webglMultisampledFramebuffer:Array.isArray(te)?q=te[W]:q=te,_.copy(S.viewport),E.copy(S.scissor),N=S.scissorTest}else _.copy(Et).multiplyScalar(tt).floor(),E.copy(Pt).multiplyScalar(tt).floor(),N=Zt;if(ht.bindFramebuffer(R.FRAMEBUFFER,q)&&$&&ht.drawBuffers(S,q),ht.viewport(_),ht.scissor(E),ht.setScissorTest(N),Rt){const Ht=Ct.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ht.__webglTexture,W)}else if(Nt){const Ht=Ct.get(S.texture),ee=V||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.__webglTexture,W||0,ee)}z=-1},this.readRenderTargetPixels=function(S,V,W,$,q,Rt,Nt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Wt=Wt[Nt]),Wt){ht.bindFramebuffer(R.FRAMEBUFFER,Wt);try{const Ht=S.texture,ee=Ht.format,te=Ht.type;if(!rt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-$&&W>=0&&W<=S.height-q&&R.readPixels(V,W,$,q,Ut.convert(ee),Ut.convert(te),Rt)}finally{const Ht=P!==null?Ct.get(P).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(S,V,W,$,q,Rt,Nt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Wt=Wt[Nt]),Wt){const Ht=S.texture,ee=Ht.format,te=Ht.type;if(!rt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=S.width-$&&W>=0&&W<=S.height-q){ht.bindFramebuffer(R.FRAMEBUFFER,Wt);const Vt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Vt),R.bufferData(R.PIXEL_PACK_BUFFER,Rt.byteLength,R.STREAM_READ),R.readPixels(V,W,$,q,Ut.convert(ee),Ut.convert(te),0);const Se=P!==null?Ct.get(P).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Se);const Oe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await g1(R,Oe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Vt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Rt),R.deleteBuffer(Vt),R.deleteSync(Oe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,V=null,W=0){S.isTexture!==!0&&(qa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1]);const $=Math.pow(2,-W),q=Math.floor(S.image.width*$),Rt=Math.floor(S.image.height*$),Nt=V!==null?V.x:0,Wt=V!==null?V.y:0;C.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,Nt,Wt,q,Rt),ht.unbindTexture()},this.copyTextureToTexture=function(S,V,W=null,$=null,q=0){S.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],V=arguments[2],q=arguments[3]||0,W=null);let Rt,Nt,Wt,Ht,ee,te;W!==null?(Rt=W.max.x-W.min.x,Nt=W.max.y-W.min.y,Wt=W.min.x,Ht=W.min.y):(Rt=S.image.width,Nt=S.image.height,Wt=0,Ht=0),$!==null?(ee=$.x,te=$.y):(ee=0,te=0);const Vt=Ut.convert(V.format),Se=Ut.convert(V.type);C.setTexture2D(V,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,V.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,V.unpackAlignment);const Oe=R.getParameter(R.UNPACK_ROW_LENGTH),je=R.getParameter(R.UNPACK_IMAGE_HEIGHT),vn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ee=R.getParameter(R.UNPACK_SKIP_ROWS),Yt=R.getParameter(R.UNPACK_SKIP_IMAGES),qe=S.isCompressedTexture?S.mipmaps[q]:S.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,qe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,qe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ht),S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,q,ee,te,Rt,Nt,Vt,Se,qe.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,q,ee,te,qe.width,qe.height,Vt,qe.data):R.texSubImage2D(R.TEXTURE_2D,q,ee,te,Rt,Nt,Vt,Se,qe),R.pixelStorei(R.UNPACK_ROW_LENGTH,Oe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,je),R.pixelStorei(R.UNPACK_SKIP_PIXELS,vn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ee),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Yt),q===0&&V.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(S,V,W=null,$=null,q=0){S.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,S=arguments[2],V=arguments[3],q=arguments[4]||0);let Rt,Nt,Wt,Ht,ee,te,Vt,Se,Oe;const je=S.isCompressedTexture?S.mipmaps[q]:S.image;W!==null?(Rt=W.max.x-W.min.x,Nt=W.max.y-W.min.y,Wt=W.max.z-W.min.z,Ht=W.min.x,ee=W.min.y,te=W.min.z):(Rt=je.width,Nt=je.height,Wt=je.depth,Ht=0,ee=0,te=0),$!==null?(Vt=$.x,Se=$.y,Oe=$.z):(Vt=0,Se=0,Oe=0);const vn=Ut.convert(V.format),Ee=Ut.convert(V.type);let Yt;if(V.isData3DTexture)C.setTexture3D(V,0),Yt=R.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)C.setTexture2DArray(V,0),Yt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,V.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,V.unpackAlignment);const qe=R.getParameter(R.UNPACK_ROW_LENGTH),we=R.getParameter(R.UNPACK_IMAGE_HEIGHT),cn=R.getParameter(R.UNPACK_SKIP_PIXELS),es=R.getParameter(R.UNPACK_SKIP_ROWS),Dn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,je.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,je.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ht),R.pixelStorei(R.UNPACK_SKIP_ROWS,ee),R.pixelStorei(R.UNPACK_SKIP_IMAGES,te),S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Yt,q,Vt,Se,Oe,Rt,Nt,Wt,vn,Ee,je.data):V.isCompressedArrayTexture?R.compressedTexSubImage3D(Yt,q,Vt,Se,Oe,Rt,Nt,Wt,vn,je.data):R.texSubImage3D(Yt,q,Vt,Se,Oe,Rt,Nt,Wt,vn,Ee,je),R.pixelStorei(R.UNPACK_ROW_LENGTH,qe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,we),R.pixelStorei(R.UNPACK_SKIP_PIXELS,cn),R.pixelStorei(R.UNPACK_SKIP_ROWS,es),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Dn),q===0&&V.generateMipmaps&&R.generateMipmap(Yt),ht.unbindTexture()},this.initRenderTarget=function(S){Ct.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){L=0,I=0,P=null,ht.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Kd?"display-p3":"srgb",e.unpackColorSpace=Ue.workingColorSpace===fc?"display-p3":"srgb"}}class Kr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new Kr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class th extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nd,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fn=new U;class oc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),o=Be(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Od extends jo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Po;const Tr=new U,Io=new U,Lo=new U,Do=new kt,Ar=new kt,Sm=new ke,Ca=new U,Rr=new U,Pa=new U,ap=new kt,Fl=new kt,cp=new kt;class lp extends fn{constructor(t=new Od){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new En;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cy(e,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new oc(n,3,0,!1)),Po.setAttribute("uv",new oc(n,2,3,!1))}this.geometry=Po,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),Sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Lo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ia(Ca.set(-.5,-.5,0),Lo,r,Io,s,o),Ia(Rr.set(.5,-.5,0),Lo,r,Io,s,o),Ia(Pa.set(.5,.5,0),Lo,r,Io,s,o),ap.set(0,0),Fl.set(1,0),cp.set(1,1);let a=t.ray.intersectTriangle(Ca,Rr,Pa,!1,Tr);if(a===null&&(Ia(Rr.set(-.5,.5,0),Lo,r,Io,s,o),Fl.set(0,1),a=t.ray.intersectTriangle(Ca,Pa,Rr,!1,Tr),a===null))return;const c=t.ray.origin.distanceTo(Tr);c<t.near||c>t.far||e.push({distance:c,point:Tr.clone(),uv:si.getInterpolation(Tr,Ca,Rr,Pa,ap,Fl,cp,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ia(i,t,e,n,s,o){Do.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ar.x=o*Do.x-s*Do.y,Ar.y=s*Do.x+o*Do.y):Ar.copy(Do),i.copy(t),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(Sm)}class rn extends In{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],h=n[s+1]-d,f=(r-d)/h;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new kt:new U);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],o=[],r=[],a=new U,c=new ke;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}o[0]=new U,r[0]=new U;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(wn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(wn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class eh extends Pi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Py extends eh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function nh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,u){let h=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+u)+(c-a)/u;h*=d,f*=d,s(r,a,h,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const La=new U,Ol=new nh,Bl=new nh,zl=new nh;class bm extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(La.subVectors(s[0],s[1]).add(s[0]),l=La);const u=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(La.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=La),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ol.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,g,v,p),Bl.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,g,v,p),zl.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Bl.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),zl.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(Ol.calc(c),Bl.calc(c),zl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function dp(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Iy(i,t){const e=1-i;return e*e*t}function Ly(i,t){return 2*(1-i)*i*t}function Dy(i,t){return i*i*t}function Or(i,t,e,n){return Iy(i,t)+Ly(i,e)+Dy(i,n)}function Uy(i,t){const e=1-i;return e*e*e*t}function Ny(i,t){const e=1-i;return 3*e*e*i*t}function Fy(i,t){return 3*(1-i)*i*i*t}function Oy(i,t){return i*i*i*t}function Br(i,t,e,n,s){return Uy(i,t)+Ny(i,e)+Fy(i,n)+Oy(i,s)}class Em extends Pi{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Br(t,s.x,o.x,r.x,a.x),Br(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class By extends Pi{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Br(t,s.x,o.x,r.x,a.x),Br(t,s.y,o.y,r.y,a.y),Br(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tm extends Pi{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zy extends Pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Am extends Pi{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Or(t,s.x,o.x,r.x),Or(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ky extends Pi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Or(t,s.x,o.x,r.x),Or(t,s.y,o.y,r.y),Or(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rm extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(dp(a,c.x,l.x,d.x,u.x),dp(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var hp=Object.freeze({__proto__:null,ArcCurve:Py,CatmullRomCurve3:bm,CubicBezierCurve:Em,CubicBezierCurve3:By,EllipseCurve:eh,LineCurve:Tm,LineCurve3:zy,QuadraticBezierCurve:Am,QuadraticBezierCurve3:ky,SplineCurve:Rm});class Hy extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hp[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new hp[s.type]().fromJSON(s))}return this}}class Vy extends Hy{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Tm(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Am(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Em(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Rm(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new eh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ih extends En{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=wn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,u=new U,h=new kt,f=new U,g=new U,v=new U;let p=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let w=0;w<=e;w++){const M=n+w*d*s,A=Math.sin(M),L=Math.cos(M);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*A,u.y=t[I].y,u.z=t[I].x*L,r.push(u.x,u.y,u.z),h.x=w/e,h.y=I/(t.length-1),a.push(h.x,h.y);const P=c[3*I+0]*A,z=c[3*I+1],et=c[3*I+0]*L;l.push(P,z,et)}}for(let w=0;w<e;w++)for(let M=0;M<t.length-1;M++){const A=M+w*t.length,L=A,I=A+t.length,P=A+t.length+1,z=A+1;o.push(L,I,z),o.push(P,z,I)}this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.points,t.segments,t.phiStart,t.phiLength)}}class Jn extends ih{constructor(t=1,e=1,n=4,s=8){const o=new Vy;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Jn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Qi extends En{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new U,d=new kt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class dt extends En{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;w(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function w(){const A=new U,L=new U;let I=0;const P=(e-t)/n;for(let z=0;z<=o;z++){const et=[],_=z/o,E=_*(e-t)+t;for(let N=0;N<=s;N++){const B=N/s,k=B*c+a,Z=Math.sin(k),O=Math.cos(k);L.x=E*Z,L.y=-_*n+p,L.z=E*O,u.push(L.x,L.y,L.z),A.set(Z,P,O).normalize(),h.push(A.x,A.y,A.z),f.push(B,1-_),et.push(g++)}v.push(et)}for(let z=0;z<s;z++)for(let et=0;et<o;et++){const _=v[et][z],E=v[et+1][z],N=v[et+1][z+1],B=v[et][z+1];t>0&&(d.push(_,E,B),I+=3),e>0&&(d.push(E,N,B),I+=3)}l.addGroup(m,I,0),m+=I}function M(A){const L=g,I=new kt,P=new U;let z=0;const et=A===!0?t:e,_=A===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*_,0),h.push(0,_,0),f.push(.5,.5),g++;const E=g;for(let N=0;N<=s;N++){const k=N/s*c+a,Z=Math.cos(k),O=Math.sin(k);P.x=et*O,P.y=p*_,P.z=et*Z,u.push(P.x,P.y,P.z),h.push(0,_,0),I.x=Z*.5+.5,I.y=O*.5*_+.5,f.push(I.x,I.y),g++}for(let N=0;N<s;N++){const B=L+N,k=E+N;A===!0?d.push(k,k+1,B):d.push(k+1,k,B),z+=3}l.addGroup(m,z,A===!0?1:2),m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wn extends dt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sh extends En{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const M=new U,A=new U,L=new U;for(let I=0;I<e.length;I+=3)f(e[I+0],M),f(e[I+1],A),f(e[I+2],L),c(M,A,L,w)}function c(w,M,A,L){const I=L+1,P=[];for(let z=0;z<=I;z++){P[z]=[];const et=w.clone().lerp(A,z/I),_=M.clone().lerp(A,z/I),E=I-z;for(let N=0;N<=E;N++)N===0&&z===I?P[z][N]=et:P[z][N]=et.clone().lerp(_,N/E)}for(let z=0;z<I;z++)for(let et=0;et<2*(I-z)-1;et++){const _=Math.floor(et/2);et%2===0?(h(P[z][_+1]),h(P[z+1][_]),h(P[z][_])):(h(P[z][_+1]),h(P[z+1][_+1]),h(P[z+1][_]))}}function l(w){const M=new U;for(let A=0;A<o.length;A+=3)M.x=o[A+0],M.y=o[A+1],M.z=o[A+2],M.normalize().multiplyScalar(w),o[A+0]=M.x,o[A+1]=M.y,o[A+2]=M.z}function d(){const w=new U;for(let M=0;M<o.length;M+=3){w.x=o[M+0],w.y=o[M+1],w.z=o[M+2];const A=p(w)/2/Math.PI+.5,L=m(w)/Math.PI+.5;r.push(A,1-L)}g(),u()}function u(){for(let w=0;w<r.length;w+=6){const M=r[w+0],A=r[w+2],L=r[w+4],I=Math.max(M,A,L),P=Math.min(M,A,L);I>.9&&P<.1&&(M<.2&&(r[w+0]+=1),A<.2&&(r[w+2]+=1),L<.2&&(r[w+4]+=1))}}function h(w){o.push(w.x,w.y,w.z)}function f(w,M){const A=w*3;M.x=t[A+0],M.y=t[A+1],M.z=t[A+2]}function g(){const w=new U,M=new U,A=new U,L=new U,I=new kt,P=new kt,z=new kt;for(let et=0,_=0;et<o.length;et+=9,_+=6){w.set(o[et+0],o[et+1],o[et+2]),M.set(o[et+3],o[et+4],o[et+5]),A.set(o[et+6],o[et+7],o[et+8]),I.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),z.set(r[_+4],r[_+5]),L.copy(w).add(M).add(A).divideScalar(3);const E=p(L);v(I,_+0,w,E),v(P,_+2,M,E),v(z,_+4,A,E)}}function v(w,M,A,L){L<0&&w.x===1&&(r[M]=w.x-1),A.x===0&&A.z===0&&(r[M]=L/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sh(t.vertices,t.indices,t.radius,t.details)}}class mc extends sh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mc(t.radius,t.detail)}}class qt extends En{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],u=new U,h=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const w=[],M=m/n;let A=0;m===0&&r===0?A=.5/e:m===n&&c===Math.PI&&(A=-.5/e);for(let L=0;L<=e;L++){const I=L/e;u.x=-t*Math.cos(s+I*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+I*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),p.push(I+A,1-M),w.push(l++)}d.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){const M=d[m][w+1],A=d[m][w],L=d[m+1][w],I=d[m+1][w+1];(m!==0||r>0)&&f.push(M,A,I),(m!==n-1||c<Math.PI)&&f.push(A,L,I)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends En{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new U,u=new U,h=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,w=(s+1)*f+g;r.push(v,p,w),r.push(p,m,w)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ue extends jo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=im,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wy(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function up(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function Cm(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class gc{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Xy extends gc{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uo,endingEnd:Uo}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case No:o=t,a=2*e-n;break;case tc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case No:r=t,c=2*n-e;break;case tc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,w=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,A=f*p-f*v;for(let L=0;L!==a;++L)o[L]=m*r[d+L]+w*r[l+L]+M*r[c+L]+A*r[u+L];return o}}class Pm extends gc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==a;++h)o[h]=r[l+h]*u+r[c+h]*d;return o}}class qy extends gc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ii{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xy(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Ud:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Ud;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&Gy(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[h+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Ud;class tr extends Ii{constructor(t,e,n){super(t,e,n)}}tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Qa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;class Im extends Ii{}Im.prototype.ValueTypeName="color";class Wr extends Ii{}Wr.prototype.ValueTypeName="number";class Yy extends gc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Zi.slerpFlat(o,0,r,l-a,r,l,c);return o}}class _c extends Ii{InterpolantFactoryMethodLinear(t){return new Yy(this.times,this.values,this.getValueSize(),t)}}_c.prototype.ValueTypeName="quaternion";_c.prototype.InterpolantFactoryMethodSmooth=void 0;class er extends Ii{constructor(t,e,n){super(t,e,n)}}er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Qa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;class rc extends Ii{}rc.prototype.ValueTypeName="vector";class zr{constructor(t="",e=-1,n=[],s=$d){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ai(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(Ky(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Ii.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=Wy(c);c=up(c,1,d),l=up(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Wr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,g,v){if(f.length!==0){const p=[],m=[];Cm(f,p,m,g),p.length!==0&&v.push(new u(h,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let w=0;w!==h[g].morphTargets.length;++w){const M=h[g];p.push(M.time),m.push(M.morphTarget===v?1:0)}s.push(new Wr(".morphTargetInfluence["+v+"]",p,m))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(rc,f+".position",h,"pos",s),n(_c,f+".quaternion",h,"rot",s),n(rc,f+".scale",h,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function $y(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wr;case"vector":case"vector2":case"vector3":case"vector4":return rc;case"color":return Im;case"quaternion":return _c;case"bool":case"boolean":return tr;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ky(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=$y(i.type);if(i.times===void 0){const e=[],n=[];Cm(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const fp={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Zy{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Jy=new Zy;class oh{constructor(t){this.manager=t!==void 0?t:Jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}oh.DEFAULT_MATERIAL_NAME="__DEFAULT";class jy extends oh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=fp.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Gr("img");function c(){d(),fp.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class eo extends oh{constructor(t){super(t)}load(t,e,n,s){const o=new In,r=new jy(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class vc extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rh extends vc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kl=new ke,pp=new U,mp=new U;class ah{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jd,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;pp.setFromMatrixPosition(t.matrixWorld),e.position.copy(pp),mp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mp),e.updateMatrixWorld(),kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qy extends ah{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=$o*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class gp extends vc{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Qy}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const _p=new ke,Cr=new U,Hl=new U;class tw extends ah{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cr),Hl.copy(n.position),Hl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hl),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),_p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p)}}class un extends vc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tw}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ew extends ah{constructor(){super(new _m(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ch extends vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new ew}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nw{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=vp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vp(){return performance.now()}class iw{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Zi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Zi.multiplyQuaternionsFlat(t,r,t,e,t,n),Zi.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const lh="\\[\\]\\.:\\/",sw=new RegExp("["+lh+"]","g"),dh="[^"+lh+"]",ow="[^"+lh.replace("\\.","")+"]",rw=/((?:WC+[\/:])*)/.source.replace("WC",dh),aw=/(WCOD+)?/.source.replace("WCOD",ow),cw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),lw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),dw=new RegExp("^"+rw+aw+cw+lw+"$"),hw=["material","materials","bones","map"];class uw{constructor(t,e,n){const s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ze{constructor(t,e,n){this.path=e,this.parsedPath=n||ze.parseTrackName(e),this.node=ze.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ze.Composite(t,e,n):new ze(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sw,"")}static parseTrackName(t){const e=dw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);hw.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=ze.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ze.Composite=uw;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class fw{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:Uo,endingEnd:Uo};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Vg:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case $d:default:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Hg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===zg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=No,s.endingEnd=No):(t?s.endingStart=this.zeroSlopeAtStart?No:Uo:s.endingStart=tc,e?s.endingEnd=this.zeroSlopeAtEnd?No:Uo:s.endingEnd=tc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const pw=new Float32Array(1);class mw extends io{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let u=0;u!==o;++u){const h=s[u],f=h.name;let g=d[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new iw(ze.create(n,f,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),r[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete u[h],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Pm(new Float32Array(2),new Float32Array(2),1,pw),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?zr.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=$d),c!==void 0){const u=c.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new fw(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?zr.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=d,e[d]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hd);const Es=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],gw=Es.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),hh=i=>Es.find(t=>t.id===i),Ei={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function ac(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new En;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=i[h].attributes.position.count}c.setIndex(u)}for(const d in o){const u=xp(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][h]);const g=xp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function xp(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new ri(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<e;g++){const v=d.getComponent(h,g);a.setComponent(h+u,g,v)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Xs=14995624,Vl=12757118,_w=12428156,vw=2832194,Gl=7030054,Ua=3813414,yp=[4156248,3104122,7162671,9062970,4873579];let Pr=null;function xw(){if(Pr)return Pr;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Pr=new rn(i),Pr.colorSpace=be,Pr}function yw(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function ww(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=yw(r),d=new Map,u=(E,N)=>{d.has(N)||d.set(N,[]),d.get(N).push(E)},h=(E,N,B,k,Z,O,tt)=>{const Y=new j(E,N,B);Y.translate(Z,O,tt),u(Y,k)},f=yp[Math.floor(l()*yp.length)],g=["cafe","mall","warehouse","gas","hall"].includes(o),v=n>=10;h(e+.24,1,s+.24,_w,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,w=(l()<.5?-1:1)*Math.min(e*.24,2.6);h(p,m,.16,4862756,w,m/2+.12,c-.12),h(p*.46,m-.12,.09,Gl,w-p*.24,m/2+.12,c-.05),h(p*.46,m-.12,.09,Gl,w+p*.24,m/2+.12,c-.05),h(.22,m+.32,.36,Xs,w-p/2-.11,(m+.32)/2+.1,c-.06),h(.22,m+.32,.36,Xs,w+p/2+.11,(m+.32)/2+.1,c-.06),h(p+.7,.36,.4,Xs,w,m+.3,c-.04),h(p+.9,.16,.55,Vl,w,.25,c+.2),h(p+1.3,.15,.95,Xs,w,.13,c+.5);function M(E,N,B,k,Z){h(B,k,.14,vw,E,N,c-.11),h(B+.34,.15,.34,Xs,E,N-k/2-.075,c-.02),h(B+.26,.18,.28,Xs,E,N+k/2+.09,c-.02),Z&&(h(B*.48,k*.98,.07,f,E-B*.73,N,c+.07),h(B*.48,k*.98,.07,f,E+B*.73,N,c+.07))}const A=Math.max(1,Math.floor((n-3.6)/3)),L=1,I=1.45;for(let E=0;E<A;E++){const N=1.75+E*3;if(N+I/2>n-1)break;const B=e-1.4,k=Math.max(2,Math.round(B/2.9));for(let Z=0;Z<k;Z++){const O=-B/2+B/(k-1||1)*Z;E===0&&Math.abs(O-w)<p*.5+L*.9||g&&E===0||M(O,N,L,I,l()>.35)}}if(g){const E=Math.min(e*.72,9);h(E,2,.12,2042419,0,1.35,c-.08),h(E+.4,.24,.34,Gl,0,2.5,c+.04);const N=Math.min(e*.84,11);h(N,.12,1.7,10115658,0,2.95,c+.85);for(let B=0;B<5;B++){const k=N/5;h(k*.5,.13,1.72,15260092,-N/2+k*(B+.5),2.95,c+.85)}}if(v){const N=Math.min(e*.52,5.2);h(N,.18,1.25,Xs,0,4.6,c+.62),h(N,.1,.12,Ua,0,4.6+1.02,c+1.2);for(let B=-2;B<=2;B++)h(.07,.9,.07,Ua,B*N/5,4.6+.56,c+1.2);h(.2,.5,1.2,Vl,-N/2+.3,4.6-.3,c+.5),h(.2,.5,1.2,Vl,N/2-.3,4.6-.3,c+.5)}const P=w+(w>0?-1:1)*(p/2+.95);h(.1,.1,.34,Ua,P,3.02,c+.16),h(.26,.06,.26,Ua,P,3.24,c+.34);const z=new y(new j(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));z.position.set(P,3.08,c+.34),i.add(z);const et=xw(),_=new y(new Ae(2.9,3.4),new Ne({map:et,color:16758903,transparent:!0,opacity:.55,blending:Vo,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[E,N]of d){const B=ac(N,!1);if(!B)continue;const k=new y(B,a(E));k.castShadow=!0,k.receiveShadow=!0,i.add(k)}}class xc extends y{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new zn;const n=this,s=e.color!==void 0?new ce(e.color):new ce(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||xc.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new ys,u=new U,h=new U,f=new U,g=new ke,v=new U(0,0,-1),p=new Fe,m=new U,w=new U,M=new Fe,A=new ke,L=this.camera,I=new Rs(o,r,{samples:l,type:Jo}),P=new Ci({name:c.name!==void 0?c.name:"unspecified",uniforms:fm.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=I.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=A,this.material=P,this.onBeforeRender=function(z,et,_){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(h,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(h),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),w.subVectors(h,v),w.reflect(u).negate(),w.add(h),L.position.copy(m),L.up.set(0,1,0),L.up.applyMatrix4(g),L.up.reflect(u),L.lookAt(w),L.far=_.far,L.updateMatrixWorld(),L.projectionMatrix.copy(_.projectionMatrix),A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(L.projectionMatrix),A.multiply(L.matrixWorldInverse),A.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(L.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const E=L.projectionMatrix;M.x=(Math.sign(p.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(p.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],p.multiplyScalar(2/p.dot(M)),E.elements[2]=p.x,E.elements[6]=p.y,E.elements[10]=p.z+1-a,E.elements[14]=p.w,n.visible=!1;const N=z.getRenderTarget(),B=z.xr.enabled,k=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(I),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(et,L),z.xr.enabled=B,z.shadowMap.autoUpdate=k,z.setRenderTarget(N);const Z=_.viewport;Z!==void 0&&z.state.viewport(Z),n.visible=!0},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),n.material.dispose()}}}xc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Wl={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function yt(i,t={}){return new ue({color:i,roughness:.9,metalness:.02,...t})}function Q(i,t,e,n,s){const o=new y(new j(i,t,e),yt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}let qs=null;function wp(){if(qs)return qs;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return qs=new rn(t),qs.colorSpace=be,qs.wrapS=qs.wrapT=$e,qs}let hs=null;function Mw(){if(hs)return hs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return hs=new rn(i),hs.colorSpace=be,hs.wrapS=hs.wrapT=$e,hs.repeat.set(9,7),hs}let us=null;function Sw(){if(us)return us;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return us=new rn(i),us.colorSpace=be,us.wrapS=us.wrapT=$e,us.repeat.set(16,3),us}function bw(i=2.5,t=.62){const n=new Ae(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function Mp(i,t,e=6){const n=new Jt;n.position.set(i,0,t);const s=new y(new dt(.17,.3,e,8),yt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=yt(4156218,{side:en}),r=new y(new qt(.34,8,6),yt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,u=d?3:2.4,h=new Jt;h.position.set(0,e+.12,0),h.rotation.y=l;const f=new y(bw(u,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,h.add(f),n.add(h)}return n}let fs=null;function Ew(){if(fs)return fs;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return fs=new rn(i),fs.colorSpace=be,fs.wrapS=fs.wrapT=$e,fs.repeat.set(2.5,3.5),fs}function Tw({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=Wl,a=s/2,c=s/1.5,l=Wl.plateCropBottom,d=c*(1-l),u=Wl.gateHole,h=-.01760000000000006*s,f=(u.u0-.5)*s+h,g=(u.u1-.5)*s+h,v=(u.vTop-l)*c,p=-a+h,m=a+h,w=.6,M=new eo().load("/emy-world-3d/art/villa_front_wide.webp");M.colorSpace=be,M.wrapS=M.wrapT=Mn;const A=yt(10980454),L=(T,x,D,G,J,Mt,$t,jt,Dt,oe)=>{const Ye=new Ae(x-T,G-D);let We;if(oe)We=new y(Ye,A),We.rotation.y=Math.PI;else{const ln=M.clone();ln.needsUpdate=!0,ln.wrapS=ln.wrapT=Mn,ln.repeat.set(Mt-J,jt-$t),ln.offset.set(J,$t),We=new y(Ye,new Ne({map:ln,toneMapped:!1}))}We.position.set((T+x)/2,(D+G)/2,Dt),We.receiveShadow=!oe,i.add(We)};L(p,f,0,d,0,u.u0,l,1,o),L(g,m,0,d,u.u1,1,l,1,o),L(f,g,v,d,u.u0,u.u1,u.vTop,1,o),L(p,f,0,d,0,1,0,1,o-w,!0),L(g,m,0,d,0,1,0,1,o-w,!0),L(f,g,v,d,0,1,0,1,o-w,!0);const I=(T,x,D,G,J)=>{const Mt=new y(new Ae(T,x),A);Mt.rotation.y=J,Mt.position.set(D,G,o-w/2),i.add(Mt)};I(w,v,f,v/2,Math.PI/2),I(w,v,g,v/2,-Math.PI/2);const P=new y(new Ae(g-f,w),A);P.rotation.x=Math.PI/2,P.position.set((f+g)/2,v,o-w/2),i.add(P),[[p,f],[g,m]].forEach(([T,x])=>{const D=e((T+x)/2,o-w/2);t(D.x,D.z,x-T,w+.2)});const z=yt(2369068,{metalness:.5,roughness:.5}),et=v-.1,_=(g-f)/2;[-1,1].forEach(T=>{const x=new Jt;x.position.set(T<0?f+.05:g-.05,0,o-.16),x.rotation.y=-T*1.18;for(let D=0;D<7;D++){const G=new y(new j(.05,et,.05),z);G.position.set(-T*(.14+D*(_-.28)/6),et/2+.04,0),G.castShadow=!0,x.add(G)}[.3,et*.55,et-.16].forEach(D=>{const G=new y(new j(_-.14,.06,.05),z);G.position.set(-T*_/2,D,0),x.add(G)}),i.add(x)});const E=o-r,N=new y(new j(s-1.2,.16,E),new ue({map:Mw(),roughness:1}));N.position.set(0,.08,(o+r)/2),N.receiveShadow=!0,i.add(N);const B=-4.35,k=yt(14074266,{roughness:.9}),Z=yt(5128233,{roughness:.97}),O=o-w,tt=new y(new Ae(1.7,2),Z);tt.position.set(B,1.05,O+.02),i.add(tt),[-1,1].forEach(T=>{const x=Q(.22,2.15,.14,12560256);x.position.set(B+T*.96,1.075,O-.05),i.add(x);const D=Q(.3,.22,.2,11573874);D.position.set(B+T*.96,.11,O-.08),i.add(D)});const Y=new y(new dt(1.07,1.07,.14,22,1,!1,0,Math.PI),k);Y.rotation.x=Math.PI/2,Y.position.set(B,2.15,O-.05),i.add(Y);const ft=new y(new dt(.86,.86,.1,20,1,!1,0,Math.PI),Z);ft.rotation.x=Math.PI/2,ft.position.set(B,2.15,O+.02),i.add(ft);const Et=yt(3498031,{roughness:.9}),Pt=yt(4485178,{roughness:.9}),Zt=yt(5340485,{roughness:.9});for(let T=0;T<76;T++){const x=T/75,D=.4+x*2.7,G=1.25*(1-x*.72),J=Math.sin(T*2.3)*G+Math.sin(T*.7)*.25,Mt=.062+T*7%6*.015,$t=new y(new qt(Mt,6,4),[Et,Pt,Zt][T%3]);$t.position.set(-5.9+J,D,O-.14-T*3%5*.055),$t.scale.set(1,.72,.5),$t.rotation.set(.3*Math.sin(T),T*.7,.4*Math.cos(T*1.3)),i.add($t)}const ne=Q(1.7,.09,.46,13087114);ne.position.set(B,.45,O-.62),i.add(ne),[-.62,.62].forEach(T=>{const x=Q(.16,.42,.4,11771256);x.position.set(B+T,.21,O-.62),i.add(x)});const it=B+1.12,wt=O-.34,Lt=3092276,Ot=Q(.05,.44,.3,Lt);Ot.position.set(it,2.36,O-.14),i.add(Ot);const re=Q(.05,.05,.32,Lt);re.position.set(it,2.6,O-.26),i.add(re);const Kt=new y(new Wn(.2,.14,4),yt(Lt,{metalness:.5,roughness:.6}));Kt.rotation.y=Math.PI/4,Kt.position.set(it,2.53,wt),i.add(Kt);const pe=Q(.26,.04,.26,Lt);pe.position.set(it,2.17,wt),i.add(pe),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([T,x])=>{const D=Q(.024,.34,.024,Lt);D.position.set(it+T*.1,2.35,wt+x*.1),i.add(D)});const _e=new y(new j(.16,.3,.16),new ue({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));_e.position.set(it,2.35,wt),i.add(_e);const he=new y(new qt(.028,8,6),yt(Lt));he.position.set(it,2.62,wt),i.add(he);const R=new un(16761478,2.6,6,2);R.position.set(it,2.3,wt-.18),i.add(R);const pt=wp();pt.repeat.set(1.35,.62);const st=new ue({map:pt,roughness:.95}),rt={"-1":3.5,1:1.45};[-1,1].forEach(T=>{const x=rt[String(T)],D=new y(new j(.5,x,E),st);D.position.set(T*(a-.9),x/2,(o+r)/2),D.castShadow=!0,D.receiveShadow=!0,i.add(D);const G=Q(.6,.26,E,10125401);G.position.set(T*(a-.9),.13,(o+r)/2),i.add(G);const J=Q(.66,.12,E,12757892);J.position.set(T*(a-.9),x+.06,(o+r)/2),i.add(J);const Mt=e(T*(a-.9),(o+r)/2);t(Mt.x,Mt.z,.6,E)});const ht=new Jt;ht.position.set(0,0,14.4);const Tt=3.6,Ct=5,C=.45,b=new xc(new Ae(Tt,Ct),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});b.rotation.x=-Math.PI/2,b.position.y=.26,ht.add(b);const F=new y(new Ae(Tt,Ct),new Ne({map:Ew(),transparent:!0,opacity:.34,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.position.y=.272,ht.add(F);const at=F.material.map,gt=()=>{const T=performance.now();at.offset.x=T*45e-6%1,at.offset.y=T*28e-6%1,F.material.opacity=.3+Math.sin(T*7e-4)*.08,requestAnimationFrame(gt)};requestAnimationFrame(gt);const lt=new ue({map:Sw(),roughness:.85}),zt=.34;[[C,zt,Ct+C*2,-2.025,0],[C,zt,Ct+C*2,Tt/2+C/2,0],[Tt,zt,C,0,Ct/2+C/2],[Tt,zt,C,0,-2.725]].forEach(([T,x,D,G,J])=>{const Mt=new y(new j(T,x,D),lt);Mt.position.set(G,x/2,J),Mt.castShadow=!0,Mt.receiveShadow=!0,ht.add(Mt)});const ct=new Ne({color:3099216});[[Tt+.1,.06,0,-2.53],[Tt+.1,.06,0,Ct/2+.03],[.06,Ct,-1.83,0],[.06,Ct,Tt/2+.03,0]].forEach(([T,x,D,G])=>{const J=new y(new j(T,.04,x),ct);J.position.set(D,zt-.01,G),ht.add(J)}),i.add(ht);const de=e(0,14.4);t(de.x,de.z,Tt+C*2,Ct+C*2),[-1,1].forEach(T=>{const x=Q(1.9,.06,E-.6,13218959);x.position.set(T*3.35,.19,(o+r)/2),i.add(x)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([T,x])=>{const D=Mp(T,x,6.5);i.add(D);const G=e(T,x);t(G.x,G.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([T,x])=>{const D=new y(new dt(.5,.36,.8,10),yt(11036490));D.position.set(T,.4,x),D.castShadow=!0,i.add(D);const G=[4156216,4880962,3498031,5340485];for(let J=0;J<9;J++){const Mt=J/9*Math.PI*2+J%3*.3,$t=.28+J*5%4*.045,jt=new y(new qt($t,8,6),yt(G[J%4]));jt.position.set(T+Math.cos(Mt)*.22,1.05+J*3%5*.055,x+Math.sin(Mt)*.22),jt.scale.set(1,.72,1),jt.rotation.set(.4*Math.sin(Mt),Mt,.3*Math.cos(Mt)),jt.castShadow=!0,i.add(jt)}});const bt=yt(11036490),ut=yt(5208644);yt(11023710);const ot=(T,x,D=1)=>{const G=new Jt;G.position.set(T,0,x);const J=new y(new dt(.42*D,.3*D,.72*D,12),bt);J.position.y=.36*D,J.castShadow=!0,G.add(J);const Mt=[4156216,4880962,3498031];for(let jt=0;jt<11;jt++){const Dt=new y(new qt(.22*D,8,6),yt(Mt[jt%3])),oe=jt/11*Math.PI*2+jt%4*.2,Ye=(.78+jt*7%6/10*.5)*D;Dt.position.set(Math.cos(oe)*(.16+jt*3%5/40)*D,Ye,Math.sin(oe)*(.16+jt*5%5/40)*D),Dt.scale.set(1,.55,.8),Dt.rotation.set(.5*Math.sin(oe),-oe,.4*Math.cos(oe)),Dt.castShadow=!0,G.add(Dt)}for(let jt=0;jt<3;jt++){const Dt=new y(new qt(.2*D,8,6),ut),oe=jt/3*Math.PI*2+.6;Dt.position.set(Math.cos(oe)*.13*D,(1.05+jt%2*.14)*D,Math.sin(oe)*.13*D),Dt.scale.set(1,.75,1),G.add(Dt)}i.add(G);const $t=e(T,x);t($t.x,$t.z,.9*D,.9*D)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([T,x,D])=>ot(T,x,D));const St=13877408,_t=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([T,x])=>{const D=new Jt;D.position.set(T,0,x),D.rotation.y=-.06;const G=Q(.76,.09,2,_t);G.position.y=.34,D.add(G);const J=Q(.66,.1,1.3,St,{roughness:.95});J.position.set(0,.44,.32),D.add(J);const Mt=Q(.66,.1,.82,St,{roughness:.95});Mt.position.set(0,.66,-.66),Mt.rotation.x=.62,D.add(Mt),[-1,1].forEach($t=>{const jt=Q(.06,.06,2,_t);jt.position.set($t*.36,.44,0),D.add(jt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([$t,jt])=>{const Dt=Q(.07,.34,.07,_t);Dt.position.set($t,.17,jt),D.add(Dt)}),i.add(D)});const Xt=8,Ut=15,ae=r-Ut,H={uA:.4362,uB:1,vA:.5166,vB:1},nt=Xt*2*(H.vB-H.vA)*1024/((H.uB-H.uA)*1536),mt={x0:-5.23,x1:-3.47,top:2.9},K=new eo().load("/emy-world-3d/art/villa_courtyard.webp");K.colorSpace=be,K.wrapS=K.wrapT=Mn,((T,x,D,G,J,Mt,$t,jt,Dt,oe,Ye,We,ln)=>{const li=An=>$t+(An-x)/(D-x)*(jt-$t),sl=An=>Dt+An/G*(oe-Dt),vr=(An,di,Bs,ra,aa,xr,u0,ag,cg,lg)=>{const f0=new Ae(di-An,ra-Bs);let yr;if(lg)yr=new y(f0,A),yr.rotation.y=Math.PI;else{const mo=T.clone();mo.needsUpdate=!0,mo.wrapS=mo.wrapT=Mn,mo.repeat.set(xr-aa,ag-u0),mo.offset.set(aa,u0),yr=new y(f0,new Ne({map:mo,toneMapped:!1}))}yr.position.set((An+di)/2,(Bs+ra)/2,cg),i.add(yr)};[!1,!0].forEach(An=>{const di=An?J-Mt:J;vr(x,Ye,0,G,$t,li(Ye),Dt,oe,di,An),vr(We,D,0,G,li(We),jt,Dt,oe,di,An),vr(Ye,We,ln,G,li(Ye),li(We),sl(ln),oe,di,An)});const h0=(An,di,Bs,ra,aa)=>{const xr=new y(new Ae(An,di),A);xr.rotation.y=aa,xr.position.set(Bs,ra,J-Mt/2),i.add(xr)};h0(Mt,ln,Ye,ln/2,Math.PI/2),h0(Mt,ln,We,ln/2,-Math.PI/2);const ol=new y(new Ae(We-Ye,Mt),A);ol.rotation.x=Math.PI/2,ol.position.set((Ye+We)/2,ln,J-Mt/2),i.add(ol),[[x,Ye],[We,D]].forEach(([An,di])=>{const Bs=e((An+di)/2,J-Mt/2);t(Bs.x,Bs.z,di-An,Mt+.2)})})(K,-Xt,Xt,nt,r,.4,H.uA,H.uB,H.vA,H.vB,mt.x0,mt.x1,mt.top);const Gt=Ut+7,se=Q(Xt*2,.35,Gt,10125148);se.position.set(0,nt+.15,(r+ae)/2-.35-3.5),i.add(se);const Qt=Q(Xt*2+.1,.4,Gt+.1,15259828);Qt.position.set(0,nt-.25,(r+ae)/2-.4-3.5),i.add(Qt);const fe=Q(Xt*2-.4,.2,1.8,14205856);fe.position.set(0,.1,r+.9),fe.receiveShadow=!0,i.add(fe),[-1,1].forEach(T=>{const x=Q(.14,mt.top,.56,12559484);x.position.set(T<0?mt.x0+.07:mt.x1-.07,mt.top/2,r-.2),i.add(x)});const Je=Q(mt.x1-mt.x0,.16,.56,12559484);Je.position.set((mt.x0+mt.x1)/2,mt.top-.08,r-.2),i.add(Je);const Re=mt.x1-mt.x0-.14,Ve=mt.top-.26,Ge=.07,Gn=6965803,Xn=9069112,qn={roughness:.32,metalness:.72},ve=new Jt;ve.position.set(mt.x0+.07,.02,r-.12),ve.rotation.y=-1.02;const pn=Q(Re,Ve,Ge,Gn,{roughness:.74});pn.position.set(-Re/2,Ve/2,0),ve.add(pn),[[Re*.6,Ve*.3,-Re/2,Ve*.3],[Re*.6,Ve*.4,-Re/2,Ve*.72]].forEach(([T,x,D,G])=>{[-1,1].forEach(J=>{const Mt=Q(T,x,.022,Xn,{roughness:.8});Mt.position.set(D,G,J*(Ge/2+.004)),ve.add(Mt)})}),[-1,1].forEach(T=>{const x=T*(Ge/2+.008),D=10516549;[-1,1].forEach(G=>{const J=Q(.075,Ve,.016,D);J.position.set(G<0?-.037:-1.5830000000000002,Ve/2,x),ve.add(J)}),[.06,Ve*.52,Ve-.05].forEach(G=>{const J=Q(Re,.07,.016,D);J.position.set(-Re/2,G,x),ve.add(J)})});const nn=Q(.014,Ve-.06,Ge+.02,11569746);nn.position.set(-Re,Ve/2,0),ve.add(nn),[-1,1].forEach(T=>{const x=Q(.1,.24,.014,11569982,qn);x.position.set(-1.4700000000000002,1.04,T*(Ge/2+.018)),ve.add(x);const D=Q(.13,.032,.032,11569982,qn);D.position.set(-1.4100000000000001,1.04,T*(Ge/2+.048)),ve.add(D)}),i.add(ve);const Sn=(mt.x0+mt.x1)/2,Te=new un(16770236,42,24,2);Te.position.set(Sn,4.2,r+6),i.add(Te);const Ce=new un(16767398,12,18,2);Ce.position.set(Sn,1.9,r+3.2),i.add(Ce);const Ie=new un(16765602,3,9,2);Ie.position.set(Sn,2.6,r-2.2),i.add(Ie);const xt=Xt,S=ae,V=r,W=3.9,$=.35;if(n){const T=e(-xt,S),x=e(xt,V);n(Math.min(T.x,x.x),Math.max(T.x,x.x),Math.min(T.z,x.z),Math.max(T.z,x.z),3.9)}const q=(()=>{const T=document.createElement("canvas");T.width=T.height=512;const x=T.getContext("2d"),D=7,G=512/D;for(let Mt=0;Mt<D;Mt++){const $t=.88+Math.random()*.24;x.fillStyle=`rgb(${Math.round(150*$t)},${Math.round(104*$t)},${Math.round(66*$t)})`,x.fillRect(0,Mt*G,512,G);for(let jt=0;jt<26;jt++){x.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,x.lineWidth=1;const Dt=Mt*G+Math.random()*G;x.beginPath(),x.moveTo(0,Dt);for(let oe=0;oe<=512;oe+=32)x.lineTo(oe,Dt+Math.sin(oe*.014+Mt*2)*1.6);x.stroke()}x.fillStyle="rgba(58,36,20,0.5)",x.fillRect(Mt*.29%1*512,Mt*G,2,G),x.fillStyle="rgba(52,32,18,0.45)",x.fillRect(0,Mt*G,512,2)}const J=new rn(T);return J.colorSpace=be,J.wrapS=J.wrapT=$e,J.repeat.set(xt*2/1.4,(V-S)/3),J})(),Rt=new y(new j(xt*2,.2,V-S),new ue({map:q,roughness:.72}));Rt.position.set(0,.1,(V+S)/2-.3),Rt.receiveShadow=!0,i.add(Rt);const Nt=(()=>{const T=document.createElement("canvas");T.width=T.height=256;const x=T.getContext("2d"),D=x.createRadialGradient(128,128,10,128,128,176);D.addColorStop(0,"#efe0c2"),D.addColorStop(.55,"#d9c6a4"),D.addColorStop(1,"#b39a78"),x.fillStyle=D,x.fillRect(0,0,256,256);const G=new rn(T);return G.colorSpace=be,G})(),Wt=new ue({map:Nt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),Ht=(V+S)/2-.45+(V-S-.9)/2,ee=(V+S)/2-.45-(V-S-.9)/2,te=6.5,Vt=-1.9,Se=-6.6,Oe=(T,x,D,G)=>{const J=new y(new j(x-T,.24,D-G),Wt);J.position.set((T+x)/2,W,(D+G)/2),i.add(J)};Oe(-xt-.2,te,Ht,ee),Oe(te,xt+.2,Ht,Vt),Oe(te,xt+.2,Se,ee);const je=V-S,vn=(V+S)/2,Ee=wp().clone();Ee.needsUpdate=!0,Ee.wrapS=Ee.wrapT=$e,Ee.repeat.set(1.1,.9);const Yt=new ue({map:Ee,bumpMap:Ee,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(T=>{const x=new y(new j($,nt,je),Yt);x.position.set(T*xt,nt/2,vn),x.receiveShadow=!0,i.add(x);const D=e(T*xt,vn);t(D.x,D.z,$+.1,je)});const qe=5.7,we=1.4,cn=2.3,es=qe-we/2,Dn=qe+we/2;for(const[T,x]of[[-xt,es],[Dn,xt]]){const D=x-T,G=new y(new j(D,nt,$),Yt);G.position.set((T+x)/2,nt/2,S),G.receiveShadow=!0,i.add(G);const J=e((T+x)/2,S);t(J.x,J.z,D,$+.1)}const Is=new y(new j(we,nt-cn,$),Yt);Is.position.set(qe,(nt+cn)/2,S),Is.receiveShadow=!0,i.add(Is);const sn=yt(13349261,{roughness:.95});[-1,1].forEach(T=>{const x=new y(new j(.05,cn,$+.04),sn);x.position.set(qe+T*(we/2-.025),cn/2,S),i.add(x)});const ai=new y(new j(we,.05,$+.04),sn);ai.position.set(qe,cn-.025,S),i.add(ai);const oo=yt(7031342,{roughness:.7});[-1,1].forEach(T=>{const x=new y(new j(.09,cn+.09,.06),oo);x.position.set(qe+T*(we/2+.045),(cn+.09)/2,S+$/2+.03),i.add(x)});const Un=new y(new j(we+.18,.09,.06),oo);Un.position.set(qe,cn+.045,S+$/2+.03),i.add(Un);const ro=new y(new j(we+.1,.03,$+.16),yt(9069112,{roughness:.6}));ro.position.set(qe,.215,S),i.add(ro);const Qn=2.6,ci=1.7,ns=1.9,nr=new ue({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),_h=new y(new j(.06,ci,Qn),nr);_h.position.set(-xt+.235,ns,1.2),i.add(_h),[-1,1].forEach(T=>{const x=Q(.1,ci,.1,12559484);x.position.set(-xt+.26,ns,1.2+T*Qn/2),i.add(x)});const vh=Q(.28,.09,Qn+.3,15919314);vh.position.set(-xt+.16,ns-ci/2-.05,1.2),i.add(vh);const Mc=(()=>{const T=document.createElement("canvas");T.width=512,T.height=336;const x=T.getContext("2d"),D=x.createLinearGradient(0,0,0,150);D.addColorStop(0,"#efb768"),D.addColorStop(.55,"#f6cf95"),D.addColorStop(1,"#f3d6a6"),x.fillStyle=D,x.fillRect(0,0,512,150),x.fillStyle="#c8a678",x.fillRect(0,132,512,34),x.fillStyle="#a98a60",x.fillRect(0,162,512,6);for(let Dt=0;Dt<30;Dt++){const oe=Dt*43%540-14,Ye=120+Dt*31%18;x.fillStyle="rgba(112,142,92,0.75)",x.beginPath(),x.ellipse(oe,Ye,30+Dt%3*10,14+Dt%4*4,0,0,Math.PI*2),x.fill()}for(let Dt=0;Dt<22;Dt++){const oe=Dt*61%560-24,Ye=150+Dt*47%22;x.fillStyle=Dt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",x.beginPath(),x.ellipse(oe,Ye,34+Dt%4*9,17+Dt%3*5,0,0,Math.PI*2),x.fill()}x.strokeStyle="rgba(226,214,150,0.45)",x.lineWidth=3,x.beginPath(),x.moveTo(0,152);for(let Dt=0;Dt<=512;Dt+=32)x.lineTo(Dt,150+Math.sin(Dt*.05)*5);x.stroke(),x.fillStyle="#d9c9a6",x.fillRect(0,176,512,10);const G=x.createLinearGradient(0,186,0,336);G.addColorStop(0,"#7fb0a8"),G.addColorStop(.5,"#5e9490"),G.addColorStop(1,"#3d6f74"),x.fillStyle=G,x.fillRect(0,186,512,150);const J=x.createLinearGradient(0,186,0,280);J.addColorStop(0,"rgba(247,214,164,0.45)"),J.addColorStop(1,"rgba(247,214,164,0)"),x.fillStyle=J,x.fillRect(0,186,512,94);for(let Dt=0;Dt<9;Dt++){const oe=196+Dt*15,Ye=.3-Dt*.022;for(let We=0;We<7;We++){const ln=26+Dt*6,li=(We*79+Dt*37)%512-20;x.fillStyle=`rgba(250,240,220,${Ye})`,x.fillRect(li,oe+We*13%7,ln,2+Dt*.4)}}const Mt=x.createLinearGradient(0,0,512,0);Mt.addColorStop(0,"rgba(40,26,14,0.34)"),Mt.addColorStop(.14,"rgba(40,26,14,0)"),Mt.addColorStop(.86,"rgba(40,26,14,0)"),Mt.addColorStop(1,"rgba(40,26,14,0.34)"),x.fillStyle=Mt,x.fillRect(0,0,512,336);const $t=x.createLinearGradient(0,0,0,336);$t.addColorStop(0,"rgba(40,26,14,0.30)"),$t.addColorStop(.18,"rgba(40,26,14,0)"),$t.addColorStop(.84,"rgba(40,26,14,0)"),$t.addColorStop(1,"rgba(40,26,14,0.28)"),x.fillStyle=$t,x.fillRect(0,0,512,336);const jt=new rn(T);return jt.colorSpace=be,jt})(),Sc=new y(new Ae(Qn,ci),new Ne({map:Mc}));Sc.rotation.y=Math.PI/2,Sc.position.set(-xt+.215,ns,1.2),i.add(Sc),[[0,ci/2+.05,Qn+.3,.1],[0,-ci/2-.05,Qn+.3,.1]].forEach(([T,x,D,G])=>{const J=Q(.12,G,D,12559484);J.position.set(-xt+.25,ns+T,1.2+x),i.add(J)}),[-1,1].forEach(T=>{const x=Q(.12,ci+.2,.1,12559484);x.position.set(-xt+.25,ns,1.2+T*(Qn/2+.05)),i.add(x)});const xh=Q(.08,.07,Qn,12559484);xh.position.set(-xt+.265,ns+ci/2-.22,1.2),i.add(xh);const yh=new y(new j(.05,.04,.12),yt(12163672,{metalness:.25,roughness:.55}));yh.position.set(-xt+.25,ns-.1,1.2),i.add(yh);const wh=(T,x,D,G,J)=>{const Mt=new y(new Ae(D,G),new Ne({map:Mc}));Mt.rotation.y=T>0?Math.PI/2:-Math.PI/2,Mt.position.set(T*(-xt+.215),J,x),i.add(Mt);const $t=new y(new j(.05,G,D),nr);$t.position.set(T*(-xt+.235),J,x),i.add($t),[-1,1].forEach(Dt=>{const oe=Q(.12,G+.2,.1,12559484);oe.position.set(T*(-xt+.25),J,x+Dt*(D/2+.05)),i.add(oe)}),[-1,1].forEach(Dt=>{const oe=Q(.12,.1,D+.3,12559484);oe.position.set(T*(-xt+.25),J+Dt*(G/2+.05),x),i.add(oe)});const jt=Q(.3,.09,D+.3,15919314);jt.position.set(T*(-xt+.16),J-G/2-.05,x),i.add(jt)},qm=(()=>{const D=document.createElement("canvas");D.width=768,D.height=512;const G=D.getContext("2d"),J=G.createLinearGradient(0,0,0,512*.72);J.addColorStop(0,"#8c5f74"),J.addColorStop(.42,"#e08a4e"),J.addColorStop(.72,"#f6c884"),J.addColorStop(1,"#f3d9a8"),G.fillStyle=J,G.fillRect(0,0,768,512*.72);const Mt=G.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Mt.addColorStop(0,"rgba(255,244,208,0.95)"),Mt.addColorStop(.25,"rgba(255,206,130,0.55)"),Mt.addColorStop(1,"rgba(255,190,120,0)"),G.fillStyle=Mt,G.fillRect(0,0,768,512),G.fillStyle="rgba(126,86,84,0.55)",G.beginPath(),G.moveTo(0,512*.7);for(let Dt=0;Dt<=768;Dt+=24)G.lineTo(Dt,512*.7-Math.sin(Dt*.006)*26-Math.sin(Dt*.017)*12);G.lineTo(768,512),G.lineTo(0,512),G.closePath(),G.fill(),G.fillStyle="#6f5a44",G.fillRect(0,512*.78,768,512*.22);const $t=G.createLinearGradient(0,512*.78,0,512);$t.addColorStop(0,"rgba(240,196,132,0.85)"),$t.addColorStop(1,"rgba(150,120,96,0.6)"),G.fillStyle=$t,G.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Dt,oe])=>{const Ye=768*Dt,We=512*.79;G.strokeStyle="#4a3524",G.lineWidth=5*oe,G.beginPath(),G.moveTo(Ye,We),G.quadraticCurveTo(Ye+8*oe,We-90*oe,Ye+2*oe,We-170*oe),G.stroke();for(let ln=0;ln<7;ln++){const li=-Math.PI*.9+ln/6*Math.PI*1.8,sl=Ye+2*oe+Math.cos(li)*70*oe,vr=We-170*oe+Math.sin(li)*46*oe+26*oe;G.strokeStyle="#3f5b3a",G.lineWidth=3*oe,G.beginPath(),G.moveTo(Ye+2*oe,We-170*oe),G.quadraticCurveTo(Ye+Math.cos(li)*40*oe,We-180*oe+Math.sin(li)*24*oe,sl,vr),G.stroke()}});const jt=new rn(D);return jt.colorSpace=be,jt})(),ao=2.9,ir=ao*512/768,Mh=new y(new Ae(ao,ir),new ue({map:qm,roughness:.9,metalness:0}));Mh.position.set(0,2.15,S+.2),i.add(Mh);const Ym=yt(7031342);[[0,ir/2+.07,ao+.3,.14],[0,-ir/2-.07,ao+.3,.14],[ao/2+.07,0,.14,ir+.28],[-ao/2-.07,0,.14,ir+.28]].forEach(([T,x,D,G])=>{const J=new y(new j(D,G,.1),Ym);J.position.set(T,2.15+x,S+.22),i.add(J)});const Ls=new Jt;Ls.position.set(0,0,S+.55);const Sh=Q(2.6,.82,.62,7031342);Sh.position.y=.55,Ls.add(Sh);const bh=Q(2.72,.07,.68,8215096);bh.position.y=.99,Ls.add(bh),[-1,1].forEach(T=>{const x=new y(new qt(.045,8,6),yt(12163672,{metalness:.25,roughness:.55}));x.position.set(T*.32,.6,.33),Ls.add(x)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([T,x,D])=>{const G=Q(.1,D,.22,x);G.position.set(T,1.06+D/2,0),Ls.add(G)});const Eh=new y(new dt(.13,.09,.34,10),yt(10465448,{roughness:.5}));Eh.position.set(.25,1.2,0),Ls.add(Eh),i.add(Ls);const Th=e(0,S+.55);t(Th.x,Th.z,2.7,.7);const Yn=new Jt;Yn.position.set(.4,0,-4.6);const bc=13208212,Ah=Q(3.4,.5,1.1,bc);Ah.position.y=.45,Yn.add(Ah);const Rh=Q(3.4,1.05,.3,bc);Rh.position.set(0,1.02,-.4),Yn.add(Rh),[-.82,.82].forEach(T=>{const x=Q(1.5,.72,.2,14262438);x.position.set(T,1.02,-.24),x.rotation.x=-.06,Yn.add(x)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([T,x])=>{const D=Q(.44,.44,.16,x);D.position.set(T,.86,-.1),D.rotation.z=.12*Math.sign(T),Yn.add(D)}),yt(12090243),[-.82,.82].forEach(T=>{const x=Q(1.52,.16,1,14262438);x.position.set(T,.76,.02),Yn.add(x),[[0,.505],[0,-.505]].forEach(([,D])=>{const G=Q(1.52,.018,.018,12090243);G.position.set(T,.845,.02+D),Yn.add(G)}),[-.76,.76].forEach(D=>{const G=Q(.018,.018,1,12090243);G.position.set(T+D,.845,.02),Yn.add(G)})}),[-1,1].forEach(T=>{const x=Q(.32,.74,1.1,bc);x.position.set(T*1.65,.7,0);const D=Q(.38,.1,1.16,14262438);D.position.set(T*1.65,1.06,0),Yn.add(D),Yn.add(x);const G=Q(.7,.18,.8,15255236);G.position.set(T*.75,.78,.05),Yn.add(G)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([T,x])=>{const D=Q(.12,.2,.12,5914406);D.position.set(T,.1,x),Yn.add(D)}),i.add(Yn);const $m=(()=>{const T=document.createElement("canvas");T.width=384,T.height=256;const x=T.getContext("2d");x.fillStyle="#8a3a3a",x.fillRect(0,0,384,256),x.fillStyle="#2f5a6a",x.fillRect(0,0,384,26),x.fillRect(0,230,384,26),x.fillStyle="#d8b878",x.fillRect(0,26,384,5),x.fillRect(0,225,384,5);for(let G=0;G<5;G++){const J=44+G*74;x.beginPath(),x.moveTo(J,128),x.lineTo(J+26,92),x.lineTo(J+52,128),x.lineTo(J+26,164),x.closePath(),x.fill(),x.fillStyle="#8a3a3a",x.beginPath(),x.moveTo(J+13,128),x.lineTo(J+26,110),x.lineTo(J+39,128),x.lineTo(J+26,146),x.closePath(),x.fill(),x.fillStyle="#d8b878"}for(let G=0;G<2600;G++)x.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,x.fillRect(Math.random()*384,Math.random()*256,2,1);const D=new rn(T);return D.colorSpace=be,D})(),Ch=new y(new j(5.4,.05,3.6),new ue({map:$m,roughness:.95}));Ch.position.set(0,.245,-2.4),i.add(Ch);const Ph=new y(new j(5.52,.03,3.72),yt(7286575));Ph.position.set(0,.225,-2.4),i.add(Ph);const Jr=yt(15524038);[[0,xt-.19,xt*2,.06],[0,-xt+.19,xt*2,.06]].forEach(([T,x,D,G])=>{const J=new y(new j(D,.14,G),Jr);J.position.set(T,.24,x),i.add(J)}),[-1,1].forEach(T=>{const x=new y(new j(.06,.14,V-S-.4),Jr);x.position.set(T*(xt-.19),.24,vn),i.add(x)});const Km=yt(14272932);[-1,1].forEach(T=>{const x=new y(new j(.14,2.5,.6),Km);x.position.set(-xt+.32,1.55,1.2+T*(Qn/2+.28)),i.add(x)});const Ec=new y(new dt(.035,.035,Qn+1.5,8),yt(7031342));Ec.rotation.x=Math.PI/2,Ec.position.set(-xt+.32,2.88,1.2),i.add(Ec);const co=new Jt;co.position.set(0,0,-2.2);const Ih=Q(1.8,.08,.95,8017462);Ih.position.y=.44,co.add(Ih),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([T,x])=>{const D=Q(.08,.42,.08,5914406);D.position.set(T,.21,x),co.add(D)});const Tc=Q(.42,.05,.3,3829642);Tc.position.set(-.35,.5,.05),Tc.rotation.y=.2,co.add(Tc);const Lh=new y(new dt(.17,.1,.09,12),yt(13214812,{metalness:.6,roughness:.4}));Lh.position.set(.4,.51,-.05),co.add(Lh),i.add(co);const Dh=Mp(-xt+.9,-S-.9+0,2.1);Dh.position.set(-xt+.95,.2,-S-.9),i.add(Dh);const Uh=new y(new dt(.42,.32,.62,12),yt(11036490));Uh.position.set(-xt+.95,.51,-S-.9),i.add(Uh);const sr=new Jt;sr.position.set(xt-.55,0,-3.2),[-1.4,0,1.4].forEach(T=>{const x=Q(.35,2,.08,7031342);x.position.set(0,1,T),sr.add(x)}),[.6,1.2,1.8].forEach(T=>{const x=Q(.42,.07,3,8018488);x.position.set(0,T,0),sr.add(x)}),[3829642,9058890,14203e3,4880962].forEach((T,x)=>{const D=Q(.26,.3,.2,T);D.position.set(0,.78+x%2*.6,-1.2+x*.6),sr.add(D)}),i.add(sr);const Nh=e(xt-.55,-3.2);t(Nh.x,Nh.z,.5,3);const Zm=8017203,or=6045478,Jm=(()=>{const T=document.createElement("canvas");T.width=256,T.height=256;const x=T.getContext("2d");x.fillStyle="#8a6238",x.fillRect(0,0,256,256);for(let G=0;G<90;G++){const J=Math.random()*256;x.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,x.lineWidth=.6+Math.random()*1.6,x.beginPath(),x.moveTo(0,J);for(let Mt=0;Mt<=256;Mt+=24)x.lineTo(Mt,J+Math.sin(Mt*.03+G)*2.4);x.stroke()}for(let G=0;G<5;G++){const J=Math.random()*256;x.strokeStyle="rgba(60,36,18,0.18)",x.lineWidth=2,x.beginPath(),x.moveTo(J,0);for(let Mt=0;Mt<=256;Mt+=24)x.lineTo(J+Math.sin(Mt*.04+G)*3,Mt);x.stroke()}const D=new rn(T);return D.colorSpace=be,D.wrapS=D.wrapT=$e,D})(),jm=new ue({color:16777215,map:Jm,roughness:.62}),Nn=new Jt;Nn.position.set(-xt+1.1,0,1.2);const jr=new y(new j(1.18,.055,1.9),jm);jr.position.y=.76,jr.castShadow=!0,jr.receiveShadow=!0,Nn.add(jr);const Fh=new y(new j(1.24,.03,1.96),yt(or,{roughness:.7}));Fh.position.y=.727,Nn.add(Fh);const Oh=Q(.05,.11,1.86,or);Oh.position.set(.575,.665,0),Nn.add(Oh),[-1,1].forEach(T=>{const x=Q(1.14,.11,.05,or);x.position.set(0,.665,T*.905),Nn.add(x)});const Bh=Q(.04,.15,.62,Zm);Bh.position.set(.6,.66,.34),Nn.add(Bh);const zh=new y(new qt(.016,12,10),yt(11569982,{metalness:.72,roughness:.3}));zh.position.set(.635,.66,.34),Nn.add(zh),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([T,x])=>{const D=Q(.065,.7,.065,or);D.position.set(T,.35,x),Nn.add(D);const G=Q(.085,.05,.085,or);G.position.set(T,.025,x),Nn.add(G)});const Ac=Q(.24,.035,.32,9383724);Ac.position.set(-.05,.805,-.52),Ac.rotation.y=.18,Nn.add(Ac);const Rc=Q(.22,.03,.3,3099243);Rc.position.set(-.03,.838,-.5),Rc.rotation.y=-.12,Nn.add(Rc);const kh=new y(new dt(.075,.09,.03,16),yt(11569982,{metalness:.7,roughness:.35}));kh.position.set(-.28,.8,.55),Nn.add(kh);const Hh=new y(new dt(.012,.014,.34,10),yt(11569982,{metalness:.7,roughness:.35}));Hh.position.set(-.28,.98,.55),Nn.add(Hh);const Cc=new y(new Wn(.15,.16,18,1,!0),yt(3104082,{roughness:.8,side:en}));Cc.position.set(-.28,1.2,.55),Cc.rotation.x=Math.PI,Nn.add(Cc),i.add(Nn);const Vh=e(-xt+1.1,1.2);t(Vh.x,Vh.z,1.3,2.1);const Ds=new Jt;Ds.position.set(-xt+2.15,0,1.2),Ds.rotation.y=-Math.PI/2;const Gh=Q(.44,.05,.42,7031342);Gh.position.y=.45,Ds.add(Gh),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([T,x])=>{const D=Q(.045,.45,.045,6045478);D.position.set(T,.225,x),Ds.add(D)}),[-1,1].forEach(T=>{const x=Q(.045,.55,.045,6045478);x.position.set(T*.19,.72,-.185),Ds.add(x)}),[.86,1.02].forEach((T,x)=>{const D=Q(.34,x===0?.09:.07,.03,7031342);D.position.set(0,T,-.185),Ds.add(D)}),i.add(Ds);const Wh=e(-xt+2.15,1.2);t(Wh.x,Wh.z,.6,.6);const Us=new Jt;Us.position.set(xt-.66,0,1.9);const Xh=11043663,qh=Q(.08,2.2,1.7,7032624);qh.position.set(.21,1.1,0),Us.add(qh),[-1,1].forEach(T=>{const x=Q(.5,2.2,.06,Xh);x.position.set(0,1.1,T*.82),Us.add(x)}),[.04,2.16].forEach(T=>{const x=Q(.5,.08,1.7,Xh);x.position.set(0,T,0),Us.add(x)});const Yh=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let T=0;T<4;T++){const x=.42+T*.52,D=Q(.46,.05,1.6,9399362);D.position.set(0,x,0),Us.add(D);let G=-.66,J=0;for(;G<.6;){const Mt=.26+(T*7+J*3)%5*.03,$t=.06+(T+J)%3*.02,jt=Q(.26,Mt,$t,Yh[(T*3+J)%Yh.length]);jt.position.set(-.07,x+.03+Mt/2,G+$t/2),Us.add(jt),G+=$t+.02,J+=1}}i.add(Us);const $h=e(xt-.66,1.9);t($h.x,$h.z,.6,1.8);const Ns=new Jt;Ns.position.set(xt-.95,.2,3.6);const Kh=new y(new dt(.26,.19,.42,14),yt(11565650));Kh.position.y=.21,Ns.add(Kh);const Zh=new y(new dt(.28,.27,.06,14),yt(10250821));Zh.position.y=.42,Ns.add(Zh);const Jh=new y(new dt(.24,.24,.04,12),yt(4863526));Jh.position.y=.43,Ns.add(Jh);const Qm=[4156218,4880962,3498031],tg=new qt(1,8,6);for(let T=0;T<16;T++){const x=T/16*Math.PI*2+T%3*.2,D=.55+T*7%10/10*.75,G=new y(tg,yt(Qm[T%3]));G.scale.set(.1,.03,.19),G.position.set(Math.cos(x)*(.1+T*3%7/20),D,Math.sin(x)*(.1+T*5%7/20)),G.rotation.set(.5*Math.sin(x),-x,.35),G.castShadow=!0,Ns.add(G)}const jh=new y(new dt(.035,.05,.9,6),yt(5925690));jh.position.y=.85,Ns.add(jh),i.add(Ns);const is=new Jt;is.position.set(3.5,0,-1.4),is.rotation.y=-1.9;const Qh=Q(.95,.42,.9,3103338);Qh.position.y=.46,is.add(Qh);const Pc=Q(.95,.85,.22,3103338);Pc.position.set(0,.92,-.36),Pc.rotation.x=-.1,is.add(Pc),[-1,1].forEach(T=>{const x=Q(.18,.3,.9,3103338);x.position.set(T*.47,.66,0),is.add(x)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([T,x])=>{const D=Q(.09,.26,.09,5914406);D.position.set(T,.13,x),is.add(D)});const Ic=Q(.4,.4,.14,14203e3);Ic.position.set(.1,.78,-.18),Ic.rotation.z=.16,is.add(Ic),i.add(is);const tu=e(3.5,-1.4);t(tu.x,tu.z,1,1);const lo=new Jt;lo.position.set(3.6,0,-2.6);const eu=new y(new dt(.38,.38,.06,16),yt(8215096));eu.position.y=.56,lo.add(eu);const nu=new y(new dt(.06,.08,.56,10),yt(5914406));nu.position.y=.28,lo.add(nu);const iu=new y(new dt(.26,.3,.05,12),yt(5914406));iu.position.y=.03,lo.add(iu);const su=new y(new dt(.07,.06,.11,10),yt(15261128));su.position.set(.12,.65,.05),lo.add(su),i.add(lo);const ou=new y(new dt(.22,.28,.06,12),yt(12163672,{metalness:.25,roughness:.55}));ou.position.set(2.9,.24,-4.9),i.add(ou);const ru=new y(new dt(.04,.04,1.5,8),yt(12163672,{metalness:.25,roughness:.55}));ru.position.set(2.9,1,-4.9),i.add(ru);const eg=yt(16179900,{side:en,emissive:16757575,emissiveIntensity:.28,roughness:.95}),au=new y(new dt(.27,.42,.36,24,1,!0),eg);au.position.set(2.9,1.85,-4.9),i.add(au);const Lc=new y(new Pn(.27,.012,6,24),yt(12163672,{metalness:.25,roughness:.55}));Lc.rotation.x=Math.PI/2,Lc.position.set(2.9,2.03,-4.9),i.add(Lc);const Dc=new y(new Pn(.42,.012,6,28),yt(12163672,{metalness:.25,roughness:.55}));Dc.rotation.x=Math.PI/2,Dc.position.set(2.9,1.67,-4.9),i.add(Dc);const cu=new y(new qt(.07,10,8),new ue({color:16774096,emissive:16764810,emissiveIntensity:.85}));cu.position.set(2.9,1.78,-4.9),i.add(cu);const lu=new un(16763274,9,9,2);lu.position.set(2.9,1.8,-4.9),i.add(lu);const yi=new Jt,Uc=W-.62;yi.position.set(0,Uc,-1.6);const Qr=3813416,du=new y(new dt(.11,.14,.07,12),yt(Qr));du.position.y=W-.16-Uc,yi.add(du);const hu=new y(new dt(.028,.028,.42,8),yt(Qr));hu.position.y=W-.36-Uc,yi.add(hu);const uu=new y(new dt(.135,.115,.2,16),yt(Qr));uu.position.y=0,yi.add(uu);const fu=new y(new dt(.06,.1,.06,14),yt(Qr));fu.position.y=-.13,yi.add(fu);for(let T=0;T<4;T++){const x=T/4*Math.PI*2,D=Q(.24,.022,.05,4864556);D.position.set(Math.cos(x)*.2,-.04,Math.sin(x)*.2),D.rotation.y=-x,yi.add(D);const G=Q(.86,.024,.2,8017462);G.position.set(Math.cos(x)*.66,-.04,Math.sin(x)*.66),G.rotation.y=-x,G.rotation.z=.08,yi.add(G)}const Nc=new y(new qt(.11,14,10),new ue({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));Nc.position.y=-.2,Nc.scale.set(1,.8,1),yi.add(Nc),i.add(yi);const Fc=new un(16768176,19,13,2);Fc.position.set(0,W-.5,.5),i.add(Fc);const pu=new y(new dt(.3,.22,.14,12),yt(3813416));pu.position.set(0,W-.55,.5),i.add(pu);const rr=yt(15260866,{roughness:.92});[-1,1].forEach(T=>{const x=new y(new j(.14,.16,V-S-.1),rr);x.position.set(T*(xt-.07),W-.22,vn),i.add(x)}),[S+.07,V-.07].forEach(T=>{const x=new y(new j(xt*2-.1,.16,.14),rr);x.position.set(0,W-.22,T),i.add(x)});const mu=new y(new dt(.42,.46,.06,20),rr);mu.position.set(0,W-.145,.5),i.add(mu);const gu=(T,x,D)=>{const G=document.createElement("canvas");G.width=160,G.height=210;const J=G.getContext("2d"),Mt=J.createLinearGradient(0,0,0,150);Mt.addColorStop(0,T),Mt.addColorStop(1,x),J.fillStyle=Mt,J.fillRect(0,0,160,150),J.fillStyle="rgba(255,238,200,0.85)",J.beginPath(),J.arc(104,96,15,0,Math.PI*2),J.fill(),J.fillStyle=D,J.beginPath(),J.moveTo(0,150),J.bezierCurveTo(40,132,92,156,160,138),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.fillStyle="rgba(60,40,24,0.55)",J.beginPath(),J.moveTo(0,168),J.bezierCurveTo(50,158,100,178,160,164),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.strokeStyle="rgba(48,32,20,0.8)",J.lineWidth=3,J.beginPath(),J.moveTo(44,168),J.quadraticCurveTo(40,140,46,122),J.stroke(),J.lineWidth=2;for(let jt=0;jt<6;jt++){const Dt=-.35-jt*.42;J.beginPath(),J.moveTo(46,122),J.quadraticCurveTo(46+Math.cos(Dt)*16,122+Math.sin(Dt)*16,46+Math.cos(Dt)*26,122+Math.sin(Dt)*26+7),J.stroke()}const $t=new rn(G);return $t.colorSpace=be,$t};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([T,x,D,G,J])=>{const Mt=.9*x,$t=1.18*x,jt=new y(new j(Mt,$t,.06),yt(11569982,{metalness:.45,roughness:.45}));jt.position.set(T,2.12,S+.21),i.add(jt);const Dt=new y(new Ae(Mt-.14,$t-.14),new ue({map:gu(D,G,J),roughness:.9}));Dt.position.set(T,2.12,S+.245),i.add(Dt)});const Fs=7,Di=S-Fs,Tn=(S+Di)/2,Oc=new y(new j(xt*2,.2,Fs),new ue({map:q,roughness:.72}));Oc.position.set(0,.1,Tn),Oc.receiveShadow=!0,i.add(Oc);const _u=new y(new j(xt*2+.4,.24,Fs),new ue({map:Nt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));_u.position.set(0,W,Tn),i.add(_u),[-1,1].forEach(T=>{const x=new y(new j($,nt,Fs),Yt);x.position.set(T*xt,nt/2,Tn),x.receiveShadow=!0,i.add(x);const D=e(T*xt,Tn);t(D.x,D.z,$+.1,Fs)});const Bc=new y(new j(xt*2,nt,$),Yt);Bc.position.set(0,nt/2,Di),Bc.receiveShadow=!0,i.add(Bc);const vu=e(0,Di);if(t(vu.x,vu.z,xt*2,$+.1),[[0,S-.19,xt*2,.06],[0,Di+.19,xt*2,.06]].forEach(([T,x,D,G])=>{const J=new y(new j(D,.14,G),Jr);J.position.set(T,.07,x),i.add(J)}),[-1,1].forEach(T=>{const x=new y(new j(.06,.14,Fs),Jr);x.position.set(T*(xt-.19),.07,Tn),i.add(x)}),n){const T=e(-xt,Di),x=e(xt,S);n(Math.min(T.x,x.x),Math.max(T.x,x.x),Math.min(T.z,x.z),Math.max(T.z,x.z),3.9)}const xu=7031342,ti=new Jt;ti.position.set(-4.4,0,Tn-.6);const yu=Q(2,.34,2.3,xu);yu.position.y=.2,ti.add(yu);const wu=Q(2.14,1.05,.12,xu);wu.position.set(0,.75,-1.16),ti.add(wu);const Mu=Q(1.9,.24,2.16,15919832);Mu.position.y=.48,ti.add(Mu);const Su=Q(2.02,.2,1.62,13208163);Su.position.set(0,.62,.34),ti.add(Su);const bu=Q(2.02,.3,.06,12089941);bu.position.set(0,.52,1.16),ti.add(bu);const Eu=Q(1.98,.1,.34,16249316);Eu.position.set(0,.73,-.5),ti.add(Eu);const Tu=Q(2.04,.08,.5,3104090);Tu.position.set(0,.73,.86),ti.add(Tu),[-.46,.46].forEach(T=>{const x=Q(.8,.22,.44,16249316);x.position.set(T,.74,-.92),x.rotation.x=-.3,ti.add(x)});const zc=Q(.52,.3,.14,11891279);zc.position.set(.02,.79,-.62),zc.rotation.x=-.22,ti.add(zc),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([T,x])=>{const D=Q(.12,.2,.12,4862496);D.position.set(T,.1,x),ti.add(D)}),i.add(ti);const Au=e(-4.4,Tn-.6);t(Au.x,Au.z,2.1,2.4);const ng=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([T,x])=>{const D=Q(.48,.52,.42,ng);D.position.set(T,.26,x),i.add(D);const G=new y(new qt(.025,8,6),yt(12163672,{metalness:.3,roughness:.5}));G.position.set(T,.34,x+.22),i.add(G);const J=new y(new dt(.09,.11,.04,12),yt(12163672,{metalness:.3,roughness:.5}));J.position.set(T,.54,x),i.add(J);const Mt=new y(new dt(.018,.018,.26,8),yt(12163672,{metalness:.3,roughness:.5}));Mt.position.set(T,.68,x),i.add(Mt);const $t=new y(new dt(.13,.17,.18,16,1,!0),yt(16179900,{side:en,emissive:16757575,emissiveIntensity:.25,roughness:.95}));$t.position.set(T,.86,x),i.add($t);const jt=e(T,x);t(jt.x,jt.z,.5,.45)});const ho=new Jt;ho.position.set(-xt+.42,0,Tn-1.6);const Ru=Q(.72,2.3,2.2,9069112);Ru.position.y=1.15,ho.add(Ru),[-.54,.54].forEach(T=>{const x=Q(.06,2.14,1,10252352);x.position.set(.38,1.15,T),ho.add(x);const D=new y(new dt(.016,.016,.16,8),yt(12163672,{metalness:.5,roughness:.4}));D.position.set(.44,1.15,T+(T<0?.42:-.42)),ho.add(D)});const Cu=Q(.8,.06,2.26,8017203);Cu.position.y=2.33,ho.add(Cu),i.add(ho);const Pu=e(-xt+.42,Tn-1.6);t(Pu.x,Pu.z,.8,2.3);const Iu=new y(new j(3.4,.03,3),new ue({color:9067082,roughness:.95}));Iu.position.set(-4.4,.225,Tn-.4),i.add(Iu);const Lu=Q(1.5,.36,.46,7031342);Lu.position.set(-4.4,.34,Tn+1.15),i.add(Lu);const Du=new un(16768176,13,11,2);Du.position.set(-4.4,W-.6,Tn-.4),i.add(Du);const Uu=new y(new dt(.02,.02,.5,6),yt(3813416));Uu.position.set(-4.4,W-.3,Tn-.4),i.add(Uu);const Nu=new y(new dt(.24,.3,.26,18,1,!0),yt(16179900,{side:en,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Nu.position.set(-4.4,W-.62,Tn-.4),i.add(Nu),[-1,1].forEach(T=>{const x=new y(new j(.14,.16,Fs-.1),rr);x.position.set(T*(xt-.07),W-.22,Tn),i.add(x)}),[Di+.07,S-.07].forEach(T=>{const x=new y(new j(xt*2-.1,.16,.14),rr);x.position.set(0,W-.22,T),i.add(x)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([T,x,D,G,J])=>{const Mt=.9*x,$t=1.18*x,jt=new y(new j(Mt,$t,.06),yt(11569982,{metalness:.45,roughness:.45}));jt.position.set(T,2.05,Di+.21),i.add(jt);const Dt=new y(new Ae(Mt-.14,$t-.14),new ue({map:gu(D,G,J),roughness:.9}));Dt.position.set(T,2.05,Di+.245),i.add(Dt)});const uo=.6,fo=xt,Fu=Di,Ou=S,wi=(uo+fo)/2,He=(Fu+Ou)/2,ar=He-.2,cr=1.15;{const T=ar-cr/2,x=ar+cr/2;for(const[Mt,$t]of[[Fu,T],[x,Ou]]){const jt=$t-Mt,Dt=new y(new j($,nt,jt),Yt);Dt.position.set(uo,nt/2,(Mt+$t)/2),Dt.receiveShadow=!0,i.add(Dt);const oe=e(uo,(Mt+$t)/2);t(oe.x,oe.z,$+.1,jt)}const D=new y(new j($,nt-2.3,cr),Yt);D.position.set(uo,(nt+2.3)/2,ar),D.receiveShadow=!0,i.add(D);const G=yt(13349261,{roughness:.95});[-1,1].forEach(Mt=>{const $t=new y(new j($+.04,2.3,.05),G);$t.position.set(uo,1.15,ar+Mt*(cr/2-.025)),i.add($t)});const J=new y(new j($+.04,.05,cr),G);J.position.set(uo,2.275,ar),i.add(J)}const Bu=yt(8215100,{roughness:.7}),ig=yt(14275268,{roughness:.5}),sg=yt(15393750,{roughness:.45}),$n=fo-.35,kc=new y(new j(.6,.82,4.4),Bu);kc.position.set($n,.41,He-.3),kc.castShadow=!0,i.add(kc);const Hc=new y(new j(.66,.06,4.5),ig);Hc.position.set($n,.85,He-.3),Hc.receiveShadow=!0,i.add(Hc);const zu=new y(new j(.04,.55,4.4),sg);zu.position.set(fo-.08,1.16,He-.3),i.add(zu);{const T=e($n,He-.3);t(T.x,T.z,.7,4.5)}for(let T=0;T<5;T++){const x=He-2.4+T*.9,D=new y(new j(.03,.72,.8),yt(9069892,{roughness:.6}));D.position.set($n-.31,.43,x),i.add(D);const G=new y(new j(.03,.03,.12),yt(4011568,{metalness:.5,roughness:.4}));G.position.set($n-.34,.62,x+.3),i.add(G)}const ku=new y(new j(.42,.04,.5),yt(12172994,{metalness:.6,roughness:.35}));ku.position.set($n,.83,He-1.5),i.add(ku);const Hu=new y(new dt(.018,.018,.26,8),yt(13225682,{metalness:.7,roughness:.3}));Hu.position.set(fo-.2,.98,He-1.5),i.add(Hu);const Vu=new y(new j(.55,.04,.55),yt(3025962,{roughness:.4}));Vu.position.set($n,.88,He+.7),i.add(Vu);for(const[T,x]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const D=new y(new dt(.075,.075,.015,12),yt(1776153,{roughness:.5}));D.position.set($n+T,.905,He+.7+x),i.add(D)}const Gu=new y(new j(.5,.16,.62),yt(13159632,{metalness:.5,roughness:.4}));Gu.position.set($n,1.9,He+.7),i.add(Gu);const Wu=new y(new j(.24,.55,.24),yt(13159632,{metalness:.5,roughness:.4}));Wu.position.set($n,2.25,He+.7),i.add(Wu);const Vc=new y(new j(.34,.72,1.9),Bu);Vc.position.set(fo-.2,1.85,He-1.9),Vc.castShadow=!0,i.add(Vc);for(let T=0;T<2;T++){const x=new y(new j(.03,.62,.9),yt(9069892,{roughness:.6}));x.position.set(fo-.38,1.85,He-2.35+T*.92),i.add(x)}const Gc=new y(new j(.72,1.75,.72),yt(14673126,{roughness:.35,metalness:.25}));Gc.position.set($n,.88,He+1.35),Gc.castShadow=!0,i.add(Gc);const Xu=new y(new j(.74,.02,.74),yt(11120820,{metalness:.4,roughness:.4}));Xu.position.set($n,1.12,He+1.35),i.add(Xu);{const T=e($n,He+1.35);t(T.x,T.z,.8,.8)}const Wc=new y(new j(1.05,.06,.85),yt(9135168,{roughness:.55}));Wc.position.set(wi-.5,.74,He-.2),Wc.castShadow=!0,i.add(Wc);for(const[T,x]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const D=new y(new j(.06,.72,.06),yt(7294771,{roughness:.6}));D.position.set(wi-.5+T,.36,He-.2+x),i.add(D)}{const T=e(wi-.5,He-.2);t(T.x,T.z,1.1,.9)}[-1,1].forEach(T=>{const x=new y(new j(.42,.05,.42),yt(10122576,{roughness:.6}));x.position.set(wi-.5,.45,He-.2+T*.72),i.add(x);const D=new y(new j(.42,.45,.05),yt(10122576,{roughness:.6}));D.position.set(wi-.5,.68,He-.2+T*.93),i.add(D),[-1,1].forEach(G=>{const J=new y(new j(.04,.44,.04),yt(7294771,{roughness:.6}));J.position.set(wi-.5+G*.18,.22,He-.2+T*.72),i.add(J)})}),[-.55,.35].forEach(T=>{const x=new y(new dt(.008,.008,.5,6),yt(2827808));x.position.set(wi-.5+T,W-.35,He-.2),i.add(x);const D=new y(new Wn(.14,.16,12,1,!0),yt(12083514,{roughness:.6,side:en}));D.position.set(wi-.5+T,W-.62,He-.2),i.add(D);const G=new y(new qt(.045,10,8),new ue({color:16774102,emissive:16767392,emissiveIntensity:1.6}));G.position.set(wi-.5+T,W-.68,He-.2),i.add(G)});const qu=new un(16768176,10,8,2);qu.position.set(wi-.3,W-.75,He-.2),i.add(qu);const po=-2.6,ta=.6,Ui=-9.8,lr=-7,Xc=(po+ta)/2,dr=(Ui+lr)/2,qc=15002087,Yu=Q(ta-po,.02,lr-Ui,13883864);Yu.position.set(Xc,.215,dr),i.add(Yu);const $u=Q(.1,W,lr-Ui,qc);$u.position.set(po-.05,W/2,dr),i.add($u);const ea=.9,na=-.6;[[po,na-ea/2],[na+ea/2,ta]].forEach(([T,x])=>{const D=Q(x-T,W,.1,qc);D.position.set((T+x)/2,W/2,Ui-.05),i.add(D);const G=e((T+x)/2,Ui-.05);t(G.x,G.z,x-T,.2)});const Ku=Q(ea,W-2.1,.1,qc);Ku.position.set(na,2.1+(W-2.1)/2,Ui-.05),i.add(Ku),[-1,1].forEach(T=>{const x=Q(.07,2.1,.15,15262422);x.position.set(na+T*(ea/2),1.05,Ui-.05),i.add(x)});const Zu=e(po-.05,dr);t(Zu.x,Zu.z,.2,lr-Ui),n(po,ta,Ui,lr,W);const Yc=16250867,Ju=Q(.26,.36,.4,Yc);Ju.position.set(.36,.3,-8.9),i.add(Ju);const ju=Q(.36,.14,.44,Yc);ju.position.set(.34,.47,-8.9),i.add(ju);const Qu=Q(.4,.05,.46,16777215);Qu.position.set(.34,.56,-8.9),i.add(Qu);const tf=Q(.16,.52,.42,Yc);tf.position.set(.52,.62,-8.9),i.add(tf);const ef=Q(.2,.04,.44,15526628);ef.position.set(.52,.9,-8.9),i.add(ef);const nf=Q(.62,.48,.42,9069112);nf.position.set(-1.9,.52,-9.55),i.add(nf);const sf=Q(.68,.06,.46,15921386);sf.position.set(-1.9,.79,-9.55),i.add(sf);const of=Q(.44,.1,.3,16777215);of.position.set(-1.9,.87,-9.55),i.add(of);const rf=new y(new dt(.022,.022,.22,10),yt(13159630,{metalness:.8,roughness:.25}));rf.position.set(-1.9,1,-9.72),i.add(rf);const af=Q(.05,.04,.16,13159630,{metalness:.8,roughness:.25});af.position.set(-1.9,1.11,-9.64),i.add(af);const cf=Q(.62,.82,.04,14149354,{metalness:.9,roughness:.08});cf.position.set(-1.9,1.78,-9.76),i.add(cf);const lf=Q(.7,.9,.03,12559484);lf.position.set(-1.9,1.78,-9.79),i.add(lf);const df=Q(1.1,.08,1,15659762);df.position.set(-2.05,.18,-7.5),i.add(df);const hf=Q(.03,1.9,1,13360352);hf.position.set(-2.56,1.35,-7.5),i.add(hf);const uf=new y(new j(.04,1.9,1),nr);uf.position.set(-1.5,1.15,-7.5),i.add(uf);const ff=new y(new j(1.1,1.9,.04),nr);ff.position.set(-2.05,1.15,-8),i.add(ff);const pf=Q(.3,.04,.04,13159630,{metalness:.8,roughness:.25});pf.position.set(-2.42,2.1,-7.5),i.add(pf);const mf=new y(new dt(.09,.07,.06,14),yt(13159630,{metalness:.8,roughness:.25}));mf.position.set(-2.28,2.06,-7.5),i.add(mf);const $c=new y(new dt(.018,.018,.6,8),yt(13159630,{metalness:.8,roughness:.25}));$c.rotation.x=Math.PI/2,$c.position.set(-2.5,1.35,-8.9),i.add($c),[10467504,14205864].forEach((T,x)=>{const D=Q(.08,.5,.22,T);D.position.set(-2.5,1.1,-8.72-x*.26),i.add(D)});const gf=new y(new dt(.22,.22,.05,16),yt(16643810,{emissive:16773840,emissiveIntensity:.5}));gf.position.set(Xc,W-.04,dr),i.add(gf);const _f=new un(15397631,7,6,2);_f.position.set(Xc,W-.35,dr),i.add(_f),wh(1,Tn+2,2.2,1.5,1.95),wh(-1,He+2.65,1.4,1.4,1.95);const Qe=W+.15,Ni=9.05,vf=7031342,Kc=14,Zc=(Qe-.2)/Kc,Jc=(Vt-Se)/Kc;for(let T=0;T<Kc;T++){const x=Vt-Jc*(T+.5),D=.2+Zc*(T+1),G=Q(1.5,.06,Jc+.04,vf);G.position.set(te+.75,D,x),i.add(G);const J=Q(1.5,Zc,.04,5913894);J.position.set(te+.75,D-Zc/2,x+Jc/2),i.add(J)}const jc=Q(.08,.22,Vt-Se,5913894);jc.position.set(te+.04,Qe/2+.1,(Vt+Se)/2),jc.rotation.x=0,i.add(jc);for(let T=0;T<=4;T++){const x=T/4,D=Vt-(Vt-Se)*x,G=.2+(Qe-.2)*x,J=Q(.05,.95,.05,vf);J.position.set(te+1.46,G+.5,D),i.add(J)}const Qc=Q(.05,.05,Math.hypot(Vt-Se,Qe-.2),9069112);Qc.position.set(te+1.46,Qe/2+.95,(Vt+Se)/2),Qc.rotation.x=Math.atan2(Qe-.2,Vt-Se),i.add(Qc);const tl=Q(xt*2,.3,7,13216124);tl.position.set(0,Qe-.15,-10.5),tl.receiveShadow=!0,i.add(tl);const xf=Q(2,.3,.9,13216124);xf.position.set(te+.75,Qe-.15,-6.75),i.add(xf),n(-xt,xt,-14,-7,Ni);const ei=.6,Fi=xt,hr=-14,el=-7,ia=15260868,yf=Q(Fi-7.5,Ni-Qe,.12,ia);yf.position.set((7.5+Fi)/2,(Qe+Ni)/2,el),i.add(yf);const wf=Q(6.5-ei,Ni-Qe,.12,ia);wf.position.set((ei+6.5)/2,(Qe+Ni)/2,el),i.add(wf);const Mf=Q(1,Ni-7,.12,ia);Mf.position.set(7,7+(Ni-7)/2,el),i.add(Mf);const Sf=Q(.12,Ni-Qe,7,ia);Sf.position.set(ei,(Qe+Ni)/2,-10.5),i.add(Sf);const bf=new y(new j(Fi-ei,.06,7),new ue({map:q,roughness:.75}));bf.position.set((ei+Fi)/2,Qe+.03,-10.5),i.add(bf);const ur=1.9,fr=1.5,pr=6,Ef=new y(new Ae(ur,fr),new Ne({map:Mc}));Ef.position.set((ei+Fi)/2+.6,pr,hr+.22),i.add(Ef);const Tf=new y(new j(ur,fr,.05),nr);Tf.position.set((ei+Fi)/2+.6,pr,hr+.26),i.add(Tf),[[-1,0],[1,0]].forEach(([T])=>{const x=Q(.1,fr+.2,.12,12559484);x.position.set((ei+Fi)/2+.6+T*(ur/2+.05),pr,hr+.3),i.add(x)}),[[0,-1],[0,1]].forEach(([,T])=>{const x=Q(ur+.3,.1,.12,12559484);x.position.set((ei+Fi)/2+.6,pr+T*(fr/2+.05),hr+.3),i.add(x)});const Af=Q(ur+.3,.08,.26,15919314);Af.position.set((ei+Fi)/2+.6,pr-fr/2-.05,hr+.32),i.add(Af);const Oi=new Jt;Oi.position.y=Qe+.06,i.add(Oi);const Os=new Jt;Os.position.set(6.4,0,-12.6);const Rf=Q(1.25,.3,2.1,9069112);Rf.position.y=.18,Os.add(Rf);const Cf=Q(1.15,.22,1.98,16249316);Cf.position.y=.44,Os.add(Cf);const Pf=Q(1.2,.14,1.5,14196904);Pf.position.set(0,.55,.2),Os.add(Pf);const nl=Q(.7,.16,.36,16644334);nl.position.set(0,.6,-.78),nl.rotation.x=-.25,Os.add(nl);const If=Q(1.35,.9,.1,9069112);If.position.set(0,.6,-1.05),Os.add(If),Oi.add(Os);const Lf=Q(1.5,.06,.6,8017203);Lf.position.set(2,.75,-13.55),Oi.add(Lf),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([T,x])=>{const D=Q(.07,.72,.07,5913894);D.position.set(2+T,.38,-13.55+x),Oi.add(D)});const Df=Q(.46,.06,.46,10252352);Df.position.set(2,.46,-12.9),Oi.add(Df);const Uf=Q(.46,.5,.06,10252352);Uf.position.set(2,.72,-12.68),Oi.add(Uf);const Nf=Q(1.1,2,.6,10252352);Nf.position.set(1.3,1,-7.6),Oi.add(Nf);const Ff=Q(2.4,.03,1.8,12160378);Ff.position.set(4.4,Qe+.06,-10.6),Oi.add(Ff);const Of=new un(16770752,9,8,2);Of.position.set(4.4,7.9,-10.5),i.add(Of);const Bf=new y(new dt(.22,.28,.24,16,1,!0),yt(16179900,{side:en,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Bf.position.set(4.4,8.05,-10.5),i.add(Bf);const zf=new y(new dt(.015,.015,.9,6),yt(3813416));zf.position.set(4.4,8.6,-10.5),i.add(zf);const il=15259828,kf=Q(.16,1,7,il);kf.position.set(-xt+.08,Qe+.5,-10.5),i.add(kf);const Hf=Q(xt*2,1,.16,il);Hf.position.set(0,Qe+.5,-14+.08),i.add(Hf);const Vf=Q(xt+ei,1,.16,il);Vf.position.set((-xt+ei)/2,Qe+.5,-7-.08),i.add(Vf),[[-5.6,-9],[-4.4,-9]].forEach(([T,x])=>{const D=Q(.6,.08,.6,10252352);D.position.set(T,Qe+.42,x),i.add(D);const G=Q(.6,.5,.07,10252352);G.position.set(T,Qe+.68,x-.3),i.add(G),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([J,Mt])=>{const $t=Q(.05,.42,.05,5913894);$t.position.set(T+J,Qe+.21,x+Mt),i.add($t)})});const Gf=new y(new dt(.26,.2,.4,14),yt(11891279));Gf.position.set(-7,Qe+.2,-13.2),i.add(Gf);for(let T=0;T<5;T++){const x=Q(.5,.06,.14,5208646);x.position.set(-7+Math.cos(T*1.25)*.22,Qe+.5+T*.1,-13.2+Math.sin(T*1.25)*.22),x.rotation.y=T*1.25,x.rotation.z=.4,i.add(x)}const sa=(mt.x0+mt.x1)/2,Mi=V-.1,og=(()=>{const T=document.createElement("canvas");T.width=128,T.height=256;const x=T.getContext("2d");x.fillStyle="#8d4a3c",x.fillRect(0,0,128,256);for(let G=0;G<256;G+=32)x.fillStyle="rgba(232,214,180,0.85)",x.fillRect(10,G+6,108,5),x.fillStyle="rgba(46,74,72,0.8)",x.fillRect(10,G+17,108,4);x.strokeStyle="rgba(240,226,196,0.9)",x.lineWidth=5,x.strokeRect(6,6,116,244);const D=new rn(T);return D.colorSpace=be,D})(),Wf=new y(new j(1.6,.05,3.4),new ue({map:og,roughness:.96}));Wf.position.set(sa,.245,Mi-1.9),i.add(Wf);const ss=-xt+.42,Si=Mi-3.3,Xf=Q(.4,.07,1.7,8215096);Xf.position.set(ss,.86,Si),i.add(Xf),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([T,x])=>{const D=Q(.07,.83,.07,5913894);D.position.set(ss+T*.14,.415,Si+x),i.add(D)});const qf=Q(.34,.05,1.5,8215096);qf.position.set(ss,.3,Si),i.add(qf);const Yf=new y(new dt(.19,.16,.24,12),yt(11896666,{roughness:.98}));Yf.position.set(ss,.45,Si-.45),i.add(Yf);const $f=new y(new qt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),yt(10465448,{roughness:.4}));$f.position.set(ss,.97,Si+.5),i.add($f);const Kf=new y(new dt(.08,.11,.3,12),yt(12559484,{metalness:.3,roughness:.5}));Kf.position.set(ss,1.05,Si-.3),i.add(Kf);const Zf=new y(new dt(.17,.21,.24,14,1,!0),yt(15918278,{side:en,emissive:16767392,emissiveIntensity:.25}));Zf.position.set(ss,1.32,Si-.3),i.add(Zf);const Jf=e(ss,Si);t(Jf.x,Jf.z,.5,1.8);const jf=Q(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});jf.position.set(-xt+.2,1.85,Si),i.add(jf);const Qf=Q(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});Qf.position.set(-xt+.18,1.85,Si),i.add(Qf);const oa=mt.x1+1,t0=Q(1.2,.09,.4,10252352);t0.position.set(oa,.44,Mi-.28),i.add(t0),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([T,x])=>{const D=Q(.07,.42,.07,5913894);D.position.set(oa+T,.21,Mi-.28+x*.13),i.add(D)}),[[-.22,7031342],[.16,7031342]].forEach(([T,x])=>{const D=Q(.12,.03,.3,x);D.position.set(oa+T,.24,Mi-.3),i.add(D)});const e0=e(oa,Mi-.28);t(e0.x,e0.z,1.3,.5);const mr=-xt+.6,gr=Mi-.7,n0=new y(new dt(.035,.045,1.78,10),yt(5913894));n0.position.set(mr,.89,gr),i.add(n0);const i0=new y(new dt(.22,.24,.05,14),yt(4862240));i0.position.set(mr,.03,gr),i.add(i0);for(let T=0;T<4;T++){const x=T/4*Math.PI*2,D=Q(.05,.05,.26,5913894);D.position.set(mr+Math.cos(x)*.13,1.62,gr+Math.sin(x)*.13),D.rotation.y=-x,i.add(D)}const s0=Q(.16,.72,.05,9259580);s0.position.set(mr+.24,1.28,gr+.04),i.add(s0);const o0=e(mr,gr);t(o0.x,o0.z,.5,.5);const r0=new un(16766882,16,9,2);r0.position.set(sa,W-.7,Mi-1.7),i.add(r0);const a0=new y(new dt(.014,.014,.55,6),yt(3813416));a0.position.set(sa,W-.28,Mi-1.7),i.add(a0);const c0=new y(new dt(.13,.2,.2,14,1,!0),yt(15918278,{side:en,emissive:16767392,emissiveIntensity:.5}));c0.position.set(sa,W-.62,Mi-1.7),i.add(c0),i.updateMatrixWorld(!0);const rg=new ke().copy(i.matrixWorld).invert(),_r=new Map,l0=[];i.traverse(T=>{if(!T.isMesh||!T.geometry||T.userData.keepMesh)return;const x=T.material;if(!x||Array.isArray(x)||x.map||x.transparent||x.uniforms||!T.geometry.getAttribute("uv")||!T.geometry.getAttribute("normal"))return;_r.has(x.uuid)||_r.set(x.uuid,{mat:x,geos:[],meshes:[]});const D=T.geometry.clone();D.applyMatrix4(new ke().multiplyMatrices(rg,T.matrixWorld)),_r.get(x.uuid).geos.push(D),_r.get(x.uuid).meshes.push(T)});let d0=0;return _r.forEach(({mat:T,geos:x,meshes:D})=>{if(x.length<2){x.forEach(Mt=>Mt.dispose());return}const G=ac(x,!1);if(x.forEach(Mt=>Mt.dispose()),!G)return;const J=new y(G,T);J.castShadow=!0,J.receiveShadow=!0,i.add(J),d0+=D.length,D.forEach(Mt=>l0.push(Mt))}),l0.forEach(T=>{T.parent&&T.parent.remove(T)}),i.userData.mergedFrom=d0,{fan:yi,roomLight:Fc}}const Vn=new Map,Sp='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Zr(i,t){const e=new rn(i);return e.colorSpace=be,e.anisotropy=4,t&&(e.wrapS=e.wrapT=$e,e.repeat.set(t[0],t[1])),e}function Lm(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Vn.has(a))return Vn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let u=Math.floor(n*.52);for(l.font=`700 ${u}px ${Sp}`;l.measureText(i).width>e*.86&&u>14;)u-=2,l.font=`700 ${u}px ${Sp}`;l.fillText(i,e/2,n/2+n*.04);const h=Zr(c);return Vn.set(a,h),h}function Aw(){const i="sand";if(Vn.has(i))return Vn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=Zr(t,[40,40]);return Vn.set(i,n),n}function bp(){const i="stone";if(Vn.has(i))return Vn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=Zr(t,[1,1]);return n.wrapS=n.wrapT=$e,Vn.set(i,n),n}function Ep(i="plain"){const t=`sidewin-${i}`;if(Vn.has(t))return Vn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const h of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(h,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(h+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let h=-6;h<12;h+=1)o.beginPath(),o.moveTo(r+h*12,a+l*.42),o.lineTo(r+h*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+h*12,a+l),o.lineTo(r+h*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let h=0;h<7;h+=1){const f=r+4+h*11,g=12+h*7%20;o.fillRect(f,a+l+6,3+h%3,g)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const u=Zr(s);return Vn.set(t,u),u}function Xl(){const i="plaster";if(Vn.has(i))return Vn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,u=n.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),u=n.createLinearGradient(0,d,0,d+l);u.addColorStop(0,"rgba(120,95,66,0.20)"),u.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=u,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=Zr(e,[1,1]);return o.wrapS=o.wrapT=$e,Vn.set(i,o),o}const Rw={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},Cw={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},Tp=1,$a=.15,Ks=.22,Na=.8/(1-$a-Ks),Ys=3.8,Ap=3.1,Rp=3,Cp={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},Pw={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},Pp=.46,Iw=.86,Lw=new eo;let Ka=0,uh;const Dw=new Promise(i=>{uh=i});function Ir(i,t){Ka+=1;const e=Lw.load(i,()=>{Ka-=1,t&&t(e),Ka===0&&uh()});return e.colorSpace=be,e.anisotropy=4,e}const ql=new Map;function De(i,t={}){const e=i+JSON.stringify(t);return ql.has(e)||ql.set(e,new ue({color:i,roughness:.9,metalness:0,...t})),ql.get(e)}function ie(i,t,e,n,s){return new y(new j(i,t,e),De(n,s))}const ii={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Ip={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:ii.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function Lp(i,t=6,e=1.5,n={}){const s=Lm(i,n);return new y(new Ae(t,e),new Ne({map:s,toneMapped:!1}))}function Uw(i=5){const t=new Jt,e=new y(new dt(.16,.26,i,6),De(10122576));e.position.y=i/2,t.add(e);const n=De(6261317,{side:en});for(let s=0;s<6;s++){const o=new y(new Wn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function Nw(){const i=new Jt,t=De(3354682),e=new y(new dt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new y(new dt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new y(new dt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new y(new dt(.075,.105,.2,6),new ue({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new y(new Qi(1.5,18),new Ne({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new y(new Wn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new y(new qt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function Fw(i){const t=[],e=[],n=(R,pt,st,rt,ht)=>e.push({minX:R,maxX:pt,minZ:st,maxZ:rt,ceilY:ht}),s=[],o=new Map,r=[],a=new y(new Ae(900,900),new ue({color:ii.sand,map:Aw(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,pt,st,rt)=>{t.push({minX:R-st/2,maxX:R+st/2,minZ:pt-rt/2,maxZ:pt+rt/2})},l=5.2,d=3,u=2.4,h={w:14,d:12,h:8,color:ii.wall,kind:"generic"},f=(R,pt)=>pt.slot||(pt.h>0&&R.facade?Math.min(pt.h,Ys)*Na:pt.w),g=[],v=[],p=[];Es.forEach((R,pt)=>{const st=Ip[R.id]||h,rt={pl:R,cf:st,w:f(R,st)};st.h>0?(pt%2===0?g:v).push(rt):p.push(rt)});const m=new Map,w=[];let M=0,A=0;function L(R,pt){let rt=-(R.reduce((ht,Tt)=>ht+Tt.w,0)+u*Math.max(0,R.length-1))/2;M=Math.min(M,rt);for(const ht of R){const Tt=rt+ht.w/2,Ct=pt===0?-1:1;m.set(ht.pl.id,{x:Tt,z:Ct*(l+d+(ht.cf.setback||0)+ht.cf.d/2),facing:pt}),rt+=ht.w+u,A=Math.max(A,rt)}}L(g,Math.PI),L(v,0),p.forEach((R,pt)=>{const st=pt%2===0?1:-1;m.set(R.pl.id,{x:-70+pt*42,z:st*(l+d+R.cf.d/2+46),facing:st>0?Math.PI:0})});for(const R of Es){const pt=Ip[R.id]||h,st=m.get(R.id)||{x:R.x*Tp,z:R.z*Tp,facing:0},rt=st.x,ht=st.z,Tt=st.facing,Ct=Math.cos(Tt),C=Math.sin(Tt),b=(K,vt)=>({x:rt+K*Ct+vt*C,z:ht-K*C+vt*Ct}),F=new Jt;if(F.position.set(rt,.12,ht),F.rotation.y=Tt,i.add(F),R.id==="villa"){Tw({group:F,addCollider:c,toWorld:b,addInterior:n}),w.push({x:rt,side:Math.sign(ht)||1,gap:17.5}),w.push({x:rt,side:-(Math.sign(ht)||1),gap:6.5});const K=b(0,22.5);o.set(R.id,{place:R,center:{x:rt,z:ht},entrance:{x:K.x,z:K.z},group:F});continue}const at=pt.w+6,gt=pt.d+6,lt=bp().clone();lt.needsUpdate=!0,lt.wrapS=lt.wrapT=$e,lt.repeat.set(at/2,gt/4);const zt=new y(new j(at,.12,gt),new ue({color:13349778,map:lt,roughness:1}));zt.position.set(rt,.06,ht),i.add(zt),s.push({minX:rt-at/2,maxX:rt+at/2,minZ:ht-gt/2,maxZ:ht+gt/2,h:.12});const It=new y(new j(at+.4,.18,gt+.4),De(12889734));It.position.set(rt,.09,ht),It.renderOrder=-1,i.add(It);const ct=pt.d,de=R.facade?Cp[R.id]:null,bt=de?Ap*Rp:0,ut=de?Math.max(1,Math.min(3,Math.round((pt.h-Ys)/bt))):0,ot=de?Ys+ut*bt+.5:pt.h;ot>0&&w.push({x:rt,side:Math.sign(ht)||1});const St=ot>0&&R.facade?Ir("/emy-world-3d/"+R.facade):null,_t=de?Ir("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,Xt=R.facade?Pw[R.id]:null,Ut=Xt?Ir("/emy-world-3d/art/storeys/"+Xt+".webp"):null,ae=Ys*(pt.band||1),H=St?Math.min(ot,ae):0,At=H*Na,X=pt.slot||(St?At:pt.w);if(St&&(St.wrapS=St.wrapT=Mn,St.repeat.set(1,1-$a-Ks),St.offset.set(0,Ks)),ot>0){if(St){const K=Xl().clone();K.needsUpdate=!0,K.wrapS=K.wrapT=$e,K.repeat.set(Math.max(1,ct/9),Math.max(1,ot/9));const vt=Rw[R.id]||15786178,Gt=[0,.16,.3,.09,.22][R.id.length%5],se=new ce(vt).lerp(new ce(8019778),Gt).getHex(),Qt=se,fe=new ue({color:se,map:K,roughness:.95}),Je=De(10125148),Re=new y(new j(X,ot,ct),[fe,fe,Je,fe,fe,fe]);Re.position.y=ot/2,Re.castShadow=!0,Re.receiveShadow=!0,F.add(Re);const Ve=new y(new Ae(At,H),new Ne({map:St,toneMapped:!1}));Ve.position.set(0,H/2,ct/2+.01),F.add(Ve),[-1,1].forEach(Te=>{for(let Ce=.7;Ce<ot-.3;Ce+=1.3){const Ie=ie(.28,1.05,.3,14271131);Ie.position.set(Te*(X/2-.04),Ce,ct/2-.15),F.add(Ie)}});const Ge=ie(X+.2,.8,ct+.2,new ce(se).multiplyScalar(.82).getHex());Ge.position.y=.4,F.add(Ge),[-1,1].forEach(Te=>{const Ce=ie(.32,.3,ct+.34,Qt);Ce.position.set(Te*(X/2+.05),ot-.15,0),F.add(Ce)});const Gn=ot>12?5:4,Xn=Math.max(2,Math.round(ct/2.7)),qn=14996142,ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Te=>{for(let xt=0;xt<Gn;xt++){const S=2.4+xt*((ot-3.4)/Math.max(1,Gn-1));for(let V=0;V<Xn;V++){const W=-ct/2+ct/(Xn+1)*(V+1),$=(xt*3+V)%5,q=ie(.12,1.66,1.26,qn);q.position.set(Te*(X/2+.06),S,W),F.add(q);const Rt=new ue({map:Ep($===0?"shutters":$===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Nt=new y(new j(.08,1.4,1),Rt);Nt.position.set(Te*(X/2+.035),S,W),F.add(Nt);const Wt=ie(.34,.12,1.42,14206108);if(Wt.position.set(Te*(X/2+.1),S-.9,W),F.add(Wt),$===2||$===3){const Ht=ve[(xt+V)%ve.length];[-1,1].forEach(ee=>{const te=ie(.07,1.4,.44,Ht);te.position.set(Te*(X/2+.1),S,W+ee*.42),F.add(te)})}if($===4){const Ht=ie(.4,.42,.66,14078922);Ht.position.set(Te*(X/2+.26),S-.58,W),F.add(Ht);const ee=ie(.03,.34,.58,9407620);ee.position.set(Te*(X/2+.47),S-.58,W),F.add(ee)}}}const Ce=new y(new dt(.07,.07,ot,6),De(9274488));Ce.position.set(Te*(X/2+.1),ot/2,ct/2-.3),F.add(Ce);const Ie=ie(.02,2.2+ot%1.7,1.5,7034176,{transparent:!0,opacity:.1});Ie.position.set(Te*(X/2+.02),1.2,-ct/2+1.6),F.add(Ie)}),_t){const Te=bt*.8,Ce=Math.min(1,At/Te);for(let Ie=0;Ie<ut;Ie++){const xt=Ie===0?_t:_t.clone();xt.needsUpdate=!0,xt.wrapS=xt.wrapT=Mn;const S=Ie%2===1;xt.repeat.set(S?-Ce:Ce,1),xt.offset.set(S?(1+Ce)/2:(1-Ce)/2,0);const V=new y(new Ae(At,bt),new Ne({map:xt,toneMapped:!1}));V.position.set(0,H+bt*(Ie+.5),ct/2+.012+Ie*.002),F.add(V)}}if(!_t&&ot>H+1.4){const Te=Math.max(2,Math.round(X/2.2));for(let Ce=H+1.5;Ce+1.2<ot;Ce+=3)for(let Ie=0;Ie<Te;Ie++){const xt=-X/2+X/(Te+1)*(Ie+1),S=(Math.round(Ce)+Ie)%3===1?"shutters":"plain",V=Ep(S),W=new ue({map:V,roughness:.55,metalness:.05}),$=new y(new j(1.15,1.55,.1),W);$.position.set(xt,Ce,ct/2+.05),F.add($);const q=ie(1.35,.12,.3,15258798);q.position.set(xt,Ce-.84,ct/2+.09),F.add(q)}}if(Ut){Ut.wrapS=Ut.wrapT=Mn;const Te=Iw-Pp;Ut.repeat.set(1,Te),Ut.offset.set(0,Pp);const Ce=1.5/Te,Ie=At/Ce,xt=new y(new Ae(At,Ie),new ue({map:Ut,color:Cw[R.id]||16777215,roughness:1,metalness:0}));xt.position.set(0,ot-.1+Ie/2,ct/2+.02),F.add(xt)}const pn=ie(X-.24,.25,ct-.24,9137997);pn.position.y=ot+.45,F.add(pn);const nn=ie(At+1.2,.3,1.6,14469540);nn.position.set(0,.15,ct/2+.7),F.add(nn);const Sn=ie(At+1.2,.06,1.65,9270096);Sn.position.set(0,.03,ct/2+.7),F.add(Sn)}else{const K=Xl().clone();K.needsUpdate=!0,K.wrapS=K.wrapT=$e,K.repeat.set(Math.max(1,X/9),Math.max(1,ot/9));const vt=new ue({color:pt.color,map:K,roughness:.95}),Gt=new y(new j(X,ot,ct),vt);Gt.position.y=ot/2,Gt.castShadow=!0,Gt.receiveShadow=!0,F.add(Gt);const se=ie(X+.6,.5,ct+.6,15984328);se.position.y=ot+.2,F.add(se);const Qt=[...R.id].reduce((fe,Je)=>fe+Je.charCodeAt(0),7);ww(F,{w:X,h:ot,d:ct,kind:pt.kind,seed:Qt,mat:De})}c(rt,ht,X,ct)}if(ot===0&&R.facade){const K=Ys,vt=5,Gt=Ys*Na,se=Ir("/emy-world-3d/"+R.facade);se.wrapS=se.wrapT=Mn,se.repeat.set(.94,1-$a-Ks),se.offset.set(.03,Ks);const Qt=ht>0?Math.PI:0,fe=new Jt;fe.position.set(rt,.12,ht-Math.sign(ht)*(ct/2+3.2)),fe.rotation.y=Qt,i.add(fe);const Je=Xl().clone();Je.needsUpdate=!0,Je.wrapS=Je.wrapT=$e,Je.repeat.set(Math.max(1,vt/9),Math.max(1,K/9));const Re=new ue({color:15786178,map:Je,roughness:.95}),Ve=De(10125148),Ge=new y(new j(Gt,K,vt),[Re,Re,Ve,Re,Re,Re]);Ge.position.y=K/2,Ge.castShadow=!0,Ge.receiveShadow=!0,fe.add(Ge);const Gn=new y(new Ae(Gt*1.16,K*1.16),new Ne({map:se,toneMapped:!1}));Gn.position.set(0,K/2,vt/2+.01),fe.add(Gn),[-1,1].forEach(Ie=>{for(let xt=.7;xt<K-.3;xt+=1.3){const S=ie(.26,1.05,.28,14271131);S.position.set(Ie*(Gt/2-.04),xt,vt/2-.14),fe.add(S)}});const Xn=ie(Gt+.1,.16,vt+.1,14271648);Xn.position.y=K+.08,fe.add(Xn);const qn=ie(Gt+.06,.18,vt+.06,9137997);qn.position.y=K+.25,fe.add(qn);const ve=ie(Gt+.5,.16,1,14469540);ve.position.set(0,.08,vt/2+.5),fe.add(ve);const pn=1.15,nn=2.15,Sn=14205856,Te=ie(pn,nn,.26,2365970);Te.position.set(0,nn/2,vt/2+.02),fe.add(Te),[-1,1].forEach(Ie=>{const xt=ie(.14,nn+.12,.34,Sn);xt.position.set(Ie*(pn/2+.07),(nn+.12)/2,vt/2+.05),fe.add(xt)});const Ce=ie(pn+.42,.2,.38,Sn);Ce.position.set(0,nn+.22,vt/2+.05),fe.add(Ce),c(fe.position.x,fe.position.z,Gt,vt)}if(!St){const K=Math.min(X*.2,2.6),vt=Lp(R.name,K,K*.26);vt.position.set(0,ot>0?Math.min(ot*.62,ot-1.6):2.2,ct/2+.22),F.add(vt);const Gt=ie(K+.3,K*.26+.3,.12,ii.ink);Gt.position.set(0,vt.position.y,ct/2+.06),F.add(Gt),ot===0&&[-1,1].forEach(se=>{const Qt=ie(.1,vt.position.y,.1,9071172);Qt.position.set(se*(K/2-.08),vt.position.y/2,ct/2+.2),F.add(Qt)})}if(!St||pt.kind==="villa")switch(pt.kind){case"cinema":{const K=ie(X*.8,2.2,1.2,ii.ink);K.position.set(0,3.4,ct/2+.7),F.add(K);const vt=Lp(R.name,Math.min(X*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});vt.position.set(0,3.4,ct/2+1.32),F.add(vt);for(let se=0;se<4;se++){const Qt=ie(X*.16,.12,1.6,se%2?ii.cream:ii.rose);Qt.position.set(-X*.28+se*X*.19,2.1,ct/2+1),F.add(Qt)}const Gt=ie(3.4,2.4,.2,3811908);Gt.position.set(0,1.2,ct/2+.08),F.add(Gt);break}case"museum":{for(let K=0;K<4;K++){const vt=ie(X*.9-K*1.6,.3,1.4,15786950);vt.position.set(0,.15+K*.3,ct/2+1.6-K*1.2),F.add(vt)}for(let K=0;K<6;K++){const vt=new y(new dt(.45,.5,ot*.8,10),De(15918794));vt.position.set(-X*.36+K*(X*.72)/5,ot*.4,ct/2+.9),F.add(vt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([vt,Gt],se)=>{const Qt=new y(new Wn(vt,Gt,4),De(14469020));Qt.rotation.y=Math.PI/4,Qt.position.set(-12+se*13,Gt/2,-4+se*3),F.add(Qt)});break}case"mosque":{const K=new y(new qt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),De(15326400));K.position.set(0,ot,0),F.add(K);const vt=new y(new Wn(.25,1.6,8),De(ii.gold));vt.position.set(0,ot+4.7,0),F.add(vt),[-1,1].forEach(Gt=>{const se=new y(new dt(.55,.75,16,8),De(15524036));se.position.set(Gt*(X/2+1.2),8,ct/2-1),F.add(se);const Qt=new y(new Wn(.8,1.8,8),De(ii.gold));Qt.position.set(Gt*(X/2+1.2),16.8,ct/2-1),F.add(Qt)});break}case"arches":{for(let K=0;K<5;K++){const vt=ie(1,ot*.7,1,15918794);vt.position.set(-X*.36+K*(X*.72)/4,ot*.35,ct/2+1),F.add(vt)}break}case"cairoTower":{const K=new y(new dt(2.2,3.2,40,12),De(15129021));K.position.y=20,F.add(K);const vt=new y(new dt(4.4,3.4,3.2,12),De(15787208));vt.position.y=33,F.add(vt);const Gt=new y(new dt(.6,1.2,8,8),De(ii.gold));Gt.position.y=39,F.add(Gt);break}case"warehouse":{for(let K=0;K<3;K++){const vt=new y(new dt(.55,.55,1.2,10),De([14048384,7317718,16767370][K]));vt.position.set(-3+K*2.2,.6,ct/2+2.2),F.add(vt)}break}case"villa":{const K=pt.setback||0,vt=ct/2+K,Gt=14207400,se=15260864,Qt=1.15,fe=ie(X-.8,.12,K-.6,Gt);fe.position.set(0,.06,ct/2+K/2),F.add(fe);const Je=ie(3.2,.14,K-.4,se);Je.position.set(0,.08,ct/2+K/2),F.add(Je);const Re=2.4,Ve=(X-2*Re)/2;[-1,1].forEach(ve=>{const pn=ie(Ve,Qt,.45,se);pn.position.set(ve*(Re+Ve/2),Qt/2,vt-.3),F.add(pn);const nn=ie(Ve+.16,.14,.62,14470575);nn.position.set(ve*(Re+Ve/2),Qt+.07,vt-.3),F.add(nn);const Sn=b(ve*(Re+Ve/2),vt-.3);c(Sn.x,Sn.z,Ve,.5);const Te=ie(.9,2.7,.9,se);Te.position.set(ve*Re,1.35,vt-.3),F.add(Te);const Ce=ie(1.1,.16,1.1,14470575);Ce.position.set(ve*Re,2.76,vt-.3),F.add(Ce);const Ie=new y(new qt(.22,10,8),De(15128762));Ie.position.set(ve*Re,3,vt-.3),F.add(Ie);const xt=b(ve*Re,vt-.3);c(xt.x,xt.z,1,1);const S=new Jt;S.position.set(ve*Re,0,vt-.35),S.rotation.y=ve*1.15;for(let q=0;q<5;q++){const Rt=ie(.05,2.1,.05,2828848);Rt.position.set(ve*(.25+q*.32),1.1,0),S.add(Rt)}[.25,2.05].forEach(q=>{const Rt=ie(1.7,.06,.05,2828848);Rt.position.set(ve*1.05,q,0),S.add(Rt)}),F.add(S);const V=ie(.45,1.7,K,se);V.position.set(ve*(X/2-.25),.85,ct/2+K/2),F.add(V);const W=ie(.6,.14,K,14470575);W.position.set(ve*(X/2-.25),1.75,ct/2+K/2),F.add(W);const $=b(ve*(X/2-.25),ct/2+K/2);c($.x,$.z,.55,K)});const Ge=new Jt;Ge.position.set(6.6,0,ct/2+K*.55);const Gn=ie(6.2,.1,4,6271186,{roughness:.15,metalness:.15});Gn.position.y=.05,Ge.add(Gn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([ve,pn,nn,Sn])=>{const Te=ie(nn,.34,Sn,14997434);Te.position.set(ve,.17,pn),Ge.add(Te)}),F.add(Ge);const Xn=b(6.6,ct/2+K*.55);c(Xn.x,Xn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([ve,pn])=>{const nn=b(ve,ct/2+K*pn);Zt(nn.x,nn.z,5)});const qn=new y(new qt(.18,10,8),De(16769968,{emissive:16757575,emissiveIntensity:1.2}));qn.position.set(2.6,2.9,ct/2+.3),F.add(qn);break}case"cafe":{const K=ie(X*.9,.2,2.4,ii.rose);K.position.set(0,3.2,ct/2+1.1),F.add(K);for(let vt=0;vt<3;vt++){const Gt=new y(new dt(.55,.55,.1,12),De(16182488));Gt.position.set(-3.2+vt*3.2,.85,ct/2+2.6),F.add(Gt);const se=new y(new dt(.08,.08,.85,6),De(7034176));se.position.set(-3.2+vt*3.2,.42,ct/2+2.6),F.add(se)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const K=De(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([vt,Gt,se,Qt])=>{const fe=new y(new j(se||.4,1.2,Qt||.4),K);fe.position.set(vt,.6,Gt),F.add(fe)});break}case"gas":{const K=ie(12,.5,8,15918794);K.position.set(0,4.6,0),F.add(K),[-3,3].forEach(vt=>{const Gt=ie(.9,1.8,.6,14048384);Gt.position.set(vt,.9,0),F.add(Gt)});break}case"garden":{const K=new y(new Pn(2.6,.25,6,16,Math.PI),De(ii.rose));K.position.set(0,2.6,0),F.add(K);for(let vt=0;vt<4;vt++){const Gt=ie(.8,.1,.8,16182488);Gt.position.set(-6+vt*4,.55,5),F.add(Gt)}break}case"hall":{const K=new y(new dt(6,6,X*.9,16,1,!0,0,Math.PI),De(15260864,{side:en}));K.rotation.z=Math.PI/2,K.position.set(0,ot*.8,0),F.add(K);break}}const nt=b(0,ct/2+2.5),mt={x:nt.x,z:nt.z};o.set(R.id,{place:R,center:{x:rt,z:ht},entrance:mt,group:F})}const P=A-M+26+54*2,z=(M+A)/2,et=bp().clone();et.needsUpdate=!0,et.wrapS=et.wrapT=$e,et.repeat.set(P/4,l*2/4);const _=new y(new j(P,.12,l*2),new ue({color:10129539,map:et,roughness:1}));_.position.set(z,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:z-P/2,maxX:z+P/2,minZ:-l,maxZ:l,h:.06});const E=1.15;[-1,1].forEach(R=>{const pt=[];for(let ht=z-P/2;ht<z+P/2;ht+=E+.06){const Tt=new j(E,.2,.36);Tt.translate(ht+E/2,.1,R*(l+.18)),pt.push(Tt)}const st=ac(pt,!1),rt=new y(st,De(13616038));rt.receiveShadow=!0,rt.castShadow=!0,i.add(rt)});const N=new Map;function B(R,pt,st,rt){const ht=R.uuid+"|"+pt+"|"+st+"|"+rt;let Tt=N.get(ht);return Tt||(Tt=R.clone(),Tt.needsUpdate=!0,Tt.wrapS=$e,Tt.wrapT=Mn,Tt.repeat.set(pt,st),Tt.offset.set(0,rt),N.set(ht,Tt)),Tt}const k=new Map;function Z(R,pt){let st=k.get(R);st||(st={done:!1,subs:[],tex:null},k.set(R,st),Ir(R,rt=>{st.tex=rt,st.done=!0,st.subs.forEach(ht=>ht(rt)),st.subs.length=0})),st.done?pt(st.tex):st.subs.push(pt)}const O=Es.filter(R=>R.facade&&Cp[R.id]);[1,-1].forEach(R=>{let pt=R>0?A+u:M-u;for(let st=0;st<15;st++){const rt=8+st*7%6,ht=8+st*5%9+st%4*2,Tt=10+st*3%5;[-1,1].forEach(Ct=>{const C=pt+R*rt/2,b=Ct*(l+d+Tt/2+st%3*1.4),F=new Jt;F.position.set(C,.12,b),F.rotation.y=Ct>0?Math.PI:0,i.add(F);const at=O[(st*5+(Ct>0?3:0)+(R>0?7:0))%O.length],gt="/emy-world-3d/"+at.facade,lt="/emy-world-3d/art/storeys/g_"+at.id+".webp",zt=[16777215,16182492,15391942,16643302,15720909,15918290],It=zt[(st+(Ct>0?2:0)+(R>0?4:0))%zt.length],ct=Math.min(Ys,Math.max(2.6,ht-2.2)),de=Ap*Rp,bt=Math.max(1,Math.min(3,Math.round((ht-ct)/de))),ut=bt*de,ot=ct+ut,St=ct*Na,_t=De(10125148),Xt=[{i:0,w:Tt},{i:1,w:Tt},{i:4,w:rt},{i:5,w:rt}],Ut=[_t,_t,_t,_t,_t,_t],ae=[_t,_t,_t,_t,_t,_t];Xt.forEach(X=>{Ut[X.i]=new Ne({color:It,toneMapped:!1}),ae[X.i]=new Ne({color:It,toneMapped:!1})});const H=new y(new j(rt,ct,Tt),Ut);if(H.position.y=ct/2,F.add(H),ut>.4){const X=new y(new j(rt,ut,Tt),ae);X.position.y=ct+ut/2,F.add(X)}Z(gt,X=>{Xt.forEach(nt=>{const mt=Ut[nt.i];mt.map=B(X,Math.max(1,Math.round(nt.w/St)),1-$a-Ks,Ks),mt.needsUpdate=!0})}),Z(lt,X=>{Xt.forEach(nt=>{const mt=ae[nt.i];mt.map=B(X,Math.max(1,Math.round(nt.w/(de*.8))),bt,0),mt.needsUpdate=!0})});const At=ie(rt+.4,.42,Tt+.4,11047290);At.position.set(C,ot+.21,b),i.add(At),c(C,b,rt,Tt)}),pt+=R*(rt+u)}});const tt=9071172,Y=7032625;function ft(R,pt,st=.62,rt=0){const ht=new Jt,Tt=ie(st,st,st,tt);Tt.position.y=st/2,ht.add(Tt),[-1,1].forEach(C=>{const b=ie(st*.08,st*.9,st*1.02,Y);b.position.set(C*st*.32,st/2,0),ht.add(b)});const Ct=ie(st*1.02,st*.08,st*1.02,Y);return Ct.position.y=st*.96,ht.add(Ct),ht.position.set(R,.12,pt),ht.rotation.y=rt,i.add(ht),c(R,pt,st,st),ht}function Et(R,pt,st){const rt=new Jt,ht=ie(1.7,.09,.46,tt);ht.position.y=.45,rt.add(ht);const Tt=ie(1.7,.42,.08,tt);return Tt.position.set(0,.72,-.19),rt.add(Tt),[-.72,.72].forEach(Ct=>{const C=ie(.1,.45,.42,Y);C.position.set(Ct,.22,0),rt.add(C)}),rt.position.set(R,.12,pt),rt.rotation.y=st,i.add(rt),c(R,pt,1.7,.6),rt}function Pt(R,pt,st){const rt=new Jt,ht=ie(2,.16,1.1,tt);ht.position.y=.78,rt.add(ht),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Ct,C])=>{const b=ie(.08,.34,.08,Y);b.position.set(Ct*.92,.98,C*.48),rt.add(b)}),[-.72,.72].forEach(Ct=>{const C=new y(new dt(.42,.42,.1,14),De(4863268));C.rotation.z=Math.PI/2,C.position.set(Ct,.42,.6),rt.add(C)});const Tt=ie(.08,.08,1.5,Y);return Tt.position.set(0,.62,-1.2),Tt.rotation.x=-.16,rt.add(Tt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([Ct,C],b)=>{const F=new y(new qt(.24,10,8),De(b%2?13215864:14205850));F.scale.set(1,.8,.9),F.position.set(Ct,.98,C),rt.add(F)}),rt.position.set(R,.12,pt),rt.rotation.y=st,i.add(rt),c(R,pt,2,1.2),rt}function Zt(R,pt,st=4.4){const rt=new Jt,ht=new y(new dt(.13,.2,st*.55,8),De(8018490));ht.position.y=st*.28,rt.add(ht);const Tt=De(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([Ct,C,b,F])=>{const at=new y(new qt(1*F,10,8),Tt);at.position.set(Ct,st*C,b),at.scale.set(1.1,.9,1.1),rt.add(at)}),rt.position.set(R,.12,pt),i.add(rt),c(R,pt,.5,.5),rt}const ne=(R,pt,st=2.4)=>{let rt=R;for(let ht=0;ht<12;ht++){const Tt=w.find(Ct=>Ct.side===pt&&Math.abs(Ct.x-rt)<(Ct.gap||st));if(!Tt)break;rt=Tt.x+(Tt.gap||st)}return rt},it=14,wt=Math.ceil((z-P/2+6)/it)*it;for(let R=wt;R<z+P/2-6;R+=it)[-1,1].forEach(pt=>{const st=Nw(),rt=pt*(l+.75);st.position.set(ne(R+(pt>0?0:it/2),pt),.12,rt),i.add(st),c(st.position.x,rt,.5,.5)});for(let R=wt-5;R<z+P/2-8;R+=27)[-1,1].forEach(pt=>{const st=Uw(5.2),rt=pt*(l+.9);st.position.set(ne(R+(pt>0?9:0),pt),.12,rt),i.add(st),c(st.position.x,rt,.6,.6)});const Lt=l+1,Ot=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,pt,st,rt]of Ot){const ht=st*Lt,Tt=ne(pt,st);R==="crate"?ft(Tt,ht,.6,rt):R==="bench"?Et(Tt,ht,st>0?Math.PI:0):R==="cart"?Pt(Tt,ht,st>0?Math.PI:0):Zt(Tt,ht,rt)}const re=(R,pt)=>{let st=0;for(const rt of s)R>rt.minX&&R<rt.maxX&&pt>rt.minZ&&pt<rt.maxZ&&(st=Math.max(st,rt.h));return st};i.updateMatrixWorld(!0);const Kt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const pt=R.material;if(!pt||Array.isArray(pt)||pt.transparent||pt.uniforms||pt.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;Kt.has(pt.uuid)||Kt.set(pt.uuid,{mat:pt,geos:[],meshes:[]});const st=Kt.get(pt.uuid),rt=R.geometry.clone();rt.applyMatrix4(R.matrixWorld),st.geos.push(rt),st.meshes.push(R)});let pe=0,_e=0;Kt.forEach(({mat:R,geos:pt,meshes:st})=>{if(pt.length<2){pt.forEach(Tt=>Tt.dispose());return}const rt=ac(pt,!1);if(!rt){pt.forEach(Tt=>Tt.dispose());return}pt.forEach(Tt=>Tt.dispose());const ht=new y(rt,R);ht.castShadow=!0,ht.receiveShadow=!0,ht.name="merged-static",i.add(ht),st.forEach(Tt=>{Tt.parent&&Tt.parent.remove(Tt)}),pe+=st.length,_e+=st.length-1}),i.userData.mergeReport={mergedMeshes:pe,savedCalls:_e};const he=R=>r.forEach(pt=>pt(R));return Ka===0&&uh(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:re,update:he,ready:Dw}}const Dp={skin:15779488,hair:7161134};function bn(i,t={}){return new ue({color:i,roughness:.85,metalness:0,...t})}function Ow(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new rn(t);return o.wrapS=o.wrapT=$e,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Gi(i,t,e,n,s){const o=new Jt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function yn(i,t,e,n=0,s=0,o=0){const r=new y(t,e);return r.position.set(s,n,o),i.add(r),r}function Dm(i={}){const{height:t=1,skin:e=Dp.skin,hair:n=Dp.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Jt,u=new Jt;u.name="body",d.add(u);const h=bn(e,{roughness:.72}),f=bn(n,{roughness:.9}),g=Ow(3),v=bn(s,{roughness:.92,map:g}),p=bn(o,{roughness:.92,map:g}),m=bn(r,{roughness:.6}),w=bn(new ce(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),M=bn(new ce(o).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),A=Gi(u,"hips",0,.62,0),L=Gi(A,"torso",0,0,0),I=new y(new dt(.08,.076,.12,16),v);I.position.y=.06,L.add(I);const P=new y(new dt(.104,.08,.19,16),v);P.position.y=.195,P.scale.set(1,1,.7),L.add(P);for(const ut of[1,-1]){const ot=new y(new qt(.03,12,10),v);ot.position.set(.088*ut,.262,0),ot.scale.set(1.1,.75,.85),L.add(ot)}const z=new y(new dt(.04,.055,.045,14),v);z.position.y=.286,L.add(z);const et=new y(new Pn(.041,.007,6,16),w);et.position.y=.306,et.rotation.x=Math.PI/2,L.add(et);const _=new y(new j(.012,.1,.008),w);_.position.set(0,.225,.07),L.add(_);const E=bn(3090982,{roughness:.4});for(let ut=0;ut<3;ut++){const ot=new y(new qt(.0055,10,8),E);ot.position.set(0,.19+ut*.033,.075),ot.scale.set(1,1,.55),L.add(ot)}const N=new y(new dt(.085,.082,.026,16),w);if(N.position.y=.004,L.add(N),c){const ut=new dt(.084,.168,.27,40,6,!0),ot=ut.attributes.position;for(let Ut=0;Ut<ot.count;Ut++){const ae=ot.getX(Ut),H=ot.getY(Ut),At=ot.getZ(Ut),X=Math.atan2(At,ae),nt=(.135-H)/.27,mt=1+.045*Math.sin(X*11)*nt+.02*Math.sin(X*23)*nt;ot.setX(Ut,ae*mt),ot.setZ(Ut,At*mt),ot.setY(Ut,H-.012*nt*nt)}ut.computeVertexNormals();const St=new y(ut,p);St.position.y=-.115,St.material.side=en,A.add(St);const _t=new y(new dt(.099,.096,.04,28),M);_t.position.y=.014,A.add(_t);const Xt=new y(new Pn(.169,.006,6,28),M);Xt.rotation.x=Math.PI/2,Xt.position.y=-.252,A.add(Xt)}else{const ut=new y(new dt(.079,.098,.17,14),p);ut.position.y=-.072,A.add(ut)}const B=Gi(L,"neck",0,.3,0);yn(B,new dt(.026,.03,.055,10),h,.018);const k=Gi(B,"head",0,.055,0),Z=.075,O=Z*.9;yn(k,new qt(Z,22,18),h,O).scale.set(.9,1.06,.94);const Y=Math.PI/2,ft=1.5,Et=new y(new qt(Z*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Et.position.y=O+.001,Et.scale.set(.94,1.06,.97),k.add(Et);const Pt=new y(new qt(Z*1.045,30,20,Y+ft/2,Math.PI*2-ft,Math.PI*.26,Math.PI*.2),f);Pt.position.y=O+.001,Pt.scale.set(.94,1.06,.97),k.add(Pt);const Zt=new y(new qt(Z*1.045,30,20,Y+ft/2,Math.PI*2-ft,Math.PI*.4,Math.PI*.46),f);Zt.position.y=O,Zt.scale.set(.94,1.06,.97),k.add(Zt);const ne=new y(new qt(Z*.86,26,16),f);ne.position.set(0,O+.029,.02),ne.scale.set(1.06,.4,1),ne.rotation.x=-.22,k.add(ne);for(const ut of[1,-1]){const ot=new y(new qt(.016,8,6),h);ot.position.set(.07*ut,O-.004,-.004),ot.scale.set(.5,1,.8),k.add(ot)}if(c){const ut=Math.PI*(.72+l*2.2),ot=new y(new qt(Z*.99,30,24,Y+ft/2,Math.PI*2-ft,0,ut),f);ot.position.set(0,O-.004,-.01),ot.scale.set(1,1.42,1.03),ot.material.side=en,k.add(ot)}const it=(ut,ot)=>{const St=ut/.0675,_t=(ot-O)/.0795;return .0705*Math.sqrt(Math.max(.02,1-St*St-_t*_t))},wt=bn(16183783,{roughness:.26}),Lt=bn(4861724,{roughness:.22}),Ot=bn(1707784,{roughness:.18}),re=bn(16776696,{roughness:.08}),Kt=bn(2824720,{roughness:.5}),pe=bn(new ce(e).multiplyScalar(.9).getHex(),{roughness:.6}),_e=bn(new ce(e).multiplyScalar(.46).getHex(),{roughness:.65}),he=bn(new ce(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=O+.009,pt=.027;for(const ut of[1,-1]){const ot=pt*ut,St=it(pt,R)-.0075;yn(k,new qt(.0185,14,10),he,R+.001,ot,St-.006).scale.set(1.05,.86,.5),yn(k,new qt(.0155,16,12),wt,R,ot,St).scale.set(1,.86,.56),yn(k,new qt(.009,14,12),Lt,R-4e-4,ot,St+.0145).scale.set(1,1,.35),yn(k,new qt(.005,12,10),Ot,R-4e-4,ot,St+.017).scale.set(1,1,.3),yn(k,new qt(.0022,8,8),re,R+.004,ot-.003,St+.0182).scale.set(1,1,.6);const At=yn(k,new qt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),h,R+.0016,ot,St+.0012);At.scale.set(1.08,.92,.74),At.rotation.x=-.44,yn(k,new qt(.0135,12,10),he,R+.0135,ot,St+.002).scale.set(1.15,.34,.42);const nt=yn(k,new Pn(.0138,.0019,5,14,Math.PI*.95),Kt,R+.0092,ot,St+.0062);nt.rotation.z=Math.PI*.04;const mt=yn(k,new Pn(.0114,.0024,5,12,Math.PI*.62),Kt,R+.0182,ot,St+.0015);mt.scale.set(1.25,1,.55),mt.rotation.z=Math.PI*.19}const st=it(0,O+.002);yn(k,new Jn(.0055,.02,3,8),h,O-.004,0,st-.001).scale.set(.9,1,.8),yn(k,new qt(.0066,14,12),h,O-.0155,0,st+.0025).scale.set(1.3,.52,.85),yn(k,new qt(.0072,10,8),he,O-.0225,0,st+.001).scale.set(1.15,.4,.6);const Ct=O-.0335,C=it(0,Ct)-.001;yn(k,new qt(.0105,14,12),pe,Ct+.0022,0,C+.001).scale.set(1.36,.21,.28),yn(k,new qt(.0105,14,12),pe,Ct-.0026,0,C+.0015).scale.set(1.24,.26,.3),yn(k,new j(.03,.0034,.005),_e,Ct,0,C+.0026);for(const ut of[1,-1])yn(k,new qt(.0037,8,8),_e,Ct+.0016,.0148*ut,C+.0015).scale.set(1,.7,.6);function at(ut){const ot=ut==="L"?1:-1,St=Gi(L,`shoulder${ut}`,.086*ot,.252,0);St.rotation.z=.13*ot;const _t=new y(new qt(.032,16,12),v);_t.position.set(0,.004,0),_t.scale.set(1.15,.95,1.05),St.add(_t);const Xt=new y(new Jn(.028,.085,3,10),v);Xt.position.y=-.062,St.add(Xt);const Ut=new y(new dt(.0315,.0305,.028,14),w);Ut.position.y=-.114,St.add(Ut);const ae=Gi(St,`elbow${ut}`,0,-.126,0);ae.rotation.x=.16;const H=new y(new Jn(.0235,.105,3,10),h);H.position.y=-.078,ae.add(H);const At=new Jt;At.name=`hand${ut}`,At.position.y=-.152;const X=new y(new Jn(.0195,.03,3,10),h);X.position.y=-.014,X.scale.set(1.05,1,.66),At.add(X);for(let mt=0;mt<4;mt++){const K=new y(new Jn(.0062,.032,2,6),h);K.position.set(-.0125+mt*.0086,-.05,.001),K.rotation.z=(mt-1.5)*.06,K.rotation.x=.1,At.add(K)}const nt=new y(new Jn(.0072,.024,2,6),h);return nt.position.set(.02,-.026,.007),nt.rotation.z=-.95,At.add(nt),ae.add(At),{shoulder:St,elbow:ae}}at("L"),at("R");function gt(ut){const ot=ut==="L"?1:-1,St=Gi(A,`hip${ut}`,.046*ot,-.02,0),_t=new y(new Jn(.04,.2,3,9),c?h:p);if(_t.position.y=-.12,St.add(_t),!c){const At=new y(new dt(.038,.036,.02,12),M);At.position.y=-.255,St.add(At)}const Xt=Gi(St,`knee${ut}`,0,-.28,0),Ut=new y(new Jn(.032,.2,3,9),h);Ut.position.y=-.11,Xt.add(Ut);const ae=Gi(Xt,`ankle${ut}`,0,-.28,0),H=new y(new j(.07,.045,.125),m);return H.position.set(0,-.014,.028),ae.add(H),{hip:St,knee:Xt,ankle:ae}}if(gt("L"),gt("R"),a){const ut=bn(a,{roughness:.7}),ot=new j(.036,.36,.018),St=new y(ot,ut);St.position.set(.046,.148,.061),St.rotation.z=-.6,St.rotation.x=.04,L.add(St);const _t=new y(ot,ut);_t.position.set(.046,.148,-.061),_t.rotation.z=.6,_t.rotation.x=-.04,L.add(_t);const Xt=new y(new j(.036,.022,.15),ut);Xt.position.set(-.057,.297,0),Xt.rotation.z=.06,L.add(Xt);const Ut=new y(new j(.15,.13,.07),ut);Ut.position.set(.155,-.055,-.015),Ut.rotation.z=-.08,A.add(Ut);const ae=new y(new j(.155,.045,.075),ut);ae.position.set(.155,.008,-.015),ae.rotation.z=-.08,A.add(ae)}const lt=new y(new Qi(.34,18),new Ne({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));lt.rotation.x=-Math.PI/2,lt.position.y=.015,d.add(lt),d.scale.setScalar(t);const zt=new mw(u),It=Bw(),ct={idle:zt.clipAction(It.idle),walk:zt.clipAction(It.walk),run:zt.clipAction(It.run)};ct.idle.play();let de="idle";function bt(ut,ot=.18){if(de===ut)return;const St=ct[ut];if(!St)return;const _t=ct[de];St.reset(),St.setEffectiveWeight(1),St.play(),_t&&_t.crossFadeTo(St,ot,!1),de=ut}return{root:d,mixer:zt,actions:ct,play:bt,get current(){return de},shadow:lt}}function Le(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Wr(`${i}.${t}`,e,s)}function Bw(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=w=>w.slice(4,8).concat(w.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),u=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],h=e(u),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new zr("walk",.95,[Le("hipL","rotation[x]",t,n),Le("hipR","rotation[x]",t,s),Le("kneeL","rotation[x]",t,o),Le("kneeR","rotation[x]",t,r),Le("ankleL","rotation[x]",t,a),Le("ankleR","rotation[x]",t,c),Le("shoulderL","rotation[x]",t,l),Le("shoulderR","rotation[x]",t,d),Le("elbowL","rotation[x]",t,u),Le("elbowR","rotation[x]",t,h),Le("hips","position[y]",t,f),Le("hips","rotation[z]",t,g),Le("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Le("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Le("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new zr("run",.62,[Le("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Le("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Le("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Le("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Le("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Le("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Le("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Le("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Le("hips","position[y]",i,[.6,.65,.6,.65,.6]),Le("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Le("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Le("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new zr("idle",3.6,[Le("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Le("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Le("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Le("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Le("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:p,idle:m}}const On=18,hn=17,mn=6;function Pe(i,t={}){return new ue({color:i,roughness:.9,metalness:.02,...t})}let ps=null;function zw(){if(ps)return ps;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return ps=new rn(i),ps.colorSpace=be,ps.wrapS=ps.wrapT=$e,ps.repeat.set(3,3),ps}function Fa(i,t,e){const n=new Jt;n.position.set(i,0,t);const s=new y(new j(1.1,1,1.1),Pe(14998472));s.position.y=.5,n.add(s);const o=new y(new j(1.2,.06,1.2),Pe(13352870));o.position.y=1.03,n.add(o);const r=new y(new j(1.04,1,1.04),new ue({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new y(new j(1.08,.05,1.08),Pe(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function kw(){const i=new Jt,t=new y(new dt(.14,.1,.34,12),Pe(11822394));t.position.y=.17,i.add(t);const e=new y(new dt(.07,.12,.12,12),Pe(11033138));return e.position.y=.38,i.add(e),i}function Hw(){const i=new Jt,t=new y(new dt(.11,.15,.36,8),Pe(3095108));t.position.y=.18,i.add(t);const e=new y(new qt(.1,10,8),Pe(3819088));return e.position.y=.42,i.add(e),i}function Vw(){const i=new Jt,t=new y(new qt(.16,12,10),Pe(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function Gw(){const i=new Jt,t=new y(new dt(.2,.12,.14,14),Pe(9071162));return t.position.y=.08,i.add(t),i}function Up(i,t,e,n){const s=new Jt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new y(new j(.9,1.1,.9),Pe(14208438));o.position.y=.55,s.add(o);const r=new y(new dt(.22,.3,1.1,10),Pe(e));r.position.y=1.65,s.add(r);const a=new y(new qt(.2,12,10),Pe(e));return a.position.y=2.32,s.add(a),s}function Ww(i){const t=new th;t.background=new ce(2760984),t.fog=new Kr(2760984,34,70);const e={minX:-On/2+.6,maxX:On/2-.6,minZ:-hn/2+.6,maxZ:hn/2-.6},n=new y(new j(On,.2,hn),new ue({map:zw(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new y(new j(On,.24,hn),Pe(7035464));s.position.y=mn,t.add(s);for(let O=-2;O<=2;O++){const tt=new y(new j(On,.34,.4),Pe(6048828));tt.position.set(0,mn-.2,O*3.4),t.add(tt)}for(let O=-2;O<=2;O++){const tt=new y(new j(.4,.3,hn),Pe(6048828));tt.position.set(O*3.6,mn-.22,0),t.add(tt)}const o=Pe(12364428),r=Pe(9402974),a=(O,tt,Y,ft,Et,Pt)=>{const Zt=new y(new j(O,tt,Y),o);return Zt.position.set(ft,Et,Pt),t.add(Zt),Zt};a(On,mn,.3,0,mn/2,-hn/2),a(.3,mn,hn,-On/2,mn/2,0),a(.3,mn,hn,On/2,mn/2,0);const c=3;[[-10.5/2,0],[(On/2+c/2)/2,0]].forEach(([O])=>{a(On/2-c/2,mn,.3,O,mn/2,hn/2)});const l=new y(new j(c,mn-2.9,.3),o);l.position.set(0,mn-(mn-2.9)/2,hn/2),t.add(l),[[-On/2+.2,0],[On/2-.2,0]].forEach(([O])=>{const tt=new y(new j(.12,.5,hn),r);tt.position.set(O,.25,0),t.add(tt)});const d=new y(new j(On,.5,.12),r);d.position.set(0,.25,-hn/2+.2),t.add(d);const u=new y(new j(On/2-c/2,.5,.12),r);u.position.set(-10.5/2,.25,hn/2-.2),t.add(u);const h=u.clone();if(h.position.x=(On/2+c/2)/2,t.add(h),i.facade){const O=new eo().load("/emy-world-3d/"+i.facade);O.colorSpace=be,O.wrapS=O.wrapT=Mn;const tt=5.8,Y=tt/.8,ft=new y(new Ae(tt,Y),new Ne({map:O,toneMapped:!1}));ft.position.set(0,Y/2-.35,hn/2+.2),ft.rotation.y=Math.PI,t.add(ft)}const f=3.4,g=f*(1200/960),v=.85+g/2;if(i.interior){const O=new eo().load("/emy-world-3d/"+i.interior);O.colorSpace=be;const tt=new y(new Ae(f,g),new Ne({map:O,toneMapped:!1}));tt.position.set(0,v,-hn/2+.19),t.add(tt);const Y=Pe(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([Et,Pt,Zt,ne])=>{const it=new y(new j(Zt,ne,.14),Y);it.position.set(Et,v+Pt,-hn/2+.22),t.add(it)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Et])=>{const Pt=new y(new j(.18,g+.36,.14),Y);Pt.position.set(Et,v,-hn/2+.22),t.add(Pt)});const ft=new y(new j(.7,.34,.05),Pe(2761504));ft.position.set(f/2+.9,1.9,-hn/2+.18),t.add(ft)}t.add(Fa(-6.4,-4.6,kw())),t.add(Fa(-6.4,-1.2,Hw())),t.add(Fa(6.4,-4.6,Vw())),t.add(Fa(6.4,-1.2,Gw())),t.add(Up(-5.2,3.4,4871520,.5)),t.add(Up(5.2,3.4,5917244,-.5));const p=new Jt;p.position.set(0,0,1.6);const m=new y(new j(1.4,.35,3),Pe(9073488));m.position.y=.18,p.add(m);const w=new y(new j(1.15,.85,2.7),Pe(12163683));w.position.y=.78,p.add(w);const M=new y(new j(1.2,.16,2.78),Pe(10256204));M.position.y=1.28,p.add(M);for(let O=0;O<3;O++){const tt=new y(new j(1.2,.09,.14),Pe(14203e3));tt.position.set(0,.95,-.9+O*.9),p.add(tt)}t.add(p);const A=new Jt;A.position.set(0,0,-5.8);const L=new y(new dt(.55,.65,1.1,12),Pe(14208438));L.position.y=.55,A.add(L);const I=new y(new qt(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Pe(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));I.position.y=1.55,I.rotation.x=Math.PI,I.scale.set(1,1.15,.8),A.add(I),t.add(A);const P=Pe(3813416,{metalness:.5,roughness:.5}),z=Pe(8003368);for(let O=0;O<5;O++){const tt=new y(new dt(.05,.06,.95,8),P);tt.position.set(-3.2+O*1.6,.47,-4.3),t.add(tt);const Y=new y(new qt(.08,8,6),Pe(13214812,{metalness:.6,roughness:.4}));if(Y.position.set(-3.2+O*1.6,.98,-4.3),t.add(Y),O<4){const ft=new y(new dt(.03,.03,1.6,6),z);ft.rotation.z=Math.PI/2,ft.position.set(-3.2+O*1.6+.8,.86,-4.3),t.add(ft)}}[-1,1].forEach(O=>{const tt=new Jt;tt.position.set(O*7.4,0,5.6);const Y=new y(new j(.6,.14,2.4),Pe(7031344));Y.position.y=.46,tt.add(Y),[-.9,.9].forEach(ft=>{const Et=new y(new j(.5,.44,.16),Pe(4862752));Et.position.set(0,.22,ft),tt.add(Et)}),t.add(tt)});const et=new rh(16771532,6969930,1.15);t.add(et),[-5.2,0,5.2].forEach(O=>{const tt=new un(16769720,26,20,2);tt.position.set(0,mn-.9,O),t.add(tt);const Y=new y(new dt(.42,.3,.16,12),Pe(3813416));Y.position.set(0,mn-.62,O),t.add(Y);const ft=new y(new qt(.16,10,8),Pe(16773328,{emissive:16767392,emissiveIntensity:1.8}));ft.position.set(0,mn-.78,O),t.add(ft)});const _=new gp(16770752,40,12,.62,.7,1.6);_.position.set(0,mn-.7,-4.6),_.target.position.set(0,v,-hn/2),t.add(_),t.add(_.target);const E=new gp(16768160,34,10,.5,.75,1.6);E.position.set(0,mn-.8,-3.6),E.target.position.set(0,1.5,-5.8),t.add(E),t.add(E.target);const N=new Jt;N.position.set(0,0,-4);const B=new y(new Pn(1,.07,8,26),Pe(16767370,{emissive:16767370,emissiveIntensity:.5}));B.rotation.x=-Math.PI/2,B.position.y=.05,N.add(B),t.add(N);let k=0;const Z=O=>{k+=O,B.scale.setScalar(1+Math.sin(k*3)*.04),I.rotation.y=Math.sin(k*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:hn/2-1.2,r:1.6},update:Z}}const Xw={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function me(i,t={}){return new ue({color:i,roughness:.9,metalness:0,...t})}let ms=null;function qw(){if(ms)return ms;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return ms=new rn(i),ms.colorSpace=be,ms.wrapS=ms.wrapT=$e,ms.repeat.set(5,12),ms}let gs=null;function Yw(){if(gs)return gs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return gs=new rn(i),gs.colorSpace=be,gs.wrapS=gs.wrapT=$e,gs.repeat.set(4,14),gs}let _s=null;function $w(){if(_s)return _s;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return _s=new rn(i),_s.colorSpace=be,_s.wrapS=_s.wrapT=$e,_s.repeat.set(4,14),_s}let vs=null;function Kw(){if(vs)return vs;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return vs=new rn(i),vs.colorSpace=be,vs.wrapS=vs.wrapT=$e,vs.repeat.set(1,6),vs}function Zw(i){if(i.id==="gem")return Ww(i);const t=new th;t.background=new ce(2365478),t.fog=new Kr(2365478,26,48);const e=Xw[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},u=new y(new j(a,.2,c),me(5521978)),h=new y(new j(2.4,.04,c-1),me(6235185));h.position.y=.02,u.position.y=-.1,t.add(u),(!r||o)&&(o&&(h.material=new ue({map:Kw(),roughness:1})),t.add(h));const f=me(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([B,k,Z,O,tt,Y])=>{const ft=new y(new j(O,tt,Y),f);ft.position.set(B,k,Z),t.add(ft)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([N,B])=>{const k=new y(new j(a/2-g/2,l,.3),f);k.position.set(N,l/2,B),t.add(k)});const v=new y(new j(g,.8,.3),f);if(v.position.set(0,l-.4,c/2),t.add(v),i.facade){const N=new eo().load("/emy-world-3d/"+i.facade);N.colorSpace=be,N.wrapS=N.wrapT=Mn;const B=5.8,k=B/.8,Z=new y(new Ae(B,k),new Ne({map:N,toneMapped:!1}));Z.position.set(0,k/2-.35,c/2+.2),Z.rotation.y=Math.PI,t.add(Z)}const p=new y(new j(a,.2,c),me(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let N=0;N<5;N++){const B=new y(new j(a,.22,.3),me(2760218));B.position.set(0,l-.16,-c/2+2.6+N*5.2),t.add(B)}[6,-2,-9].forEach(N=>{const B=new un(16763274,7,14,2);B.position.set(0,l-.8,N),t.add(B)}),[-1,1].forEach(N=>{for(let B=0;B<9;B++){const k=new y(new qt(.07,6,5),me(16767392,{emissive:16757575,emissiveIntensity:1.6}));k.position.set(N*(a/2-1.9),l-.7,-c/2+2+B*2.8),t.add(k)}})}if(i.interior){const N=new eo().load("/emy-world-3d/"+i.interior);N.colorSpace=be;const B=960/1200,k=a/l;o?(N.repeat.set(1,l/a*B),N.offset.set(0,.22)):s?(N.repeat.set(1,l/a*B),N.offset.set(0,.3)):n?(N.repeat.set(1,l/a*B),N.offset.set(0,.47)):k>B?(N.repeat.set(B/k,1),N.offset.set((1-B/k)/2,0)):(N.repeat.set(1,k/B),N.offset.set(0,(1-k/B)/2));const Z=new y(new Ae(a-.3,l-.2),new Ne({map:N,toneMapped:!1}));Z.position.set(0,(l-.2)/2,-c/2+.19),t.add(Z)}const m=new y(new Ae(6,1.7),new Ne({map:Lm(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Et=new y(new Ae(11,5.4),new Ne({color:16773839}));Et.position.set(0,2.6,-c/2+.3),t.add(Et);const Pt=new y(new j(11.8,6.2,.3),me(1774112));Pt.position.set(0,2.6,-c/2+.05),t.add(Pt)}const N=me(6039090),B=me(6958138),k=me(2756632),Z=5,O=4,tt=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),Y=me(2831696),ft=me(9068357);for(let Et=0;Et<Z;Et++)for(const Pt of[-1,1])for(let Zt=0;Zt<O;Zt++){const ne=Pt*(1.7+Zt*.92),it=-4.9+Et*1.5,wt=.06+Et*.13,Lt=new Jt;Lt.position.set(ne,wt,it),t.add(Lt);const Ot=new y(new j(.66,wt+.06,.7),k);Ot.position.y=-(wt+.06)/2+.02,Lt.add(Ot);const re=new y(new j(.64,.16,.6),N);re.position.set(0,.3,.02),Lt.add(re);const Kt=new y(new j(.64,.62,.13),B);Kt.position.set(0,.6,-.24),Kt.rotation.x=-.14,Lt.add(Kt);const pe=new y(new j(.5,.16,.14),N);pe.position.set(0,.92,-.28),pe.rotation.x=-.14,Lt.add(pe);for(const _e of[-1,1]){const he=new y(new j(.09,.12,.58),k);he.position.set(_e*.365,.44,0),Lt.add(he)}if(tt.has(`${Et}-${Pt>0?1:0}-${Zt}`)){const _e=new y(new Jn(.16,.22,3,10),Y);_e.position.set(0,.62,-.06),_e.scale.set(1,1,.7),Lt.add(_e);const he=new y(new qt(.095,12,10),ft);he.position.set(0,.94,-.08),Lt.add(he);const R=new y(new qt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),me(2759700));R.position.set(0,.95,-.09),Lt.add(R);for(const pt of[-1,1]){const st=new y(new Jn(.075,.22,3,8),Y);st.position.set(pt*.1,.4,.2),st.rotation.x=Math.PI*.42,Lt.add(st)}}}}else if(r){u.material=new ue({map:o?$w():s?Yw():qw(),roughness:1});const N=me(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(Z=>{[-1,1].forEach(O=>{const tt=Z.z0-Z.z1,Y=new y(new j(.4,l,tt),N);if(Y.position.set(O*Z.x,l/2,(Z.z0+Z.z1)/2),t.add(Y),Z.x>a/2-2.5){const ft=new y(new j(.1,.5,tt-.4),me(o?9187130:s?3108730:12077119));ft.position.set(O*(Z.x-.24),2.9,(Z.z0+Z.z1)/2),t.add(ft)}})});const k=new y(new j(a,l,.4),N);if(k.position.set(0,l/2,-c/2-.1),t.add(k),n){const Z=new Jt;Z.position.set(-3.1,0,7.5);const O=new y(new j(2.6,2.5,2.2),me(15786696));O.position.y=1.25,Z.add(O);for(let Zt=0;Zt<5;Zt++){const ne=new y(new j(.5,2.5,2.22),me(Zt%2?12077119:15786696));ne.position.set(-1.04+Zt*.52,1.25,0),Z.add(ne)}const tt=new y(new j(2.8,.14,2.4),me(15258798));tt.position.y=1.05,Z.add(tt);const Y=new y(new j(2.9,.12,1.1),me(12077119));Y.position.set(0,2.7,1.5),Y.rotation.x=-.22,Z.add(Y),t.add(Z);const ft=new Jt;ft.position.set(3.2,0,5.5);const Et=new y(new j(1.8,.1,.5),me(9071172));Et.position.y=.45,ft.add(Et);const Pt=new y(new j(1.8,.45,.1),me(9071172));Pt.position.set(0,.75,-.2),ft.add(Pt),[-.7,.7].forEach(Zt=>{const ne=new y(new j(.12,.45,.42),me(7032625));ne.position.set(Zt,.22,0),ft.add(ne)}),t.add(ft)}(s||o)&&([-2.6,2.6].forEach((Z,O)=>{const tt=new Jt;tt.position.set(Z,0,o?O?.4:3.8:O?4.6:8.4);const Y=new y(new dt(.72,.72,.08,20),me(15127472));Y.position.y=.74,tt.add(Y);const ft=new y(new dt(.07,.09,.74,8),me(4864556));ft.position.y=.37,tt.add(ft);const Et=new y(new dt(.34,.34,.06,12),me(3812900));Et.position.y=.03,tt.add(Et),[-1,1].forEach(Pt=>{const Zt=new y(new j(.5,.06,.5),me(9071172));Zt.position.set(Pt*.95,.46,0),tt.add(Zt);const ne=new y(new j(.06,.5,.5),me(9071172));ne.position.set(Pt*1.18,.72,0),tt.add(ne);const it=new y(new j(.44,.44,.06),me(7032625));it.position.set(Pt*.95,.22,0),tt.add(it)}),t.add(tt)}),[-1,1].forEach(Z=>{const O=new y(new dt(.42,.32,.7,10),me(11037002));O.position.set(Z*(a/2-1.6),.35,2.2),t.add(O);const tt=new y(new qt(.55,10,8),me(4156218));tt.position.set(Z*(a/2-1.6),1.05,2.2),t.add(tt)})),[8,1,-6].forEach(Z=>{[-1,1].forEach(O=>{const tt=new y(new dt(.07,.09,3.2,8),me(3813414));tt.position.set(O*(a/2-.9),1.6,Z),t.add(tt);const Y=new y(new qt(.16,10,8),me(16767392,{emissive:16757575,emissiveIntensity:1.4}));Y.position.set(O*(a/2-.9),3.3,Z),t.add(Y);const ft=new un(16760954,5,11,2);ft.position.set(O*(a/2-.9),3.2,Z),t.add(ft)})})}else if(e==="gallery"){for(let N=0;N<4;N++){const B=new y(new j(1.6,1.1,1.6),me(15128248));B.position.set(-3.9+N*2.6,.55,-4.6),t.add(B);const k=new y(new j(1.2,1.2,1.2),me(10475240,{transparent:!0,opacity:.35,roughness:.1}));k.position.set(-3.9+N*2.6,1.8,-4.6),t.add(k);const Z=new y(new mc(.32,0),me(16767370,{emissive:6967840}));Z.position.set(-3.9+N*2.6,1.8,-4.6),t.add(Z)}[-1,1].forEach(N=>{const B=new y(new dt(.5,.55,l,10),me(15128248));B.position.set(N*(a/2-.8),l/2,2),t.add(B)})}else{const N=new y(new dt(1.4,1.4,.15,16),me(15128248));N.position.set(0,.9,-4.5),t.add(N);const B=new y(new dt(.16,.16,.9,8),me(7034176));B.position.set(0,.45,-4.5),t.add(B);const k=new y(new j(5,2.4,.5),me(9136970));k.position.set(-5,1.2,-c/2+.5),t.add(k);const Z=new y(new Qi(2.4,20),me(14048384));Z.rotation.x=-Math.PI/2,Z.position.set(0,.02,-2.5),t.add(Z)}const w=new Jt;w.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const M=new y(new Pn(r?.9:1.2,r?.07:.09,8,24),me(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));M.rotation.x=-Math.PI/2,M.position.y=.06,w.add(M);const A=new y(new Qi(r?.55:.75,20),me(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));A.rotation.x=-Math.PI/2,A.position.y=.03,w.add(A);const L=new un(16763274,n?2.5:5,6,2);if(L.position.set(0,1.2,0),w.add(L),r){const N=new y(new dt(.02,.02,2.2,6),me(2761504));N.position.y=l-1.1,w.add(N);const B=new y(new Wn(.5,.42,12,1,!0),me(9071162,{side:en}));B.position.y=l-2.3,w.add(B);const k=new y(new qt(.15,10,8),me(16769968,{emissive:16760944,emissiveIntensity:1.6}));k.position.y=l-2.45,w.add(k)}t.add(w);const I=new rh(16770756,4864564,1.25);t.add(I);const P=new un(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const N=new un(16765600,12,16,2);N.position.set(0,l-1.4,c/2-3.2),t.add(N)}const z=new un(11059455,40,20,2);z.position.set(0,3,-c/2+1.4),t.add(z);const et=new un(16752320,24,18,2);et.position.set(-5,2.6,-4),t.add(et);let _=0;const E=N=>{_+=N,A.scale.setScalar(1+Math.sin(_*2.2)*.08),M.scale.setScalar(1+Math.sin(_*3)*.04),L.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:w.position.x,z:w.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:E}}const Za=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Xr=Za.length;let Oa=null;function Np(){if(Oa)return Oa;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Oa=new rn(i),Oa}function Wi(i,t={}){return new ue({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function Jw(i,t){const e=new Jt,n=Wi(t),s=Wi(new ce(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Wi(1781611),r=Wi(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new y(new dt(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new y(new qt(.055,8,6),Wi(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new y(new j(.014,.3,.014),o);v.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(v)}const l=new y(new Wn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new y(new qt(.03,8,6),o);d.position.y=.47,e.add(d);const u=new y(new dt(.16,.17,.04,8),o);u.position.y=.03,e.add(u);const h=new y(new Pn(.05,.012,6,12),o);h.position.y=.53,e.add(h)}else if(i==="tea"){const o=new y(new dt(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new y(new dt(.078,.078,.06,14),Wi(8004624));r.position.y=.12,e.add(r);const a=new y(new dt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new y(new dt(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new y(new dt(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new y(new dt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new y(new qt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new y(new dt(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new y(new dt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new y(new qt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Wi(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const u=new y(new mc(.072,0),r),h=new U(c,l,d).normalize().multiplyScalar(.175);u.position.set(h.x,.19+h.y,h.z),e.add(u)})}else if(i==="cat"){const o=new y(new Jn(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new y(new qt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new y(new Wn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new y(new Pn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new y(new j(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new y(new dt(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new y(new dt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new y(new dt(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new y(new Qi(.105,20),Wi(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new y(new qt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new y(new dt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new y(new dt(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new y(new j(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new y(new qt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new y(new Pn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new y(new dt(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new y(new dt(.155,.155,.012,16),Wi(16250086));r.position.y=.265,e.add(r);const a=new y(new Pn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new y(new dt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new y(new dt(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new y(new j(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let xs=null;function jw(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;xs=xs||new t,xs.state==="suspended"&&xs.resume();const e=xs.currentTime;[880,1320].forEach((n,s)=>{const o=xs.createOscillator(),r=xs.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(xs.destination),o.start(a),o.stop(a+.36)})}catch{}}function Qw({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(v,p,m,w,M){const A=new Jt;A.position.set(p,m,w);const L=Jw(v.kind,v.color);L.scale.setScalar(.75),A.add(L);const I=[];L.traverse(et=>{et.isMesh&&et.material&&et.material.emissiveIntensity!==void 0&&I.push(et.material)});const P=new lp(new Od({map:Np(),color:v.color,transparent:!0,blending:Vo,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,A.add(P),M.add(A);const z={def:v,group:A,glow:P,mats:I,baseY:m,phase:Math.random()*6.28,scene:M};return n.push(z),z}function c(v){v.scene.remove(v.group),v.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(v);p>=0&&n.splice(p,1)}function l(v,p,m){const w=[];for(let M=0;M<14;M++){const A=new lp(new Od({map:Np(),color:m,transparent:!0,blending:Vo,depthWrite:!1,opacity:1})),L=Math.random()*Math.PI*2,I=.6+Math.random()*1.4;A.position.copy(p),A.scale.setScalar(.14+Math.random()*.1),A.userData.v=new U(Math.cos(L)*(.6+Math.random()),I,Math.sin(L)*(.6+Math.random())),v.add(A),w.push(A)}s.push({sprites:w,life:0})}function d(v){const p=v.group.position.clone();p.y+=.25;const m=v.scene,w=v.def.color;c(v),l(m,p,w),jw(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=Xr&&!r&&(r=!0,t&&t())}function u(v,p){Za.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const w=p.places.get(m.street.near);if(!w)return;const M=w.entrance.x-w.center.x,A=w.entrance.z-w.center.z,L=Math.hypot(M,A)||1,I=M/L,P=A/L,z=w.entrance.x+I*2.6-P*m.street.side*3.4,et=w.entrance.z+P*2.6+I*m.street.side*3.4,_=(p.heightAt(z,et)||0)+.78;a(m,z,_,et,v)})}function h(v,p){Za.filter(m=>m.place===v).forEach(m=>{if(e.has(m.id)||n.some(L=>L.def.id===m.id))return;const w=p.bounds,M=m.side*Math.max(1.2,w.maxX-1.9),A=w.minZ+m.depth*(w.maxZ-w.minZ);a(m,M,.78,A,p.scene)})}function f(v,p,m){o+=v;for(let w=n.length-1;w>=0;w--){const M=n[w];if(!(M.scene===m))continue;M.group.position.y=M.baseY+Math.sin(o*1.7+M.phase)*.07,M.group.rotation.y+=v*.9;const L=.55+.45*Math.sin(o*2.4+M.phase);M.glow.scale.setScalar(.72+L*.3),M.glow.material.opacity=.22+L*.22;for(const z of M.mats)z.emissiveIntensity=.34+L*.42;const I=M.group.position.x-p.x,P=M.group.position.z-p.z;I*I+P*P<1.15*1.15&&d(M)}for(let w=s.length-1;w>=0;w--){const M=s[w];M.life+=v;const A=M.life/.85;for(const L of M.sprites)L.position.addScaledVector(L.userData.v,v),L.userData.v.y-=v*2.2,L.material.opacity=Math.max(0,1-A);if(A>=1){for(const L of M.sprites)L.parent&&L.parent.remove(L),L.material.dispose();s.splice(w,1)}}}function g(v){e.clear(),(v||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Xr}return{addStreet:u,addInterior:h,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return Za},live:n}}function tM(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new rn(i);return n.colorSpace=be,n.wrapS=n.wrapT=$e,n.repeat.set(18,18),n}function eM(){const i=new Jt,t=new ue({color:7031342,roughness:.85}),e=new ue({color:14272676,roughness:.8}),n=new ue({color:15918797,roughness:.95,side:en,emissive:16767392,emissiveIntensity:.12}),s=new y(new j(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new y(new Wn(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const o=new y(new j(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const g=new y(new j(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const r=new y(new dt(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new y(new dt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new y(new En,n),l=new En;l.setAttribute("position",new Ze([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new y(new qt(.14,10,8),new ue({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const u=new y(new dt(.04,.04,.9,6),t);u.position.set(0,1,-3),i.add(u);const h=new un(16763274,8,9,2);return h.position.set(0,1.6,-3),i.add(h),i}function nM({scene:i,dockX:t,groundHeight:e=0}){const n=new y(new Ae(300,340),new ue({map:tM(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new ue({color:12428926,roughness:1}),o=new y(new j(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new ue({color:8018490,roughness:.95}),a=new y(new j(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(p=>{const m=new y(new dt(.13,.13,1.6,7),r);m.position.set(t+1.5+v*4,e+.1,p*1.5),i.add(m)});const c=eM();c.visible=!1,i.add(c);const l=new bm([new U(t+8,0,0),new U(t+26,0,6),new U(t+48,0,-18),new U(t+40,0,-52),new U(t+10,0,-46),new U(t+2,0,-8),new U(t+8,0,0)]);let d=0,u=!1;const h=42,f=new U,g=new U;return{get active(){return u},get dock(){return{x:t+5,z:0}},start(){u=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){u=!1,c.visible=!1},update(v,p,m){if(!u)return null;d=Math.min(1,d+v/h),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const w=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=w,c.rotation.z=Math.sin(performance.now()/1400)*.012;const M=new U(Math.sin(w),0,Math.cos(w)),A=c.position.y+.56;return p.position.set(f.x+M.x*.6,A,f.z+M.z*.6),p.rotation.y=w,m&&(m.position.set(f.x-M.x*1.1+M.z*.5,A,f.z-M.z*1.1-M.x*.5),m.rotation.y=w),d>=1?(u=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const Ke=i=>document.getElementById(i),Um="emyworld3d.save.v1",Ki=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),le={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Ur=!1;const Zo=Ke("game"),Li=new Ry({canvas:Zo,antialias:!0,powerPreference:"high-performance"});Li.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Li.setSize(window.innerWidth,window.innerHeight);Li.outputColorSpace=be;Li.toneMapping=Xp;Li.toneMappingExposure=1.12;Li.shadowMap.enabled=!0;Li.shadowMap.type=Gp;const kn=new zn(58,window.innerWidth/window.innerHeight,.1,500),Xe=new th;Xe.background=new ce(16238224);Xe.fog=new Kr(16238224,110,420);const kr=new U(-.62,.3,-.72).normalize(),Nm=new y(new qt(320,32,20),new Ci({side:Hn,depthWrite:!1,uniforms:{top:{value:new ce(3878758)},mid:{value:new ce(13197662)},low:{value:new ce(16758906)},bot:{value:new ce(16769200)},sunDir:{value:kr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Xe.add(Nm);const cc=new y(new Qi(7,32),new Ne({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),lc=new y(new Qi(15,32),new Ne({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Vo}));cc.renderOrder=-2;lc.renderOrder=-3;Xe.add(lc);Xe.add(cc);const iM=new rh(16769725,11044703,1.75);Xe.add(iM);const Ln=new ch(16761466,2.4);Ln.position.copy(kr).multiplyScalar(90);Ln.castShadow=!0;Ln.shadow.mapSize.set(1024,1024);Ln.shadow.camera.left=-42;Ln.shadow.camera.right=42;Ln.shadow.camera.top=42;Ln.shadow.camera.bottom=-42;Ln.shadow.camera.near=1;Ln.shadow.camera.far=220;Ln.shadow.bias=-8e-4;Ln.shadow.normalBias=.04;Xe.add(Ln);Xe.add(Ln.target);const Fm=new ch(10467040,.5);Fm.position.set(30,18,40);Xe.add(Fm);const Om=new ch(16760970,.95);Om.position.set(34,26,88);Xe.add(Om);const Bd=new Jt,sM=new Ne({color:8215122,fog:!0}),Fp=new Ne({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new y(new j(s,n,s),i%3===0?Fp:sM);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Bd.add(o),i%7===0){const r=new y(new dt(.9,1.5,n+14,8),Fp);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Bd.add(r)}}Xe.add(Bd);const on=Fw(Xe),so=Qw({onPick:(i,t)=>{le.found.push(i.id),Cs(),jn(),ts(`وجدت ${i.name} — ${Ki(t)} من ${Ki(Xr)}`,3e3)},onAllFound:()=>{le.unlockedRide=!0,jn(),ts("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function fh(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}fh(Xe);await Promise.race([on.ready,new Promise(i=>setTimeout(i,5e3))]);so.addStreet(Xe,on);let zd=-1/0;on.places.forEach(i=>{zd=Math.max(zd,i.center.x)});const qr=nM({scene:Xe,dockX:zd+18}),Bt=Dm({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=Dm({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Xe.add(Bt.root);Xe.add(ge.root);fh(Bt.root);fh(ge.root);const dc=Math.PI/2,Ti=new U(-20,.06,0);Bt.root.position.copy(Ti);Bt.root.rotation.y=dc;ge.root.position.set(Ti.x+1.2,.12,Ti.z+1.6);const Qs=new Jt,yc=new y(new Pn(1.6,.1,8,30),new Ne({color:16767370,transparent:!0,opacity:.95}));yc.rotation.x=-Math.PI/2;yc.position.y=.16;const ph=new y(new dt(.8,.8,8,14,1,!0),new Ne({color:16767370,transparent:!0,opacity:.14,side:en,depthWrite:!1}));ph.position.y=4;Qs.add(yc,ph);Xe.add(Qs);const Me={yaw:dc+Math.PI,pitch:.33,dist:10.5},an=new U(Ti.x,1.2,Ti.z);let Bm=-10,ko="third";const pi=new URLSearchParams(location.search);if(pi.has("px")){const i=parseFloat(pi.get("px")),t=parseFloat(pi.get("pz")),e=on.heightAt(i,t);Bt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),Me.yaw=parseFloat(pi.get("yaw")||"0"),Me.pitch=parseFloat(pi.get("pitch")||"0.33"),Me.dist=parseFloat(pi.get("dist")||"10.5"),an.set(i,1.2,t),pi.has("pyaw")&&(Bt.root.rotation.y=parseFloat(pi.get("pyaw")))}const Op=pi.has("pyaw")?parseFloat(pi.get("pyaw")):null;function Yl(i){for(const t of on.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const Ba={x:-14.45,z:-28.2},oM={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-7,1.5,-7.6],target:[1,1.05,-11.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.6,1.55,-11.1],target:[-1.7,1.05,-8.2]},bathroom_in:{pos:[.3,1.5,-9.4],target:[-2.3,1.15,-8]},hall:{pos:[-2.6,1.6,6.6],target:[-6.6,1.3,4.4]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[3,1.7,-.2],target:[7.3,3.2,-6.2]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-8,5.4,-13.4],target:[-2,5,-8]}};window.__views=Object.fromEntries(Object.entries(oM).map(([i,t])=>[i,{pos:[t.pos[0]+Ba.x,t.pos[1],t.pos[2]+Ba.z],target:[t.target[0]+Ba.x,t.target[1],t.target[2]+Ba.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function rM(i){if(window.__freeCam){const r=window.__freeCam;kn.position.set(r.pos[0],r.pos[1],r.pos[2]),kn.lookAt(r.target[0],r.target[1],r.target[2]),Bt.root.visible=!0;return}if(ko==="first"){const r=Bt.root.position.clone();r.y+=1.62;const a=new U(Math.sin(Bt.root.rotation.y),0,Math.cos(Bt.root.rotation.y));r.addScaledVector(a,.14),kn.position.copy(r);const c=new U(-Math.sin(Me.yaw)*Math.cos(Me.pitch),-Math.sin(Me.pitch),-Math.cos(Me.yaw)*Math.cos(Me.pitch));kn.lookAt(r.clone().add(c)),Bt.root.visible=!1;return}Bt.root.visible=!0;const t=(on.interiors||[]).find(r=>an.x>r.minX&&an.x<r.maxX&&an.z>r.minZ&&an.z<r.maxZ),e=t?Math.min(Me.dist,4.4):Me.dist,n=new U(Math.sin(Me.yaw)*Math.cos(Me.pitch),Math.sin(Me.pitch),Math.cos(Me.yaw)*Math.cos(Me.pitch)).multiplyScalar(e);let s=an.clone().add(n);if(no==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=an.clone().add(r.clone().multiplyScalar(e*c));if(Yl(l))break;a=l}a?s=a:(s=an.clone().add(r.clone().multiplyScalar(e*.22)),s.y=an.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=$i.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=$i.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),no==="interior"&&xi){const r=xi.bounds,a=$i.clamp(s.x,r.minX+.4,r.maxX-.4),c=$i.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(Yl(s)){const r=s.clone().sub(an),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=an.clone().add(r.clone().multiplyScalar(c));if(!Yl(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);kn.position.lerp(s,o),kn.lookAt(an)}const Ji={x:0,y:0,active:!1},mi=new Set,Ho=Ke("joyBase"),aM=Ke("joyKnob");let hc=null,kd={x:0,y:0};const Lr=46;function zm(i,t){aM.style.transform=`translate(${i}px, ${t}px)`}Ho.addEventListener("pointerdown",i=>{hc=i.pointerId;const t=Ho.getBoundingClientRect();kd={x:t.left+t.width/2,y:t.top+t.height/2},Ho.setPointerCapture(i.pointerId),Hm(i),i.preventDefault()});Ho.addEventListener("pointermove",i=>{i.pointerId===hc&&Hm(i)});function km(i){i.pointerId===hc&&(hc=null,Ji.x=0,Ji.y=0,Ji.active=!1,zm(0,0))}Ho.addEventListener("pointerup",km);Ho.addEventListener("pointercancel",km);function Hm(i){let t=i.clientX-kd.x,e=i.clientY-kd.y;const n=Math.hypot(t,e);n>Lr&&(t=t/n*Lr,e=e/n*Lr),zm(t,e),Ji.x=t/Lr,Ji.y=-e/Lr,Ji.active=!0}let Yr=null,Ja={x:0,y:0};Zo.addEventListener("pointerdown",i=>{Yr=i.pointerId,Ja={x:i.clientX,y:i.clientY},Zo.setPointerCapture(i.pointerId)});Zo.addEventListener("pointermove",i=>{if(i.pointerId!==Yr)return;const t=i.clientX-Ja.x,e=i.clientY-Ja.y;Ja={x:i.clientX,y:i.clientY},Me.yaw-=t*.006,Me.pitch=$i.clamp(Me.pitch+e*.004,.08,1),Bm=performance.now()/1e3});Zo.addEventListener("pointerup",i=>{i.pointerId===Yr&&(Yr=null)});Zo.addEventListener("pointercancel",()=>{Yr=null});window.addEventListener("keydown",i=>mi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>mi.delete(i.key.toLowerCase()));function cM(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,u=a-i.z,h=Math.min(c,l,d,u);h===c?i.x=s:h===l?i.x=o:h===d?i.z=r:i.z=a}}}let Bp=null;function ts(i,t=3600){const e=Ke("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(Bp),Bp=setTimeout(()=>e.classList.add("hidden"),t)}function Cs(){Ke("coins").textContent=Ki(le.coins),Ke("stops").textContent=`محطة ${Ki(le.stopsDone)} / ١٣`;const i=le.love>=15?3:le.love>=10?2:le.love>=5?1:0;Ke("love").textContent=`القرب: ${Ei.loveTiers[i]}`,Ke("found").textContent=`${Ki(le.found.length)} / ${Ki(Xr)}`}function Ts(i,t){const e=Ke("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function jn(){if(Ur)try{localStorage.setItem(Um,JSON.stringify({v:1,coins:le.coins,love:le.love,stopsDone:le.stopsDone,visited:le.visited,found:le.found,x:Bt.root.position.x,z:Bt.root.position.z,inside:le.inside,cam:ko,introSeen:le.introSeen,savedAt:Date.now()}))}catch{}}function lM(){try{const i=localStorage.getItem(Um);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function dM(i){le.coins=i.coins||0,le.love=i.love||0,le.stopsDone=i.stopsDone||0,le.visited=Array.isArray(i.visited)?i.visited.slice():[],le.found=Array.isArray(i.found)?i.found.slice():[],so.setFound(le.found),le.introSeen=!!i.introSeen,i.cam&&Gm(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Bt.root.position.set(i.x,on.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,on.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),an.set(i.x,1.2,i.z)),Cs(),i.inside&&hh(i.inside)&&gh(i.inside,!0)}function hM(){le.coins=0,le.love=0,le.stopsDone=0,le.visited=[],le.found=[],so.setFound([]),Bt.root.position.copy(Ti),ge.root.position.set(Ti.x+1.2,.12,Ti.z+1.6),an.set(Ti.x,1.2,Ti.z),Bt.root.rotation.y=dc,Me.yaw=dc+Math.PI,Cs()}function zp({title:i,lines:t=[],buttons:e=[]}){Ke("ovTitle").textContent=i;const n=Ke("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=Ke("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),Ke("overlay").classList.remove("hidden")}function za(){Ke("overlay").classList.add("hidden")}function uM(){const i=Ke("placesList");i.innerHTML="";let t=null,e=null;if(le.inside)t=le.inside,e="in";else{let s=1/0;Es.forEach(o=>{const r=on.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Bt.root.position.x,r.entrance.z-Bt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(Es.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(le.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Ki(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{Ke("placesPanel").classList.add("hidden"),le.inside&&wc(!0);const l=on.places.get(s.id);Bt.root.position.set(l.entrance.x,on.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),an.set(l.entrance.x,1.2,l.entrance.z),mh(l,l.entrance.x,l.entrance.z),ts(s.blurb,5200),jn()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}Ke("placesBtn").onclick=()=>{Ke("placesPanel").classList.remove("hidden"),uM()};Ke("closePlaces").onclick=()=>Ke("placesPanel").classList.add("hidden");const $l=new Map;let xi=null,no="street";function mh(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Bt.root.rotation.y=Math.atan2(n,s),Me.yaw=Math.atan2(-n,-s))}function gh(i,t=!1){const e=hh(i);if(!e)return;if(!$l.has(i)){const s=Zw(e);so.addInterior(i,s),$l.set(i,s)}const n=$l.get(i);xi=n,no="interior",le.inside=i,Xe.remove(Bt.root),Xe.remove(ge.root),Xe.remove(Qs),n.scene.add(Bt.root),n.scene.add(ge.root),Bt.root.position.set(0,0,1.6),Bt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),an.set(0,1.6,1.6),Me.dist=n.camDist||11,Me.yaw=0,Me.pitch=.33,Ke("exitBtn").classList.remove("hidden"),Ts(null),t||ts(e.blurb,4200),jn()}function wc(i=!1){const t=le.inside;if(!t)return;const e=on.places.get(t);xi.scene.remove(Bt.root),xi.scene.remove(ge.root),Xe.add(Bt.root),Xe.add(ge.root),Xe.add(Qs),Bt.root.position.set(e.entrance.x,on.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),an.set(e.entrance.x,1.2,e.entrance.z),mh(e,e.entrance.x,e.entrance.z+2.2),Me.dist=11,no="street",le.inside=null,xi=null,Ke("exitBtn").classList.add("hidden"),Ts(null),i||jn()}Ke("exitBtn").onclick=()=>wc(!1);function Vm(){qr.active||(no==="interior"&&wc(!0),qr.start(),Me.yaw=-Math.PI/2,Me.pitch=.26,Me.dist=9.5,ts("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function fM(){const i=on.places.get("nile");i&&(Bt.root.position.set(i.entrance.x,on.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),an.set(i.entrance.x,1.2,i.entrance.z),mh(i,i.entrance.x,i.entrance.z+2.2),Me.dist=11,ts("وصلنا المرسى تاني",3600),jn())}function Gm(i,t){ko=i==="first"?"first":"third",Bt.root.visible=ko==="third",Ke("camBtn").textContent=ko==="third"?"أول شخص":"خلف الشخص",t||jn()}Ke("camBtn").onclick=()=>Gm(ko==="third"?"first":"third",!1);function pM(){return gw.find(i=>!le.visited.includes(i.id))||null}function mM(i){if(le.visited.includes(i.id))return;le.visited.push(i.id),le.stopsDone=le.visited.length,le.coins+=5,Cs();const t=13-le.stopsDone;ts(`محطة ${Ki(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Ki(t)}`:" · خلصت الجولة!"}`,4200),jn()}const ws=new U;let kp=0,ka=0,Kl=0;function Wm(){let i=Ji.x,t=Ji.y,e=Math.hypot(i,t);return e<.12&&(i=(mi.has("d")||mi.has("arrowright")?1:0)-(mi.has("a")||mi.has("arrowleft")?1:0),t=(mi.has("w")||mi.has("arrowup")?1:0)-(mi.has("s")||mi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Hr(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function ja(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,cM(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Hr(i.root.rotation.y,r,Math.min(1,n*12))}function gM(i){const{ix:t,iy:e,mag:n}=Wm(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,u=new U(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),h=new U(Math.cos(Me.yaw),0,-Math.sin(Me.yaw));ws.copy(u).multiplyScalar(d).add(h.clone().multiplyScalar(l)).normalize(),o=n>.86||mi.has("shift");const f=o?5.2:2.3;ja(Bt,ws,f,i,on.colliders,on.heightAt),Bt.play(o?"run":"walk"),Bt.mixer.timeScale=$i.clamp(f/(o?3.23:1.6),.7,1.9),Kl+=f*i,performance.now()/1e3-Bm>1.1&&(Me.yaw=Hr(Me.yaw,Bt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new U(-ws.x,0,-ws.z).multiplyScalar(.35),v=new U(ws.z,0,-ws.x).multiplyScalar(.5),p=Bt.root.position.clone().add(g).add(v),m=p.clone().sub(ge.root.position);m.y=0;const w=m.length();if(w>14)ge.root.position.set(p.x,Bt.root.position.y,p.z),ge.play("idle");else if(w>.35){const M=m.normalize(),A=Math.min(f*1.15,6.2);ja(ge,M,A,i,on.colliders,on.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=Hr(ge.root.rotation.y,Bt.root.rotation.y,Math.min(1,i*4));ka+=i,ka>17&&(ka=0,ts(Ei.emyLines[kp%Ei.emyLines.length],4200),kp+=1)}else{Bt.play("idle");const l=new U(Math.sin(Bt.root.rotation.y),0,Math.cos(Bt.root.rotation.y)),d=Bt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new U(l.z,0,-l.x).multiplyScalar(.5)),u=d.clone().sub(ge.root.position);u.y=0;const h=u.length();if(h>8)ge.root.position.set(d.x,Bt.root.position.y,d.z),ge.root.rotation.y=Bt.root.rotation.y,ge.play("idle");else if(h>.26){const f=u.normalize();ja(ge,f,1.9,i,on.colliders,on.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=Hr(ge.root.rotation.y,Bt.root.rotation.y,Math.min(1,i*4));ka=0}an.lerp(new U(Bt.root.position.x,Bt.root.position.y+1.25,Bt.root.position.z),Math.min(1,i*8));const r=pM();if(r){const l=on.places.get(r.id);Qs.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(Kl*1.6)*.06;yc.scale.setScalar(d),ph.material.opacity=.1+Math.sin(Kl*1.6)*.03,Qs.visible=!0}else Qs.visible=!1;let a=null,c=1e9;for(const l of Es){const d=on.places.get(l.id),u=Math.hypot(d.entrance.x-Bt.root.position.x,d.entrance.z-Bt.root.position.z);u<12&&u<c&&(c=u,a={place:l,spot:d})}a?(c<9&&mM(a.place),a.place.id==="villa"?Ts(null):Ts(a.place.enterLabel,()=>gh(a.place.id))):Ts(null),so.update(i,Bt.root.position,Xe),on.update(i)}function _M(i){const{ix:t,iy:e,mag:n}=Wm();if(n>.12){const c=t/n,l=e/n,d=new U(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),u=new U(Math.cos(Me.yaw),0,-Math.sin(Me.yaw));ws.copy(d).multiplyScalar(l).add(u.clone().multiplyScalar(c)).normalize();const h=2.4,f=Bt.root.position.clone();ja(Bt,ws,h,i,[],()=>0);const g=xi.bounds;Bt.root.position.x=$i.clamp(Bt.root.position.x,g.minX,g.maxX),Bt.root.position.z=$i.clamp(Bt.root.position.z,g.minZ,g.maxZ-1.6),Bt.play("walk"),Bt.mixer.timeScale=$i.clamp(h/1.6,.7,1.9);const v=f.clone().sub(ge.root.position);if(v.y=0,v.length()>.5){const p=v.normalize();ge.root.position.addScaledVector(p,Math.min(h*1.1,4)*i),ge.root.rotation.y=Hr(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Bt.play("idle"),ge.play("idle");an.lerp(new U(Bt.root.position.x,Bt.root.position.y+1.15,Bt.root.position.z),Math.min(1,i*8));const o=xi.hotspot,r=Math.hypot(Bt.root.position.x-o.x,Bt.root.position.z-o.z),a=hh(le.inside);r<o.r+.8?le.inside==="nile"&&le.found.length>=Xr?Ts("اركب الفلوكة",()=>Vm()):Ts(a.hotspotLabel,()=>{le.coins+=2,le.love+=1,Cs(),ts(`${a.hotspotLabel} — +٢ عملة`,3200),jn()}):Ts(Ei.exit,()=>wc(!1)),so.update(i,Bt.root.position,xi.scene),xi.update(i)}const vM=new nw;let Hp=!1;function Xm(){const i=Math.min(vM.getDelta(),.05);if(qr.active){const e=qr.update(i,Bt.root,ge.root);an.lerp(new U(Bt.root.position.x,Bt.root.position.y+1.15,Bt.root.position.z),Math.min(1,i*8)),Bt.play("idle"),ge.play("idle"),e&&e.done&&fM()}else no==="street"?gM(i):_M(i);Op!==null&&(Bt.root.rotation.y=Op),rM(i),Bt.mixer.update(i),ge.mixer.update(i);const t=Bt.root.position;Ln.position.copy(t).addScaledVector(kr,90),Ln.target.position.copy(t),Ln.target.updateMatrixWorld(),Nm.position.copy(kn.position),lc.position.copy(kn.position).addScaledVector(kr,300),cc.position.copy(kn.position).addScaledVector(kr,300),lc.lookAt(kn.position),cc.lookAt(kn.position),Li.render(no==="street"?Xe:xi.scene,kn),Hp||(Hp=!0,Ke("loading").classList.add("hidden"),xM()),requestAnimationFrame(Xm)}function xM(){if(pi.has("px")){za(),le.introSeen=!0,Ur=!0,Cs();return}const i=lM();i&&i.introSeen?zp({title:Ei.resume,lines:[],buttons:[{label:Ei.resumeYes,cls:"primary",onClick:()=>{za(),Ur=!0,dM(i)}},{label:Ei.resumeNo,cls:"ghost",onClick:()=>{za(),hM(),le.introSeen=!0,Ur=!0,jn()}}]}):zp({title:Ei.title,lines:Ei.intro,buttons:[{label:Ei.start,cls:"primary",onClick:()=>{za(),le.introSeen=!0,Ur=!0,jn()}}]}),Cs()}window.__dbg={player:Bt,emy:ge,cam:Me,camera:kn,scene:Xe,renderer:Li,input:Ji,enterPlace:gh,collectibles:so,ride:qr,startRide:Vm,state:le,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{kn.aspect=window.innerWidth/window.innerHeight,kn.updateProjectionMatrix(),Li.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&jn()});window.addEventListener("pagehide",jn);Cs();Xm();
