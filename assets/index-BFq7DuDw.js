(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const m0="169",og=0,nm=1,rg=2,N1=1,F1=2,zs=3,Eo=0,ri=1,Re=2,yo=0,Br=1,Gr=2,im=3,sm=4,ag=5,$o=100,cg=101,lg=102,dg=103,hg=104,ug=200,fg=201,pg=202,mg=203,xh=204,wh=205,gg=206,_g=207,xg=208,wg=209,vg=210,yg=211,Mg=212,Sg=213,bg=214,vh=0,yh=1,Mh=2,Wr=3,Sh=4,bh=5,Eh=6,Th=7,O1=0,Eg=1,Tg=2,Mo=0,Ag=1,Rg=2,Cg=3,B1=4,Pg=5,Ig=6,Lg=7,z1=300,Xr=301,qr=302,Ah=303,Rh=304,Al=306,$e=1e3,oi=1001,Ch=1002,bi=1003,Dg=1004,wc=1005,is=1006,Ad=1007,Ko=1008,Xs=1009,k1=1010,H1=1011,Za=1012,g0=1013,jo=1014,vs=1015,jr=1016,_0=1017,x0=1018,Yr=1020,V1=35902,G1=1021,W1=1022,os=1023,X1=1024,q1=1025,zr=1026,$r=1027,w0=1028,v0=1029,Y1=1030,y0=1031,M0=1033,el=33776,nl=33777,il=33778,sl=33779,Ph=35840,Ih=35841,Lh=35842,Dh=35843,Uh=36196,Nh=37492,Fh=37496,Oh=37808,Bh=37809,zh=37810,kh=37811,Hh=37812,Vh=37813,Gh=37814,Wh=37815,Xh=37816,qh=37817,Yh=37818,$h=37819,Zh=37820,Kh=37821,ol=36492,Jh=36494,jh=36495,$1=36283,Qh=36284,t0=36285,e0=36286,Ug=2200,Ng=2201,Fg=2202,fl=2300,n0=2301,Rd=2302,Ur=2400,Nr=2401,pl=2402,S0=2500,Og=2501,Bg=3200,zg=3201,Z1=0,kg=1,vo="",we="srgb",Ro="srgb-linear",b0="display-p3",Rl="display-p3-linear",ml="linear",cn="srgb",gl="rec709",_l="p3",pr=7680,om=519,Hg=512,Vg=513,Gg=514,K1=515,Wg=516,Xg=517,qg=518,Yg=519,i0=35044,rm="300 es",ks=2e3,xl=2001;class er{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let am=1234567;const Ha=Math.PI/180,Zr=180/Math.PI;function as(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function Vn(i,t,e){return Math.max(t,Math.min(e,i))}function E0(i,t){return(i%t+t)%t}function $g(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zg(i,t,e){return i!==t?(e-i)/(t-i):0}function Va(i,t,e){return(1-e)*i+e*t}function Kg(i,t,e,n){return Va(i,t,1-Math.exp(-e*n))}function Jg(i,t=1){return t-Math.abs(E0(i,t*2)-t)}function jg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function t_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function e_(i,t){return i+Math.random()*(t-i)}function n_(i){return i*(.5-Math.random())}function i_(i){i!==void 0&&(am=i);let t=am+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function s_(i){return i*Ha}function o_(i){return i*Zr}function r_(i){return(i&i-1)===0&&i!==0}function a_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function c_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function l_(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hs={DEG2RAD:Ha,RAD2DEG:Zr,generateUUID:as,clamp:Vn,euclideanModulo:E0,mapLinear:$g,inverseLerp:Zg,lerp:Va,damp:Kg,pingpong:Jg,smoothstep:jg,smootherstep:Qg,randInt:t_,randFloat:e_,randFloatSpread:n_,seededRandom:i_,degToRad:s_,radToDeg:o_,isPowerOfTwo:r_,ceilPowerOfTwo:a_,floorPowerOfTwo:c_,setQuaternionFromProperEuler:l_,normalize:Ke,denormalize:ss};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Me{constructor(t,e,n,s,o,r,a,c,l){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],y=s[0],p=s[3],m=s[6],M=s[1],w=s[4],S=s[7],I=s[2],U=s[5],P=s[8];return o[0]=r*y+a*M+c*I,o[3]=r*p+a*w+c*U,o[6]=r*m+a*S+c*P,o[1]=l*y+d*M+h*I,o[4]=l*p+d*w+h*U,o[7]=l*m+d*S+h*P,o[2]=u*y+f*M+x*I,o[5]=u*p+f*w+x*U,o[8]=u*m+f*S+x*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,x=e*h+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return t[0]=h*y,t[1]=(s*l-d*n)*y,t[2]=(a*n-s*r)*y,t[3]=u*y,t[4]=(d*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cd.makeScale(t,e)),this}rotate(t){return this.premultiply(Cd.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cd=new Me;function J1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function d_(){const i=Ka("canvas");return i.style.display="block",i}const cm={};function rl(i){i in cm||(cm[i]=!0,console.warn(i))}function h_(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function u_(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function f_(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const lm=new Me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dm=new Me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ea={[Ro]:{transfer:ml,primaries:gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[we]:{transfer:cn,primaries:gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Rl]:{transfer:ml,primaries:_l,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(dm),fromReference:i=>i.applyMatrix3(lm)},[b0]:{transfer:cn,primaries:_l,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(dm),fromReference:i=>i.applyMatrix3(lm).convertLinearToSRGB()}},p_=new Set([Ro,Rl]),Ye={enabled:!0,_workingColorSpace:Ro,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!p_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ea[t].toReference,s=Ea[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ea[i].primaries},getTransfer:function(i){return i===vo?ml:Ea[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ea[t].luminanceCoefficients)}};function kr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pd(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mr;class m_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mr===void 0&&(mr=Ka("canvas")),mr.width=t.width,mr.height=t.height;const n=mr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ka("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=kr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kr(e[n]/255)*255):e[n]=kr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let g_=0;class j1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Id(s[r].image)):o.push(Id(s[r]))}else o=Id(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Id(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?m_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let __=0;class $n extends er{constructor(t=$n.DEFAULT_IMAGE,e=$n.DEFAULT_MAPPING,n=oi,s=oi,o=is,r=Ko,a=os,c=Xs,l=$n.DEFAULT_ANISOTROPY,d=vo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=as(),this.name="",this.source=new j1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==z1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Ch:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Ch:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=z1;$n.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,n=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,S=(f+1)/2,I=(m+1)/2,U=(d+u)/4,P=(h+y)/4,k=(x+p)/4;return w>S&&w>I?w<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(w),s=U/n,o=P/n):S>I?S<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),n=U/s,o=k/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=P/o,s=k/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-x)*(p-x)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-y)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class x_ extends er{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:is,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new $n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new j1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class To extends x_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Q1 extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class w_ extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],x=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=y;return}if(h!==y||c!==u||l!==f||d!==x){let p=1-a;const m=c*u+l*f+d*x+h*y,M=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const I=Math.sqrt(w),U=Math.atan2(I,m*M);p=Math.sin(p*U)/I,a=Math.sin(a*U)/I}const S=a*M;if(c=c*p+u*S,l=l*p+f*S,d=d*p+x*S,h=h*p+y*S,p===1-a){const I=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=I,l*=I,d*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*f-l*u,t[e+1]=c*x+d*u+l*h-a*f,t[e+2]=l*x+d*f+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hm.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ld.copy(this).projectOnVector(t),this.sub(Ld)}reflect(t){return this.sub(Ld.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ld=new W,hm=new Gs;class nr{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Zi):Zi.fromBufferAttribute(o,r),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vc.copy(n.boundingBox)),vc.applyMatrix4(t.matrixWorld),this.union(vc)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ta),yc.subVectors(this.max,Ta),gr.subVectors(t.a,Ta),_r.subVectors(t.b,Ta),xr.subVectors(t.c,Ta),Qs.subVectors(_r,gr),to.subVectors(xr,_r),Fo.subVectors(gr,xr);let e=[0,-Qs.z,Qs.y,0,-to.z,to.y,0,-Fo.z,Fo.y,Qs.z,0,-Qs.x,to.z,0,-to.x,Fo.z,0,-Fo.x,-Qs.y,Qs.x,0,-to.y,to.x,0,-Fo.y,Fo.x,0];return!Dd(e,gr,_r,xr,yc)||(e=[1,0,0,0,1,0,0,0,1],!Dd(e,gr,_r,xr,yc))?!1:(Mc.crossVectors(Qs,to),e=[Mc.x,Mc.y,Mc.z],Dd(e,gr,_r,xr,yc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ps=[new W,new W,new W,new W,new W,new W,new W,new W],Zi=new W,vc=new nr,gr=new W,_r=new W,xr=new W,Qs=new W,to=new W,Fo=new W,Ta=new W,yc=new W,Mc=new W,Oo=new W;function Dd(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Oo.fromArray(i,o);const a=s.x*Math.abs(Oo.x)+s.y*Math.abs(Oo.y)+s.z*Math.abs(Oo.z),c=t.dot(Oo),l=e.dot(Oo),d=n.dot(Oo);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const v_=new nr,Aa=new W,Ud=new W;class oc{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):v_.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);const e=Aa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ud.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(Ud)),this.expandByPoint(Aa.copy(t.center).sub(Ud))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Is=new W,Nd=new W,Sc=new W,eo=new W,Fd=new W,bc=new W,Od=new W;class y_{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nd.copy(t).add(e).multiplyScalar(.5),Sc.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(Nd);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Sc),a=eo.dot(this.direction),c=-eo.dot(Sc),l=eo.lengthSq(),d=Math.abs(1-r*r);let h,u,f,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const y=1/d;h*=y,u*=y,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nd).addScaledVector(Sc,u),f}intersectSphere(t,e){Is.subVectors(t.center,this.origin);const n=Is.dot(this.direction),s=Is.dot(Is)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,n,s,o){Fd.subVectors(e,t),bc.subVectors(n,t),Od.crossVectors(Fd,bc);let r=this.direction.dot(Od),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;eo.subVectors(this.origin,t);const c=a*this.direction.dot(bc.crossVectors(eo,bc));if(c<0)return null;const l=a*this.direction.dot(Fd.cross(eo));if(l<0||c+l>r)return null;const d=-a*eo.dot(Od);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),o=1/wr.setFromMatrixColumn(t,1).length(),r=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=x+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u+y*a,e[4]=x*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-x,e[6]=y+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,x=l*d,y=l*h;e[0]=u-y*a,e[4]=-r*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*d,e[9]=y-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,x=a*d,y=a*h;e[0]=c*d,e[4]=x*l-f,e[8]=u*l+y,e[1]=c*h,e[5]=y*l+u,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=y-u*h,e[8]=x*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+x,e[10]=u-y*h}else if(t.order==="XZY"){const u=r*c,f=r*l,x=a*c,y=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+y,e[5]=r*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M_,t,S_)}lookAt(t,e,n){const s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),no.crossVectors(n,Ai),no.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),no.crossVectors(n,Ai)),no.normalize(),Ec.crossVectors(Ai,no),s[0]=no.x,s[4]=Ec.x,s[8]=Ai.x,s[1]=no.y,s[5]=Ec.y,s[9]=Ai.y,s[2]=no.z,s[6]=Ec.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],y=n[6],p=n[10],m=n[14],M=n[3],w=n[7],S=n[11],I=n[15],U=s[0],P=s[4],k=s[8],C=s[12],_=s[1],v=s[5],F=s[9],L=s[13],O=s[2],H=s[6],z=s[10],J=s[14],X=s[3],at=s[7],pt=s[11],rt=s[15];return o[0]=r*U+a*_+c*O+l*X,o[4]=r*P+a*v+c*H+l*at,o[8]=r*k+a*F+c*z+l*pt,o[12]=r*C+a*L+c*J+l*rt,o[1]=d*U+h*_+u*O+f*X,o[5]=d*P+h*v+u*H+f*at,o[9]=d*k+h*F+u*z+f*pt,o[13]=d*C+h*L+u*J+f*rt,o[2]=x*U+y*_+p*O+m*X,o[6]=x*P+y*v+p*H+m*at,o[10]=x*k+y*F+p*z+m*pt,o[14]=x*C+y*L+p*J+m*rt,o[3]=M*U+w*_+S*O+I*X,o[7]=M*P+w*v+S*H+I*at,o[11]=M*k+w*F+S*z+I*pt,o[15]=M*C+w*L+S*J+I*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],y=t[7],p=t[11],m=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+y*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],y=t[13],p=t[14],m=t[15],M=h*p*l-y*u*l+y*c*f-a*p*f-h*c*m+a*u*m,w=x*u*l-d*p*l-x*c*f+r*p*f+d*c*m-r*u*m,S=d*y*l-x*h*l+x*a*f-r*y*f-d*a*m+r*h*m,I=x*h*c-d*y*c-x*a*u+r*y*u+d*a*p-r*h*p,U=e*M+n*w+s*S+o*I;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/U;return t[0]=M*P,t[1]=(y*u*o-h*p*o-y*s*f+n*p*f+h*s*m-n*u*m)*P,t[2]=(a*p*o-y*c*o+y*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*P,t[4]=w*P,t[5]=(d*p*o-x*u*o+x*s*f-e*p*f-d*s*m+e*u*m)*P,t[6]=(x*c*o-r*p*o-x*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*P,t[8]=S*P,t[9]=(x*h*o-d*y*o-x*n*f+e*y*f+d*n*m-e*h*m)*P,t[10]=(r*y*o-x*a*o+x*n*l-e*y*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*P,t[12]=I*P,t[13]=(d*y*s-x*h*s+x*n*u-e*y*u-d*n*p+e*h*p)*P,t[14]=(x*a*s-r*y*s-x*n*c+e*y*c+r*n*p-e*a*p)*P,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,x=o*h,y=r*d,p=r*h,m=a*h,M=c*l,w=c*d,S=c*h,I=n.x,U=n.y,P=n.z;return s[0]=(1-(y+m))*I,s[1]=(f+S)*I,s[2]=(x-w)*I,s[3]=0,s[4]=(f-S)*U,s[5]=(1-(u+m))*U,s[6]=(p+M)*U,s[7]=0,s[8]=(x+w)*P,s[9]=(p-M)*P,s[10]=(1-(u+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=wr.set(s[0],s[1],s[2]).length();const r=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ki.copy(this);const l=1/o,d=1/r,h=1/a;return Ki.elements[0]*=l,Ki.elements[1]*=l,Ki.elements[2]*=l,Ki.elements[4]*=d,Ki.elements[5]*=d,Ki.elements[6]*=d,Ki.elements[8]*=h,Ki.elements[9]*=h,Ki.elements[10]*=h,e.setFromRotationMatrix(Ki),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ks){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,x;if(a===ks)f=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===xl)f=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ks){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let x,y;if(a===ks)x=(r+o)*h,y=-2*h;else if(a===xl)x=o*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wr=new W,Ki=new Fe,M_=new W(0,0,0),S_=new W(1,1,1),no=new W,Ec=new W,Ai=new W,um=new Fe,fm=new Gs;class ys{constructor(t=0,e=0,n=0,s=ys.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(um,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fm.setFromEuler(this),this.setFromQuaternion(fm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ys.DEFAULT_ORDER="XYZ";class t2{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let b_=0;const pm=new W,vr=new Gs,Ls=new Fe,Tc=new W,Ra=new W,E_=new W,T_=new Gs,mm=new W(1,0,0),gm=new W(0,1,0),_m=new W(0,0,1),xm={type:"added"},A_={type:"removed"},yr={type:"childadded",child:null},Bd={type:"childremoved",child:null};class Cn extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const t=new W,e=new ys,n=new Gs,s=new W(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Me}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new t2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(mm,t)}rotateY(t){return this.rotateOnAxis(gm,t)}rotateZ(t){return this.rotateOnAxis(_m,t)}translateOnAxis(t,e){return pm.copy(t).applyQuaternion(this.quaternion),this.position.add(pm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mm,t)}translateY(t){return this.translateOnAxis(gm,t)}translateZ(t){return this.translateOnAxis(_m,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tc.copy(t):Tc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(Ra,Tc,this.up):Ls.lookAt(Tc,Ra,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Ls),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xm),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A_),Bd.child=t,this.dispatchEvent(Bd),Bd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xm),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,E_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,T_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Cn.DEFAULT_UP=new W(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ji=new W,Ds=new W,zd=new W,Us=new W,Mr=new W,Sr=new W,wm=new W,kd=new W,Hd=new W,Vd=new W,Gd=new Ze,Wd=new Ze,Xd=new Ze;class Wi{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ji.subVectors(t,e),s.cross(Ji);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ji.subVectors(s,e),Ds.subVectors(n,e),zd.subVectors(t,e);const r=Ji.dot(Ji),a=Ji.dot(Ds),c=Ji.dot(zd),l=Ds.dot(Ds),d=Ds.dot(zd),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Us.x),c.addScaledVector(r,Us.y),c.addScaledVector(a,Us.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Gd.setScalar(0),Wd.setScalar(0),Xd.setScalar(0),Gd.fromBufferAttribute(t,e),Wd.fromBufferAttribute(t,n),Xd.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Gd,o.x),r.addScaledVector(Wd,o.y),r.addScaledVector(Xd,o.z),r}static isFrontFacing(t,e,n,s){return Ji.subVectors(n,e),Ds.subVectors(t,e),Ji.cross(Ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Ds.subVectors(this.a,this.b),Ji.cross(Ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Wi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Mr.subVectors(s,n),Sr.subVectors(o,n),kd.subVectors(t,n);const c=Mr.dot(kd),l=Sr.dot(kd);if(c<=0&&l<=0)return e.copy(n);Hd.subVectors(t,s);const d=Mr.dot(Hd),h=Sr.dot(Hd);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Mr,r);Vd.subVectors(t,o);const f=Mr.dot(Vd),x=Sr.dot(Vd);if(x>=0&&f<=x)return e.copy(o);const y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Sr,a);const p=d*x-f*h;if(p<=0&&h-d>=0&&f-x>=0)return wm.subVectors(o,s),a=(h-d)/(h-d+(f-x)),e.copy(s).addScaledVector(wm,a);const m=1/(p+y+u);return r=y*m,a=u*m,e.copy(n).addScaledVector(Mr,r).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const e2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},io={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function qd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=E0(t,1),e=Vn(e,0,1),n=Vn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=qd(r,o,t+1/3),this.g=qd(r,o,t),this.b=qd(r,o,t-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=e2[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}copyLinearToSRGB(t){return this.r=Pd(t.r),this.g=Pd(t.g),this.b=Pd(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Ye.fromWorkingColorSpace(Qn.copy(this),t),Math.round(Vn(Qn.r*255,0,255))*65536+Math.round(Vn(Qn.g*255,0,255))*256+Math.round(Vn(Qn.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Qn.copy(this),e);const n=Qn.r,s=Qn.g,o=Qn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=we){Ye.fromWorkingColorSpace(Qn.copy(this),t);const e=Qn.r,n=Qn.g,s=Qn.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(io),this.setHSL(io.h+t,io.s+e,io.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(io),t.getHSL(Ac);const n=Va(io.h,Ac.h,e),s=Va(io.s,Ac.s,e),o=Va(io.l,Ac.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new se;se.NAMES=e2;let R_=0;class Qr extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Br,this.side=Eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=wh,this.blendEquation=$o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(n.blending=this.blending),this.side!==Eo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xh&&(n.blendSrc=this.blendSrc),this.blendDst!==wh&&(n.blendDst=this.blendDst),this.blendEquation!==$o&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==om&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends Qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=O1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const vn=new W,Rc=new Ft;class Di{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=i0,this.updateRanges=[],this.gpuType=vs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rc.fromBufferAttribute(this,e),Rc.applyMatrix3(t),this.setXY(e,Rc.x,Rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),o=Ke(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==i0&&(t.usage=this.usage),t}}class n2 extends Di{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class i2 extends Di{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends Di{constructor(t,e,n){super(new Float32Array(t),e,n)}}let C_=0;const ki=new Fe,Yd=new Cn,br=new W,Ri=new nr,Ca=new nr,Bn=new W;class Dn extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(J1(t)?i2:n2)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Me().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,n){return ki.makeTranslation(t,e,n),this.applyMatrix4(ki),this}scale(t,e,n){return ki.makeScale(t,e,n),this.applyMatrix4(ki),this}lookAt(t){return Yd.lookAt(t),Yd.updateMatrix(),this.applyMatrix4(Yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ri.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(Ri.min,Ca.min),Ri.expandByPoint(Bn),Bn.addVectors(Ri.max,Ca.max),Ri.expandByPoint(Bn)):(Ri.expandByPoint(Ca.min),Ri.expandByPoint(Ca.max))}Ri.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Bn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Bn.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(t,l),Bn.add(br)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new W,c[k]=new W;const l=new W,d=new W,h=new W,u=new Ft,f=new Ft,x=new Ft,y=new W,p=new W;function m(k,C,_){l.fromBufferAttribute(n,k),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,k),f.fromBufferAttribute(o,C),x.fromBufferAttribute(o,_),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const v=1/(f.x*x.y-x.x*f.y);isFinite(v)&&(y.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(v),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(v),a[k].add(y),a[C].add(y),a[_].add(y),c[k].add(p),c[C].add(p),c[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let k=0,C=M.length;k<C;++k){const _=M[k],v=_.start,F=_.count;for(let L=v,O=v+F;L<O;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const w=new W,S=new W,I=new W,U=new W;function P(k){I.fromBufferAttribute(s,k),U.copy(I);const C=a[k];w.copy(C),w.sub(I.multiplyScalar(I.dot(C))).normalize(),S.crossVectors(U,C);const v=S.dot(c[k])<0?-1:1;r.setXYZW(k,w.x,w.y,w.z,v)}for(let k=0,C=M.length;k<C;++k){const _=M[k],v=_.start,F=_.count;for(let L=v,O=v+F;L<O;L+=3)P(t.getX(L+0)),P(t.getX(L+1)),P(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new W,o=new W,r=new W,a=new W,c=new W,l=new W,d=new W,h=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*d;for(let m=0;m<d;m++)u[x++]=l[f++]}return new Di(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Dn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vm=new Fe,Bo=new y_,Cc=new oc,ym=new W,Pc=new W,Ic=new W,Lc=new W,$d=new W,Dc=new W,Mm=new W,Uc=new W;class g extends Cn{constructor(t=new Dn,e=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Dc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&($d.fromBufferAttribute(h,t),r?Dc.addScaledVector($d,d):Dc.addScaledVector($d.sub(e),d))}e.add(Dc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(o),Bo.copy(t.ray).recast(t.near),!(Cc.containsPoint(Bo.origin)===!1&&(Bo.intersectSphere(Cc,ym)===null||Bo.origin.distanceToSquared(ym)>(t.far-t.near)**2))&&(vm.copy(o).invert(),Bo.copy(t.ray).applyMatrix4(vm),!(n.boundingBox!==null&&Bo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,I=w;S<I;S+=3){const U=a.getX(S),P=a.getX(S+1),k=a.getX(S+2);s=Nc(this,m,t,n,l,d,h,U,P,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){const M=a.getX(p),w=a.getX(p+1),S=a.getX(p+2);s=Nc(this,r,t,n,l,d,h,M,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,y=u.length;x<y;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,I=w;S<I;S+=3){const U=S,P=S+1,k=S+2;s=Nc(this,m,t,n,l,d,h,U,P,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){const M=p,w=p+1,S=p+2;s=Nc(this,r,t,n,l,d,h,M,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function P_(i,t,e,n,s,o,r,a){let c;if(t.side===ri?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Eo,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Uc);return l<e.near||l>e.far?null:{distance:l,point:Uc.clone(),object:i}}function Nc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Pc),i.getVertexPosition(c,Ic),i.getVertexPosition(l,Lc);const d=P_(i,t,e,n,Pc,Ic,Lc,Mm);if(d){const h=new W;Wi.getBarycoord(Mm,Pc,Ic,Lc,h),s&&(d.uv=Wi.getInterpolatedAttribute(s,a,c,l,h,new Ft)),o&&(d.uv1=Wi.getInterpolatedAttribute(o,a,c,l,h,new Ft)),r&&(d.normal=Wi.getInterpolatedAttribute(r,a,c,l,h,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new W,materialIndex:0};Wi.getNormal(Pc,Ic,Lc,u.normal),d.face=u,d.barycoord=h}return d}class N extends Dn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(h,2));function x(y,p,m,M,w,S,I,U,P,k,C){const _=S/P,v=I/k,F=S/2,L=I/2,O=U/2,H=P+1,z=k+1;let J=0,X=0;const at=new W;for(let pt=0;pt<z;pt++){const rt=pt*v-L;for(let St=0;St<H;St++){const zt=St*_-F;at[y]=zt*M,at[p]=rt*w,at[m]=O,l.push(at.x,at.y,at.z),at[y]=0,at[p]=0,at[m]=U>0?1:-1,d.push(at.x,at.y,at.z),h.push(St/P),h.push(1-pt/k),J+=1}}for(let pt=0;pt<k;pt++)for(let rt=0;rt<P;rt++){const St=u+rt+H*pt,zt=u+rt+H*(pt+1),lt=u+(rt+1)+H*(pt+1),xt=u+(rt+1)+H*pt;c.push(St,zt,xt),c.push(zt,lt,xt),X+=6}a.addGroup(f,X,C),f+=X,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new N(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Kr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pi(i){const t={};for(let e=0;e<i.length;e++){const n=Kr(i[e]);for(const s in n)t[s]=n[s]}return t}function I_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function s2(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}const o2={clone:Kr,merge:pi};var L_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ms extends Qr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L_,this.fragmentShader=D_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=I_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class r2 extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ks}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const so=new W,Sm=new Ft,bm=new Ft;class mi extends r2{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){so.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(so.x,so.y).multiplyScalar(-t/so.z),so.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(so.x,so.y).multiplyScalar(-t/so.z)}getViewSize(t,e){return this.getViewBounds(t,Sm,bm),e.subVectors(bm,Sm)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Er=-90,Tr=1;class U_ extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mi(Er,Tr,t,e);s.layers=this.layers,this.add(s);const o=new mi(Er,Tr,t,e);o.layers=this.layers,this.add(o);const r=new mi(Er,Tr,t,e);r.layers=this.layers,this.add(r);const a=new mi(Er,Tr,t,e);a.layers=this.layers,this.add(a);const c=new mi(Er,Tr,t,e);c.layers=this.layers,this.add(c);const l=new mi(Er,Tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ks)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class a2 extends $n{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Xr,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class N_ extends To{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new a2(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:is}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new N(5,5,5),o=new Ms({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ri,blending:yo});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===Ko&&(e.minFilter=is),new U_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Zd=new W,F_=new W,O_=new Me;class xo{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Zd.subVectors(n,e).cross(F_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||O_.getNormalMatrix(t),s=this.coplanarPoint(Zd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zo=new oc,Fc=new W;class T0{constructor(t=new xo,e=new xo,n=new xo,s=new xo,o=new xo,r=new xo){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ks){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],x=s[9],y=s[10],p=s[11],m=s[12],M=s[13],w=s[14],S=s[15];if(n[0].setComponents(c-o,u-l,p-f,S-m).normalize(),n[1].setComponents(c+o,u+l,p+f,S+m).normalize(),n[2].setComponents(c+r,u+d,p+x,S+M).normalize(),n[3].setComponents(c-r,u-d,p-x,S-M).normalize(),n[4].setComponents(c-a,u-h,p-y,S-w).normalize(),e===ks)n[5].setComponents(c+a,u+h,p+y,S+w).normalize();else if(e===xl)n[5].setComponents(a,h,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zo)}intersectsSprite(t){return zo.center.set(0,0,0),zo.radius=.7071067811865476,zo.applyMatrix4(t.matrixWorld),this.intersectsSphere(zo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Fc.x=s.normal.x>0?t.max.x:t.min.x,Fc.y=s.normal.y>0?t.max.y:t.min.y,Fc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function c2(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function B_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],y=h[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const y=h[f];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Se extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],x=[],y=[],p=[];for(let m=0;m<d;m++){const M=m*u-r;for(let w=0;w<l;w++){const S=w*h-o;x.push(S,-M,0),y.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const w=M+l*m,S=M+l*(m+1),I=M+1+l*(m+1),U=M+1+l*m;f.push(w,S,U),f.push(S,I,U)}this.setIndex(f),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.width,t.height,t.widthSegments,t.heightSegments)}}var z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,H_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X_=`#ifdef USE_AOMAP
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
#endif`,q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j_=`#ifdef USE_IRIDESCENCE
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
#endif`,Q_=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`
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
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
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
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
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
#endif`,Ox=`struct PhysicalMaterial {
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
}`,Bx=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tw=`#ifdef USE_MORPHTARGETS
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
#endif`,ew=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ow=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,aw=`#ifdef USE_NORMALMAP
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
#endif`,cw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_w=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ww=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sw=`float getShadowMask() {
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
}`,bw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ew=`#ifdef USE_SKINNING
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
#endif`,Tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,Rw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lw=`#ifdef USE_TRANSMISSION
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
#endif`,Dw=`#ifdef USE_TRANSMISSION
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
#endif`,Uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ow=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zw=`uniform sampler2D t2D;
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ww=`#include <common>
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
}`,Xw=`#if DEPTH_PACKING == 3200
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
}`,qw=`#define DISTANCE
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
}`,Yw=`#define DISTANCE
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
}`,$w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kw=`uniform float scale;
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
}`,Jw=`uniform vec3 diffuse;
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
}`,jw=`#include <common>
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
}`,Qw=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,av=`#define PHONG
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
}`,cv=`#define STANDARD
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
}`,lv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,hv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:z_,alphahash_pars_fragment:k_,alphamap_fragment:H_,alphamap_pars_fragment:V_,alphatest_fragment:G_,alphatest_pars_fragment:W_,aomap_fragment:X_,aomap_pars_fragment:q_,batching_pars_vertex:Y_,batching_vertex:$_,begin_vertex:Z_,beginnormal_vertex:K_,bsdfs:J_,iridescence_fragment:j_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:ox,color_pars_vertex:rx,color_vertex:ax,common:cx,cube_uv_reflection_fragment:lx,defaultnormal_vertex:dx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:fx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:_x,envmap_common_pars_fragment:xx,envmap_pars_fragment:wx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Ix,envmap_vertex:yx,fog_vertex:Mx,fog_pars_vertex:Sx,fog_fragment:bx,fog_pars_fragment:Ex,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Cx,lights_pars_begin:Px,lights_toon_fragment:Lx,lights_toon_pars_fragment:Dx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Nx,lights_physical_fragment:Fx,lights_physical_pars_fragment:Ox,lights_fragment_begin:Bx,lights_fragment_maps:zx,lights_fragment_end:kx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Wx,map_fragment:Xx,map_pars_fragment:qx,map_particle_fragment:Yx,map_particle_pars_fragment:$x,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Jx,morphcolor_vertex:jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:tw,morphtarget_vertex:ew,normal_fragment_begin:nw,normal_fragment_maps:iw,normal_pars_fragment:sw,normal_pars_vertex:ow,normal_vertex:rw,normalmap_pars_fragment:aw,clearcoat_normal_fragment_begin:cw,clearcoat_normal_fragment_maps:lw,clearcoat_pars_fragment:dw,iridescence_pars_fragment:hw,opaque_fragment:uw,packing:fw,premultiplied_alpha_fragment:pw,project_vertex:mw,dithering_fragment:gw,dithering_pars_fragment:_w,roughnessmap_fragment:xw,roughnessmap_pars_fragment:ww,shadowmap_pars_fragment:vw,shadowmap_pars_vertex:yw,shadowmap_vertex:Mw,shadowmask_pars_fragment:Sw,skinbase_vertex:bw,skinning_pars_vertex:Ew,skinning_vertex:Tw,skinnormal_vertex:Aw,specularmap_fragment:Rw,specularmap_pars_fragment:Cw,tonemapping_fragment:Pw,tonemapping_pars_fragment:Iw,transmission_fragment:Lw,transmission_pars_fragment:Dw,uv_pars_fragment:Uw,uv_pars_vertex:Nw,uv_vertex:Fw,worldpos_vertex:Ow,background_vert:Bw,background_frag:zw,backgroundCube_vert:kw,backgroundCube_frag:Hw,cube_vert:Vw,cube_frag:Gw,depth_vert:Ww,depth_frag:Xw,distanceRGBA_vert:qw,distanceRGBA_frag:Yw,equirect_vert:$w,equirect_frag:Zw,linedashed_vert:Kw,linedashed_frag:Jw,meshbasic_vert:jw,meshbasic_frag:Qw,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:ov,meshphong_vert:rv,meshphong_frag:av,meshphysical_vert:cv,meshphysical_frag:lv,meshtoon_vert:dv,meshtoon_frag:hv,points_vert:uv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:_v},Gt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},_s={basic:{uniforms:pi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:pi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:pi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:pi([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:pi([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new se(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:pi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:pi([Gt.points,Gt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:pi([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:pi([Gt.common,Gt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:pi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:pi([Gt.sprite,Gt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:pi([Gt.common,Gt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:pi([Gt.lights,Gt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};_s.physical={uniforms:pi([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Oc={r:0,b:0,g:0},ko=new ys,xv=new Fe;function wv(i,t,e,n,s,o,r){const a=new se(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function x(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?e:t).get(w)),w}function y(M){let w=!1;const S=x(M);S===null?m(a,c):S&&S.isColor&&(m(S,1),w=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,w){const S=x(w);S&&(S.isCubeTexture||S.mapping===Al)?(d===void 0&&(d=new g(new N(1,1,1),new Ms({name:"BackgroundCubeMaterial",uniforms:Kr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ko.copy(w.backgroundRotation),ko.x*=-1,ko.y*=-1,ko.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ko.y*=-1,ko.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(ko)),d.material.toneMapped=Ye.getTransfer(S.colorSpace)!==cn,(h!==S||u!==S.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new g(new Se(2,2),new Ms({name:"BackgroundMaterial",uniforms:Kr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:Eo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(S.colorSpace)!==cn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(Oc,s2(i)),n.buffers.color.setClear(Oc.r,Oc.g,Oc.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:y,addToRenderList:p}}function vv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,v,F,L,O){let H=!1;const z=h(L,F,v);o!==z&&(o=z,l(o.object)),H=f(_,L,F,O),H&&x(_,L,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,S(_,v,F,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,v,F){const L=F.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);let H=O[v.id];H===void 0&&(H={},O[v.id]=H);let z=H[L];return z===void 0&&(z=u(c()),H[L]=z),z}function u(_){const v=[],F=[],L=[];for(let O=0;O<e;O++)v[O]=0,F[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:F,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,v,F,L){const O=o.attributes,H=v.attributes;let z=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){const pt=O[X];let rt=H[X];if(rt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),pt===void 0||pt.attribute!==rt||rt&&pt.data!==rt.data)return!0;z++}return o.attributesNum!==z||o.index!==L}function x(_,v,F,L){const O={},H=v.attributes;let z=0;const J=F.getAttributes();for(const X in J)if(J[X].location>=0){let pt=H[X];pt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor));const rt={};rt.attribute=pt,pt&&pt.data&&(rt.data=pt.data),O[X]=rt,z++}o.attributes=O,o.attributesNum=z,o.index=L}function y(){const _=o.newAttributes;for(let v=0,F=_.length;v<F;v++)_[v]=0}function p(_){m(_,0)}function m(_,v){const F=o.newAttributes,L=o.enabledAttributes,O=o.attributeDivisors;F[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),O[_]!==v&&(i.vertexAttribDivisor(_,v),O[_]=v)}function M(){const _=o.newAttributes,v=o.enabledAttributes;for(let F=0,L=v.length;F<L;F++)v[F]!==_[F]&&(i.disableVertexAttribArray(F),v[F]=0)}function w(_,v,F,L,O,H,z){z===!0?i.vertexAttribIPointer(_,v,F,O,H):i.vertexAttribPointer(_,v,F,L,O,H)}function S(_,v,F,L){y();const O=L.attributes,H=F.getAttributes(),z=v.defaultAttributeValues;for(const J in H){const X=H[J];if(X.location>=0){let at=O[J];if(at===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),at!==void 0){const pt=at.normalized,rt=at.itemSize,St=t.get(at);if(St===void 0)continue;const zt=St.buffer,lt=St.type,xt=St.bytesPerElement,Dt=lt===i.INT||lt===i.UNSIGNED_INT||at.gpuType===g0;if(at.isInterleavedBufferAttribute){const Nt=at.data,te=Nt.stride,Qt=at.offset;if(Nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<X.locationSize;Ct++)m(X.location+Ct,Nt.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Ct=0;Ct<X.locationSize;Ct++)p(X.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Ct=0;Ct<X.locationSize;Ct++)w(X.location+Ct,rt/X.locationSize,lt,pt,te*xt,(Qt+rt/X.locationSize*Ct)*xt,Dt)}else{if(at.isInstancedBufferAttribute){for(let Nt=0;Nt<X.locationSize;Nt++)m(X.location+Nt,at.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)p(X.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Nt=0;Nt<X.locationSize;Nt++)w(X.location+Nt,rt/X.locationSize,lt,pt,rt*xt,rt/X.locationSize*Nt*xt,Dt)}}else if(z!==void 0){const pt=z[J];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}M()}function I(){k();for(const _ in n){const v=n[_];for(const F in v){const L=v[F];for(const O in L)d(L[O].object),delete L[O];delete v[F]}delete n[_]}}function U(_){if(n[_.id]===void 0)return;const v=n[_.id];for(const F in v){const L=v[F];for(const O in L)d(L[O].object),delete L[O];delete v[F]}delete n[_.id]}function P(_){for(const v in n){const F=n[v];if(F[_.id]===void 0)continue;const L=F[_.id];for(const O in L)d(L[O].object),delete L[O];delete F[_.id]}}function k(){C(),r=!0,o!==s&&(o=s,l(o.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:U,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function yv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let y=0;y<h;y++)x+=d[y];for(let y=0;y<u.length;y++)e.update(x,n,u[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==os&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const k=P===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Xs&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==vs&&!k)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:I,maxSamples:U}}function Sv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new xo,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||o&&!p)o?d(null):l();else{const M=o?0:n,w=M*4;let S=m.clippingState||null;c.value=S,S=d(x,u,w,f);for(let I=0;I!==w;++I)S[I]=e[I];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,x){const y=h!==null?h.length:0;let p=null;if(y!==0){if(p=c.value,x!==!0||p===null){const m=f+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=f;w!==y;++w,S+=4)r.copy(h[w]).applyMatrix4(M,a),r.normal.toArray(p,S),p[S+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function bv(i){let t=new WeakMap;function e(r,a){return a===Ah?r.mapping=Xr:a===Rh&&(r.mapping=qr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ah||a===Rh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new N_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class l2 extends r2{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fr=4,Em=[.125,.215,.35,.446,.526,.582],Zo=20,Kd=new l2,Tm=new se;let Jd=null,jd=0,Qd=0,th=!1;const qo=(1+Math.sqrt(5))/2,Ar=1/qo,Am=[new W(-qo,Ar,0),new W(qo,Ar,0),new W(-Ar,0,qo),new W(Ar,0,qo),new W(0,qo,-Ar),new W(0,qo,Ar),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Rm{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Jd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jd,jd,Qd),this._renderer.xr.enabled=th,t.scissorTest=!1,Bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xr||t.mapping===qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:is,minFilter:is,generateMipmaps:!1,type:jr,format:os,colorSpace:Ro,depthBuffer:!1},s=Cm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ev(o)),this._blurMaterial=Tv(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,Kd)}_sceneToCubeUV(t,e,n,s){const a=new mi(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Tm),d.toneMapping=Mo,d.autoClear=!1;const f=new Bt({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),x=new g(new N,f);let y=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,y=!0):(f.color.copy(Tm),y=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const w=this._cubeSize;Bc(s,M*w,m>2?w:0,w,w),d.setRenderTarget(s),y&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xr||t.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Bc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Kd)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Am[(s-o-1)%Am.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Zo-1),y=o/x,p=isFinite(o)?1+Math.floor(d*y):Zo;p>Zo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zo}`);const m=[];let M=0;for(let P=0;P<Zo;++P){const k=P/y,C=Math.exp(-k*k/2);m.push(C),P===0?M+=C:P<p&&(M+=2*C)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=x,u.mipInt.value=w-n;const S=this._sizeLods[s],I=3*S*(s>w-Fr?s-w+Fr:0),U=4*(this._cubeSize-S);Bc(e,I,U,3*S,2*S),c.setRenderTarget(e),c.render(h,Kd)}}function Ev(i){const t=[],e=[],n=[];let s=i;const o=i-Fr+1+Em.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Fr?c=Em[r-i+Fr-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,y=3,p=2,m=1,M=new Float32Array(y*x*f),w=new Float32Array(p*x*f),S=new Float32Array(m*x*f);for(let U=0;U<f;U++){const P=U%3*2/3-1,k=U>2?0:-1,C=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];M.set(C,y*x*U),w.set(u,p*x*U);const _=[U,U,U,U,U,U];S.set(_,m*x*U)}const I=new Dn;I.setAttribute("position",new Di(M,y)),I.setAttribute("uv",new Di(w,p)),I.setAttribute("faceIndex",new Di(S,m)),t.push(I),s>Fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cm(i,t,e){const n=new To(i,t,e);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tv(i,t,e){const n=new Float32Array(Zo),s=new W(0,1,0);return new Ms({name:"SphericalGaussianBlur",defines:{n:Zo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:A0(),fragmentShader:`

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
		`,blending:yo,depthTest:!1,depthWrite:!1})}function Pm(){return new Ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:A0(),fragmentShader:`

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
		`,blending:yo,depthTest:!1,depthWrite:!1})}function Im(){return new Ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:A0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yo,depthTest:!1,depthWrite:!1})}function A0(){return`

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
	`}function Av(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ah||c===Rh,d=c===Xr||c===qr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Rm(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Rm(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Rv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rl("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const y=u.morphAttributes[x];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const y=f[x];for(let p=0,m=y.length;p<m;p++)t.update(y[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,x=h.attributes.position;let y=0;if(f!==null){const M=f.array;y=f.version;for(let w=0,S=M.length;w<S;w+=3){const I=M[w+0],U=M[w+1],P=M[w+2];u.push(I,U,U,P,P,I)}}else if(x!==void 0){const M=x.array;y=x.version;for(let w=0,S=M.length/3-1;w<S;w+=3){const I=w+0,U=w+1,P=w+2;u.push(I,U,U,P,P,I)}}else return;const p=new(J1(u)?i2:n2)(u,1);p.version=y;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Pv(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,u*r,x),e.update(f,n,x))}function d(u,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];e.update(p,n,1)}function h(u,f,x,y){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,y,0,x);let m=0;for(let M=0;M<x;M++)m+=f[M];for(let M=0;M<y.length;M++)e.update(m,n,y[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Iv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,t,e){const n=new WeakMap,s=new Ze;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let C=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const U=new Float32Array(S*I*4*h),P=new Q1(U,S,I,h);P.type=vs,P.needsUpdate=!0;const k=w*4;for(let _=0;_<h;_++){const v=p[_],F=m[_],L=M[_],O=S*I*4*_;for(let H=0;H<v.count;H++){const z=H*k;f===!0&&(s.fromBufferAttribute(v,H),U[O+z+0]=s.x,U[O+z+1]=s.y,U[O+z+2]=s.z,U[O+z+3]=0),x===!0&&(s.fromBufferAttribute(F,H),U[O+z+4]=s.x,U[O+z+5]=s.y,U[O+z+6]=s.z,U[O+z+7]=0),y===!0&&(s.fromBufferAttribute(L,H),U[O+z+8]=s.x,U[O+z+9]=s.y,U[O+z+10]=s.z,U[O+z+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:P,size:new Ft(S,I)},n.set(a,u),a.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Dv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class d2 extends $n{constructor(t,e,n,s,o,r,a,c,l,d=zr){if(d!==zr&&d!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===zr&&(n=jo),n===void 0&&d===$r&&(n=Yr),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bi,this.minFilter=c!==void 0?c:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const h2=new $n,Lm=new d2(1,1),u2=new Q1,f2=new w_,p2=new a2,Dm=[],Um=[],Nm=new Float32Array(16),Fm=new Float32Array(9),Om=new Float32Array(4);function ta(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Dm[s];if(o===void 0&&(o=new Float32Array(s),Dm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cl(i,t){let e=Um[t];e===void 0&&(e=new Int32Array(t),Um[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Uv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2fv(this.addr,t),Nn(e,t)}}function Fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;i.uniform3fv(this.addr,t),Nn(e,t)}}function Ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4fv(this.addr,t),Nn(e,t)}}function Bv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Un(e,n))return;Om.set(n),i.uniformMatrix2fv(this.addr,!1,Om),Nn(e,n)}}function zv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Un(e,n))return;Fm.set(n),i.uniformMatrix3fv(this.addr,!1,Fm),Nn(e,n)}}function kv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Un(e,n))return;Nm.set(n),i.uniformMatrix4fv(this.addr,!1,Nm),Nn(e,n)}}function Hv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2iv(this.addr,t),Nn(e,t)}}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3iv(this.addr,t),Nn(e,t)}}function Wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4iv(this.addr,t),Nn(e,t)}}function Xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2uiv(this.addr,t),Nn(e,t)}}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3uiv(this.addr,t),Nn(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4uiv(this.addr,t),Nn(e,t)}}function Zv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Lm.compareFunction=K1,o=Lm):o=h2,e.setTexture2D(t||o,s)}function Kv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||f2,s)}function Jv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||p2,s)}function jv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||u2,s)}function Qv(i){switch(i){case 5126:return Uv;case 35664:return Nv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return zv;case 35676:return kv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return jv}}function ty(i,t){i.uniform1fv(this.addr,t)}function ey(i,t){const e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function ny(i,t){const e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function iy(i,t){const e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function sy(i,t){const e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function oy(i,t){const e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ry(i,t){const e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ay(i,t){i.uniform1iv(this.addr,t)}function cy(i,t){i.uniform2iv(this.addr,t)}function ly(i,t){i.uniform3iv(this.addr,t)}function dy(i,t){i.uniform4iv(this.addr,t)}function hy(i,t){i.uniform1uiv(this.addr,t)}function uy(i,t){i.uniform2uiv(this.addr,t)}function fy(i,t){i.uniform3uiv(this.addr,t)}function py(i,t){i.uniform4uiv(this.addr,t)}function my(i,t,e){const n=this.cache,s=t.length,o=Cl(e,s);Un(n,o)||(i.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||h2,o[r])}function gy(i,t,e){const n=this.cache,s=t.length,o=Cl(e,s);Un(n,o)||(i.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||f2,o[r])}function _y(i,t,e){const n=this.cache,s=t.length,o=Cl(e,s);Un(n,o)||(i.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||p2,o[r])}function xy(i,t,e){const n=this.cache,s=t.length,o=Cl(e,s);Un(n,o)||(i.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||u2,o[r])}function wy(i){switch(i){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return oy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return dy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return xy}}class vy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qv(e.type)}}class yy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}}class My{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const eh=/(\w+)(\])?(\[|\.)?/g;function Bm(i,t){i.seq.push(t),i.map[t.id]=t}function Sy(i,t,e){const n=i.name,s=n.length;for(eh.lastIndex=0;;){const o=eh.exec(n),r=eh.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Bm(e,l===void 0?new vy(a,i,t):new yy(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new My(a),Bm(e,h)),e=h}}}class al{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Sy(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function zm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const by=37297;let Ey=0;function Ty(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Ay(i){const t=Ye.getPrimaries(Ye.workingColorSpace),e=Ye.getPrimaries(i);let n;switch(t===e?n="":t===_l&&e===gl?n="LinearDisplayP3ToLinearSRGB":t===gl&&e===_l&&(n="LinearSRGBToLinearDisplayP3"),i){case Ro:case Rl:return[n,"LinearTransferOETF"];case we:case b0:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function km(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ty(i.getShaderSource(t),r)}else return s}function Ry(i,t){const e=Ay(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Cy(i,t){let e;switch(t){case Ag:e="Linear";break;case Rg:e="Reinhard";break;case Cg:e="Cineon";break;case B1:e="ACESFilmic";break;case Ig:e="AgX";break;case Lg:e="Neutral";break;case Pg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zc=new W;function Py(){Ye.getLuminanceCoefficients(zc);const i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Ly(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dy(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function za(i){return i!==""}function Hm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function s0(i){return i.replace(Uy,Fy)}const Ny=new Map;function Fy(i,t){let e=ye[t];if(e===void 0){const n=Ny.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return s0(e)}const Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(i){return i.replace(Oy,By)}function By(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Wm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===N1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===F1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zs&&(t="SHADOWMAP_TYPE_VSM"),t}function ky(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xr:case qr:t="ENVMAP_TYPE_CUBE";break;case Al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qr:t="ENVMAP_MODE_REFRACTION";break}return t}function Vy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case O1:t="ENVMAP_BLENDING_MULTIPLY";break;case Eg:t="ENVMAP_BLENDING_MIX";break;case Tg:t="ENVMAP_BLENDING_ADD";break}return t}function Gy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=zy(e),l=ky(e),d=Hy(e),h=Vy(e),u=Gy(e),f=Iy(e),x=Ly(o),y=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(za).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(za).join(`
`),m.length>0&&(m+=`
`)):(p=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mo?"#define TONE_MAPPING":"",e.toneMapping!==Mo?ye.tonemapping_pars_fragment:"",e.toneMapping!==Mo?Cy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),r=s0(r),r=Hm(r,e),r=Vm(r,e),a=s0(a),a=Hm(a,e),a=Vm(a,e),r=Gm(r),a=Gm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===rm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=M+p+r,S=M+m+a,I=zm(s,s.VERTEX_SHADER,w),U=zm(s,s.FRAGMENT_SHADER,S);s.attachShader(y,I),s.attachShader(y,U),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(v){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(I).trim(),O=s.getShaderInfoLog(U).trim();let H=!0,z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,U);else{const J=km(s,I,"vertex"),X=km(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+F+`
`+J+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||O==="")&&(z=!1);z&&(v.diagnostics={runnable:H,programLog:F,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:m}})}s.deleteShader(I),s.deleteShader(U),k=new al(s,y),C=Dy(s,y)}let k;this.getUniforms=function(){return k===void 0&&P(this),k};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,by)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=U,this}let Xy=0;class qy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yy(t),e.set(t,n)),n}}class Yy{constructor(t){this.id=Xy++,this.code=t,this.usedTimes=0}}function $y(i,t,e,n,s,o,r){const a=new t2,c=new qy,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let x=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,F,L,O){const H=L.fog,z=O.geometry,J=_.isMeshStandardMaterial?L.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||J),at=X&&X.mapping===Al?X.image.height:null,pt=y[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));const rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=rt!==void 0?rt.length:0;let zt=0;z.morphAttributes.position!==void 0&&(zt=1),z.morphAttributes.normal!==void 0&&(zt=2),z.morphAttributes.color!==void 0&&(zt=3);let lt,xt,Dt,Nt;if(pt){const de=_s[pt];lt=de.vertexShader,xt=de.fragmentShader}else lt=_.vertexShader,xt=_.fragmentShader,c.update(_),Dt=c.getVertexShaderID(_),Nt=c.getFragmentShaderID(_);const te=i.getRenderTarget(),Qt=O.isInstancedMesh===!0,Ct=O.isBatchedMesh===!0,Ut=!!_.map,dt=!!_.matcap,E=!!X,tt=!!_.aoMap,j=!!_.lightMap,Z=!!_.bumpMap,ct=!!_.normalMap,gt=!!_.displacementMap,bt=!!_.emissiveMap,D=!!_.metalnessMap,T=!!_.roughnessMap,G=_.anisotropy>0,ut=_.clearcoat>0,yt=_.dispersion>0,_t=_.iridescence>0,Ht=_.sheen>0,Ot=_.transmission>0,mt=G&&!!_.anisotropyMap,fe=ut&&!!_.clearcoatMap,It=ut&&!!_.clearcoatNormalMap,wt=ut&&!!_.clearcoatRoughnessMap,ft=_t&&!!_.iridescenceMap,Pt=_t&&!!_.iridescenceThicknessMap,At=Ht&&!!_.sheenColorMap,Jt=Ht&&!!_.sheenRoughnessMap,Wt=!!_.specularMap,pe=!!_.specularColorMap,$=!!_.specularIntensityMap,Lt=Ot&&!!_.transmissionMap,Q=Ot&&!!_.thicknessMap,ht=!!_.gradientMap,Et=!!_.alphaMap,ot=_.alphaTest>0,Rt=!!_.alphaHash,$t=!!_.extensions;let le=Mo;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(le=i.toneMapping);const ee={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:xt,defines:_.defines,customVertexShaderID:Dt,customFragmentShaderID:Nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&O._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&O.instanceColor!==null,instancingMorph:Qt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ro,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:dt,envMap:E,envMapMode:E&&X.mapping,envMapCubeUVHeight:at,aoMap:tt,lightMap:j,bumpMap:Z,normalMap:ct,displacementMap:f&&gt,emissiveMap:bt,normalMapObjectSpace:ct&&_.normalMapType===kg,normalMapTangentSpace:ct&&_.normalMapType===Z1,metalnessMap:D,roughnessMap:T,anisotropy:G,anisotropyMap:mt,clearcoat:ut,clearcoatMap:fe,clearcoatNormalMap:It,clearcoatRoughnessMap:wt,dispersion:yt,iridescence:_t,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:Ht,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:Wt,specularColorMap:pe,specularIntensityMap:$,transmission:Ot,transmissionMap:Lt,thicknessMap:Q,gradientMap:ht,opaque:_.transparent===!1&&_.blending===Br&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:ot,alphaHash:Rt,combine:_.combine,mapUv:Ut&&p(_.map.channel),aoMapUv:tt&&p(_.aoMap.channel),lightMapUv:j&&p(_.lightMap.channel),bumpMapUv:Z&&p(_.bumpMap.channel),normalMapUv:ct&&p(_.normalMap.channel),displacementMapUv:gt&&p(_.displacementMap.channel),emissiveMapUv:bt&&p(_.emissiveMap.channel),metalnessMapUv:D&&p(_.metalnessMap.channel),roughnessMapUv:T&&p(_.roughnessMap.channel),anisotropyMapUv:mt&&p(_.anisotropyMap.channel),clearcoatMapUv:fe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:It&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&p(_.sheenRoughnessMap.channel),specularMapUv:Wt&&p(_.specularMap.channel),specularColorMapUv:pe&&p(_.specularColorMap.channel),specularIntensityMapUv:$&&p(_.specularIntensityMap.channel),transmissionMapUv:Lt&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:Et&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ct||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Ut||Et),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&Ye.getTransfer(_.map.colorSpace)===cn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===ri,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function M(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const F in _.defines)v.push(F),v.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(w(v,_),S(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function w(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function S(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.alphaToCoverage&&a.enable(20),_.push(a.mask)}function I(_){const v=y[_.type];let F;if(v){const L=_s[v];F=o2.clone(L.uniforms)}else F=_.uniforms;return F}function U(_,v){let F;for(let L=0,O=d.length;L<O;L++){const H=d[L];if(H.cacheKey===v){F=H,++F.usedTimes;break}}return F===void 0&&(F=new Wy(i,v,_,o),d.push(F)),F}function P(_){if(--_.usedTimes===0){const v=d.indexOf(_);d[v]=d[d.length-1],d.pop(),_.destroy()}}function k(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:I,acquireProgram:U,releaseProgram:P,releaseShaderCache:k,programs:d,dispose:C}}function Zy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Ky(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,x,y,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:y,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=y,m.group=p),t++,m}function a(h,u,f,x,y,p){const m=r(h,u,f,x,y,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,x,y,p){const m=r(h,u,f,x,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||Ky),n.length>1&&n.sort(u||Xm),s.length>1&&s.sort(u||Xm)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Jy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new qm,i.set(n,[r])):s>=o.length?(r=new qm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function jy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new se};break;case"SpotLight":e={position:new W,direction:new W,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Qy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tM=0;function eM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nM(i){const t=new jy,e=Qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,o=new Fe,r=new Fe;function a(l){let d=0,h=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,x=0,y=0,p=0,m=0,M=0,w=0,S=0,I=0,U=0,P=0;l.sort(eM);for(let C=0,_=l.length;C<_;C++){const v=l[C],F=v.color,L=v.intensity,O=v.distance,H=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)d+=F.r*L,h+=F.g*L,u+=F.b*L;else if(v.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(v.sh.coefficients[z],L);P++}else if(v.isDirectionalLight){const z=t.get(v);if(z.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){const J=v.shadow,X=e.get(v);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=v.shadow.matrix,M++}n.directional[f]=z,f++}else if(v.isSpotLight){const z=t.get(v);z.position.setFromMatrixPosition(v.matrixWorld),z.color.copy(F).multiplyScalar(L),z.distance=O,z.coneCos=Math.cos(v.angle),z.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),z.decay=v.decay,n.spot[y]=z;const J=v.shadow;if(v.map&&(n.spotLightMap[I]=v.map,I++,J.updateMatrices(v),v.castShadow&&U++),n.spotLightMatrix[y]=J.matrix,v.castShadow){const X=e.get(v);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=H,S++}y++}else if(v.isRectAreaLight){const z=t.get(v);z.color.copy(F).multiplyScalar(L),z.halfWidth.set(v.width*.5,0,0),z.halfHeight.set(0,v.height*.5,0),n.rectArea[p]=z,p++}else if(v.isPointLight){const z=t.get(v);if(z.color.copy(v.color).multiplyScalar(v.intensity),z.distance=v.distance,z.decay=v.decay,v.castShadow){const J=v.shadow,X=e.get(v);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=v.shadow.matrix,w++}n.point[x]=z,x++}else if(v.isHemisphereLight){const z=t.get(v);z.skyColor.copy(v.color).multiplyScalar(L),z.groundColor.copy(v.groundColor).multiplyScalar(L),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const k=n.hash;(k.directionalLength!==f||k.pointLength!==x||k.spotLength!==y||k.rectAreaLength!==p||k.hemiLength!==m||k.numDirectionalShadows!==M||k.numPointShadows!==w||k.numSpotShadows!==S||k.numSpotMaps!==I||k.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+I-U,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,k.directionalLength=f,k.pointLength=x,k.spotLength=y,k.rectAreaLength=p,k.hemiLength=m,k.numDirectionalShadows=M,k.numPointShadows=w,k.numSpotShadows=S,k.numSpotMaps=I,k.numLightProbes=P,n.version=tM++)}function c(l,d){let h=0,u=0,f=0,x=0,y=0;const p=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const w=l[m];if(w.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),h++}else if(w.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(w.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),r.identity(),o.copy(w.matrixWorld),o.premultiply(p),r.extractRotation(o),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(w.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),u++}else if(w.isHemisphereLight){const S=n.hemi[y];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(p),y++}}}return{setup:a,setupView:c,state:n}}function Ym(i){const t=new nM(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function iM(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Ym(i),t.set(s,[a])):o>=r.length?(a=new Ym(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class sM extends Qr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class oM extends Qr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`;function cM(i,t,e){let n=new T0;const s=new Ft,o=new Ft,r=new Ze,a=new sM({depthPacking:zg}),c=new oM,l={},d=e.maxTextureSize,h={[Eo]:ri,[ri]:Eo,[Re]:Re},u=new Ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:rM,fragmentShader:aM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Dn;x.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new g(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=N1;let m=this.type;this.render=function(U,P,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||U.length===0)return;const C=i.getRenderTarget(),_=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),F=i.state;F.setBlending(yo),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=m!==zs&&this.type===zs,O=m===zs&&this.type!==zs;for(let H=0,z=U.length;H<z;H++){const J=U[H],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const at=X.getFrameExtents();if(s.multiply(at),o.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/at.x),s.x=o.x*at.x,X.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/at.y),s.y=o.y*at.y,X.mapSize.y=o.y)),X.map===null||L===!0||O===!0){const rt=this.type!==zs?{minFilter:bi,magFilter:bi}:{};X.map!==null&&X.map.dispose(),X.map=new To(s.x,s.y,rt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const pt=X.getViewportCount();for(let rt=0;rt<pt;rt++){const St=X.getViewport(rt);r.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),F.viewport(r),X.updateMatrices(J,rt),n=X.getFrustum(),S(P,k,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===zs&&M(X,k),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,_,v)};function M(U,P){const k=t.update(y);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new To(s.x,s.y)),u.uniforms.shadow_pass.value=U.map.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(P,null,k,u,y,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(P,null,k,f,y,null)}function w(U,P,k,C){let _=null;const v=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(v!==void 0)_=v;else if(_=k.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const F=_.uuid,L=P.uuid;let O=l[F];O===void 0&&(O={},l[F]=O);let H=O[L];H===void 0&&(H=_.clone(),O[L]=H,P.addEventListener("dispose",I)),_=H}if(_.visible=P.visible,_.wireframe=P.wireframe,C===zs?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,k.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=i.properties.get(_);F.light=k}return _}function S(U,P,k,C,_){if(U.visible===!1)return;if(U.layers.test(P.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&_===zs)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const L=t.update(U),O=U.material;if(Array.isArray(O)){const H=L.groups;for(let z=0,J=H.length;z<J;z++){const X=H[z],at=O[X.materialIndex];if(at&&at.visible){const pt=w(U,at,C,_);U.onBeforeShadow(i,U,P,k,L,pt,X),i.renderBufferDirect(k,null,L,pt,U,X),U.onAfterShadow(i,U,P,k,L,pt,X)}}}else if(O.visible){const H=w(U,O,C,_);U.onBeforeShadow(i,U,P,k,L,H,null),i.renderBufferDirect(k,null,L,H,U,null),U.onAfterShadow(i,U,P,k,L,H,null)}}const F=U.children;for(let L=0,O=F.length;L<O;L++)S(F[L],P,k,C,_)}function I(U){U.target.removeEventListener("dispose",I);for(const k in l){const C=l[k],_=U.target.uuid;_ in C&&(C[_].dispose(),delete C[_])}}}const lM={[vh]:yh,[Mh]:Eh,[Sh]:Th,[Wr]:bh,[yh]:vh,[Eh]:Mh,[Th]:Sh,[bh]:Wr};function dM(i){function t(){let $=!1;const Lt=new Ze;let Q=null;const ht=new Ze(0,0,0,0);return{setMask:function(Et){Q!==Et&&!$&&(i.colorMask(Et,Et,Et,Et),Q=Et)},setLocked:function(Et){$=Et},setClear:function(Et,ot,Rt,$t,le){le===!0&&(Et*=$t,ot*=$t,Rt*=$t),Lt.set(Et,ot,Rt,$t),ht.equals(Lt)===!1&&(i.clearColor(Et,ot,Rt,$t),ht.copy(Lt))},reset:function(){$=!1,Q=null,ht.set(-1,0,0,0)}}}function e(){let $=!1,Lt=!1,Q=null,ht=null,Et=null;return{setReversed:function(ot){Lt=ot},setTest:function(ot){ot?Dt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ot){Q!==ot&&!$&&(i.depthMask(ot),Q=ot)},setFunc:function(ot){if(Lt&&(ot=lM[ot]),ht!==ot){switch(ot){case vh:i.depthFunc(i.NEVER);break;case yh:i.depthFunc(i.ALWAYS);break;case Mh:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case Sh:i.depthFunc(i.EQUAL);break;case bh:i.depthFunc(i.GEQUAL);break;case Eh:i.depthFunc(i.GREATER);break;case Th:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=ot}},setLocked:function(ot){$=ot},setClear:function(ot){Et!==ot&&(i.clearDepth(ot),Et=ot)},reset:function(){$=!1,Q=null,ht=null,Et=null}}}function n(){let $=!1,Lt=null,Q=null,ht=null,Et=null,ot=null,Rt=null,$t=null,le=null;return{setTest:function(ee){$||(ee?Dt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(ee){Lt!==ee&&!$&&(i.stencilMask(ee),Lt=ee)},setFunc:function(ee,de,rn){(Q!==ee||ht!==de||Et!==rn)&&(i.stencilFunc(ee,de,rn),Q=ee,ht=de,Et=rn)},setOp:function(ee,de,rn){(ot!==ee||Rt!==de||$t!==rn)&&(i.stencilOp(ee,de,rn),ot=ee,Rt=de,$t=rn)},setLocked:function(ee){$=ee},setClear:function(ee){le!==ee&&(i.clearStencil(ee),le=ee)},reset:function(){$=!1,Lt=null,Q=null,ht=null,Et=null,ot=null,Rt=null,$t=null,le=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,p=null,m=null,M=null,w=null,S=null,I=null,U=new se(0,0,0),P=0,k=!1,C=null,_=null,v=null,F=null,L=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,z=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=z>=1):J.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=z>=2);let X=null,at={};const pt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),St=new Ze().fromArray(pt),zt=new Ze().fromArray(rt);function lt($,Lt,Q,ht){const Et=new Uint8Array(4),ot=i.createTexture();i.bindTexture($,ot),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<Q;Rt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Lt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ot}const xt={};xt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Wr),j(!1),Z(nm),Dt(i.CULL_FACE),E(yo);function Dt($){l[$]!==!0&&(i.enable($),l[$]=!0)}function Nt($){l[$]!==!1&&(i.disable($),l[$]=!1)}function te($,Lt){return d[$]!==Lt?(i.bindFramebuffer($,Lt),d[$]=Lt,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Qt($,Lt){let Q=u,ht=!1;if($){Q=h.get(Lt),Q===void 0&&(Q=[],h.set(Lt,Q));const Et=$.textures;if(Q.length!==Et.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Rt=Et.length;ot<Rt;ot++)Q[ot]=i.COLOR_ATTACHMENT0+ot;Q.length=Et.length,ht=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Q)}function Ct($){return f!==$?(i.useProgram($),f=$,!0):!1}const Ut={[$o]:i.FUNC_ADD,[cg]:i.FUNC_SUBTRACT,[lg]:i.FUNC_REVERSE_SUBTRACT};Ut[dg]=i.MIN,Ut[hg]=i.MAX;const dt={[ug]:i.ZERO,[fg]:i.ONE,[pg]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[vg]:i.SRC_ALPHA_SATURATE,[xg]:i.DST_COLOR,[gg]:i.DST_ALPHA,[mg]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[wg]:i.ONE_MINUS_DST_COLOR,[_g]:i.ONE_MINUS_DST_ALPHA,[yg]:i.CONSTANT_COLOR,[Mg]:i.ONE_MINUS_CONSTANT_COLOR,[Sg]:i.CONSTANT_ALPHA,[bg]:i.ONE_MINUS_CONSTANT_ALPHA};function E($,Lt,Q,ht,Et,ot,Rt,$t,le,ee){if($===yo){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(Dt(i.BLEND),x=!0),$!==ag){if($!==y||ee!==k){if((p!==$o||w!==$o)&&(i.blendEquation(i.FUNC_ADD),p=$o,w=$o),ee)switch($){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case im:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case im:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}m=null,M=null,S=null,I=null,U.set(0,0,0),P=0,y=$,k=ee}return}Et=Et||Lt,ot=ot||Q,Rt=Rt||ht,(Lt!==p||Et!==w)&&(i.blendEquationSeparate(Ut[Lt],Ut[Et]),p=Lt,w=Et),(Q!==m||ht!==M||ot!==S||Rt!==I)&&(i.blendFuncSeparate(dt[Q],dt[ht],dt[ot],dt[Rt]),m=Q,M=ht,S=ot,I=Rt),($t.equals(U)===!1||le!==P)&&(i.blendColor($t.r,$t.g,$t.b,le),U.copy($t),P=le),y=$,k=!1}function tt($,Lt){$.side===Re?Nt(i.CULL_FACE):Dt(i.CULL_FACE);let Q=$.side===ri;Lt&&(Q=!Q),j(Q),$.blending===Br&&$.transparent===!1?E(yo):E($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);const ht=$.stencilWrite;r.setTest(ht),ht&&(r.setMask($.stencilWriteMask),r.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),r.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),gt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j($){C!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),C=$)}function Z($){$!==og?(Dt(i.CULL_FACE),$!==_&&($===nm?i.cullFace(i.BACK):$===rg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),_=$}function ct($){$!==v&&(H&&i.lineWidth($),v=$)}function gt($,Lt,Q){$?(Dt(i.POLYGON_OFFSET_FILL),(F!==Lt||L!==Q)&&(i.polygonOffset(Lt,Q),F=Lt,L=Q)):Nt(i.POLYGON_OFFSET_FILL)}function bt($){$?Dt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function D($){$===void 0&&($=i.TEXTURE0+O-1),X!==$&&(i.activeTexture($),X=$)}function T($,Lt,Q){Q===void 0&&(X===null?Q=i.TEXTURE0+O-1:Q=X);let ht=at[Q];ht===void 0&&(ht={type:void 0,texture:void 0},at[Q]=ht),(ht.type!==$||ht.texture!==Lt)&&(X!==Q&&(i.activeTexture(Q),X=Q),i.bindTexture($,Lt||xt[$]),ht.type=$,ht.texture=Lt)}function G(){const $=at[X];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){St.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),St.copy($))}function At($){zt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),zt.copy($))}function Jt($,Lt){let Q=c.get(Lt);Q===void 0&&(Q=new WeakMap,c.set(Lt,Q));let ht=Q.get($);ht===void 0&&(ht=i.getUniformBlockIndex(Lt,$.name),Q.set($,ht))}function Wt($,Lt){const ht=c.get(Lt).get($);a.get(Lt)!==ht&&(i.uniformBlockBinding(Lt,ht,$.__bindingPointIndex),a.set(Lt,ht))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},X=null,at={},d={},h=new WeakMap,u=[],f=null,x=!1,y=null,p=null,m=null,M=null,w=null,S=null,I=null,U=new se(0,0,0),P=0,k=!1,C=null,_=null,v=null,F=null,L=null,St.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Dt,disable:Nt,bindFramebuffer:te,drawBuffers:Qt,useProgram:Ct,setBlending:E,setMaterial:tt,setFlipSided:j,setCullFace:Z,setLineWidth:ct,setPolygonOffset:gt,setScissorTest:bt,activeTexture:D,bindTexture:T,unbindTexture:G,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:wt,texImage3D:ft,updateUBOMapping:Jt,uniformBlockBinding:Wt,texStorage2D:fe,texStorage3D:It,texSubImage2D:_t,texSubImage3D:Ht,compressedTexSubImage2D:Ot,compressedTexSubImage3D:mt,scissor:Pt,viewport:At,reset:pe}}function $m(i,t,e,n){const s=hM(n);switch(e){case G1:return i*t;case X1:return i*t;case q1:return i*t*2;case w0:return i*t/s.components*s.byteLength;case v0:return i*t/s.components*s.byteLength;case Y1:return i*t*2/s.components*s.byteLength;case y0:return i*t*2/s.components*s.byteLength;case W1:return i*t*3/s.components*s.byteLength;case os:return i*t*4/s.components*s.byteLength;case M0:return i*t*4/s.components*s.byteLength;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:case Dh:return Math.max(i,16)*Math.max(t,8)/4;case Ph:case Lh:return Math.max(i,8)*Math.max(t,8)/2;case Uh:case Nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case Jh:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $1:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case t0:case e0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hM(i){switch(i){case Xs:case k1:return{byteLength:1,components:1};case Za:case H1:case jr:return{byteLength:2,components:1};case _0:case x0:return{byteLength:2,components:4};case jo:case g0:case vs:return{byteLength:4,components:1};case V1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function uM(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return f?new OffscreenCanvas(D,T):Ka("canvas")}function y(D,T,G){let ut=1;const yt=bt(D);if((yt.width>G||yt.height>G)&&(ut=G/Math.max(yt.width,yt.height)),ut<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const _t=Math.floor(ut*yt.width),Ht=Math.floor(ut*yt.height);h===void 0&&(h=x(_t,Ht));const Ot=T?x(_t,Ht):h;return Ot.width=_t,Ot.height=Ht,Ot.getContext("2d").drawImage(D,0,0,_t,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+_t+"x"+Ht+")."),Ot}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),D;return D}function p(D){return D.generateMipmaps&&D.minFilter!==bi&&D.minFilter!==is}function m(D){i.generateMipmap(D)}function M(D,T,G,ut,yt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t=T;if(T===i.RED&&(G===i.FLOAT&&(_t=i.R32F),G===i.HALF_FLOAT&&(_t=i.R16F),G===i.UNSIGNED_BYTE&&(_t=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.R8UI),G===i.UNSIGNED_SHORT&&(_t=i.R16UI),G===i.UNSIGNED_INT&&(_t=i.R32UI),G===i.BYTE&&(_t=i.R8I),G===i.SHORT&&(_t=i.R16I),G===i.INT&&(_t=i.R32I)),T===i.RG&&(G===i.FLOAT&&(_t=i.RG32F),G===i.HALF_FLOAT&&(_t=i.RG16F),G===i.UNSIGNED_BYTE&&(_t=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RG8UI),G===i.UNSIGNED_SHORT&&(_t=i.RG16UI),G===i.UNSIGNED_INT&&(_t=i.RG32UI),G===i.BYTE&&(_t=i.RG8I),G===i.SHORT&&(_t=i.RG16I),G===i.INT&&(_t=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),G===i.UNSIGNED_INT&&(_t=i.RGB32UI),G===i.BYTE&&(_t=i.RGB8I),G===i.SHORT&&(_t=i.RGB16I),G===i.INT&&(_t=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),G===i.UNSIGNED_INT&&(_t=i.RGBA32UI),G===i.BYTE&&(_t=i.RGBA8I),G===i.SHORT&&(_t=i.RGBA16I),G===i.INT&&(_t=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),T===i.RGBA){const Ht=yt?ml:Ye.getTransfer(ut);G===i.FLOAT&&(_t=i.RGBA32F),G===i.HALF_FLOAT&&(_t=i.RGBA16F),G===i.UNSIGNED_BYTE&&(_t=Ht===cn?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function w(D,T){let G;return D?T===null||T===jo||T===Yr?G=i.DEPTH24_STENCIL8:T===vs?G=i.DEPTH32F_STENCIL8:T===Za&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jo||T===Yr?G=i.DEPTH_COMPONENT24:T===vs?G=i.DEPTH_COMPONENT32F:T===Za&&(G=i.DEPTH_COMPONENT16),G}function S(D,T){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==bi&&D.minFilter!==is?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function I(D){const T=D.target;T.removeEventListener("dispose",I),P(T),T.isVideoTexture&&d.delete(T)}function U(D){const T=D.target;T.removeEventListener("dispose",U),C(T)}function P(D){const T=n.get(D);if(T.__webglInit===void 0)return;const G=D.source,ut=u.get(G);if(ut){const yt=ut[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&k(D),Object.keys(ut).length===0&&u.delete(G)}n.remove(D)}function k(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const G=D.source,ut=u.get(G);delete ut[T.__cacheKey],r.memory.textures--}function C(D){const T=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let yt=0;yt<T.__webglFramebuffer[ut].length;yt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][yt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=D.textures;for(let ut=0,yt=G.length;ut<yt;ut++){const _t=n.get(G[ut]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),r.memory.textures--),n.remove(G[ut])}n.remove(D)}let _=0;function v(){_=0}function F(){const D=_;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),_+=1,D}function L(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function O(D,T){const G=n.get(D);if(D.isVideoTexture&&ct(D),D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){const ut=D.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{zt(G,D,T);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function H(D,T){const G=n.get(D);if(D.version>0&&G.__version!==D.version){zt(G,D,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function z(D,T){const G=n.get(D);if(D.version>0&&G.__version!==D.version){zt(G,D,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function J(D,T){const G=n.get(D);if(D.version>0&&G.__version!==D.version){lt(G,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}const X={[$e]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Ch]:i.MIRRORED_REPEAT},at={[bi]:i.NEAREST,[Dg]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[is]:i.LINEAR,[Ad]:i.LINEAR_MIPMAP_NEAREST,[Ko]:i.LINEAR_MIPMAP_LINEAR},pt={[Hg]:i.NEVER,[Yg]:i.ALWAYS,[Vg]:i.LESS,[K1]:i.LEQUAL,[Gg]:i.EQUAL,[qg]:i.GEQUAL,[Wg]:i.GREATER,[Xg]:i.NOTEQUAL};function rt(D,T){if(T.type===vs&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===is||T.magFilter===Ad||T.magFilter===wc||T.magFilter===Ko||T.minFilter===is||T.minFilter===Ad||T.minFilter===wc||T.minFilter===Ko)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,X[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,X[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,X[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,at[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==wc&&T.minFilter!==Ko||T.type===vs&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function St(D,T){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",I));const ut=T.source;let yt=u.get(ut);yt===void 0&&(yt={},u.set(ut,yt));const _t=L(T);if(_t!==D.__cacheKey){yt[_t]===void 0&&(yt[_t]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),yt[_t].usedTimes++;const Ht=yt[D.__cacheKey];Ht!==void 0&&(yt[D.__cacheKey].usedTimes--,Ht.usedTimes===0&&k(T)),D.__cacheKey=_t,D.__webglTexture=yt[_t].texture}return G}function zt(D,T,G){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);const yt=St(D,T),_t=T.source;e.bindTexture(ut,D.__webglTexture,i.TEXTURE0+G);const Ht=n.get(_t);if(_t.version!==Ht.__version||yt===!0){e.activeTexture(i.TEXTURE0+G);const Ot=Ye.getPrimaries(Ye.workingColorSpace),mt=T.colorSpace===vo?null:Ye.getPrimaries(T.colorSpace),fe=T.colorSpace===vo||Ot===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let It=y(T.image,!1,s.maxTextureSize);It=gt(T,It);const wt=o.convert(T.format,T.colorSpace),ft=o.convert(T.type);let Pt=M(T.internalFormat,wt,ft,T.colorSpace,T.isVideoTexture);rt(ut,T);let At;const Jt=T.mipmaps,Wt=T.isVideoTexture!==!0,pe=Ht.__version===void 0||yt===!0,$=_t.dataReady,Lt=S(T,It);if(T.isDepthTexture)Pt=w(T.format===$r,T.type),pe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Pt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,wt,ft,null));else if(T.isDataTexture)if(Jt.length>0){Wt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Jt[0].width,Jt[0].height);for(let Q=0,ht=Jt.length;Q<ht;Q++)At=Jt[Q],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,ft,At.data):e.texImage2D(i.TEXTURE_2D,Q,Pt,At.width,At.height,0,wt,ft,At.data);T.generateMipmaps=!1}else Wt?(pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,wt,ft,It.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,It.width,It.height,0,wt,ft,It.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,Jt[0].width,Jt[0].height,It.depth);for(let Q=0,ht=Jt.length;Q<ht;Q++)if(At=Jt[Q],T.format!==os)if(wt!==null)if(Wt){if($)if(T.layerUpdates.size>0){const Et=$m(At.width,At.height,T.format,T.type);for(const ot of T.layerUpdates){const Rt=At.data.subarray(ot*Et/At.data.BYTES_PER_ELEMENT,(ot+1)*Et/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ot,At.width,At.height,1,wt,Rt,0,0)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,It.depth,wt,At.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Pt,At.width,At.height,It.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,It.depth,wt,ft,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Pt,At.width,At.height,It.depth,0,wt,ft,At.data)}else{Wt&&pe&&e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Jt[0].width,Jt[0].height);for(let Q=0,ht=Jt.length;Q<ht;Q++)At=Jt[Q],T.format!==os?wt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?$&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,ft,At.data):e.texImage2D(i.TEXTURE_2D,Q,Pt,At.width,At.height,0,wt,ft,At.data)}else if(T.isDataArrayTexture)if(Wt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Pt,It.width,It.height,It.depth),$)if(T.layerUpdates.size>0){const Q=$m(It.width,It.height,T.format,T.type);for(const ht of T.layerUpdates){const Et=It.data.subarray(ht*Q/It.data.BYTES_PER_ELEMENT,(ht+1)*Q/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,It.width,It.height,1,wt,ft,Et)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,wt,ft,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,It.width,It.height,It.depth,0,wt,ft,It.data);else if(T.isData3DTexture)Wt?(pe&&e.texStorage3D(i.TEXTURE_3D,Lt,Pt,It.width,It.height,It.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,wt,ft,It.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,It.width,It.height,It.depth,0,wt,ft,It.data);else if(T.isFramebufferTexture){if(pe)if(Wt)e.texStorage2D(i.TEXTURE_2D,Lt,Pt,It.width,It.height);else{let Q=It.width,ht=It.height;for(let Et=0;Et<Lt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Pt,Q,ht,0,wt,ft,null),Q>>=1,ht>>=1}}else if(Jt.length>0){if(Wt&&pe){const Q=bt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Q.width,Q.height)}for(let Q=0,ht=Jt.length;Q<ht;Q++)At=Jt[Q],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,wt,ft,At):e.texImage2D(i.TEXTURE_2D,Q,Pt,wt,ft,At);T.generateMipmaps=!1}else if(Wt){if(pe){const Q=bt(It);e.texStorage2D(i.TEXTURE_2D,Lt,Pt,Q.width,Q.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,ft,It)}else e.texImage2D(i.TEXTURE_2D,0,Pt,wt,ft,It);p(T)&&m(ut),Ht.__version=_t.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function lt(D,T,G){if(T.image.length!==6)return;const ut=St(D,T),yt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const _t=n.get(yt);if(yt.version!==_t.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);const Ht=Ye.getPrimaries(Ye.workingColorSpace),Ot=T.colorSpace===vo?null:Ye.getPrimaries(T.colorSpace),mt=T.colorSpace===vo||Ht===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const fe=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let ht=0;ht<6;ht++)!fe&&!It?wt[ht]=y(T.image[ht],!0,s.maxCubemapSize):wt[ht]=It?T.image[ht].image:T.image[ht],wt[ht]=gt(T,wt[ht]);const ft=wt[0],Pt=o.convert(T.format,T.colorSpace),At=o.convert(T.type),Jt=M(T.internalFormat,Pt,At,T.colorSpace),Wt=T.isVideoTexture!==!0,pe=_t.__version===void 0||ut===!0,$=yt.dataReady;let Lt=S(T,ft);rt(i.TEXTURE_CUBE_MAP,T);let Q;if(fe){Wt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ft.width,ft.height);for(let ht=0;ht<6;ht++){Q=wt[ht].mipmaps;for(let Et=0;Et<Q.length;Et++){const ot=Q[Et];T.format!==os?Pt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,Jt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,0,0,ot.width,ot.height,Pt,At,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et,Jt,ot.width,ot.height,0,Pt,At,ot.data)}}}else{if(Q=T.mipmaps,Wt&&pe){Q.length>0&&Lt++;const ht=bt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(It){Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt[ht].width,wt[ht].height,Pt,At,wt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,wt[ht].width,wt[ht].height,0,Pt,At,wt[ht].data);for(let Et=0;Et<Q.length;Et++){const Rt=Q[Et].image[ht].image;Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,0,0,Rt.width,Rt.height,Pt,At,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,Jt,Rt.width,Rt.height,0,Pt,At,Rt.data)}}else{Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Pt,At,wt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Jt,Pt,At,wt[ht]);for(let Et=0;Et<Q.length;Et++){const ot=Q[Et];Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,0,0,Pt,At,ot.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et+1,Jt,Pt,At,ot.image[ht])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),_t.__version=yt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function xt(D,T,G,ut,yt,_t){const Ht=o.convert(G.format,G.colorSpace),Ot=o.convert(G.type),mt=M(G.internalFormat,Ht,Ot,G.colorSpace);if(!n.get(T).__hasExternalTextures){const It=Math.max(1,T.width>>_t),wt=Math.max(1,T.height>>_t);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,_t,mt,It,wt,T.depth,0,Ht,Ot,null):e.texImage2D(yt,_t,mt,It,wt,0,Ht,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,yt,n.get(G).__webglTexture,0,j(T)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,yt,n.get(G).__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(D,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){const ut=T.depthTexture,yt=ut&&ut.isDepthTexture?ut.type:null,_t=w(T.stencilBuffer,yt),Ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=j(T);Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,_t,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,_t,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_t,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,D)}else{const ut=T.textures;for(let yt=0;yt<ut.length;yt++){const _t=ut[yt],Ht=o.convert(_t.format,_t.colorSpace),Ot=o.convert(_t.type),mt=M(_t.internalFormat,Ht,Ot,_t.colorSpace),fe=j(T);G&&Z(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,mt,T.width,T.height):Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const ut=n.get(T.depthTexture).__webglTexture,yt=j(T);if(T.depthTexture.format===zr)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(T.depthTexture.format===$r)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function te(D){const T=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const ut=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",yt)};ut.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=ut}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Nt(T.__webglFramebuffer,D)}else if(G){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[ut],D,!1);else{const yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,_t)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,D,!1);else{const ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(D,T,G){const ut=n.get(D);T!==void 0&&xt(ut.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&te(D)}function Ct(D){const T=D.texture,G=n.get(D),ut=n.get(T);D.addEventListener("dispose",U);const yt=D.textures,_t=D.isWebGLCubeRenderTarget===!0,Ht=yt.length>1;if(Ht||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,r.memory.textures++),_t){G.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[Ot]=[];for(let mt=0;mt<T.mipmaps.length;mt++)G.__webglFramebuffer[Ot][mt]=i.createFramebuffer()}else G.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)G.__webglFramebuffer[Ot]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Ot=0,mt=yt.length;Ot<mt;Ot++){const fe=n.get(yt[Ot]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&Z(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){const mt=yt[Ot];G.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Ot]);const fe=o.convert(mt.format,mt.colorSpace),It=o.convert(mt.type),wt=M(mt.internalFormat,fe,It,mt.colorSpace,D.isXRRenderTarget===!0),ft=j(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,wt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,G.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)xt(G.__webglFramebuffer[Ot][mt],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,mt);else xt(G.__webglFramebuffer[Ot],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);p(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Ot=0,mt=yt.length;Ot<mt;Ot++){const fe=yt[Ot],It=n.get(fe);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),rt(i.TEXTURE_2D,fe),xt(G.__webglFramebuffer,D,fe,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),p(fe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ot=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,ut.__webglTexture),rt(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)xt(G.__webglFramebuffer[mt],D,T,i.COLOR_ATTACHMENT0,Ot,mt);else xt(G.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,Ot,0);p(T)&&m(Ot),e.unbindTexture()}D.depthBuffer&&te(D)}function Ut(D){const T=D.textures;for(let G=0,ut=T.length;G<ut;G++){const yt=T[G];if(p(yt)){const _t=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ht=n.get(yt).__webglTexture;e.bindTexture(_t,Ht),m(_t),e.unbindTexture()}}}const dt=[],E=[];function tt(D){if(D.samples>0){if(Z(D)===!1){const T=D.textures,G=D.width,ut=D.height;let yt=i.COLOR_BUFFER_BIT;const _t=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(D),Ot=T.length>1;if(Ot)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[mt]);const fe=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,yt,i.NEAREST),c===!0&&(dt.length=0,E.length=0,dt.push(i.COLOR_ATTACHMENT0+mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(dt.push(_t),E.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[mt]);const fe=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function j(D){return Math.min(s.maxSamples,D.samples)}function Z(D){const T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(D){const T=r.render.frame;d.get(D)!==T&&(d.set(D,T),D.update())}function gt(D,T){const G=D.colorSpace,ut=D.format,yt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Ro&&G!==vo&&(Ye.getTransfer(G)===cn?(ut!==os||yt!==Xs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=v,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=z,this.setTextureCube=J,this.rebindTextures=Qt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Z}function fM(i,t){function e(n,s=vo){let o;const r=Ye.getTransfer(s);if(n===Xs)return i.UNSIGNED_BYTE;if(n===_0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===x0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===V1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===k1)return i.BYTE;if(n===H1)return i.SHORT;if(n===Za)return i.UNSIGNED_SHORT;if(n===g0)return i.INT;if(n===jo)return i.UNSIGNED_INT;if(n===vs)return i.FLOAT;if(n===jr)return i.HALF_FLOAT;if(n===G1)return i.ALPHA;if(n===W1)return i.RGB;if(n===os)return i.RGBA;if(n===X1)return i.LUMINANCE;if(n===q1)return i.LUMINANCE_ALPHA;if(n===zr)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===w0)return i.RED;if(n===v0)return i.RED_INTEGER;if(n===Y1)return i.RG;if(n===y0)return i.RG_INTEGER;if(n===M0)return i.RGBA_INTEGER;if(n===el||n===nl||n===il||n===sl)if(r===cn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===el)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===el)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ph||n===Ih||n===Lh||n===Dh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ph)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ih)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uh||n===Nh||n===Fh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Uh||n===Nh)return r===cn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Fh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===$h||n===Zh||n===Kh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Oh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$h)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kh)return r===cn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===Jh||n===jh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ol)return r===cn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$1||n===Qh||n===t0||n===e0)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ol)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===t0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===e0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class pM extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mM={type:"move"};class nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`;class xM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new $n,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ms({vertexShader:gM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends er{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const y=new xM,p=e.getContextAttributes();let m=null,M=null;const w=[],S=[],I=new Ft;let U=null;const P=new mi;P.layers.enable(1),P.viewport=new Ze;const k=new mi;k.layers.enable(2),k.viewport=new Ze;const C=[P,k],_=new pM;_.layers.enable(1),_.layers.enable(2);let v=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let xt=w[lt];return xt===void 0&&(xt=new nh,w[lt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(lt){let xt=w[lt];return xt===void 0&&(xt=new nh,w[lt]=xt),xt.getGripSpace()},this.getHand=function(lt){let xt=w[lt];return xt===void 0&&(xt=new nh,w[lt]=xt),xt.getHandSpace()};function L(lt){const xt=S.indexOf(lt.inputSource);if(xt===-1)return;const Dt=w[xt];Dt!==void 0&&(Dt.update(lt.inputSource,lt.frame,l||r),Dt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let lt=0;lt<w.length;lt++){const xt=S[lt];xt!==null&&(S[lt]=null,w[lt].disconnect(xt))}v=null,F=null,y.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){o=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new To(f.framebufferWidth,f.framebufferHeight,{format:os,type:Xs,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Dt=null,Nt=null;p.depth&&(Nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?$r:zr,Dt=p.stencil?Yr:jo);const te={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(te),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new To(u.textureWidth,u.textureHeight,{format:os,type:Xs,depthTexture:new d2(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(lt){for(let xt=0;xt<lt.removed.length;xt++){const Dt=lt.removed[xt],Nt=S.indexOf(Dt);Nt>=0&&(S[Nt]=null,w[Nt].disconnect(Dt))}for(let xt=0;xt<lt.added.length;xt++){const Dt=lt.added[xt];let Nt=S.indexOf(Dt);if(Nt===-1){for(let Qt=0;Qt<w.length;Qt++)if(Qt>=S.length){S.push(Dt),Nt=Qt;break}else if(S[Qt]===null){S[Qt]=Dt,Nt=Qt;break}if(Nt===-1)break}const te=w[Nt];te&&te.connect(Dt)}}const z=new W,J=new W;function X(lt,xt,Dt){z.setFromMatrixPosition(xt.matrixWorld),J.setFromMatrixPosition(Dt.matrixWorld);const Nt=z.distanceTo(J),te=xt.projectionMatrix.elements,Qt=Dt.projectionMatrix.elements,Ct=te[14]/(te[10]-1),Ut=te[14]/(te[10]+1),dt=(te[9]+1)/te[5],E=(te[9]-1)/te[5],tt=(te[8]-1)/te[0],j=(Qt[8]+1)/Qt[0],Z=Ct*tt,ct=Ct*j,gt=Nt/(-tt+j),bt=gt*-tt;if(xt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(bt),lt.translateZ(gt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),te[10]===-1)lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const D=Ct+gt,T=Ut+gt,G=Z-bt,ut=ct+(Nt-bt),yt=dt*Ut/T*D,_t=E*Ut/T*D;lt.projectionMatrix.makePerspective(G,ut,yt,_t,D,T),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function at(lt,xt){xt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(xt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let xt=lt.near,Dt=lt.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(Dt=y.depthFar)),_.near=k.near=P.near=xt,_.far=k.far=P.far=Dt,(v!==_.near||F!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),v=_.near,F=_.far);const Nt=lt.parent,te=_.cameras;at(_,Nt);for(let Qt=0;Qt<te.length;Qt++)at(te[Qt],Nt);te.length===2?X(_,P,k):_.projectionMatrix.copy(P.projectionMatrix),pt(lt,_,Nt)};function pt(lt,xt,Dt){Dt===null?lt.matrix.copy(xt.matrixWorld):(lt.matrix.copy(Dt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(xt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Zr*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(lt){c=lt,u!==null&&(u.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let rt=null;function St(lt,xt){if(d=xt.getViewerPose(l||r),x=xt,d!==null){const Dt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;Dt.length!==_.cameras.length&&(_.cameras.length=0,Nt=!0);for(let Qt=0;Qt<Dt.length;Qt++){const Ct=Dt[Qt];let Ut=null;if(f!==null)Ut=f.getViewport(Ct);else{const E=h.getViewSubImage(u,Ct);Ut=E.viewport,Qt===0&&(t.setRenderTargetTextures(M,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(M))}let dt=C[Qt];dt===void 0&&(dt=new mi,dt.layers.enable(Qt),dt.viewport=new Ze,C[Qt]=dt),dt.matrix.fromArray(Ct.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ct.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Qt===0&&(_.matrix.copy(dt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Nt===!0&&_.cameras.push(dt)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const Qt=h.getDepthInformation(Dt[0]);Qt&&Qt.isValid&&Qt.texture&&y.init(t,Qt,s.renderState)}}for(let Dt=0;Dt<w.length;Dt++){const Nt=S[Dt],te=w[Dt];Nt!==null&&te!==void 0&&te.update(Nt,xt,l||r)}rt&&rt(lt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}const zt=new c2;zt.setAnimationLoop(St),this.setAnimationLoop=function(lt){rt=lt},this.dispose=function(){}}}const Ho=new ys,vM=new Fe;function yM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,s2(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,w,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),y(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ri&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ri&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),w=M.envMap,S=M.envMapRotation;w&&(p.envMap.value=w,Ho.copy(S),Ho.x*=-1,Ho.y*=-1,Ho.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ho.y*=-1,Ho.z*=-1),p.envMapRotation.value.setFromMatrix4(vM.makeRotationFromEuler(Ho)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ri&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MM(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){const S=w.program;n.uniformBlockBinding(M,S)}function l(M,w){let S=s[M.id];S===void 0&&(x(M),S=d(M),s[M.id]=S,M.addEventListener("dispose",p));const I=w.program;n.updateUBOMapping(M,I);const U=t.render.frame;o[M.id]!==U&&(u(M),o[M.id]=U)}function d(M){const w=h();M.__bindingPointIndex=w;const S=i.createBuffer(),I=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],S=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let U=0,P=S.length;U<P;U++){const k=Array.isArray(S[U])?S[U]:[S[U]];for(let C=0,_=k.length;C<_;C++){const v=k[C];if(f(v,U,C,I)===!0){const F=v.__offset,L=Array.isArray(v.value)?v.value:[v.value];let O=0;for(let H=0;H<L.length;H++){const z=L[H],J=y(z);typeof z=="number"||typeof z=="boolean"?(v.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+O,v.__data)):z.isMatrix3?(v.__data[0]=z.elements[0],v.__data[1]=z.elements[1],v.__data[2]=z.elements[2],v.__data[3]=0,v.__data[4]=z.elements[3],v.__data[5]=z.elements[4],v.__data[6]=z.elements[5],v.__data[7]=0,v.__data[8]=z.elements[6],v.__data[9]=z.elements[7],v.__data[10]=z.elements[8],v.__data[11]=0):(z.toArray(v.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,w,S,I){const U=M.value,P=w+"_"+S;if(I[P]===void 0)return typeof U=="number"||typeof U=="boolean"?I[P]=U:I[P]=U.clone(),!0;{const k=I[P];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return I[P]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function x(M){const w=M.uniforms;let S=0;const I=16;for(let P=0,k=w.length;P<k;P++){const C=Array.isArray(w[P])?w[P]:[w[P]];for(let _=0,v=C.length;_<v;_++){const F=C[_],L=Array.isArray(F.value)?F.value:[F.value];for(let O=0,H=L.length;O<H;O++){const z=L[O],J=y(z),X=S%I,at=X%J.boundary,pt=X+at;S+=at,pt!==0&&I-pt<J.storage&&(S+=I-pt),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=J.storage}}}const U=S%I;return U>0&&(S+=I-U),M.__size=S,M.__cache={},this}function y(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function p(M){const w=M.target;w.removeEventListener("dispose",p);const S=r.indexOf(w.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class SM{constructor(t={}){const{canvas:e=d_(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),x=new Int32Array(4);let y=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Mo,this.toneMappingExposure=1;const w=this;let S=!1,I=0,U=0,P=null,k=-1,C=null;const _=new Ze,v=new Ze;let F=null;const L=new se(0);let O=0,H=e.width,z=e.height,J=1,X=null,at=null;const pt=new Ze(0,0,H,z),rt=new Ze(0,0,H,z);let St=!1;const zt=new T0;let lt=!1,xt=!1;const Dt=new Fe,Nt=new Fe,te=new W,Qt=new Ze,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function dt(){return P===null?J:1}let E=n;function tt(R,V){return e.getContext(R,V)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${m0}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ot,!1),E===null){const V="webgl2";if(E=tt(V,R),E===null)throw tt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let j,Z,ct,gt,bt,D,T,G,ut,yt,_t,Ht,Ot,mt,fe,It,wt,ft,Pt,At,Jt,Wt,pe,$;function Lt(){j=new Rv(E),j.init(),Wt=new fM(E,j),Z=new Mv(E,j,t,Wt),ct=new dM(E),Z.reverseDepthBuffer&&ct.buffers.depth.setReversed(!0),gt=new Iv(E),bt=new Zy,D=new uM(E,j,ct,bt,Z,Wt,gt),T=new bv(w),G=new Av(w),ut=new B_(E),pe=new vv(E,ut),yt=new Cv(E,ut,gt,pe),_t=new Dv(E,yt,ut,gt),Pt=new Lv(E,Z,D),It=new Sv(bt),Ht=new $y(w,T,G,j,Z,pe,It),Ot=new yM(w,bt),mt=new Jy,fe=new iM(j),ft=new wv(w,T,G,ct,_t,u,c),wt=new cM(w,_t,Z),$=new MM(E,gt,Z,ct),At=new yv(E,j,gt),Jt=new Pv(E,j,gt),gt.programs=Ht.programs,w.capabilities=Z,w.extensions=j,w.properties=bt,w.renderLists=mt,w.shadowMap=wt,w.state=ct,w.info=gt}Lt();const Q=new wM(w,E);this.xr=Q,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const R=j.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=j.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(H,z,!1))},this.getSize=function(R){return R.set(H,z)},this.setSize=function(R,V,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,z=V,e.width=Math.floor(R*J),e.height=Math.floor(V*J),K===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(H*J,z*J).floor()},this.setDrawingBufferSize=function(R,V,K){H=R,z=V,J=K,e.width=Math.floor(R*K),e.height=Math.floor(V*K),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,V,K,it){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,V,K,it),ct.viewport(_.copy(pt).multiplyScalar(J).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,V,K,it){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,V,K,it),ct.scissor(v.copy(rt).multiplyScalar(J).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){ct.setScissorTest(St=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,V=!0,K=!0){let it=0;if(R){let Y=!1;if(P!==null){const Mt=P.texture.format;Y=Mt===M0||Mt===y0||Mt===v0}if(Y){const Mt=P.texture.type,Vt=Mt===Xs||Mt===jo||Mt===Za||Mt===Yr||Mt===_0||Mt===x0,Kt=ft.getClearColor(),jt=ft.getClearAlpha(),ae=Kt.r,ue=Kt.g,re=Kt.b;Vt?(f[0]=ae,f[1]=ue,f[2]=re,f[3]=jt,E.clearBufferuiv(E.COLOR,0,f)):(x[0]=ae,x[1]=ue,x[2]=re,x[3]=jt,E.clearBufferiv(E.COLOR,0,x))}else it|=E.COLOR_BUFFER_BIT}V&&(it|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),K&&(it|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),mt.dispose(),fe.dispose(),bt.dispose(),T.dispose(),G.dispose(),_t.dispose(),pe.dispose(),$.dispose(),Ht.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Qe),Q.removeEventListener("sessionend",Gn),qe.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=gt.autoReset,V=wt.enabled,K=wt.autoUpdate,it=wt.needsUpdate,Y=wt.type;Lt(),gt.autoReset=R,wt.enabled=V,wt.autoUpdate=K,wt.needsUpdate=it,wt.type=Y}function ot(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Rt(R){const V=R.target;V.removeEventListener("dispose",Rt),$t(V)}function $t(R){le(R),bt.remove(R)}function le(R){const V=bt.get(R).programs;V!==void 0&&(V.forEach(function(K){Ht.releaseProgram(K)}),R.isShaderMaterial&&Ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,it,Y,Mt){V===null&&(V=Ct);const Vt=Y.isMesh&&Y.matrixWorld.determinant()<0,Kt=Ie(R,V,K,it,Y);ct.setMaterial(it,Vt);let jt=K.index,ae=1;if(it.wireframe===!0){if(jt=yt.getWireframeAttribute(K),jt===void 0)return;ae=2}const ue=K.drawRange,re=K.attributes.position;let Ee=ue.start*ae,Ce=(ue.start+ue.count)*ae;Mt!==null&&(Ee=Math.max(Ee,Mt.start*ae),Ce=Math.min(Ce,(Mt.start+Mt.count)*ae)),jt!==null?(Ee=Math.max(Ee,0),Ce=Math.min(Ce,jt.count)):re!=null&&(Ee=Math.max(Ee,0),Ce=Math.min(Ce,re.count));const Ge=Ce-Ee;if(Ge<0||Ge===1/0)return;pe.setup(Y,it,Kt,K,jt);let Wn,De=At;if(jt!==null&&(Wn=ut.get(jt),De=Jt,De.setIndex(Wn)),Y.isMesh)it.wireframe===!0?(ct.setLineWidth(it.wireframeLinewidth*dt()),De.setMode(E.LINES)):De.setMode(E.TRIANGLES);else if(Y.isLine){let oe=it.linewidth;oe===void 0&&(oe=1),ct.setLineWidth(oe*dt()),Y.isLineSegments?De.setMode(E.LINES):Y.isLineLoop?De.setMode(E.LINE_LOOP):De.setMode(E.LINE_STRIP)}else Y.isPoints?De.setMode(E.POINTS):Y.isSprite&&De.setMode(E.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)De.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const oe=Y._multiDrawStarts,ln=Y._multiDrawCounts,xe=Y._multiDrawCount,xn=jt?ut.get(jt).bytesPerElement:1,ci=bt.get(it).currentProgram.getUniforms();for(let pn=0;pn<xe;pn++)ci.setValue(E,"_gl_DrawID",pn),De.render(oe[pn]/xn,ln[pn])}else if(Y.isInstancedMesh)De.renderInstances(Ee,Ge,Y.count);else if(K.isInstancedBufferGeometry){const oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ln=Math.min(K.instanceCount,oe);De.renderInstances(Ee,Ge,ln)}else De.render(Ee,Ge)};function ee(R,V,K){R.transparent===!0&&R.side===Re&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Oe(R,V,K),R.side=Eo,R.needsUpdate=!0,Oe(R,V,K),R.side=Re):Oe(R,V,K)}this.compile=function(R,V,K=null){K===null&&(K=R),p=fe.get(K),p.init(V),M.push(p),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==K&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const it=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Vt=0;Vt<Mt.length;Vt++){const Kt=Mt[Vt];ee(Kt,K,Y),it.add(Kt)}else ee(Mt,K,Y),it.add(Mt)}),M.pop(),p=null,it},this.compileAsync=function(R,V,K=null){const it=this.compile(R,V,K);return new Promise(Y=>{function Mt(){if(it.forEach(function(Vt){bt.get(Vt).currentProgram.isReady()&&it.delete(Vt)}),it.size===0){Y(R);return}setTimeout(Mt,10)}j.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let de=null;function rn(R){de&&de(R)}function Qe(){qe.stop()}function Gn(){qe.start()}const qe=new c2;qe.setAnimationLoop(rn),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(R){de=R,Q.setAnimationLoop(R),R===null?qe.stop():qe.start()},Q.addEventListener("sessionstart",Qe),Q.addEventListener("sessionend",Gn),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,V,P),p=fe.get(R,M.length),p.init(V),M.push(p),Nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),zt.setFromProjectionMatrix(Nt),xt=this.localClippingEnabled,lt=It.init(this.clippingPlanes,xt),y=mt.get(R,m.length),y.init(),m.push(y),Q.enabled===!0&&Q.isPresenting===!0){const Mt=w.xr.getDepthSensingMesh();Mt!==null&&an(Mt,V,-1/0,w.sortObjects)}an(R,V,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(X,at),Ut=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ut&&ft.addToRenderList(y,R),this.info.render.frame++,lt===!0&&It.beginShadows();const K=p.state.shadowsArray;wt.render(K,R,V),lt===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=y.opaque,Y=y.transmissive;if(p.setupLights(),V.isArrayCamera){const Mt=V.cameras;if(Y.length>0)for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++){const jt=Mt[Vt];Oi(it,Y,R,jt)}Ut&&ft.render(R);for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++){const jt=Mt[Vt];Fn(y,R,jt,jt.viewport)}}else Y.length>0&&Oi(it,Y,R,V),Ut&&ft.render(R),Fn(y,R,V);P!==null&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(w,R,V),pe.resetDefaultState(),k=-1,C=null,M.pop(),M.length>0?(p=M[M.length-1],lt===!0&&It.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function an(R,V,K,it){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||zt.intersectsSprite(R)){it&&Qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);const Vt=_t.update(R),Kt=R.material;Kt.visible&&y.push(R,Vt,Kt,K,Qt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||zt.intersectsObject(R))){const Vt=_t.update(R),Kt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qt.copy(R.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Qt.copy(Vt.boundingSphere.center)),Qt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(Kt)){const jt=Vt.groups;for(let ae=0,ue=jt.length;ae<ue;ae++){const re=jt[ae],Ee=Kt[re.materialIndex];Ee&&Ee.visible&&y.push(R,Vt,Ee,K,Qt.z,re)}}else Kt.visible&&y.push(R,Vt,Kt,K,Qt.z,null)}}const Mt=R.children;for(let Vt=0,Kt=Mt.length;Vt<Kt;Vt++)an(Mt[Vt],V,K,it)}function Fn(R,V,K,it){const Y=R.opaque,Mt=R.transmissive,Vt=R.transparent;p.setupLightsView(K),lt===!0&&It.setGlobalState(w.clippingPlanes,K),it&&ct.viewport(_.copy(it)),Y.length>0&&Ve(Y,V,K),Mt.length>0&&Ve(Mt,V,K),Vt.length>0&&Ve(Vt,V,K),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Oi(R,V,K,it){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new To(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?jr:Xs,minFilter:Ko,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[it.id],Vt=it.viewport||_;Mt.setSize(Vt.z,Vt.w);const Kt=w.getRenderTarget();w.setRenderTarget(Mt),w.getClearColor(L),O=w.getClearAlpha(),O<1&&w.setClearColor(16777215,.5),w.clear(),Ut&&ft.render(K);const jt=w.toneMapping;w.toneMapping=Mo;const ae=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),lt===!0&&It.setGlobalState(w.clippingPlanes,it),Ve(R,K,it),D.updateMultisampleRenderTarget(Mt),D.updateRenderTargetMipmap(Mt),j.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let re=0,Ee=V.length;re<Ee;re++){const Ce=V[re],Ge=Ce.object,Wn=Ce.geometry,De=Ce.material,oe=Ce.group;if(De.side===Re&&Ge.layers.test(it.layers)){const ln=De.side;De.side=ri,De.needsUpdate=!0,Pn(Ge,K,it,Wn,De,oe),De.side=ln,De.needsUpdate=!0,ue=!0}}ue===!0&&(D.updateMultisampleRenderTarget(Mt),D.updateRenderTargetMipmap(Mt))}w.setRenderTarget(Kt),w.setClearColor(L,O),ae!==void 0&&(it.viewport=ae),w.toneMapping=jt}function Ve(R,V,K){const it=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Mt=R.length;Y<Mt;Y++){const Vt=R[Y],Kt=Vt.object,jt=Vt.geometry,ae=it===null?Vt.material:it,ue=Vt.group;Kt.layers.test(K.layers)&&Pn(Kt,V,K,jt,ae,ue)}}function Pn(R,V,K,it,Y,Mt){R.onBeforeRender(w,V,K,it,Y,Mt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(w,V,K,it,R,Mt),Y.transparent===!0&&Y.side===Re&&Y.forceSinglePass===!1?(Y.side=ri,Y.needsUpdate=!0,w.renderBufferDirect(K,V,it,Y,R,Mt),Y.side=Eo,Y.needsUpdate=!0,w.renderBufferDirect(K,V,it,Y,R,Mt),Y.side=Re):w.renderBufferDirect(K,V,it,Y,R,Mt),R.onAfterRender(w,V,K,it,Y,Mt)}function Oe(R,V,K){V.isScene!==!0&&(V=Ct);const it=bt.get(R),Y=p.state.lights,Mt=p.state.shadowsArray,Vt=Y.state.version,Kt=Ht.getParameters(R,Y.state,Mt,V,K),jt=Ht.getProgramCacheKey(Kt);let ae=it.programs;it.environment=R.isMeshStandardMaterial?V.environment:null,it.fog=V.fog,it.envMap=(R.isMeshStandardMaterial?G:T).get(R.envMap||it.environment),it.envMapRotation=it.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,ae===void 0&&(R.addEventListener("dispose",Rt),ae=new Map,it.programs=ae);let ue=ae.get(jt);if(ue!==void 0){if(it.currentProgram===ue&&it.lightsStateVersion===Vt)return Pe(R,Kt),ue}else Kt.uniforms=Ht.getUniforms(R),R.onBeforeCompile(Kt,w),ue=Ht.acquireProgram(Kt,jt),ae.set(jt,ue),it.uniforms=Kt.uniforms;const re=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(re.clippingPlanes=It.uniform),Pe(R,Kt),it.needsLights=Le(R),it.lightsStateVersion=Vt,it.needsLights&&(re.ambientLightColor.value=Y.state.ambient,re.lightProbe.value=Y.state.probe,re.directionalLights.value=Y.state.directional,re.directionalLightShadows.value=Y.state.directionalShadow,re.spotLights.value=Y.state.spot,re.spotLightShadows.value=Y.state.spotShadow,re.rectAreaLights.value=Y.state.rectArea,re.ltc_1.value=Y.state.rectAreaLTC1,re.ltc_2.value=Y.state.rectAreaLTC2,re.pointLights.value=Y.state.point,re.pointLightShadows.value=Y.state.pointShadow,re.hemisphereLights.value=Y.state.hemi,re.directionalShadowMap.value=Y.state.directionalShadowMap,re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,re.spotShadowMap.value=Y.state.spotShadowMap,re.spotLightMatrix.value=Y.state.spotLightMatrix,re.spotLightMap.value=Y.state.spotLightMap,re.pointShadowMap.value=Y.state.pointShadowMap,re.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=ue,it.uniformsList=null,ue}function Kn(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=al.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Pe(R,V){const K=bt.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Ie(R,V,K,it,Y){V.isScene!==!0&&(V=Ct),D.resetTextureUnits();const Mt=V.fog,Vt=it.isMeshStandardMaterial?V.environment:null,Kt=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ro,jt=(it.isMeshStandardMaterial?G:T).get(it.envMap||Vt),ae=it.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ue=!!K.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),re=!!K.morphAttributes.position,Ee=!!K.morphAttributes.normal,Ce=!!K.morphAttributes.color;let Ge=Mo;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ge=w.toneMapping);const Wn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,De=Wn!==void 0?Wn.length:0,oe=bt.get(it),ln=p.state.lights;if(lt===!0&&(xt===!0||R!==C)){const li=R===C&&it.id===k;It.setState(it,R,li)}let xe=!1;it.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==ln.state.version||oe.outputColorSpace!==Kt||Y.isBatchedMesh&&oe.batching===!1||!Y.isBatchedMesh&&oe.batching===!0||Y.isBatchedMesh&&oe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&oe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&oe.instancing===!1||!Y.isInstancedMesh&&oe.instancing===!0||Y.isSkinnedMesh&&oe.skinning===!1||!Y.isSkinnedMesh&&oe.skinning===!0||Y.isInstancedMesh&&oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&oe.instancingMorph===!1&&Y.morphTexture!==null||oe.envMap!==jt||it.fog===!0&&oe.fog!==Mt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==It.numPlanes||oe.numIntersection!==It.numIntersection)||oe.vertexAlphas!==ae||oe.vertexTangents!==ue||oe.morphTargets!==re||oe.morphNormals!==Ee||oe.morphColors!==Ce||oe.toneMapping!==Ge||oe.morphTargetsCount!==De)&&(xe=!0):(xe=!0,oe.__version=it.version);let xn=oe.currentProgram;xe===!0&&(xn=Oe(it,V,Y));let ci=!1,pn=!1,ia=!1;const hn=xn.getUniforms(),Bi=oe.uniforms;if(ct.useProgram(xn.program)&&(ci=!0,pn=!0,ia=!0),it.id!==k&&(k=it.id,pn=!0),ci||C!==R){Z.reverseDepthBuffer?(Dt.copy(R.projectionMatrix),u_(Dt),f_(Dt),hn.setValue(E,"projectionMatrix",Dt)):hn.setValue(E,"projectionMatrix",R.projectionMatrix),hn.setValue(E,"viewMatrix",R.matrixWorldInverse);const li=hn.map.cameraPosition;li!==void 0&&li.setValue(E,te.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&hn.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&hn.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,pn=!0,ia=!0)}if(Y.isSkinnedMesh){hn.setOptional(E,Y,"bindMatrix"),hn.setOptional(E,Y,"bindMatrixInverse");const li=Y.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),hn.setValue(E,"boneTexture",li.boneTexture,D))}Y.isBatchedMesh&&(hn.setOptional(E,Y,"batchingTexture"),hn.setValue(E,"batchingTexture",Y._matricesTexture,D),hn.setOptional(E,Y,"batchingIdTexture"),hn.setValue(E,"batchingIdTexture",Y._indirectTexture,D),hn.setOptional(E,Y,"batchingColorTexture"),Y._colorsTexture!==null&&hn.setValue(E,"batchingColorTexture",Y._colorsTexture,D));const sr=K.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Pt.update(Y,K,xn),(pn||oe.receiveShadow!==Y.receiveShadow)&&(oe.receiveShadow=Y.receiveShadow,hn.setValue(E,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Bi.envMap.value=jt,Bi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&V.environment!==null&&(Bi.envMapIntensity.value=V.environmentIntensity),pn&&(hn.setValue(E,"toneMappingExposure",w.toneMappingExposure),oe.needsLights&&Be(Bi,ia),Mt&&it.fog===!0&&Ot.refreshFogUniforms(Bi,Mt),Ot.refreshMaterialUniforms(Bi,it,J,z,p.state.transmissionRenderTarget[R.id]),al.upload(E,Kn(oe),Bi,D)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(al.upload(E,Kn(oe),Bi,D),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&hn.setValue(E,"center",Y.center),hn.setValue(E,"modelViewMatrix",Y.modelViewMatrix),hn.setValue(E,"normalMatrix",Y.normalMatrix),hn.setValue(E,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const li=it.uniformsGroups;for(let or=0,cc=li.length;or<cc;or++){const sa=li[or];$.update(sa,xn),$.bind(sa,xn)}}return xn}function Be(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Le(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,V,K){bt.get(R.texture).__webglTexture=V,bt.get(R.depthTexture).__webglTexture=K;const it=bt.get(R);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=K===void 0,it.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const K=bt.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){P=R,I=V,U=K;let it=!0,Y=null,Mt=!1,Vt=!1;if(R){const jt=bt.get(R);if(jt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(E.FRAMEBUFFER,null),it=!1;else if(jt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(jt.__hasExternalTextures)D.rebindTextures(R,bt.get(R.texture).__webglTexture,bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const re=R.depthTexture;if(jt.__boundDepthTexture!==re){if(re!==null&&bt.has(re)&&(R.width!==re.image.width||R.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const ae=R.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Vt=!0);const ue=bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[V])?Y=ue[V][K]:Y=ue[V],Mt=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?Y=bt.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?Y=ue[K]:Y=ue,_.copy(R.viewport),v.copy(R.scissor),F=R.scissorTest}else _.copy(pt).multiplyScalar(J).floor(),v.copy(rt).multiplyScalar(J).floor(),F=St;if(ct.bindFramebuffer(E.FRAMEBUFFER,Y)&&it&&ct.drawBuffers(R,Y),ct.viewport(_),ct.scissor(v),ct.setScissorTest(F),Mt){const jt=bt.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+V,jt.__webglTexture,K)}else if(Vt){const jt=bt.get(R.texture),ae=V||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,jt.__webglTexture,K||0,ae)}k=-1},this.readRenderTargetPixels=function(R,V,K,it,Y,Mt,Vt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){ct.bindFramebuffer(E.FRAMEBUFFER,Kt);try{const jt=R.texture,ae=jt.format,ue=jt.type;if(!Z.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-it&&K>=0&&K<=R.height-Y&&E.readPixels(V,K,it,Y,Wt.convert(ae),Wt.convert(ue),Mt)}finally{const jt=P!==null?bt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,it,Y,Mt,Vt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(Kt=Kt[Vt]),Kt){const jt=R.texture,ae=jt.format,ue=jt.type;if(!Z.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-it&&K>=0&&K<=R.height-Y){ct.bindFramebuffer(E.FRAMEBUFFER,Kt);const re=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.bufferData(E.PIXEL_PACK_BUFFER,Mt.byteLength,E.STREAM_READ),E.readPixels(V,K,it,Y,Wt.convert(ae),Wt.convert(ue),0);const Ee=P!==null?bt.get(P).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,Ee);const Ce=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await h_(E,Ce,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,re),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Mt),E.deleteBuffer(re),E.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,K=0){R.isTexture!==!0&&(rl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const it=Math.pow(2,-K),Y=Math.floor(R.image.width*it),Mt=Math.floor(R.image.height*it),Vt=V!==null?V.x:0,Kt=V!==null?V.y:0;D.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,K,0,0,Vt,Kt,Y,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,it=null,Y=0){R.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,R=arguments[1],V=arguments[2],Y=arguments[3]||0,K=null);let Mt,Vt,Kt,jt,ae,ue;K!==null?(Mt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Kt=K.min.x,jt=K.min.y):(Mt=R.image.width,Vt=R.image.height,Kt=0,jt=0),it!==null?(ae=it.x,ue=it.y):(ae=0,ue=0);const re=Wt.convert(V.format),Ee=Wt.convert(V.type);D.setTexture2D(V,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,V.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,V.unpackAlignment);const Ce=E.getParameter(E.UNPACK_ROW_LENGTH),Ge=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Wn=E.getParameter(E.UNPACK_SKIP_PIXELS),De=E.getParameter(E.UNPACK_SKIP_ROWS),oe=E.getParameter(E.UNPACK_SKIP_IMAGES),ln=R.isCompressedTexture?R.mipmaps[Y]:R.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,ln.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ln.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Kt),E.pixelStorei(E.UNPACK_SKIP_ROWS,jt),R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Y,ae,ue,Mt,Vt,re,Ee,ln.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Y,ae,ue,ln.width,ln.height,re,ln.data):E.texSubImage2D(E.TEXTURE_2D,Y,ae,ue,Mt,Vt,re,Ee,ln),E.pixelStorei(E.UNPACK_ROW_LENGTH,Ce),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Wn),E.pixelStorei(E.UNPACK_SKIP_ROWS,De),E.pixelStorei(E.UNPACK_SKIP_IMAGES,oe),Y===0&&V.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(R,V,K=null,it=null,Y=0){R.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,it=arguments[1]||null,R=arguments[2],V=arguments[3],Y=arguments[4]||0);let Mt,Vt,Kt,jt,ae,ue,re,Ee,Ce;const Ge=R.isCompressedTexture?R.mipmaps[Y]:R.image;K!==null?(Mt=K.max.x-K.min.x,Vt=K.max.y-K.min.y,Kt=K.max.z-K.min.z,jt=K.min.x,ae=K.min.y,ue=K.min.z):(Mt=Ge.width,Vt=Ge.height,Kt=Ge.depth,jt=0,ae=0,ue=0),it!==null?(re=it.x,Ee=it.y,Ce=it.z):(re=0,Ee=0,Ce=0);const Wn=Wt.convert(V.format),De=Wt.convert(V.type);let oe;if(V.isData3DTexture)D.setTexture3D(V,0),oe=E.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)D.setTexture2DArray(V,0),oe=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,V.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,V.unpackAlignment);const ln=E.getParameter(E.UNPACK_ROW_LENGTH),xe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),xn=E.getParameter(E.UNPACK_SKIP_PIXELS),ci=E.getParameter(E.UNPACK_SKIP_ROWS),pn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ge.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ge.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,jt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ae),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ue),R.isDataTexture||R.isData3DTexture?E.texSubImage3D(oe,Y,re,Ee,Ce,Mt,Vt,Kt,Wn,De,Ge.data):V.isCompressedArrayTexture?E.compressedTexSubImage3D(oe,Y,re,Ee,Ce,Mt,Vt,Kt,Wn,Ge.data):E.texSubImage3D(oe,Y,re,Ee,Ce,Mt,Vt,Kt,Wn,De,Ge),E.pixelStorei(E.UNPACK_ROW_LENGTH,ln),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,xn),E.pixelStorei(E.UNPACK_SKIP_ROWS,ci),E.pixelStorei(E.UNPACK_SKIP_IMAGES,pn),Y===0&&V.generateMipmaps&&E.generateMipmap(oe),ct.unbindTexture()},this.initRenderTarget=function(R){bt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),ct.unbindTexture()},this.resetState=function(){I=0,U=0,P=null,ct.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ks}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===b0?"display-p3":"srgb",e.unpackColorSpace=Ye.workingColorSpace===Rl?"display-p3":"srgb"}}class xi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new xi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ni extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=i0,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ui=new W;class wl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ss(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ss(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ss(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ss(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),o=Ke(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Di(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class o0 extends Qr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rr;const Pa=new W,Cr=new W,Pr=new W,Ir=new Ft,Ia=new Ft,m2=new Fe,kc=new W,La=new W,Hc=new W,Zm=new Ft,ih=new Ft,Km=new Ft;class Jm extends Cn{constructor(t=new o0){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Dn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bM(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new wl(n,3,0,!1)),Rr.setAttribute("uv",new wl(n,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),m2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Vc(kc.set(-.5,-.5,0),Pr,r,Cr,s,o),Vc(La.set(.5,-.5,0),Pr,r,Cr,s,o),Vc(Hc.set(.5,.5,0),Pr,r,Cr,s,o),Zm.set(0,0),ih.set(1,0),Km.set(1,1);let a=t.ray.intersectTriangle(kc,La,Hc,!1,Pa);if(a===null&&(Vc(La.set(-.5,.5,0),Pr,r,Cr,s,o),ih.set(0,1),a=t.ray.intersectTriangle(kc,Hc,La,!1,Pa),a===null))return;const c=t.ray.origin.distanceTo(Pa);c<t.near||c>t.far||e.push({distance:c,point:Pa.clone(),uv:Wi.getInterpolation(Pa,kc,La,Hc,Zm,ih,Km,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vc(i,t,e,n,s,o){Ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ia.x=o*Ir.x-s*Ir.y,Ia.y=s*Ir.x+o*Ir.y):Ia.copy(Ir),i.copy(t),i.x+=Ia.x,i.y+=Ia.y,i.applyMatrix4(m2)}class EM extends $n{constructor(t=null,e=1,n=1,s,o,r,a,c,l=bi,d=bi,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jm extends Di{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Lr=new Fe,Qm=new Fe,Gc=[],t1=new nr,TM=new Fe,Da=new g,Ua=new oc;class sh extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,TM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),t1.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(t1)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oc),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Ua.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Lr),Qm.multiplyMatrices(n,Lr),Da.matrixWorld=Qm,Da.raycast(t,Gc);for(let r=0,a=Gc.length;r<a;r++){const c=Gc[r];c.instanceId=o,c.object=this,e.push(c)}Gc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new EM(new Float32Array(s*this.count),s,this.count,w0,vs));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class en extends $n{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ss{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ft:new W);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,s=[],o=[],r=[],a=new W,c=new Fe;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new W)}o[0]=new W,r[0]=new W;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Vn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Vn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class R0 extends Ss{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class AM extends R0{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function C0(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Wc=new W,oh=new C0,rh=new C0,ah=new C0;class g2 extends Ss{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Wc.subVectors(s[0],s[1]).add(s[0]),l=Wc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Wc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),oh.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,y,p),rh.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,y,p),ah.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,y,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),rh.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),ah.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(oh.calc(c),rh.calc(c),ah.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function e1(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function RM(i,t){const e=1-i;return e*e*t}function CM(i,t){return 2*(1-i)*i*t}function PM(i,t){return i*i*t}function Ga(i,t,e,n){return RM(i,t)+CM(i,e)+PM(i,n)}function IM(i,t){const e=1-i;return e*e*e*t}function LM(i,t){const e=1-i;return 3*e*e*i*t}function DM(i,t){return 3*(1-i)*i*i*t}function UM(i,t){return i*i*i*t}function Wa(i,t,e,n,s){return IM(i,t)+LM(i,e)+DM(i,n)+UM(i,s)}class _2 extends Ss{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Wa(t,s.x,o.x,r.x,a.x),Wa(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class NM extends Ss{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Wa(t,s.x,o.x,r.x,a.x),Wa(t,s.y,o.y,r.y,a.y),Wa(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class x2 extends Ss{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class FM extends Ss{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w2 extends Ss{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ga(t,s.x,o.x,r.x),Ga(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class OM extends Ss{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ga(t,s.x,o.x,r.x),Ga(t,s.y,o.y,r.y),Ga(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class v2 extends Ss{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(e1(a,c.x,l.x,d.x,h.x),e1(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var r0=Object.freeze({__proto__:null,ArcCurve:AM,CatmullRomCurve3:g2,CubicBezierCurve:_2,CubicBezierCurve3:NM,EllipseCurve:R0,LineCurve:x2,LineCurve3:FM,QuadraticBezierCurve:w2,QuadraticBezierCurve3:OM,SplineCurve:v2});class BM extends Ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new r0[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new r0[s.type]().fromJSON(s))}return this}}class a0 extends BM{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new x2(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new w2(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new _2(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new v2(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new R0(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class P0 extends Dn{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Vn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new W,u=new Ft,f=new W,x=new W,y=new W;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let M=0;M<=e;M++){const w=n+M*d*s,S=Math.sin(w),I=Math.cos(w);for(let U=0;U<=t.length-1;U++){h.x=t[U].x*S,h.y=t[U].y,h.z=t[U].x*I,r.push(h.x,h.y,h.z),u.x=M/e,u.y=U/(t.length-1),a.push(u.x,u.y);const P=c[3*U+0]*S,k=c[3*U+1],C=c[3*U+0]*I;l.push(P,k,C)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){const S=w+M*t.length,I=S,U=S+t.length,P=S+t.length+1,k=S+1;o.push(I,U,k),o.push(P,k,U)}this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new P0(t.points,t.segments,t.phiStart,t.phiLength)}}class Li extends P0{constructor(t=1,e=1,n=4,s=8){const o=new a0;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Li(t.radius,t.length,t.capSegments,t.radialSegments)}}class Zn extends Dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new W,d=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class nt extends Dn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const y=[],p=n/2;let m=0;M(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function M(){const S=new W,I=new W;let U=0;const P=(e-t)/n;for(let k=0;k<=o;k++){const C=[],_=k/o,v=_*(e-t)+t;for(let F=0;F<=s;F++){const L=F/s,O=L*c+a,H=Math.sin(O),z=Math.cos(O);I.x=v*H,I.y=-_*n+p,I.z=v*z,h.push(I.x,I.y,I.z),S.set(H,P,z).normalize(),u.push(S.x,S.y,S.z),f.push(L,1-_),C.push(x++)}y.push(C)}for(let k=0;k<s;k++)for(let C=0;C<o;C++){const _=y[C][k],v=y[C+1][k],F=y[C+1][k+1],L=y[C][k+1];t>0&&(d.push(_,v,L),U+=3),e>0&&(d.push(v,F,L),U+=3)}l.addGroup(m,U,0),m+=U}function w(S){const I=x,U=new Ft,P=new W;let k=0;const C=S===!0?t:e,_=S===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),x++;const v=x;for(let F=0;F<=s;F++){const O=F/s*c+a,H=Math.cos(O),z=Math.sin(O);P.x=C*z,P.y=p*_,P.z=C*H,h.push(P.x,P.y,P.z),u.push(0,_,0),U.x=H*.5+.5,U.y=z*.5*_+.5,f.push(U.x,U.y),x++}for(let F=0;F<s;F++){const L=I+F,O=v+F;S===!0?d.push(O,O+1,L):d.push(O+1,O,L),k+=3}l.addGroup(m,k,S===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class An extends nt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new An(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class I0 extends Dn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(o.slice(),3)),this.setAttribute("uv",new Xe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const w=new W,S=new W,I=new W;for(let U=0;U<e.length;U+=3)f(e[U+0],w),f(e[U+1],S),f(e[U+2],I),c(w,S,I,M)}function c(M,w,S,I){const U=I+1,P=[];for(let k=0;k<=U;k++){P[k]=[];const C=M.clone().lerp(S,k/U),_=w.clone().lerp(S,k/U),v=U-k;for(let F=0;F<=v;F++)F===0&&k===U?P[k][F]=C:P[k][F]=C.clone().lerp(_,F/v)}for(let k=0;k<U;k++)for(let C=0;C<2*(U-k)-1;C++){const _=Math.floor(C/2);C%2===0?(u(P[k][_+1]),u(P[k+1][_]),u(P[k][_])):(u(P[k][_+1]),u(P[k+1][_+1]),u(P[k+1][_]))}}function l(M){const w=new W;for(let S=0;S<o.length;S+=3)w.x=o[S+0],w.y=o[S+1],w.z=o[S+2],w.normalize().multiplyScalar(M),o[S+0]=w.x,o[S+1]=w.y,o[S+2]=w.z}function d(){const M=new W;for(let w=0;w<o.length;w+=3){M.x=o[w+0],M.y=o[w+1],M.z=o[w+2];const S=p(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;r.push(S,1-I)}x(),h()}function h(){for(let M=0;M<r.length;M+=6){const w=r[M+0],S=r[M+2],I=r[M+4],U=Math.max(w,S,I),P=Math.min(w,S,I);U>.9&&P<.1&&(w<.2&&(r[M+0]+=1),S<.2&&(r[M+2]+=1),I<.2&&(r[M+4]+=1))}}function u(M){o.push(M.x,M.y,M.z)}function f(M,w){const S=M*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function x(){const M=new W,w=new W,S=new W,I=new W,U=new Ft,P=new Ft,k=new Ft;for(let C=0,_=0;C<o.length;C+=9,_+=6){M.set(o[C+0],o[C+1],o[C+2]),w.set(o[C+3],o[C+4],o[C+5]),S.set(o[C+6],o[C+7],o[C+8]),U.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),k.set(r[_+4],r[_+5]),I.copy(M).add(w).add(S).divideScalar(3);const v=p(I);y(U,_+0,M,v),y(P,_+2,w,v),y(k,_+4,S,v)}}function y(M,w,S,I){I<0&&M.x===1&&(r[w]=M.x-1),S.x===0&&S.z===0&&(r[w]=I/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new I0(t.vertices,t.indices,t.radius,t.details)}}class c0 extends a0{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new a0().fromJSON(s))}return this}}const zM={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=y2(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,h,u,f;if(n&&(o=WM(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let x=e;x<s;x+=e)h=i[x],u=i[x+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>d&&(d=u);f=Math.max(l-a,d-c),f=f!==0?32767/f:0}return Ja(o,r,e,a,c,f,0),r}};function y2(i,t,e,n,s){let o,r;if(s===eS(i,t,e,n)>0)for(o=t;o<e;o+=n)r=n1(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=n1(o,i[o],i[o+1],r);return r&&Pl(r,r.next)&&(Qa(r),r=r.next),r}function Qo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pl(e,e.next)||fn(e.prev,e,e.next)===0)){if(Qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ja(i,t,e,n,s,o,r){if(!i)return;!r&&o&&ZM(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?HM(i,n,s,o):kM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Qa(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=VM(Qo(i),t,e),Ja(i,t,e,n,s,o,2)):r===2&&GM(i,t,e,n,s,o):Ja(Qo(i),t,e,n,s,o,1);break}}}function kM(i){const t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,h=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=h&&x.y<=f&&Or(s,a,o,c,r,l,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function HM(i,t,e,n){const s=i.prev,o=i,r=i.next;if(fn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,h=o.y,u=r.y,f=a<c?a<l?a:l:c<l?c:l,x=d<h?d<u?d:u:h<u?h:u,y=a>c?a>l?a:l:c>l?c:l,p=d>h?d>u?d:u:h>u?h:u,m=l0(f,x,t,e,n),M=l0(y,p,t,e,n);let w=i.prevZ,S=i.nextZ;for(;w&&w.z>=m&&S&&S.z<=M;){if(w.x>=f&&w.x<=y&&w.y>=x&&w.y<=p&&w!==s&&w!==r&&Or(a,d,c,h,l,u,w.x,w.y)&&fn(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==r&&Or(a,d,c,h,l,u,S.x,S.y)&&fn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=y&&w.y>=x&&w.y<=p&&w!==s&&w!==r&&Or(a,d,c,h,l,u,w.x,w.y)&&fn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==r&&Or(a,d,c,h,l,u,S.x,S.y)&&fn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function VM(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Pl(s,o)&&M2(s,n,n.next,o)&&ja(s,o)&&ja(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Qa(n),Qa(n.next),n=i=o),n=n.next}while(n!==i);return Qo(n)}function GM(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&jM(r,a)){let c=S2(r,a);r=Qo(r,r.next),c=Qo(c,c.next),Ja(r,t,e,n,s,o,0),Ja(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function WM(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=y2(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(JM(l));for(s.sort(XM),o=0;o<s.length;o++)e=qM(s[o],e);return e}function XM(i,t){return i.x-t.x}function qM(i,t){const e=YM(i,t);if(!e)return t;const n=S2(e,i);return Qo(n,n.next),Qo(e,e.next)}function YM(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Or(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),ja(e,i)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&$M(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function $M(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function ZM(i,t,e,n){let s=i;do s.z===0&&(s.z=l0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,KM(s)}function KM(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function l0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function JM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Or(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function jM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!QM(i,t)&&(ja(i,t)&&ja(t,i)&&tS(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||Pl(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pl(i,t){return i.x===t.x&&i.y===t.y}function M2(i,t,e,n){const s=qc(fn(i,t,e)),o=qc(fn(i,t,n)),r=qc(fn(e,n,i)),a=qc(fn(e,n,t));return!!(s!==o&&r!==a||s===0&&Xc(i,e,t)||o===0&&Xc(i,n,t)||r===0&&Xc(e,i,n)||a===0&&Xc(e,t,n))}function Xc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qc(i){return i>0?1:i<0?-1:0}function QM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&M2(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ja(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function tS(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function S2(i,t){const e=new d0(i.i,i.x,i.y),n=new d0(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function n1(i,t,e,n){const s=new d0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function d0(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function eS(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Xa{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Xa.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];i1(t),s1(n,t);let r=t.length;e.forEach(i1);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,s1(n,e[c]);const a=zM.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function i1(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function s1(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class vl extends Dn{constructor(t=new c0([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:nS;let w,S=!1,I,U,P,k;m&&(w=m.getSpacedPoints(d),S=!0,u=!1,I=m.computeFrenetFrames(d,!1),U=new W,P=new W,k=new W),u||(p=0,f=0,x=0,y=0);const C=a.extractPoints(l);let _=C.shape;const v=C.holes;if(!Xa.isClockWise(_)){_=_.reverse();for(let dt=0,E=v.length;dt<E;dt++){const tt=v[dt];Xa.isClockWise(tt)&&(v[dt]=tt.reverse())}}const L=Xa.triangulateShape(_,v),O=_;for(let dt=0,E=v.length;dt<E;dt++){const tt=v[dt];_=_.concat(tt)}function H(dt,E,tt){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(E,tt)}const z=_.length,J=L.length;function X(dt,E,tt){let j,Z,ct;const gt=dt.x-E.x,bt=dt.y-E.y,D=tt.x-dt.x,T=tt.y-dt.y,G=gt*gt+bt*bt,ut=gt*T-bt*D;if(Math.abs(ut)>Number.EPSILON){const yt=Math.sqrt(G),_t=Math.sqrt(D*D+T*T),Ht=E.x-bt/yt,Ot=E.y+gt/yt,mt=tt.x-T/_t,fe=tt.y+D/_t,It=((mt-Ht)*T-(fe-Ot)*D)/(gt*T-bt*D);j=Ht+gt*It-dt.x,Z=Ot+bt*It-dt.y;const wt=j*j+Z*Z;if(wt<=2)return new Ft(j,Z);ct=Math.sqrt(wt/2)}else{let yt=!1;gt>Number.EPSILON?D>Number.EPSILON&&(yt=!0):gt<-Number.EPSILON?D<-Number.EPSILON&&(yt=!0):Math.sign(bt)===Math.sign(T)&&(yt=!0),yt?(j=-bt,Z=gt,ct=Math.sqrt(G)):(j=gt,Z=bt,ct=Math.sqrt(G/2))}return new Ft(j/ct,Z/ct)}const at=[];for(let dt=0,E=O.length,tt=E-1,j=dt+1;dt<E;dt++,tt++,j++)tt===E&&(tt=0),j===E&&(j=0),at[dt]=X(O[dt],O[tt],O[j]);const pt=[];let rt,St=at.concat();for(let dt=0,E=v.length;dt<E;dt++){const tt=v[dt];rt=[];for(let j=0,Z=tt.length,ct=Z-1,gt=j+1;j<Z;j++,ct++,gt++)ct===Z&&(ct=0),gt===Z&&(gt=0),rt[j]=X(tt[j],tt[ct],tt[gt]);pt.push(rt),St=St.concat(rt)}for(let dt=0;dt<p;dt++){const E=dt/p,tt=f*Math.cos(E*Math.PI/2),j=x*Math.sin(E*Math.PI/2)+y;for(let Z=0,ct=O.length;Z<ct;Z++){const gt=H(O[Z],at[Z],j);Nt(gt.x,gt.y,-tt)}for(let Z=0,ct=v.length;Z<ct;Z++){const gt=v[Z];rt=pt[Z];for(let bt=0,D=gt.length;bt<D;bt++){const T=H(gt[bt],rt[bt],j);Nt(T.x,T.y,-tt)}}}const zt=x+y;for(let dt=0;dt<z;dt++){const E=u?H(_[dt],St[dt],zt):_[dt];S?(P.copy(I.normals[0]).multiplyScalar(E.x),U.copy(I.binormals[0]).multiplyScalar(E.y),k.copy(w[0]).add(P).add(U),Nt(k.x,k.y,k.z)):Nt(E.x,E.y,0)}for(let dt=1;dt<=d;dt++)for(let E=0;E<z;E++){const tt=u?H(_[E],St[E],zt):_[E];S?(P.copy(I.normals[dt]).multiplyScalar(tt.x),U.copy(I.binormals[dt]).multiplyScalar(tt.y),k.copy(w[dt]).add(P).add(U),Nt(k.x,k.y,k.z)):Nt(tt.x,tt.y,h/d*dt)}for(let dt=p-1;dt>=0;dt--){const E=dt/p,tt=f*Math.cos(E*Math.PI/2),j=x*Math.sin(E*Math.PI/2)+y;for(let Z=0,ct=O.length;Z<ct;Z++){const gt=H(O[Z],at[Z],j);Nt(gt.x,gt.y,h+tt)}for(let Z=0,ct=v.length;Z<ct;Z++){const gt=v[Z];rt=pt[Z];for(let bt=0,D=gt.length;bt<D;bt++){const T=H(gt[bt],rt[bt],j);S?Nt(T.x,T.y+w[d-1].y,w[d-1].x+tt):Nt(T.x,T.y,h+tt)}}}lt(),xt();function lt(){const dt=s.length/3;if(u){let E=0,tt=z*E;for(let j=0;j<J;j++){const Z=L[j];te(Z[2]+tt,Z[1]+tt,Z[0]+tt)}E=d+p*2,tt=z*E;for(let j=0;j<J;j++){const Z=L[j];te(Z[0]+tt,Z[1]+tt,Z[2]+tt)}}else{for(let E=0;E<J;E++){const tt=L[E];te(tt[2],tt[1],tt[0])}for(let E=0;E<J;E++){const tt=L[E];te(tt[0]+z*d,tt[1]+z*d,tt[2]+z*d)}}n.addGroup(dt,s.length/3-dt,0)}function xt(){const dt=s.length/3;let E=0;Dt(O,E),E+=O.length;for(let tt=0,j=v.length;tt<j;tt++){const Z=v[tt];Dt(Z,E),E+=Z.length}n.addGroup(dt,s.length/3-dt,1)}function Dt(dt,E){let tt=dt.length;for(;--tt>=0;){const j=tt;let Z=tt-1;Z<0&&(Z=dt.length-1);for(let ct=0,gt=d+p*2;ct<gt;ct++){const bt=z*ct,D=z*(ct+1),T=E+j+bt,G=E+Z+bt,ut=E+Z+D,yt=E+j+D;Qt(T,G,ut,yt)}}}function Nt(dt,E,tt){c.push(dt),c.push(E),c.push(tt)}function te(dt,E,tt){Ct(dt),Ct(E),Ct(tt);const j=s.length/3,Z=M.generateTopUV(n,s,j-3,j-2,j-1);Ut(Z[0]),Ut(Z[1]),Ut(Z[2])}function Qt(dt,E,tt,j){Ct(dt),Ct(E),Ct(j),Ct(E),Ct(tt),Ct(j);const Z=s.length/3,ct=M.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);Ut(ct[0]),Ut(ct[1]),Ut(ct[3]),Ut(ct[1]),Ut(ct[2]),Ut(ct[3])}function Ct(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function Ut(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iS(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new r0[s.type]().fromJSON(s)),new vl(n,t.options)}}const nS={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new Ft(o,r),new Ft(a,c),new Ft(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],h=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new Ft(r,1-c),new Ft(l,1-h),new Ft(u,1-x),new Ft(y,1-m)]:[new Ft(a,1-c),new Ft(d,1-h),new Ft(f,1-x),new Ft(p,1-m)]}};function iS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Il extends I0{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Il(t.radius,t.detail)}}class Xi extends Dn{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new W,x=new Ft;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let y=0;y<s;y++){const p=y*(n+1);for(let m=0;m<n;m++){const M=m+p,w=M,S=M+n+1,I=M+n+2,U=M+1;a.push(w,S,U),a.push(S,I,U)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qt extends Dn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new W,u=new W,f=[],x=[],y=[],p=[];for(let m=0;m<=n;m++){const M=[],w=m/n;let S=0;m===0&&r===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let I=0;I<=e;I++){const U=I/e;h.x=-t*Math.cos(s+U*o)*Math.sin(r+w*a),h.y=t*Math.cos(r+w*a),h.z=t*Math.sin(s+U*o)*Math.sin(r+w*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),p.push(U+S,1-w),M.push(l++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const w=d[m][M+1],S=d[m][M],I=d[m+1][M],U=d[m+1][M+1];(m!==0||r>0)&&f.push(w,S,U),(m!==n-1||c<Math.PI)&&f.push(S,I,U)}this.setIndex(f),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rn extends Dn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new W,h=new W,u=new W;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const y=x/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(y),h.y=(t+e*Math.cos(p))*Math.sin(y),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const y=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,M=(s+1)*f+x;r.push(y,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zt extends Qr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Z1,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Yc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oS(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function o1(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function b2(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Ll{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rS extends Ll{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ur,endingEnd:Ur}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Nr:o=t,a=2*e-n;break;case pl:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nr:r=t,c=2*n-e;break;case pl:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,m=-u*p+2*u*y-u*x,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*x+1,w=(-1-f)*p+(1.5+f)*y+.5*x,S=f*p-f*y;for(let I=0;I!==a;++I)o[I]=m*r[d+I]+M*r[l+I]+w*r[c+I]+S*r[h+I];return o}}class E2 extends Ll{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class aS extends Ll{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class bs{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yc(e,this.TimeBufferType),this.values=Yc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yc(t.times,Array),values:Yc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new aS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new E2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rS(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fl:e=this.InterpolantFactoryMethodDiscrete;break;case n0:e=this.InterpolantFactoryMethodLinear;break;case Rd:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fl;case this.InterpolantFactoryMethodLinear:return n0;case this.InterpolantFactoryMethodSmooth:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&sS(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rd,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const y=e[h+x];if(y!==e[u+x]||y!==e[f+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=n0;class ea extends bs{constructor(t,e,n){super(t,e,n)}}ea.prototype.ValueTypeName="bool";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=fl;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;class T2 extends bs{}T2.prototype.ValueTypeName="color";class tc extends bs{}tc.prototype.ValueTypeName="number";class cS extends Ll{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Gs.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Dl extends bs{InterpolantFactoryMethodLinear(t){return new cS(this.times,this.values,this.getValueSize(),t)}}Dl.prototype.ValueTypeName="quaternion";Dl.prototype.InterpolantFactoryMethodSmooth=void 0;class na extends bs{constructor(t,e,n){super(t,e,n)}}na.prototype.ValueTypeName="string";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=fl;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;class yl extends bs{}yl.prototype.ValueTypeName="vector";class qa{constructor(t="",e=-1,n=[],s=S0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=as(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(dS(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(bs.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=oS(c);c=o1(c,1,d),l=o1(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new tc(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,y){if(f.length!==0){const p=[],m=[];b2(f,p,m,x),p.length!==0&&y.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let y=0;y<u[x].morphTargets.length;y++)f[u[x].morphTargets[y]]=-1;for(const y in f){const p=[],m=[];for(let M=0;M!==u[x].morphTargets.length;++M){const w=u[x];p.push(w.time),m.push(w.morphTarget===y?1:0)}s.push(new tc(".morphTargetInfluence["+y+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(yl,f+".position",u,"pos",s),n(Dl,f+".quaternion",u,"rot",s),n(yl,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function lS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tc;case"vector":case"vector2":case"vector3":case"vector4":return yl;case"color":return T2;case"quaternion":return Dl;case"bool":case"boolean":return ea;case"string":return na}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=lS(i.type);if(i.times===void 0){const e=[],n=[];b2(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const r1={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hS{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null}}}const uS=new hS;class L0{constructor(t){this.manager=t!==void 0?t:uS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}L0.DEFAULT_MATERIAL_NAME="__DEFAULT";class fS extends L0{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=r1.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ka("img");function c(){d(),r1.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class ec extends L0{constructor(t){super(t)}load(t,e,n,s){const o=new $n,r=new fS(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class rc extends Cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fi extends rc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ch=new Fe,a1=new W,c1=new W;class D0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new T0,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;a1.setFromMatrixPosition(t.matrixWorld),e.position.copy(a1),c1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(c1),e.updateMatrixWorld(),ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class pS extends D0{constructor(){super(new mi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Zr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class h0 extends rc{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new pS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const l1=new Fe,Na=new W,lh=new W;class mS extends D0{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Na.setFromMatrixPosition(t.matrixWorld),n.position.copy(Na),lh.copy(n.position),lh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(lh),n.updateMatrixWorld(),s.makeTranslation(-Na.x,-Na.y,-Na.z),l1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l1)}}class be extends rc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gS extends D0{constructor(){super(new l2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ys extends rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new gS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Es extends rc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class _S{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=d1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=d1();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function d1(){return performance.now()}class xS{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Gs.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Gs.multiplyQuaternionsFlat(t,r,t,e,t,n),Gs.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const U0="\\[\\]\\.:\\/",wS=new RegExp("["+U0+"]","g"),N0="[^"+U0+"]",vS="[^"+U0.replace("\\.","")+"]",yS=/((?:WC+[\/:])*)/.source.replace("WC",N0),MS=/(WCOD+)?/.source.replace("WCOD",vS),SS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",N0),bS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",N0),ES=new RegExp("^"+yS+MS+SS+bS+"$"),TS=["material","materials","bones","map"];class AS{constructor(t,e,n){const s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Je{constructor(t,e,n){this.path=e,this.parsedPath=n||Je.parseTrackName(e),this.node=Je.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Je.Composite(t,e,n):new Je(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wS,"")}static parseTrackName(t){const e=ES.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);TS.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Je.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Je.Composite=AS;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class RS{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:Ur,endingEnd:Ur};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ng,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Og:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case S0:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Fg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===Ug){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Nr,s.endingEnd=Nr):(t?s.endingStart=this.zeroSlopeAtStart?Nr:Ur:s.endingStart=pl,e?s.endingEnd=this.zeroSlopeAtEnd?Nr:Ur:s.endingEnd=pl)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const CS=new Float32Array(1);class PS extends er{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let x=d[f];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const y=e&&e._propertyBindings[h].binding.parsedPath;x=new xS(Je.create(n,f,y),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new E2(new Float32Array(2),new Float32Array(2),1,CS),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?qa.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=S0),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new RS(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?qa.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:m0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=m0);const So=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],IS=So.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),F0=i=>So.find(t=>t.id===i),xs={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Ml(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Dn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=h1(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let y=0;y<r[d].length;++y)f.push(r[d][y][u]);const x=h1(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function h1(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new Di(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){const y=d.getComponent(u,x);a.setComponent(u+h,x,y)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Vo=14995624,dh=12757118,LS=12428156,DS=2832194,hh=7030054,$c=3813414,u1=[4156248,3104122,7162671,9062970,4873579];let Fa=null;function US(){if(Fa)return Fa;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Fa=new en(i),Fa.colorSpace=we,Fa}function NS(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function FS(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=NS(r),d=new Map,h=(v,F)=>{d.has(F)||d.set(F,[]),d.get(F).push(v)},u=(v,F,L,O,H,z,J)=>{const X=new N(v,F,L);X.translate(H,z,J),h(X,O)},f=u1[Math.floor(l()*u1.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),y=n>=10;u(e+.24,1,s+.24,LS,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,M,m/2+.12,c-.12),u(p*.46,m-.12,.09,hh,M-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,hh,M+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,Vo,M-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,Vo,M+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,Vo,M,m+.3,c-.04),u(p+.9,.16,.55,dh,M,.25,c+.2),u(p+1.3,.15,.95,Vo,M,.13,c+.5);function w(v,F,L,O,H){u(L,O,.14,DS,v,F,c-.11),u(L+.34,.15,.34,Vo,v,F-O/2-.075,c-.02),u(L+.26,.18,.28,Vo,v,F+O/2+.09,c-.02),H&&(u(L*.48,O*.98,.07,f,v-L*.73,F,c+.07),u(L*.48,O*.98,.07,f,v+L*.73,F,c+.07))}const S=Math.max(1,Math.floor((n-3.6)/3)),I=1,U=1.45;for(let v=0;v<S;v++){const F=1.75+v*3;if(F+U/2>n-1)break;const L=e-1.4,O=Math.max(2,Math.round(L/2.9));for(let H=0;H<O;H++){const z=-L/2+L/(O-1||1)*H;v===0&&Math.abs(z-M)<p*.5+I*.9||x&&v===0||w(z,F,I,U,l()>.35)}}if(x){const v=Math.min(e*.72,9);u(v,2,.12,2042419,0,1.35,c-.08),u(v+.4,.24,.34,hh,0,2.5,c+.04);const F=Math.min(e*.84,11);u(F,.12,1.7,10115658,0,2.95,c+.85);for(let L=0;L<5;L++){const O=F/5;u(O*.5,.13,1.72,15260092,-F/2+O*(L+.5),2.95,c+.85)}}if(y){const F=Math.min(e*.52,5.2);u(F,.18,1.25,Vo,0,4.6,c+.62),u(F,.1,.12,$c,0,4.6+1.02,c+1.2);for(let L=-2;L<=2;L++)u(.07,.9,.07,$c,L*F/5,4.6+.56,c+1.2);u(.2,.5,1.2,dh,-F/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,dh,F/2-.3,4.6-.3,c+.5)}const P=M+(M>0?-1:1)*(p/2+.95);u(.1,.1,.34,$c,P,3.02,c+.16),u(.26,.06,.26,$c,P,3.24,c+.34);const k=new g(new N(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));k.position.set(P,3.08,c+.34),i.add(k);const C=US(),_=new g(new Se(2.9,3.4),new Bt({map:C,color:16758903,transparent:!0,opacity:.55,blending:Gr,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[v,F]of d){const L=Ml(F,!1);if(!L)continue;const O=new g(L,a(v));O.castShadow=!0,O.receiveShadow=!0,i.add(O)}}class Ul extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new mi;const n=this,s=e.color!==void 0?new se(e.color):new se(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Ul.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new xo,h=new W,u=new W,f=new W,x=new Fe,y=new W(0,0,-1),p=new Ze,m=new W,M=new W,w=new Ze,S=new Fe,I=this.camera,U=new To(o,r,{samples:l,type:jr}),P=new Ms({name:c.name!==void 0?c.name:"unspecified",uniforms:o2.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=U.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=S,this.material=P,this.onBeforeRender=function(k,C,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),x.extractRotation(_.matrixWorld),y.set(0,0,-1),y.applyMatrix4(x),y.add(f),M.subVectors(u,y),M.reflect(h).negate(),M.add(u),I.position.copy(m),I.up.set(0,1,0),I.up.applyMatrix4(x),I.up.reflect(h),I.lookAt(M),I.far=_.far,I.updateMatrixWorld(),I.projectionMatrix.copy(_.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(I.projectionMatrix),S.multiply(I.matrixWorldInverse),S.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(I.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const v=I.projectionMatrix;w.x=(Math.sign(p.x)+v.elements[8])/v.elements[0],w.y=(Math.sign(p.y)+v.elements[9])/v.elements[5],w.z=-1,w.w=(1+v.elements[10])/v.elements[14],p.multiplyScalar(2/p.dot(w)),v.elements[2]=p.x,v.elements[6]=p.y,v.elements[10]=p.z+1-a,v.elements[14]=p.w,n.visible=!1;const F=k.getRenderTarget(),L=k.xr.enabled,O=k.shadowMap.autoUpdate;k.xr.enabled=!1,k.shadowMap.autoUpdate=!1,k.setRenderTarget(U),k.state.buffers.depth.setMask(!0),k.autoClear===!1&&k.clear(),k.render(C,I),k.xr.enabled=L,k.shadowMap.autoUpdate=O,k.setRenderTarget(F);const H=_.viewport;H!==void 0&&k.state.viewport(H),n.visible=!0},this.getRenderTarget=function(){return U},this.dispose=function(){U.dispose(),n.material.dispose()}}}Ul.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const uh={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function vt(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function st(i,t,e,n,s){const o=new g(new N(i,t,e),vt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function f1(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new en(o);return l.colorSpace=we,l.wrapS=l.wrapT=$e,l}let Go=null;function p1(){if(Go)return Go;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Go=new en(t),Go.colorSpace=we,Go.wrapS=Go.wrapT=$e,Go}let oo=null;function OS(){if(oo)return oo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return oo=new en(i),oo.colorSpace=we,oo.wrapS=oo.wrapT=$e,oo.repeat.set(9,7),oo}let ro=null;function BS(){if(ro)return ro;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return ro=new en(i),ro.colorSpace=we,ro.wrapS=ro.wrapT=$e,ro.repeat.set(16,3),ro}function zS(i=2.5,t=.62){const n=new Se(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function m1(i,t,e=6){const n=new Yt;n.position.set(i,0,t);const s=new g(new nt(.17,.3,e,8),vt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=vt(4156218,{side:Re}),r=new g(new qt(.34,8,6),vt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Yt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new g(zS(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let ao=null;function kS(){if(ao)return ao;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return ao=new en(i),ao.colorSpace=we,ao.wrapS=ao.wrapT=$e,ao.repeat.set(2.5,3.5),ao}function HS({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=uh,a=s/2,c=s/1.5,l=uh.plateCropBottom,d=c*(1-l),h=uh.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,y=(h.vTop-l)*c,p=-a+u,m=a+u,M=.6,w=new ec().load("/emy-world-3d/art/villa_front_wide.webp");w.colorSpace=we,w.wrapS=w.wrapT=oi;const S=vt(10980454),I=(A,b,B,q,et,Tt,ie,ne,kt,he)=>{const sn=new Se(b-A,q-B);let tn;if(he)tn=new g(sn,S),tn.rotation.y=Math.PI;else{const wn=w.clone();wn.needsUpdate=!0,wn.wrapS=wn.wrapT=oi,wn.repeat.set(Tt-et,ne-ie),wn.offset.set(et,ie),tn=new g(sn,new Bt({map:wn,toneMapped:!1}))}tn.position.set((A+b)/2,(B+q)/2,kt),tn.receiveShadow=!he,i.add(tn)};I(p,f,0,d,0,h.u0,l,1,o),I(x,m,0,d,h.u1,1,l,1,o),I(f,x,y,d,h.u0,h.u1,h.vTop,1,o),I(p,f,0,d,0,1,0,1,o-M,!0),I(x,m,0,d,0,1,0,1,o-M,!0),I(f,x,y,d,0,1,0,1,o-M,!0);const U=(A,b,B,q,et)=>{const Tt=new g(new Se(A,b),S);Tt.rotation.y=et,Tt.position.set(B,q,o-M/2),i.add(Tt)};U(M,y,f,y/2,Math.PI/2),U(M,y,x,y/2,-Math.PI/2);const P=new g(new Se(x-f,M),S);P.rotation.x=Math.PI/2,P.position.set((f+x)/2,y,o-M/2),i.add(P),[[p,f],[x,m]].forEach(([A,b])=>{const B=e((A+b)/2,o-M/2);t(B.x,B.z,b-A,M+.2)});const k=vt(2369068,{metalness:.5,roughness:.5}),C=y-.1,_=(x-f)/2;[-1,1].forEach(A=>{const b=new Yt;b.position.set(A<0?f+.05:x-.05,0,o-.16),b.rotation.y=-A*1.18;for(let B=0;B<7;B++){const q=new g(new N(.05,C,.05),k);q.position.set(-A*(.14+B*(_-.28)/6),C/2+.04,0),q.castShadow=!0,b.add(q)}[.3,C*.55,C-.16].forEach(B=>{const q=new g(new N(_-.14,.06,.05),k);q.position.set(-A*_/2,B,0),b.add(q)}),i.add(b)});const v=o-r,F=new g(new N(s-1.2,.16,v),new Zt({map:OS(),roughness:1}));F.position.set(0,.08,(o+r)/2),F.receiveShadow=!0,i.add(F);const L=-4.35,O=vt(14074266,{roughness:.9}),H=vt(5128233,{roughness:.97}),z=o-M,J=new g(new Se(1.7,2),H);J.position.set(L,1.05,z+.02),i.add(J),[-1,1].forEach(A=>{const b=st(.22,2.15,.14,12560256);b.position.set(L+A*.96,1.075,z-.05),i.add(b);const B=st(.3,.22,.2,11573874);B.position.set(L+A*.96,.11,z-.08),i.add(B)});const X=new g(new nt(1.07,1.07,.14,22,1,!1,0,Math.PI),O);X.rotation.x=Math.PI/2,X.position.set(L,2.15,z-.05),i.add(X);const at=new g(new nt(.86,.86,.1,20,1,!1,0,Math.PI),H);at.rotation.x=Math.PI/2,at.position.set(L,2.15,z+.02),i.add(at);const pt=vt(3498031,{roughness:.9}),rt=vt(4485178,{roughness:.9}),St=vt(5340485,{roughness:.9});for(let A=0;A<76;A++){const b=A/75,B=.4+b*2.7,q=1.25*(1-b*.72),et=Math.sin(A*2.3)*q+Math.sin(A*.7)*.25,Tt=.062+A*7%6*.015,ie=new g(new qt(Tt,6,4),[pt,rt,St][A%3]);ie.position.set(-5.9+et,B,z-.14-A*3%5*.055),ie.scale.set(1,.72,.5),ie.rotation.set(.3*Math.sin(A),A*.7,.4*Math.cos(A*1.3)),i.add(ie)}const zt=st(1.7,.09,.46,13087114);zt.position.set(L,.45,z-.62),i.add(zt),[-.62,.62].forEach(A=>{const b=st(.16,.42,.4,11771256);b.position.set(L+A,.21,z-.62),i.add(b)});const lt=L+1.12,xt=z-.34,Dt=3092276,Nt=st(.05,.44,.3,Dt);Nt.position.set(lt,2.36,z-.14),i.add(Nt);const te=st(.05,.05,.32,Dt);te.position.set(lt,2.6,z-.26),i.add(te);const Qt=new g(new An(.2,.14,4),vt(Dt,{metalness:.5,roughness:.6}));Qt.rotation.y=Math.PI/4,Qt.position.set(lt,2.53,xt),i.add(Qt);const Ct=st(.26,.04,.26,Dt);Ct.position.set(lt,2.17,xt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([A,b])=>{const B=st(.024,.34,.024,Dt);B.position.set(lt+A*.1,2.35,xt+b*.1),i.add(B)});const Ut=new g(new N(.16,.3,.16),new Zt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Ut.position.set(lt,2.35,xt),i.add(Ut);const dt=new g(new qt(.028,8,6),vt(Dt));dt.position.set(lt,2.62,xt),i.add(dt);const E=new be(16761478,2.6,6,2);E.position.set(lt,2.3,xt-.18),i.add(E);const tt=p1();tt.repeat.set(1.35,.62);const j=new Zt({map:tt,roughness:.95}),Z={"-1":3.5,1:1.45};[-1,1].forEach(A=>{const b=Z[String(A)],B=new g(new N(.5,b,v),j);B.position.set(A*(a-.9),b/2,(o+r)/2),B.castShadow=!0,B.receiveShadow=!0,i.add(B);const q=st(.6,.26,v,10125401);q.position.set(A*(a-.9),.13,(o+r)/2),i.add(q);const et=st(.66,.12,v,12757892);et.position.set(A*(a-.9),b+.06,(o+r)/2),i.add(et);const Tt=e(A*(a-.9),(o+r)/2);t(Tt.x,Tt.z,.6,v)});const ct=new Yt;ct.position.set(0,0,14.4);const gt=3.6,bt=5,D=.45,T=new Ul(new Se(gt,bt),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});T.rotation.x=-Math.PI/2,T.position.y=.26,ct.add(T);const G=new g(new Se(gt,bt),new Bt({map:kS(),transparent:!0,opacity:.34,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=.272,ct.add(G);const ut=G.material.map,yt=()=>{const A=performance.now();ut.offset.x=A*45e-6%1,ut.offset.y=A*28e-6%1,G.material.opacity=.3+Math.sin(A*7e-4)*.08,requestAnimationFrame(yt)};requestAnimationFrame(yt);const _t=new Zt({map:BS(),roughness:.85}),Ht=.34;[[D,Ht,bt+D*2,-2.025,0],[D,Ht,bt+D*2,gt/2+D/2,0],[gt,Ht,D,0,bt/2+D/2],[gt,Ht,D,0,-2.725]].forEach(([A,b,B,q,et])=>{const Tt=new g(new N(A,b,B),_t);Tt.position.set(q,b/2,et),Tt.castShadow=!0,Tt.receiveShadow=!0,ct.add(Tt)});const mt=new Bt({color:3099216});[[gt+.1,.06,0,-2.53],[gt+.1,.06,0,bt/2+.03],[.06,bt,-1.83,0],[.06,bt,gt/2+.03,0]].forEach(([A,b,B,q])=>{const et=new g(new N(A,.04,b),mt);et.position.set(B,Ht-.01,q),ct.add(et)}),i.add(ct);const fe=e(0,14.4);t(fe.x,fe.z,gt+D*2,bt+D*2),[-1,1].forEach(A=>{const b=st(1.9,.06,v-.6,13218959);b.position.set(A*3.35,.19,(o+r)/2),i.add(b)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([A,b])=>{const B=m1(A,b,6.5);i.add(B);const q=e(A,b);t(q.x,q.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([A,b])=>{const B=new g(new nt(.5,.36,.8,10),vt(11036490));B.position.set(A,.4,b),B.castShadow=!0,i.add(B);const q=[4156216,4880962,3498031,5340485];for(let et=0;et<9;et++){const Tt=et/9*Math.PI*2+et%3*.3,ie=.28+et*5%4*.045,ne=new g(new qt(ie,8,6),vt(q[et%4]));ne.position.set(A+Math.cos(Tt)*.22,1.05+et*3%5*.055,b+Math.sin(Tt)*.22),ne.scale.set(1,.72,1),ne.rotation.set(.4*Math.sin(Tt),Tt,.3*Math.cos(Tt)),ne.castShadow=!0,i.add(ne)}});const It=vt(11036490),wt=vt(5208644);vt(11023710);const ft=(A,b,B=1)=>{const q=new Yt;q.position.set(A,0,b);const et=new g(new nt(.42*B,.3*B,.72*B,12),It);et.position.y=.36*B,et.castShadow=!0,q.add(et);const Tt=[4156216,4880962,3498031];for(let ne=0;ne<11;ne++){const kt=new g(new qt(.22*B,8,6),vt(Tt[ne%3])),he=ne/11*Math.PI*2+ne%4*.2,sn=(.78+ne*7%6/10*.5)*B;kt.position.set(Math.cos(he)*(.16+ne*3%5/40)*B,sn,Math.sin(he)*(.16+ne*5%5/40)*B),kt.scale.set(1,.55,.8),kt.rotation.set(.5*Math.sin(he),-he,.4*Math.cos(he)),kt.castShadow=!0,q.add(kt)}for(let ne=0;ne<3;ne++){const kt=new g(new qt(.2*B,8,6),wt),he=ne/3*Math.PI*2+.6;kt.position.set(Math.cos(he)*.13*B,(1.05+ne%2*.14)*B,Math.sin(he)*.13*B),kt.scale.set(1,.75,1),q.add(kt)}i.add(q);const ie=e(A,b);t(ie.x,ie.z,.9*B,.9*B)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([A,b,B])=>ft(A,b,B));const Pt=13877408,At=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([A,b])=>{const B=new Yt;B.position.set(A,0,b),B.rotation.y=-.06;const q=st(.76,.09,2,At);q.position.y=.34,B.add(q);const et=st(.66,.1,1.3,Pt,{roughness:.95});et.position.set(0,.44,.32),B.add(et);const Tt=st(.66,.1,.82,Pt,{roughness:.95});Tt.position.set(0,.66,-.66),Tt.rotation.x=.62,B.add(Tt),[-1,1].forEach(ie=>{const ne=st(.06,.06,2,At);ne.position.set(ie*.36,.44,0),B.add(ne)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([ie,ne])=>{const kt=st(.07,.34,.07,At);kt.position.set(ie,.17,ne),B.add(kt)}),i.add(B)});const Jt=8,pe=r-15,$={uA:.4362,uB:1,vA:.5166,vB:1},ht=Jt*2*($.vB-$.vA)*1024/(($.uB-$.uA)*1536),Et={x0:-5.23,x1:-3.47,top:2.9},ot=new ec().load("/emy-world-3d/art/villa_courtyard.webp");ot.colorSpace=we,ot.wrapS=ot.wrapT=oi,((A,b,B,q,et,Tt,ie,ne,kt,he,sn,tn,wn)=>{const Yi=Jn=>ie+(Jn-b)/(B-b)*(ne-ie),Ed=Jn=>kt+Jn/q*(he-kt),Ma=(Jn,$i,No,_c,xc,Sa,tm,ng,ig,sg)=>{const em=new Se($i-Jn,_c-No);let ba;if(sg)ba=new g(em,S),ba.rotation.y=Math.PI;else{const fr=A.clone();fr.needsUpdate=!0,fr.wrapS=fr.wrapT=oi,fr.repeat.set(Sa-xc,ng-tm),fr.offset.set(xc,tm),ba=new g(em,new Bt({map:fr,toneMapped:!1}))}ba.position.set((Jn+$i)/2,(No+_c)/2,ig),i.add(ba)};[!1,!0].forEach(Jn=>{const $i=Jn?et-Tt:et;Ma(b,sn,0,q,ie,Yi(sn),kt,he,$i,Jn),Ma(tn,B,0,q,Yi(tn),ne,kt,he,$i,Jn),Ma(sn,tn,wn,q,Yi(sn),Yi(tn),Ed(wn),he,$i,Jn)});const Qp=(Jn,$i,No,_c,xc)=>{const Sa=new g(new Se(Jn,$i),S);Sa.rotation.y=xc,Sa.position.set(No,_c,et-Tt/2),i.add(Sa)};Qp(Tt,wn,sn,wn/2,Math.PI/2),Qp(Tt,wn,tn,wn/2,-Math.PI/2);const Td=new g(new Se(tn-sn,Tt),S);Td.rotation.x=Math.PI/2,Td.position.set((sn+tn)/2,wn,et-Tt/2),i.add(Td),[[b,sn],[tn,B]].forEach(([Jn,$i])=>{const No=e((Jn+$i)/2,et-Tt/2);t(No.x,No.z,$i-Jn,Tt+.2)})})(ot,-Jt,Jt,ht,r,.4,$.uA,$.uB,$.vA,$.vB,Et.x0,Et.x1,Et.top);const $t=-Jt,le=.6,ee=-14,de=-7,rn=(A,b,B,q)=>{const et=st(Jt*2+B,b,r+.35-de+B/2,q);et.position.set(0,A,(r+.35+de)/2+B/4),i.add(et);const Tt=st(Jt-le+B/2,b,de-ee+.35+B/2,q);Tt.position.set((le+Jt)/2+B/4,A,(de+ee-.35)/2),i.add(Tt)};rn(ht+.15,.35,0,10125148),rn(ht-.25,.4,.1,15259828);const Qe=st(Jt*2-.4,.2,1.8,14205856);Qe.position.set(0,.1,r+.9),Qe.receiveShadow=!0,i.add(Qe),[-1,1].forEach(A=>{const b=st(.14,Et.top,.56,12559484);b.position.set(A<0?Et.x0+.07:Et.x1-.07,Et.top/2,r-.2),i.add(b)});const Gn=st(Et.x1-Et.x0,.16,.56,12559484);Gn.position.set((Et.x0+Et.x1)/2,Et.top-.08,r-.2),i.add(Gn);const qe=Et.x1-Et.x0-.14,an=Et.top-.26,Fn=.07,Oi=6965803,Ve=9069112,Pn={roughness:.32,metalness:.72},Oe=new Yt;Oe.position.set(Et.x0+.07,.02,r-.12),Oe.rotation.y=-1.02;const Kn=st(qe,an,Fn,Oi,{roughness:.74});Kn.position.set(-qe/2,an/2,0),Oe.add(Kn),[[qe*.6,an*.3,-qe/2,an*.3],[qe*.6,an*.4,-qe/2,an*.72]].forEach(([A,b,B,q])=>{[-1,1].forEach(et=>{const Tt=st(A,b,.022,Ve,{roughness:.8});Tt.position.set(B,q,et*(Fn/2+.004)),Oe.add(Tt)})}),[-1,1].forEach(A=>{const b=A*(Fn/2+.008),B=10516549;[-1,1].forEach(q=>{const et=st(.075,an,.016,B);et.position.set(q<0?-.037:-1.5830000000000002,an/2,b),Oe.add(et)}),[.06,an*.52,an-.05].forEach(q=>{const et=st(qe,.07,.016,B);et.position.set(-qe/2,q,b),Oe.add(et)})});const Pe=st(.014,an-.06,Fn+.02,11569746);Pe.position.set(-qe,an/2,0),Oe.add(Pe),[-1,1].forEach(A=>{const b=st(.1,.24,.014,11569982,Pn);b.position.set(-1.4700000000000002,1.04,A*(Fn/2+.018)),Oe.add(b);const B=st(.13,.032,.032,11569982,Pn);B.position.set(-1.4100000000000001,1.04,A*(Fn/2+.048)),Oe.add(B)}),i.add(Oe);const Ie=(Et.x0+Et.x1)/2,Be=new be(16770236,42,24,2);Be.position.set(Ie,4.2,r+6),i.add(Be);const Le=new be(16767398,12,18,2);Le.position.set(Ie,1.9,r+3.2),i.add(Le);const R=new be(16765602,3,9,2);R.position.set(Ie,2.6,r-2.2),i.add(R);const V=Jt,K=pe,it=r,Y=3.9,Mt=.35;if(n){const A=e(-V,K),b=e(V,it);n(Math.min(A.x,b.x),Math.max(A.x,b.x),Math.min(A.z,b.z),Math.max(A.z,b.z),3.9)}const Vt=(()=>{const A=document.createElement("canvas");A.width=A.height=512;const b=A.getContext("2d"),B=7,q=512/B;for(let Tt=0;Tt<B;Tt++){const ie=.88+Math.random()*.24;b.fillStyle=`rgb(${Math.round(150*ie)},${Math.round(104*ie)},${Math.round(66*ie)})`,b.fillRect(0,Tt*q,512,q);for(let ne=0;ne<26;ne++){b.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,b.lineWidth=1;const kt=Tt*q+Math.random()*q;b.beginPath(),b.moveTo(0,kt);for(let he=0;he<=512;he+=32)b.lineTo(he,kt+Math.sin(he*.014+Tt*2)*1.6);b.stroke()}b.fillStyle="rgba(58,36,20,0.5)",b.fillRect(Tt*.29%1*512,Tt*q,2,q),b.fillStyle="rgba(52,32,18,0.45)",b.fillRect(0,Tt*q,512,2)}const et=new en(A);return et.colorSpace=we,et.wrapS=et.wrapT=$e,et.repeat.set(V*2/1.4,(it-K)/3),et})(),Kt=new g(new N(V*2,.2,it-K),new Zt({map:Vt,roughness:.72}));Kt.position.set(0,.1,(it+K)/2-.3),Kt.receiveShadow=!0,i.add(Kt);const jt=(()=>{const A=document.createElement("canvas");A.width=A.height=256;const b=A.getContext("2d"),B=b.createRadialGradient(128,128,10,128,128,176);B.addColorStop(0,"#efe0c2"),B.addColorStop(.55,"#d9c6a4"),B.addColorStop(1,"#b39a78"),b.fillStyle=B,b.fillRect(0,0,256,256);const q=new en(A);return q.colorSpace=we,q})(),ae=new Zt({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),ue=(it+K)/2-.45+(it-K-.9)/2,re=(it+K)/2-.45-(it-K-.9)/2,Ee=6.5,Ce=-1.9,Ge=-6.6,Wn=(A,b,B,q)=>{const et=new g(new N(b-A,.24,B-q),ae);et.position.set((A+b)/2,Y,(B+q)/2),i.add(et)};Wn(-V-.2,Ee,ue,re),Wn(Ee,V+.2,ue,Ce),Wn(Ee,V+.2,Ge,re);const De=it-K,oe=(it+K)/2,ln=p1().clone();ln.needsUpdate=!0,ln.wrapS=ln.wrapT=$e,ln.repeat.set(1.1,.9);const xe=new Zt({map:ln,bumpMap:ln,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(A=>{const b=new g(new N(Mt,ht,De),xe);b.position.set(A*V,ht/2,oe),b.receiveShadow=!0,i.add(b);const B=e(A*V,oe);t(B.x,B.z,Mt+.1,De)});const xn=5.7,ci=1.4,pn=2.3,ia=xn-ci/2,hn=xn+ci/2;for(const[A,b]of[[-V,ia],[hn,V]]){const B=b-A,q=new g(new N(B,ht,Mt),xe);q.position.set((A+b)/2,ht/2,K),q.receiveShadow=!0,i.add(q);const et=e((A+b)/2,K);t(et.x,et.z,B,Mt+.1)}const Bi=new g(new N(ci,ht-pn,Mt),xe);Bi.position.set(xn,(ht+pn)/2,K),Bi.receiveShadow=!0,i.add(Bi);const sr=vt(13349261,{roughness:.95});[-1,1].forEach(A=>{const b=new g(new N(.05,pn,Mt+.04),sr);b.position.set(xn+A*(ci/2-.025),pn/2,K),i.add(b)});const li=new g(new N(ci,.05,Mt+.04),sr);li.position.set(xn,pn-.025,K),i.add(li);const or=vt(7031342,{roughness:.7});[-1,1].forEach(A=>{const b=new g(new N(.09,pn+.09,.06),or);b.position.set(xn+A*(ci/2+.045),(pn+.09)/2,K+Mt/2+.03),i.add(b)});const cc=new g(new N(ci+.18,.09,.06),or);cc.position.set(xn,pn+.045,K+Mt/2+.03),i.add(cc);const sa=new g(new N(ci+.1,.03,Mt+.16),vt(9069112,{roughness:.6}));sa.position.set(xn,.215,K),i.add(sa);const cs=2.6,$s=1.7,Zs=1.9,oa=new Zt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),V0=new g(new N(.06,$s,cs),oa);V0.position.set(-V+.235,Zs,1.2),i.add(V0),[-1,1].forEach(A=>{const b=st(.1,$s,.1,12559484);b.position.set(-V+.26,Zs,1.2+A*cs/2),i.add(b)});const G0=st(.28,.09,cs+.3,15919314);G0.position.set(-V+.16,Zs-$s/2-.05,1.2),i.add(G0);const Ol=(()=>{const A=document.createElement("canvas");A.width=512,A.height=336;const b=A.getContext("2d"),B=b.createLinearGradient(0,0,0,150);B.addColorStop(0,"#efb768"),B.addColorStop(.55,"#f6cf95"),B.addColorStop(1,"#f3d6a6"),b.fillStyle=B,b.fillRect(0,0,512,150),b.fillStyle="#c8a678",b.fillRect(0,132,512,34),b.fillStyle="#a98a60",b.fillRect(0,162,512,6);for(let kt=0;kt<30;kt++){const he=kt*43%540-14,sn=120+kt*31%18;b.fillStyle="rgba(112,142,92,0.75)",b.beginPath(),b.ellipse(he,sn,30+kt%3*10,14+kt%4*4,0,0,Math.PI*2),b.fill()}for(let kt=0;kt<22;kt++){const he=kt*61%560-24,sn=150+kt*47%22;b.fillStyle=kt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",b.beginPath(),b.ellipse(he,sn,34+kt%4*9,17+kt%3*5,0,0,Math.PI*2),b.fill()}b.strokeStyle="rgba(226,214,150,0.45)",b.lineWidth=3,b.beginPath(),b.moveTo(0,152);for(let kt=0;kt<=512;kt+=32)b.lineTo(kt,150+Math.sin(kt*.05)*5);b.stroke(),b.fillStyle="#d9c9a6",b.fillRect(0,176,512,10);const q=b.createLinearGradient(0,186,0,336);q.addColorStop(0,"#7fb0a8"),q.addColorStop(.5,"#5e9490"),q.addColorStop(1,"#3d6f74"),b.fillStyle=q,b.fillRect(0,186,512,150);const et=b.createLinearGradient(0,186,0,280);et.addColorStop(0,"rgba(247,214,164,0.45)"),et.addColorStop(1,"rgba(247,214,164,0)"),b.fillStyle=et,b.fillRect(0,186,512,94);for(let kt=0;kt<9;kt++){const he=196+kt*15,sn=.3-kt*.022;for(let tn=0;tn<7;tn++){const wn=26+kt*6,Yi=(tn*79+kt*37)%512-20;b.fillStyle=`rgba(250,240,220,${sn})`,b.fillRect(Yi,he+tn*13%7,wn,2+kt*.4)}}const Tt=b.createLinearGradient(0,0,512,0);Tt.addColorStop(0,"rgba(40,26,14,0.34)"),Tt.addColorStop(.14,"rgba(40,26,14,0)"),Tt.addColorStop(.86,"rgba(40,26,14,0)"),Tt.addColorStop(1,"rgba(40,26,14,0.34)"),b.fillStyle=Tt,b.fillRect(0,0,512,336);const ie=b.createLinearGradient(0,0,0,336);ie.addColorStop(0,"rgba(40,26,14,0.30)"),ie.addColorStop(.18,"rgba(40,26,14,0)"),ie.addColorStop(.84,"rgba(40,26,14,0)"),ie.addColorStop(1,"rgba(40,26,14,0.28)"),b.fillStyle=ie,b.fillRect(0,0,512,336);const ne=new en(A);return ne.colorSpace=we,ne})(),Bl=new g(new Se(cs,$s),new Bt({map:Ol}));Bl.rotation.y=Math.PI/2,Bl.position.set(-V+.215,Zs,1.2),i.add(Bl),[[0,$s/2+.05,cs+.3,.1],[0,-$s/2-.05,cs+.3,.1]].forEach(([A,b,B,q])=>{const et=st(.12,q,B,12559484);et.position.set(-V+.25,Zs+A,1.2+b),i.add(et)}),[-1,1].forEach(A=>{const b=st(.12,$s+.2,.1,12559484);b.position.set(-V+.25,Zs,1.2+A*(cs/2+.05)),i.add(b)});const W0=st(.08,.07,cs,12559484);W0.position.set(-V+.265,Zs+$s/2-.22,1.2),i.add(W0);const X0=new g(new N(.05,.04,.12),vt(12163672,{metalness:.25,roughness:.55}));X0.position.set(-V+.25,Zs-.1,1.2),i.add(X0);const q0=(A,b,B,q,et)=>{const Tt=new g(new Se(B,q),new Bt({map:Ol}));Tt.rotation.y=A>0?Math.PI/2:-Math.PI/2,Tt.position.set(A*(-V+.215),et,b),i.add(Tt);const ie=new g(new N(.05,q,B),oa);ie.position.set(A*(-V+.235),et,b),i.add(ie),[-1,1].forEach(kt=>{const he=st(.12,q+.2,.1,12559484);he.position.set(A*(-V+.25),et,b+kt*(B/2+.05)),i.add(he)}),[-1,1].forEach(kt=>{const he=st(.12,.1,B+.3,12559484);he.position.set(A*(-V+.25),et+kt*(q/2+.05),b),i.add(he)});const ne=st(.3,.09,B+.3,15919314);ne.position.set(A*(-V+.16),et-q/2-.05,b),i.add(ne)},H2=(()=>{const B=document.createElement("canvas");B.width=768,B.height=512;const q=B.getContext("2d"),et=q.createLinearGradient(0,0,0,512*.72);et.addColorStop(0,"#8c5f74"),et.addColorStop(.42,"#e08a4e"),et.addColorStop(.72,"#f6c884"),et.addColorStop(1,"#f3d9a8"),q.fillStyle=et,q.fillRect(0,0,768,512*.72);const Tt=q.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Tt.addColorStop(0,"rgba(255,244,208,0.95)"),Tt.addColorStop(.25,"rgba(255,206,130,0.55)"),Tt.addColorStop(1,"rgba(255,190,120,0)"),q.fillStyle=Tt,q.fillRect(0,0,768,512),q.fillStyle="rgba(126,86,84,0.55)",q.beginPath(),q.moveTo(0,512*.7);for(let kt=0;kt<=768;kt+=24)q.lineTo(kt,512*.7-Math.sin(kt*.006)*26-Math.sin(kt*.017)*12);q.lineTo(768,512),q.lineTo(0,512),q.closePath(),q.fill(),q.fillStyle="#6f5a44",q.fillRect(0,512*.78,768,512*.22);const ie=q.createLinearGradient(0,512*.78,0,512);ie.addColorStop(0,"rgba(240,196,132,0.85)"),ie.addColorStop(1,"rgba(150,120,96,0.6)"),q.fillStyle=ie,q.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([kt,he])=>{const sn=768*kt,tn=512*.79;q.strokeStyle="#4a3524",q.lineWidth=5*he,q.beginPath(),q.moveTo(sn,tn),q.quadraticCurveTo(sn+8*he,tn-90*he,sn+2*he,tn-170*he),q.stroke();for(let wn=0;wn<7;wn++){const Yi=-Math.PI*.9+wn/6*Math.PI*1.8,Ed=sn+2*he+Math.cos(Yi)*70*he,Ma=tn-170*he+Math.sin(Yi)*46*he+26*he;q.strokeStyle="#3f5b3a",q.lineWidth=3*he,q.beginPath(),q.moveTo(sn+2*he,tn-170*he),q.quadraticCurveTo(sn+Math.cos(Yi)*40*he,tn-180*he+Math.sin(Yi)*24*he,Ed,Ma),q.stroke()}});const ne=new en(B);return ne.colorSpace=we,ne})(),rr=2.9,ra=rr*512/768,Y0=new g(new Se(rr,ra),new Zt({map:H2,roughness:.9,metalness:0}));Y0.position.set(0,2.15,K+.2),i.add(Y0);const V2=vt(7031342);[[0,ra/2+.07,rr+.3,.14],[0,-ra/2-.07,rr+.3,.14],[rr/2+.07,0,.14,ra+.28],[-rr/2-.07,0,.14,ra+.28]].forEach(([A,b,B,q])=>{const et=new g(new N(B,q,.1),V2);et.position.set(A,2.15+b,K+.22),i.add(et)});const Co=new Yt;Co.position.set(0,0,K+.55);const $0=st(2.6,.82,.62,7031342);$0.position.y=.55,Co.add($0);const Z0=st(2.72,.07,.68,8215096);Z0.position.y=.99,Co.add(Z0),[-1,1].forEach(A=>{const b=new g(new qt(.045,8,6),vt(12163672,{metalness:.25,roughness:.55}));b.position.set(A*.32,.6,.33),Co.add(b)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([A,b,B])=>{const q=st(.1,B,.22,b);q.position.set(A,1.06+B/2,0),Co.add(q)});const K0=new g(new nt(.13,.09,.34,10),vt(10465448,{roughness:.5}));K0.position.set(.25,1.2,0),Co.add(K0),i.add(Co);const J0=e(0,K+.55);t(J0.x,J0.z,2.7,.7);const Ei=new Yt;Ei.position.set(.4,0,-4.6);const zl=13208212,j0=st(3.4,.5,1.1,zl);j0.position.y=.45,Ei.add(j0);const Q0=st(3.4,1.05,.3,zl);Q0.position.set(0,1.02,-.4),Ei.add(Q0),[-.82,.82].forEach(A=>{const b=st(1.5,.72,.2,14262438);b.position.set(A,1.02,-.24),b.rotation.x=-.06,Ei.add(b)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([A,b])=>{const B=st(.44,.44,.16,b);B.position.set(A,.86,-.1),B.rotation.z=.12*Math.sign(A),Ei.add(B)}),vt(12090243),[-.82,.82].forEach(A=>{const b=st(1.52,.16,1,14262438);b.position.set(A,.76,.02),Ei.add(b),[[0,.505],[0,-.505]].forEach(([,B])=>{const q=st(1.52,.018,.018,12090243);q.position.set(A,.845,.02+B),Ei.add(q)}),[-.76,.76].forEach(B=>{const q=st(.018,.018,1,12090243);q.position.set(A+B,.845,.02),Ei.add(q)})}),[-1,1].forEach(A=>{const b=st(.32,.74,1.1,zl);b.position.set(A*1.65,.7,0);const B=st(.38,.1,1.16,14262438);B.position.set(A*1.65,1.06,0),Ei.add(B),Ei.add(b);const q=st(.7,.18,.8,15255236);q.position.set(A*.75,.78,.05),Ei.add(q)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([A,b])=>{const B=st(.12,.2,.12,5914406);B.position.set(A,.1,b),Ei.add(B)}),i.add(Ei);const G2=(()=>{const A=document.createElement("canvas");A.width=384,A.height=256;const b=A.getContext("2d");b.fillStyle="#8a3a3a",b.fillRect(0,0,384,256),b.fillStyle="#2f5a6a",b.fillRect(0,0,384,26),b.fillRect(0,230,384,26),b.fillStyle="#d8b878",b.fillRect(0,26,384,5),b.fillRect(0,225,384,5);for(let q=0;q<5;q++){const et=44+q*74;b.beginPath(),b.moveTo(et,128),b.lineTo(et+26,92),b.lineTo(et+52,128),b.lineTo(et+26,164),b.closePath(),b.fill(),b.fillStyle="#8a3a3a",b.beginPath(),b.moveTo(et+13,128),b.lineTo(et+26,110),b.lineTo(et+39,128),b.lineTo(et+26,146),b.closePath(),b.fill(),b.fillStyle="#d8b878"}for(let q=0;q<2600;q++)b.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,b.fillRect(Math.random()*384,Math.random()*256,2,1);const B=new en(A);return B.colorSpace=we,B})(),tu=new g(new N(5.4,.05,3.6),new Zt({map:G2,roughness:.95}));tu.position.set(0,.245,-2.4),i.add(tu);const eu=new g(new N(5.52,.03,3.72),vt(7286575));eu.position.set(0,.225,-2.4),i.add(eu);const lc=vt(15524038);[[0,V-.19,V*2,.06],[0,-V+.19,V*2,.06]].forEach(([A,b,B,q])=>{const et=new g(new N(B,.14,q),lc);et.position.set(A,.24,b),i.add(et)}),[-1,1].forEach(A=>{const b=new g(new N(.06,.14,it-K-.4),lc);b.position.set(A*(V-.19),.24,oe),i.add(b)});const W2=vt(14272932);[-1,1].forEach(A=>{const b=new g(new N(.14,2.5,.6),W2);b.position.set(-V+.32,1.55,1.2+A*(cs/2+.28)),i.add(b)});const kl=new g(new nt(.035,.035,cs+1.5,8),vt(7031342));kl.rotation.x=Math.PI/2,kl.position.set(-V+.32,2.88,1.2),i.add(kl);const ar=new Yt;ar.position.set(0,0,-2.2);const nu=st(1.8,.08,.95,8017462);nu.position.y=.44,ar.add(nu),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([A,b])=>{const B=st(.08,.42,.08,5914406);B.position.set(A,.21,b),ar.add(B)});const Hl=st(.42,.05,.3,3829642);Hl.position.set(-.35,.5,.05),Hl.rotation.y=.2,ar.add(Hl);const iu=new g(new nt(.17,.1,.09,12),vt(13214812,{metalness:.6,roughness:.4}));iu.position.set(.4,.51,-.05),ar.add(iu),i.add(ar);const Vl=K+.9,su=m1(-V+.9,Vl,2.1);su.position.set(-V+.95,.2,Vl),i.add(su);const ou=new g(new nt(.42,.32,.62,12),vt(11036490));ou.position.set(-V+.95,.51,Vl),i.add(ou);const aa=new Yt;aa.position.set(V-.55,0,-3.2),[-1.4,0,1.4].forEach(A=>{const b=st(.35,2,.08,7031342);b.position.set(0,1,A),aa.add(b)}),[.6,1.2,1.8].forEach(A=>{const b=st(.42,.07,3,8018488);b.position.set(0,A,0),aa.add(b)}),[3829642,9058890,14203e3,4880962].forEach((A,b)=>{const B=st(.26,.3,.2,A);B.position.set(0,.78+b%2*.6,-1.2+b*.6),aa.add(B)}),i.add(aa);const ru=e(V-.55,-3.2);t(ru.x,ru.z,.5,3);const X2=8017203,ca=6045478,q2=(()=>{const A=document.createElement("canvas");A.width=256,A.height=256;const b=A.getContext("2d");b.fillStyle="#8a6238",b.fillRect(0,0,256,256);for(let q=0;q<90;q++){const et=Math.random()*256;b.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,b.lineWidth=.6+Math.random()*1.6,b.beginPath(),b.moveTo(0,et);for(let Tt=0;Tt<=256;Tt+=24)b.lineTo(Tt,et+Math.sin(Tt*.03+q)*2.4);b.stroke()}for(let q=0;q<5;q++){const et=Math.random()*256;b.strokeStyle="rgba(60,36,18,0.18)",b.lineWidth=2,b.beginPath(),b.moveTo(et,0);for(let Tt=0;Tt<=256;Tt+=24)b.lineTo(et+Math.sin(Tt*.04+q)*3,Tt);b.stroke()}const B=new en(A);return B.colorSpace=we,B.wrapS=B.wrapT=$e,B})(),Y2=new Zt({color:16777215,map:q2,roughness:.62}),di=new Yt;di.position.set(-V+1.1,0,1.2);const dc=new g(new N(1.18,.055,1.9),Y2);dc.position.y=.76,dc.castShadow=!0,dc.receiveShadow=!0,di.add(dc);const au=new g(new N(1.24,.03,1.96),vt(ca,{roughness:.7}));au.position.y=.727,di.add(au);const cu=st(.05,.11,1.86,ca);cu.position.set(.575,.665,0),di.add(cu),[-1,1].forEach(A=>{const b=st(1.14,.11,.05,ca);b.position.set(0,.665,A*.905),di.add(b)});const lu=st(.04,.15,.62,X2);lu.position.set(.6,.66,.34),di.add(lu);const du=new g(new qt(.016,12,10),vt(11569982,{metalness:.72,roughness:.3}));du.position.set(.635,.66,.34),di.add(du),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([A,b])=>{const B=st(.065,.7,.065,ca);B.position.set(A,.35,b),di.add(B);const q=st(.085,.05,.085,ca);q.position.set(A,.025,b),di.add(q)});const Gl=st(.24,.035,.32,9383724);Gl.position.set(-.05,.805,-.52),Gl.rotation.y=.18,di.add(Gl);const Wl=st(.22,.03,.3,3099243);Wl.position.set(-.03,.838,-.5),Wl.rotation.y=-.12,di.add(Wl);const hu=new g(new nt(.075,.09,.03,16),vt(11569982,{metalness:.7,roughness:.35}));hu.position.set(-.28,.8,.55),di.add(hu);const uu=new g(new nt(.012,.014,.34,10),vt(11569982,{metalness:.7,roughness:.35}));uu.position.set(-.28,.98,.55),di.add(uu);const Xl=new g(new An(.15,.16,18,1,!0),vt(3104082,{roughness:.8,side:Re}));Xl.position.set(-.28,1.2,.55),Xl.rotation.x=Math.PI,di.add(Xl),i.add(di);const fu=e(-V+1.1,1.2);t(fu.x,fu.z,1.3,2.1);const Po=new Yt;Po.position.set(-V+2.15,0,1.2),Po.rotation.y=-Math.PI/2;const pu=st(.44,.05,.42,7031342);pu.position.y=.45,Po.add(pu),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([A,b])=>{const B=st(.045,.45,.045,6045478);B.position.set(A,.225,b),Po.add(B)}),[-1,1].forEach(A=>{const b=st(.045,.55,.045,6045478);b.position.set(A*.19,.72,-.185),Po.add(b)}),[.86,1.02].forEach((A,b)=>{const B=st(.34,b===0?.09:.07,.03,7031342);B.position.set(0,A,-.185),Po.add(B)}),i.add(Po);const mu=e(-V+2.15,1.2);t(mu.x,mu.z,.6,.6);const Io=new Yt;Io.position.set(V-.66,0,1.9);const gu=11043663,_u=st(.08,2.2,1.7,7032624);_u.position.set(.21,1.1,0),Io.add(_u),[-1,1].forEach(A=>{const b=st(.5,2.2,.06,gu);b.position.set(0,1.1,A*.82),Io.add(b)}),[.04,2.16].forEach(A=>{const b=st(.5,.08,1.7,gu);b.position.set(0,A,0),Io.add(b)});const xu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let A=0;A<4;A++){const b=.42+A*.52,B=st(.46,.05,1.6,9399362);B.position.set(0,b,0),Io.add(B);let q=-.66,et=0;for(;q<.6;){const Tt=.26+(A*7+et*3)%5*.03,ie=.06+(A+et)%3*.02,ne=st(.26,Tt,ie,xu[(A*3+et)%xu.length]);ne.position.set(-.07,b+.03+Tt/2,q+ie/2),Io.add(ne),q+=ie+.02,et+=1}}i.add(Io);const wu=e(V-.66,1.9);t(wu.x,wu.z,.6,1.8);const Lo=new Yt;Lo.position.set(V-.95,.2,3.6);const vu=new g(new nt(.26,.19,.42,14),vt(11565650));vu.position.y=.21,Lo.add(vu);const yu=new g(new nt(.28,.27,.06,14),vt(10250821));yu.position.y=.42,Lo.add(yu);const Mu=new g(new nt(.24,.24,.04,12),vt(4863526));Mu.position.y=.43,Lo.add(Mu);const $2=[4156218,4880962,3498031],Z2=new qt(1,8,6);for(let A=0;A<16;A++){const b=A/16*Math.PI*2+A%3*.2,B=.55+A*7%10/10*.75,q=new g(Z2,vt($2[A%3]));q.scale.set(.1,.03,.19),q.position.set(Math.cos(b)*(.1+A*3%7/20),B,Math.sin(b)*(.1+A*5%7/20)),q.rotation.set(.5*Math.sin(b),-b,.35),q.castShadow=!0,Lo.add(q)}const Su=new g(new nt(.035,.05,.9,6),vt(5925690));Su.position.y=.85,Lo.add(Su),i.add(Lo);const Ks=new Yt;Ks.position.set(3.5,0,-1.4),Ks.rotation.y=-1.9;const bu=st(.95,.42,.9,3103338);bu.position.y=.46,Ks.add(bu);const ql=st(.95,.85,.22,3103338);ql.position.set(0,.92,-.36),ql.rotation.x=-.1,Ks.add(ql),[-1,1].forEach(A=>{const b=st(.18,.3,.9,3103338);b.position.set(A*.47,.66,0),Ks.add(b)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([A,b])=>{const B=st(.09,.26,.09,5914406);B.position.set(A,.13,b),Ks.add(B)});const Yl=st(.4,.4,.14,14203e3);Yl.position.set(.1,.78,-.18),Yl.rotation.z=.16,Ks.add(Yl),i.add(Ks);const Eu=e(3.5,-1.4);t(Eu.x,Eu.z,1,1);const cr=new Yt;cr.position.set(3.6,0,-2.6);const Tu=new g(new nt(.38,.38,.06,16),vt(8215096));Tu.position.y=.56,cr.add(Tu);const Au=new g(new nt(.06,.08,.56,10),vt(5914406));Au.position.y=.28,cr.add(Au);const Ru=new g(new nt(.26,.3,.05,12),vt(5914406));Ru.position.y=.03,cr.add(Ru);const Cu=new g(new nt(.07,.06,.11,10),vt(15261128));Cu.position.set(.12,.65,.05),cr.add(Cu),i.add(cr);const Pu=new g(new nt(.22,.28,.06,12),vt(12163672,{metalness:.25,roughness:.55}));Pu.position.set(2.9,.24,-4.9),i.add(Pu);const Iu=new g(new nt(.04,.04,1.5,8),vt(12163672,{metalness:.25,roughness:.55}));Iu.position.set(2.9,1,-4.9),i.add(Iu);const K2=vt(16179900,{side:Re,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Lu=new g(new nt(.27,.42,.36,24,1,!0),K2);Lu.position.set(2.9,1.85,-4.9),i.add(Lu);const $l=new g(new Rn(.27,.012,6,24),vt(12163672,{metalness:.25,roughness:.55}));$l.rotation.x=Math.PI/2,$l.position.set(2.9,2.03,-4.9),i.add($l);const Zl=new g(new Rn(.42,.012,6,28),vt(12163672,{metalness:.25,roughness:.55}));Zl.rotation.x=Math.PI/2,Zl.position.set(2.9,1.67,-4.9),i.add(Zl);const Du=new g(new qt(.07,10,8),new Zt({color:16774096,emissive:16764810,emissiveIntensity:.85}));Du.position.set(2.9,1.78,-4.9),i.add(Du);const Uu=new be(16763274,9,9,2);Uu.position.set(2.9,1.8,-4.9),i.add(Uu);const ls=new Yt,Kl=Y-.62;ls.position.set(0,Kl,-1.6);const hc=3813416,Nu=new g(new nt(.11,.14,.07,12),vt(hc));Nu.position.y=Y-.16-Kl,ls.add(Nu);const Fu=new g(new nt(.028,.028,.42,8),vt(hc));Fu.position.y=Y-.36-Kl,ls.add(Fu);const Ou=new g(new nt(.135,.115,.2,16),vt(hc));Ou.position.y=0,ls.add(Ou);const Bu=new g(new nt(.06,.1,.06,14),vt(hc));Bu.position.y=-.13,ls.add(Bu);for(let A=0;A<4;A++){const b=A/4*Math.PI*2,B=st(.24,.022,.05,4864556);B.position.set(Math.cos(b)*.2,-.04,Math.sin(b)*.2),B.rotation.y=-b,ls.add(B);const q=st(.86,.024,.2,8017462);q.position.set(Math.cos(b)*.66,-.04,Math.sin(b)*.66),q.rotation.y=-b,q.rotation.z=.08,ls.add(q)}const Jl=new g(new qt(.11,14,10),new Zt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));Jl.position.y=-.2,Jl.scale.set(1,.8,1),ls.add(Jl),i.add(ls);const jl=new be(16768176,19,13,2);jl.position.set(0,Y-.5,.5),i.add(jl);const zu=new g(new nt(.3,.22,.14,12),vt(3813416));zu.position.set(0,Y-.55,.5),i.add(zu);const la=vt(15260866,{roughness:.92});[-1,1].forEach(A=>{const b=new g(new N(.14,.16,it-K-.1),la);b.position.set(A*(V-.07),Y-.22,oe),i.add(b)}),[K+.07,it-.07].forEach(A=>{const b=new g(new N(V*2-.1,.16,.14),la);b.position.set(0,Y-.22,A),i.add(b)});const ku=new g(new nt(.42,.46,.06,20),la);ku.position.set(0,Y-.145,.5),i.add(ku);const Hu=(A,b,B)=>{const q=document.createElement("canvas");q.width=160,q.height=210;const et=q.getContext("2d"),Tt=et.createLinearGradient(0,0,0,150);Tt.addColorStop(0,A),Tt.addColorStop(1,b),et.fillStyle=Tt,et.fillRect(0,0,160,150),et.fillStyle="rgba(255,238,200,0.85)",et.beginPath(),et.arc(104,96,15,0,Math.PI*2),et.fill(),et.fillStyle=B,et.beginPath(),et.moveTo(0,150),et.bezierCurveTo(40,132,92,156,160,138),et.lineTo(160,210),et.lineTo(0,210),et.closePath(),et.fill(),et.fillStyle="rgba(60,40,24,0.55)",et.beginPath(),et.moveTo(0,168),et.bezierCurveTo(50,158,100,178,160,164),et.lineTo(160,210),et.lineTo(0,210),et.closePath(),et.fill(),et.strokeStyle="rgba(48,32,20,0.8)",et.lineWidth=3,et.beginPath(),et.moveTo(44,168),et.quadraticCurveTo(40,140,46,122),et.stroke(),et.lineWidth=2;for(let ne=0;ne<6;ne++){const kt=-.35-ne*.42;et.beginPath(),et.moveTo(46,122),et.quadraticCurveTo(46+Math.cos(kt)*16,122+Math.sin(kt)*16,46+Math.cos(kt)*26,122+Math.sin(kt)*26+7),et.stroke()}const ie=new en(q);return ie.colorSpace=we,ie};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([A,b,B,q,et])=>{const Tt=.9*b,ie=1.18*b,ne=new g(new N(Tt,ie,.06),vt(11569982,{metalness:.45,roughness:.45}));ne.position.set(A,2.12,K+.21),i.add(ne);const kt=new g(new Se(Tt-.14,ie-.14),new Zt({map:Hu(B,q,et),roughness:.9}));kt.position.set(A,2.12,K+.245),i.add(kt)});const As=7,ds=K-As,On=(K+ds)/2,Ql=new g(new N(V*2,.2,As),new Zt({map:Vt,roughness:.72}));Ql.position.set(0,.1,On),Ql.receiveShadow=!0,i.add(Ql);const Vu=new g(new N(V*2+.4,.24,As),new Zt({map:jt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Vu.position.set(0,Y,On),i.add(Vu);const da=Y+.15,Js=1.05;[-1,1].forEach(A=>{if(A<0){const B=new g(new N(Mt,da,As),xe);B.position.set(A*V,da/2,On),B.receiveShadow=!0,i.add(B);const q=new g(new N(Mt,Js,As),xe);q.position.set(A*V,da+Js/2,On),q.receiveShadow=!0,i.add(q)}else{const B=new g(new N(Mt,ht,As),xe);B.position.set(A*V,ht/2,On),B.receiveShadow=!0,i.add(B)}const b=e(A*V,On);t(b.x,b.z,Mt+.1,As)});const td=new g(new N(V-.6,ht,Mt),xe);td.position.set((.6+V)/2,ht/2,ds),td.receiveShadow=!0,i.add(td);const ed=new g(new N(V+.6,da+Js,Mt),xe);ed.position.set((-V+.6)/2,(da+Js)/2,ds),ed.receiveShadow=!0,i.add(ed);const Gu=e(0,ds);if(t(Gu.x,Gu.z,V*2,Mt+.1),[[0,K-.19,V*2,.06],[0,ds+.19,V*2,.06]].forEach(([A,b,B,q])=>{const et=new g(new N(B,.14,q),lc);et.position.set(A,.07,b),i.add(et)}),[-1,1].forEach(A=>{const b=new g(new N(.06,.14,As),lc);b.position.set(A*(V-.19),.07,On),i.add(b)}),n){const A=e(-V,ds),b=e(V,K);n(Math.min(A.x,b.x),Math.max(A.x,b.x),Math.min(A.z,b.z),Math.max(A.z,b.z),3.9)}const Wu=7031342,zi=new Yt;zi.position.set(-4.4,0,On-.6);const Xu=st(2,.34,2.3,Wu);Xu.position.y=.2,zi.add(Xu);const qu=st(2.14,1.05,.12,Wu);qu.position.set(0,.75,-1.16),zi.add(qu);const Yu=st(1.9,.24,2.16,15919832);Yu.position.y=.48,zi.add(Yu);const $u=st(2.02,.2,1.62,13208163);$u.position.set(0,.62,.34),zi.add($u);const Zu=st(2.02,.3,.06,12089941);Zu.position.set(0,.52,1.16),zi.add(Zu);const Ku=st(1.98,.1,.34,16249316);Ku.position.set(0,.73,-.5),zi.add(Ku);const Ju=st(2.04,.08,.5,3104090);Ju.position.set(0,.73,.86),zi.add(Ju),[-.46,.46].forEach(A=>{const b=st(.8,.22,.44,16249316);b.position.set(A,.74,-.92),b.rotation.x=-.3,zi.add(b)});const nd=st(.52,.3,.14,11891279);nd.position.set(.02,.79,-.62),nd.rotation.x=-.22,zi.add(nd),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([A,b])=>{const B=st(.12,.2,.12,4862496);B.position.set(A,.1,b),zi.add(B)}),i.add(zi);const ju=e(-4.4,On-.6);t(ju.x,ju.z,2.1,2.4);const J2=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([A,b])=>{const B=st(.48,.52,.42,J2);B.position.set(A,.26,b),i.add(B);const q=new g(new qt(.025,8,6),vt(12163672,{metalness:.3,roughness:.5}));q.position.set(A,.34,b+.22),i.add(q);const et=new g(new nt(.09,.11,.04,12),vt(12163672,{metalness:.3,roughness:.5}));et.position.set(A,.54,b),i.add(et);const Tt=new g(new nt(.018,.018,.26,8),vt(12163672,{metalness:.3,roughness:.5}));Tt.position.set(A,.68,b),i.add(Tt);const ie=new g(new nt(.13,.17,.18,16,1,!0),vt(16179900,{side:Re,emissive:16757575,emissiveIntensity:.25,roughness:.95}));ie.position.set(A,.86,b),i.add(ie);const ne=e(A,b);t(ne.x,ne.z,.5,.45)});const lr=new Yt;lr.position.set(-V+.42,0,On-1.6);const Qu=st(.72,2.3,2.2,9069112);Qu.position.y=1.15,lr.add(Qu),[-.54,.54].forEach(A=>{const b=st(.06,2.14,1,10252352);b.position.set(.38,1.15,A),lr.add(b);const B=new g(new nt(.016,.016,.16,8),vt(12163672,{metalness:.5,roughness:.4}));B.position.set(.44,1.15,A+(A<0?.42:-.42)),lr.add(B)});const tf=st(.8,.06,2.26,8017203);tf.position.y=2.33,lr.add(tf),i.add(lr);const ef=e(-V+.42,On-1.6);t(ef.x,ef.z,.8,2.3);const nf=new g(new N(3.4,.03,3),new Zt({color:9067082,roughness:.95}));nf.position.set(-4.4,.225,On-.4),i.add(nf);const sf=st(1.5,.36,.46,7031342);sf.position.set(-4.4,.34,On+1.15),i.add(sf);const of=new be(16768176,13,11,2);of.position.set(-4.4,Y-.6,On-.4),i.add(of);const rf=new g(new nt(.02,.02,.5,6),vt(3813416));rf.position.set(-4.4,Y-.3,On-.4),i.add(rf);const af=new g(new nt(.24,.3,.26,18,1,!0),vt(16179900,{side:Re,emissive:16757575,emissiveIntensity:.3,roughness:.95}));af.position.set(-4.4,Y-.62,On-.4),i.add(af),[-1,1].forEach(A=>{const b=new g(new N(.14,.16,As-.1),la);b.position.set(A*(V-.07),Y-.22,On),i.add(b)}),[ds+.07,K-.07].forEach(A=>{const b=new g(new N(V*2-.1,.16,.14),la);b.position.set(0,Y-.22,A),i.add(b)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([A,b,B,q,et])=>{const Tt=.9*b,ie=1.18*b,ne=new g(new N(Tt,ie,.06),vt(11569982,{metalness:.45,roughness:.45}));ne.position.set(A,2.05,ds+.21),i.add(ne);const kt=new g(new Se(Tt-.14,ie-.14),new Zt({map:Hu(B,q,et),roughness:.9}));kt.position.set(A,2.05,ds+.245),i.add(kt)});const dr=.6,hr=V,cf=ds,lf=K,hs=(dr+hr)/2,je=(cf+lf)/2,ha=je-.2,ua=1.15;{const A=ha-ua/2,b=ha+ua/2;for(const[Tt,ie]of[[cf,A],[b,lf]]){const ne=ie-Tt,kt=new g(new N(Mt,ht,ne),xe);kt.position.set(dr,ht/2,(Tt+ie)/2),kt.receiveShadow=!0,i.add(kt);const he=e(dr,(Tt+ie)/2);t(he.x,he.z,Mt+.1,ne)}const B=new g(new N(Mt,ht-2.3,ua),xe);B.position.set(dr,(ht+2.3)/2,ha),B.receiveShadow=!0,i.add(B);const q=vt(13349261,{roughness:.95});[-1,1].forEach(Tt=>{const ie=new g(new N(Mt+.04,2.3,.05),q);ie.position.set(dr,1.15,ha+Tt*(ua/2-.025)),i.add(ie)});const et=new g(new N(Mt+.04,.05,ua),q);et.position.set(dr,2.275,ha),i.add(et)}const df=vt(8215100,{roughness:.7}),j2=vt(14275268,{roughness:.5}),Q2=vt(15393750,{roughness:.45}),Ti=hr-.35,id=new g(new N(.6,.82,4.4),df);id.position.set(Ti,.41,je-.3),id.castShadow=!0,i.add(id);const sd=new g(new N(.66,.06,4.5),j2);sd.position.set(Ti,.85,je-.3),sd.receiveShadow=!0,i.add(sd);const hf=new g(new N(.04,.55,4.4),Q2);hf.position.set(hr-.08,1.16,je-.3),i.add(hf);{const A=e(Ti,je-.3);t(A.x,A.z,.7,4.5)}for(let A=0;A<5;A++){const b=je-2.4+A*.9,B=new g(new N(.03,.72,.8),vt(9069892,{roughness:.6}));B.position.set(Ti-.31,.43,b),i.add(B);const q=new g(new N(.03,.03,.12),vt(4011568,{metalness:.5,roughness:.4}));q.position.set(Ti-.34,.62,b+.3),i.add(q)}const uf=new g(new N(.42,.04,.5),vt(12172994,{metalness:.6,roughness:.35}));uf.position.set(Ti,.83,je-1.5),i.add(uf);const ff=new g(new nt(.018,.018,.26,8),vt(13225682,{metalness:.7,roughness:.3}));ff.position.set(hr-.2,.98,je-1.5),i.add(ff);const pf=new g(new N(.55,.04,.55),vt(3025962,{roughness:.4}));pf.position.set(Ti,.88,je+.7),i.add(pf);for(const[A,b]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const B=new g(new nt(.075,.075,.015,12),vt(1776153,{roughness:.5}));B.position.set(Ti+A,.905,je+.7+b),i.add(B)}const mf=new g(new N(.5,.16,.62),vt(13159632,{metalness:.5,roughness:.4}));mf.position.set(Ti,1.9,je+.7),i.add(mf);const gf=new g(new N(.24,.55,.24),vt(13159632,{metalness:.5,roughness:.4}));gf.position.set(Ti,2.25,je+.7),i.add(gf);const od=new g(new N(.34,.72,1.9),df);od.position.set(hr-.2,1.85,je-1.9),od.castShadow=!0,i.add(od);for(let A=0;A<2;A++){const b=new g(new N(.03,.62,.9),vt(9069892,{roughness:.6}));b.position.set(hr-.38,1.85,je-2.35+A*.92),i.add(b)}const rd=new g(new N(.72,1.75,.72),vt(14673126,{roughness:.35,metalness:.25}));rd.position.set(Ti,.88,je+1.35),rd.castShadow=!0,i.add(rd);const _f=new g(new N(.74,.02,.74),vt(11120820,{metalness:.4,roughness:.4}));_f.position.set(Ti,1.12,je+1.35),i.add(_f);{const A=e(Ti,je+1.35);t(A.x,A.z,.8,.8)}const ad=new g(new N(1.05,.06,.85),vt(9135168,{roughness:.55}));ad.position.set(hs-.5,.74,je-.2),ad.castShadow=!0,i.add(ad);for(const[A,b]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const B=new g(new N(.06,.72,.06),vt(7294771,{roughness:.6}));B.position.set(hs-.5+A,.36,je-.2+b),i.add(B)}{const A=e(hs-.5,je-.2);t(A.x,A.z,1.1,.9)}[-1,1].forEach(A=>{const b=new g(new N(.42,.05,.42),vt(10122576,{roughness:.6}));b.position.set(hs-.5,.45,je-.2+A*.72),i.add(b);const B=new g(new N(.42,.45,.05),vt(10122576,{roughness:.6}));B.position.set(hs-.5,.68,je-.2+A*.93),i.add(B),[-1,1].forEach(q=>{const et=new g(new N(.04,.44,.04),vt(7294771,{roughness:.6}));et.position.set(hs-.5+q*.18,.22,je-.2+A*.72),i.add(et)})}),[-.55,.35].forEach(A=>{const b=new g(new nt(.008,.008,.5,6),vt(2827808));b.position.set(hs-.5+A,Y-.35,je-.2),i.add(b);const B=new g(new An(.14,.16,12,1,!0),vt(12083514,{roughness:.6,side:Re}));B.position.set(hs-.5+A,Y-.62,je-.2),i.add(B);const q=new g(new qt(.045,10,8),new Zt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));q.position.set(hs-.5+A,Y-.68,je-.2),i.add(q)});const xf=new be(16768176,10,8,2);xf.position.set(hs-.3,Y-.75,je-.2),i.add(xf);const Do=-2.6,fa=.6,us=-9.8,ur=-7,cd=(Do+fa)/2,pa=(us+ur)/2,ld=15002087,wf=f1(6,6,"rgb(226,232,230)","#b9c2c0",8);wf.repeat.set((fa-Do)/1.2,(ur-us)/1.2);const dd=new g(new N(fa-Do,.02,ur-us),new Zt({map:wf,roughness:.55}));dd.position.set(cd,.215,pa),dd.receiveShadow=!0,i.add(dd);const vf=st(.1,Y,ur-us,ld);vf.position.set(Do-.05,Y/2,pa),i.add(vf);const uc=.9,fc=-.6;[[Do,fc-uc/2],[fc+uc/2,fa]].forEach(([A,b])=>{const B=st(b-A,Y,.1,ld);B.position.set((A+b)/2,Y/2,us-.05),i.add(B);const q=e((A+b)/2,us-.05);t(q.x,q.z,b-A,.2)});const yf=st(uc,Y-2.1,.1,ld);yf.position.set(fc,2.1+(Y-2.1)/2,us-.05),i.add(yf),[-1,1].forEach(A=>{const b=st(.07,2.1,.15,15262422);b.position.set(fc+A*(uc/2),1.05,us-.05),i.add(b)});const Mf=e(Do-.05,pa);t(Mf.x,Mf.z,.2,ur-us),n(Do,fa,us,ur,Y);const hd=16250867,Sf=st(.26,.36,.4,hd);Sf.position.set(.36,.3,-8.9),i.add(Sf);const bf=st(.36,.14,.44,hd);bf.position.set(.34,.47,-8.9),i.add(bf);const Ef=st(.4,.05,.46,16777215);Ef.position.set(.34,.56,-8.9),i.add(Ef);const Tf=st(.16,.52,.42,hd);Tf.position.set(.52,.62,-8.9),i.add(Tf);const Af=st(.2,.04,.44,15526628);Af.position.set(.52,.9,-8.9),i.add(Af);const Rf=st(.62,.48,.42,9069112);Rf.position.set(-1.9,.52,-9.55),i.add(Rf);const Cf=st(.68,.06,.46,15921386);Cf.position.set(-1.9,.79,-9.55),i.add(Cf);const Pf=st(.44,.1,.3,16777215);Pf.position.set(-1.9,.87,-9.55),i.add(Pf);const If=new g(new nt(.022,.022,.22,10),vt(13159630,{metalness:.8,roughness:.25}));If.position.set(-1.9,1,-9.72),i.add(If);const Lf=st(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Lf.position.set(-1.9,1.11,-9.64),i.add(Lf);const Df=st(.62,.82,.04,14149354,{metalness:.9,roughness:.08});Df.position.set(-1.9,1.78,-9.76),i.add(Df);const Uf=st(.7,.9,.03,12559484);Uf.position.set(-1.9,1.78,-9.79),i.add(Uf);const Nf=st(1.1,.08,1,15659762);Nf.position.set(-2.05,.18,-7.5),i.add(Nf);const Ff=st(.03,1.9,1,13360352);Ff.position.set(-2.56,1.35,-7.5),i.add(Ff);const Of=new g(new N(.04,1.9,1),oa);Of.position.set(-1.5,1.15,-7.5),i.add(Of);const Bf=new g(new N(1.1,1.9,.04),oa);Bf.position.set(-2.05,1.15,-8),i.add(Bf);const zf=st(.3,.04,.04,13159630,{metalness:.8,roughness:.25});zf.position.set(-2.42,2.1,-7.5),i.add(zf);const kf=new g(new nt(.09,.07,.06,14),vt(13159630,{metalness:.8,roughness:.25}));kf.position.set(-2.28,2.06,-7.5),i.add(kf);const ud=new g(new nt(.018,.018,.6,8),vt(13159630,{metalness:.8,roughness:.25}));ud.rotation.x=Math.PI/2,ud.position.set(-2.5,1.35,-8.9),i.add(ud),[10467504,14205864].forEach((A,b)=>{const B=st(.08,.5,.22,A);B.position.set(-2.5,1.1,-8.72-b*.26),i.add(B)});const Hf=new g(new nt(.22,.22,.05,16),vt(16643810,{emissive:16773840,emissiveIntensity:.5}));Hf.position.set(cd,Y-.04,pa),i.add(Hf);const Vf=new be(15397631,7,6,2);Vf.position.set(cd,Y-.35,pa),i.add(Vf),q0(1,On+2,2.2,1.5,1.95),q0(-1,je+2.65,1.4,1.4,1.95);const We=Y+.15,Rs=9.05,Gf=7031342,fd=14,pd=(We-.2)/fd,md=(Ce-Ge)/fd;for(let A=0;A<fd;A++){const b=Ce-md*(A+.5),B=.2+pd*(A+1),q=st(1.5,.06,md+.04,Gf);q.position.set(Ee+.75,B,b),i.add(q);const et=st(1.5,pd,.04,5913894);et.position.set(Ee+.75,B-pd/2,b+md/2),i.add(et)}const gd=st(.08,.22,Ce-Ge,5913894);gd.position.set(Ee+.04,We/2+.1,(Ce+Ge)/2),gd.rotation.x=0,i.add(gd);for(let A=0;A<=4;A++){const b=A/4,B=Ce-(Ce-Ge)*b,q=.2+(We-.2)*b,et=st(.05,.95,.05,Gf);et.position.set(Ee+1.46,q+.5,B),i.add(et)}const _d=st(.05,.05,Math.hypot(Ce-Ge,We-.2),9069112);_d.position.set(Ee+1.46,We/2+.95,(Ce+Ge)/2),_d.rotation.x=Math.atan2(We-.2,Ce-Ge),i.add(_d);const xd=st(V*2,.3,7,13216124);xd.position.set(0,We-.15,-10.5),xd.receiveShadow=!0,i.add(xd);const Wf=st(2,.3,.9,13216124);Wf.position.set(Ee+.75,We-.15,-6.75),i.add(Wf),n(-V,V,-14,-7,Rs);const hi=.6,Cs=V,ma=-14,wd=-7,pc=15260868,Xf=st(Cs-7.5,Rs-We,.12,pc);Xf.position.set((7.5+Cs)/2,(We+Rs)/2,wd),i.add(Xf);const qf=st(6.5-hi,Rs-We,.12,pc);qf.position.set((hi+6.5)/2,(We+Rs)/2,wd),i.add(qf);const Yf=st(1,Rs-7,.12,pc);Yf.position.set(7,7+(Rs-7)/2,wd),i.add(Yf);const $f=st(.12,Rs-We,7,pc);$f.position.set(hi,(We+Rs)/2,-10.5),i.add($f);const Zf=new g(new N(Cs-hi,.06,7),new Zt({map:Vt,roughness:.75}));Zf.position.set((hi+Cs)/2,We+.03,-10.5),i.add(Zf);const ga=1.9,_a=1.5,xa=6,Kf=new g(new Se(ga,_a),new Bt({map:Ol}));Kf.position.set((hi+Cs)/2+.6,xa,ma+.22),i.add(Kf);const Jf=new g(new N(ga,_a,.05),oa);Jf.position.set((hi+Cs)/2+.6,xa,ma+.26),i.add(Jf),[[-1,0],[1,0]].forEach(([A])=>{const b=st(.1,_a+.2,.12,12559484);b.position.set((hi+Cs)/2+.6+A*(ga/2+.05),xa,ma+.3),i.add(b)}),[[0,-1],[0,1]].forEach(([,A])=>{const b=st(ga+.3,.1,.12,12559484);b.position.set((hi+Cs)/2+.6,xa+A*(_a/2+.05),ma+.3),i.add(b)});const jf=st(ga+.3,.08,.26,15919314);jf.position.set((hi+Cs)/2+.6,xa-_a/2-.05,ma+.32),i.add(jf);const Ue=new Yt;Ue.position.y=We+.06,i.add(Ue);const Uo=new Yt;Uo.position.set(6.4,0,-12.6);const Qf=st(1.25,.3,2.1,9069112);Qf.position.y=.18,Uo.add(Qf);const tp=st(1.15,.22,1.98,16249316);tp.position.y=.44,Uo.add(tp);const ep=st(1.2,.14,1.5,14196904);ep.position.set(0,.55,.2),Uo.add(ep);const vd=st(.7,.16,.36,16644334);vd.position.set(0,.6,-.78),vd.rotation.x=-.25,Uo.add(vd);const np=st(1.35,.9,.1,9069112);np.position.set(0,.6,-1.05),Uo.add(np),Ue.add(Uo);const ip=st(1.5,.06,.6,8017203);ip.position.set(2,.75,-13.55),Ue.add(ip),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([A,b])=>{const B=st(.07,.72,.07,5913894);B.position.set(2+A,.38,-13.55+b),Ue.add(B)});const sp=st(.46,.06,.46,10252352);sp.position.set(2,.46,-12.9),Ue.add(sp);const op=st(.46,.5,.06,10252352);op.position.set(2,.72,-12.68),Ue.add(op);const rp=st(1.1,2,.6,10252352);rp.position.set(1.3,1,-7.6),Ue.add(rp);const ap=st(2.4,.03,1.8,12160378);ap.position.set(4.4,.03,-10.6),Ue.add(ap);const yd=st(.6,.14,.32,15984342);yd.position.set(.1,.58,-.72),yd.rotation.x=-.22,Ue.add(yd);const cp=st(1.24,.1,.42,3104090);cp.position.set(6.4,.62,-11.75),Ue.add(cp);const lp=st(1.28,.12,2.12,8017203);lp.position.set(6.4,.09,-12.6),Ue.add(lp);const dp=st(.44,.5,.44,9069112);dp.position.set(7.6,.25,-11.9),Ue.add(dp);const hp=new g(new nt(.06,.08,.2,10),vt(12559484,{metalness:.3,roughness:.5}));hp.position.set(7.6,.6,-11.9),Ue.add(hp);const up=new g(new nt(.13,.16,.18,14,1,!0),vt(16179900,{side:Re,emissive:16764820,emissiveIntensity:.55}));up.position.set(7.6,.8,-11.9),Ue.add(up),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([A,b])=>{const B=st(.045,.44,.045,5913894);B.position.set(2+A,.22,-12.9+b),Ue.add(B)});const fp=new g(new nt(.07,.09,.05,12),vt(3104090));fp.position.set(1.45,.8,-13.6),Ue.add(fp);const pp=new g(new nt(.018,.018,.42,8),vt(3104090));pp.position.set(1.45,1,-13.6),Ue.add(pp);const Md=new g(new An(.12,.16,12,1,!0),vt(3104090,{side:Re}));Md.position.set(1.45,1.2,-13.55),Md.rotation.x=.5,Ue.add(Md),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([A,b],B)=>{const q=st(.24,.045,.17,A);q.position.set(2.35,.79+b+B*.045,-13.62),Ue.add(q)});const mp=new g(new nt(.045,.04,.11,10),vt(12601404));mp.position.set(2.62,.83,-13.45),Ue.add(mp);const Sd=st(.22,.02,.28,15919314);Sd.position.set(1.95,.79,-13.35),Sd.rotation.y=.2,Ue.add(Sd),[-1,1].forEach(A=>{const b=st(.52,1.9,.03,9069112);b.position.set(1.3+A*.28,1,-7.6+.31),Ue.add(b);const B=new g(new qt(.035,8,6),vt(12163672,{metalness:.3,roughness:.5}));B.position.set(1.3+A*.06,1,-7.6+.35),Ue.add(B)});const gp=st(.22,.04,1.3,9069112);gp.position.set(.74,1.5,-10.4),Ue.add(gp);const _p=st(.22,.04,1.3,9069112);_p.position.set(.74,2.05,-10.4),Ue.add(_p),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((A,b)=>{const B=.2+b%3*.05,q=st(.16,B,.055,A);q.position.set(.74,1.52+B/2,-10.95+b*.16),Ue.add(q)}),[4020843,9259580,13216124].forEach((A,b)=>{const B=st(.15,.18,.05,A);B.position.set(.74,2.07+.09,-10.2+b*.15),Ue.add(B)});const xp=st(.03,.82,.62,15919314);xp.position.set(.68,2.5,-8.9),Ue.add(xp);const wp=st(.02,.62,.44,12601404);wp.position.set(.7,2.5,-8.9),Ue.add(wp),[-1,1].forEach(A=>{const b=st(.34,1.9,.06,15919314);b.position.set(5.4+A*1.02,5.9,-13.72),Ue.add(b)});const vp=st(2.7,.05,.05,5913894);vp.position.set(5.4,6.88,-13.72),Ue.add(vp);const yp=new g(new nt(.2,.17,.26,12),vt(11896666,{roughness:.98}));yp.position.set(2.4,.13,-7.9),Ue.add(yp);const Mp=new be(16770752,9,8,2);Mp.position.set(4.4,7.9,-10.5),i.add(Mp);const Sp=new g(new nt(.22,.28,.24,16,1,!0),vt(16179900,{side:Re,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Sp.position.set(4.4,8.05,-10.5),i.add(Sp);const bp=new g(new nt(.015,.015,.9,6),vt(3813416));bp.position.set(4.4,8.6,-10.5),i.add(bp);const Ep=f1(7,7,"rgb(206,168,124)","#9c7a52",12);Ep.repeat.set((hi-$t)/2.1,(de-ee)/2.1);const bd=new g(new N(hi-$t-.1,.04,de-ee-.1),new Zt({map:Ep,roughness:.8}));bd.position.set(($t+hi)/2,We+.02,(ee+de)/2),bd.receiveShadow=!0,i.add(bd);const Tp=(A,b,B,q)=>{const et=st(A,.08,b,15259828);et.position.set(B,We+Js+.04,q),i.add(et)};Tp(.5,de-ee,$t+.08,(ee+de)/2),Tp(hi-$t,.5,($t+hi)/2,ee+.08),[[-5.6,-9],[-4.4,-9]].forEach(([A,b])=>{const B=st(.6,.08,.6,10252352);B.position.set(A,We+.46,b),i.add(B);const q=st(.52,.06,.52,9259580);q.position.set(A,We+.52,b),i.add(q);const et=st(.6,.5,.07,10252352);et.position.set(A,We+.72,b-.3),i.add(et),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([Tt,ie])=>{const ne=st(.05,.46,.05,5913894);ne.position.set(A+Tt,We+.23,b+ie),i.add(ne)})});const Ap=new g(new nt(.34,.34,.05,18),vt(10252352));Ap.position.set(-5,We+.56,-9.9),i.add(Ap);const Rp=new g(new nt(.05,.09,.55,10),vt(5913894));Rp.position.set(-5,We+.28,-9.9),i.add(Rp);const Cp=new g(new nt(.05,.04,.09,12),vt(15919314));Cp.position.set(-4.9,We+.63,-9.85),i.add(Cp);const Pp=new g(new nt(.3,.23,.44,14),vt(11891279));Pp.position.set(-7,We+.22,-13.2),i.add(Pp);const Ip=new g(new nt(.045,.06,.7,8),vt(7031342));Ip.position.set(-7,We+.78,-13.2),i.add(Ip);for(let A=0;A<7;A++){const b=A*.9,B=st(.46,.05,.16,5208646);B.position.set(-7+Math.cos(b)*.2,We+1.06+A%3*.12,-13.2+Math.sin(b)*.2),B.rotation.y=b,B.rotation.z=.35,i.add(B)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([A,b])=>{const B=new g(new nt(.15,.11,.24,12),vt(11891279));B.position.set(A,We+Js+.12,b),i.add(B);const q=new g(new qt(.18,10,8),vt(5208646));q.position.set(A,We+Js+.34,b),i.add(q);for(let et=0;et<4;et++){const Tt=new g(new qt(.045,6,5),vt(12601404));Tt.position.set(A+Math.cos(et*1.6)*.12,We+Js+.4+et%2*.06,b+Math.sin(et*1.6)*.12),i.add(Tt)}});const mc=(Et.x0+Et.x1)/2,fs=it-.1,tg=(()=>{const A=document.createElement("canvas");A.width=128,A.height=256;const b=A.getContext("2d");b.fillStyle="#8d4a3c",b.fillRect(0,0,128,256);for(let q=0;q<256;q+=32)b.fillStyle="rgba(232,214,180,0.85)",b.fillRect(10,q+6,108,5),b.fillStyle="rgba(46,74,72,0.8)",b.fillRect(10,q+17,108,4);b.strokeStyle="rgba(240,226,196,0.9)",b.lineWidth=5,b.strokeRect(6,6,116,244);const B=new en(A);return B.colorSpace=we,B})(),Lp=new g(new N(1.6,.05,3.4),new Zt({map:tg,roughness:.96}));Lp.position.set(mc,.245,fs-1.9),i.add(Lp);const js=-V+.42,ps=fs-3.3,Dp=st(.4,.07,1.7,8215096);Dp.position.set(js,.86,ps),i.add(Dp),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([A,b])=>{const B=st(.07,.83,.07,5913894);B.position.set(js+A*.14,.415,ps+b),i.add(B)});const Up=st(.34,.05,1.5,8215096);Up.position.set(js,.3,ps),i.add(Up);const Np=new g(new nt(.19,.16,.24,12),vt(11896666,{roughness:.98}));Np.position.set(js,.45,ps-.45),i.add(Np);const Fp=new g(new qt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),vt(10465448,{roughness:.4}));Fp.position.set(js,.97,ps+.5),i.add(Fp);const Op=new g(new nt(.08,.11,.3,12),vt(12559484,{metalness:.3,roughness:.5}));Op.position.set(js,1.05,ps-.3),i.add(Op);const Bp=new g(new nt(.17,.21,.24,14,1,!0),vt(15918278,{side:Re,emissive:16767392,emissiveIntensity:.25}));Bp.position.set(js,1.32,ps-.3),i.add(Bp);const zp=e(js,ps);t(zp.x,zp.z,.5,1.8);const kp=st(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});kp.position.set(-V+.2,1.85,ps),i.add(kp);const Hp=st(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});Hp.position.set(-V+.18,1.85,ps),i.add(Hp);const gc=Et.x1+1,Vp=st(1.2,.09,.4,10252352);Vp.position.set(gc,.44,fs-.28),i.add(Vp),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([A,b])=>{const B=st(.07,.42,.07,5913894);B.position.set(gc+A,.21,fs-.28+b*.13),i.add(B)}),[[-.22,7031342],[.16,7031342]].forEach(([A,b])=>{const B=st(.12,.03,.3,b);B.position.set(gc+A,.24,fs-.3),i.add(B)});const Gp=e(gc,fs-.28);t(Gp.x,Gp.z,1.3,.5);const wa=-V+.6,va=fs-.7,Wp=new g(new nt(.055,.065,1.78,10),vt(4862240));Wp.position.set(wa,.89,va),i.add(Wp);const Xp=new g(new nt(.22,.24,.05,14),vt(4862240));Xp.position.set(wa,.03,va),i.add(Xp);for(let A=0;A<4;A++){const b=A/4*Math.PI*2,B=st(.07,.07,.3,4862240);B.position.set(wa+Math.cos(b)*.13,1.62,va+Math.sin(b)*.13),B.rotation.y=-b,i.add(B)}const qp=st(.16,.72,.05,9259580);qp.position.set(wa+.24,1.28,va+.04),i.add(qp);const Yp=e(wa,va);t(Yp.x,Yp.z,.5,.5);const $p=new be(16766882,16,9,2);$p.position.set(mc,Y-.7,fs-1.7),i.add($p);const Zp=new g(new nt(.014,.014,.55,6),vt(3813416));Zp.position.set(mc,Y-.28,fs-1.7),i.add(Zp);const Kp=new g(new nt(.13,.2,.2,14,1,!0),vt(15918278,{side:Re,emissive:16767392,emissiveIntensity:.5}));Kp.position.set(mc,Y-.62,fs-1.7),i.add(Kp),i.updateMatrixWorld(!0);const eg=new Fe().copy(i.matrixWorld).invert(),ya=new Map,Jp=[];i.traverse(A=>{if(!A.isMesh||!A.geometry||A.userData.keepMesh)return;const b=A.material;if(!b||Array.isArray(b)||b.map||b.transparent||b.uniforms||!A.geometry.getAttribute("uv")||!A.geometry.getAttribute("normal"))return;ya.has(b.uuid)||ya.set(b.uuid,{mat:b,geos:[],meshes:[]});const B=A.geometry.clone();B.applyMatrix4(new Fe().multiplyMatrices(eg,A.matrixWorld)),ya.get(b.uuid).geos.push(B),ya.get(b.uuid).meshes.push(A)});let jp=0;return ya.forEach(({mat:A,geos:b,meshes:B})=>{if(b.length<2){b.forEach(Tt=>Tt.dispose());return}const q=Ml(b,!1);if(b.forEach(Tt=>Tt.dispose()),!q)return;const et=new g(q,A);et.castShadow=!0,et.receiveShadow=!0,i.add(et),jp+=B.length,B.forEach(Tt=>Jp.push(Tt))}),Jp.forEach(A=>{A.parent&&A.parent.remove(A)}),i.userData.mergedFrom=jp,{fan:ls,roomLight:jl}}const _i=new Map,g1='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function ac(i,t){const e=new en(i);return e.colorSpace=we,e.anisotropy=4,t&&(e.wrapS=e.wrapT=$e,e.repeat.set(t[0],t[1])),e}function A2(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(_i.has(a))return _i.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${g1}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${g1}`;l.fillText(i,e/2,n/2+n*.04);const u=ac(c);return _i.set(a,u),u}function VS(){const i="sand";if(_i.has(i))return _i.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=ac(t,[40,40]);return _i.set(i,n),n}function _1(){const i="stone";if(_i.has(i))return _i.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=ac(t,[1,1]);return n.wrapS=n.wrapT=$e,_i.set(i,n),n}function x1(i="plain"){const t=`sidewin-${i}`;if(_i.has(t))return _i.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,x=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=ac(s);return _i.set(t,h),h}function fh(){const i="plaster";if(_i.has(i))return _i.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=ac(e,[1,1]);return o.wrapS=o.wrapT=$e,_i.set(i,o),o}const GS={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},WS={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},w1=1,cl=.15,Yo=.22,Zc=.8/(1-cl-Yo),Wo=3.8,v1=3.1,y1=3,M1={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},XS={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},S1=.46,qS=.86,YS=new ec;let ll=0,O0;const $S=new Promise(i=>{O0=i});function Oa(i,t){ll+=1;const e=YS.load(i,()=>{ll-=1,t&&t(e),ll===0&&O0()});return e.colorSpace=we,e.anisotropy=4,e}const ph=new Map;function He(i,t={}){const e=i+JSON.stringify(t);return ph.has(e)||ph.set(e,new Zt({color:i,roughness:.9,metalness:0,...t})),ph.get(e)}function ce(i,t,e,n,s){return new g(new N(i,t,e),He(n,s))}const Gi={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},b1={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Gi.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function E1(i,t=6,e=1.5,n={}){const s=A2(i,n);return new g(new Se(t,e),new Bt({map:s,toneMapped:!1}))}function ZS(i=5){const t=new Yt,e=new g(new nt(.16,.26,i,6),He(10122576));e.position.y=i/2,t.add(e);const n=He(6261317,{side:Re});for(let s=0;s<6;s++){const o=new g(new An(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function KS(){const i=new Yt,t=He(3354682),e=new g(new nt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new nt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new nt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new nt(.075,.105,.2,6),new Zt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new Zn(1.5,18),new Bt({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new An(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new qt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function JS(i){const t=[],e=[],n=(E,tt,j,Z,ct)=>e.push({minX:E,maxX:tt,minZ:j,maxZ:Z,ceilY:ct}),s=[],o=new Map,r=[],a=new g(new Se(900,900),new Zt({color:Gi.sand,map:VS(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(E,tt,j,Z)=>{t.push({minX:E-j/2,maxX:E+j/2,minZ:tt-Z/2,maxZ:tt+Z/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:Gi.wall,kind:"generic"},f=(E,tt)=>tt.slot||(tt.h>0&&E.facade?Math.min(tt.h,Wo)*Zc:tt.w),x=[],y=[],p=[];So.forEach((E,tt)=>{const j=b1[E.id]||u,Z={pl:E,cf:j,w:f(E,j)};j.h>0?(tt%2===0?x:y).push(Z):p.push(Z)});const m=new Map,M=[];let w=0,S=0;function I(E,tt){let Z=-(E.reduce((ct,gt)=>ct+gt.w,0)+h*Math.max(0,E.length-1))/2;w=Math.min(w,Z);for(const ct of E){const gt=Z+ct.w/2,bt=tt===0?-1:1;m.set(ct.pl.id,{x:gt,z:bt*(l+d+(ct.cf.setback||0)+ct.cf.d/2),facing:tt}),Z+=ct.w+h,S=Math.max(S,Z)}}I(x,Math.PI),I(y,0),p.forEach((E,tt)=>{const j=tt%2===0?1:-1;m.set(E.pl.id,{x:-70+tt*42,z:j*(l+d+E.cf.d/2+46),facing:j>0?Math.PI:0})});for(const E of So){const tt=b1[E.id]||u,j=m.get(E.id)||{x:E.x*w1,z:E.z*w1,facing:0},Z=j.x,ct=j.z,gt=j.facing,bt=Math.cos(gt),D=Math.sin(gt),T=(ot,Rt)=>({x:Z+ot*bt+Rt*D,z:ct-ot*D+Rt*bt}),G=new Yt;if(G.position.set(Z,.12,ct),G.rotation.y=gt,i.add(G),E.id==="villa"){HS({group:G,addCollider:c,toWorld:T,addInterior:n}),M.push({x:Z,side:Math.sign(ct)||1,gap:17.5}),M.push({x:Z,side:-(Math.sign(ct)||1),gap:6.5});const ot=T(0,22.5);o.set(E.id,{place:E,center:{x:Z,z:ct},entrance:{x:ot.x,z:ot.z},group:G});continue}const ut=tt.w+6,yt=tt.d+6,_t=_1().clone();_t.needsUpdate=!0,_t.wrapS=_t.wrapT=$e,_t.repeat.set(ut/2,yt/4);const Ht=new g(new N(ut,.12,yt),new Zt({color:13349778,map:_t,roughness:1}));Ht.position.set(Z,.06,ct),i.add(Ht),s.push({minX:Z-ut/2,maxX:Z+ut/2,minZ:ct-yt/2,maxZ:ct+yt/2,h:.12});const Ot=new g(new N(ut+.4,.18,yt+.4),He(12889734));Ot.position.set(Z,.09,ct),Ot.renderOrder=-1,i.add(Ot);const mt=tt.d,fe=E.facade?M1[E.id]:null,It=fe?v1*y1:0,wt=fe?Math.max(1,Math.min(3,Math.round((tt.h-Wo)/It))):0,ft=fe?Wo+wt*It+.5:tt.h;ft>0&&M.push({x:Z,side:Math.sign(ct)||1});const Pt=ft>0&&E.facade?Oa("/emy-world-3d/"+E.facade):null,At=fe?Oa("/emy-world-3d/art/storeys/g_"+E.id+".webp"):null,Jt=E.facade?XS[E.id]:null,Wt=Jt?Oa("/emy-world-3d/art/storeys/"+Jt+".webp"):null,pe=Wo*(tt.band||1),$=Pt?Math.min(ft,pe):0,Lt=$*Zc,Q=tt.slot||(Pt?Lt:tt.w);if(Pt&&(Pt.wrapS=Pt.wrapT=oi,Pt.repeat.set(1,1-cl-Yo),Pt.offset.set(0,Yo)),ft>0){if(Pt){const ot=fh().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=$e,ot.repeat.set(Math.max(1,mt/9),Math.max(1,ft/9));const Rt=GS[E.id]||15786178,$t=[0,.16,.3,.09,.22][E.id.length%5],le=new se(Rt).lerp(new se(8019778),$t).getHex(),ee=le,de=new Zt({color:le,map:ot,roughness:.95}),rn=He(10125148),Qe=new g(new N(Q,ft,mt),[de,de,rn,de,de,de]);Qe.position.y=ft/2,Qe.castShadow=!0,Qe.receiveShadow=!0,G.add(Qe);const Gn=new g(new Se(Lt,$),new Bt({map:Pt,toneMapped:!1}));Gn.position.set(0,$/2,mt/2+.01),G.add(Gn),[-1,1].forEach(Pe=>{for(let Ie=.7;Ie<ft-.3;Ie+=1.3){const Be=ce(.28,1.05,.3,14271131);Be.position.set(Pe*(Q/2-.04),Ie,mt/2-.15),G.add(Be)}});const qe=ce(Q+.2,.8,mt+.2,new se(le).multiplyScalar(.82).getHex());qe.position.y=.4,G.add(qe),[-1,1].forEach(Pe=>{const Ie=ce(.32,.3,mt+.34,ee);Ie.position.set(Pe*(Q/2+.05),ft-.15,0),G.add(Ie)});const an=ft>12?5:4,Fn=Math.max(2,Math.round(mt/2.7)),Oi=14996142,Ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Pe=>{for(let Le=0;Le<an;Le++){const R=2.4+Le*((ft-3.4)/Math.max(1,an-1));for(let V=0;V<Fn;V++){const K=-mt/2+mt/(Fn+1)*(V+1),it=(Le*3+V)%5,Y=ce(.12,1.66,1.26,Oi);Y.position.set(Pe*(Q/2+.06),R,K),G.add(Y);const Mt=new Zt({map:x1(it===0?"shutters":it===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Vt=new g(new N(.08,1.4,1),Mt);Vt.position.set(Pe*(Q/2+.035),R,K),G.add(Vt);const Kt=ce(.34,.12,1.42,14206108);if(Kt.position.set(Pe*(Q/2+.1),R-.9,K),G.add(Kt),it===2||it===3){const jt=Ve[(Le+V)%Ve.length];[-1,1].forEach(ae=>{const ue=ce(.07,1.4,.44,jt);ue.position.set(Pe*(Q/2+.1),R,K+ae*.42),G.add(ue)})}if(it===4){const jt=ce(.4,.42,.66,14078922);jt.position.set(Pe*(Q/2+.26),R-.58,K),G.add(jt);const ae=ce(.03,.34,.58,9407620);ae.position.set(Pe*(Q/2+.47),R-.58,K),G.add(ae)}}}const Ie=new g(new nt(.07,.07,ft,6),He(9274488));Ie.position.set(Pe*(Q/2+.1),ft/2,mt/2-.3),G.add(Ie);const Be=ce(.02,2.2+ft%1.7,1.5,7034176,{transparent:!0,opacity:.1});Be.position.set(Pe*(Q/2+.02),1.2,-mt/2+1.6),G.add(Be)}),At){const Pe=It*.8,Ie=Math.min(1,Lt/Pe);for(let Be=0;Be<wt;Be++){const Le=Be===0?At:At.clone();Le.needsUpdate=!0,Le.wrapS=Le.wrapT=oi;const R=Be%2===1;Le.repeat.set(R?-Ie:Ie,1),Le.offset.set(R?(1+Ie)/2:(1-Ie)/2,0);const V=new g(new Se(Lt,It),new Bt({map:Le,toneMapped:!1}));V.position.set(0,$+It*(Be+.5),mt/2+.012+Be*.002),G.add(V)}}if(!At&&ft>$+1.4){const Pe=Math.max(2,Math.round(Q/2.2));for(let Ie=$+1.5;Ie+1.2<ft;Ie+=3)for(let Be=0;Be<Pe;Be++){const Le=-Q/2+Q/(Pe+1)*(Be+1),R=(Math.round(Ie)+Be)%3===1?"shutters":"plain",V=x1(R),K=new Zt({map:V,roughness:.55,metalness:.05}),it=new g(new N(1.15,1.55,.1),K);it.position.set(Le,Ie,mt/2+.05),G.add(it);const Y=ce(1.35,.12,.3,15258798);Y.position.set(Le,Ie-.84,mt/2+.09),G.add(Y)}}if(Wt){Wt.wrapS=Wt.wrapT=oi;const Pe=qS-S1;Wt.repeat.set(1,Pe),Wt.offset.set(0,S1);const Ie=1.5/Pe,Be=Lt/Ie,Le=new g(new Se(Lt,Be),new Zt({map:Wt,color:WS[E.id]||16777215,roughness:1,metalness:0}));Le.position.set(0,ft-.1+Be/2,mt/2+.02),G.add(Le)}const Pn=ce(Q-.24,.25,mt-.24,9137997);Pn.position.y=ft+.45,G.add(Pn);const Oe=ce(Lt+1.2,.3,1.6,14469540);Oe.position.set(0,.15,mt/2+.7),G.add(Oe);const Kn=ce(Lt+1.2,.06,1.65,9270096);Kn.position.set(0,.03,mt/2+.7),G.add(Kn)}else{const ot=fh().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=$e,ot.repeat.set(Math.max(1,Q/9),Math.max(1,ft/9));const Rt=new Zt({color:tt.color,map:ot,roughness:.95}),$t=new g(new N(Q,ft,mt),Rt);$t.position.y=ft/2,$t.castShadow=!0,$t.receiveShadow=!0,G.add($t);const le=ce(Q+.6,.5,mt+.6,15984328);le.position.y=ft+.2,G.add(le);const ee=[...E.id].reduce((de,rn)=>de+rn.charCodeAt(0),7);FS(G,{w:Q,h:ft,d:mt,kind:tt.kind,seed:ee,mat:He})}c(Z,ct,Q,mt)}if(ft===0&&E.facade){const ot=Wo,Rt=5,$t=Wo*Zc,le=Oa("/emy-world-3d/"+E.facade);le.wrapS=le.wrapT=oi,le.repeat.set(.94,1-cl-Yo),le.offset.set(.03,Yo);const ee=ct>0?Math.PI:0,de=new Yt;de.position.set(Z,.12,ct-Math.sign(ct)*(mt/2+3.2)),de.rotation.y=ee,i.add(de);const rn=fh().clone();rn.needsUpdate=!0,rn.wrapS=rn.wrapT=$e,rn.repeat.set(Math.max(1,Rt/9),Math.max(1,ot/9));const Qe=new Zt({color:15786178,map:rn,roughness:.95}),Gn=He(10125148),qe=new g(new N($t,ot,Rt),[Qe,Qe,Gn,Qe,Qe,Qe]);qe.position.y=ot/2,qe.castShadow=!0,qe.receiveShadow=!0,de.add(qe);const an=new g(new Se($t*1.16,ot*1.16),new Bt({map:le,toneMapped:!1}));an.position.set(0,ot/2,Rt/2+.01),de.add(an),[-1,1].forEach(Be=>{for(let Le=.7;Le<ot-.3;Le+=1.3){const R=ce(.26,1.05,.28,14271131);R.position.set(Be*($t/2-.04),Le,Rt/2-.14),de.add(R)}});const Fn=ce($t+.1,.16,Rt+.1,14271648);Fn.position.y=ot+.08,de.add(Fn);const Oi=ce($t+.06,.18,Rt+.06,9137997);Oi.position.y=ot+.25,de.add(Oi);const Ve=ce($t+.5,.16,1,14469540);Ve.position.set(0,.08,Rt/2+.5),de.add(Ve);const Pn=1.15,Oe=2.15,Kn=14205856,Pe=ce(Pn,Oe,.26,2365970);Pe.position.set(0,Oe/2,Rt/2+.02),de.add(Pe),[-1,1].forEach(Be=>{const Le=ce(.14,Oe+.12,.34,Kn);Le.position.set(Be*(Pn/2+.07),(Oe+.12)/2,Rt/2+.05),de.add(Le)});const Ie=ce(Pn+.42,.2,.38,Kn);Ie.position.set(0,Oe+.22,Rt/2+.05),de.add(Ie),c(de.position.x,de.position.z,$t,Rt)}if(!Pt){const ot=Math.min(Q*.2,2.6),Rt=E1(E.name,ot,ot*.26);Rt.position.set(0,ft>0?Math.min(ft*.62,ft-1.6):2.2,mt/2+.22),G.add(Rt);const $t=ce(ot+.3,ot*.26+.3,.12,Gi.ink);$t.position.set(0,Rt.position.y,mt/2+.06),G.add($t),ft===0&&[-1,1].forEach(le=>{const ee=ce(.1,Rt.position.y,.1,9071172);ee.position.set(le*(ot/2-.08),Rt.position.y/2,mt/2+.2),G.add(ee)})}if(!Pt||tt.kind==="villa")switch(tt.kind){case"cinema":{const ot=ce(Q*.8,2.2,1.2,Gi.ink);ot.position.set(0,3.4,mt/2+.7),G.add(ot);const Rt=E1(E.name,Math.min(Q*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Rt.position.set(0,3.4,mt/2+1.32),G.add(Rt);for(let le=0;le<4;le++){const ee=ce(Q*.16,.12,1.6,le%2?Gi.cream:Gi.rose);ee.position.set(-Q*.28+le*Q*.19,2.1,mt/2+1),G.add(ee)}const $t=ce(3.4,2.4,.2,3811908);$t.position.set(0,1.2,mt/2+.08),G.add($t);break}case"museum":{for(let ot=0;ot<4;ot++){const Rt=ce(Q*.9-ot*1.6,.3,1.4,15786950);Rt.position.set(0,.15+ot*.3,mt/2+1.6-ot*1.2),G.add(Rt)}for(let ot=0;ot<6;ot++){const Rt=new g(new nt(.45,.5,ft*.8,10),He(15918794));Rt.position.set(-Q*.36+ot*(Q*.72)/5,ft*.4,mt/2+.9),G.add(Rt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Rt,$t],le)=>{const ee=new g(new An(Rt,$t,4),He(14469020));ee.rotation.y=Math.PI/4,ee.position.set(-12+le*13,$t/2,-4+le*3),G.add(ee)});break}case"mosque":{const ot=new g(new qt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),He(15326400));ot.position.set(0,ft,0),G.add(ot);const Rt=new g(new An(.25,1.6,8),He(Gi.gold));Rt.position.set(0,ft+4.7,0),G.add(Rt),[-1,1].forEach($t=>{const le=new g(new nt(.55,.75,16,8),He(15524036));le.position.set($t*(Q/2+1.2),8,mt/2-1),G.add(le);const ee=new g(new An(.8,1.8,8),He(Gi.gold));ee.position.set($t*(Q/2+1.2),16.8,mt/2-1),G.add(ee)});break}case"arches":{for(let ot=0;ot<5;ot++){const Rt=ce(1,ft*.7,1,15918794);Rt.position.set(-Q*.36+ot*(Q*.72)/4,ft*.35,mt/2+1),G.add(Rt)}break}case"cairoTower":{const ot=new g(new nt(2.2,3.2,40,12),He(15129021));ot.position.y=20,G.add(ot);const Rt=new g(new nt(4.4,3.4,3.2,12),He(15787208));Rt.position.y=33,G.add(Rt);const $t=new g(new nt(.6,1.2,8,8),He(Gi.gold));$t.position.y=39,G.add($t);break}case"warehouse":{for(let ot=0;ot<3;ot++){const Rt=new g(new nt(.55,.55,1.2,10),He([14048384,7317718,16767370][ot]));Rt.position.set(-3+ot*2.2,.6,mt/2+2.2),G.add(Rt)}break}case"villa":{const ot=tt.setback||0,Rt=mt/2+ot,$t=14207400,le=15260864,ee=1.15,de=ce(Q-.8,.12,ot-.6,$t);de.position.set(0,.06,mt/2+ot/2),G.add(de);const rn=ce(3.2,.14,ot-.4,le);rn.position.set(0,.08,mt/2+ot/2),G.add(rn);const Qe=2.4,Gn=(Q-2*Qe)/2;[-1,1].forEach(Ve=>{const Pn=ce(Gn,ee,.45,le);Pn.position.set(Ve*(Qe+Gn/2),ee/2,Rt-.3),G.add(Pn);const Oe=ce(Gn+.16,.14,.62,14470575);Oe.position.set(Ve*(Qe+Gn/2),ee+.07,Rt-.3),G.add(Oe);const Kn=T(Ve*(Qe+Gn/2),Rt-.3);c(Kn.x,Kn.z,Gn,.5);const Pe=ce(.9,2.7,.9,le);Pe.position.set(Ve*Qe,1.35,Rt-.3),G.add(Pe);const Ie=ce(1.1,.16,1.1,14470575);Ie.position.set(Ve*Qe,2.76,Rt-.3),G.add(Ie);const Be=new g(new qt(.22,10,8),He(15128762));Be.position.set(Ve*Qe,3,Rt-.3),G.add(Be);const Le=T(Ve*Qe,Rt-.3);c(Le.x,Le.z,1,1);const R=new Yt;R.position.set(Ve*Qe,0,Rt-.35),R.rotation.y=Ve*1.15;for(let Y=0;Y<5;Y++){const Mt=ce(.05,2.1,.05,2828848);Mt.position.set(Ve*(.25+Y*.32),1.1,0),R.add(Mt)}[.25,2.05].forEach(Y=>{const Mt=ce(1.7,.06,.05,2828848);Mt.position.set(Ve*1.05,Y,0),R.add(Mt)}),G.add(R);const V=ce(.45,1.7,ot,le);V.position.set(Ve*(Q/2-.25),.85,mt/2+ot/2),G.add(V);const K=ce(.6,.14,ot,14470575);K.position.set(Ve*(Q/2-.25),1.75,mt/2+ot/2),G.add(K);const it=T(Ve*(Q/2-.25),mt/2+ot/2);c(it.x,it.z,.55,ot)});const qe=new Yt;qe.position.set(6.6,0,mt/2+ot*.55);const an=ce(6.2,.1,4,6271186,{roughness:.15,metalness:.15});an.position.y=.05,qe.add(an),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Ve,Pn,Oe,Kn])=>{const Pe=ce(Oe,.34,Kn,14997434);Pe.position.set(Ve,.17,Pn),qe.add(Pe)}),G.add(qe);const Fn=T(6.6,mt/2+ot*.55);c(Fn.x,Fn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Ve,Pn])=>{const Oe=T(Ve,mt/2+ot*Pn);St(Oe.x,Oe.z,5)});const Oi=new g(new qt(.18,10,8),He(16769968,{emissive:16757575,emissiveIntensity:1.2}));Oi.position.set(2.6,2.9,mt/2+.3),G.add(Oi);break}case"cafe":{const ot=ce(Q*.9,.2,2.4,Gi.rose);ot.position.set(0,3.2,mt/2+1.1),G.add(ot);for(let Rt=0;Rt<3;Rt++){const $t=new g(new nt(.55,.55,.1,12),He(16182488));$t.position.set(-3.2+Rt*3.2,.85,mt/2+2.6),G.add($t);const le=new g(new nt(.08,.08,.85,6),He(7034176));le.position.set(-3.2+Rt*3.2,.42,mt/2+2.6),G.add(le)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const ot=He(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Rt,$t,le,ee])=>{const de=new g(new N(le||.4,1.2,ee||.4),ot);de.position.set(Rt,.6,$t),G.add(de)});break}case"gas":{const ot=ce(12,.5,8,15918794);ot.position.set(0,4.6,0),G.add(ot),[-3,3].forEach(Rt=>{const $t=ce(.9,1.8,.6,14048384);$t.position.set(Rt,.9,0),G.add($t)});break}case"garden":{const ot=new g(new Rn(2.6,.25,6,16,Math.PI),He(Gi.rose));ot.position.set(0,2.6,0),G.add(ot);for(let Rt=0;Rt<4;Rt++){const $t=ce(.8,.1,.8,16182488);$t.position.set(-6+Rt*4,.55,5),G.add($t)}break}case"hall":{const ot=new g(new nt(6,6,Q*.9,16,1,!0,0,Math.PI),He(15260864,{side:Re}));ot.rotation.z=Math.PI/2,ot.position.set(0,ft*.8,0),G.add(ot);break}}const ht=T(0,mt/2+2.5),Et={x:ht.x,z:ht.z};o.set(E.id,{place:E,center:{x:Z,z:ct},entrance:Et,group:G})}const P=S-w+26+54*2,k=(w+S)/2,C=_1().clone();C.needsUpdate=!0,C.wrapS=C.wrapT=$e,C.repeat.set(P/4,l*2/4);const _=new g(new N(P,.12,l*2),new Zt({color:10129539,map:C,roughness:1}));_.position.set(k,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:k-P/2,maxX:k+P/2,minZ:-l,maxZ:l,h:.06});const v=1.15;[-1,1].forEach(E=>{const tt=[];for(let ct=k-P/2;ct<k+P/2;ct+=v+.06){const gt=new N(v,.2,.36);gt.translate(ct+v/2,.1,E*(l+.18)),tt.push(gt)}const j=Ml(tt,!1),Z=new g(j,He(13616038));Z.receiveShadow=!0,Z.castShadow=!0,i.add(Z)});const F=new Map;function L(E,tt,j,Z){const ct=E.uuid+"|"+tt+"|"+j+"|"+Z;let gt=F.get(ct);return gt||(gt=E.clone(),gt.needsUpdate=!0,gt.wrapS=$e,gt.wrapT=oi,gt.repeat.set(tt,j),gt.offset.set(0,Z),F.set(ct,gt)),gt}const O=new Map;function H(E,tt){let j=O.get(E);j||(j={done:!1,subs:[],tex:null},O.set(E,j),Oa(E,Z=>{j.tex=Z,j.done=!0,j.subs.forEach(ct=>ct(Z)),j.subs.length=0})),j.done?tt(j.tex):j.subs.push(tt)}const z=So.filter(E=>E.facade&&M1[E.id]);[1,-1].forEach(E=>{let tt=E>0?S+h:w-h;for(let j=0;j<15;j++){const Z=8+j*7%6,ct=8+j*5%9+j%4*2,gt=10+j*3%5;[-1,1].forEach(bt=>{const D=tt+E*Z/2,T=bt*(l+d+gt/2+j%3*1.4),G=new Yt;G.position.set(D,.12,T),G.rotation.y=bt>0?Math.PI:0,i.add(G);const ut=z[(j*5+(bt>0?3:0)+(E>0?7:0))%z.length],yt="/emy-world-3d/"+ut.facade,_t="/emy-world-3d/art/storeys/g_"+ut.id+".webp",Ht=[16777215,16182492,15391942,16643302,15720909,15918290],Ot=Ht[(j+(bt>0?2:0)+(E>0?4:0))%Ht.length],mt=Math.min(Wo,Math.max(2.6,ct-2.2)),fe=v1*y1,It=Math.max(1,Math.min(3,Math.round((ct-mt)/fe))),wt=It*fe,ft=mt+wt,Pt=mt*Zc,At=He(10125148),Jt=[{i:0,w:gt},{i:1,w:gt},{i:4,w:Z},{i:5,w:Z}],Wt=[At,At,At,At,At,At],pe=[At,At,At,At,At,At];Jt.forEach(Q=>{Wt[Q.i]=new Bt({color:Ot,toneMapped:!1}),pe[Q.i]=new Bt({color:Ot,toneMapped:!1})});const $=new g(new N(Z,mt,gt),Wt);if($.position.y=mt/2,G.add($),wt>.4){const Q=new g(new N(Z,wt,gt),pe);Q.position.y=mt+wt/2,G.add(Q)}H(yt,Q=>{Jt.forEach(ht=>{const Et=Wt[ht.i];Et.map=L(Q,Math.max(1,Math.round(ht.w/Pt)),1-cl-Yo,Yo),Et.needsUpdate=!0})}),H(_t,Q=>{Jt.forEach(ht=>{const Et=pe[ht.i];Et.map=L(Q,Math.max(1,Math.round(ht.w/(fe*.8))),It,0),Et.needsUpdate=!0})});const Lt=ce(Z+.4,.42,gt+.4,11047290);Lt.position.set(D,ft+.21,T),i.add(Lt),c(D,T,Z,gt)}),tt+=E*(Z+h)}});const J=9071172,X=7032625;function at(E,tt,j=.62,Z=0){const ct=new Yt,gt=ce(j,j,j,J);gt.position.y=j/2,ct.add(gt),[-1,1].forEach(D=>{const T=ce(j*.08,j*.9,j*1.02,X);T.position.set(D*j*.32,j/2,0),ct.add(T)});const bt=ce(j*1.02,j*.08,j*1.02,X);return bt.position.y=j*.96,ct.add(bt),ct.position.set(E,.12,tt),ct.rotation.y=Z,i.add(ct),c(E,tt,j,j),ct}function pt(E,tt,j){const Z=new Yt,ct=ce(1.7,.09,.46,J);ct.position.y=.45,Z.add(ct);const gt=ce(1.7,.42,.08,J);return gt.position.set(0,.72,-.19),Z.add(gt),[-.72,.72].forEach(bt=>{const D=ce(.1,.45,.42,X);D.position.set(bt,.22,0),Z.add(D)}),Z.position.set(E,.12,tt),Z.rotation.y=j,i.add(Z),c(E,tt,1.7,.6),Z}function rt(E,tt,j){const Z=new Yt,ct=ce(2,.16,1.1,J);ct.position.y=.78,Z.add(ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([bt,D])=>{const T=ce(.08,.34,.08,X);T.position.set(bt*.92,.98,D*.48),Z.add(T)}),[-.72,.72].forEach(bt=>{const D=new g(new nt(.42,.42,.1,14),He(4863268));D.rotation.z=Math.PI/2,D.position.set(bt,.42,.6),Z.add(D)});const gt=ce(.08,.08,1.5,X);return gt.position.set(0,.62,-1.2),gt.rotation.x=-.16,Z.add(gt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([bt,D],T)=>{const G=new g(new qt(.24,10,8),He(T%2?13215864:14205850));G.scale.set(1,.8,.9),G.position.set(bt,.98,D),Z.add(G)}),Z.position.set(E,.12,tt),Z.rotation.y=j,i.add(Z),c(E,tt,2,1.2),Z}function St(E,tt,j=4.4){const Z=new Yt,ct=new g(new nt(.13,.2,j*.55,8),He(8018490));ct.position.y=j*.28,Z.add(ct);const gt=He(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([bt,D,T,G])=>{const ut=new g(new qt(1*G,10,8),gt);ut.position.set(bt,j*D,T),ut.scale.set(1.1,.9,1.1),Z.add(ut)}),Z.position.set(E,.12,tt),i.add(Z),c(E,tt,.5,.5),Z}const zt=(E,tt,j=2.4)=>{let Z=E;for(let ct=0;ct<12;ct++){const gt=M.find(bt=>bt.side===tt&&Math.abs(bt.x-Z)<(bt.gap||j));if(!gt)break;Z=gt.x+(gt.gap||j)}return Z},lt=14,xt=Math.ceil((k-P/2+6)/lt)*lt;for(let E=xt;E<k+P/2-6;E+=lt)[-1,1].forEach(tt=>{const j=KS(),Z=tt*(l+.75);j.position.set(zt(E+(tt>0?0:lt/2),tt),.12,Z),i.add(j),c(j.position.x,Z,.5,.5)});for(let E=xt-5;E<k+P/2-8;E+=27)[-1,1].forEach(tt=>{const j=ZS(5.2),Z=tt*(l+.9);j.position.set(zt(E+(tt>0?9:0),tt),.12,Z),i.add(j),c(j.position.x,Z,.6,.6)});const Dt=l+1,Nt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[E,tt,j,Z]of Nt){const ct=j*Dt,gt=zt(tt,j);E==="crate"?at(gt,ct,.6,Z):E==="bench"?pt(gt,ct,j>0?Math.PI:0):E==="cart"?rt(gt,ct,j>0?Math.PI:0):St(gt,ct,Z)}const te=(E,tt)=>{let j=0;for(const Z of s)E>Z.minX&&E<Z.maxX&&tt>Z.minZ&&tt<Z.maxZ&&(j=Math.max(j,Z.h));return j};i.updateMatrixWorld(!0);const Qt=new Map;i.traverse(E=>{if(!E.isMesh||!E.geometry||E.userData.dynamic)return;const tt=E.material;if(!tt||Array.isArray(tt)||tt.transparent||tt.uniforms||tt.map||!E.geometry.getAttribute("uv")||!E.geometry.getAttribute("normal"))return;Qt.has(tt.uuid)||Qt.set(tt.uuid,{mat:tt,geos:[],meshes:[]});const j=Qt.get(tt.uuid),Z=E.geometry.clone();Z.applyMatrix4(E.matrixWorld),j.geos.push(Z),j.meshes.push(E)});let Ct=0,Ut=0;Qt.forEach(({mat:E,geos:tt,meshes:j})=>{if(tt.length<2){tt.forEach(gt=>gt.dispose());return}const Z=Ml(tt,!1);if(!Z){tt.forEach(gt=>gt.dispose());return}tt.forEach(gt=>gt.dispose());const ct=new g(Z,E);ct.castShadow=!0,ct.receiveShadow=!0,ct.name="merged-static",i.add(ct),j.forEach(gt=>{gt.parent&&gt.parent.remove(gt)}),Ct+=j.length,Ut+=j.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Ut};const dt=E=>r.forEach(tt=>tt(E));return ll===0&&O0(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:te,update:dt,ready:$S}}const T1={skin:15779488,hair:7161134};function Xn(i,t={}){return new Zt({color:i,roughness:.85,metalness:0,...t})}function jS(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new en(t);return o.wrapS=o.wrapT=$e,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Ns(i,t,e,n,s){const o=new Yt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function zn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function R2(i={}){const{height:t=1,skin:e=T1.skin,hair:n=T1.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Yt,h=new Yt;h.name="body",d.add(h);const u=Xn(e,{roughness:.72}),f=Xn(n,{roughness:.9}),x=jS(3),y=Xn(s,{roughness:.92,map:x}),p=Xn(o,{roughness:.92,map:x}),m=Xn(r,{roughness:.6}),M=Xn(new se(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),w=Xn(new se(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),S=Ns(h,"hips",0,.62,0),I=Ns(S,"torso",0,0,0),U=new g(new nt(.08,.076,.12,16),y);U.position.y=.06,I.add(U);const P=new g(new nt(.104,.08,.19,16),y);P.position.y=.195,P.scale.set(1,1,.7),I.add(P);for(const wt of[1,-1]){const ft=new g(new qt(.03,12,10),y);ft.position.set(.088*wt,.262,0),ft.scale.set(1.1,.75,.85),I.add(ft)}const k=new g(new nt(.04,.055,.045,14),y);k.position.y=.286,I.add(k);const C=new g(new Rn(.041,.007,6,16),M);C.position.y=.306,C.rotation.x=Math.PI/2,I.add(C);const _=new g(new N(.012,.1,.008),M);_.position.set(0,.225,.07),I.add(_);const v=Xn(3090982,{roughness:.4});for(let wt=0;wt<3;wt++){const ft=new g(new qt(.0055,10,8),v);ft.position.set(0,.19+wt*.033,.075),ft.scale.set(1,1,.55),I.add(ft)}const F=new g(new nt(.085,.082,.026,16),M);if(F.position.y=.004,I.add(F),c){const wt=new nt(.084,.168,.27,40,6,!0),ft=wt.attributes.position;for(let Wt=0;Wt<ft.count;Wt++){const pe=ft.getX(Wt),$=ft.getY(Wt),Lt=ft.getZ(Wt),Q=Math.atan2(Lt,pe),ht=(.135-$)/.27,Et=1+.045*Math.sin(Q*11)*ht+.02*Math.sin(Q*23)*ht;ft.setX(Wt,pe*Et),ft.setZ(Wt,Lt*Et),ft.setY(Wt,$-.012*ht*ht)}wt.computeVertexNormals();const Pt=new g(wt,p);Pt.position.y=-.115,Pt.material.side=Re,S.add(Pt);const At=new g(new nt(.099,.096,.04,28),w);At.position.y=.014,S.add(At);const Jt=new g(new Rn(.169,.006,6,28),w);Jt.rotation.x=Math.PI/2,Jt.position.y=-.252,S.add(Jt)}else{const wt=new g(new nt(.079,.098,.17,14),p);wt.position.y=-.072,S.add(wt)}const L=Ns(I,"neck",0,.3,0);zn(L,new nt(.026,.03,.055,10),u,.018);const O=Ns(L,"head",0,.055,0),H=.075,z=H*.9;zn(O,new qt(H,22,18),u,z).scale.set(.9,1.06,.94);const X=Math.PI/2,at=1.5,pt=new g(new qt(H*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);pt.position.y=z+.001,pt.scale.set(.94,1.06,.97),O.add(pt);const rt=new g(new qt(H*1.045,30,20,X+at/2,Math.PI*2-at,Math.PI*.26,Math.PI*.2),f);rt.position.y=z+.001,rt.scale.set(.94,1.06,.97),O.add(rt);const St=new g(new qt(H*1.045,30,20,X+at/2,Math.PI*2-at,Math.PI*.4,Math.PI*.46),f);St.position.y=z,St.scale.set(.94,1.06,.97),O.add(St);const zt=new g(new qt(H*.86,26,16),f);zt.position.set(0,z+.029,.02),zt.scale.set(1.06,.4,1),zt.rotation.x=-.22,O.add(zt);for(const wt of[1,-1]){const ft=new g(new qt(.016,8,6),u);ft.position.set(.07*wt,z-.004,-.004),ft.scale.set(.5,1,.8),O.add(ft)}if(c){const wt=Math.PI*(.72+l*2.2),ft=new g(new qt(H*.99,30,24,X+at/2,Math.PI*2-at,0,wt),f);ft.position.set(0,z-.004,-.01),ft.scale.set(1,1.42,1.03),ft.material.side=Re,O.add(ft)}const lt=(wt,ft)=>{const Pt=wt/.0675,At=(ft-z)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Pt*Pt-At*At))},xt=Xn(16183783,{roughness:.26}),Dt=Xn(4861724,{roughness:.22}),Nt=Xn(1707784,{roughness:.18}),te=Xn(16776696,{roughness:.08}),Qt=Xn(2824720,{roughness:.5}),Ct=Xn(new se(e).multiplyScalar(.9).getHex(),{roughness:.6}),Ut=Xn(new se(e).multiplyScalar(.46).getHex(),{roughness:.65}),dt=Xn(new se(e).multiplyScalar(.84).getHex(),{roughness:.8}),E=z+.009,tt=.027;for(const wt of[1,-1]){const ft=tt*wt,Pt=lt(tt,E)-.0075;zn(O,new qt(.0185,14,10),dt,E+.001,ft,Pt-.006).scale.set(1.05,.86,.5),zn(O,new qt(.0155,16,12),xt,E,ft,Pt).scale.set(1,.86,.56),zn(O,new qt(.009,14,12),Dt,E-4e-4,ft,Pt+.0145).scale.set(1,1,.35),zn(O,new qt(.005,12,10),Nt,E-4e-4,ft,Pt+.017).scale.set(1,1,.3),zn(O,new qt(.0022,8,8),te,E+.004,ft-.003,Pt+.0182).scale.set(1,1,.6);const Lt=zn(O,new qt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,E+.0016,ft,Pt+.0012);Lt.scale.set(1.08,.92,.74),Lt.rotation.x=-.44,zn(O,new qt(.0135,12,10),dt,E+.0135,ft,Pt+.002).scale.set(1.15,.34,.42);const ht=zn(O,new Rn(.0138,.0019,5,14,Math.PI*.95),Qt,E+.0092,ft,Pt+.0062);ht.rotation.z=Math.PI*.04;const Et=zn(O,new Rn(.0114,.0024,5,12,Math.PI*.62),Qt,E+.0182,ft,Pt+.0015);Et.scale.set(1.25,1,.55),Et.rotation.z=Math.PI*.19}const j=lt(0,z+.002);zn(O,new Li(.0055,.02,3,8),u,z-.004,0,j-.001).scale.set(.9,1,.8),zn(O,new qt(.0066,14,12),u,z-.0155,0,j+.0025).scale.set(1.3,.52,.85),zn(O,new qt(.0072,10,8),dt,z-.0225,0,j+.001).scale.set(1.15,.4,.6);const bt=z-.0335,D=lt(0,bt)-.001;zn(O,new qt(.0105,14,12),Ct,bt+.0022,0,D+.001).scale.set(1.36,.21,.28),zn(O,new qt(.0105,14,12),Ct,bt-.0026,0,D+.0015).scale.set(1.24,.26,.3),zn(O,new N(.03,.0034,.005),Ut,bt,0,D+.0026);for(const wt of[1,-1])zn(O,new qt(.0037,8,8),Ut,bt+.0016,.0148*wt,D+.0015).scale.set(1,.7,.6);function ut(wt){const ft=wt==="L"?1:-1,Pt=Ns(I,`shoulder${wt}`,.086*ft,.252,0);Pt.rotation.z=.13*ft;const At=new g(new qt(.032,16,12),y);At.position.set(0,.004,0),At.scale.set(1.15,.95,1.05),Pt.add(At);const Jt=new g(new Li(.028,.085,3,10),y);Jt.position.y=-.062,Pt.add(Jt);const Wt=new g(new nt(.0315,.0305,.028,14),M);Wt.position.y=-.114,Pt.add(Wt);const pe=Ns(Pt,`elbow${wt}`,0,-.126,0);pe.rotation.x=.16;const $=new g(new Li(.0235,.105,3,10),u);$.position.y=-.078,pe.add($);const Lt=new Yt;Lt.name=`hand${wt}`,Lt.position.y=-.152;const Q=new g(new Li(.0195,.03,3,10),u);Q.position.y=-.014,Q.scale.set(1.05,1,.66),Lt.add(Q);for(let Et=0;Et<4;Et++){const ot=new g(new Li(.0062,.032,2,6),u);ot.position.set(-.0125+Et*.0086,-.05,.001),ot.rotation.z=(Et-1.5)*.06,ot.rotation.x=.1,Lt.add(ot)}const ht=new g(new Li(.0072,.024,2,6),u);return ht.position.set(.02,-.026,.007),ht.rotation.z=-.95,Lt.add(ht),pe.add(Lt),{shoulder:Pt,elbow:pe}}ut("L"),ut("R");function yt(wt){const ft=wt==="L"?1:-1,Pt=Ns(S,`hip${wt}`,.046*ft,-.02,0),At=new g(new Li(.04,.2,3,9),c?u:p);if(At.position.y=-.12,Pt.add(At),!c){const Lt=new g(new nt(.038,.036,.02,12),w);Lt.position.y=-.255,Pt.add(Lt)}const Jt=Ns(Pt,`knee${wt}`,0,-.28,0),Wt=new g(new Li(.032,.2,3,9),u);Wt.position.y=-.11,Jt.add(Wt);const pe=Ns(Jt,`ankle${wt}`,0,-.28,0),$=new g(new N(.07,.045,.125),m);return $.position.set(0,-.014,.028),pe.add($),{hip:Pt,knee:Jt,ankle:pe}}if(yt("L"),yt("R"),a){const wt=Xn(a,{roughness:.7}),ft=new N(.036,.36,.018),Pt=new g(ft,wt);Pt.position.set(.046,.148,.061),Pt.rotation.z=-.6,Pt.rotation.x=.04,I.add(Pt);const At=new g(ft,wt);At.position.set(.046,.148,-.061),At.rotation.z=.6,At.rotation.x=-.04,I.add(At);const Jt=new g(new N(.036,.022,.15),wt);Jt.position.set(-.057,.297,0),Jt.rotation.z=.06,I.add(Jt);const Wt=new g(new N(.15,.13,.07),wt);Wt.position.set(.155,-.055,-.015),Wt.rotation.z=-.08,S.add(Wt);const pe=new g(new N(.155,.045,.075),wt);pe.position.set(.155,.008,-.015),pe.rotation.z=-.08,S.add(pe)}const _t=new g(new Zn(.34,18),new Bt({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));_t.rotation.x=-Math.PI/2,_t.position.y=.015,d.add(_t),d.scale.setScalar(t);const Ht=new PS(h),Ot=QS(),mt={idle:Ht.clipAction(Ot.idle),walk:Ht.clipAction(Ot.walk),run:Ht.clipAction(Ot.run)};mt.idle.play();let fe="idle";function It(wt,ft=.18){if(fe===wt)return;const Pt=mt[wt];if(!Pt)return;const At=mt[fe];Pt.reset(),Pt.setEffectiveWeight(1),Pt.play(),At&&At.crossFadeTo(Pt,ft,!1),fe=wt}return{root:d,mixer:Ht,actions:mt,play:It,get current(){return fe},shadow:_t}}function ze(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new tc(`${i}.${t}`,e,s)}function QS(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],y=new qa("walk",.95,[ze("hipL","rotation[x]",t,n),ze("hipR","rotation[x]",t,s),ze("kneeL","rotation[x]",t,o),ze("kneeR","rotation[x]",t,r),ze("ankleL","rotation[x]",t,a),ze("ankleR","rotation[x]",t,c),ze("shoulderL","rotation[x]",t,l),ze("shoulderR","rotation[x]",t,d),ze("elbowL","rotation[x]",t,h),ze("elbowR","rotation[x]",t,u),ze("hips","position[y]",t,f),ze("hips","rotation[z]",t,x),ze("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),ze("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),ze("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new qa("run",.62,[ze("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),ze("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),ze("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),ze("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),ze("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),ze("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),ze("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),ze("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),ze("hips","position[y]",i,[.6,.65,.6,.65,.6]),ze("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),ze("torso","rotation[z]",i,[.07,0,-.07,0,.07]),ze("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new qa("idle",3.6,[ze("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),ze("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),ze("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),ze("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:y,run:p,idle:m}}function qi(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Zt({color:11969670,roughness:.95}),d=new Zt({color:9075296,roughness:.95});[-1,1].forEach(k=>{const C=new g(new N(.34,c,.42),d);C.position.set(k*(e/2+.17),c/2,o),i.add(C)});const h=new g(new N(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new Zt({color:13812644,roughness:.9});[-1,1].forEach(k=>{const C=new g(new N(.26,c+.3,.16),u);C.position.set(k*(e/2+.55),(c+.3)/2,o+.26),i.add(C)});const f=new g(new N(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const x=new g(new N(a,.2,r+.4),new Zt({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const y=new g(new N(e+.3,.06,.24),d);y.position.set(0,.03,o+.1),i.add(y),[-1,1].forEach(k=>{const C=new g(new N(.3,c,r),l);C.position.set(k*(a/2),c/2,o+r/2),i.add(C)});const p=new g(new N(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new N(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const M=Math.min(a-1.2,3),w=new g(new Se(M,2.4),new Bt({color:16773327,side:Re}));w.position.set(0,c*.5,o+r-.22),i.add(w);const S=new g(new N(.06,2.4,.05),u);S.position.set(0,c*.5,o+r-.21),i.add(S);const I=new g(new N(M+.3,.12,.24),d);I.position.set(0,c*.5-1.26,o+r-.3),i.add(I);const U=new g(new N(e+1,4.2,.3),l);U.position.set(0,c+2.1,o+.06),i.add(U);const P=new be(16768168,1.2,11,1.6);P.position.set(0,c*.7,o+r*.55),i.add(P)}const fi=18,yn=17,Mn=6;function Te(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}let co=null;function tb(){if(co)return co;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return co=new en(i),co.colorSpace=we,co.wrapS=co.wrapT=$e,co.repeat.set(3,3),co}function Kc(i,t,e){const n=new Yt;n.position.set(i,0,t);const s=new g(new N(1.1,1,1.1),Te(14998472));s.position.y=.5,n.add(s);const o=new g(new N(1.2,.06,1.2),Te(13352870));o.position.y=1.03,n.add(o);const r=new g(new N(1.04,1,1.04),new Zt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new N(1.08,.05,1.08),Te(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new N(.62,.02,.62),Te(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function eb(){const i=new Yt,t=new g(new nt(.14,.1,.34,12),Te(11822394));t.position.y=.17,i.add(t);const e=new g(new nt(.07,.12,.12,12),Te(11033138));return e.position.y=.38,i.add(e),i}function nb(){const i=new Yt,t=new g(new nt(.11,.15,.36,8),Te(3095108));t.position.y=.18,i.add(t);const e=new g(new qt(.1,10,8),Te(3819088));return e.position.y=.42,i.add(e),i}function ib(){const i=new Yt,t=new g(new qt(.16,12,10),Te(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function sb(){const i=new Yt,t=new g(new nt(.2,.12,.14,14),Te(9071162));return t.position.y=.08,i.add(t),i}function A1(i,t,e,n){const s=new Yt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new N(.9,1.1,.9),Te(14208438));o.position.y=.55,s.add(o);const r=new g(new nt(.22,.3,1.1,10),Te(e));r.position.y=1.65,s.add(r);const a=new g(new qt(.2,12,10),Te(e));return a.position.y=2.32,s.add(a),s}function ob(i){const t=new Ni;t.background=new se(2760984),t.fog=new xi(2760984,34,70);const e={minX:-fi/2+.6,maxX:fi/2-.6,minZ:-yn/2+.6,maxZ:yn/2-.6},n=new g(new N(fi,.2,yn),new Zt({map:tb(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new N(fi,.24,yn),Te(7035464));s.position.y=Mn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new N(fi,.34,.4),Te(6048828));Ut.position.set(0,Mn-.2,Ct*3.4),t.add(Ut)}for(let Ct=-2;Ct<=2;Ct++){const Ut=new g(new N(.4,.3,yn),Te(6048828));Ut.position.set(Ct*3.6,Mn-.22,0),t.add(Ut)}const o=Te(12364428),r=Te(9402974),a=(Ct,Ut,dt,E,tt,j)=>{const Z=new g(new N(Ct,Ut,dt),o);return Z.position.set(E,tt,j),t.add(Z),Z};a(fi,Mn,.3,0,Mn/2,-yn/2),a(.3,Mn,yn,-fi/2,Mn/2,0),a(.3,Mn,yn,fi/2,Mn/2,0);const c=3;[[-10.5/2,0],[(fi/2+c/2)/2,0]].forEach(([Ct])=>{a(fi/2-c/2,Mn,.3,Ct,Mn/2,yn/2)});const l=new g(new N(c,Mn-2.9,.3),o);l.position.set(0,Mn-(Mn-2.9)/2,yn/2),t.add(l),qi(t,{D:yn,doorW:3,H:Mn}),[[-fi/2+.2,0],[fi/2-.2,0]].forEach(([Ct])=>{const Ut=new g(new N(.12,.5,yn),r);Ut.position.set(Ct,.25,0),t.add(Ut)});const d=new g(new N(fi,.5,.12),r);d.position.set(0,.25,-yn/2+.2),t.add(d);const h=new g(new N(fi/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,yn/2-.2),t.add(h);const u=h.clone();u.position.x=(fi/2+c/2)/2,t.add(u);const f=3.4,x=f*(1200/960),y=.85+x/2;if(i.interior){const Ct=new ec().load("/emy-world-3d/"+i.interior);Ct.colorSpace=we;const Ut=new g(new Se(f,x),new Bt({map:Ct,toneMapped:!1}));Ut.position.set(0,y,-yn/2+.19),t.add(Ut);const dt=Te(3811868,{roughness:.6});[[0,x/2+.09,f+.36,.18],[0,-x/2-.09,f+.36,.18]].forEach(([tt,j,Z,ct])=>{const gt=new g(new N(Z,ct,.14),dt);gt.position.set(tt,y+j,-yn/2+.22),t.add(gt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([tt])=>{const j=new g(new N(.18,x+.36,.14),dt);j.position.set(tt,y,-yn/2+.22),t.add(j)});const E=new g(new N(.7,.34,.05),Te(2761504));E.position.set(f/2+.9,1.9,-yn/2+.18),t.add(E)}t.add(Kc(-6.4,-4.6,eb())),t.add(Kc(-6.4,-1.2,nb())),t.add(Kc(6.4,-4.6,ib())),t.add(Kc(6.4,-1.2,sb())),t.add(A1(-5.2,3.4,4871520,.5)),t.add(A1(5.2,3.4,5917244,-.5));const p=new Yt;p.position.set(0,0,1.6);const m=Te(7166526),M=Te(9270344),w=Te(13214812,{metalness:.45,roughness:.45}),S=new g(new N(1.4,.35,3),m);S.position.y=.18,p.add(S);const I=new g(new N(1.15,.85,2.7),M);I.position.y=.78,p.add(I);const U=new g(new N(1.24,.12,2.8),m);U.position.y=1.27,p.add(U);const P=new g(new N(1.06,.14,2.5),M);P.position.y=1.39,p.add(P),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Ut])=>{const dt=new g(new N(.1,.9,.1),w);dt.position.set(Ct,.8,Ut),p.add(dt)}),[.42,1.08].forEach(Ct=>{const Ut=new g(new N(1.19,.05,2.74),w);Ut.position.set(0,Ct,0),p.add(Ut)});const k=new g(new N(.86,.62,.06),w);k.position.set(0,1.1,-1.36),p.add(k),[-1,1].forEach(Ct=>{const Ut=new g(new N(.07,.03,.03),Te(1776152));Ut.position.set(Ct*.08,1.16,-1.41),p.add(Ut);const dt=new g(new N(.09,.02,.03),Te(2375790));dt.position.set(Ct*.08,1.2,-1.41),p.add(dt)});const C=new g(new N(.045,.1,.04),m);C.position.set(0,1.1,-1.41),p.add(C),t.add(p);const _=new Yt;_.position.set(0,0,-5.8);const v=new g(new nt(.55,.65,1.1,12),Te(14208438));v.position.y=.55,_.add(v),_.scale.setScalar(1.4);const F=Te(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),L=Te(11041826,{metalness:.7,roughness:.4}),O=Te(2375790,{metalness:.25,roughness:.65}),H=new g(new nt(.06,.08,.34,8),L);H.position.set(0,1.24,0),_.add(H);const z=new g(new N(.46,.54,.1),F);z.position.set(0,1.62,0),_.add(z);const J=new g(new N(.54,.26,.16),O);J.position.set(0,1.94,-.02),_.add(J);for(let Ct=0;Ct<4;Ct++){const Ut=new g(new N(.055,.26,.02),L);Ut.position.set(-.19+Ct*.125,1.94,.07),_.add(Ut)}[-1,1].forEach(Ct=>{const Ut=new g(new N(.11,.06,.04),Te(1776152));Ut.position.set(Ct*.1,1.69,.06),_.add(Ut);const dt=new g(new N(.13,.03,.04),O);dt.position.set(Ct*.1,1.75,.06),_.add(dt)});const X=new g(new N(.07,.14,.07),L);X.position.set(0,1.6,.07),_.add(X);const at=new g(new N(.13,.03,.04),Te(7031326));at.position.set(0,1.49,.06),_.add(at);const pt=new g(new N(.1,.16,.07),O);pt.position.set(0,1.38,.05),_.add(pt),t.add(_);const rt=Te(3813416,{metalness:.5,roughness:.5}),St=Te(8003368);for(let Ct=0;Ct<5;Ct++){const Ut=new g(new nt(.05,.06,.95,8),rt);Ut.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Ut);const dt=new g(new qt(.08,8,6),Te(13214812,{metalness:.6,roughness:.4}));if(dt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(dt),Ct<4){const E=new g(new nt(.03,.03,1.6,6),St);E.rotation.z=Math.PI/2,E.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(E)}}[-1,1].forEach(Ct=>{const Ut=new Yt;Ut.position.set(Ct*7.4,0,5.6);const dt=new g(new N(.6,.14,2.4),Te(7031344));dt.position.y=.46,Ut.add(dt),[-.9,.9].forEach(E=>{const tt=new g(new N(.5,.44,.16),Te(4862752));tt.position.set(0,.22,E),Ut.add(tt)}),t.add(Ut)});const zt=new Fi(16771532,6969930,1.15);t.add(zt),[-5.2,0,5.2].forEach(Ct=>{const Ut=new be(16769720,26,20,2);Ut.position.set(0,Mn-.9,Ct),t.add(Ut);const dt=new g(new nt(.42,.3,.16,12),Te(3813416));dt.position.set(0,Mn-.62,Ct),t.add(dt);const E=new g(new qt(.16,10,8),Te(16773328,{emissive:16767392,emissiveIntensity:1.8}));E.position.set(0,Mn-.78,Ct),t.add(E)});const lt=new h0(16770752,40,12,.62,.7,1.6);lt.position.set(0,Mn-.7,-4.6),lt.target.position.set(0,y,-yn/2),t.add(lt),t.add(lt.target);const xt=new h0(16768160,34,10,.5,.75,1.6);xt.position.set(0,Mn-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Dt=new Yt;Dt.position.set(0,0,-4);const Nt=new g(new Rn(1,.07,8,26),Te(16767370,{emissive:16767370,emissiveIntensity:.5}));Nt.rotation.x=-Math.PI/2,Nt.position.y=.05,Dt.add(Nt),t.add(Dt);let te=0;const Qt=Ct=>{te+=Ct,Nt.scale.setScalar(1+Math.sin(te*3)*.04),_.rotation.y=Math.sin(te*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:yn/2-1.2,r:1.6},update:Qt}}const ji=18,mn=22,ti=8.4;function Fs(i,t={}){return new Zt({color:i,roughness:.92,metalness:.02,...t})}let lo=null;function rb(){if(lo)return lo;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return lo=new en(i),lo.colorSpace=we,lo.wrapS=lo.wrapT=$e,lo.repeat.set(2,3),lo}function ab(i){const t=new Ni;t.background=new se(2759958),t.fog=new xi(2759958,30,60),t.add(new Es(16773336,.85));const e=new Fi(16771528,6965812,.7);t.add(e);const n=new Ys(16769712,.55);n.position.set(4,9,6),t.add(n);const s=Fs(13351060),o=Fs(10259050),r=Fs(5913126),a=Fs(13214812,{metalness:.5,roughness:.45}),c=new g(new N(ji,.2,mn),o);c.position.y=-.1,t.add(c);const l=new g(new Se(ji-4.6,mn-4),new Zt({map:rb(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(H,z,J,X,at,pt)=>{const rt=new g(new N(X,at,pt),s);return rt.position.set(H,z,J),t.add(rt),rt};d(0,ti/2,-mn/2,ji,ti,.4),d(-ji/2,ti/2,0,.4,ti,mn),d(ji/2,ti/2,0,.4,ti,mn);const h=3.4;[-1,1].forEach(H=>{d(H*(ji/2+h/2)/2,ti/2,mn/2,ji/2-h/2,ti,.4)}),d(0,ti-.5,mn/2,h,1,.4),qi(t,{D:mn,doorW:h,H:ti});const u=new g(new N(ji,.3,mn),Fs(9271900));u.position.y=ti,t.add(u);for(let H=-4;H<=4;H++){const z=new g(new N(ji-.6,.34,.5),r);z.position.set(0,ti-.3,H*2.4),t.add(z)}const f=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(H=>{const z=H*6.4;f.forEach(J=>{const X=new g(new N(.8,x,.8),s);X.position.set(z,x/2,J),t.add(X);const at=new g(new N(1.05,.22,1.05),o);at.position.set(z,x+.11,J),t.add(at)});for(let J=0;J<f.length-1;J++){const X=(f[J+1]-f[J])/2-.4,at=new g(new Rn(X,.22,8,14,Math.PI),s);at.position.set(z,x+.22,(f[J]+f[J+1])/2),at.rotation.y=Math.PI/2,t.add(at);const pt=new g(new N(.36,.5,X*2+.8),s);pt.position.set(z,x+X+.4,(f[J]+f[J+1])/2),t.add(pt)}});const y=new g(new N(2.2,3.6,.5),Fs(3099196));y.position.set(0,1.8,-mn/2+.3),t.add(y);const p=new g(new Zn(1.1,22,0,Math.PI),Fs(3099196));p.position.set(0,3.6,-mn/2+.52),t.add(p);const m=new g(new N(2.4,.18,.7),o);m.position.set(0,.09,-mn/2+.85),t.add(m);const M=new g(new N(.24,3.6,.3),a);M.position.set(-1.2,1.8,-mn/2+.5),t.add(M);const w=M.clone();w.position.x=1.2,t.add(w);const S=new g(new Rn(1.2,.13,8,16,Math.PI),a);S.position.set(0,3.6,-mn/2+.5),t.add(S);for(let H=0;H<3;H++){const z=new g(new N(1.9,.26,.7),r);z.position.set(3.1,.13+H*.26,-mn/2+1.2+H*.7),t.add(z)}const I=new g(new N(1.9,1.5,1.4),r);I.position.set(3.1,.78+.75,-mn/2+3.4),t.add(I);const U=new Zt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),P=[];[-6,0,6].forEach(H=>{const z=new g(new nt(.03,.03,2.2,6),Fs(3025444));z.position.set(0,ti-1.1,H),t.add(z);const J=new g(new qt(.3,12,10),U);J.position.set(0,ti-2.5,H),J.scale.set(1,1.25,1),t.add(J);const X=new g(new nt(.16,.22,.18,8),Fs(9071162,{metalness:.6,roughness:.4}));X.position.set(0,ti-2.18,H),t.add(X),P.push(J)});const k=new be(16761466,1.6,30,1.5);k.position.set(0,ti-2.6,0),t.add(k);const C=new be(16766880,1.1,22,1.6);C.position.set(0,3.2,-mn/2+2.2),t.add(C);const _=new Yt;_.position.set(0,0,-mn/2+4.2);const v=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.55,side:Re}));v.rotation.x=-Math.PI/2,v.position.y=.06,_.add(v),t.add(_);const F={minX:-ji/2+.7,maxX:ji/2-.7,minZ:-mn/2+.7,maxZ:mn/2-.7};let L=0;const O=H=>{L+=H,v.scale.setScalar(1+Math.sin(L*2.4)*.05),P.forEach((z,J)=>{z.material.emissiveIntensity=1+Math.sin(L*1.7+J)*.12})};return{scene:t,bounds:F,camDist:10,hotspot:{x:0,z:-mn/2+4.2,r:2.4},door:{x:0,z:mn/2-1.4,r:1.8},update:O}}const wi=15,vi=28,yi=10;function Hi(i,t={}){return new Zt({color:i,roughness:.95,metalness:.02,...t})}let ho=null;function cb(){if(ho)return ho;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return ho=new en(i),ho.colorSpace=we,ho.wrapS=ho.wrapT=$e,ho.repeat.set(3,2),ho}function lb(i){const t=new Ni;t.background=new se(1905934),t.fog=new xi(1905934,34,62),t.add(new Es(16769976,.8));const e=new Fi(16769200,4863520,.45);t.add(e);const n=new Zt({map:cb(),roughness:.95}),s=Hi(11770478),o=Hi(9271376),r=Hi(4866104),a=new g(new N(wi,.2,vi),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const v=new g(new N(wi,.02,.06),o);v.position.set(0,.01,-vi/2+2+_*4),t.add(v)}const c=(_,v,F,L,O,H)=>{const z=new g(new N(L,O,H),n);z.position.set(_,v,F),t.add(z)};c(0,yi/2,-vi/2,wi,yi,.6),c(-wi/2,yi/2,0,.6,yi,vi),c(wi/2,yi/2,0,.6,yi,vi);const l=3.2;[-1,1].forEach(_=>{c(_*(wi/2+l/2)/2,yi/2,vi/2,wi/2-l/2,yi,.6)}),c(0,yi-.6,vi/2,l,1.2,.6);for(let _=0;_<4;_++){const v=_*.5;[-1,1].forEach(F=>{const L=new g(new N(.7,.5,vi-.6),s);L.position.set(F*(wi/2-.35-v),yi-.25-_*.5,0),t.add(L);const O=new g(new N(.12,.1,vi-.6),o);O.position.set(F*(wi/2-.7-v),yi-.5-_*.5,0),t.add(O)})}const d=new g(new N(wi-4.4,.4,vi-.6),Hi(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,yi-2.2,0),t.add(d);const h=new be(16767400,1.1,28,1.4);h.position.set(0,yi-4.6,2),t.add(h);const u=new g(new Zn(2,26),new Bt({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new h0(16773328,2.2,26,.55,.6,1.2);f.position.set(0,yi-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const x=new Zt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),y=[];[-8,0,8].forEach(_=>{[-1,1].forEach(v=>{const F=new g(new nt(.34,.2,.34,10),Hi(7033394,{metalness:.4}));F.position.set(v*5.4,1.1,_),t.add(F);const L=new g(new nt(.1,.14,1,8),Hi(5915944));L.position.set(v*5.4,.5,_),t.add(L);const O=new g(new An(.2,.5,8),x.clone());O.position.set(v*5.4,1.5,_),t.add(O),y.push(O)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(v=>{const F=new g(new nt(.42,.48,5.4,10),s);F.position.set(v*4.4,2.7,_),t.add(F);const L=new g(new N(1.1,.3,1.1),o);L.position.set(v*4.4,.15,_),t.add(L)})}),[-5,5].forEach(_=>{const v=new be(16764820,.9,20,1.5);v.position.set(0,3.2,_),t.add(v)}),[-1,1].forEach(_=>{[-6,2].forEach(v=>{const F=new g(new N(.12,2.4,4.2),Hi(9333564));F.position.set(_*(wi/2-.36),3.2,v),t.add(F);for(let L=0;L<3;L++)for(let O=0;O<7;O++){const H=new g(new N(.06,.16+(L+O)%3*.06,.3),Hi(5125664));H.position.set(_*(wi/2-.42),2.4+L*.62,v-1.6+O*.54),t.add(H)}})});const p=new g(new N(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new N(6.2,.08,7.2),Hi(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const M=new g(new N(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const w=new g(new N(2.02,.18,3.52),Hi(3879724));w.position.set(0,1.5,-10.2),t.add(w);const S=new g(new N(1.96,.1,3.46),Hi(7167820));S.position.set(0,1.42,-10.2),t.add(S),[-2,2].forEach(_=>{const v=new g(new nt(.22,.3,.7,10),Hi(14208436));v.position.set(_,.35+.35,-9.4),t.add(v)}),qi(t,{D:vi,doorW:l,H:7});const I=new Yt;I.position.set(0,0,-6.6);const U=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));U.rotation.x=-Math.PI/2,U.position.y=.06,I.add(U),t.add(I);const P={minX:-wi/2+.9,maxX:wi/2-.9,minZ:-vi/2+.9,maxZ:vi/2-.9};let k=0;const C=_=>{k+=_,U.scale.setScalar(1+Math.sin(k*2.6)*.05),y.forEach((v,F)=>{v.scale.set(1,1+Math.sin(k*6+F)*.12,1),v.material.emissiveIntensity=1.2+Math.sin(k*7+F*2)*.25})};return{scene:t,bounds:P,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:vi/2-1.6,r:1.8},update:C}}const Ci=17,gn=21,Qi=8.5;function ts(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function db(i){const t=new Ni;t.background=new se(2828838),t.fog=new xi(2828838,34,60),t.add(new Es(16774109,.85));const e=new Fi(16777215,6971472,.55);t.add(e);const n=new Ys(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=ts(14274488),o=ts(8016434),r=ts(6044706),a=ts(10126436),c=new g(new N(Ci,.2,gn),a);c.position.y=-.1,t.add(c);const l=(C,_,v,F,L,O)=>{const H=new g(new N(F,L,O),s);H.position.set(C,_,v),t.add(H)};l(0,Qi/2,-gn/2,Ci,Qi,.4),l(-Ci/2,Qi/2,0,.4,Qi,gn),l(Ci/2,Qi/2,0,.4,Qi,gn);const d=3.2;[-1,1].forEach(C=>{l(C*(Ci/2+d/2)/2,Qi/2,gn/2,Ci/2-d/2,Qi,.4)}),l(0,Qi-.5,gn/2,d,1,.4);const h=new g(new N(Ci,.3,gn),ts(14998731));h.position.y=Qi,t.add(h);const u=new Bt({color:16049864});for(let C=0;C<4;C++){const _=new g(new Se(2.2,3.4),u);_.position.set(-Ci/2+.22,4.6,-6+C*4.4),_.rotation.y=Math.PI/2,t.add(_);const v=new g(new N(.06,3.4,.1),s);v.position.set(-Ci/2+.24,4.6,-6+C*4.4),t.add(v)}[-4,4].forEach(C=>{const _=new be(16771524,.75,22,1.5);_.position.set(-2,6.4,C),t.add(_)});const f=new g(new N(Ci-2,.4,4.2),o);f.position.set(0,.2,-gn/2+2.6),t.add(f);const x=new g(new N(7.4,2.6,.14),ts(2240552));x.position.set(0,3,-gn/2+.35),t.add(x);const y=new g(new N(7.9,3,.1),r);y.position.set(0,3,-gn/2+.26),t.add(y);for(let C=0;C<5;C++){const _=new g(new N(1.2+C%3*1.1,.05,.02),ts(15262934));_.position.set(-2.6+C*1.3,3.7-C*.42,-gn/2+.44),t.add(_)}const p=new g(new N(7.6,.1,.3),r);p.position.set(0,1.66,-gn/2+.42),t.add(p);const m=new g(new N(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-gn/2+2.4),t.add(m);const M=new g(new N(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-gn/2+2.4),M.rotation.x=-.2,t.add(M);const w=6;for(let C=0;C<w;C++){const _=-gn/2+6.6+C*1.85,v=C*.36,F=new g(new N(Ci-2.4,v+.36,1.85),ts(11575944));F.position.set(0,(v+.36)/2-.18,_),t.add(F);for(let L=-2;L<=2;L++){const O=L*3.1,H=new g(new N(1.9,.09,.6),o);H.position.set(O,v+.72,_-.45),t.add(H);const z=new g(new N(1.9,.42,.06),o);z.position.set(O,v+.48,_-.73),t.add(z),[-.8,.8].forEach(pt=>{const rt=new g(new N(.08,.7,.5),r);rt.position.set(O+pt,v+.36,_-.45),t.add(rt)});const J=new g(new N(.5,.09,.46),ts(4872810));J.position.set(O,v+.44,_+.16),t.add(J);const X=new g(new N(.5,.46,.07),ts(4872810));X.position.set(O,v+.68,_+.37),t.add(X);const at=new g(new N(.07,.4,.07),ts(3819088));at.position.set(O,v+.25,_+.16),t.add(at)}}qi(t,{D:gn,doorW:d,H:Qi});const S=new Yt;S.position.set(0,0,-gn/2+5.4);const I=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));I.rotation.x=-Math.PI/2,I.position.y=.06,S.add(I),t.add(S);const U={minX:-Ci/2+.8,maxX:Ci/2-.8,minZ:-gn/2+.8,maxZ:gn/2-.8};let P=0;const k=C=>{P+=C,I.scale.setScalar(1+Math.sin(P*2.5)*.05)};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-gn/2+5.4,r:2.4},door:{x:0,z:gn/2-1.5,r:1.8},update:k}}const Sn=20,un=26,Os=11,Mi=4.4;function kn(i,t={}){return new Zt({color:i,roughness:.85,metalness:.03,...t})}let uo=null;function hb(){if(uo)return uo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return uo=new en(i),uo.colorSpace=we,uo.wrapS=uo.wrapT=$e,uo.repeat.set(6,8),uo}function ub(i){const t=new Ni;t.background=new se(3354668),t.fog=new xi(3354668,40,70),t.add(new Es(16774370,.95));const e=new Fi(16777215,9077362,.6);t.add(e);const n=new Zt({map:hb(),roughness:.7}),s=kn(15130576),o=kn(9080726,{metalness:.6,roughness:.35}),r=new Zt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new N(Sn,.2,un),n);a.position.y=-.1,t.add(a);const c=(C,_,v,F,L,O,H=s)=>{const z=new g(new N(F,L,O),H);z.position.set(C,_,v),t.add(z)};c(0,Os/2,-un/2,Sn,Os,.4);const l=3.4;[-1,1].forEach(C=>{c(C*(Sn/2+l/2)/2,Os/2,un/2,Sn/2-l/2,Os,.4)}),c(0,Os-.6,un/2,l,1.2,.4);const d=new g(new N(Sn-3.6,.1,un-6),new Bt({color:16183520}));d.position.set(0,Os-.6,-1),t.add(d);for(let C=-3;C<=3;C++){const _=new g(new N(Sn-3.4,.14,.12),o);_.position.set(0,Os-.65,C*3.2-1),t.add(_)}for(let C=-1;C<=1;C++){const _=new be(16773332,.9,26,1.4);_.position.set(0,Os-2.4,C*7),t.add(_)}[-1,1].forEach(C=>{const _=new g(new N(6.2,.3,un-2),kn(14208956));_.position.set(C*(Sn/2-3.1),Mi,0),t.add(_);for(let L=-un/2+2;L<=un/2-2;L+=2.2){const O=new g(new N(.08,1,.08),o);O.position.set(C*(Sn/2-6.2),Mi+.65,L),t.add(O)}const v=new g(new N(.1,.1,un-2),o);v.position.set(C*(Sn/2-6.2),Mi+1.15,0),t.add(v);const F=new g(new N(.06,.06,un-2),o);F.position.set(C*(Sn/2-6.2),Mi+.65,0),t.add(F)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let C=-un/2+3.6;C<=un/2-3.6;C+=4.4)u.push(C);const f=3.6,x=2.2,y=[{y0:.15,y1:3.35,top:Mi},{y0:Mi+.15,y1:Mi+2.95,top:Os}],p=(C,_,v,F,L,O,H=s)=>{const z=new g(new N(F,L,O),H);z.position.set(C,_,v),t.add(z)};[-1,1].forEach(C=>{const _=C*(Sn/2+.2);y.forEach((v,F)=>{let L=-un/2;u.forEach(O=>{const H=O-f/2;H>L&&p(_,(v.y0+v.top)/2,(L+H)/2,.4,v.top-v.y0,H-L),p(_,(v.y1+v.top)/2,O,.4,v.top-v.y1,f),L=O+f/2}),L<un/2&&p(_,(v.y0+v.top)/2,(L+un/2)/2,.4,v.top-v.y0,un/2-L),F===0&&p(_,.075,0,.4,.15,un)}),u.forEach((v,F)=>{y.forEach(L=>{const O=C*(Sn/2-.2),H=C*(Sn/2-x);p(H,L.y0+1.6,v,.12,3.2,f,kn(14208956)),[-1,1].forEach(rt=>{p(C*(Sn/2-x/2),L.y0+1.6,v+rt*(f/2),x,3.2,.12,kn(13616562))}),p(C*(Sn/2-x/2),L.y0-.06,v,x,.12,f,kn(12168857)),p(C*(Sn/2-x/2),L.y0+3.2,v,x,.1,f,kn(14208956));const z=new g(new N(x-.3,.08,.5),new Bt({color:16773324}));z.position.set(C*(Sn/2-x/2),L.y0+3.1,v),t.add(z),[1,1.9].forEach(rt=>{p(H-C*.35,L.y0+rt,v,.6,.07,f-.6,kn(9076589))});for(let rt=-1;rt<=1;rt++){const St=new g(new N(.35,.38,.45),kn([11687498,4876938,11573850][rt+1]));St.position.set(H-C*.35,L.y0+1.26,v+rt*1.1),t.add(St);const zt=new g(new N(.35,.3,.4),kn([6982234,9067130,10517066][rt+1]));zt.position.set(H-C*.35,L.y0+.62,v+rt*1.1),t.add(zt)}const J=new g(new N(.08,3,f-.2),r);J.position.set(O-C*.04,L.y0+1.55,v),t.add(J),[-.9,.9].forEach(rt=>{const St=new g(new N(.1,3,.09),o);St.position.set(O-C*.05,L.y0+1.55,v+rt),t.add(St)});const X=new g(new N(.09,2.3,.9),kn(3093560));X.position.set(O-C*.05,L.y0+1.15,v+1),t.add(X);const at=new g(new N(.14,.62,f-.4),kn(h[(F+(L.y0>1?2:0))%h.length]));at.position.set(O-C*.08,L.y1+.42,v),t.add(at);const pt=new g(new N(.18,.1,f),o);pt.position.set(O-C*.06,L.y1+.06,v),t.add(pt)})})});const m=new Yt;m.position.set(-Sn/2+5.6,0,-2);const M=8,w=new g(new N(2.2,.14,M),kn(10133670,{metalness:.4}));w.position.set(0,Mi/2,M/2),w.rotation.x=-Math.atan2(Mi,M),m.add(w);for(let C=0;C<12;C++){const _=new g(new N(2,.12,.42),o),v=C/11;_.position.set(0,.2+v*Mi,.4+v*(M-.8)),m.add(_)}[-1,1].forEach(C=>{const _=new g(new N(.1,.12,M+.6),o);_.position.set(C*1.1,Mi/2+1,M/2),_.rotation.x=-Math.atan2(Mi,M),m.add(_);const v=new g(new N(.06,.85,M+.6),kn(3815994));v.position.set(C*1.12,Mi/2+.55,M/2),v.rotation.x=-Math.atan2(Mi,M),m.add(v)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([C,_])=>{const v=new g(new nt(.85,.7,.7,12),kn(11577490));v.position.set(C,.35,_),t.add(v);const F=new g(new nt(.75,.75,.08,12),kn(4141606));F.position.set(C,.72,_),t.add(F);const L=new g(new qt(.72,10,8),kn(4155962));L.position.set(C,1.15,_),L.scale.set(1,.85,1),t.add(L)}),[3,-3].forEach(C=>{const _=new g(new N(2.6,.14,.6),kn(9071172));_.position.set(2.4,.45,C),t.add(_),[-1,1].forEach(v=>{const F=new g(new N(.12,.45,.5),o);F.position.set(2.4+v*1.1,.22,C),t.add(F)})}),qi(t,{D:un,doorW:l,H:7});const S=new Yt;S.position.set(0,0,-un/2+7);const I=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));I.rotation.x=-Math.PI/2,I.position.y=.06,S.add(I),t.add(S);const U={minX:-Sn/2+.9,maxX:Sn/2-.9,minZ:-un/2+.9,maxZ:un/2-.9};let P=0;const k=C=>{P+=C,I.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:U,camDist:11,hotspot:{x:0,z:-un/2+7,r:2.4},door:{x:0,z:un/2-1.6,r:1.8},update:k}}const Pi=16,In=24,Vi=9;function Xo(i,t={}){return new Zt({color:i,roughness:.9,metalness:.02,...t})}function fb(i){const t=new Ni;t.background=new se(1841689),t.fog=new xi(1841689,30,52),t.add(new Es(16773340,1.05)),t.add(new Fi(12373468,3813418,.55));const e=Xo(3814703),n=Xo(4867132),s=Xo(5918788),o=Xo(1710103),r=new g(new N(Pi,.2,In),e);r.position.y=-.1,t.add(r);const a=(X,at,pt,rt,St,zt,lt)=>{const xt=new g(new N(rt,St,zt),lt);return xt.position.set(X,at,pt),t.add(xt),xt};a(0,Vi/2,-In/2,Pi,Vi,.4,n),a(-Pi/2,Vi/2,0,.4,Vi,In,n),a(Pi/2,Vi/2,0,.4,Vi,In,n);const c=3;[-1,1].forEach(X=>{a(X*(Pi/2+c/2)/2,Vi/2,In/2,Pi/2-c/2,Vi,.4,n)}),a(0,Vi-.5,In/2,c,1,.4,n),a(0,Vi,0,Pi,.3,In,Xo(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new en(l);u.colorSpace=we;const f=new g(new Se(10.4,5.4),new Bt({map:u}));f.position.set(0,3.5,-In/2+.55),t.add(f),a(0,3.5,-In/2+.42,11.2,6.2,.2,o),a(0,.55,-In/2+.5,11.2,.9,.6,o);const x=new be(12572906,1.5,30,1.6);x.position.set(0,3.6,-In/2+2.2),t.add(x),[-1,1].forEach(X=>{for(let at=0;at<4;at++){const pt=new g(new nt(.22,.22,6.4,8),Xo(8006196));pt.position.set(X*(5.4+at*.42),3.4,-In/2+.75),t.add(pt)}});const y=9,p=1.9,m=.3,M=-In/2+6.2;for(let X=0;X<y;X++){const at=X*m,pt=M+X*p,rt=new g(new N(Pi-1.2,at+.4,p),e);rt.position.set(0,(at+.4)/2-.2,pt),t.add(rt);const St=new g(new N(Pi-1.4,.05,.1),new Bt({color:6969924}));St.position.set(0,at+.2,pt-p/2+.06),t.add(St)}const w=10,S=Xo(9056058,{roughness:.95}),I=new N(.58,.14,.5),U=new N(.58,.62,.12),P=new N(.5,.18,.1),k=new sh(I,S,y*w),C=new sh(U,S,y*w),_=new sh(P,S,y*w),v=new Fe;let F=0;for(let X=0;X<y;X++){const at=X*m,pt=M+X*p+.35;for(let rt=0;rt<w;rt++){const St=(rt-(w-1)/2)*.86;v.makeTranslation(St,at+.55,pt),k.setMatrixAt(F,v),v.makeTranslation(St,at+.9,pt+.26),C.setMatrixAt(F,v),v.makeTranslation(St,at+1.24,pt+.28),_.setMatrixAt(F,v),F++}}[k,C,_].forEach(X=>{X.instanceMatrix.needsUpdate=!0,t.add(X)}),[-1,1].forEach(X=>{for(let at=0;at<7;at++){const pt=-In/2+2.4+at*3.1;a(X*(Pi/2-.35),3.4,pt,.3,4.4,2.2,s)}for(let at=0;at<8;at++){const pt=-In/2+1.6+at*3;a(X*(Pi/2-.2),3.4,pt,.18,6.4,.3,o)}}),[-6,0,6].forEach(X=>{[-3.4,3.4].forEach(pt=>{const rt=new g(new Zn(.28,12),new Bt({color:16771520}));rt.rotation.x=Math.PI/2,rt.position.set(pt,Vi-.18,X),t.add(rt)});const at=new be(16768174,.5,18,1.6);at.position.set(0,Vi-.8,X),t.add(at)}),qi(t,{D:In,doorW:c,H:6.5});const L=new Yt;L.position.set(0,0,M-1.7);const O=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.45,side:Re}));O.rotation.x=-Math.PI/2,O.position.y=.06,L.add(O),t.add(L);const H={minX:-Pi/2+.9,maxX:Pi/2-.9,minZ:-In/2+.9,maxZ:In/2-.9};let z=0;const J=X=>{z+=X,O.scale.setScalar(1+Math.sin(z*2.2)*.05)};return{scene:t,bounds:H,camDist:12,hotspot:{x:0,z:M-1.7,r:2.4},door:{x:0,z:In/2-1.6,r:1.8},update:J}}const Si=18,ke=22,ms=8;function qn(i,t={}){return new Zt({color:i,roughness:.85,metalness:.05,...t})}function pb(i){const t=new Ni;t.background=new se(1446681),t.fog=new xi(1446681,28,48),t.add(new Es(11577032,1)),t.add(new Fi(10127040,2760744,.8));const e=qn(4274764),n=qn(1315350),s=qn(9080726,{metalness:.6,roughness:.35}),o=(p,m,M,w,S,I,U)=>{const P=new g(new N(w,S,I),U);return P.position.set(p,m,M),t.add(P),P};o(0,0,0,Si,.2,ke,n).position.y=-.1,o(0,ms/2,-ke/2,Si,ms,.4,e),o(-Si/2,ms/2,0,.4,ms,ke,e),o(Si/2,ms/2,0,.4,ms,ke,e);const r=3.2;[-1,1].forEach(p=>{o(p*(Si/2+r/2)/2,ms/2,ke/2,Si/2-r/2,ms,.4,e)}),o(0,ms-.5,ke/2,r,1,.4,e),o(0,ms,0,Si,.3,ke,qn(1972770)),o(0,.45,-ke/2+2.8,11.5,.9,5,qn(5326430)),o(0,.92,-ke/2+5.2,11.5,.08,.3,s),o(0,4,-ke/2+.62,11.6,6.6,.1,qn(6036522));for(let p=0;p<12;p++){const m=new g(new nt(.48,.48,6.6,10),qn(8004664));m.position.set(-5.2+p*.95,4,-ke/2+.85),m.scale.z=.55,t.add(m)}const a=new be(16769728,1,18,1.4);a.position.set(0,5,-ke/2+3.2),t.add(a),o(0,6.2,-ke/2+1.4,12.4,.18,.18,s),o(0,6.2,-ke/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((p,m)=>{const M=-4.6+m*2.3,w=new g(new nt(.24,.3,.5,10),n);w.position.set(M,6,-ke/2+2.4),w.rotation.x=.45,t.add(w);const S=new g(new Zn(.22,10),new Bt({color:p}));S.position.set(M,5.75,-ke/2+2.28),S.rotation.x=-Math.PI/2+.45,t.add(S);const I=new be(p,.75,16,1.6);I.position.set(M,5.4,-ke/2+3.6),t.add(I)}),o(0,1.45,-ke/2+2.4,3.2,1.1,.9,qn(3024947)),o(0,2.05,-ke/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(p=>{o(p,2.15,-ke/2+2.4,.9,.12,.7,qn(3816004));const m=new g(new nt(.16,.16,.05,12),s);m.position.set(p,2.24,-ke/2+2.4),t.add(m)}),[-6.4,6.4].forEach(p=>{o(p,1.6,-ke/2+2.6,1.1,3.2,1,qn(4537424)),[-.7,0,.7].forEach(m=>{const M=new g(new nt(.3,.3,.08,12),qn(4868690));M.rotation.z=Math.PI/2,M.position.set(p-Math.sign(p)*.58,1.6+m,-ke/2+2.6),t.add(M)})});const l=[16732064,5227775,16765519,9395455,5242800];for(let p=0;p<6;p++)for(let m=0;m<6;m++){const M=(p*7+m*3)%4!==0,w=new g(new N(1.05,.06,1.05),new Bt({color:M?l[(p+m)%l.length]:2762032}));w.position.set((p-2.5)*1.1,.04,-ke/2+8.2+m*1.1),t.add(w)}o(-Si/2+1,.55,2,1.4,1.1,9,qn(3813176)),o(-Si/2+1,1.14,2,1.6,.08,9.2,s);for(let p=0;p<12;p++){const m=new g(new nt(.07,.09,.34,8),qn([6982234,9067066,5925514][p%3]));m.position.set(-Si/2+1,1.35,-2.2+p*.72),t.add(m)}for(let p=0;p<4;p++){const m=new g(new nt(.26,.26,.1,10),qn(9058890));m.position.set(-Si/2+2.4,.75,-1.6+p*1.9),t.add(m);const M=new g(new nt(.05,.05,.75,8),s);M.position.set(-Si/2+2.4,.37,-1.6+p*1.9),t.add(M)}const d=[16732064,16765519,5227775,5242800,9395455];for(let p=0;p<16;p++){const m=new g(new qt(.34,10,8),qn(d[p%d.length],{roughness:.35}));m.position.set(-6+p%8*1.7,6.6+p%3*.4,-ke/2+1.2+Math.floor(p/8)*.7),m.scale.set(1,1.15,1),t.add(m);const M=new g(new N(.015,1.6,.015),qn(14209728));M.position.set(m.position.x,m.position.y-1.2,m.position.z),t.add(M)}[[-3,4],[3,4],[0,8]].forEach(([p,m])=>{const M=new g(new An(.55,.5,12,1,!0),qn(2762032));M.position.set(p,5.6,m),t.add(M);const w=new g(new qt(.18,10,8),new Bt({color:16769192}));w.position.set(p,5.35,m),t.add(w);const S=new be(16767392,.6,16,1.5);S.position.set(p,5.2,m),t.add(S)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([p,m,M])=>{const w=new be(m,M,26,1.3);w.position.set(p,5,-ke/2+6),t.add(w)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([p,m,M])=>{const w=new be(m,M,22,1.3);w.position.set(p,4.4,3.5),t.add(w)}),qi(t,{D:ke,doorW:r,H:6.5});const h=new Yt;h.position.set(0,0,-ke/2+7.4);const u=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));u.rotation.x=-Math.PI/2,u.position.y=.1,h.add(u),t.add(h);const f={minX:-Si/2+.9,maxX:Si/2-.9,minZ:-ke/2+.9,maxZ:ke/2-.9};let x=0;const y=p=>{x+=p,u.scale.setScalar(1+Math.sin(x*3)*.06)};return{scene:t,bounds:f,camDist:11,hotspot:{x:0,z:-ke/2+7.4,r:2.4},door:{x:0,z:ke/2-1.6,r:1.8},update:y}}const bn=22,ei=20,Dr=8;function Ln(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function mb(i){const t=new Ni;t.background=new se(12374754),t.fog=new xi(12374754,46,74),t.add(new Es(16777215,.95)),t.add(new Fi(14478591,10130564,.85));const e=new Ys(16773848,.75);e.position.set(-9,14,8),t.add(e);const n=Ln(9407361),s=Ln(15262938),o=Ln(11549236),r=Ln(3355962),a=(w,S,I,U,P,k,C)=>{const _=new g(new N(U,P,k),C);return _.position.set(w,S,I),t.add(_),_};a(0,-.1,0,bn,.2,ei,n),[-3.3,3.3].forEach(w=>{const S=new g(new N(.16,.02,ei-2),new Bt({color:15262412}));S.position.set(w,.02,0),t.add(S)}),[-6.6,0,6.6].forEach(w=>{const S=new g(new N(4.6,.02,.16),new Bt({color:14202954}));S.position.set(w+2.3,.02,-6.6),t.add(S)}),a(0,Dr/2,-ei/2,bn,Dr,.4,Ln(14209732)),a(-bn/2,1.4,0,.4,2.8,ei,Ln(14209732)),a(bn/2,1.4,0,.4,2.8,ei,Ln(14209732));const c=3.4;[-1,1].forEach(w=>{a(w*(bn/2+c/2)/2,Dr/2,ei/2,bn/2-c/2,Dr,.4,Ln(14209732))}),a(0,Dr-.5,ei/2,c,1,.4,Ln(14209732));const l=new g(new Se(bn,ei),new Bt({color:14215412}));l.rotation.x=Math.PI/2,l.position.y=Dr-.02,t.add(l);const d=5.4;a(0,d,-2,bn-2.4,.5,12,Ln(13815232)),a(0,d-.1,4,bn-2.4,.7,.25,o),a(0,d-.1,-8,bn-2.4,.7,.25,o),[-1,1].forEach(w=>{a(w*(bn/2-1.6),d-.1,-2,.25,.7,12,o),[-6.5,2.5].forEach(S=>{const I=new g(new nt(.28,.28,d,10),s);I.position.set(w*(bn/2-1.6),d/2,S),t.add(I)})});for(let w=0;w<4;w++){const S=new g(new N(bn-4,.1,.34),new Bt({color:16774882}));S.position.set(0,d-.3,-6.6+w*3.2),t.add(S)}[[-5,-3],[5,-3],[0,4]].forEach(([w,S])=>{const I=new be(16773334,.65,20,1.4);I.position.set(w,d-.8,S),t.add(I)}),[-6.6,0,6.6].forEach((w,S)=>{a(w,.09,-3,1.4,.18,6.4,Ln(13157562)),a(w,1.05,-3.6,.9,1.9,.75,s),a(w,1.55,-3.6+.4,.62,.5,.06,new Bt({color:2767432})),a(w,2.1,-3.6,1,.5,.85,o);const I=new g(new nt(.05,.05,.9,8),r);I.position.set(w+.5,1.6,-3.5),t.add(I),a(w+.5,1.1,-3.5,.12,.3,.14,r);const U=new g(new nt(.22,.2,.7,10),Ln(4155978));U.position.set(w+.9,.35,-1),t.add(U),S===1&&(a(w+2.3,.75,-3.4,1.9,.7,4.4,Ln(9056052)),a(w+2.3,1.35,-3.9,1.75,.55,2.2,Ln(6956072)),a(w+2.3,1.42,-3.9,1.86,.42,2.3,new Bt({color:10469580})),a(w+2.3,1.4,-3.4+1.15,1.5,.36,.1,new Bt({color:9417924})),a(w+2.3,1.4,-3.4-1.15,1.5,.36,.1,new Bt({color:9417924})),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([P,k])=>{const C=new g(new nt(.34,.34,.24,12),r);C.rotation.z=Math.PI/2,C.position.set(w+2.3+P*.95,.34,-3.4+k*1.5),t.add(C)}))});const h=-bn/2+3.4,u=-ei/2+3.2;a(h,1.4,u,5.2,2.8,4.4,s),a(h,1.6,u+2.15,4.6,1.6,.1,new Bt({color:9417924})),a(h-2.55,1.6,u,.1,1.6,3.8,new Bt({color:9417924})),a(h,.55,u-1.6,4.6,1.1,.5,Ln(9071172)),a(h,1.14,u-1.6,4.8,.08,.6,Ln(10123860));for(let w=0;w<3;w++){a(h,1.5+w*.5,u-2,4.2,.06,.35,Ln(12630180));for(let S=0;S<7;S++){const I=new g(new nt(.07,.07,.22,8),Ln([11553338,3828400,4889178,11573818][S%4]));I.position.set(h-1.8+S*.6,1.66+w*.5,u-2),t.add(I)}}const f=new be(16773848,.6,12,1.4);f.position.set(h,2.6,u),t.add(f),a(bn/2-1.6,2.6,-ei/2+2,.3,5.2,1.6,s),a(bn/2-1.75,4.4,-ei/2+2,.12,1.6,1.4,new Bt({color:2771578})),a(bn/2-1.75,3,-ei/2+2,.12,.9,1.3,new Bt({color:15262938})),a(-bn/2+1.2,.8,2.6,.8,1.6,.7,Ln(4872810)),qi(t,{D:ei,doorW:c,H:6.5});const x=new Yt;x.position.set(2.6,0,-3);const y=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y),t.add(x);const p={minX:-bn/2+.9,maxX:bn/2-.9,minZ:-ei/2+.9,maxZ:ei/2-.9};let m=0;const M=w=>{m+=w,y.scale.setScalar(1+Math.sin(m*2.4)*.05)};return{scene:t,bounds:p,camDist:12,hotspot:{x:2.6,z:-3,r:2.4},door:{x:0,z:ei/2-1.6,r:1.8},update:M}}const Hn=26,En=22,Ii=9;function Ne(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function gb(i){const t=new Ni;t.background=new se(13622760),t.fog=new xi(13622760,90,160),t.add(new Es(16777215,.95)),t.add(new Fi(15003903,10130568,.8));const e=new Ys(16774368,.6);e.position.set(-10,12,6),t.add(e);const n=Ne(13617597),s=Ne(14999250);Ne(3817286);const o=Ne(10133670,{metalness:.6,roughness:.35}),r=(rt,St,zt,lt,xt,Dt,Nt)=>{const te=new g(new N(lt,xt,Dt),Nt);return te.position.set(rt,St,zt),t.add(te),te};r(0,-.1,0,Hn,.2,En,n),r(0,Ii/2,-En/2,Hn,Ii,.4,s),r(Hn/2,Ii/2,0,.4,Ii,En,s);const a=3.6;[-1,1].forEach(rt=>{r(rt*(Hn/2+a/2)/2,Ii/2,En/2,Hn/2-a/2,Ii,.4,s)}),r(0,Ii-.6,En/2,a,1.2,.4,s),r(0,Ii,0,Hn,.3,En,Ne(15525852));const c=new Bt({color:14478068}),l=new g(new Se(60,26),c);l.rotation.y=Math.PI/2,l.position.set(-Hn/2-26,7,0),t.add(l);const d=new g(new N(24,.2,40),Ne(10263702));d.position.set(-Hn/2-12,-.1,0),t.add(d);for(let rt=0;rt<8;rt++){const St=new g(new N(.24,Ii-1.4,.18),Ne(12104358));St.position.set(-Hn/2+.3,Ii/2+.2,-En/2+1.6+rt*2.6),t.add(St)}r(-Hn/2+.4,.7,0,.5,1.4,En-1.6,Ne(13157044)),r(-Hn/2+.4,Ii-.5,0,.5,.6,En-1.6,Ne(13157044));const h=new g(new N(11,.2,22),Ne(9145222));h.position.set(-Hn/2-5.2,.4,-2),t.add(h);for(let rt=0;rt<5;rt++){const St=new g(new N(.18,.04,3.2),Ne(15131346));St.position.set(-Hn/2-2.6,.52,-8+rt*3.6),t.add(St)}const u=-Hn/2-3.4,f=new g(new nt(2,2,15,18),Ne(15921906));f.rotation.x=Math.PI/2,f.position.set(u,3.4,1),t.add(f);const x=new g(new nt(2.02,2.02,15,18,1,!0,Math.PI,Math.PI),Ne(11120307));x.rotation.x=Math.PI/2,x.position.set(u,3.4,1),t.add(x);const y=new g(new N(.16,.34,12.6),Ne(2765112));y.position.set(u+1.95,4,1),t.add(y);for(let rt=0;rt<16;rt++){const St=new g(new N(.1,.26,.26),Ne(1909801));St.position.set(u+2.02,4,-4.6+rt*.78),t.add(St)}const p=new g(new N(.1,.16,13.4),Ne(11549236));p.position.set(u+1.96,2.9,1),t.add(p);const m=new g(new An(2,3.2,18),Ne(15921906));m.rotation.x=Math.PI/2,m.position.set(u,3.4,-8.6),t.add(m);const M=new c0;M.moveTo(0,0),M.lineTo(0,4.6),M.lineTo(3,0),M.closePath();const w=new vl(M,{depth:.3,bevelEnabled:!1}),S=new g(w,Ne(11549236));S.rotation.y=Math.PI/2,S.position.set(u+.15,4.6,-6.9),t.add(S);const I=new c0;I.moveTo(.1,1.9),I.lineTo(.1,2.7),I.lineTo(1.35,1.9),I.closePath();const U=new vl(I,{depth:.34,bevelEnabled:!1}),P=new g(U,Ne(15921906));P.rotation.y=Math.PI/2,P.position.set(u+.13,4.6,-6.9),t.add(P);const k=new g(new N(.3,.3,5.4),Ne(15263978));k.position.set(u,3.6,-8.4),t.add(k);const C=new g(new An(2,3,18),Ne(15921906));C.rotation.x=-Math.PI/2,C.position.set(u,3.4,9.8),t.add(C);const _=new g(new nt(.9,.9,3.4,14),Ne(14211290));_.rotation.x=Math.PI/2,_.position.set(u+2.4,1.7,2.6),t.add(_);const v=new g(new Zn(.82,14),Ne(2304560));v.rotation.y=Math.PI/2,v.position.set(u+2.42,1.7,4.32),t.add(v);const F=new g(new N(.26,.3,6),Ne(15000806));F.position.set(u+1,2.6,1),F.rotation.z=-.06,t.add(F),[[-5.2],[3.6]].forEach(([rt])=>{const St=new g(new nt(.1,.1,1.5,8),Ne(9212310));St.position.set(u+.6,1.6,rt),t.add(St);const zt=new g(new nt(.55,.55,.3,12),Ne(2369580));zt.rotation.z=Math.PI/2,zt.position.set(u+.6,.85,rt),t.add(zt)});const L=new g(new N(2.6,1.5,1.6),Ne(13157560));L.position.set(-Hn/2-1.3,2.6,6.2),t.add(L);const O=new g(new Se(80,30),new Bt({color:14478068}));O.rotation.y=Math.PI/2,O.position.set(-Hn/2-40,8,0),t.add(O);for(let rt=0;rt<6;rt++){const St=-9.5+rt*3.8;r(St,.55,-En/2+1.5,3,1.1,.9,Ne(12104358)),r(St,1.14,-En/2+1.5,3.2,.08,1.1,Ne(14209734)),r(St,1.75,-En/2+1.05,.5,.5,.1,new Bt({color:2767432})),r(St,2.35,-En/2+.7,3.4,.5,.1,new Bt({color:2050666})),r(St,2.05,-En/2+.8,.12,1,.12,o)}const H=6.4;r(0,H,-2,8,2,.25,Ne(1712688)),[-.6,-.15,.3,.75].forEach(rt=>{r(0,H+rt,-1.86,7.4,.18,.04,new Bt({color:14214304}))}),r(-2.4,H+1.15,-2,.06,.5,.06,o),r(2.4,H+1.15,-2,.06,.5,.06,o),[-1,1].forEach(rt=>{for(let St=0;St<3;St++){const zt=2+St*2.2;for(let lt=0;lt<4;lt++){const xt=rt*(2.2+lt*.62);r(xt,.45,zt,.56,.1,1.7,Ne(3820122)),r(xt,.72,zt-.75,.56,.5,.1,Ne(3820122))}}});for(let rt=0;rt<4;rt++){const St=-8+rt*1.8,zt=new g(new nt(.06,.06,1,8),o);zt.position.set(St,.5,4.4),t.add(zt);const lt=new g(new nt(.18,.18,.06,10),o);if(lt.position.set(St,.03,4.4),t.add(lt),rt<3){const xt=new g(new N(1.8,.07,.02),Ne(9058890));xt.position.set(St+.9,.9,4.4),t.add(xt)}}[[-6,2],[0,2],[6,2],[-6,-6],[6,-6]].forEach(([rt,St])=>{const zt=new g(new N(3,.08,1),new Bt({color:16775400}));zt.position.set(rt,Ii-.22,St),t.add(zt)}),[[-6,0],[6,0]].forEach(([rt,St])=>{const zt=new be(16773848,.6,24,1.4);zt.position.set(rt,Ii-1,St),t.add(zt)}),qi(t,{D:En,doorW:a,H:6.5});const z=new Yt;z.position.set(0,0,-En/2+5);const J=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));J.rotation.x=-Math.PI/2,J.position.y=.06,z.add(J),t.add(z);const X={minX:-Hn/2+.9,maxX:Hn/2-.9,minZ:-En/2+.9,maxZ:En/2-.9};let at=0;const pt=rt=>{at+=rt,J.scale.setScalar(1+Math.sin(at*2.3)*.05)};return{scene:t,bounds:X,camDist:13,hotspot:{x:0,z:-En/2+5,r:2.4},door:{x:0,z:En/2-1.6,r:1.8},update:pt}}const ni=30,ii=26,Yn=11;function ve(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function _b(i){const t=new Ni;t.background=new se(13161692),t.fog=new xi(13161692,70,130),t.add(new Es(16777215,.95)),t.add(new Fi(15134968,10130568,.85));const e=new Ys(16773848,.7);e.position.set(-10,16,10),t.add(e);const n=ve(11117722),s=ve(14867920);ve(15526886);const o=ve(3356219),r=ve(11023406),a=ve(9409948,{metalness:.5,roughness:.45}),c=(C,_,v,F,L,O,H)=>{const z=new g(new N(F,L,O),H);return z.position.set(C,_,v),t.add(z),z};c(0,-.1,0,ni,.2,ii,n),c(0,-.16,-9.6,ni,.2,6.4,ve(7039074));for(let C=0;C<34;C++)c(-ni/2+.6+C*.88,.02,-9.6,.3,.14,6.2,ve(6116168));[-10.9,-8.3].forEach(C=>{c(0,.14,C,ni,.14,.16,a)}),c(0,.12,-6.3,ni,.24,.6,s),c(0,.03,-6.85,ni,.02,.24,new Bt({color:14202954}));for(let C=0;C<8;C++)c(-12+C*3.4,.03,-5.2,1.4,.02,.14,new Bt({color:14202954}));c(0,Yn/2,-ii/2,ni,Yn,.5,s),c(-ni/2,Yn/2,0,.5,Yn,ii,s),c(ni/2,Yn/2,0,.5,Yn,ii,s);const l=3.6;[-1,1].forEach(C=>{c(C*(ni/2+l/2)/2,Yn/2,ii/2,ni/2-l/2,Yn,.5,s)}),c(0,Yn-.7,ii/2,l,1.4,.5,s),c(0,Yn,0,ni,.3,ii,ve(14209734));for(let C=0;C<7;C++){const _=-11+C*3.8,v=new g(new Rn(9.4,.14,6,18,Math.PI),a);v.position.set(0,Yn-6.4,_),v.rotation.z=0,v.scale.set(1,.52,1),t.add(v),c(0,Yn-5.6,_,.1,.1,.1,a)}[-1,1].forEach(C=>{const _=new g(new N(ni,.18,9.4),ve(12894132));_.position.set(0,Yn-2.6,C*4.4),_.rotation.x=C*.3,t.add(_)}),c(0,Yn-2.2,0,ni-2,.1,1.5,new Bt({color:15266552})),[-12,-6,6,12].forEach(C=>{[-3,6.6].forEach(_=>{c(C,Yn/2-1.6,_,.42,Yn-3.2,.42,ve(12104356)),c(C,Yn-3.3,_,1.1,.3,1.1,ve(10130568))})}),[-9,-3,3,9].forEach(C=>{const _=new g(new An(.62,.4,12),ve(10133670));_.position.set(C,6.6,1.6),t.add(_);const v=new g(new qt(.22,10,8),new Bt({color:16773327}));v.position.set(C,6.36,1.6),t.add(v)});const d=new be(16773330,.5,26,1.6);d.position.set(0,6.2,1.6),t.add(d);const h=-9.5,u=(C,_)=>{c(C,2.6,h,_,2.4,2.9,ve(4156242)),c(C,3.9,h,_-.2,.42,2.5,ve(14210764)),c(C,1.35,h,_,.3,2.7,o),c(C,3.05,h+1.48,_-.5,1,.06,ve(15262932));const v=Math.floor((_-1.2)/.95);for(let L=0;L<v;L++){const O=C-(_-1.4)/2+L*((_-1.4)/Math.max(1,v-1));c(O,3.08,h+1.52,.62,.72,.05,ve(2767428))}[-1,1].forEach(L=>{c(C+L*(_-.9)/2,2.5,h+1.5,.8,2,.06,ve(3100994)),c(C+L*(_-.9)/2,3,h+1.54,.5,.6,.04,ve(2767428))}),[-1,1].forEach(L=>{const O=C+L*(_/2-2.2);c(O,.95,h,1.9,.5,2.2,o),[-.7,.7].forEach(H=>{[-.75,.75].forEach(z=>{const J=new g(new nt(.44,.44,.18,12),ve(2829874));J.rotation.x=Math.PI/2,J.rotation.z=Math.PI/2,J.position.set(O+z,.44,h+H),t.add(J)})})});const F=new be(16771512,.25,10,1.8);F.position.set(C,3.1,h+1),t.add(F)};u(-4.6,11.4),u(-13.4,6.4);const f=8.6;c(f,2.5,h,9.4,2.3,2.9,ve(10104618)),c(f,3.85,h,8.8,.4,2.5,ve(14210764)),c(f,1.3,h,9.4,.3,2.7,o),c(f+3.4,3.1,h,2.4,2.8,2.9,ve(10104618)),c(f+4.55,3.5,h,.1,1.2,2.2,ve(1976883)),[-1,1].forEach(C=>{c(f+3.4,3.5,h+C*1.48,1.6,1,.06,ve(1976883))}),c(f+5,1.9,h,1,1.1,2.6,ve(9054758)),[-.9,.9].forEach(C=>{const _=new g(new Zn(.2,12),new Bt({color:16774872}));_.rotation.y=Math.PI/2,_.position.set(f+5.52,1.95,h+C),t.add(_)}),c(f,2.05,h+1.48,8.6,.3,.05,ve(15262932)),c(f-1,3,h+1.52,1.5,.7,.05,ve(15262932)),c(f-4.9,1.7,h,.5,.7,1.6,o),c(f-1.6,4.5,h,.1,.8,.1,a),c(f-1.6,5,h,1.6,.1,.1,a),c(-3.6,5,-1.6,5.6,2,.24,o);const x=new g(new Se(5.3,1.75),new Bt({color:1055266}));x.position.set(-3.6,5,-1.46),t.add(x);for(let C=0;C<4;C++)c(-5.8,5.55-C*.36,-1.45,3,.12,.03,new Bt({color:14202954})),c(-1.9,5.55-C*.36,-1.45,1.1,.12,.03,new Bt({color:5949600}));c(-3.6,6.35,-1.6,5.9,.2,.34,a),[-1,1].forEach(C=>c(-3.6+C*2.6,6.6,-1.6,.1,.6,.1,a));const y=new g(new nt(.85,.85,.24,24),o);y.rotation.x=Math.PI/2,y.position.set(6.5,6.4,-2.2),t.add(y);const p=new g(new Zn(.72,24),new Bt({color:16052970}));p.position.set(6.5,6.4,-2.07),t.add(p),[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(C=>{c(6.5+Math.sin(C)*.55,6.4+Math.cos(C)*.55,-2.05,.06,.16,.03,o)});const m=c(6.5,6.4+.22,-2.04,.05,.44,.03,o);m.rotation.z=.4;const M=c(6.5,6.4+.3,-2.03,.04,.6,.03,o);M.rotation.z=-1.1,[-9,-4.5,0,4.5,9].forEach(C=>{c(C,1.5,-ii/2+.6,3,1,.7,ve(9407104)),c(C,2.15,-ii/2+.62,3.2,.3,.8,s);for(let _=0;_<7;_++)c(C-1.2+_*.4,2.5,-ii/2+.72,.05,.9,.05,ve(10133670));c(C,3.5,-ii/2+.45,2.4,.9,.1,ve(2771562)),c(C,3.5,-ii/2+.5,1.4,.2,.04,new Bt({color:14209728}))}),[-8,-2,4,10].forEach(C=>{c(C,.45,1,2.6,.16,.8,ve(9071178)),c(C,.72,.62,2.6,.5,.12,ve(9071178)),[-1.1,1.1].forEach(_=>c(C+_,.22,1,.12,.44,.7,o))});const w=c(-11,.9,4.2,1.6,.2,.9,ve(10133670));w.position.y=.85,c(-11,1.35,3.8,.08,.9,.08,ve(10133670)),[-.6,.6].forEach(C=>{const _=new g(new nt(.22,.22,.1,10),o);_.rotation.z=Math.PI/2,_.position.set(-11+C,.55,4.2),t.add(_)}),c(-9.4,.35,4.4,.7,.7,.5,ve(10111546)),c(-9.4,.85,4.4,.6,.4,.45,ve(3824250)),c(-12.5,1.1,8,3.4,2.2,2,ve(13156526)),c(-12.5,2.35,8,3.8,.3,2.4,r),c(-12.5,1.55,7,3,.2,.5,ve(9077880));for(let C=0;C<6;C++)c(-13.7+C*.5,1.95,6.95,.24,.3,.2,ve([11553338,3828400,4889178][C%3]));c(-12.5,3,8,2,.6,.1,new Bt({color:15262416})),qi(t,{D:ii,doorW:l,H:6.5});const S=new Yt;S.position.set(0,0,-4.4);const I=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));I.rotation.x=-Math.PI/2,I.position.y=.06,S.add(I),t.add(S);const U={minX:-ni/2+1,maxX:ni/2-1,minZ:-ii/2+1,maxZ:ii/2-1};let P=0;const k=C=>{P+=C,I.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:U,camDist:14,hotspot:{x:0,z:-4.4,r:2.4},door:{x:0,z:ii/2-1.6,r:1.8},update:k}}const gs=6.5,Tn=11.4;function si(i,t={}){return new Zt({color:i,roughness:.8,metalness:.05,...t})}function xb(i){const t=new Ni;t.background=new se(14207152),t.fog=new xi(14207152,60,150),t.add(new Es(16777215,.9)),t.add(new Fi(16773340,10130568,.8));const e=new Ys(16771524,.85);e.position.set(-12,10,14),t.add(e);const n=si(9075298),s=si(14208440),o=si(3356219),r=si(11569722,{metalness:.6,roughness:.4}),a=si(10133670,{metalness:.5,roughness:.4}),c=(H,z,J,X,at,pt,rt)=>{const St=new g(new N(X,at,pt),rt);return St.position.set(H,z,J),t.add(St),St},l=new g(new nt(Tn+.6,Tn+.6,.3,40),n);l.position.y=-.15,t.add(l);const d=new g(new nt(Tn+.6,Tn+.6,.4,40),s);d.position.y=gs,t.add(d);const h=new g(new nt(Tn,Tn,1.05,40,1,!0),si(13287336));h.position.y=.52,t.add(h);const u=new g(new nt(Tn,Tn,gs-1.05,40,1,!0),new Bt({color:13621460,transparent:!0,opacity:.16,side:Re}));u.position.y=1.05+(gs-1.05)/2,t.add(u);for(let H=0;H<20;H++){const z=H/20*Math.PI*2,J=new g(new N(.14,gs-1.05,.14),s);J.position.set(Math.sin(z)*Tn,1.05+(gs-1.05)/2,Math.cos(z)*Tn),J.rotation.y=z,t.add(J)}const f=new g(new Rn(Tn-.05,.06,6,44),r);f.rotation.x=Math.PI/2,f.position.y=1.08,t.add(f);const x=new g(new nt(4.2,4.2,gs,28),si(12103064));x.position.y=gs/2,t.add(x);const y=new g(new nt(4.26,4.26,.5,28),new Bt({color:16049864}));y.position.y=4.6,t.add(y),[0,Math.PI].forEach(H=>{const z=new g(new N(1.8,2.4,.16),r);z.position.set(Math.sin(H)*4.25,1.2,Math.cos(H)*4.25),z.rotation.y=H,t.add(z);const J=new g(new N(.06,2.4,.2),o);J.position.set(Math.sin(H)*4.3,1.2,Math.cos(H)*4.3),J.rotation.y=H,t.add(J)}),[0,Math.PI].forEach(H=>{const z=new g(new N(.9,.26,.1),new Bt({color:16756810}));z.position.set(Math.sin(H)*4.28,2.65,Math.cos(H)*4.28),z.rotation.y=H,t.add(z)});for(let H=0;H<5;H++){const z=H/5*Math.PI*2+.5,J=Math.sin(z)*6,X=Math.cos(z)*6,at=c(J,.46,X,2.2,.14,.62,si(9071178));at.rotation.y=z;const pt=c(J-Math.sin(z)*.3,.78,X-Math.cos(z)*.3,2.2,.5,.1,si(9071178));pt.rotation.y=z}const p=c(4.2,.9,-7.6,.5,1.8,.5,a);p.rotation.y=.6;const m=new g(new nt(.24,.28,1.3,12),r);m.rotation.z=1.1,m.position.set(4.2,1.95,-7.6),t.add(m),c(-6.4,.55,-5.2,2.6,1.1,1.1,si(13155750)),c(-6.4,1.18,-5.2,2.8,.1,1.3,s);for(let H=0;H<5;H++)c(-7.4+H*.5,1.3,-5.2,.3,.24,.06,si([14207144,11553338,3828400][H%3]));c(-6.4,2.5,-5.2,2.6,.1,.9,si(11553338)),[-7.4,-5.4].forEach(H=>c(H,1.85,-5.2,.08,1.3,.08,a));for(let H=0;H<12;H++){const z=H/12*Math.PI*2,J=new g(new Zn(.26,12),new Bt({color:16773844}));J.rotation.x=Math.PI/2,J.position.set(Math.sin(z)*8.6,gs-.22,Math.cos(z)*8.6),t.add(J)}const M=new be(16773330,.55,26,1.6);M.position.set(0,4.4,6.5),t.add(M);const w=new g(new nt(90,90,.4,30),si(11050116));w.position.y=-10,t.add(w);const S=[9075302,8022614,10127988,7299410];let I=7;const U=()=>(I=(I*1103515245+12345)%2147483648,I/2147483648);for(let H=0;H<44;H++){const z=U()*Math.PI*2,J=18+U()*44,X=4+U()*9,at=3+U()*5,pt=new g(new N(at,X,at),si(S[H%4]));if(pt.position.set(Math.sin(z)*J,-10+X/2,Math.cos(z)*J),t.add(pt),J<40){const rt=new g(new N(at*.7,X*.55,.1),new Bt({color:H%3===0?15915168:4872806}));rt.position.set(Math.sin(z)*(J-at/2-.06),-10+X/2,Math.cos(z)*(J-at/2-.06)),rt.rotation.y=z,t.add(rt)}}const P=new g(new N(34,.2,9),new Bt({color:4881034}));P.position.set(-14,-9.7,-42),P.rotation.y=.4,t.add(P);const k=new g(new nt(88,88,30,30,1,!0),new Bt({color:14207152,side:ri}));k.position.y=1,t.add(k);const C=3.2;c(0,gs/2,Tn-.1,C+1.4,gs,.4,si(13287336)),c(0,2.4,Tn+.06,C,3.4,.12,si(9075298)),c(0,2.4,Tn+.13,C-.4,2.6,.08,new Bt({color:15260868})),qi(t,{D:Tn*2,doorW:C,H:5.4});const _=new Yt;_.position.set(0,0,-8.2);const v=new g(new Xi(1.5,1.85,28),new Bt({color:16767370,transparent:!0,opacity:.5,side:Re}));v.rotation.x=-Math.PI/2,v.position.y=.06,_.add(v),t.add(_);const F={minX:-Tn+.9,maxX:Tn-.9,minZ:-Tn+.9,maxZ:Tn-.9};let L=0;const O=H=>{L+=H,v.scale.setScalar(1+Math.sin(L*2.4)*.05)};return{scene:t,bounds:F,camDist:12,hotspot:{x:0,z:-8.2,r:2.4},door:{x:0,z:Tn-1.6,r:1.8},update:O}}const wb={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function _e(i,t={}){return new Zt({color:i,roughness:.9,metalness:0,...t})}let fo=null;function vb(){if(fo)return fo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return fo=new en(i),fo.colorSpace=we,fo.wrapS=fo.wrapT=$e,fo.repeat.set(5,12),fo}let po=null;function yb(){if(po)return po;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return po=new en(i),po.colorSpace=we,po.wrapS=po.wrapT=$e,po.repeat.set(4,14),po}let mo=null;function Mb(){if(mo)return mo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return mo=new en(i),mo.colorSpace=we,mo.wrapS=mo.wrapT=$e,mo.repeat.set(4,14),mo}let go=null;function Sb(){if(go)return go;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return go=new en(i),go.colorSpace=we,go.wrapS=go.wrapT=$e,go.repeat.set(1,6),go}function bb(i){if(i.id==="gem")return ob(i);if(i.id==="mosque")return ab();if(i.id==="pyramids")return lb();if(i.id==="uni")return db();if(i.id==="mall")return ub();if(i.id==="cinema")return fb();if(i.id==="party")return pb();if(i.id==="station")return mb();if(i.id==="airport")return gb();if(i.id==="train")return _b();if(i.id==="tower")return xb();const t=new Ni;t.background=new se(2365478),t.fog=new xi(2365478,26,48);const e=wb[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new N(a,.2,c),_e(5521978)),u=new g(new N(2.4,.04,c-1),_e(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new Zt({map:Sb(),roughness:1})),t.add(u));const f=_e(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([L,O,H,z,J,X])=>{const at=new g(new N(z,J,X),f);at.position.set(L,O,H),t.add(at)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([F,L])=>{const O=new g(new N(a/2-x/2,l,.3),f);O.position.set(F,l/2,L),t.add(O)});const y=new g(new N(x,.8,.3),f);y.position.set(0,l-.4,c/2),t.add(y),qi(t,{D:c,doorW:x,H:l});const p=new g(new N(a,.2,c),_e(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let F=0;F<5;F++){const L=new g(new N(a,.22,.3),_e(2760218));L.position.set(0,l-.16,-c/2+2.6+F*5.2),t.add(L)}[6,-2,-9].forEach(F=>{const L=new be(16763274,7,14,2);L.position.set(0,l-.8,F),t.add(L)}),[-1,1].forEach(F=>{for(let L=0;L<9;L++){const O=new g(new qt(.07,6,5),_e(16767392,{emissive:16757575,emissiveIntensity:1.6}));O.position.set(F*(a/2-1.9),l-.7,-c/2+2+L*2.8),t.add(O)}})}if(i.interior){const F=new ec().load("/emy-world-3d/"+i.interior);F.colorSpace=we;const L=960/1200,O=a/l;o?(F.repeat.set(1,l/a*L),F.offset.set(0,.22)):s?(F.repeat.set(1,l/a*L),F.offset.set(0,.3)):n?(F.repeat.set(1,l/a*L),F.offset.set(0,.47)):O>L?(F.repeat.set(L/O,1),F.offset.set((1-L/O)/2,0)):(F.repeat.set(1,O/L),F.offset.set(0,(1-O/L)/2));const H=new g(new Se(a-.3,l-.2),new Bt({map:F,toneMapped:!1}));H.position.set(0,(l-.2)/2,-c/2+.19),t.add(H)}const m=new g(new Se(6,1.7),new Bt({map:A2(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const pt=new g(new Se(11,5.4),new Bt({color:16773839}));pt.position.set(0,2.6,-c/2+.3),t.add(pt);const rt=new g(new N(11.8,6.2,.3),_e(1774112));rt.position.set(0,2.6,-c/2+.05),t.add(rt)}const F=_e(6039090),L=_e(6958138),O=_e(2756632),H=5,z=4,J=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),X=_e(2831696),at=_e(9068357);for(let pt=0;pt<H;pt++)for(const rt of[-1,1])for(let St=0;St<z;St++){const zt=rt*(1.7+St*.92),lt=-4.9+pt*1.5,xt=.06+pt*.13,Dt=new Yt;Dt.position.set(zt,xt,lt),t.add(Dt);const Nt=new g(new N(.66,xt+.06,.7),O);Nt.position.y=-(xt+.06)/2+.02,Dt.add(Nt);const te=new g(new N(.64,.16,.6),F);te.position.set(0,.3,.02),Dt.add(te);const Qt=new g(new N(.64,.62,.13),L);Qt.position.set(0,.6,-.24),Qt.rotation.x=-.14,Dt.add(Qt);const Ct=new g(new N(.5,.16,.14),F);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Dt.add(Ct);for(const Ut of[-1,1]){const dt=new g(new N(.09,.12,.58),O);dt.position.set(Ut*.365,.44,0),Dt.add(dt)}if(J.has(`${pt}-${rt>0?1:0}-${St}`)){const Ut=new g(new Li(.16,.22,3,10),X);Ut.position.set(0,.62,-.06),Ut.scale.set(1,1,.7),Dt.add(Ut);const dt=new g(new qt(.095,12,10),at);dt.position.set(0,.94,-.08),Dt.add(dt);const E=new g(new qt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),_e(2759700));E.position.set(0,.95,-.09),Dt.add(E);for(const tt of[-1,1]){const j=new g(new Li(.075,.22,3,8),X);j.position.set(tt*.1,.4,.2),j.rotation.x=Math.PI*.42,Dt.add(j)}}}}else if(r){h.material=new Zt({map:o?Mb():s?yb():vb(),roughness:1});const F=_e(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(H=>{[-1,1].forEach(z=>{const J=H.z0-H.z1,X=new g(new N(.4,l,J),F);if(X.position.set(z*H.x,l/2,(H.z0+H.z1)/2),t.add(X),H.x>a/2-2.5){const at=new g(new N(.1,.5,J-.4),_e(o?9187130:s?3108730:12077119));at.position.set(z*(H.x-.24),2.9,(H.z0+H.z1)/2),t.add(at)}})});const O=new g(new N(a,l,.4),F);if(O.position.set(0,l/2,-c/2-.1),t.add(O),n){const H=new Yt;H.position.set(-3.1,0,7.5);const z=new g(new N(2.6,2.5,2.2),_e(15786696));z.position.y=1.25,H.add(z);for(let St=0;St<5;St++){const zt=new g(new N(.5,2.5,2.22),_e(St%2?12077119:15786696));zt.position.set(-1.04+St*.52,1.25,0),H.add(zt)}const J=new g(new N(2.8,.14,2.4),_e(15258798));J.position.y=1.05,H.add(J);const X=new g(new N(2.9,.12,1.1),_e(12077119));X.position.set(0,2.7,1.5),X.rotation.x=-.22,H.add(X),t.add(H);const at=new Yt;at.position.set(3.2,0,5.5);const pt=new g(new N(1.8,.1,.5),_e(9071172));pt.position.y=.45,at.add(pt);const rt=new g(new N(1.8,.45,.1),_e(9071172));rt.position.set(0,.75,-.2),at.add(rt),[-.7,.7].forEach(St=>{const zt=new g(new N(.12,.45,.42),_e(7032625));zt.position.set(St,.22,0),at.add(zt)}),t.add(at)}(s||o)&&([-2.6,2.6].forEach((H,z)=>{const J=new Yt;J.position.set(H,0,o?z?.4:3.8:z?4.6:8.4);const X=new g(new nt(.72,.72,.08,20),_e(15127472));X.position.y=.74,J.add(X);const at=new g(new nt(.07,.09,.74,8),_e(4864556));at.position.y=.37,J.add(at);const pt=new g(new nt(.34,.34,.06,12),_e(3812900));pt.position.y=.03,J.add(pt),[-1,1].forEach(rt=>{const St=new g(new N(.5,.06,.5),_e(9071172));St.position.set(rt*.95,.46,0),J.add(St);const zt=new g(new N(.06,.5,.5),_e(9071172));zt.position.set(rt*1.18,.72,0),J.add(zt);const lt=new g(new N(.44,.44,.06),_e(7032625));lt.position.set(rt*.95,.22,0),J.add(lt)}),t.add(J)}),[-1,1].forEach(H=>{const z=new g(new nt(.42,.32,.7,10),_e(11037002));z.position.set(H*(a/2-1.6),.35,2.2),t.add(z);const J=new g(new qt(.55,10,8),_e(4156218));J.position.set(H*(a/2-1.6),1.05,2.2),t.add(J)})),[8,1,-6].forEach(H=>{[-1,1].forEach(z=>{const J=new g(new nt(.07,.09,3.2,8),_e(3813414));J.position.set(z*(a/2-.9),1.6,H),t.add(J);const X=new g(new qt(.16,10,8),_e(16767392,{emissive:16757575,emissiveIntensity:1.4}));X.position.set(z*(a/2-.9),3.3,H),t.add(X);const at=new be(16760954,5,11,2);at.position.set(z*(a/2-.9),3.2,H),t.add(at)})})}else if(e==="gallery"){for(let F=0;F<4;F++){const L=new g(new N(1.6,1.1,1.6),_e(15128248));L.position.set(-3.9+F*2.6,.55,-4.6),t.add(L);const O=new g(new N(1.2,1.2,1.2),_e(10475240,{transparent:!0,opacity:.35,roughness:.1}));O.position.set(-3.9+F*2.6,1.8,-4.6),t.add(O);const H=new g(new Il(.32,0),_e(16767370,{emissive:6967840}));H.position.set(-3.9+F*2.6,1.8,-4.6),t.add(H)}[-1,1].forEach(F=>{const L=new g(new nt(.5,.55,l,10),_e(15128248));L.position.set(F*(a/2-.8),l/2,2),t.add(L)})}else{const F=new g(new nt(1.4,1.4,.15,16),_e(15128248));F.position.set(0,.9,-4.5),t.add(F);const L=new g(new nt(.16,.16,.9,8),_e(7034176));L.position.set(0,.45,-4.5),t.add(L);const O=new g(new N(5,2.4,.5),_e(9136970));O.position.set(-5,1.2,-c/2+.5),t.add(O);const H=new g(new Zn(2.4,20),_e(14048384));H.rotation.x=-Math.PI/2,H.position.set(0,.02,-2.5),t.add(H)}const M=new Yt;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const w=new g(new Rn(r?.9:1.2,r?.07:.09,8,24),_e(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));w.rotation.x=-Math.PI/2,w.position.y=.06,M.add(w);const S=new g(new Zn(r?.55:.75,20),_e(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));S.rotation.x=-Math.PI/2,S.position.y=.03,M.add(S);const I=new be(16763274,n?2.5:5,6,2);if(I.position.set(0,1.2,0),M.add(I),r){const F=new g(new nt(.02,.02,2.2,6),_e(2761504));F.position.y=l-1.1,M.add(F);const L=new g(new An(.5,.42,12,1,!0),_e(9071162,{side:Re}));L.position.y=l-2.3,M.add(L);const O=new g(new qt(.15,10,8),_e(16769968,{emissive:16760944,emissiveIntensity:1.6}));O.position.y=l-2.45,M.add(O)}t.add(M);const U=new Fi(16770756,4864564,1.25);t.add(U);const P=new be(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const F=new be(16765600,12,16,2);F.position.set(0,l-1.4,c/2-3.2),t.add(F)}const k=new be(11059455,40,20,2);k.position.set(0,3,-c/2+1.4),t.add(k);const C=new be(16752320,24,18,2);C.position.set(-5,2.6,-4),t.add(C);let _=0;const v=F=>{_+=F,S.scale.setScalar(1+Math.sin(_*2.2)*.08),w.scale.setScalar(1+Math.sin(_*3)*.04),I.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:v}}const dl=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],nc=dl.length;let Jc=null;function R1(){if(Jc)return Jc;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Jc=new en(i),Jc}function Bs(i,t={}){return new Zt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function Eb(i,t){const e=new Yt,n=Bs(t),s=Bs(new se(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Bs(1781611),r=Bs(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new nt(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new qt(.055,8,6),Bs(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const x=f/8*Math.PI*2,y=new g(new N(.014,.3,.014),o);y.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(y)}const l=new g(new An(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new qt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new nt(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new Rn(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new nt(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new nt(.078,.078,.06,14),Bs(8004624));r.position.y=.12,e.add(r);const a=new g(new nt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new nt(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new nt(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new nt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new qt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new nt(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new nt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new qt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Bs(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new Il(.072,0),r),u=new W(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new Li(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new qt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new An(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new Rn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new N(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new nt(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new nt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new nt(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new Zn(.105,20),Bs(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new qt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new nt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new nt(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new N(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new qt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new Rn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new nt(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new nt(.155,.155,.012,16),Bs(16250086));r.position.y=.265,e.add(r);const a=new g(new Rn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new nt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new nt(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new N(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let _o=null;function Tb(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;_o=_o||new t,_o.state==="suspended"&&_o.resume();const e=_o.currentTime;[880,1320].forEach((n,s)=>{const o=_o.createOscillator(),r=_o.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(_o.destination),o.start(a),o.stop(a+.36)})}catch{}}function Ab({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(y,p,m,M,w){const S=new Yt;S.position.set(p,m,M);const I=Eb(y.kind,y.color);I.scale.setScalar(.75),S.add(I);const U=[];I.traverse(C=>{C.isMesh&&C.material&&C.material.emissiveIntensity!==void 0&&U.push(C.material)});const P=new Jm(new o0({map:R1(),color:y.color,transparent:!0,blending:Gr,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,S.add(P),w.add(S);const k={def:y,group:S,glow:P,mats:U,baseY:m,phase:Math.random()*6.28,scene:w};return n.push(k),k}function c(y){y.scene.remove(y.group),y.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(y);p>=0&&n.splice(p,1)}function l(y,p,m){const M=[];for(let w=0;w<14;w++){const S=new Jm(new o0({map:R1(),color:m,transparent:!0,blending:Gr,depthWrite:!1,opacity:1})),I=Math.random()*Math.PI*2,U=.6+Math.random()*1.4;S.position.copy(p),S.scale.setScalar(.14+Math.random()*.1),S.userData.v=new W(Math.cos(I)*(.6+Math.random()),U,Math.sin(I)*(.6+Math.random())),y.add(S),M.push(S)}s.push({sprites:M,life:0})}function d(y){const p=y.group.position.clone();p.y+=.25;const m=y.scene,M=y.def.color;c(y),l(m,p,M),Tb(e.size),e.has(y.def.id)||e.add(y.def.id),i&&i(y.def,e.size),e.size>=nc&&!r&&(r=!0,t&&t())}function h(y,p){dl.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const M=p.places.get(m.street.near);if(!M)return;const w=M.entrance.x-M.center.x,S=M.entrance.z-M.center.z,I=Math.hypot(w,S)||1,U=w/I,P=S/I,k=M.entrance.x+U*2.6-P*m.street.side*3.4,C=M.entrance.z+P*2.6+U*m.street.side*3.4,_=(p.heightAt(k,C)||0)+.78;a(m,k,_,C,y)})}function u(y,p){dl.filter(m=>m.place===y).forEach(m=>{if(e.has(m.id)||n.some(I=>I.def.id===m.id))return;const M=p.bounds,w=m.side*Math.max(1.2,M.maxX-1.9),S=M.minZ+m.depth*(M.maxZ-M.minZ);a(m,w,.78,S,p.scene)})}function f(y,p,m){o+=y;for(let M=n.length-1;M>=0;M--){const w=n[M];if(!(w.scene===m))continue;w.group.position.y=w.baseY+Math.sin(o*1.7+w.phase)*.07,w.group.rotation.y+=y*.9;const I=.55+.45*Math.sin(o*2.4+w.phase);w.glow.scale.setScalar(.72+I*.3),w.glow.material.opacity=.22+I*.22;for(const k of w.mats)k.emissiveIntensity=.34+I*.42;const U=w.group.position.x-p.x,P=w.group.position.z-p.z;U*U+P*P<1.15*1.15&&d(w)}for(let M=s.length-1;M>=0;M--){const w=s[M];w.life+=y;const S=w.life/.85;for(const I of w.sprites)I.position.addScaledVector(I.userData.v,y),I.userData.v.y-=y*2.2,I.material.opacity=Math.max(0,1-S);if(S>=1){for(const I of w.sprites)I.parent&&I.parent.remove(I),I.material.dispose();s.splice(M,1)}}}function x(y){e.clear(),(y||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=nc}return{addStreet:h,addInterior:u,update:f,setFound:x,get found(){return e},get count(){return e.size},get items(){return dl},live:n}}function Rb(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new en(i);return n.colorSpace=we,n.wrapS=n.wrapT=$e,n.repeat.set(18,18),n}function Cb(){const i=new Yt,t=new Zt({color:7031342,roughness:.85}),e=new Zt({color:14272676,roughness:.8}),n=new Zt({color:15918797,roughness:.95,side:Re,emissive:16767392,emissiveIntensity:.12}),s=new g(new N(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const x=new g(new An(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,f*3.4),i.add(x)});const o=new g(new N(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const x=new g(new N(.1,.16,5.2),e);x.position.set(f*1.1,.6,0),i.add(x)});const r=new g(new nt(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new nt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new Dn,n),l=new Dn;l.setAttribute("position",new Xe([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new qt(.14,10,8),new Zt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new nt(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new be(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function Pb({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new Se(300,340),new Zt({map:Rb(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Zt({color:12428926,roughness:1}),o=new g(new N(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Zt({color:8018490,roughness:.95}),a=new g(new N(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let y=0;y<4;y++)[-1,1].forEach(p=>{const m=new g(new nt(.13,.13,1.6,7),r);m.position.set(t+1.5+y*4,e+.1,p*1.5),i.add(m)});const c=Cb();c.visible=!1,i.add(c);const l=new g2([new W(t+8,0,0),new W(t+26,0,6),new W(t+48,0,-18),new W(t+40,0,-52),new W(t+10,0,-46),new W(t+2,0,-8),new W(t+8,0,0)]);let d=0,h=!1;const u=42,f=new W,x=new W;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(y,p,m){if(!h)return null;d=Math.min(1,d+y/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),x),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(x.x-f.x,x.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const w=new W(Math.sin(M),0,Math.cos(M)),S=c.position.y+.56;return p.position.set(f.x+w.x*.6,S,f.z+w.z*.6),p.rotation.y=M,m&&(m.position.set(f.x-w.x*1.1+w.z*.5,S,f.z-w.z*1.1-w.x*.5),m.rotation.y=M),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const on=i=>document.getElementById(i),C2="emyworld3d.save.v1",Vs=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),me={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let ka=!1;const Jr=on("game"),Ts=new SM({canvas:Jr,antialias:!0,powerPreference:"high-performance"});Ts.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ts.setSize(window.innerWidth,window.innerHeight);Ts.outputColorSpace=we;Ts.toneMapping=B1;Ts.toneMappingExposure=1.12;Ts.shadowMap.enabled=!0;Ts.shadowMap.type=F1;const gi=new mi(58,window.innerWidth/window.innerHeight,.1,500),nn=new Ni;nn.background=new se(16238224);nn.fog=new xi(16238224,110,420);const Ya=new W(-.62,.3,-.72).normalize(),P2=new g(new qt(320,32,20),new Ms({side:ri,depthWrite:!1,uniforms:{top:{value:new se(3878758)},mid:{value:new se(13197662)},low:{value:new se(16758906)},bot:{value:new se(16769200)},sunDir:{value:Ya}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));nn.add(P2);const Sl=new g(new Zn(7,32),new Bt({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),bl=new g(new Zn(15,32),new Bt({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Gr}));Sl.renderOrder=-2;bl.renderOrder=-3;nn.add(bl);nn.add(Sl);const Ib=new Fi(16769725,11044703,1.75);nn.add(Ib);const ai=new Ys(16761466,2.4);ai.position.copy(Ya).multiplyScalar(90);ai.castShadow=!0;ai.shadow.mapSize.set(1024,1024);ai.shadow.camera.left=-42;ai.shadow.camera.right=42;ai.shadow.camera.top=42;ai.shadow.camera.bottom=-42;ai.shadow.camera.near=1;ai.shadow.camera.far=220;ai.shadow.bias=-8e-4;ai.shadow.normalBias=.04;nn.add(ai);nn.add(ai.target);const I2=new Ys(10467040,.5);I2.position.set(30,18,40);nn.add(I2);const L2=new Ys(16760970,.95);L2.position.set(34,26,88);nn.add(L2);const u0=new Yt,Lb=new Bt({color:8215122,fog:!0}),C1=new Bt({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new N(s,n,s),i%3===0?C1:Lb);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,u0.add(o),i%7===0){const r=new g(new nt(.9,1.5,n+14,8),C1);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),u0.add(r)}}nn.add(u0);const dn=JS(nn),ir=Ab({onPick:(i,t)=>{me.found.push(i.id),Ao(),Ui(),qs(`وجدت ${i.name} — ${Vs(t)} من ${Vs(nc)}`,3e3)},onAllFound:()=>{me.unlockedRide=!0,Ui(),qs("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function B0(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}B0(nn);await Promise.race([dn.ready,new Promise(i=>setTimeout(i,5e3))]);ir.addStreet(nn,dn);let f0=-1/0;dn.places.forEach(i=>{f0=Math.max(f0,i.center.x)});const ic=Pb({scene:nn,dockX:f0+18}),Xt=R2({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=R2({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});nn.add(Xt.root);nn.add(ge.root);B0(Xt.root);B0(ge.root);const El=Math.PI/2,ws=new W(-20,.06,0);Xt.root.position.copy(ws);Xt.root.rotation.y=El;ge.root.position.set(ws.x+1.2,.12,ws.z+1.6);const Jo=new Yt,Nl=new g(new Rn(1.6,.1,8,30),new Bt({color:16767370,transparent:!0,opacity:.95}));Nl.rotation.x=-Math.PI/2;Nl.position.y=.16;const z0=new g(new nt(.8,.8,8,14,1,!0),new Bt({color:16767370,transparent:!0,opacity:.14,side:Re,depthWrite:!1}));z0.position.y=4;Jo.add(Nl,z0);nn.add(Jo);const Ae={yaw:El+Math.PI,pitch:.33,dist:10.5},_n=new W(ws.x,1.2,ws.z);let D2=-10,Hr="third";const es=new URLSearchParams(location.search);if(es.has("px")){const i=parseFloat(es.get("px")),t=parseFloat(es.get("pz")),e=dn.heightAt(i,t);Xt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),Ae.yaw=parseFloat(es.get("yaw")||"0"),Ae.pitch=parseFloat(es.get("pitch")||"0.33"),Ae.dist=parseFloat(es.get("dist")||"10.5"),_n.set(i,1.2,t),es.has("pyaw")&&(Xt.root.rotation.y=parseFloat(es.get("pyaw")))}const P1=es.has("pyaw")?parseFloat(es.get("pyaw")):null;function mh(i){for(const t of dn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const jc={x:-14.45,z:-28.2},Db={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(Db).map(([i,t])=>[i,{pos:[t.pos[0]+jc.x,t.pos[1],t.pos[2]+jc.z],target:[t.target[0]+jc.x,t.target[1],t.target[2]+jc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function Ub(i){if(window.__freeCam){const r=window.__freeCam;gi.position.set(r.pos[0],r.pos[1],r.pos[2]),gi.lookAt(r.target[0],r.target[1],r.target[2]),Xt.root.visible=!1,ge.root.visible=!1;return}if(Hr==="first"){const r=Xt.root.position.clone();r.y+=1.62;const a=new W(Math.sin(Xt.root.rotation.y),0,Math.cos(Xt.root.rotation.y));r.addScaledVector(a,.14),gi.position.copy(r);const c=new W(-Math.sin(Ae.yaw)*Math.cos(Ae.pitch),-Math.sin(Ae.pitch),-Math.cos(Ae.yaw)*Math.cos(Ae.pitch));gi.lookAt(r.clone().add(c)),Xt.root.visible=!1;return}Xt.root.visible=!0;const t=(dn.interiors||[]).find(r=>_n.x>r.minX&&_n.x<r.maxX&&_n.z>r.minZ&&_n.z<r.maxZ),e=t?Math.min(Ae.dist,4.4):Ae.dist,n=new W(Math.sin(Ae.yaw)*Math.cos(Ae.pitch),Math.sin(Ae.pitch),Math.cos(Ae.yaw)*Math.cos(Ae.pitch)).multiplyScalar(e);let s=_n.clone().add(n);if(tr==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=_n.clone().add(r.clone().multiplyScalar(e*c));if(mh(l))break;a=l}a?s=a:(s=_n.clone().add(r.clone().multiplyScalar(e*.22)),s.y=_n.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Hs.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Hs.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),tr==="interior"&&rs){const r=rs.bounds,a=Hs.clamp(s.x,r.minX+.4,r.maxX-.4),c=Hs.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(mh(s)){const r=s.clone().sub(_n),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=_n.clone().add(r.clone().multiplyScalar(c));if(!mh(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);gi.position.lerp(s,o),gi.lookAt(_n)}const Ws={x:0,y:0,active:!1},ns=new Set,Vr=on("joyBase"),Nb=on("joyKnob");let Tl=null,p0={x:0,y:0};const Ba=46;function U2(i,t){Nb.style.transform=`translate(${i}px, ${t}px)`}Vr.addEventListener("pointerdown",i=>{Tl=i.pointerId;const t=Vr.getBoundingClientRect();p0={x:t.left+t.width/2,y:t.top+t.height/2},Vr.setPointerCapture(i.pointerId),F2(i),i.preventDefault()});Vr.addEventListener("pointermove",i=>{i.pointerId===Tl&&F2(i)});function N2(i){i.pointerId===Tl&&(Tl=null,Ws.x=0,Ws.y=0,Ws.active=!1,U2(0,0))}Vr.addEventListener("pointerup",N2);Vr.addEventListener("pointercancel",N2);function F2(i){let t=i.clientX-p0.x,e=i.clientY-p0.y;const n=Math.hypot(t,e);n>Ba&&(t=t/n*Ba,e=e/n*Ba),U2(t,e),Ws.x=t/Ba,Ws.y=-e/Ba,Ws.active=!0}let sc=null,hl={x:0,y:0};Jr.addEventListener("pointerdown",i=>{sc=i.pointerId,hl={x:i.clientX,y:i.clientY},Jr.setPointerCapture(i.pointerId)});Jr.addEventListener("pointermove",i=>{if(i.pointerId!==sc)return;const t=i.clientX-hl.x,e=i.clientY-hl.y;hl={x:i.clientX,y:i.clientY},Ae.yaw-=t*.006,Ae.pitch=Hs.clamp(Ae.pitch+e*.004,.08,1),D2=performance.now()/1e3});Jr.addEventListener("pointerup",i=>{i.pointerId===sc&&(sc=null)});Jr.addEventListener("pointercancel",()=>{sc=null});window.addEventListener("keydown",i=>ns.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>ns.delete(i.key.toLowerCase()));function Fb(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let I1=null;function qs(i,t=3600){const e=on("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(I1),I1=setTimeout(()=>e.classList.add("hidden"),t)}function Ao(){on("coins").textContent=Vs(me.coins),on("stops").textContent=`محطة ${Vs(me.stopsDone)} / ١٣`;const i=me.love>=15?3:me.love>=10?2:me.love>=5?1:0;on("love").textContent=`القرب: ${xs.loveTiers[i]}`,on("found").textContent=`${Vs(me.found.length)} / ${Vs(nc)}`}function bo(i,t){const e=on("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Ui(){if(ka)try{localStorage.setItem(C2,JSON.stringify({v:1,coins:me.coins,love:me.love,stopsDone:me.stopsDone,visited:me.visited,found:me.found,x:Xt.root.position.x,z:Xt.root.position.z,inside:me.inside,cam:Hr,introSeen:me.introSeen,savedAt:Date.now()}))}catch{}}function Ob(){try{const i=localStorage.getItem(C2);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function Bb(i){me.coins=i.coins||0,me.love=i.love||0,me.stopsDone=i.stopsDone||0,me.visited=Array.isArray(i.visited)?i.visited.slice():[],me.found=Array.isArray(i.found)?i.found.slice():[],ir.setFound(me.found),me.introSeen=!!i.introSeen,i.cam&&B2(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Xt.root.position.set(i.x,dn.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,dn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),_n.set(i.x,1.2,i.z)),Ao(),i.inside&&F0(i.inside)&&H0(i.inside,!0)}function zb(){me.coins=0,me.love=0,me.stopsDone=0,me.visited=[],me.found=[],ir.setFound([]),Xt.root.position.copy(ws),ge.root.position.set(ws.x+1.2,.12,ws.z+1.6),_n.set(ws.x,1.2,ws.z),Xt.root.rotation.y=El,Ae.yaw=El+Math.PI,Ao()}function L1({title:i,lines:t=[],buttons:e=[]}){on("ovTitle").textContent=i;const n=on("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=on("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),on("overlay").classList.remove("hidden")}function Qc(){on("overlay").classList.add("hidden")}function kb(){const i=on("placesList");i.innerHTML="";let t=null,e=null;if(me.inside)t=me.inside,e="in";else{let s=1/0;So.forEach(o=>{const r=dn.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Xt.root.position.x,r.entrance.z-Xt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(So.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(me.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Vs(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{on("placesPanel").classList.add("hidden"),me.inside&&Fl(!0);const l=dn.places.get(s.id);Xt.root.position.set(l.entrance.x,dn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),_n.set(l.entrance.x,1.2,l.entrance.z),k0(l,l.entrance.x,l.entrance.z),qs(s.blurb,5200),Ui()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}on("placesBtn").onclick=()=>{on("placesPanel").classList.remove("hidden"),kb()};on("closePlaces").onclick=()=>on("placesPanel").classList.add("hidden");const gh=new Map;let rs=null,tr="street";function k0(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Xt.root.rotation.y=Math.atan2(n,s),Ae.yaw=Math.atan2(-n,-s))}function H0(i,t=!1){const e=F0(i);if(!e)return;if(!gh.has(i)){const s=bb(e);ir.addInterior(i,s),gh.set(i,s)}const n=gh.get(i);rs=n,tr="interior",me.inside=i,nn.remove(Xt.root),nn.remove(ge.root),nn.remove(Jo),n.scene.add(Xt.root),n.scene.add(ge.root),Xt.root.position.set(0,0,1.6),Xt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),_n.set(0,1.6,1.6),Ae.dist=n.camDist||11,Ae.yaw=0,Ae.pitch=.33,on("exitBtn").classList.remove("hidden"),bo(null),t||qs(e.blurb,4200),Ui()}function Fl(i=!1){const t=me.inside;if(!t)return;const e=dn.places.get(t);rs.scene.remove(Xt.root),rs.scene.remove(ge.root),nn.add(Xt.root),nn.add(ge.root),nn.add(Jo),Xt.root.position.set(e.entrance.x,dn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),_n.set(e.entrance.x,1.2,e.entrance.z),k0(e,e.entrance.x,e.entrance.z+2.2),Ae.dist=11,tr="street",me.inside=null,rs=null,on("exitBtn").classList.add("hidden"),bo(null),i||Ui()}on("exitBtn").onclick=()=>Fl(!1);function O2(){ic.active||(tr==="interior"&&Fl(!0),ic.start(),Ae.yaw=-Math.PI/2,Ae.pitch=.26,Ae.dist=9.5,qs("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function Hb(){const i=dn.places.get("nile");i&&(Xt.root.position.set(i.entrance.x,dn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),_n.set(i.entrance.x,1.2,i.entrance.z),k0(i,i.entrance.x,i.entrance.z+2.2),Ae.dist=11,qs("وصلنا المرسى تاني",3600),Ui())}function B2(i,t){Hr=i==="first"?"first":"third",Xt.root.visible=Hr==="third",on("camBtn").textContent=Hr==="third"?"أول شخص":"خلف الشخص",t||Ui()}on("camBtn").onclick=()=>B2(Hr==="third"?"first":"third",!1);function Vb(){return IS.find(i=>!me.visited.includes(i.id))||null}function Gb(i){if(me.visited.includes(i.id))return;me.visited.push(i.id),me.stopsDone=me.visited.length,me.coins+=5,Ao();const t=13-me.stopsDone;qs(`محطة ${Vs(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Vs(t)}`:" · خلصت الجولة!"}`,4200),Ui()}const wo=new W;let D1=0,tl=0,_h=0;function z2(){let i=Ws.x,t=Ws.y,e=Math.hypot(i,t);return e<.12&&(i=(ns.has("d")||ns.has("arrowright")?1:0)-(ns.has("a")||ns.has("arrowleft")?1:0),t=(ns.has("w")||ns.has("arrowup")?1:0)-(ns.has("s")||ns.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function $a(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function ul(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,Fb(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=$a(i.root.rotation.y,r,Math.min(1,n*12))}function Wb(i){const{ix:t,iy:e,mag:n}=z2(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new W(-Math.sin(Ae.yaw),0,-Math.cos(Ae.yaw)),u=new W(Math.cos(Ae.yaw),0,-Math.sin(Ae.yaw));wo.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||ns.has("shift");const f=o?5.2:2.3;ul(Xt,wo,f,i,dn.colliders,dn.heightAt),Xt.play(o?"run":"walk"),Xt.mixer.timeScale=Hs.clamp(f/(o?3.23:1.6),.7,1.9),_h+=f*i,performance.now()/1e3-D2>1.1&&(Ae.yaw=$a(Ae.yaw,Xt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new W(-wo.x,0,-wo.z).multiplyScalar(.35),y=new W(wo.z,0,-wo.x).multiplyScalar(.5),p=Xt.root.position.clone().add(x).add(y),m=p.clone().sub(ge.root.position);m.y=0;const M=m.length();if(M>14)ge.root.position.set(p.x,Xt.root.position.y,p.z),ge.play("idle");else if(M>.35){const w=m.normalize(),S=Math.min(f*1.15,6.2);ul(ge,w,S,i,dn.colliders,dn.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=$a(ge.root.rotation.y,Xt.root.rotation.y,Math.min(1,i*4));tl+=i,tl>17&&(tl=0,qs(xs.emyLines[D1%xs.emyLines.length],4200),D1+=1)}else{Xt.play("idle");const l=new W(Math.sin(Xt.root.rotation.y),0,Math.cos(Xt.root.rotation.y)),d=Xt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new W(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(ge.root.position);h.y=0;const u=h.length();if(u>8)ge.root.position.set(d.x,Xt.root.position.y,d.z),ge.root.rotation.y=Xt.root.rotation.y,ge.play("idle");else if(u>.26){const f=h.normalize();ul(ge,f,1.9,i,dn.colliders,dn.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=$a(ge.root.rotation.y,Xt.root.rotation.y,Math.min(1,i*4));tl=0}_n.lerp(new W(Xt.root.position.x,Xt.root.position.y+1.25,Xt.root.position.z),Math.min(1,i*8));const r=Vb();if(r){const l=dn.places.get(r.id);Jo.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(_h*1.6)*.06;Nl.scale.setScalar(d),z0.material.opacity=.1+Math.sin(_h*1.6)*.03,Jo.visible=!0}else Jo.visible=!1;let a=null,c=1e9;for(const l of So){const d=dn.places.get(l.id),h=Math.hypot(d.entrance.x-Xt.root.position.x,d.entrance.z-Xt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&Gb(a.place),a.place.id==="villa"?bo(null):bo(a.place.enterLabel,()=>H0(a.place.id))):bo(null),ir.update(i,Xt.root.position,nn),dn.update(i)}function Xb(i){const{ix:t,iy:e,mag:n}=z2();if(n>.12){const c=t/n,l=e/n,d=new W(-Math.sin(Ae.yaw),0,-Math.cos(Ae.yaw)),h=new W(Math.cos(Ae.yaw),0,-Math.sin(Ae.yaw));wo.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=Xt.root.position.clone();ul(Xt,wo,u,i,[],()=>0);const x=rs.bounds;Xt.root.position.x=Hs.clamp(Xt.root.position.x,x.minX,x.maxX),Xt.root.position.z=Hs.clamp(Xt.root.position.z,x.minZ,x.maxZ-1.6),Xt.play("walk"),Xt.mixer.timeScale=Hs.clamp(u/1.6,.7,1.9);const y=f.clone().sub(ge.root.position);if(y.y=0,y.length()>.5){const p=y.normalize();ge.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),ge.root.rotation.y=$a(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Xt.play("idle"),ge.play("idle");_n.lerp(new W(Xt.root.position.x,Xt.root.position.y+1.15,Xt.root.position.z),Math.min(1,i*8));const o=rs.hotspot,r=Math.hypot(Xt.root.position.x-o.x,Xt.root.position.z-o.z),a=F0(me.inside);r<o.r+.8?me.inside==="nile"&&me.found.length>=nc?bo("اركب الفلوكة",()=>O2()):bo(a.hotspotLabel,()=>{me.coins+=2,me.love+=1,Ao(),qs(`${a.hotspotLabel} — +٢ عملة`,3200),Ui()}):bo(xs.exit,()=>Fl(!1)),ir.update(i,Xt.root.position,rs.scene),rs.update(i)}const qb=new _S;let U1=!1;function k2(){const i=Math.min(qb.getDelta(),.05);if(ic.active){const e=ic.update(i,Xt.root,ge.root);_n.lerp(new W(Xt.root.position.x,Xt.root.position.y+1.15,Xt.root.position.z),Math.min(1,i*8)),Xt.play("idle"),ge.play("idle"),e&&e.done&&Hb()}else tr==="street"?Wb(i):Xb(i);P1!==null&&(Xt.root.rotation.y=P1),Ub(i),Xt.mixer.update(i),ge.mixer.update(i);const t=Xt.root.position;ai.position.copy(t).addScaledVector(Ya,90),ai.target.position.copy(t),ai.target.updateMatrixWorld(),P2.position.copy(gi.position),bl.position.copy(gi.position).addScaledVector(Ya,300),Sl.position.copy(gi.position).addScaledVector(Ya,300),bl.lookAt(gi.position),Sl.lookAt(gi.position),Ts.render(tr==="street"?nn:rs.scene,gi),U1||(U1=!0,on("loading").classList.add("hidden"),Yb()),requestAnimationFrame(k2)}function Yb(){if(es.has("px")){Qc(),me.introSeen=!0,ka=!0,Ao();return}const i=Ob();i&&i.introSeen?L1({title:xs.resume,lines:[],buttons:[{label:xs.resumeYes,cls:"primary",onClick:()=>{Qc(),ka=!0,Bb(i)}},{label:xs.resumeNo,cls:"ghost",onClick:()=>{Qc(),zb(),me.introSeen=!0,ka=!0,Ui()}}]}):L1({title:xs.title,lines:xs.intro,buttons:[{label:xs.start,cls:"primary",onClick:()=>{Qc(),me.introSeen=!0,ka=!0,Ui()}}]}),Ao()}window.__dbg={player:Xt,emy:ge,cam:Ae,camera:gi,scene:nn,renderer:Ts,input:Ws,enterPlace:H0,collectibles:ir,ride:ic,startRide:O2,state:me,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{gi.aspect=window.innerWidth/window.innerHeight,gi.updateProjectionMatrix(),Ts.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Ui()});window.addEventListener("pagehide",Ui);Ao();k2();
