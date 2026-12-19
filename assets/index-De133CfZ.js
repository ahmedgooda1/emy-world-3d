(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Al="169",Gf=0,jd=1,Wf=2,Tu=1,Au=2,Ii=3,ds=0,On=1,fn=2,os=0,lr=1,pr=2,Qd=3,th=4,Xf=5,Cs=100,qf=101,Yf=102,$f=103,Kf=104,Zf=200,Jf=201,jf=202,Qf=203,Uc=204,Nc=205,tp=206,ep=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,cp=214,Fc=0,Oc=1,Bc=2,mr=3,zc=4,kc=5,Hc=6,Vc=7,Ru=0,lp=1,dp=2,as=0,hp=1,up=2,fp=3,Cu=4,pp=5,mp=6,gp=7,Pu=300,gr=301,_r=302,Gc=303,Wc=304,va=306,Ye=1e3,xn=1001,Xc=1002,Qn=1003,_p=1004,go=1005,li=1006,Wa=1007,Is=1008,Bi=1009,Iu=1010,Lu=1011,eo=1012,Rl=1013,Ds=1014,Li=1015,Sr=1016,Cl=1017,Pl=1018,vr=1020,Du=35902,Uu=1021,Nu=1022,hi=1023,Fu=1024,Ou=1025,dr=1026,xr=1027,Bu=1028,Il=1029,zu=1030,Ll=1031,Dl=1033,$o=33776,Ko=33777,Zo=33778,Jo=33779,qc=35840,Yc=35841,$c=35842,Kc=35843,Zc=36196,Jc=37492,jc=37496,Qc=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,dl=37819,hl=37820,ul=37821,jo=36492,fl=36494,pl=36495,ku=36283,ml=36284,gl=36285,_l=36286,vp=2200,xp=2201,yp=2202,ra=2300,vl=2301,Xa=2302,or=2400,ar=2401,oa=2402,Ul=2500,Mp=2501,wp=3200,Sp=3201,Hu=0,bp=1,rs="",we="srgb",fs="srgb-linear",Nl="display-p3",xa="display-p3-linear",aa="linear",Je="srgb",ca="rec709",la="p3",Vs=7680,eh=519,Ep=512,Tp=513,Ap=514,Vu=515,Rp=516,Cp=517,Pp=518,Ip=519,xl=35044,nh="300 es",Di=2e3,da=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const Kr=Math.PI/180,yr=180/Math.PI;function _i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function Fl(i,t){return(i%t+t)%t}function Lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dp(i,t,e){return i!==t?(e-i)/(t-i):0}function Zr(i,t,e){return(1-e)*i+e*t}function Up(i,t,e,n){return Zr(i,t,1-Math.exp(-e*n))}function Np(i,t=1){return t-Math.abs(Fl(i,t*2)-t)}function Fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zp(i,t){return i+Math.random()*(t-i)}function kp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(ih=i);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vp(i){return i*Kr}function Gp(i){return i*yr}function Wp(i){return(i&i-1)===0&&i!==0}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ui={DEG2RAD:Kr,RAD2DEG:yr,generateUUID:_i,clamp:vn,euclideanModulo:Fl,mapLinear:Lp,inverseLerp:Dp,lerp:Zr,damp:Up,pingpong:Np,smoothstep:Fp,smootherstep:Op,randInt:Bp,randFloat:zp,randFloatSpread:kp,seededRandom:Hp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:ze,denormalize:di};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,s,r,o,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],y=s[4],b=s[7],I=s[2],P=s[5],R=s[8];return r[0]=o*v+a*x+c*I,r[3]=o*p+a*y+c*P,r[6]=o*m+a*b+c*R,r[1]=l*v+d*x+h*I,r[4]=l*p+d*y+h*P,r[7]=l*m+d*b+h*R,r[2]=u*v+f*x+g*I,r[5]=u*p+f*y+g*P,r[8]=u*m+f*b+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,u=a*c-d*r,f=l*r-o*c,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(d*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qa=new xe;function Gu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){const i=no("canvas");return i.style.display="block",i}const sh={};function Qo(i){i in sh||(sh[i]=!0,console.warn(i))}function Kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const rh=new xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),oh=new xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[fs]:{transfer:aa,primaries:ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[we]:{transfer:Je,primaries:ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xa]:{transfer:aa,primaries:la,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(oh),fromReference:i=>i.applyMatrix3(rh)},[Nl]:{transfer:Je,primaries:la,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(oh),fromReference:i=>i.applyMatrix3(rh).convertLinearToSRGB()}},jp=new Set([fs,xa]),Oe={enabled:!0,_workingColorSpace:fs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!jp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Nr[t].toReference,s=Nr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Nr[i].primaries},getTransfer:function(i){return i===rs?aa:Nr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Nr[t].luminanceCoefficients)}};function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gs;class Qp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gs===void 0&&(Gs=no("canvas")),Gs.width=t.width,Gs.height=t.height;const n=Gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hr(e[n]/255)*255):e[n]=hr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let t0=0;class Wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e0=0;class Rn extends Fs{constructor(t=Rn.DEFAULT_IMAGE,e=Rn.DEFAULT_MAPPING,n=xn,s=xn,r=li,o=Is,a=hi,c=Bi,l=Rn.DEFAULT_ANISOTROPY,d=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=_i(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Pu;Rn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(f+1)/2,I=(m+1)/2,P=(d+u)/4,R=(h+v)/4,O=(g+p)/4;return y>b&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=P/n,r=R/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=O/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=O/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(u-d)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n0 extends Fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends n0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xu extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class i0 extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==u||l!==f||d!==g){let p=1-a;const m=c*u+l*f+d*g+h*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const I=Math.sqrt(y),P=Math.atan2(I,m*x);p=Math.sin(p*P)/I,a=Math.sin(a*P)/I}const b=a*x;if(c=c*p+u*b,l=l*p+f*b,d=d*p+g*b,h=h*p+v*b,p===1-a){const I=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=I,l*=I,d*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*h+c*f-l*u,t[e+1]=c*g+d*u+l*h-a*f,t[e+2]=l*g+d*f+a*u-c*h,t[e+3]=d*g-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*d,this.y=n+c*d+a*l-r*h,this.z=s+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ka=new U,ah=new Fi;class ao{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),vo.subVectors(this.max,Fr),Ws.subVectors(t.a,Fr),Xs.subVectors(t.b,Fr),qs.subVectors(t.c,Fr),Vi.subVectors(Xs,Ws),Gi.subVectors(qs,Xs),vs.subVectors(Ws,qs);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-vs.z,vs.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,vs.z,0,-vs.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-vs.y,vs.x,0];return!Za(e,Ws,Xs,qs,vo)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,Ws,Xs,qs,vo))?!1:(xo.crossVectors(Vi,Gi),e=[xo.x,xo.y,xo.z],Za(e,Ws,Xs,qs,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bi=[new U,new U,new U,new U,new U,new U,new U,new U],si=new U,_o=new ao,Ws=new U,Xs=new U,qs=new U,Vi=new U,Gi=new U,vs=new U,Fr=new U,vo=new U,xo=new U,xs=new U;function Za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);const a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),d=n.dot(xs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const s0=new ao,Or=new U,Ja=new U;class Ol{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Ja)),this.expandByPoint(Or.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new U,ja=new U,yo=new U,Wi=new U,Qa=new U,Mo=new U,tc=new U;class r0{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ja.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=Wi.dot(this.direction),c=-Wi.dot(yo),l=Wi.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*c-a,u=o*a-c,g=r*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ja).addScaledVector(yo,u),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);const n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){Qa.subVectors(e,t),Mo.subVectors(n,t),tc.crossVectors(Qa,Mo);let o=this.direction.dot(tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);const c=a*this.direction.dot(Mo.crossVectors(Wi,Mo));if(c<0)return null;const l=a*this.direction.dot(Qa.cross(Wi));if(l<0||c+l>o)return null;const d=-a*Wi.dot(tc);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,e,n,s,r,o,a,c,l,d,h,u,f,g,v,p){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,h,u,f,g,v,p)}set(t,e,n,s,r,o,a,c,l,d,h,u,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*d,f=o*h,g=a*d,v=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,g=l*d,v=l*h;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,g=l*d,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*d,f=o*h,g=a*d,v=a*h;e[0]=c*d,e[4]=g*l-f,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+v,e[5]=o*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,a0)}lookAt(t,e,n){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Xi.crossVectors(n,Wn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Xi.crossVectors(n,Wn)),Xi.normalize(),wo.crossVectors(Wn,Xi),s[0]=Xi.x,s[4]=wo.x,s[8]=Wn.x,s[1]=Xi.y,s[5]=wo.y,s[9]=Wn.y,s[2]=Xi.z,s[6]=wo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],y=n[7],b=n[11],I=n[15],P=s[0],R=s[4],O=s[8],j=s[12],_=s[1],w=s[5],L=s[9],F=s[13],B=s[2],q=s[6],N=s[10],Z=s[14],W=s[3],lt=s[7],Mt=s[11],Tt=s[15];return r[0]=o*P+a*_+c*B+l*W,r[4]=o*R+a*w+c*q+l*lt,r[8]=o*O+a*L+c*N+l*Mt,r[12]=o*j+a*F+c*Z+l*Tt,r[1]=d*P+h*_+u*B+f*W,r[5]=d*R+h*w+u*q+f*lt,r[9]=d*O+h*L+u*N+f*Mt,r[13]=d*j+h*F+u*Z+f*Tt,r[2]=g*P+v*_+p*B+m*W,r[6]=g*R+v*w+p*q+m*lt,r[10]=g*O+v*L+p*N+m*Mt,r[14]=g*j+v*F+p*Z+m*Tt,r[3]=x*P+y*_+b*B+I*W,r[7]=x*R+y*w+b*q+I*lt,r[11]=x*O+y*L+b*N+I*Mt,r[15]=x*j+y*F+b*Z+I*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*f-n*c*f)+v*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*d-r*c*d)+p*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*o*h-n*o*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=h*p*l-v*u*l+v*c*f-a*p*f-h*c*m+a*u*m,y=g*u*l-d*p*l-g*c*f+o*p*f+d*c*m-o*u*m,b=d*v*l-g*h*l+g*a*f-o*v*f-d*a*m+o*h*m,I=g*h*c-d*v*c-g*a*u+o*v*u+d*a*p-o*h*p,P=e*x+n*y+s*b+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/P;return t[0]=x*R,t[1]=(v*u*r-h*p*r-v*s*f+n*p*f+h*s*m-n*u*m)*R,t[2]=(a*p*r-v*c*r+v*s*l-n*p*l-a*s*m+n*c*m)*R,t[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*f-n*c*f)*R,t[4]=y*R,t[5]=(d*p*r-g*u*r+g*s*f-e*p*f-d*s*m+e*u*m)*R,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*R,t[7]=(o*u*r-d*c*r+d*s*l-e*u*l-o*s*f+e*c*f)*R,t[8]=b*R,t[9]=(g*h*r-d*v*r-g*n*f+e*v*f+d*n*m-e*h*m)*R,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*m+e*a*m)*R,t[11]=(d*a*r-o*h*r-d*n*l+e*h*l+o*n*f-e*a*f)*R,t[12]=I*R,t[13]=(d*v*s-g*h*s+g*n*u-e*v*u-d*n*p+e*h*p)*R,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*p-e*a*p)*R,t[15]=(o*h*s-d*a*s+d*n*c-e*h*c-o*n*u+e*a*u)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,u=r*l,f=r*d,g=r*h,v=o*d,p=o*h,m=a*h,x=c*l,y=c*d,b=c*h,I=n.x,P=n.y,R=n.z;return s[0]=(1-(v+m))*I,s[1]=(f+b)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(f-b)*P,s[5]=(1-(u+m))*P,s[6]=(p+x)*P,s[7]=0,s[8]=(g+y)*R,s[9]=(p-x)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ys.set(s[0],s[1],s[2]).length();const o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);const l=1/r,d=1/o,h=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=d,ri.elements[5]*=d,ri.elements[6]*=d,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,e.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){const c=this.elements,l=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===Di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(o-r),u=(e+t)*l,f=(n+s)*d;let g,v;if(a===Di)g=(o+r)*h,v=-2*h;else if(a===da)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ys=new U,ri=new We,o0=new U(0,0,0),a0=new U(1,1,1),Xi=new U,wo=new U,Wn=new U,ch=new We,lh=new Fi;class vi{constructor(t=0,e=0,n=0,s=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let c0=0;const dh=new U,$s=new Fi,Ti=new We,So=new U,Br=new U,l0=new U,d0=new Fi,hh=new U(1,0,0),uh=new U(0,1,0),fh=new U(0,0,1),ph={type:"added"},h0={type:"removed"},Ks={type:"childadded",child:null},ec={type:"childremoved",child:null};class dn extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new U,e=new vi,n=new Fi,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new xe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Br,So,this.up):Ti.lookAt(So,Br,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ti),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,l0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new U(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new U,Ai=new U,nc=new U,Ri=new U,Zs=new U,Js=new U,mh=new U,ic=new U,sc=new U,rc=new U,oc=new Be,ac=new Be,cc=new Be;class jn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ai.subVectors(n,e),nc.subVectors(t,e);const o=oi.dot(oi),a=oi.dot(Ai),c=oi.dot(nc),l=Ai.dot(Ai),d=Ai.dot(nc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,g=(o*d-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ai.subVectors(t,e),oi.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),oi.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Zs.subVectors(s,n),Js.subVectors(r,n),ic.subVectors(t,n);const c=Zs.dot(ic),l=Js.dot(ic);if(c<=0&&l<=0)return e.copy(n);sc.subVectors(t,s);const d=Zs.dot(sc),h=Js.dot(sc);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Zs,o);rc.subVectors(t,r);const f=Zs.dot(rc),g=Js.dot(rc);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Js,a);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return mh.subVectors(r,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(mh,a);const m=1/(p+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Fl(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lc(o,r,t+1/3),this.g=lc(o,r,t),this.b=lc(o,r,t-1/3)}return Oe.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}copyLinearToSRGB(t){return this.r=Ya(t.r),this.g=Ya(t.g),this.b=Ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Oe.fromWorkingColorSpace(Tn.copy(this),t),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Tn.copy(this),e);const n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=we){Oe.fromWorkingColorSpace(Tn.copy(this),t);const e=Tn.r,n=Tn.g,s=Tn.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(bo);const n=Zr(qi.h,bo.h,e),s=Zr(qi.s,bo.s,e),r=Zr(qi.l,bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new re;re.NAMES=Yu;let u0=0;class br extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=lr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Nc&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ve extends br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new U,Eo=new Ot;class ti{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}}class $u extends ti{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ku extends ti{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ke extends ti{constructor(t,e,n){super(new Float32Array(t),e,n)}}let f0=0;const Zn=new We,dc=new dn,js=new U,Xn=new ao,zr=new ao,gn=new U;class Mn extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Ku:$u)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ol);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Xn.min,zr.min),Xn.expandByPoint(gn),gn.addVectors(Xn.max,zr.max),Xn.expandByPoint(gn)):(Xn.expandByPoint(zr.min),Xn.expandByPoint(zr.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)gn.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(t,l),gn.add(js)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<n.count;O++)a[O]=new U,c[O]=new U;const l=new U,d=new U,h=new U,u=new Ot,f=new Ot,g=new Ot,v=new U,p=new U;function m(O,j,_){l.fromBufferAttribute(n,O),d.fromBufferAttribute(n,j),h.fromBufferAttribute(n,_),u.fromBufferAttribute(r,O),f.fromBufferAttribute(r,j),g.fromBufferAttribute(r,_),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(w),a[O].add(v),a[j].add(v),a[_].add(v),c[O].add(p),c[j].add(p),c[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let O=0,j=x.length;O<j;++O){const _=x[O],w=_.start,L=_.count;for(let F=w,B=w+L;F<B;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new U,b=new U,I=new U,P=new U;function R(O){I.fromBufferAttribute(s,O),P.copy(I);const j=a[O];y.copy(j),y.sub(I.multiplyScalar(I.dot(j))).normalize(),b.crossVectors(P,j);const w=b.dot(c[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,w)}for(let O=0,j=x.length;O<j;++O){const _=x[O],w=_.start,L=_.count;for(let F=w,B=w+L;F<B;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ti(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,d=new U,h=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let m=0;m<d;m++)u[g++]=l[f++]}return new ti(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Mn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const r=t.morphAttributes;for(const l in r){const d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,d=o.length;l<d;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new We,ys=new r0,To=new Ol,_h=new U,Ao=new U,Ro=new U,Co=new U,hc=new U,Po=new U,vh=new U,Io=new U;class E extends dn{constructor(t=new Mn,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],h=r[c];d!==0&&(hc.fromBufferAttribute(h,t),o?Po.addScaledVector(hc,d):Po.addScaledVector(hc.sub(e),d))}e.add(Po)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(To.containsPoint(ys.origin)===!1&&(ys.intersectSphere(To,_h)===null||ys.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(r).invert(),ys.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,I=y;b<I;b+=3){const P=a.getX(b),R=a.getX(b+1),O=a.getX(b+2);s=Lo(this,m,t,n,l,d,h,P,R,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=Lo(this,o,t,n,l,d,h,x,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,I=y;b<I;b+=3){const P=b,R=b+1,O=b+2;s=Lo(this,m,t,n,l,d,h,P,R,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,y=p+1,b=p+2;s=Lo(this,o,t,n,l,d,h,x,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function p0(i,t,e,n,s,r,o,a){let c;if(t.side===On?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ds,a),c===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Io);return l<e.near||l>e.far?null:{distance:l,point:Io.clone(),object:i}}function Lo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ao),i.getVertexPosition(c,Ro),i.getVertexPosition(l,Co);const d=p0(i,t,e,n,Ao,Ro,Co,vh);if(d){const h=new U;jn.getBarycoord(vh,Ao,Ro,Co,h),s&&(d.uv=jn.getInterpolatedAttribute(s,a,c,l,h,new Ot)),r&&(d.uv1=jn.getInterpolatedAttribute(r,a,c,l,h,new Ot)),o&&(d.normal=jn.getInterpolatedAttribute(o,a,c,l,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new U,materialIndex:0};jn.getNormal(Ao,Ro,Co,u.normal),d.face=u,d.barycoord=h}return d}class ht extends Mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(h,2));function g(v,p,m,x,y,b,I,P,R,O,j){const _=b/R,w=I/O,L=b/2,F=I/2,B=P/2,q=R+1,N=O+1;let Z=0,W=0;const lt=new U;for(let Mt=0;Mt<N;Mt++){const Tt=Mt*w-F;for(let Xt=0;Xt<q;Xt++){const Qt=Xt*_-L;lt[v]=Qt*x,lt[p]=Tt*y,lt[m]=B,l.push(lt.x,lt.y,lt.z),lt[v]=0,lt[p]=0,lt[m]=P>0?1:-1,d.push(lt.x,lt.y,lt.z),h.push(Xt/R),h.push(1-Mt/O),Z+=1}}for(let Mt=0;Mt<O;Mt++)for(let Tt=0;Tt<R;Tt++){const Xt=u+Tt+q*Mt,Qt=u+Tt+q*(Mt+1),Q=u+(Tt+1)+q*(Mt+1),gt=u+(Tt+1)+q*Mt;c.push(Xt,Qt,gt),c.push(Qt,Q,gt),W+=6}a.addGroup(f,W,j),f+=W,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Mr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){const t={};for(let e=0;e<i.length;e++){const n=Mr(i[e]);for(const s in n)t[s]=n[s]}return t}function m0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const Ju={clone:Mr,merge:Un};var g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=m0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ju extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new U,xh=new Ot,yh=new Ot;class Fn extends ju{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,xh,yh),e.subVectors(yh,xh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qs=-90,tr=1;class v0 extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(Qs,tr,t,e);s.layers=this.layers,this.add(s);const r=new Fn(Qs,tr,t,e);r.layers=this.layers,this.add(r);const o=new Fn(Qs,tr,t,e);o.layers=this.layers,this.add(o);const a=new Fn(Qs,tr,t,e);a.layers=this.layers,this.add(a);const c=new Fn(Qs,tr,t,e);c.layers=this.layers,this.add(c);const l=new Fn(Qs,tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qu extends Rn{constructor(t,e,n,s,r,o,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class x0 extends hs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:os});r.uniforms.tEquirect.value=e;const o=new E(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=li),new v0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const uc=new U,y0=new U,M0=new xe;class is{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=uc.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||M0.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Ol,Do=new U;class Bl{constructor(t=new is,e=new is,n=new is,s=new is,r=new is,o=new is){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],x=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-r,u-l,p-f,b-m).normalize(),n[1].setComponents(c+r,u+l,p+f,b+m).normalize(),n[2].setComponents(c+o,u+d,p+g,b+x).normalize(),n[3].setComponents(c-o,u-d,p-g,b-x).normalize(),n[4].setComponents(c-a,u-h,p-v,b-y).normalize(),e===Di)n[5].setComponents(c+a,u+h,p+v,b+y).normalize();else if(e===da)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function w0(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Fe extends Mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const x=m*u-o;for(let y=0;y<l;y++){const b=y*h-r;g.push(b,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const y=x+l*m,b=x+l*(m+1),I=x+1+l*(m+1),P=x+1+l*m;f.push(y,b,P),f.push(b,I,P)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`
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
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Kg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:$0,displacementmap_pars_vertex:K0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:cm,fog_pars_fragment:lm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:_m,lights_phong_fragment:vm,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:wm,lights_fragment_maps:Sm,lights_fragment_end:bm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Nm,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:km,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Km,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:dg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:wg,background_frag:Sg,backgroundCube_vert:bg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:$g,meshtoon_frag:Kg,points_vert:Zg,points_frag:Jg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:t_,sprite_frag:e_},Lt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},pi={basic:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new re(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Un([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Un([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Un([Lt.points,Lt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Un([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Un([Lt.common,Lt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Un([Lt.sprite,Lt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Un([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Un([Lt.lights,Lt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};pi.physical={uniforms:Un([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Uo={r:0,b:0,g:0},ws=new vi,n_=new We;function i_(i,t,e,n,s,r,o){const a=new re(0);let c=r===!0?0:1,l,d,h=null,u=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=g(x);b===null?m(a,c):b&&b.isColor&&(m(b,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===va)?(d===void 0&&(d=new E(new ht(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Mr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ws.copy(y.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(ws)),d.material.toneMapped=Oe.getTransfer(b.colorSpace)!==Je,(h!==b||u!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new E(new Fe(2,2),new xi({name:"BackgroundMaterial",uniforms:Mr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(b.colorSpace)!==Je,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Uo,Zu(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:p}}function s_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(_,w,L,F,B){let q=!1;const N=h(F,L,w);r!==N&&(r=N,l(r.object)),q=f(_,F,L,B),q&&g(_,F,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,b(_,w,L,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,w,L){const F=L.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let q=B[w.id];q===void 0&&(q={},B[w.id]=q);let N=q[F];return N===void 0&&(N=u(c()),q[F]=N),N}function u(_){const w=[],L=[],F=[];for(let B=0;B<e;B++)w[B]=0,L[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,w,L,F){const B=r.attributes,q=w.attributes;let N=0;const Z=L.getAttributes();for(const W in Z)if(Z[W].location>=0){const Mt=B[W];let Tt=q[W];if(Tt===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Tt=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Tt=_.instanceColor)),Mt===void 0||Mt.attribute!==Tt||Tt&&Mt.data!==Tt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function g(_,w,L,F){const B={},q=w.attributes;let N=0;const Z=L.getAttributes();for(const W in Z)if(Z[W].location>=0){let Mt=q[W];Mt===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Mt=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Mt=_.instanceColor));const Tt={};Tt.attribute=Mt,Mt&&Mt.data&&(Tt.data=Mt.data),B[W]=Tt,N++}r.attributes=B,r.attributesNum=N,r.index=F}function v(){const _=r.newAttributes;for(let w=0,L=_.length;w<L;w++)_[w]=0}function p(_){m(_,0)}function m(_,w){const L=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;L[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),B[_]!==w&&(i.vertexAttribDivisor(_,w),B[_]=w)}function x(){const _=r.newAttributes,w=r.enabledAttributes;for(let L=0,F=w.length;L<F;L++)w[L]!==_[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function y(_,w,L,F,B,q,N){N===!0?i.vertexAttribIPointer(_,w,L,B,q):i.vertexAttribPointer(_,w,L,F,B,q)}function b(_,w,L,F){v();const B=F.attributes,q=L.getAttributes(),N=w.defaultAttributeValues;for(const Z in q){const W=q[Z];if(W.location>=0){let lt=B[Z];if(lt===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),lt!==void 0){const Mt=lt.normalized,Tt=lt.itemSize,Xt=t.get(lt);if(Xt===void 0)continue;const Qt=Xt.buffer,Q=Xt.type,gt=Xt.bytesPerElement,Rt=Q===i.INT||Q===i.UNSIGNED_INT||lt.gpuType===Rl;if(lt.isInterleavedBufferAttribute){const Dt=lt.data,ie=Dt.stride,Gt=lt.offset;if(Dt.isInstancedInterleavedBuffer){for(let he=0;he<W.locationSize;he++)m(W.location+he,Dt.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let he=0;he<W.locationSize;he++)p(W.location+he);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let he=0;he<W.locationSize;he++)y(W.location+he,Tt/W.locationSize,Q,Mt,ie*gt,(Gt+Tt/W.locationSize*he)*gt,Rt)}else{if(lt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)p(W.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Dt=0;Dt<W.locationSize;Dt++)y(W.location+Dt,Tt/W.locationSize,Q,Mt,Tt*gt,Tt/W.locationSize*Dt*gt,Rt)}}else if(N!==void 0){const Mt=N[Z];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(W.location,Mt);break;case 3:i.vertexAttrib3fv(W.location,Mt);break;case 4:i.vertexAttrib4fv(W.location,Mt);break;default:i.vertexAttrib1fv(W.location,Mt)}}}}x()}function I(){O();for(const _ in n){const w=n[_];for(const L in w){const F=w[L];for(const B in F)d(F[B].object),delete F[B];delete w[L]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const L in w){const F=w[L];for(const B in F)d(F[B].object),delete F[B];delete w[L]}delete n[_.id]}function R(_){for(const w in n){const L=n[w];if(L[_.id]===void 0)continue;const F=L[_.id];for(const B in F)d(F[B].object),delete F[B];delete L[_.id]}}function O(){j(),o=!0,r!==s&&(r=s,l(r.object))}function j(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:j,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function r_(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v];for(let v=0;v<u.length;v++)e.update(g,n,u[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==hi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const O=R===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Li&&!O)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const R=t.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:I,maxSamples:P}}function a_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new is,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?d(null):l();else{const x=r?0:n,y=x*4;let b=m.clippingState||null;c.value=b,b=d(g,u,y,f);for(let I=0;I!==y;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function c_(i){let t=new WeakMap;function e(o,a){return a===Gc?o.mapping=gr:a===Wc&&(o.mapping=_r),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gc||a===Wc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new x0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ef extends ju{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cr=4,Mh=[.125,.215,.35,.446,.526,.582],Ps=20,fc=new ef,wh=new re;let pc=null,mc=0,gc=0,_c=!1;const As=(1+Math.sqrt(5))/2,er=1/As,Sh=[new U(-As,er,0),new U(As,er,0),new U(-er,0,As),new U(er,0,As),new U(0,As,-er),new U(0,As,er),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=_c,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:Sr,format:hi,colorSpace:fs,depthBuffer:!1},s=Eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(r)),this._blurMaterial=d_(r,t,e)}return s}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,n,s){const a=new Fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(wh),d.toneMapping=as,d.autoClear=!1;const f=new Ve({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),g=new E(new ht,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(wh),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;No(s,x*y,m>2?y:0,y,y),d.setRenderTarget(s),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new E(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;No(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sh[(s-r-1)%Sh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new E(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),v=r/g,p=isFinite(r)?1+Math.floor(d*v):Ps;p>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ps}`);const m=[];let x=0;for(let R=0;R<Ps;++R){const O=R/v,j=Math.exp(-O*O/2);m.push(j),R===0?x+=j:R<p&&(x+=2*j)}for(let R=0;R<m.length;R++)m[R]=m[R]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const b=this._sizeLods[s],I=3*b*(s>y-cr?s-y+cr:0),P=4*(this._cubeSize-b);No(e,I,P,3*b,2*b),c.setRenderTarget(e),c.render(h,fc)}}function l_(i){const t=[],e=[],n=[];let s=i;const r=i-cr+1+Mh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-cr?c=Mh[o-i+cr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let P=0;P<f;P++){const R=P%3*2/3-1,O=P>2?0:-1,j=[R,O,0,R+2/3,O,0,R+2/3,O+1,0,R,O,0,R+2/3,O+1,0,R,O+1,0];x.set(j,v*g*P),y.set(u,p*g*P);const _=[P,P,P,P,P,P];b.set(_,m*g*P)}const I=new Mn;I.setAttribute("position",new ti(x,v)),I.setAttribute("uv",new ti(y,p)),I.setAttribute("faceIndex",new ti(b,m)),t.push(I),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eh(i,t,e){const n=new hs(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d_(i,t,e){const n=new Float32Array(Ps),s=new U(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Th(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Ah(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function h_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Gc||c===Wc,d=c===gr||c===_r;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new bh(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new bh(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function u_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Qo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,b=x.length;y<b;y+=3){const I=x[y+0],P=x[y+1],R=x[y+2];u.push(I,P,P,R,R,I)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const I=y+0,P=y+1,R=y+2;u.push(I,P,P,R,R,I)}}else return;const p=new(Gu(u)?Ku:$u)(u,1);p.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,p)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function p_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(u,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function m_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){const n=new WeakMap,s=new Be;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let j=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const P=new Float32Array(b*I*4*h),R=new Xu(P,b,I,h);R.type=Li,R.needsUpdate=!0;const O=y*4;for(let _=0;_<h;_++){const w=p[_],L=m[_],F=x[_],B=b*I*4*_;for(let q=0;q<w.count;q++){const N=q*O;f===!0&&(s.fromBufferAttribute(w,q),P[B+N+0]=s.x,P[B+N+1]=s.y,P[B+N+2]=s.z,P[B+N+3]=0),g===!0&&(s.fromBufferAttribute(L,q),P[B+N+4]=s.x,P[B+N+5]=s.y,P[B+N+6]=s.z,P[B+N+7]=0),v===!0&&(s.fromBufferAttribute(F,q),P[B+N+8]=s.x,P[B+N+9]=s.y,P[B+N+10]=s.z,P[B+N+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new Ot(b,I)},n.set(a,u),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function __(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class nf extends Rn{constructor(t,e,n,s,r,o,a,c,l,d=dr){if(d!==dr&&d!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===dr&&(n=Ds),n===void 0&&d===xr&&(n=vr),super(null,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qn,this.minFilter=c!==void 0?c:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const sf=new Rn,Rh=new nf(1,1),rf=new Xu,of=new i0,af=new Qu,Ch=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function w_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),mn(e,n)}}function S_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),mn(e,n)}}function b_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),mn(e,n)}}function E_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function A_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function R_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function C_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function I_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function L_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function D_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=Vu,r=Rh):r=sf,e.setTexture2D(t||r,s)}function U_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function N_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||af,s)}function F_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function O_(i){switch(i){case 5126:return v_;case 35664:return x_;case 35665:return y_;case 35666:return M_;case 35674:return w_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}function B_(i,t){i.uniform1fv(this.addr,t)}function z_(i,t){const e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function k_(i,t){const e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function H_(i,t){const e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function V_(i,t){const e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){const e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W_(i,t){const e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X_(i,t){i.uniform1iv(this.addr,t)}function q_(i,t){i.uniform2iv(this.addr,t)}function Y_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function Z_(i,t){i.uniform2uiv(this.addr,t)}function J_(i,t){i.uniform3uiv(this.addr,t)}function j_(i,t){i.uniform4uiv(this.addr,t)}function Q_(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sf,r[o])}function t1(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||of,r[o])}function e1(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||af,r[o])}function n1(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rf,r[o])}function i1(i){switch(i){case 5126:return B_;case 35664:return z_;case 35665:return k_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Z_;case 36295:return J_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}class s1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O_(e.type)}}class r1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i1(e.type)}}class o1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const vc=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function a1(i,t,e){const n=i.name,s=n.length;for(vc.lastIndex=0;;){const r=vc.exec(n),o=vc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Uh(e,l===void 0?new s1(a,i,t):new r1(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new o1(a),Uh(e,h)),e=h}}}class ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);a1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Nh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const c1=37297;let l1=0;function d1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function h1(i){const t=Oe.getPrimaries(Oe.workingColorSpace),e=Oe.getPrimaries(i);let n;switch(t===e?n="":t===la&&e===ca?n="LinearDisplayP3ToLinearSRGB":t===ca&&e===la&&(n="LinearSRGBToLinearDisplayP3"),i){case fs:case xa:return[n,"LinearTransferOETF"];case we:case Nl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Fh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+d1(i.getShaderSource(t),o)}else return s}function u1(i,t){const e=h1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function f1(i,t){let e;switch(t){case hp:e="Linear";break;case up:e="Reinhard";break;case fp:e="Cineon";break;case Cu:e="ACESFilmic";break;case mp:e="AgX";break;case gp:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new U;function p1(){Oe.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function g1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yr(i){return i!==""}function Oh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(v1,y1)}const x1=new Map;function y1(i,t){let e=ve[t];if(e===void 0){const n=x1.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}const M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(M1,w1)}function w1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function S1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function b1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gr:case _r:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function T1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case lp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function A1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function R1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=S1(e),l=b1(e),d=E1(e),h=T1(e),u=A1(e),f=m1(e),g=g1(r),v=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(p=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?ve.tonemapping_pars_fragment:"",e.toneMapping!==as?f1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,u1("linearToOutputTexel",e.outputColorSpace),p1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=yl(o),o=Oh(o,e),o=Bh(o,e),a=yl(a),a=Oh(a,e),a=Bh(a,e),o=zh(o),a=zh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+o,b=x+m+a,I=Nh(s,s.VERTEX_SHADER,y),P=Nh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,I),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(w){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(P).trim();let q=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,P);else{const Z=Fh(s,I,"vertex"),W=Fh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+Z+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||B==="")&&(N=!1);N&&(w.diagnostics={runnable:q,programLog:L,vertexShader:{log:F,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(I),s.deleteShader(P),O=new ta(s,v),j=_1(s,v)}let O;this.getUniforms=function(){return O===void 0&&R(this),O};let j;this.getAttributes=function(){return j===void 0&&R(this),j};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,c1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}let C1=0;class P1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new I1(t),e.set(t,n)),n}}class I1{constructor(t){this.id=C1++,this.code=t,this.usedTimes=0}}function L1(i,t,e,n,s,r,o){const a=new qu,c=new P1,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,L,F,B){const q=F.fog,N=B.geometry,Z=_.isMeshStandardMaterial?F.environment:null,W=(_.isMeshStandardMaterial?e:t).get(_.envMap||Z),lt=W&&W.mapping===va?W.image.height:null,Mt=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Xt=Tt!==void 0?Tt.length:0;let Qt=0;N.morphAttributes.position!==void 0&&(Qt=1),N.morphAttributes.normal!==void 0&&(Qt=2),N.morphAttributes.color!==void 0&&(Qt=3);let Q,gt,Rt,Dt;if(Mt){const ue=pi[Mt];Q=ue.vertexShader,gt=ue.fragmentShader}else Q=_.vertexShader,gt=_.fragmentShader,c.update(_),Rt=c.getVertexShaderID(_),Dt=c.getFragmentShaderID(_);const ie=i.getRenderTarget(),Gt=B.isInstancedMesh===!0,he=B.isBatchedMesh===!0,ge=!!_.map,ce=!!_.matcap,T=!!W,ut=!!_.aoMap,tt=!!_.lightMap,nt=!!_.bumpMap,ct=!!_.normalMap,wt=!!_.displacementMap,Et=!!_.emissiveMap,A=!!_.metalnessMap,M=!!_.roughnessMap,D=_.anisotropy>0,st=_.clearcoat>0,ft=_.dispersion>0,ot=_.iridescence>0,Nt=_.sheen>0,At=_.transmission>0,rt=D&&!!_.anisotropyMap,ae=st&&!!_.clearcoatMap,yt=st&&!!_.clearcoatNormalMap,dt=st&&!!_.clearcoatRoughnessMap,et=ot&&!!_.iridescenceMap,vt=ot&&!!_.iridescenceThicknessMap,_t=Nt&&!!_.sheenColorMap,qt=Nt&&!!_.sheenRoughnessMap,Ft=!!_.specularMap,le=!!_.specularColorMap,z=!!_.specularIntensityMap,St=At&&!!_.transmissionMap,V=At&&!!_.thicknessMap,it=!!_.gradientMap,pt=!!_.alphaMap,X=_.alphaTest>0,mt=!!_.alphaHash,Ht=!!_.extensions;let ee=as;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ee=i.toneMapping);const Yt={shaderID:Mt,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:gt,defines:_.defines,customVertexShaderID:Rt,customFragmentShaderID:Dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:he,batchingColor:he&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:fs,alphaToCoverage:!!_.alphaToCoverage,map:ge,matcap:ce,envMap:T,envMapMode:T&&W.mapping,envMapCubeUVHeight:lt,aoMap:ut,lightMap:tt,bumpMap:nt,normalMap:ct,displacementMap:f&&wt,emissiveMap:Et,normalMapObjectSpace:ct&&_.normalMapType===bp,normalMapTangentSpace:ct&&_.normalMapType===Hu,metalnessMap:A,roughnessMap:M,anisotropy:D,anisotropyMap:rt,clearcoat:st,clearcoatMap:ae,clearcoatNormalMap:yt,clearcoatRoughnessMap:dt,dispersion:ft,iridescence:ot,iridescenceMap:et,iridescenceThicknessMap:vt,sheen:Nt,sheenColorMap:_t,sheenRoughnessMap:qt,specularMap:Ft,specularColorMap:le,specularIntensityMap:z,transmission:At,transmissionMap:St,thicknessMap:V,gradientMap:it,opaque:_.transparent===!1&&_.blending===lr&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:X,alphaHash:mt,combine:_.combine,mapUv:ge&&p(_.map.channel),aoMapUv:ut&&p(_.aoMap.channel),lightMapUv:tt&&p(_.lightMap.channel),bumpMapUv:nt&&p(_.bumpMap.channel),normalMapUv:ct&&p(_.normalMap.channel),displacementMapUv:wt&&p(_.displacementMap.channel),emissiveMapUv:Et&&p(_.emissiveMap.channel),metalnessMapUv:A&&p(_.metalnessMap.channel),roughnessMapUv:M&&p(_.roughnessMap.channel),anisotropyMapUv:rt&&p(_.anisotropyMap.channel),clearcoatMapUv:ae&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:yt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:qt&&p(_.sheenRoughnessMap.channel),specularMapUv:Ft&&p(_.specularMap.channel),specularColorMapUv:le&&p(_.specularColorMap.channel),specularIntensityMapUv:z&&p(_.specularIntensityMap.channel),transmissionMapUv:St&&p(_.transmissionMap.channel),thicknessMapUv:V&&p(_.thicknessMap.channel),alphaMapUv:pt&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ct||D),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(ge||pt),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:Qt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:ge&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(y(w,_),b(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),_.push(a.mask)}function I(_){const w=v[_.type];let L;if(w){const F=pi[w];L=Ju.clone(F.uniforms)}else L=_.uniforms;return L}function P(_,w){let L;for(let F=0,B=d.length;F<B;F++){const q=d[F];if(q.cacheKey===w){L=q,++L.usedTimes;break}}return L===void 0&&(L=new R1(i,w,_,r),d.push(L)),L}function R(_){if(--_.usedTimes===0){const w=d.indexOf(_);d[w]=d[d.length-1],d.pop(),_.destroy()}}function O(_){c.remove(_)}function j(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:I,acquireProgram:P,releaseProgram:R,releaseShaderCache:O,programs:d,dispose:j}}function D1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,f,g,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,u,f,g,v,p){const m=o(h,u,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,g,v,p){const m=o(h,u,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||U1),n.length>1&&n.sort(u||Hh),s.length>1&&s.sort(u||Hh)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function N1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Vh,i.set(n,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function F1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new re};break;case"SpotLight":e={position:new U,direction:new U,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function O1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let B1=0;function z1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k1(i){const t=new F1,e=O1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new We,o=new We;function a(l){let d=0,h=0,u=0;for(let j=0;j<9;j++)n.probe[j].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,y=0,b=0,I=0,P=0,R=0;l.sort(z1);for(let j=0,_=l.length;j<_;j++){const w=l[j],L=w.color,F=w.intensity,B=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=L.r*F,h+=L.g*F,u+=L.b*F;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],F);R++}else if(w.isDirectionalLight){const N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Z=w.shadow,W=e.get(w);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=w.shadow.matrix,x++}n.directional[f]=N,f++}else if(w.isSpotLight){const N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(L).multiplyScalar(F),N.distance=B,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[v]=N;const Z=w.shadow;if(w.map&&(n.spotLightMap[I]=w.map,I++,Z.updateMatrices(w),w.castShadow&&P++),n.spotLightMatrix[v]=Z.matrix,w.castShadow){const W=e.get(w);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=q,b++}v++}else if(w.isRectAreaLight){const N=t.get(w);N.color.copy(L).multiplyScalar(F),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=N,p++}else if(w.isPointLight){const N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){const Z=w.shadow,W=e.get(w);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=N,g++}else if(w.isHemisphereLight){const N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(F),N.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[m]=N,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const O=n.hash;(O.directionalLength!==f||O.pointLength!==g||O.spotLength!==v||O.rectAreaLength!==p||O.hemiLength!==m||O.numDirectionalShadows!==x||O.numPointShadows!==y||O.numSpotShadows!==b||O.numSpotMaps!==I||O.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,O.directionalLength=f,O.pointLength=g,O.spotLength=v,O.rectAreaLength=p,O.hemiLength=m,O.numDirectionalShadows=x,O.numPointShadows=y,O.numSpotShadows=b,O.numSpotMaps=I,O.numLightProbes=R,n.version=B1++)}function c(l,d){let h=0,u=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const y=l[m];if(y.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(y.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Gh(i){const t=new k1(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function H1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Gh(i),t.set(s,[a])):r>=o.length?(a=new Gh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class V1 extends br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class G1 extends br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function q1(i,t,e){let n=new Bl;const s=new Ot,r=new Ot,o=new Be,a=new V1({depthPacking:Sp}),c=new G1,l={},d=e.maxTextureSize,h={[ds]:On,[On]:ds,[fn]:fn},u=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Mn;g.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new E(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let m=this.type;this.render=function(P,R,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const j=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(os),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=m!==Ii&&this.type===Ii,B=m===Ii&&this.type!==Ii;for(let q=0,N=P.length;q<N;q++){const Z=P[q],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const lt=W.getFrameExtents();if(s.multiply(lt),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/lt.x),s.x=r.x*lt.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/lt.y),s.y=r.y*lt.y,W.mapSize.y=r.y)),W.map===null||F===!0||B===!0){const Tt=this.type!==Ii?{minFilter:Qn,magFilter:Qn}:{};W.map!==null&&W.map.dispose(),W.map=new hs(s.x,s.y,Tt),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Mt=W.getViewportCount();for(let Tt=0;Tt<Mt;Tt++){const Xt=W.getViewport(Tt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),L.viewport(o),W.updateMatrices(Z,Tt),n=W.getFrustum(),b(R,O,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Ii&&x(W,O),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(j,_,w)};function x(P,R){const O=t.update(v);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new hs(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(R,null,O,u,v,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(R,null,O,f,v,null)}function y(P,R,O,j){let _=null;const w=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)_=w;else if(_=O.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const L=_.uuid,F=R.uuid;let B=l[L];B===void 0&&(B={},l[L]=B);let q=B[F];q===void 0&&(q=_.clone(),B[F]=q,R.addEventListener("dispose",I)),_=q}if(_.visible=R.visible,_.wireframe=R.wireframe,j===Ii?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,O.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=i.properties.get(_);L.light=O}return _}function b(P,R,O,j,_){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===Ii)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);const F=t.update(P),B=P.material;if(Array.isArray(B)){const q=F.groups;for(let N=0,Z=q.length;N<Z;N++){const W=q[N],lt=B[W.materialIndex];if(lt&&lt.visible){const Mt=y(P,lt,j,_);P.onBeforeShadow(i,P,R,O,F,Mt,W),i.renderBufferDirect(O,null,F,Mt,P,W),P.onAfterShadow(i,P,R,O,F,Mt,W)}}}else if(B.visible){const q=y(P,B,j,_);P.onBeforeShadow(i,P,R,O,F,q,null),i.renderBufferDirect(O,null,F,q,P,null),P.onAfterShadow(i,P,R,O,F,q,null)}}const L=P.children;for(let F=0,B=L.length;F<B;F++)b(L[F],R,O,j,_)}function I(P){P.target.removeEventListener("dispose",I);for(const O in l){const j=l[O],_=P.target.uuid;_ in j&&(j[_].dispose(),delete j[_])}}}const Y1={[Fc]:Oc,[Bc]:Hc,[zc]:Vc,[mr]:kc,[Oc]:Fc,[Hc]:Bc,[Vc]:zc,[kc]:mr};function $1(i){function t(){let z=!1;const St=new Be;let V=null;const it=new Be(0,0,0,0);return{setMask:function(pt){V!==pt&&!z&&(i.colorMask(pt,pt,pt,pt),V=pt)},setLocked:function(pt){z=pt},setClear:function(pt,X,mt,Ht,ee){ee===!0&&(pt*=Ht,X*=Ht,mt*=Ht),St.set(pt,X,mt,Ht),it.equals(St)===!1&&(i.clearColor(pt,X,mt,Ht),it.copy(St))},reset:function(){z=!1,V=null,it.set(-1,0,0,0)}}}function e(){let z=!1,St=!1,V=null,it=null,pt=null;return{setReversed:function(X){St=X},setTest:function(X){X?Rt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(X){V!==X&&!z&&(i.depthMask(X),V=X)},setFunc:function(X){if(St&&(X=Y1[X]),it!==X){switch(X){case Fc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case zc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=X}},setLocked:function(X){z=X},setClear:function(X){pt!==X&&(i.clearDepth(X),pt=X)},reset:function(){z=!1,V=null,it=null,pt=null}}}function n(){let z=!1,St=null,V=null,it=null,pt=null,X=null,mt=null,Ht=null,ee=null;return{setTest:function(Yt){z||(Yt?Rt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Yt){St!==Yt&&!z&&(i.stencilMask(Yt),St=Yt)},setFunc:function(Yt,ue,Re){(V!==Yt||it!==ue||pt!==Re)&&(i.stencilFunc(Yt,ue,Re),V=Yt,it=ue,pt=Re)},setOp:function(Yt,ue,Re){(X!==Yt||mt!==ue||Ht!==Re)&&(i.stencilOp(Yt,ue,Re),X=Yt,mt=ue,Ht=Re)},setLocked:function(Yt){z=Yt},setClear:function(Yt){ee!==Yt&&(i.clearStencil(Yt),ee=Yt)},reset:function(){z=!1,St=null,V=null,it=null,pt=null,X=null,mt=null,Ht=null,ee=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,g=!1,v=null,p=null,m=null,x=null,y=null,b=null,I=null,P=new re(0,0,0),R=0,O=!1,j=null,_=null,w=null,L=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,N=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=N>=1):Z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=N>=2);let W=null,lt={};const Mt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Xt=new Be().fromArray(Mt),Qt=new Be().fromArray(Tt);function Q(z,St,V,it){const pt=new Uint8Array(4),X=i.createTexture();i.bindTexture(z,X),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<V;mt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(St+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return X}const gt={};gt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Rt(i.DEPTH_TEST),r.setFunc(mr),tt(!1),nt(jd),Rt(i.CULL_FACE),T(os);function Rt(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function Dt(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function ie(z,St){return d[z]!==St?(i.bindFramebuffer(z,St),d[z]=St,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=St),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Gt(z,St){let V=u,it=!1;if(z){V=h.get(St),V===void 0&&(V=[],h.set(St,V));const pt=z.textures;if(V.length!==pt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let X=0,mt=pt.length;X<mt;X++)V[X]=i.COLOR_ATTACHMENT0+X;V.length=pt.length,it=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,it=!0);it&&i.drawBuffers(V)}function he(z){return f!==z?(i.useProgram(z),f=z,!0):!1}const ge={[Cs]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};ge[$f]=i.MIN,ge[Kf]=i.MAX;const ce={[Zf]:i.ZERO,[Jf]:i.ONE,[jf]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[tp]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function T(z,St,V,it,pt,X,mt,Ht,ee,Yt){if(z===os){g===!0&&(Dt(i.BLEND),g=!1);return}if(g===!1&&(Rt(i.BLEND),g=!0),z!==Xf){if(z!==v||Yt!==O){if((p!==Cs||y!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,y=Cs),Yt)switch(z){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.ONE,i.ONE);break;case Qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,x=null,b=null,I=null,P.set(0,0,0),R=0,v=z,O=Yt}return}pt=pt||St,X=X||V,mt=mt||it,(St!==p||pt!==y)&&(i.blendEquationSeparate(ge[St],ge[pt]),p=St,y=pt),(V!==m||it!==x||X!==b||mt!==I)&&(i.blendFuncSeparate(ce[V],ce[it],ce[X],ce[mt]),m=V,x=it,b=X,I=mt),(Ht.equals(P)===!1||ee!==R)&&(i.blendColor(Ht.r,Ht.g,Ht.b,ee),P.copy(Ht),R=ee),v=z,O=!1}function ut(z,St){z.side===fn?Dt(i.CULL_FACE):Rt(i.CULL_FACE);let V=z.side===On;St&&(V=!V),tt(V),z.blending===lr&&z.transparent===!1?T(os):T(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const it=z.stencilWrite;o.setTest(it),it&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),wt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(z){j!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),j=z)}function nt(z){z!==Gf?(Rt(i.CULL_FACE),z!==_&&(z===jd?i.cullFace(i.BACK):z===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),_=z}function ct(z){z!==w&&(q&&i.lineWidth(z),w=z)}function wt(z,St,V){z?(Rt(i.POLYGON_OFFSET_FILL),(L!==St||F!==V)&&(i.polygonOffset(St,V),L=St,F=V)):Dt(i.POLYGON_OFFSET_FILL)}function Et(z){z?Rt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function A(z){z===void 0&&(z=i.TEXTURE0+B-1),W!==z&&(i.activeTexture(z),W=z)}function M(z,St,V){V===void 0&&(W===null?V=i.TEXTURE0+B-1:V=W);let it=lt[V];it===void 0&&(it={type:void 0,texture:void 0},lt[V]=it),(it.type!==z||it.texture!==St)&&(W!==V&&(i.activeTexture(V),W=V),i.bindTexture(z,St||gt[z]),it.type=z,it.texture=St)}function D(){const z=lt[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){Xt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Xt.copy(z))}function _t(z){Qt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Qt.copy(z))}function qt(z,St){let V=c.get(St);V===void 0&&(V=new WeakMap,c.set(St,V));let it=V.get(z);it===void 0&&(it=i.getUniformBlockIndex(St,z.name),V.set(z,it))}function Ft(z,St){const it=c.get(St).get(z);a.get(St)!==it&&(i.uniformBlockBinding(St,it,z.__bindingPointIndex),a.set(St,it))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},W=null,lt={},d={},h=new WeakMap,u=[],f=null,g=!1,v=null,p=null,m=null,x=null,y=null,b=null,I=null,P=new re(0,0,0),R=0,O=!1,j=null,_=null,w=null,L=null,F=null,Xt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Rt,disable:Dt,bindFramebuffer:ie,drawBuffers:Gt,useProgram:he,setBlending:T,setMaterial:ut,setFlipSided:tt,setCullFace:nt,setLineWidth:ct,setPolygonOffset:wt,setScissorTest:Et,activeTexture:A,bindTexture:M,unbindTexture:D,compressedTexImage2D:st,compressedTexImage3D:ft,texImage2D:dt,texImage3D:et,updateUBOMapping:qt,uniformBlockBinding:Ft,texStorage2D:ae,texStorage3D:yt,texSubImage2D:ot,texSubImage3D:Nt,compressedTexSubImage2D:At,compressedTexSubImage3D:rt,scissor:vt,viewport:_t,reset:le}}function Wh(i,t,e,n){const s=K1(n);switch(e){case Uu:return i*t;case Fu:return i*t;case Ou:return i*t*2;case Bu:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case zu:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case Nu:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case qc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case Zc:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ku:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K1(i){switch(i){case Bi:case Iu:return{byteLength:1,components:1};case eo:case Lu:case Sr:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case Ds:case Rl:case Li:return{byteLength:4,components:1};case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Z1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ot,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):no("canvas")}function v(A,M,D){let st=1;const ft=Et(A);if((ft.width>D||ft.height>D)&&(st=D/Math.max(ft.width,ft.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ot=Math.floor(st*ft.width),Nt=Math.floor(st*ft.height);h===void 0&&(h=g(ot,Nt));const At=M?g(ot,Nt):h;return At.width=ot,At.height=Nt,At.getContext("2d").drawImage(A,0,0,ot,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Nt+")."),At}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),A;return A}function p(A){return A.generateMipmaps&&A.minFilter!==Qn&&A.minFilter!==li}function m(A){i.generateMipmap(A)}function x(A,M,D,st,ft=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ot=M;if(M===i.RED&&(D===i.FLOAT&&(ot=i.R32F),D===i.HALF_FLOAT&&(ot=i.R16F),D===i.UNSIGNED_BYTE&&(ot=i.R8)),M===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(ot=i.R8UI),D===i.UNSIGNED_SHORT&&(ot=i.R16UI),D===i.UNSIGNED_INT&&(ot=i.R32UI),D===i.BYTE&&(ot=i.R8I),D===i.SHORT&&(ot=i.R16I),D===i.INT&&(ot=i.R32I)),M===i.RG&&(D===i.FLOAT&&(ot=i.RG32F),D===i.HALF_FLOAT&&(ot=i.RG16F),D===i.UNSIGNED_BYTE&&(ot=i.RG8)),M===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(ot=i.RG8UI),D===i.UNSIGNED_SHORT&&(ot=i.RG16UI),D===i.UNSIGNED_INT&&(ot=i.RG32UI),D===i.BYTE&&(ot=i.RG8I),D===i.SHORT&&(ot=i.RG16I),D===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),D===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),D===i.UNSIGNED_INT&&(ot=i.RGB32UI),D===i.BYTE&&(ot=i.RGB8I),D===i.SHORT&&(ot=i.RGB16I),D===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),D===i.UNSIGNED_INT&&(ot=i.RGBA32UI),D===i.BYTE&&(ot=i.RGBA8I),D===i.SHORT&&(ot=i.RGBA16I),D===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),M===i.RGBA){const Nt=ft?aa:Oe.getTransfer(st);D===i.FLOAT&&(ot=i.RGBA32F),D===i.HALF_FLOAT&&(ot=i.RGBA16F),D===i.UNSIGNED_BYTE&&(ot=Nt===Je?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(A,M){let D;return A?M===null||M===Ds||M===vr?D=i.DEPTH24_STENCIL8:M===Li?D=i.DEPTH32F_STENCIL8:M===eo&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ds||M===vr?D=i.DEPTH_COMPONENT24:M===Li?D=i.DEPTH_COMPONENT32F:M===eo&&(D=i.DEPTH_COMPONENT16),D}function b(A,M){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qn&&A.minFilter!==li?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){const M=A.target;M.removeEventListener("dispose",I),R(M),M.isVideoTexture&&d.delete(M)}function P(A){const M=A.target;M.removeEventListener("dispose",P),j(M)}function R(A){const M=n.get(A);if(M.__webglInit===void 0)return;const D=A.source,st=u.get(D);if(st){const ft=st[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&O(A),Object.keys(st).length===0&&u.delete(D)}n.remove(A)}function O(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const D=A.source,st=u.get(D);delete st[M.__cacheKey],o.memory.textures--}function j(A){const M=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let ft=0;ft<M.__webglFramebuffer[st].length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[st][ft]);else i.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)i.deleteFramebuffer(M.__webglFramebuffer[st]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const D=A.textures;for(let st=0,ft=D.length;st<ft;st++){const ot=n.get(D[st]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(D[st])}n.remove(A)}let _=0;function w(){_=0}function L(){const A=_;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),_+=1,A}function F(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function B(A,M){const D=n.get(A);if(A.isVideoTexture&&ct(A),A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){const st=A.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(D,A,M);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+M)}function q(A,M){const D=n.get(A);if(A.version>0&&D.__version!==A.version){Qt(D,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+M)}function N(A,M){const D=n.get(A);if(A.version>0&&D.__version!==A.version){Qt(D,A,M);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+M)}function Z(A,M){const D=n.get(A);if(A.version>0&&D.__version!==A.version){Q(D,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+M)}const W={[Ye]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[Xc]:i.MIRRORED_REPEAT},lt={[Qn]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},Mt={[Ep]:i.NEVER,[Ip]:i.ALWAYS,[Tp]:i.LESS,[Vu]:i.LEQUAL,[Ap]:i.EQUAL,[Pp]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function Tt(A,M){if(M.type===Li&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===li||M.magFilter===Wa||M.magFilter===go||M.magFilter===Is||M.minFilter===li||M.minFilter===Wa||M.minFilter===go||M.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,W[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,W[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,W[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,lt[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,lt[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qn||M.minFilter!==go&&M.minFilter!==Is||M.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xt(A,M){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",I));const st=M.source;let ft=u.get(st);ft===void 0&&(ft={},u.set(st,ft));const ot=F(M);if(ot!==A.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),ft[ot].usedTimes++;const Nt=ft[A.__cacheKey];Nt!==void 0&&(ft[A.__cacheKey].usedTimes--,Nt.usedTimes===0&&O(M)),A.__cacheKey=ot,A.__webglTexture=ft[ot].texture}return D}function Qt(A,M,D){let st=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=i.TEXTURE_3D);const ft=Xt(A,M),ot=M.source;e.bindTexture(st,A.__webglTexture,i.TEXTURE0+D);const Nt=n.get(ot);if(ot.version!==Nt.__version||ft===!0){e.activeTexture(i.TEXTURE0+D);const At=Oe.getPrimaries(Oe.workingColorSpace),rt=M.colorSpace===rs?null:Oe.getPrimaries(M.colorSpace),ae=M.colorSpace===rs||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let yt=v(M.image,!1,s.maxTextureSize);yt=wt(M,yt);const dt=r.convert(M.format,M.colorSpace),et=r.convert(M.type);let vt=x(M.internalFormat,dt,et,M.colorSpace,M.isVideoTexture);Tt(st,M);let _t;const qt=M.mipmaps,Ft=M.isVideoTexture!==!0,le=Nt.__version===void 0||ft===!0,z=ot.dataReady,St=b(M,yt);if(M.isDepthTexture)vt=y(M.format===xr,M.type),le&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,vt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,vt,yt.width,yt.height,0,dt,et,null));else if(M.isDataTexture)if(qt.length>0){Ft&&le&&e.texStorage2D(i.TEXTURE_2D,St,vt,qt[0].width,qt[0].height);for(let V=0,it=qt.length;V<it;V++)_t=qt[V],Ft?z&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,_t.width,_t.height,dt,et,_t.data):e.texImage2D(i.TEXTURE_2D,V,vt,_t.width,_t.height,0,dt,et,_t.data);M.generateMipmaps=!1}else Ft?(le&&e.texStorage2D(i.TEXTURE_2D,St,vt,yt.width,yt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,dt,et,yt.data)):e.texImage2D(i.TEXTURE_2D,0,vt,yt.width,yt.height,0,dt,et,yt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,vt,qt[0].width,qt[0].height,yt.depth);for(let V=0,it=qt.length;V<it;V++)if(_t=qt[V],M.format!==hi)if(dt!==null)if(Ft){if(z)if(M.layerUpdates.size>0){const pt=Wh(_t.width,_t.height,M.format,M.type);for(const X of M.layerUpdates){const mt=_t.data.subarray(X*pt/_t.data.BYTES_PER_ELEMENT,(X+1)*pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,X,_t.width,_t.height,1,dt,mt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,_t.width,_t.height,yt.depth,dt,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,vt,_t.width,_t.height,yt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,_t.width,_t.height,yt.depth,dt,et,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,vt,_t.width,_t.height,yt.depth,0,dt,et,_t.data)}else{Ft&&le&&e.texStorage2D(i.TEXTURE_2D,St,vt,qt[0].width,qt[0].height);for(let V=0,it=qt.length;V<it;V++)_t=qt[V],M.format!==hi?dt!==null?Ft?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,_t.width,_t.height,dt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,V,vt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?z&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,_t.width,_t.height,dt,et,_t.data):e.texImage2D(i.TEXTURE_2D,V,vt,_t.width,_t.height,0,dt,et,_t.data)}else if(M.isDataArrayTexture)if(Ft){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,vt,yt.width,yt.height,yt.depth),z)if(M.layerUpdates.size>0){const V=Wh(yt.width,yt.height,M.format,M.type);for(const it of M.layerUpdates){const pt=yt.data.subarray(it*V/yt.data.BYTES_PER_ELEMENT,(it+1)*V/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,yt.width,yt.height,1,dt,et,pt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,dt,et,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,yt.width,yt.height,yt.depth,0,dt,et,yt.data);else if(M.isData3DTexture)Ft?(le&&e.texStorage3D(i.TEXTURE_3D,St,vt,yt.width,yt.height,yt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,dt,et,yt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,yt.width,yt.height,yt.depth,0,dt,et,yt.data);else if(M.isFramebufferTexture){if(le)if(Ft)e.texStorage2D(i.TEXTURE_2D,St,vt,yt.width,yt.height);else{let V=yt.width,it=yt.height;for(let pt=0;pt<St;pt++)e.texImage2D(i.TEXTURE_2D,pt,vt,V,it,0,dt,et,null),V>>=1,it>>=1}}else if(qt.length>0){if(Ft&&le){const V=Et(qt[0]);e.texStorage2D(i.TEXTURE_2D,St,vt,V.width,V.height)}for(let V=0,it=qt.length;V<it;V++)_t=qt[V],Ft?z&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,dt,et,_t):e.texImage2D(i.TEXTURE_2D,V,vt,dt,et,_t);M.generateMipmaps=!1}else if(Ft){if(le){const V=Et(yt);e.texStorage2D(i.TEXTURE_2D,St,vt,V.width,V.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,et,yt)}else e.texImage2D(i.TEXTURE_2D,0,vt,dt,et,yt);p(M)&&m(st),Nt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Q(A,M,D){if(M.image.length!==6)return;const st=Xt(A,M),ft=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+D);const ot=n.get(ft);if(ft.version!==ot.__version||st===!0){e.activeTexture(i.TEXTURE0+D);const Nt=Oe.getPrimaries(Oe.workingColorSpace),At=M.colorSpace===rs?null:Oe.getPrimaries(M.colorSpace),rt=M.colorSpace===rs||Nt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);const ae=M.isCompressedTexture||M.image[0].isCompressedTexture,yt=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let it=0;it<6;it++)!ae&&!yt?dt[it]=v(M.image[it],!0,s.maxCubemapSize):dt[it]=yt?M.image[it].image:M.image[it],dt[it]=wt(M,dt[it]);const et=dt[0],vt=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),qt=x(M.internalFormat,vt,_t,M.colorSpace),Ft=M.isVideoTexture!==!0,le=ot.__version===void 0||st===!0,z=ft.dataReady;let St=b(M,et);Tt(i.TEXTURE_CUBE_MAP,M);let V;if(ae){Ft&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,qt,et.width,et.height);for(let it=0;it<6;it++){V=dt[it].mipmaps;for(let pt=0;pt<V.length;pt++){const X=V[pt];M.format!==hi?vt!==null?Ft?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,0,0,X.width,X.height,vt,X.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,qt,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,0,0,X.width,X.height,vt,_t,X.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt,qt,X.width,X.height,0,vt,_t,X.data)}}}else{if(V=M.mipmaps,Ft&&le){V.length>0&&St++;const it=Et(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,qt,it.width,it.height)}for(let it=0;it<6;it++)if(yt){Ft?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,dt[it].width,dt[it].height,vt,_t,dt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,dt[it].width,dt[it].height,0,vt,_t,dt[it].data);for(let pt=0;pt<V.length;pt++){const mt=V[pt].image[it].image;Ft?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,0,0,mt.width,mt.height,vt,_t,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,qt,mt.width,mt.height,0,vt,_t,mt.data)}}else{Ft?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt,_t,dt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,vt,_t,dt[it]);for(let pt=0;pt<V.length;pt++){const X=V[pt];Ft?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,0,0,vt,_t,X.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,pt+1,qt,vt,_t,X.image[it])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),ot.__version=ft.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function gt(A,M,D,st,ft,ot){const Nt=r.convert(D.format,D.colorSpace),At=r.convert(D.type),rt=x(D.internalFormat,Nt,At,D.colorSpace);if(!n.get(M).__hasExternalTextures){const yt=Math.max(1,M.width>>ot),dt=Math.max(1,M.height>>ot);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,rt,yt,dt,M.depth,0,Nt,At,null):e.texImage2D(ft,ot,rt,yt,dt,0,Nt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ft,n.get(D).__webglTexture,0,tt(M)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ft,n.get(D).__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(A,M,D){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const st=M.depthTexture,ft=st&&st.isDepthTexture?st.type:null,ot=y(M.stencilBuffer,ft),Nt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=tt(M);nt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ot,M.width,M.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,A)}else{const st=M.textures;for(let ft=0;ft<st.length;ft++){const ot=st[ft],Nt=r.convert(ot.format,ot.colorSpace),At=r.convert(ot.type),rt=x(ot.internalFormat,Nt,At,ot.colorSpace),ae=tt(M);D&&nt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,rt,M.width,M.height):nt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);const st=n.get(M.depthTexture).__webglTexture,ft=tt(M);if(M.depthTexture.format===dr)nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(M.depthTexture.format===xr)nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ie(A){const M=n.get(A),D=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){const ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",ft)};st.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=st}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Dt(M.__webglFramebuffer,A)}else if(D){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=i.createRenderbuffer(),Rt(M.__webglDepthbuffer[st],A,!1);else{const ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Rt(M.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(A,M,D){const st=n.get(A);M!==void 0&&gt(st.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&ie(A)}function he(A){const M=A.texture,D=n.get(A),st=n.get(M);A.addEventListener("dispose",P);const ft=A.textures,ot=A.isWebGLCubeRenderTarget===!0,Nt=ft.length>1;if(Nt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=M.version,o.memory.textures++),ot){D.__webglFramebuffer=[];for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer[At]=[];for(let rt=0;rt<M.mipmaps.length;rt++)D.__webglFramebuffer[At][rt]=i.createFramebuffer()}else D.__webglFramebuffer[At]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer=[];for(let At=0;At<M.mipmaps.length;At++)D.__webglFramebuffer[At]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let At=0,rt=ft.length;At<rt;At++){const ae=n.get(ft[At]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&nt(A)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let At=0;At<ft.length;At++){const rt=ft[At];D.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[At]);const ae=r.convert(rt.format,rt.colorSpace),yt=r.convert(rt.type),dt=x(rt.internalFormat,ae,yt,rt.colorSpace,A.isXRRenderTarget===!0),et=tt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,D.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(D.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,M);for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0)for(let rt=0;rt<M.mipmaps.length;rt++)gt(D.__webglFramebuffer[At][rt],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,rt);else gt(D.__webglFramebuffer[At],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);p(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let At=0,rt=ft.length;At<rt;At++){const ae=ft[At],yt=n.get(ae);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Tt(i.TEXTURE_2D,ae),gt(D.__webglFramebuffer,A,ae,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),p(ae)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(At=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,st.__webglTexture),Tt(At,M),M.mipmaps&&M.mipmaps.length>0)for(let rt=0;rt<M.mipmaps.length;rt++)gt(D.__webglFramebuffer[rt],A,M,i.COLOR_ATTACHMENT0,At,rt);else gt(D.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,At,0);p(M)&&m(At),e.unbindTexture()}A.depthBuffer&&ie(A)}function ge(A){const M=A.textures;for(let D=0,st=M.length;D<st;D++){const ft=M[D];if(p(ft)){const ot=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Nt=n.get(ft).__webglTexture;e.bindTexture(ot,Nt),m(ot),e.unbindTexture()}}}const ce=[],T=[];function ut(A){if(A.samples>0){if(nt(A)===!1){const M=A.textures,D=A.width,st=A.height;let ft=i.COLOR_BUFFER_BIT;const ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(A),At=M.length>1;if(At)for(let rt=0;rt<M.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[rt]);const ae=n.get(M[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,D,st,0,0,D,st,ft,i.NEAREST),c===!0&&(ce.length=0,T.length=0,ce.push(i.COLOR_ATTACHMENT0+rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(ot),T.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let rt=0;rt<M.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[rt]);const ae=n.get(M[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function tt(A){return Math.min(s.maxSamples,A.samples)}function nt(A){const M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ct(A){const M=o.render.frame;d.get(A)!==M&&(d.set(A,M),A.update())}function wt(A,M){const D=A.colorSpace,st=A.format,ft=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==fs&&D!==rs&&(Oe.getTransfer(D)===Je?(st!==hi||ft!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),M}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=w,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=N,this.setTextureCube=Z,this.rebindTextures=Gt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=nt}function J1(i,t){function e(n,s=rs){let r;const o=Oe.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.BYTE;if(n===Lu)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===hi)return i.RGBA;if(n===Fu)return i.LUMINANCE;if(n===Ou)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===Bu)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===zu)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===$o||n===Ko||n===Zo||n===Jo)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===$c||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===Jc||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===Jc)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===dl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===fl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ku||n===ml||n===gl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class j1 extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q1={type:"move"};class xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`;class nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xi({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iv extends Fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const v=new nv,p=e.getContextAttributes();let m=null,x=null;const y=[],b=[],I=new Ot;let P=null;const R=new Fn;R.layers.enable(1),R.viewport=new Be;const O=new Fn;O.layers.enable(2),O.viewport=new Be;const j=[R,O],_=new j1;_.layers.enable(1),_.layers.enable(2);let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=y[Q];return gt===void 0&&(gt=new xc,y[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=y[Q];return gt===void 0&&(gt=new xc,y[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=y[Q];return gt===void 0&&(gt=new xc,y[Q]=gt),gt.getHandSpace()};function F(Q){const gt=b.indexOf(Q.inputSource);if(gt===-1)return;const Rt=y[gt];Rt!==void 0&&(Rt.update(Q.inputSource,Q.frame,l||o),Rt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<y.length;Q++){const gt=b[Q];gt!==null&&(b[Q]=null,y[Q].disconnect(gt))}w=null,L=null,v.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,x=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const gt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new hs(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let gt=null,Rt=null,Dt=null;p.depth&&(Dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=p.stencil?xr:dr,Rt=p.stencil?vr:Ds);const ie={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(ie),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new hs(u.textureWidth,u.textureHeight,{format:hi,type:Bi,depthTexture:new nf(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Q){for(let gt=0;gt<Q.removed.length;gt++){const Rt=Q.removed[gt],Dt=b.indexOf(Rt);Dt>=0&&(b[Dt]=null,y[Dt].disconnect(Rt))}for(let gt=0;gt<Q.added.length;gt++){const Rt=Q.added[gt];let Dt=b.indexOf(Rt);if(Dt===-1){for(let Gt=0;Gt<y.length;Gt++)if(Gt>=b.length){b.push(Rt),Dt=Gt;break}else if(b[Gt]===null){b[Gt]=Rt,Dt=Gt;break}if(Dt===-1)break}const ie=y[Dt];ie&&ie.connect(Rt)}}const N=new U,Z=new U;function W(Q,gt,Rt){N.setFromMatrixPosition(gt.matrixWorld),Z.setFromMatrixPosition(Rt.matrixWorld);const Dt=N.distanceTo(Z),ie=gt.projectionMatrix.elements,Gt=Rt.projectionMatrix.elements,he=ie[14]/(ie[10]-1),ge=ie[14]/(ie[10]+1),ce=(ie[9]+1)/ie[5],T=(ie[9]-1)/ie[5],ut=(ie[8]-1)/ie[0],tt=(Gt[8]+1)/Gt[0],nt=he*ut,ct=he*tt,wt=Dt/(-ut+tt),Et=wt*-ut;if(gt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Et),Q.translateZ(wt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ie[10]===-1)Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{const A=he+wt,M=ge+wt,D=nt-Et,st=ct+(Dt-Et),ft=ce*ge/M*A,ot=T*ge/M*A;Q.projectionMatrix.makePerspective(D,st,ft,ot,A,M),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function lt(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let gt=Q.near,Rt=Q.far;v.texture!==null&&(v.depthNear>0&&(gt=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),_.near=O.near=R.near=gt,_.far=O.far=R.far=Rt,(w!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,L=_.far);const Dt=Q.parent,ie=_.cameras;lt(_,Dt);for(let Gt=0;Gt<ie.length;Gt++)lt(ie[Gt],Dt);ie.length===2?W(_,R,O):_.projectionMatrix.copy(R.projectionMatrix),Mt(Q,_,Dt)};function Mt(Q,gt,Rt){Rt===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(Rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=yr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Tt=null;function Xt(Q,gt){if(d=gt.getViewerPose(l||o),g=gt,d!==null){const Rt=d.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Dt=!1;Rt.length!==_.cameras.length&&(_.cameras.length=0,Dt=!0);for(let Gt=0;Gt<Rt.length;Gt++){const he=Rt[Gt];let ge=null;if(f!==null)ge=f.getViewport(he);else{const T=h.getViewSubImage(u,he);ge=T.viewport,Gt===0&&(t.setRenderTargetTextures(x,T.colorTexture,u.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(x))}let ce=j[Gt];ce===void 0&&(ce=new Fn,ce.layers.enable(Gt),ce.viewport=new Be,j[Gt]=ce),ce.matrix.fromArray(he.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(he.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ge.x,ge.y,ge.width,ge.height),Gt===0&&(_.matrix.copy(ce.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Dt===!0&&_.cameras.push(ce)}const ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const Gt=h.getDepthInformation(Rt[0]);Gt&&Gt.isValid&&Gt.texture&&v.init(t,Gt,s.renderState)}}for(let Rt=0;Rt<y.length;Rt++){const Dt=b[Rt],ie=y[Rt];Dt!==null&&ie!==void 0&&ie.update(Dt,gt,l||o)}Tt&&Tt(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}const Qt=new tf;Qt.setAnimationLoop(Xt),this.setAnimationLoop=function(Q){Tt=Q},this.dispose=function(){}}}const Ss=new vi,sv=new We;function rv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Zu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===On&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===On&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,b=x.envMapRotation;y&&(p.envMap.value=y,Ss.copy(b),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),p.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Ss)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const b=y.program;n.uniformBlockBinding(x,b)}function l(x,y){let b=s[x.id];b===void 0&&(g(x),b=d(x),s[x.id]=b,x.addEventListener("dispose",p));const I=y.program;n.updateUBOMapping(x,I);const P=t.render.frame;r[x.id]!==P&&(u(x),r[x.id]=P)}function d(x){const y=h();x.__bindingPointIndex=y;const b=i.createBuffer(),I=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=s[x.id],b=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,R=b.length;P<R;P++){const O=Array.isArray(b[P])?b[P]:[b[P]];for(let j=0,_=O.length;j<_;j++){const w=O[j];if(f(w,P,j,I)===!0){const L=w.__offset,F=Array.isArray(w.value)?w.value:[w.value];let B=0;for(let q=0;q<F.length;q++){const N=F[q],Z=v(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,L+B,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,b,I){const P=x.value,R=y+"_"+b;if(I[R]===void 0)return typeof P=="number"||typeof P=="boolean"?I[R]=P:I[R]=P.clone(),!0;{const O=I[R];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return I[R]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function g(x){const y=x.uniforms;let b=0;const I=16;for(let R=0,O=y.length;R<O;R++){const j=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,w=j.length;_<w;_++){const L=j[_],F=Array.isArray(L.value)?L.value:[L.value];for(let B=0,q=F.length;B<q;B++){const N=F[B],Z=v(N),W=b%I,lt=W%Z.boundary,Mt=W+lt;b+=lt,Mt!==0&&I-Mt<Z.storage&&(b+=I-Mt),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=Z.storage}}}const P=b%I;return P>0&&(b+=I-P),x.__size=b,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class av{constructor(t={}){const{canvas:e=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=as,this.toneMappingExposure=1;const y=this;let b=!1,I=0,P=0,R=null,O=-1,j=null;const _=new Be,w=new Be;let L=null;const F=new re(0);let B=0,q=e.width,N=e.height,Z=1,W=null,lt=null;const Mt=new Be(0,0,q,N),Tt=new Be(0,0,q,N);let Xt=!1;const Qt=new Bl;let Q=!1,gt=!1;const Rt=new We,Dt=new We,ie=new U,Gt=new Be,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function ce(){return R===null?Z:1}let T=n;function ut(S,k){return e.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",X,!1),T===null){const k="webgl2";if(T=ut(k,S),T===null)throw ut(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let tt,nt,ct,wt,Et,A,M,D,st,ft,ot,Nt,At,rt,ae,yt,dt,et,vt,_t,qt,Ft,le,z;function St(){tt=new u_(T),tt.init(),Ft=new J1(T,tt),nt=new o_(T,tt,t,Ft),ct=new $1(T),nt.reverseDepthBuffer&&ct.buffers.depth.setReversed(!0),wt=new m_(T),Et=new D1,A=new Z1(T,tt,ct,Et,nt,Ft,wt),M=new c_(y),D=new h_(y),st=new w0(T),le=new s_(T,st),ft=new f_(T,st,wt,le),ot=new __(T,ft,st,wt),vt=new g_(T,nt,A),yt=new a_(Et),Nt=new L1(y,M,D,tt,nt,le,yt),At=new rv(y,Et),rt=new N1,ae=new H1(tt),et=new i_(y,M,D,ct,ot,u,c),dt=new q1(y,ot,nt),z=new ov(T,wt,nt,ct),_t=new r_(T,tt,wt),qt=new p_(T,tt,wt),wt.programs=Nt.programs,y.capabilities=nt,y.extensions=tt,y.properties=Et,y.renderLists=rt,y.shadowMap=dt,y.state=ct,y.info=wt}St();const V=new iv(y,T);this.xr=V,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const S=tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(q,N,!1))},this.getSize=function(S){return S.set(q,N)},this.setSize=function(S,k,Y=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,N=k,e.width=Math.floor(S*Z),e.height=Math.floor(k*Z),Y===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(q*Z,N*Z).floor()},this.setDrawingBufferSize=function(S,k,Y){q=S,N=k,Z=Y,e.width=Math.floor(S*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(_)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,k,Y,$){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,k,Y,$),ct.viewport(_.copy(Mt).multiplyScalar(Z).round())},this.getScissor=function(S){return S.copy(Tt)},this.setScissor=function(S,k,Y,$){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,k,Y,$),ct.scissor(w.copy(Tt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(S){ct.setScissorTest(Xt=S)},this.setOpaqueSort=function(S){W=S},this.setTransparentSort=function(S){lt=S},this.getClearColor=function(S){return S.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(S=!0,k=!0,Y=!0){let $=0;if(S){let G=!1;if(R!==null){const bt=R.texture.format;G=bt===Dl||bt===Ll||bt===Il}if(G){const bt=R.texture.type,It=bt===Bi||bt===Ds||bt===eo||bt===vr||bt===Cl||bt===Pl,kt=et.getClearColor(),Bt=et.getClearAlpha(),Kt=kt.r,se=kt.g,$t=kt.b;It?(f[0]=Kt,f[1]=se,f[2]=$t,f[3]=Bt,T.clearBufferuiv(T.COLOR,0,f)):(g[0]=Kt,g[1]=se,g[2]=$t,g[3]=Bt,T.clearBufferiv(T.COLOR,0,g))}else $|=T.COLOR_BUFFER_BIT}k&&($|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&($|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",X,!1),rt.dispose(),ae.dispose(),Et.dispose(),M.dispose(),D.dispose(),ot.dispose(),le.dispose(),z.dispose(),Nt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Se),V.removeEventListener("sessionend",en),je.stop()};function it(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const S=wt.autoReset,k=dt.enabled,Y=dt.autoUpdate,$=dt.needsUpdate,G=dt.type;St(),wt.autoReset=S,dt.enabled=k,dt.autoUpdate=Y,dt.needsUpdate=$,dt.type=G}function X(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function mt(S){const k=S.target;k.removeEventListener("dispose",mt),Ht(k)}function Ht(S){ee(S),Et.remove(S)}function ee(S){const k=Et.get(S).programs;k!==void 0&&(k.forEach(function(Y){Nt.releaseProgram(Y)}),S.isShaderMaterial&&Nt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,Y,$,G,bt){k===null&&(k=he);const It=G.isMesh&&G.matrixWorld.determinant()<0,kt=Te(S,k,Y,$,G);ct.setMaterial($,It);let Bt=Y.index,Kt=1;if($.wireframe===!0){if(Bt=ft.getWireframeAttribute(Y),Bt===void 0)return;Kt=2}const se=Y.drawRange,$t=Y.attributes.position;let Pe=se.start*Kt,be=(se.start+se.count)*Kt;bt!==null&&(Pe=Math.max(Pe,bt.start*Kt),be=Math.min(be,(bt.start+bt.count)*Kt)),Bt!==null?(Pe=Math.max(Pe,0),be=Math.min(be,Bt.count)):$t!=null&&(Pe=Math.max(Pe,0),be=Math.min(be,$t.count));const Ne=be-Pe;if(Ne<0||Ne===1/0)return;le.setup(G,$,kt,Y,Bt);let Qe,Ie=_t;if(Bt!==null&&(Qe=st.get(Bt),Ie=qt,Ie.setIndex(Qe)),G.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*ce()),Ie.setMode(T.LINES)):Ie.setMode(T.TRIANGLES);else if(G.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),ct.setLineWidth(Zt*ce()),G.isLineSegments?Ie.setMode(T.LINES):G.isLineLoop?Ie.setMode(T.LINE_LOOP):Ie.setMode(T.LINE_STRIP)}else G.isPoints?Ie.setMode(T.POINTS):G.isSprite&&Ie.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ie.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Zt=G._multiDrawStarts,on=G._multiDrawCounts,Le=G._multiDrawCount,Pn=Bt?st.get(Bt).bytesPerElement:1,Si=Et.get($).currentProgram.getUniforms();for(let Sn=0;Sn<Le;Sn++)Si.setValue(T,"_gl_DrawID",Sn),Ie.render(Zt[Sn]/Pn,on[Sn])}else if(G.isInstancedMesh)Ie.renderInstances(Pe,Ne,G.count);else if(Y.isInstancedBufferGeometry){const Zt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,on=Math.min(Y.instanceCount,Zt);Ie.renderInstances(Pe,Ne,on)}else Ie.render(Pe,Ne)};function Yt(S,k,Y){S.transparent===!0&&S.side===fn&&S.forceSinglePass===!1?(S.side=On,S.needsUpdate=!0,Ze(S,k,Y),S.side=ds,S.needsUpdate=!0,Ze(S,k,Y),S.side=fn):Ze(S,k,Y)}this.compile=function(S,k,Y=null){Y===null&&(Y=S),p=ae.get(Y),p.init(k),x.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),S!==Y&&S.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const $=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const bt=G.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){const kt=bt[It];Yt(kt,Y,G),$.add(kt)}else Yt(bt,Y,G),$.add(bt)}),x.pop(),p=null,$},this.compileAsync=function(S,k,Y=null){const $=this.compile(S,k,Y);return new Promise(G=>{function bt(){if($.forEach(function(It){Et.get(It).currentProgram.isReady()&&$.delete(It)}),$.size===0){G(S);return}setTimeout(bt,10)}tt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ue=null;function Re(S){ue&&ue(S)}function Se(){je.stop()}function en(){je.start()}const je=new tf;je.setAnimationLoop(Re),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(S){ue=S,V.setAnimationLoop(S),S===null?je.stop():je.start()},V.addEventListener("sessionstart",Se),V.addEventListener("sessionend",en),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(k),k=V.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,k,R),p=ae.get(S,x.length),p.init(k),x.push(p),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Qt.setFromProjectionMatrix(Dt),gt=this.localClippingEnabled,Q=yt.init(this.clippingPlanes,gt),v=rt.get(S,m.length),v.init(),m.push(v),V.enabled===!0&&V.isPresenting===!0){const bt=y.xr.getDepthSensingMesh();bt!==null&&zn(bt,k,-1/0,y.sortObjects)}zn(S,k,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(W,lt),ge=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,ge&&et.addToRenderList(v,S),this.info.render.frame++,Q===!0&&yt.beginShadows();const Y=p.state.shadowsArray;dt.render(Y,S,k),Q===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,G=v.transmissive;if(p.setupLights(),k.isArrayCamera){const bt=k.cameras;if(G.length>0)for(let It=0,kt=bt.length;It<kt;It++){const Bt=bt[It];nn($,G,S,Bt)}ge&&et.render(S);for(let It=0,kt=bt.length;It<kt;It++){const Bt=bt[It];kn(v,S,Bt,Bt.viewport)}}else G.length>0&&nn($,G,S,k),ge&&et.render(S),kn(v,S,k);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(y,S,k),le.resetDefaultState(),O=-1,j=null,x.pop(),x.length>0?(p=x[x.length-1],Q===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function zn(S,k,Y,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Qt.intersectsSprite(S)){$&&Gt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Dt);const It=ot.update(S),kt=S.material;kt.visible&&v.push(S,It,kt,Y,Gt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Qt.intersectsObject(S))){const It=ot.update(S),kt=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Gt.copy(S.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Gt.copy(It.boundingSphere.center)),Gt.applyMatrix4(S.matrixWorld).applyMatrix4(Dt)),Array.isArray(kt)){const Bt=It.groups;for(let Kt=0,se=Bt.length;Kt<se;Kt++){const $t=Bt[Kt],Pe=kt[$t.materialIndex];Pe&&Pe.visible&&v.push(S,It,Pe,Y,Gt.z,$t)}}else kt.visible&&v.push(S,It,kt,Y,Gt.z,null)}}const bt=S.children;for(let It=0,kt=bt.length;It<kt;It++)zn(bt[It],k,Y,$)}function kn(S,k,Y,$){const G=S.opaque,bt=S.transmissive,It=S.transparent;p.setupLightsView(Y),Q===!0&&yt.setGlobalState(y.clippingPlanes,Y),$&&ct.viewport(_.copy($)),G.length>0&&Ce(G,k,Y),bt.length>0&&Ce(bt,k,Y),It.length>0&&Ce(It,k,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function nn(S,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new hs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Sr:Bi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const bt=p.state.transmissionRenderTarget[$.id],It=$.viewport||_;bt.setSize(It.z,It.w);const kt=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(F),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),ge&&et.render(Y);const Bt=y.toneMapping;y.toneMapping=as;const Kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Q===!0&&yt.setGlobalState(y.clippingPlanes,$),Ce(S,Y,$),A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let $t=0,Pe=k.length;$t<Pe;$t++){const be=k[$t],Ne=be.object,Qe=be.geometry,Ie=be.material,Zt=be.group;if(Ie.side===fn&&Ne.layers.test($.layers)){const on=Ie.side;Ie.side=On,Ie.needsUpdate=!0,hn(Ne,Y,$,Qe,Ie,Zt),Ie.side=on,Ie.needsUpdate=!0,se=!0}}se===!0&&(A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt))}y.setRenderTarget(kt),y.setClearColor(F,B),Kt!==void 0&&($.viewport=Kt),y.toneMapping=Bt}function Ce(S,k,Y){const $=k.isScene===!0?k.overrideMaterial:null;for(let G=0,bt=S.length;G<bt;G++){const It=S[G],kt=It.object,Bt=It.geometry,Kt=$===null?It.material:$,se=It.group;kt.layers.test(Y.layers)&&hn(kt,k,Y,Bt,Kt,se)}}function hn(S,k,Y,$,G,bt){S.onBeforeRender(y,k,Y,$,G,bt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(y,k,Y,$,S,bt),G.transparent===!0&&G.side===fn&&G.forceSinglePass===!1?(G.side=On,G.needsUpdate=!0,y.renderBufferDirect(Y,k,$,G,S,bt),G.side=ds,G.needsUpdate=!0,y.renderBufferDirect(Y,k,$,G,S,bt),G.side=fn):y.renderBufferDirect(Y,k,$,G,S,bt),S.onAfterRender(y,k,Y,$,G,bt)}function Ze(S,k,Y){k.isScene!==!0&&(k=he);const $=Et.get(S),G=p.state.lights,bt=p.state.shadowsArray,It=G.state.version,kt=Nt.getParameters(S,G.state,bt,k,Y),Bt=Nt.getProgramCacheKey(kt);let Kt=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?D:M).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Kt===void 0&&(S.addEventListener("dispose",mt),Kt=new Map,$.programs=Kt);let se=Kt.get(Bt);if(se!==void 0){if($.currentProgram===se&&$.lightsStateVersion===It)return Ee(S,kt),se}else kt.uniforms=Nt.getUniforms(S),S.onBeforeCompile(kt,y),se=Nt.acquireProgram(kt,Bt),Kt.set(Bt,se),$.uniforms=kt.uniforms;const $t=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&($t.clippingPlanes=yt.uniform),Ee(S,kt),$.needsLights=ne(S),$.lightsStateVersion=It,$.needsLights&&($t.ambientLightColor.value=G.state.ambient,$t.lightProbe.value=G.state.probe,$t.directionalLights.value=G.state.directional,$t.directionalLightShadows.value=G.state.directionalShadow,$t.spotLights.value=G.state.spot,$t.spotLightShadows.value=G.state.spotShadow,$t.rectAreaLights.value=G.state.rectArea,$t.ltc_1.value=G.state.rectAreaLTC1,$t.ltc_2.value=G.state.rectAreaLTC2,$t.pointLights.value=G.state.point,$t.pointLightShadows.value=G.state.pointShadow,$t.hemisphereLights.value=G.state.hemi,$t.directionalShadowMap.value=G.state.directionalShadowMap,$t.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$t.spotShadowMap.value=G.state.spotShadowMap,$t.spotLightMatrix.value=G.state.spotLightMatrix,$t.spotLightMap.value=G.state.spotLightMap,$t.pointShadowMap.value=G.state.pointShadowMap,$t.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=se,$.uniformsList=null,se}function wn(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=ta.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Ee(S,k){const Y=Et.get(S);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Te(S,k,Y,$,G){k.isScene!==!0&&(k=he),A.resetTextureUnits();const bt=k.fog,It=$.isMeshStandardMaterial?k.environment:null,kt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fs,Bt=($.isMeshStandardMaterial?D:M).get($.envMap||It),Kt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,se=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),$t=!!Y.morphAttributes.position,Pe=!!Y.morphAttributes.normal,be=!!Y.morphAttributes.color;let Ne=as;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ne=y.toneMapping);const Qe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ie=Qe!==void 0?Qe.length:0,Zt=Et.get($),on=p.state.lights;if(Q===!0&&(gt===!0||S!==j)){const Vn=S===j&&$.id===O;yt.setState($,S,Vn)}let Le=!1;$.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==on.state.version||Zt.outputColorSpace!==kt||G.isBatchedMesh&&Zt.batching===!1||!G.isBatchedMesh&&Zt.batching===!0||G.isBatchedMesh&&Zt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Zt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Zt.instancing===!1||!G.isInstancedMesh&&Zt.instancing===!0||G.isSkinnedMesh&&Zt.skinning===!1||!G.isSkinnedMesh&&Zt.skinning===!0||G.isInstancedMesh&&Zt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Zt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Zt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Zt.instancingMorph===!1&&G.morphTexture!==null||Zt.envMap!==Bt||$.fog===!0&&Zt.fog!==bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==yt.numPlanes||Zt.numIntersection!==yt.numIntersection)||Zt.vertexAlphas!==Kt||Zt.vertexTangents!==se||Zt.morphTargets!==$t||Zt.morphNormals!==Pe||Zt.morphColors!==be||Zt.toneMapping!==Ne||Zt.morphTargetsCount!==Ie)&&(Le=!0):(Le=!0,Zt.__version=$.version);let Pn=Zt.currentProgram;Le===!0&&(Pn=Ze($,k,G));let Si=!1,Sn=!1,Rr=!1;const He=Pn.getUniforms(),Hn=Zt.uniforms;if(ct.useProgram(Pn.program)&&(Si=!0,Sn=!0,Rr=!0),$.id!==O&&(O=$.id,Sn=!0),Si||j!==S){nt.reverseDepthBuffer?(Rt.copy(S.projectionMatrix),Zp(Rt),Jp(Rt),He.setValue(T,"projectionMatrix",Rt)):He.setValue(T,"projectionMatrix",S.projectionMatrix),He.setValue(T,"viewMatrix",S.matrixWorldInverse);const Vn=He.map.cameraPosition;Vn!==void 0&&Vn.setValue(T,ie.setFromMatrixPosition(S.matrixWorld)),nt.logarithmicDepthBuffer&&He.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&He.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,Sn=!0,Rr=!0)}if(G.isSkinnedMesh){He.setOptional(T,G,"bindMatrix"),He.setOptional(T,G,"bindMatrixInverse");const Vn=G.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),He.setValue(T,"boneTexture",Vn.boneTexture,A))}G.isBatchedMesh&&(He.setOptional(T,G,"batchingTexture"),He.setValue(T,"batchingTexture",G._matricesTexture,A),He.setOptional(T,G,"batchingIdTexture"),He.setValue(T,"batchingIdTexture",G._indirectTexture,A),He.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&He.setValue(T,"batchingColorTexture",G._colorsTexture,A));const Bs=Y.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&vt.update(G,Y,Pn),(Sn||Zt.receiveShadow!==G.receiveShadow)&&(Zt.receiveShadow=G.receiveShadow,He.setValue(T,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Hn.envMap.value=Bt,Hn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Hn.envMapIntensity.value=k.environmentIntensity),Sn&&(He.setValue(T,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&zt(Hn,Rr),bt&&$.fog===!0&&At.refreshFogUniforms(Hn,bt),At.refreshMaterialUniforms(Hn,$,Z,N,p.state.transmissionRenderTarget[S.id]),ta.upload(T,wn(Zt),Hn,A)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ta.upload(T,wn(Zt),Hn,A),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&He.setValue(T,"center",G.center),He.setValue(T,"modelViewMatrix",G.modelViewMatrix),He.setValue(T,"normalMatrix",G.normalMatrix),He.setValue(T,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Vn=$.uniformsGroups;for(let ei=0,ho=Vn.length;ei<ho;ei++){const Cr=Vn[ei];z.update(Cr,Pn),z.bind(Cr,Pn)}}return Pn}function zt(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function ne(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,Y){Et.get(S.texture).__webglTexture=k,Et.get(S.depthTexture).__webglTexture=Y;const $=Et.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const Y=Et.get(S);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,Y=0){R=S,I=k,P=Y;let $=!0,G=null,bt=!1,It=!1;if(S){const Bt=Et.get(S);if(Bt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(T.FRAMEBUFFER,null),$=!1;else if(Bt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Bt.__hasExternalTextures)A.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const $t=S.depthTexture;if(Bt.__boundDepthTexture!==$t){if($t!==null&&Et.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Kt=S.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(It=!0);const se=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(se[k])?G=se[k][Y]:G=se[k],bt=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?G=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(se)?G=se[Y]:G=se,_.copy(S.viewport),w.copy(S.scissor),L=S.scissorTest}else _.copy(Mt).multiplyScalar(Z).floor(),w.copy(Tt).multiplyScalar(Z).floor(),L=Xt;if(ct.bindFramebuffer(T.FRAMEBUFFER,G)&&$&&ct.drawBuffers(S,G),ct.viewport(_),ct.scissor(w),ct.setScissorTest(L),bt){const Bt=Et.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+k,Bt.__webglTexture,Y)}else if(It){const Bt=Et.get(S.texture),Kt=k||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Bt.__webglTexture,Y||0,Kt)}O=-1},this.readRenderTargetPixels=function(S,k,Y,$,G,bt,It){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){ct.bindFramebuffer(T.FRAMEBUFFER,kt);try{const Bt=S.texture,Kt=Bt.format,se=Bt.type;if(!nt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-G&&T.readPixels(k,Y,$,G,Ft.convert(Kt),Ft.convert(se),bt)}finally{const Bt=R!==null?Et.get(R).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(S,k,Y,$,G,bt,It){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){const Bt=S.texture,Kt=Bt.format,se=Bt.type;if(!nt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-G){ct.bindFramebuffer(T.FRAMEBUFFER,kt);const $t=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,$t),T.bufferData(T.PIXEL_PACK_BUFFER,bt.byteLength,T.STREAM_READ),T.readPixels(k,Y,$,G,Ft.convert(Kt),Ft.convert(se),0);const Pe=R!==null?Et.get(R).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,Pe);const be=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Kp(T,be,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,$t),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,bt),T.deleteBuffer($t),T.deleteSync(be),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,Y=0){S.isTexture!==!0&&(Qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const $=Math.pow(2,-Y),G=Math.floor(S.image.width*$),bt=Math.floor(S.image.height*$),It=k!==null?k.x:0,kt=k!==null?k.y:0;A.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,Y,0,0,It,kt,G,bt),ct.unbindTexture()},this.copyTextureToTexture=function(S,k,Y=null,$=null,G=0){S.isTexture!==!0&&(Qo("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],k=arguments[2],G=arguments[3]||0,Y=null);let bt,It,kt,Bt,Kt,se;Y!==null?(bt=Y.max.x-Y.min.x,It=Y.max.y-Y.min.y,kt=Y.min.x,Bt=Y.min.y):(bt=S.image.width,It=S.image.height,kt=0,Bt=0),$!==null?(Kt=$.x,se=$.y):(Kt=0,se=0);const $t=Ft.convert(k.format),Pe=Ft.convert(k.type);A.setTexture2D(k,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,k.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,k.unpackAlignment);const be=T.getParameter(T.UNPACK_ROW_LENGTH),Ne=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Qe=T.getParameter(T.UNPACK_SKIP_PIXELS),Ie=T.getParameter(T.UNPACK_SKIP_ROWS),Zt=T.getParameter(T.UNPACK_SKIP_IMAGES),on=S.isCompressedTexture?S.mipmaps[G]:S.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,on.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,on.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,kt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Bt),S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,G,Kt,se,bt,It,$t,Pe,on.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,G,Kt,se,on.width,on.height,$t,on.data):T.texSubImage2D(T.TEXTURE_2D,G,Kt,se,bt,It,$t,Pe,on),T.pixelStorei(T.UNPACK_ROW_LENGTH,be),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ne),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Qe),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ie),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Zt),G===0&&k.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(S,k,Y=null,$=null,G=0){S.isTexture!==!0&&(Qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,S=arguments[2],k=arguments[3],G=arguments[4]||0);let bt,It,kt,Bt,Kt,se,$t,Pe,be;const Ne=S.isCompressedTexture?S.mipmaps[G]:S.image;Y!==null?(bt=Y.max.x-Y.min.x,It=Y.max.y-Y.min.y,kt=Y.max.z-Y.min.z,Bt=Y.min.x,Kt=Y.min.y,se=Y.min.z):(bt=Ne.width,It=Ne.height,kt=Ne.depth,Bt=0,Kt=0,se=0),$!==null?($t=$.x,Pe=$.y,be=$.z):($t=0,Pe=0,be=0);const Qe=Ft.convert(k.format),Ie=Ft.convert(k.type);let Zt;if(k.isData3DTexture)A.setTexture3D(k,0),Zt=T.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)A.setTexture2DArray(k,0),Zt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,k.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,k.unpackAlignment);const on=T.getParameter(T.UNPACK_ROW_LENGTH),Le=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Pn=T.getParameter(T.UNPACK_SKIP_PIXELS),Si=T.getParameter(T.UNPACK_SKIP_ROWS),Sn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ne.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ne.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Kt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,se),S.isDataTexture||S.isData3DTexture?T.texSubImage3D(Zt,G,$t,Pe,be,bt,It,kt,Qe,Ie,Ne.data):k.isCompressedArrayTexture?T.compressedTexSubImage3D(Zt,G,$t,Pe,be,bt,It,kt,Qe,Ne.data):T.texSubImage3D(Zt,G,$t,Pe,be,bt,It,kt,Qe,Ie,Ne),T.pixelStorei(T.UNPACK_ROW_LENGTH,on),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Le),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Pn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Si),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Sn),G===0&&k.generateMipmaps&&T.generateMipmap(Zt),ct.unbindTexture()},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){I=0,P=0,R=null,ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Nl?"display-p3":"srgb",e.unpackColorSpace=Oe.workingColorSpace===xa?"display-p3":"srgb"}}class co{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new co(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kl extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xl,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new U;class ha{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ti(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ml extends br{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let nr;const kr=new U,ir=new U,sr=new U,rr=new Ot,Hr=new Ot,cf=new We,Oo=new U,Vr=new U,Bo=new U,Xh=new Ot,yc=new Ot,qh=new Ot;class Yh extends dn{constructor(t=new Ml){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new Mn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cv(e,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new ha(n,3,0,!1)),nr.setAttribute("uv",new ha(n,2,3,!1))}this.geometry=nr,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;zo(Oo.set(-.5,-.5,0),sr,o,ir,s,r),zo(Vr.set(.5,-.5,0),sr,o,ir,s,r),zo(Bo.set(.5,.5,0),sr,o,ir,s,r),Xh.set(0,0),yc.set(1,0),qh.set(1,1);let a=t.ray.intersectTriangle(Oo,Vr,Bo,!1,kr);if(a===null&&(zo(Vr.set(-.5,.5,0),sr,o,ir,s,r),yc.set(0,1),a=t.ray.intersectTriangle(Oo,Bo,Vr,!1,kr),a===null))return;const c=t.ray.origin.distanceTo(kr);c<t.near||c>t.far||e.push({distance:c,point:kr.clone(),uv:jn.getInterpolation(kr,Oo,Vr,Bo,Xh,yc,qh,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zo(i,t,e,n,s,r){rr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*rr.x-s*rr.y,Hr.y=s*rr.x+r*rr.y):Hr.copy(rr),i.copy(t),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(cf)}class rn extends Rn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const d=n[s],u=n[s+1]-d,f=(o-d)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ot:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,c=new We;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(vn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(vn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hl extends yi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lv extends Hl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,h){let u=(o-r)/l-(a-r)/(l+d)+(a-o)/d,f=(a-o)/d-(c-o)/(d+h)+(c-a)/h;u*=d,f*=d,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ko=new U,Mc=new Vl,wc=new Vl,Sc=new Vl;class lf extends yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),l=ko);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ko),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Mc.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,v,p),wc.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,v,p),Sc.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),wc.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Sc.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Mc.calc(c),wc.calc(c),Sc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $h(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function dv(i,t){const e=1-i;return e*e*t}function hv(i,t){return 2*(1-i)*i*t}function uv(i,t){return i*i*t}function Jr(i,t,e,n){return dv(i,t)+hv(i,e)+uv(i,n)}function fv(i,t){const e=1-i;return e*e*e*t}function pv(i,t){const e=1-i;return 3*e*e*i*t}function mv(i,t){return 3*(1-i)*i*i*t}function gv(i,t){return i*i*i*t}function jr(i,t,e,n,s){return fv(i,t)+pv(i,e)+mv(i,n)+gv(i,s)}class df extends yi{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _v extends yi{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y),jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends yi{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vv extends yi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uf extends yi{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xv extends yi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y),Jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ff extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set($h(a,c.x,l.x,d.x,h.x),$h(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}}var Kh=Object.freeze({__proto__:null,ArcCurve:lv,CatmullRomCurve3:lf,CubicBezierCurve:df,CubicBezierCurve3:_v,EllipseCurve:Hl,LineCurve:hf,LineCurve3:vv,QuadraticBezierCurve:uf,QuadraticBezierCurve3:xv,SplineCurve:ff});class yv extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this}}class Mv extends yv{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hf(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new uf(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new df(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ff(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Hl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gl extends Mn{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=vn(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],d=1/e,h=new U,u=new Ot,f=new U,g=new U,v=new U;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*d*s,b=Math.sin(y),I=Math.cos(y);for(let P=0;P<=t.length-1;P++){h.x=t[P].x*b,h.y=t[P].y,h.z=t[P].x*I,o.push(h.x,h.y,h.z),u.x=x/e,u.y=P/(t.length-1),a.push(u.x,u.y);const R=c[3*P+0]*b,O=c[3*P+1],j=c[3*P+0]*I;l.push(R,O,j)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const b=y+x*t.length,I=b,P=b+t.length,R=b+t.length+1,O=b+1;r.push(I,P,O),r.push(R,O,P)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.points,t.segments,t.phiStart,t.phiLength)}}class qn extends Gl{constructor(t=1,e=1,n=4,s=8){const r=new Mv;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new qn(t.radius,t.length,t.capSegments,t.radialSegments)}}class zi extends Mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,d=new Ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xt extends Mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],u=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function x(){const b=new U,I=new U;let P=0;const R=(e-t)/n;for(let O=0;O<=r;O++){const j=[],_=O/r,w=_*(e-t)+t;for(let L=0;L<=s;L++){const F=L/s,B=F*c+a,q=Math.sin(B),N=Math.cos(B);I.x=w*q,I.y=-_*n+p,I.z=w*N,h.push(I.x,I.y,I.z),b.set(q,R,N).normalize(),u.push(b.x,b.y,b.z),f.push(F,1-_),j.push(g++)}v.push(j)}for(let O=0;O<s;O++)for(let j=0;j<r;j++){const _=v[j][O],w=v[j+1][O],L=v[j+1][O+1],F=v[j][O+1];t>0&&(d.push(_,w,F),P+=3),e>0&&(d.push(w,L,F),P+=3)}l.addGroup(m,P,0),m+=P}function y(b){const I=g,P=new Ot,R=new U;let O=0;const j=b===!0?t:e,_=b===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),g++;const w=g;for(let L=0;L<=s;L++){const B=L/s*c+a,q=Math.cos(B),N=Math.sin(B);R.x=j*N,R.y=p*_,R.z=j*q,h.push(R.x,R.y,R.z),u.push(0,_,0),P.x=q*.5+.5,P.y=N*.5*_+.5,f.push(P.x,P.y),g++}for(let L=0;L<s;L++){const F=I+L,B=w+L;b===!0?d.push(B,B+1,F):d.push(B+1,B,F),O+=3}l.addGroup(m,O,b===!0?1:2),m+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $n extends xt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new $n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wl extends Mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new U,b=new U,I=new U;for(let P=0;P<e.length;P+=3)f(e[P+0],y),f(e[P+1],b),f(e[P+2],I),c(y,b,I,x)}function c(x,y,b,I){const P=I+1,R=[];for(let O=0;O<=P;O++){R[O]=[];const j=x.clone().lerp(b,O/P),_=y.clone().lerp(b,O/P),w=P-O;for(let L=0;L<=w;L++)L===0&&O===P?R[O][L]=j:R[O][L]=j.clone().lerp(_,L/w)}for(let O=0;O<P;O++)for(let j=0;j<2*(P-O)-1;j++){const _=Math.floor(j/2);j%2===0?(u(R[O][_+1]),u(R[O+1][_]),u(R[O][_])):(u(R[O][_+1]),u(R[O+1][_+1]),u(R[O+1][_]))}}function l(x){const y=new U;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(x),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function d(){const x=new U;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const b=p(x)/2/Math.PI+.5,I=m(x)/Math.PI+.5;o.push(b,1-I)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const y=o[x+0],b=o[x+2],I=o[x+4],P=Math.max(y,b,I),R=Math.min(y,b,I);P>.9&&R<.1&&(y<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),I<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){const b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){const x=new U,y=new U,b=new U,I=new U,P=new Ot,R=new Ot,O=new Ot;for(let j=0,_=0;j<r.length;j+=9,_+=6){x.set(r[j+0],r[j+1],r[j+2]),y.set(r[j+3],r[j+4],r[j+5]),b.set(r[j+6],r[j+7],r[j+8]),P.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),O.set(o[_+4],o[_+5]),I.copy(x).add(y).add(b).divideScalar(3);const w=p(I);v(P,_+0,x,w),v(R,_+2,y,w),v(O,_+4,b,w)}}function v(x,y,b,I){I<0&&x.x===1&&(o[y]=x.x-1),b.x===0&&b.z===0&&(o[y]=I/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.vertices,t.indices,t.radius,t.details)}}class Ma extends Wl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ma(t.radius,t.detail)}}class Wt extends Mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const d=[],h=new U,u=new U,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let b=0;m===0&&o===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){const P=I/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(P+b,1-y),x.push(l++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=d[m][x+1],b=d[m][x],I=d[m+1][x],P=d[m+1][x+1];(m!==0||o>0)&&f.push(y,b,P),(m!==n-1||c<Math.PI)&&f.push(b,I,P)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class An extends Mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],d=new U,h=new U,u=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _e extends br{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sv(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Zh(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function pf(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class wa{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bv extends wa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ar:r=t,a=2*e-n;break;case oa:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ar:o=t,c=2*n-e;break;case oa:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,b=f*p-f*v;for(let I=0;I!==a;++I)r[I]=m*o[d+I]+x*o[l+I]+y*o[c+I]+b*o[h+I];return r}}class mf extends wa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}}class Ev extends wa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Mi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ev(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bv(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&wv(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const v=e[h+g];if(v!==e[u+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=vl;class Tr extends Mi{constructor(t,e,n){super(t,e,n)}}Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=ra;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;class gf extends Mi{}gf.prototype.ValueTypeName="color";class io extends Mi{}io.prototype.ValueTypeName="number";class Tv extends wa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Fi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Sa extends Mi{InterpolantFactoryMethodLinear(t){return new Tv(this.times,this.values,this.getValueSize(),t)}}Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ar extends Mi{constructor(t,e,n){super(t,e,n)}}Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ra;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class ua extends Mi{}ua.prototype.ValueTypeName="vector";class Qr{constructor(t="",e=-1,n=[],s=Ul){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=_i(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Rv(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const d=Sv(c);c=Zh(c,1,d),l=Zh(l,1,d),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new io(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(r);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,v){if(f.length!==0){const p=[],m=[];pf(f,p,m,g),p.length!==0&&v.push(new h(u,p,m))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let x=0;x!==u[g].morphTargets.length;++x){const y=u[g];p.push(y.time),m.push(y.morphTarget===v?1:0)}s.push(new io(".morphTargetInfluence["+v+"]",p,m))}c=f.length*o}else{const f=".bones["+e[h].name+"]";n(ua,f+".position",u,"pos",s),n(Sa,f+".quaternion",u,"rot",s),n(ua,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Av(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return io;case"vector":case"vector2":case"vector3":case"vector4":return ua;case"color":return gf;case"quaternion":return Sa;case"bool":case"boolean":return Tr;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Rv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Av(i.type);if(i.times===void 0){const e=[],n=[];pf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Jh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Cv{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Pv=new Cv;class Xl{constructor(t){this.manager=t!==void 0?t:Pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Iv extends Xl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Jh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=no("img");function c(){d(),Jh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){d(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Us extends Xl{constructor(t){super(t)}load(t,e,n,s){const r=new Rn,o=new Iv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ba extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ql extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bc=new We,jh=new U,Qh=new U;class Yl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Lv extends Yl{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=yr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class tu extends ba{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const eu=new We,Gr=new U,Ec=new U;class Dv extends Yl{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),Ec.copy(n.position),Ec.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ec),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu)}}class Nn extends ba{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Uv extends Yl{constructor(){super(new ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $l extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Uv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nu(){return performance.now()}class Fv{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Fi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const o=this._workIndex*r;Fi.multiplyQuaternionsFlat(t,o,t,e,t,n),Fi.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const c=e+a;t[c]=t[c]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*s}}}const Kl="\\[\\]\\.:\\/",Ov=new RegExp("["+Kl+"]","g"),Zl="[^"+Kl+"]",Bv="[^"+Kl.replace("\\.","")+"]",zv=/((?:WC+[\/:])*)/.source.replace("WC",Zl),kv=/(WCOD+)?/.source.replace("WCOD",Bv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Gv=new RegExp("^"+zv+kv+Hv+Vv+"$"),Wv=["material","materials","bones","map"];class Xv{constructor(t,e,n){const s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ke{constructor(t,e,n){this.path=e,this.parsedPath=n||ke.parseTrackName(e),this.node=ke.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ke.Composite(t,e,n):new ke(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){const e=Gv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Wv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ke.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[s];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ke.Composite=Xv;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qv{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,o=r.length,a=new Array(o),c={endingStart:or,endingEnd:or};for(let l=0;l!==o;++l){const d=r[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=xp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Mp:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(o),l[d].accumulateAdditive(a);break;case Ul:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(o),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const o=n===yp;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===vp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=ar,s.endingEnd=ar):(t?s.endingStart=this.zeroSlopeAtStart?ar:or:s.endingStart=oa,e?s.endingEnd=this.zeroSlopeAtEnd?ar:or:s.endingEnd=oa)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=e,a[1]=r+t,c[1]=n,this}}const Yv=new Float32Array(1);class $v extends Fs{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==r;++h){const u=s[h],f=u.name;let g=d[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[h].binding.parsedPath;g=new Fv(ke.create(n,f,v),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new mf(new Float32Array(2),new Float32Array(2),1,Yv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let o=typeof t=="string"?Qr.findByName(s,t):t;const a=o!==null?o.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ul),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const d=new qv(this,o,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,r),d}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?Qr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);const cs=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],Kv=cs.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Jl=i=>cs.find(t=>t.id===i),mi={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function wl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Mn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in r){const h=iu(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in o){const h=o[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let v=0;v<o[d].length;++v)f.push(o[d][v][u]);const g=iu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function iu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const o=new t(r),a=new ti(o,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let g=0;g<e;g++){const v=d.getComponent(u,g);a.setComponent(u+h,g,v)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const bs=14995624,Tc=12757118,Zv=12428156,Jv=2832194,Ac=7030054,Vo=3813414,su=[4156248,3104122,7162671,9062970,4873579];let Wr=null;function jv(){if(Wr)return Wr;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Wr=new rn(i),Wr.colorSpace=we,Wr}function Qv(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function tx(i,t){const{w:e,h:n,d:s,kind:r="generic",seed:o=1,mat:a}=t,c=s/2,l=Qv(o),d=new Map,h=(w,L)=>{d.has(L)||d.set(L,[]),d.get(L).push(w)},u=(w,L,F,B,q,N,Z)=>{const W=new ht(w,L,F);W.translate(q,N,Z),h(W,B)},f=su[Math.floor(l()*su.length)],g=["cafe","mall","warehouse","gas","hall"].includes(r),v=n>=10;u(e+.24,1,s+.24,Zv,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,x=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,x,m/2+.12,c-.12),u(p*.46,m-.12,.09,Ac,x-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,Ac,x+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,bs,x-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,bs,x+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,bs,x,m+.3,c-.04),u(p+.9,.16,.55,Tc,x,.25,c+.2),u(p+1.3,.15,.95,bs,x,.13,c+.5);function y(w,L,F,B,q){u(F,B,.14,Jv,w,L,c-.11),u(F+.34,.15,.34,bs,w,L-B/2-.075,c-.02),u(F+.26,.18,.28,bs,w,L+B/2+.09,c-.02),q&&(u(F*.48,B*.98,.07,f,w-F*.73,L,c+.07),u(F*.48,B*.98,.07,f,w+F*.73,L,c+.07))}const b=Math.max(1,Math.floor((n-3.6)/3)),I=1,P=1.45;for(let w=0;w<b;w++){const L=1.75+w*3;if(L+P/2>n-1)break;const F=e-1.4,B=Math.max(2,Math.round(F/2.9));for(let q=0;q<B;q++){const N=-F/2+F/(B-1||1)*q;w===0&&Math.abs(N-x)<p*.5+I*.9||g&&w===0||y(N,L,I,P,l()>.35)}}if(g){const w=Math.min(e*.72,9);u(w,2,.12,2042419,0,1.35,c-.08),u(w+.4,.24,.34,Ac,0,2.5,c+.04);const L=Math.min(e*.84,11);u(L,.12,1.7,10115658,0,2.95,c+.85);for(let F=0;F<5;F++){const B=L/5;u(B*.5,.13,1.72,15260092,-L/2+B*(F+.5),2.95,c+.85)}}if(v){const L=Math.min(e*.52,5.2);u(L,.18,1.25,bs,0,4.6,c+.62),u(L,.1,.12,Vo,0,4.6+1.02,c+1.2);for(let F=-2;F<=2;F++)u(.07,.9,.07,Vo,F*L/5,4.6+.56,c+1.2);u(.2,.5,1.2,Tc,-L/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,Tc,L/2-.3,4.6-.3,c+.5)}const R=x+(x>0?-1:1)*(p/2+.95);u(.1,.1,.34,Vo,R,3.02,c+.16),u(.26,.06,.26,Vo,R,3.24,c+.34);const O=new E(new ht(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));O.position.set(R,3.08,c+.34),i.add(O);const j=jv(),_=new E(new Fe(2.9,3.4),new Ve({map:j,color:16758903,transparent:!0,opacity:.55,blending:pr,depthWrite:!1,toneMapped:!1}));_.position.set(R-.35,2.3,c+.05),i.add(_);for(const[w,L]of d){const F=wl(L,!1);if(!F)continue;const B=new E(F,a(w));B.castShadow=!0,B.receiveShadow=!0,i.add(B)}}class Ea extends E{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Fn;const n=this,s=e.color!==void 0?new re(e.color):new re(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Ea.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new is,h=new U,u=new U,f=new U,g=new We,v=new U(0,0,-1),p=new Be,m=new U,x=new U,y=new Be,b=new We,I=this.camera,P=new hs(r,o,{samples:l,type:Sr}),R=new xi({name:c.name!==void 0?c.name:"unspecified",uniforms:Ju.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=P.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=b,this.material=R,this.onBeforeRender=function(O,j,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(u,v),x.reflect(h).negate(),x.add(u),I.position.copy(m),I.up.set(0,1,0),I.up.applyMatrix4(g),I.up.reflect(h),I.lookAt(x),I.far=_.far,I.updateMatrixWorld(),I.projectionMatrix.copy(_.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(I.projectionMatrix),b.multiply(I.matrixWorldInverse),b.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(I.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const w=I.projectionMatrix;y.x=(Math.sign(p.x)+w.elements[8])/w.elements[0],y.y=(Math.sign(p.y)+w.elements[9])/w.elements[5],y.z=-1,y.w=(1+w.elements[10])/w.elements[14],p.multiplyScalar(2/p.dot(y)),w.elements[2]=p.x,w.elements[6]=p.y,w.elements[10]=p.z+1-a,w.elements[14]=p.w,n.visible=!1;const L=O.getRenderTarget(),F=O.xr.enabled,B=O.shadowMap.autoUpdate;O.xr.enabled=!1,O.shadowMap.autoUpdate=!1,O.setRenderTarget(P),O.state.buffers.depth.setMask(!0),O.autoClear===!1&&O.clear(),O.render(j,I),O.xr.enabled=F,O.shadowMap.autoUpdate=B,O.setRenderTarget(L);const q=_.viewport;q!==void 0&&O.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),n.material.dispose()}}}Ea.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Rc={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function jt(i,t={}){return new _e({color:i,roughness:.9,metalness:.02,...t})}function Pt(i,t,e,n,s){const r=new E(new ht(i,t,e),jt(n,s));return r.castShadow=!0,r.receiveShadow=!0,r}let Es=null;function ru(){if(Es)return Es;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,r=Math.random()*i,o=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Es=new rn(t),Es.colorSpace=we,Es.wrapS=Es.wrapT=Ye,Es}let $i=null;function ex(){if($i)return $i;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,r=n*64+s-32,o=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(r+2,o+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(r,o,64,2),t.fillRect(r,o,2,64)}return $i=new rn(i),$i.colorSpace=we,$i.wrapS=$i.wrapT=Ye,$i.repeat.set(9,7),$i}let Ki=null;function nx(){if(Ki)return Ki;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let r=0;r<128;r+=8)for(let o=0;o<128;o+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(r+1,o+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(r+1,o+1,6,6)}return Ki=new rn(i),Ki.colorSpace=we,Ki.wrapS=Ki.wrapT=Ye,Ki.repeat.set(16,3),Ki}function ix(i=2.5,t=.62){const n=new Fe(t,i,1,5),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=(s.getY(r)+i/2)/i;s.setX(r,s.getX(r)*(1-a*.72)),s.setZ(r,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function ou(i,t,e=6){const n=new Jt;n.position.set(i,0,t);const s=new E(new xt(.17,.3,e,8),jt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const r=jt(4156218,{side:fn}),o=new E(new Wt(.34,8,6),jt(4878138));o.position.y=e+.1,o.castShadow=!0,n.add(o);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Jt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new E(ix(h,d?.7:.56),r);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let Zi=null;function sx(){if(Zi)return Zi;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,r=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(r,n),t.bezierCurveTo(r+s*.3,n-5,r+s*.6,n+5,r+s,n),t.stroke()}return Zi=new rn(i),Zi.colorSpace=we,Zi.wrapS=Zi.wrapT=Ye,Zi.repeat.set(2.5,3.5),Zi}function rx({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:r,houseFrontZ:o}=Rc,a=s/2,c=s/1.5,l=Rc.plateCropBottom,d=c*(1-l),h=Rc.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,g=(h.u1-.5)*s+u,v=(h.vTop-l)*c,p=-a+u,m=a+u,x=.6,y=new Us().load("/emy-world-3d/art/villa_front_wide.webp");y.colorSpace=we,y.wrapS=y.wrapT=xn;const b=jt(10980454),I=(H,C,K,J,at,Ct,pe,de,Vt,me)=>{const qe=new Fe(C-H,J-K);let Ge;if(me)Ge=new E(qe,b),Ge.rotation.y=Math.PI;else{const an=y.clone();an.needsUpdate=!0,an.wrapS=an.wrapT=xn,an.repeat.set(Ct-at,de-pe),an.offset.set(at,pe),Ge=new E(qe,new Ve({map:an,toneMapped:!1}))}Ge.position.set((H+C)/2,(K+J)/2,Vt),Ge.receiveShadow=!me,i.add(Ge)};I(p,f,0,d,0,h.u0,l,1,r),I(g,m,0,d,h.u1,1,l,1,r),I(f,g,v,d,h.u0,h.u1,h.vTop,1,r),I(p,f,0,d,0,1,0,1,r-x,!0),I(g,m,0,d,0,1,0,1,r-x,!0),I(f,g,v,d,0,1,0,1,r-x,!0);const P=(H,C,K,J,at)=>{const Ct=new E(new Fe(H,C),b);Ct.rotation.y=at,Ct.position.set(K,J,r-x/2),i.add(Ct)};P(x,v,f,v/2,Math.PI/2),P(x,v,g,v/2,-Math.PI/2);const R=new E(new Fe(g-f,x),b);R.rotation.x=Math.PI/2,R.position.set((f+g)/2,v,r-x/2),i.add(R),[[p,f],[g,m]].forEach(([H,C])=>{const K=e((H+C)/2,r-x/2);t(K.x,K.z,C-H,x+.2)});const O=jt(2369068,{metalness:.5,roughness:.5}),j=v-.1,_=(g-f)/2;[-1,1].forEach(H=>{const C=new Jt;C.position.set(H<0?f+.05:g-.05,0,r-.16),C.rotation.y=-H*1.18;for(let K=0;K<7;K++){const J=new E(new ht(.05,j,.05),O);J.position.set(-H*(.14+K*(_-.28)/6),j/2+.04,0),J.castShadow=!0,C.add(J)}[.3,j*.55,j-.16].forEach(K=>{const J=new E(new ht(_-.14,.06,.05),O);J.position.set(-H*_/2,K,0),C.add(J)}),i.add(C)});const w=r-o,L=new E(new ht(s-1.2,.16,w),new _e({map:ex(),roughness:1}));L.position.set(0,.08,(r+o)/2),L.receiveShadow=!0,i.add(L);const F=-4.35,B=jt(14074266,{roughness:.9}),q=jt(5128233,{roughness:.97}),N=r-x,Z=new E(new Fe(1.7,2),q);Z.position.set(F,1.05,N+.02),i.add(Z),[-1,1].forEach(H=>{const C=Pt(.22,2.15,.14,12560256);C.position.set(F+H*.96,1.075,N-.05),i.add(C);const K=Pt(.3,.22,.2,11573874);K.position.set(F+H*.96,.11,N-.08),i.add(K)});const W=new E(new xt(1.07,1.07,.14,22,1,!1,0,Math.PI),B);W.rotation.x=Math.PI/2,W.position.set(F,2.15,N-.05),i.add(W);const lt=new E(new xt(.86,.86,.1,20,1,!1,0,Math.PI),q);lt.rotation.x=Math.PI/2,lt.position.set(F,2.15,N+.02),i.add(lt);const Mt=jt(3498031,{roughness:.9}),Tt=jt(4485178,{roughness:.9}),Xt=jt(5340485,{roughness:.9});for(let H=0;H<76;H++){const C=H/75,K=.4+C*2.7,J=1.25*(1-C*.72),at=Math.sin(H*2.3)*J+Math.sin(H*.7)*.25,Ct=.062+H*7%6*.015,pe=new E(new Wt(Ct,6,4),[Mt,Tt,Xt][H%3]);pe.position.set(-5.9+at,K,N-.14-H*3%5*.055),pe.scale.set(1,.72,.5),pe.rotation.set(.3*Math.sin(H),H*.7,.4*Math.cos(H*1.3)),i.add(pe)}const Qt=Pt(1.7,.09,.46,13087114);Qt.position.set(F,.45,N-.62),i.add(Qt),[-.62,.62].forEach(H=>{const C=Pt(.16,.42,.4,11771256);C.position.set(F+H,.21,N-.62),i.add(C)});const Q=F+1.12,gt=N-.34,Rt=3092276,Dt=Pt(.05,.44,.3,Rt);Dt.position.set(Q,2.36,N-.14),i.add(Dt);const ie=Pt(.05,.05,.32,Rt);ie.position.set(Q,2.6,N-.26),i.add(ie);const Gt=new E(new $n(.2,.14,4),jt(Rt,{metalness:.5,roughness:.6}));Gt.rotation.y=Math.PI/4,Gt.position.set(Q,2.53,gt),i.add(Gt);const he=Pt(.26,.04,.26,Rt);he.position.set(Q,2.17,gt),i.add(he),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([H,C])=>{const K=Pt(.024,.34,.024,Rt);K.position.set(Q+H*.1,2.35,gt+C*.1),i.add(K)});const ge=new E(new ht(.16,.3,.16),new _e({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));ge.position.set(Q,2.35,gt),i.add(ge);const ce=new E(new Wt(.028,8,6),jt(Rt));ce.position.set(Q,2.62,gt),i.add(ce);const T=new Nn(16761478,2.6,6,2);T.position.set(Q,2.3,gt-.18),i.add(T);const ut=ru();ut.repeat.set(1.35,.62);const tt=new _e({map:ut,roughness:.95}),nt={"-1":3.5,1:1.45};[-1,1].forEach(H=>{const C=nt[String(H)],K=new E(new ht(.5,C,w),tt);K.position.set(H*(a-.9),C/2,(r+o)/2),K.castShadow=!0,K.receiveShadow=!0,i.add(K);const J=Pt(.6,.26,w,10125401);J.position.set(H*(a-.9),.13,(r+o)/2),i.add(J);const at=Pt(.66,.12,w,12757892);at.position.set(H*(a-.9),C+.06,(r+o)/2),i.add(at);const Ct=e(H*(a-.9),(r+o)/2);t(Ct.x,Ct.z,.6,w)});const ct=new Jt;ct.position.set(0,0,14.4);const wt=3.6,Et=5,A=.45,M=new Ea(new Fe(wt,Et),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});M.rotation.x=-Math.PI/2,M.position.y=.26,ct.add(M);const D=new E(new Fe(wt,Et),new Ve({map:sx(),transparent:!0,opacity:.34,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.y=.272,ct.add(D);const st=D.material.map,ft=()=>{const H=performance.now();st.offset.x=H*45e-6%1,st.offset.y=H*28e-6%1,D.material.opacity=.3+Math.sin(H*7e-4)*.08,requestAnimationFrame(ft)};requestAnimationFrame(ft);const ot=new _e({map:nx(),roughness:.85}),Nt=.34;[[A,Nt,Et+A*2,-2.025,0],[A,Nt,Et+A*2,wt/2+A/2,0],[wt,Nt,A,0,Et/2+A/2],[wt,Nt,A,0,-2.725]].forEach(([H,C,K,J,at])=>{const Ct=new E(new ht(H,C,K),ot);Ct.position.set(J,C/2,at),Ct.castShadow=!0,Ct.receiveShadow=!0,ct.add(Ct)});const rt=new Ve({color:3099216});[[wt+.1,.06,0,-2.53],[wt+.1,.06,0,Et/2+.03],[.06,Et,-1.83,0],[.06,Et,wt/2+.03,0]].forEach(([H,C,K,J])=>{const at=new E(new ht(H,.04,C),rt);at.position.set(K,Nt-.01,J),ct.add(at)}),i.add(ct);const ae=e(0,14.4);t(ae.x,ae.z,wt+A*2,Et+A*2),[-1,1].forEach(H=>{const C=Pt(1.9,.06,w-.6,13218959);C.position.set(H*3.35,.19,(r+o)/2),i.add(C)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([H,C])=>{const K=ou(H,C,6.5);i.add(K);const J=e(H,C);t(J.x,J.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([H,C])=>{const K=new E(new xt(.5,.36,.8,10),jt(11036490));K.position.set(H,.4,C),K.castShadow=!0,i.add(K);const J=[4156216,4880962,3498031,5340485];for(let at=0;at<9;at++){const Ct=at/9*Math.PI*2+at%3*.3,pe=.28+at*5%4*.045,de=new E(new Wt(pe,8,6),jt(J[at%4]));de.position.set(H+Math.cos(Ct)*.22,1.05+at*3%5*.055,C+Math.sin(Ct)*.22),de.scale.set(1,.72,1),de.rotation.set(.4*Math.sin(Ct),Ct,.3*Math.cos(Ct)),de.castShadow=!0,i.add(de)}});const yt=jt(11036490),dt=jt(5208644);jt(11023710);const et=(H,C,K=1)=>{const J=new Jt;J.position.set(H,0,C);const at=new E(new xt(.42*K,.3*K,.72*K,12),yt);at.position.y=.36*K,at.castShadow=!0,J.add(at);const Ct=[4156216,4880962,3498031];for(let de=0;de<11;de++){const Vt=new E(new Wt(.22*K,8,6),jt(Ct[de%3])),me=de/11*Math.PI*2+de%4*.2,qe=(.78+de*7%6/10*.5)*K;Vt.position.set(Math.cos(me)*(.16+de*3%5/40)*K,qe,Math.sin(me)*(.16+de*5%5/40)*K),Vt.scale.set(1,.55,.8),Vt.rotation.set(.5*Math.sin(me),-me,.4*Math.cos(me)),Vt.castShadow=!0,J.add(Vt)}for(let de=0;de<3;de++){const Vt=new E(new Wt(.2*K,8,6),dt),me=de/3*Math.PI*2+.6;Vt.position.set(Math.cos(me)*.13*K,(1.05+de%2*.14)*K,Math.sin(me)*.13*K),Vt.scale.set(1,.75,1),J.add(Vt)}i.add(J);const pe=e(H,C);t(pe.x,pe.z,.9*K,.9*K)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([H,C,K])=>et(H,C,K));const vt=13877408,_t=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([H,C])=>{const K=new Jt;K.position.set(H,0,C),K.rotation.y=-.06;const J=Pt(.76,.09,2,_t);J.position.y=.34,K.add(J);const at=Pt(.66,.1,1.3,vt,{roughness:.95});at.position.set(0,.44,.32),K.add(at);const Ct=Pt(.66,.1,.82,vt,{roughness:.95});Ct.position.set(0,.66,-.66),Ct.rotation.x=.62,K.add(Ct),[-1,1].forEach(pe=>{const de=Pt(.06,.06,2,_t);de.position.set(pe*.36,.44,0),K.add(de)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([pe,de])=>{const Vt=Pt(.07,.34,.07,_t);Vt.position.set(pe,.17,de),K.add(Vt)}),i.add(K)});const qt=8,Ft=15,le=o-Ft,z={uA:.4362,uB:1,vA:.5166,vB:1},it=qt*2*(z.vB-z.vA)*1024/((z.uB-z.uA)*1536),pt={x0:-5.23,x1:-3.47,top:2.9},X=new Us().load("/emy-world-3d/art/villa_courtyard.webp");X.colorSpace=we,X.wrapS=X.wrapT=xn,((H,C,K,J,at,Ct,pe,de,Vt,me,qe,Ge,an)=>{const ni=bn=>pe+(bn-C)/(K-C)*(de-pe),Va=bn=>Vt+bn/J*(me-Vt),Lr=(bn,ii,_s,po,mo,Dr,Zd,kf,Hf,Vf)=>{const Jd=new Fe(ii-bn,po-_s);let Ur;if(Vf)Ur=new E(Jd,b),Ur.rotation.y=Math.PI;else{const Hs=H.clone();Hs.needsUpdate=!0,Hs.wrapS=Hs.wrapT=xn,Hs.repeat.set(Dr-mo,kf-Zd),Hs.offset.set(mo,Zd),Ur=new E(Jd,new Ve({map:Hs,toneMapped:!1}))}Ur.position.set((bn+ii)/2,(_s+po)/2,Hf),i.add(Ur)};[!1,!0].forEach(bn=>{const ii=bn?at-Ct:at;Lr(C,qe,0,J,pe,ni(qe),Vt,me,ii,bn),Lr(Ge,K,0,J,ni(Ge),de,Vt,me,ii,bn),Lr(qe,Ge,an,J,ni(qe),ni(Ge),Va(an),me,ii,bn)});const Kd=(bn,ii,_s,po,mo)=>{const Dr=new E(new Fe(bn,ii),b);Dr.rotation.y=mo,Dr.position.set(_s,po,at-Ct/2),i.add(Dr)};Kd(Ct,an,qe,an/2,Math.PI/2),Kd(Ct,an,Ge,an/2,-Math.PI/2);const Ga=new E(new Fe(Ge-qe,Ct),b);Ga.rotation.x=Math.PI/2,Ga.position.set((qe+Ge)/2,an,at-Ct/2),i.add(Ga),[[C,qe],[Ge,K]].forEach(([bn,ii])=>{const _s=e((bn+ii)/2,at-Ct/2);t(_s.x,_s.z,ii-bn,Ct+.2)})})(X,-qt,qt,it,o,.4,z.uA,z.uB,z.vA,z.vB,pt.x0,pt.x1,pt.top);const Ht=Pt(qt*2,.35,Ft,10125148);Ht.position.set(0,it+.15,(o+le)/2-.35),i.add(Ht);const ee=Pt(qt*2+.1,.4,Ft+.1,15259828);ee.position.set(0,it-.25,(o+le)/2-.4),i.add(ee);const Yt=Pt(qt*2-.4,.2,1.8,14205856);Yt.position.set(0,.1,o+.9),Yt.receiveShadow=!0,i.add(Yt),[-1,1].forEach(H=>{const C=Pt(.14,pt.top,.56,12559484);C.position.set(H<0?pt.x0+.07:pt.x1-.07,pt.top/2,o-.2),i.add(C)});const ue=Pt(pt.x1-pt.x0,.16,.56,12559484);ue.position.set((pt.x0+pt.x1)/2,pt.top-.08,o-.2),i.add(ue);const Re=pt.x1-pt.x0-.14,Se=pt.top-.26,en=.07,je=6965803,zn=9069112,kn={roughness:.32,metalness:.72},nn=new Jt;nn.position.set(pt.x0+.07,.02,o-.12),nn.rotation.y=-1.02;const Ce=Pt(Re,Se,en,je,{roughness:.74});Ce.position.set(-Re/2,Se/2,0),nn.add(Ce),[[Re*.6,Se*.3,-Re/2,Se*.3],[Re*.6,Se*.4,-Re/2,Se*.72]].forEach(([H,C,K,J])=>{[-1,1].forEach(at=>{const Ct=Pt(H,C,.022,zn,{roughness:.8});Ct.position.set(K,J,at*(en/2+.004)),nn.add(Ct)})}),[-1,1].forEach(H=>{const C=H*(en/2+.008),K=10516549;[-1,1].forEach(J=>{const at=Pt(.075,Se,.016,K);at.position.set(J<0?-.037:-1.5830000000000002,Se/2,C),nn.add(at)}),[.06,Se*.52,Se-.05].forEach(J=>{const at=Pt(Re,.07,.016,K);at.position.set(-Re/2,J,C),nn.add(at)})});const hn=Pt(.014,Se-.06,en+.02,11569746);hn.position.set(-Re,Se/2,0),nn.add(hn),[-1,1].forEach(H=>{const C=Pt(.1,.24,.014,11569982,kn);C.position.set(-1.4700000000000002,1.04,H*(en/2+.018)),nn.add(C);const K=Pt(.13,.032,.032,11569982,kn);K.position.set(-1.4100000000000001,1.04,H*(en/2+.048)),nn.add(K)}),i.add(nn);const Ze=(pt.x0+pt.x1)/2,wn=new Nn(16770236,42,24,2);wn.position.set(Ze,4.2,o+6),i.add(wn);const Ee=new Nn(16767398,12,18,2);Ee.position.set(Ze,1.9,o+3.2),i.add(Ee);const Te=new Nn(16765602,3,9,2);Te.position.set(Ze,2.6,o-2.2),i.add(Te);const zt=qt,ne=le,S=o,k=3.9,Y=.35;if(n){const H=e(-zt,ne),C=e(zt,S);n(Math.min(H.x,C.x),Math.max(H.x,C.x),Math.min(H.z,C.z),Math.max(H.z,C.z),3.9)}const $=(()=>{const H=document.createElement("canvas");H.width=H.height=512;const C=H.getContext("2d"),K=7,J=512/K;for(let Ct=0;Ct<K;Ct++){const pe=.88+Math.random()*.24;C.fillStyle=`rgb(${Math.round(150*pe)},${Math.round(104*pe)},${Math.round(66*pe)})`,C.fillRect(0,Ct*J,512,J);for(let de=0;de<26;de++){C.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,C.lineWidth=1;const Vt=Ct*J+Math.random()*J;C.beginPath(),C.moveTo(0,Vt);for(let me=0;me<=512;me+=32)C.lineTo(me,Vt+Math.sin(me*.014+Ct*2)*1.6);C.stroke()}C.fillStyle="rgba(58,36,20,0.5)",C.fillRect(Ct*.29%1*512,Ct*J,2,J),C.fillStyle="rgba(52,32,18,0.45)",C.fillRect(0,Ct*J,512,2)}const at=new rn(H);return at.colorSpace=we,at.wrapS=at.wrapT=Ye,at.repeat.set(zt*2/1.4,(S-ne)/3),at})(),G=new E(new ht(zt*2,.2,S-ne),new _e({map:$,roughness:.72}));G.position.set(0,.1,(S+ne)/2-.3),G.receiveShadow=!0,i.add(G);const bt=(()=>{const H=document.createElement("canvas");H.width=H.height=256;const C=H.getContext("2d"),K=C.createRadialGradient(128,128,10,128,128,176);K.addColorStop(0,"#efe0c2"),K.addColorStop(.55,"#d9c6a4"),K.addColorStop(1,"#b39a78"),C.fillStyle=K,C.fillRect(0,0,256,256);const J=new rn(H);return J.colorSpace=we,J})(),It=new E(new ht(zt*2+.4,.24,S-ne-.9),new _e({map:bt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));It.position.set(0,k,(S+ne)/2-.45),i.add(It);const kt=S-ne,Bt=(S+ne)/2,Kt=ru().clone();Kt.needsUpdate=!0,Kt.wrapS=Kt.wrapT=Ye,Kt.repeat.set(1.1,.9);const se=new _e({map:Kt,bumpMap:Kt,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(H=>{const C=new E(new ht(Y,it,kt),se);C.position.set(H*zt,it/2,Bt),C.receiveShadow=!0,i.add(C);const K=e(H*zt,Bt);t(K.x,K.z,Y+.1,kt)});const $t=new E(new ht(zt*2,it,Y),se);$t.position.set(0,it/2,ne),$t.receiveShadow=!0,i.add($t);const Pe=e(0,ne);t(Pe.x,Pe.z,zt*2,Y+.1);const be=2.6,Ne=1.7,Qe=1.9,Ie=new _e({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Zt=new E(new ht(.06,Ne,be),Ie);Zt.position.set(-zt+.235,Qe,1.2),i.add(Zt),[-1,1].forEach(H=>{const C=Pt(.1,Ne,.1,12559484);C.position.set(-zt+.26,Qe,1.2+H*be/2),i.add(C)});const on=Pt(.28,.09,be+.3,15919314);on.position.set(-zt+.16,Qe-Ne/2-.05,1.2),i.add(on);const Le=(()=>{const H=document.createElement("canvas");H.width=512,H.height=336;const C=H.getContext("2d"),K=C.createLinearGradient(0,0,0,150);K.addColorStop(0,"#efb768"),K.addColorStop(.55,"#f6cf95"),K.addColorStop(1,"#f3d6a6"),C.fillStyle=K,C.fillRect(0,0,512,150),C.fillStyle="#c8a678",C.fillRect(0,132,512,34),C.fillStyle="#a98a60",C.fillRect(0,162,512,6);for(let Vt=0;Vt<30;Vt++){const me=Vt*43%540-14,qe=120+Vt*31%18;C.fillStyle="rgba(112,142,92,0.75)",C.beginPath(),C.ellipse(me,qe,30+Vt%3*10,14+Vt%4*4,0,0,Math.PI*2),C.fill()}for(let Vt=0;Vt<22;Vt++){const me=Vt*61%560-24,qe=150+Vt*47%22;C.fillStyle=Vt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",C.beginPath(),C.ellipse(me,qe,34+Vt%4*9,17+Vt%3*5,0,0,Math.PI*2),C.fill()}C.strokeStyle="rgba(226,214,150,0.45)",C.lineWidth=3,C.beginPath(),C.moveTo(0,152);for(let Vt=0;Vt<=512;Vt+=32)C.lineTo(Vt,150+Math.sin(Vt*.05)*5);C.stroke(),C.fillStyle="#d9c9a6",C.fillRect(0,176,512,10);const J=C.createLinearGradient(0,186,0,336);J.addColorStop(0,"#7fb0a8"),J.addColorStop(.5,"#5e9490"),J.addColorStop(1,"#3d6f74"),C.fillStyle=J,C.fillRect(0,186,512,150);const at=C.createLinearGradient(0,186,0,280);at.addColorStop(0,"rgba(247,214,164,0.45)"),at.addColorStop(1,"rgba(247,214,164,0)"),C.fillStyle=at,C.fillRect(0,186,512,94);for(let Vt=0;Vt<9;Vt++){const me=196+Vt*15,qe=.3-Vt*.022;for(let Ge=0;Ge<7;Ge++){const an=26+Vt*6,ni=(Ge*79+Vt*37)%512-20;C.fillStyle=`rgba(250,240,220,${qe})`,C.fillRect(ni,me+Ge*13%7,an,2+Vt*.4)}}const Ct=C.createLinearGradient(0,0,512,0);Ct.addColorStop(0,"rgba(40,26,14,0.34)"),Ct.addColorStop(.14,"rgba(40,26,14,0)"),Ct.addColorStop(.86,"rgba(40,26,14,0)"),Ct.addColorStop(1,"rgba(40,26,14,0.34)"),C.fillStyle=Ct,C.fillRect(0,0,512,336);const pe=C.createLinearGradient(0,0,0,336);pe.addColorStop(0,"rgba(40,26,14,0.30)"),pe.addColorStop(.18,"rgba(40,26,14,0)"),pe.addColorStop(.84,"rgba(40,26,14,0)"),pe.addColorStop(1,"rgba(40,26,14,0.28)"),C.fillStyle=pe,C.fillRect(0,0,512,336);const de=new rn(H);return de.colorSpace=we,de})(),Pn=new E(new Fe(be,Ne),new Ve({map:Le}));Pn.rotation.y=Math.PI/2,Pn.position.set(-zt+.215,Qe,1.2),i.add(Pn),[[0,Ne/2+.05,be+.3,.1],[0,-Ne/2-.05,be+.3,.1]].forEach(([H,C,K,J])=>{const at=Pt(.12,J,K,12559484);at.position.set(-zt+.25,Qe+H,1.2+C),i.add(at)}),[-1,1].forEach(H=>{const C=Pt(.12,Ne+.2,.1,12559484);C.position.set(-zt+.25,Qe,1.2+H*(be/2+.05)),i.add(C)});const Si=Pt(.08,.07,be,12559484);Si.position.set(-zt+.265,Qe+Ne/2-.22,1.2),i.add(Si);const Sn=new E(new ht(.05,.04,.12),jt(12163672,{metalness:.25,roughness:.55}));Sn.position.set(-zt+.25,Qe-.1,1.2),i.add(Sn);const Rr=(()=>{const K=document.createElement("canvas");K.width=768,K.height=512;const J=K.getContext("2d"),at=J.createLinearGradient(0,0,0,512*.72);at.addColorStop(0,"#8c5f74"),at.addColorStop(.42,"#e08a4e"),at.addColorStop(.72,"#f6c884"),at.addColorStop(1,"#f3d9a8"),J.fillStyle=at,J.fillRect(0,0,768,512*.72);const Ct=J.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Ct.addColorStop(0,"rgba(255,244,208,0.95)"),Ct.addColorStop(.25,"rgba(255,206,130,0.55)"),Ct.addColorStop(1,"rgba(255,190,120,0)"),J.fillStyle=Ct,J.fillRect(0,0,768,512),J.fillStyle="rgba(126,86,84,0.55)",J.beginPath(),J.moveTo(0,512*.7);for(let Vt=0;Vt<=768;Vt+=24)J.lineTo(Vt,512*.7-Math.sin(Vt*.006)*26-Math.sin(Vt*.017)*12);J.lineTo(768,512),J.lineTo(0,512),J.closePath(),J.fill(),J.fillStyle="#6f5a44",J.fillRect(0,512*.78,768,512*.22);const pe=J.createLinearGradient(0,512*.78,0,512);pe.addColorStop(0,"rgba(240,196,132,0.85)"),pe.addColorStop(1,"rgba(150,120,96,0.6)"),J.fillStyle=pe,J.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Vt,me])=>{const qe=768*Vt,Ge=512*.79;J.strokeStyle="#4a3524",J.lineWidth=5*me,J.beginPath(),J.moveTo(qe,Ge),J.quadraticCurveTo(qe+8*me,Ge-90*me,qe+2*me,Ge-170*me),J.stroke();for(let an=0;an<7;an++){const ni=-Math.PI*.9+an/6*Math.PI*1.8,Va=qe+2*me+Math.cos(ni)*70*me,Lr=Ge-170*me+Math.sin(ni)*46*me+26*me;J.strokeStyle="#3f5b3a",J.lineWidth=3*me,J.beginPath(),J.moveTo(qe+2*me,Ge-170*me),J.quadraticCurveTo(qe+Math.cos(ni)*40*me,Ge-180*me+Math.sin(ni)*24*me,Va,Lr),J.stroke()}});const de=new rn(K);return de.colorSpace=we,de})(),He=2.9,Hn=He*512/768,Bs=new E(new Fe(He,Hn),new _e({map:Rr,roughness:.9,metalness:0}));Bs.position.set(0,2.15,ne+.2),i.add(Bs);const Vn=jt(7031342);[[0,Hn/2+.07,He+.3,.14],[0,-Hn/2-.07,He+.3,.14],[He/2+.07,0,.14,Hn+.28],[-He/2-.07,0,.14,Hn+.28]].forEach(([H,C,K,J])=>{const at=new E(new ht(K,J,.1),Vn);at.position.set(H,2.15+C,ne+.22),i.add(at)});const ei=new Jt;ei.position.set(0,0,ne+.55);const ho=Pt(2.6,.82,.62,7031342);ho.position.y=.55,ei.add(ho);const Cr=Pt(2.72,.07,.68,8215096);Cr.position.y=.99,ei.add(Cr),[-1,1].forEach(H=>{const C=new E(new Wt(.045,8,6),jt(12163672,{metalness:.25,roughness:.55}));C.position.set(H*.32,.6,.33),ei.add(C)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([H,C,K])=>{const J=Pt(.1,K,.22,C);J.position.set(H,1.06+K/2,0),ei.add(J)});const id=new E(new xt(.13,.09,.34,10),jt(10465448,{roughness:.5}));id.position.set(.25,1.2,0),ei.add(id),i.add(ei);const sd=e(0,ne+.55);t(sd.x,sd.z,2.7,.7);const Gn=new Jt;Gn.position.set(.4,0,-4.6);const Ra=13208212,rd=Pt(3.4,.5,1.1,Ra);rd.position.y=.45,Gn.add(rd);const od=Pt(3.4,1.05,.3,Ra);od.position.set(0,1.02,-.4),Gn.add(od),[-.82,.82].forEach(H=>{const C=Pt(1.5,.72,.2,14262438);C.position.set(H,1.02,-.24),C.rotation.x=-.06,Gn.add(C)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([H,C])=>{const K=Pt(.44,.44,.16,C);K.position.set(H,.86,-.1),K.rotation.z=.12*Math.sign(H),Gn.add(K)}),jt(12090243),[-.82,.82].forEach(H=>{const C=Pt(1.52,.16,1,14262438);C.position.set(H,.76,.02),Gn.add(C),[[0,.505],[0,-.505]].forEach(([,K])=>{const J=Pt(1.52,.018,.018,12090243);J.position.set(H,.845,.02+K),Gn.add(J)}),[-.76,.76].forEach(K=>{const J=Pt(.018,.018,1,12090243);J.position.set(H+K,.845,.02),Gn.add(J)})}),[-1,1].forEach(H=>{const C=Pt(.32,.74,1.1,Ra);C.position.set(H*1.65,.7,0);const K=Pt(.38,.1,1.16,14262438);K.position.set(H*1.65,1.06,0),Gn.add(K),Gn.add(C);const J=Pt(.7,.18,.8,15255236);J.position.set(H*.75,.78,.05),Gn.add(J)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([H,C])=>{const K=Pt(.12,.2,.12,5914406);K.position.set(H,.1,C),Gn.add(K)}),i.add(Gn);const If=(()=>{const H=document.createElement("canvas");H.width=384,H.height=256;const C=H.getContext("2d");C.fillStyle="#8a3a3a",C.fillRect(0,0,384,256),C.fillStyle="#2f5a6a",C.fillRect(0,0,384,26),C.fillRect(0,230,384,26),C.fillStyle="#d8b878",C.fillRect(0,26,384,5),C.fillRect(0,225,384,5);for(let J=0;J<5;J++){const at=44+J*74;C.beginPath(),C.moveTo(at,128),C.lineTo(at+26,92),C.lineTo(at+52,128),C.lineTo(at+26,164),C.closePath(),C.fill(),C.fillStyle="#8a3a3a",C.beginPath(),C.moveTo(at+13,128),C.lineTo(at+26,110),C.lineTo(at+39,128),C.lineTo(at+26,146),C.closePath(),C.fill(),C.fillStyle="#d8b878"}for(let J=0;J<2600;J++)C.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,C.fillRect(Math.random()*384,Math.random()*256,2,1);const K=new rn(H);return K.colorSpace=we,K})(),ad=new E(new ht(5.4,.05,3.6),new _e({map:If,roughness:.95}));ad.position.set(0,.245,-2.4),i.add(ad);const cd=new E(new ht(5.52,.03,3.72),jt(7286575));cd.position.set(0,.225,-2.4),i.add(cd);const ld=jt(15524038);[[0,zt-.19,zt*2,.06],[0,-zt+.19,zt*2,.06]].forEach(([H,C,K,J])=>{const at=new E(new ht(K,.14,J),ld);at.position.set(H,.24,C),i.add(at)}),[-1,1].forEach(H=>{const C=new E(new ht(.06,.14,S-ne-.4),ld);C.position.set(H*(zt-.19),.24,Bt),i.add(C)});const Lf=jt(14272932);[-1,1].forEach(H=>{const C=new E(new ht(.14,2.5,.6),Lf);C.position.set(-zt+.32,1.55,1.2+H*(be/2+.28)),i.add(C)});const Ca=new E(new xt(.035,.035,be+1.5,8),jt(7031342));Ca.rotation.x=Math.PI/2,Ca.position.set(-zt+.32,2.88,1.2),i.add(Ca);const zs=new Jt;zs.position.set(0,0,-2.2);const dd=Pt(1.8,.08,.95,8017462);dd.position.y=.44,zs.add(dd),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([H,C])=>{const K=Pt(.08,.42,.08,5914406);K.position.set(H,.21,C),zs.add(K)});const Pa=Pt(.42,.05,.3,3829642);Pa.position.set(-.35,.5,.05),Pa.rotation.y=.2,zs.add(Pa);const hd=new E(new xt(.17,.1,.09,12),jt(13214812,{metalness:.6,roughness:.4}));hd.position.set(.4,.51,-.05),zs.add(hd),i.add(zs);const ud=ou(-zt+.9,-ne-.9+0,2.1);ud.position.set(-zt+.95,.2,-ne-.9),i.add(ud);const fd=new E(new xt(.42,.32,.62,12),jt(11036490));fd.position.set(-zt+.95,.51,-ne-.9),i.add(fd);const Pr=new Jt;Pr.position.set(zt-.55,0,-3.2),[-1.4,0,1.4].forEach(H=>{const C=Pt(.35,2,.08,7031342);C.position.set(0,1,H),Pr.add(C)}),[.6,1.2,1.8].forEach(H=>{const C=Pt(.42,.07,3,8018488);C.position.set(0,H,0),Pr.add(C)}),[3829642,9058890,14203e3,4880962].forEach((H,C)=>{const K=Pt(.26,.3,.2,H);K.position.set(0,.78+C%2*.6,-1.2+C*.6),Pr.add(K)}),i.add(Pr);const pd=e(zt-.55,-3.2);t(pd.x,pd.z,.5,3);const Df=8017203,Ir=6045478,Uf=(()=>{const H=document.createElement("canvas");H.width=256,H.height=256;const C=H.getContext("2d");C.fillStyle="#8a6238",C.fillRect(0,0,256,256);for(let J=0;J<90;J++){const at=Math.random()*256;C.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,C.lineWidth=.6+Math.random()*1.6,C.beginPath(),C.moveTo(0,at);for(let Ct=0;Ct<=256;Ct+=24)C.lineTo(Ct,at+Math.sin(Ct*.03+J)*2.4);C.stroke()}for(let J=0;J<5;J++){const at=Math.random()*256;C.strokeStyle="rgba(60,36,18,0.18)",C.lineWidth=2,C.beginPath(),C.moveTo(at,0);for(let Ct=0;Ct<=256;Ct+=24)C.lineTo(at+Math.sin(Ct*.04+J)*3,Ct);C.stroke()}const K=new rn(H);return K.colorSpace=we,K.wrapS=K.wrapT=Ye,K})(),Nf=new _e({color:16777215,map:Uf,roughness:.62}),In=new Jt;In.position.set(-zt+1.1,0,1.2);const uo=new E(new ht(1.18,.055,1.9),Nf);uo.position.y=.76,uo.castShadow=!0,uo.receiveShadow=!0,In.add(uo);const md=new E(new ht(1.24,.03,1.96),jt(Ir,{roughness:.7}));md.position.y=.727,In.add(md);const gd=Pt(.05,.11,1.86,Ir);gd.position.set(.575,.665,0),In.add(gd),[-1,1].forEach(H=>{const C=Pt(1.14,.11,.05,Ir);C.position.set(0,.665,H*.905),In.add(C)});const _d=Pt(.04,.15,.62,Df);_d.position.set(.6,.66,.34),In.add(_d);const vd=new E(new Wt(.016,12,10),jt(11569982,{metalness:.72,roughness:.3}));vd.position.set(.635,.66,.34),In.add(vd),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([H,C])=>{const K=Pt(.065,.7,.065,Ir);K.position.set(H,.35,C),In.add(K);const J=Pt(.085,.05,.085,Ir);J.position.set(H,.025,C),In.add(J)});const Ia=Pt(.24,.035,.32,9383724);Ia.position.set(-.05,.805,-.52),Ia.rotation.y=.18,In.add(Ia);const La=Pt(.22,.03,.3,3099243);La.position.set(-.03,.838,-.5),La.rotation.y=-.12,In.add(La);const xd=new E(new xt(.075,.09,.03,16),jt(11569982,{metalness:.7,roughness:.35}));xd.position.set(-.28,.8,.55),In.add(xd);const yd=new E(new xt(.012,.014,.34,10),jt(11569982,{metalness:.7,roughness:.35}));yd.position.set(-.28,.98,.55),In.add(yd);const Da=new E(new $n(.15,.16,18,1,!0),jt(3104082,{roughness:.8,side:fn}));Da.position.set(-.28,1.2,.55),Da.rotation.x=Math.PI,In.add(Da),i.add(In);const Md=e(-zt+1.1,1.2);t(Md.x,Md.z,1.3,2.1);const ps=new Jt;ps.position.set(-zt+2.15,0,1.2),ps.rotation.y=-Math.PI/2;const wd=Pt(.44,.05,.42,7031342);wd.position.y=.45,ps.add(wd),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([H,C])=>{const K=Pt(.045,.45,.045,6045478);K.position.set(H,.225,C),ps.add(K)}),[-1,1].forEach(H=>{const C=Pt(.045,.55,.045,6045478);C.position.set(H*.19,.72,-.185),ps.add(C)}),[.86,1.02].forEach((H,C)=>{const K=Pt(.34,C===0?.09:.07,.03,7031342);K.position.set(0,H,-.185),ps.add(K)}),i.add(ps);const Sd=e(-zt+2.15,1.2);t(Sd.x,Sd.z,.6,.6);const ms=new Jt;ms.position.set(zt-.66,0,1.9);const bd=11043663,Ed=Pt(.08,2.2,1.7,7032624);Ed.position.set(.21,1.1,0),ms.add(Ed),[-1,1].forEach(H=>{const C=Pt(.5,2.2,.06,bd);C.position.set(0,1.1,H*.82),ms.add(C)}),[.04,2.16].forEach(H=>{const C=Pt(.5,.08,1.7,bd);C.position.set(0,H,0),ms.add(C)});const Td=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let H=0;H<4;H++){const C=.42+H*.52,K=Pt(.46,.05,1.6,9399362);K.position.set(0,C,0),ms.add(K);let J=-.66,at=0;for(;J<.6;){const Ct=.26+(H*7+at*3)%5*.03,pe=.06+(H+at)%3*.02,de=Pt(.26,Ct,pe,Td[(H*3+at)%Td.length]);de.position.set(-.07,C+.03+Ct/2,J+pe/2),ms.add(de),J+=pe+.02,at+=1}}i.add(ms);const Ad=e(zt-.66,1.9);t(Ad.x,Ad.z,.6,1.8);const gs=new Jt;gs.position.set(zt-.95,.2,3.6);const Rd=new E(new xt(.26,.19,.42,14),jt(11565650));Rd.position.y=.21,gs.add(Rd);const Cd=new E(new xt(.28,.27,.06,14),jt(10250821));Cd.position.y=.42,gs.add(Cd);const Pd=new E(new xt(.24,.24,.04,12),jt(4863526));Pd.position.y=.43,gs.add(Pd);const Ff=[4156218,4880962,3498031],Of=new Wt(1,8,6);for(let H=0;H<16;H++){const C=H/16*Math.PI*2+H%3*.2,K=.55+H*7%10/10*.75,J=new E(Of,jt(Ff[H%3]));J.scale.set(.1,.03,.19),J.position.set(Math.cos(C)*(.1+H*3%7/20),K,Math.sin(C)*(.1+H*5%7/20)),J.rotation.set(.5*Math.sin(C),-C,.35),J.castShadow=!0,gs.add(J)}const Id=new E(new xt(.035,.05,.9,6),jt(5925690));Id.position.y=.85,gs.add(Id),i.add(gs);const Hi=new Jt;Hi.position.set(3.5,0,-1.4),Hi.rotation.y=-1.9;const Ld=Pt(.95,.42,.9,3103338);Ld.position.y=.46,Hi.add(Ld);const Ua=Pt(.95,.85,.22,3103338);Ua.position.set(0,.92,-.36),Ua.rotation.x=-.1,Hi.add(Ua),[-1,1].forEach(H=>{const C=Pt(.18,.3,.9,3103338);C.position.set(H*.47,.66,0),Hi.add(C)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([H,C])=>{const K=Pt(.09,.26,.09,5914406);K.position.set(H,.13,C),Hi.add(K)});const Na=Pt(.4,.4,.14,14203e3);Na.position.set(.1,.78,-.18),Na.rotation.z=.16,Hi.add(Na),i.add(Hi);const Dd=e(3.5,-1.4);t(Dd.x,Dd.z,1,1);const ks=new Jt;ks.position.set(3.6,0,-2.6);const Ud=new E(new xt(.38,.38,.06,16),jt(8215096));Ud.position.y=.56,ks.add(Ud);const Nd=new E(new xt(.06,.08,.56,10),jt(5914406));Nd.position.y=.28,ks.add(Nd);const Fd=new E(new xt(.26,.3,.05,12),jt(5914406));Fd.position.y=.03,ks.add(Fd);const Od=new E(new xt(.07,.06,.11,10),jt(15261128));Od.position.set(.12,.65,.05),ks.add(Od),i.add(ks);const Bd=new E(new xt(.22,.28,.06,12),jt(12163672,{metalness:.25,roughness:.55}));Bd.position.set(2.9,.24,-4.9),i.add(Bd);const zd=new E(new xt(.04,.04,1.5,8),jt(12163672,{metalness:.25,roughness:.55}));zd.position.set(2.9,1,-4.9),i.add(zd);const Bf=jt(16179900,{side:fn,emissive:16757575,emissiveIntensity:.28,roughness:.95}),kd=new E(new xt(.27,.42,.36,24,1,!0),Bf);kd.position.set(2.9,1.85,-4.9),i.add(kd);const Fa=new E(new An(.27,.012,6,24),jt(12163672,{metalness:.25,roughness:.55}));Fa.rotation.x=Math.PI/2,Fa.position.set(2.9,2.03,-4.9),i.add(Fa);const Oa=new E(new An(.42,.012,6,28),jt(12163672,{metalness:.25,roughness:.55}));Oa.rotation.x=Math.PI/2,Oa.position.set(2.9,1.67,-4.9),i.add(Oa);const Hd=new E(new Wt(.07,10,8),new _e({color:16774096,emissive:16764810,emissiveIntensity:.85}));Hd.position.set(2.9,1.78,-4.9),i.add(Hd);const Vd=new Nn(16763274,9,9,2);Vd.position.set(2.9,1.8,-4.9),i.add(Vd);const fi=new Jt,Ba=k-.62;fi.position.set(0,Ba,-1.6);const fo=3813416,Gd=new E(new xt(.11,.14,.07,12),jt(fo));Gd.position.y=k-.16-Ba,fi.add(Gd);const Wd=new E(new xt(.028,.028,.42,8),jt(fo));Wd.position.y=k-.36-Ba,fi.add(Wd);const Xd=new E(new xt(.135,.115,.2,16),jt(fo));Xd.position.y=0,fi.add(Xd);const qd=new E(new xt(.06,.1,.06,14),jt(fo));qd.position.y=-.13,fi.add(qd);for(let H=0;H<4;H++){const C=H/4*Math.PI*2,K=Pt(.24,.022,.05,4864556);K.position.set(Math.cos(C)*.2,-.04,Math.sin(C)*.2),K.rotation.y=-C,fi.add(K);const J=Pt(.86,.024,.2,8017462);J.position.set(Math.cos(C)*.66,-.04,Math.sin(C)*.66),J.rotation.y=-C,J.rotation.z=.08,fi.add(J)}const za=new E(new Wt(.11,14,10),new _e({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));za.position.y=-.2,za.scale.set(1,.8,1),fi.add(za),i.add(fi);const ka=new Nn(16768176,19,13,2);ka.position.set(0,k-.5,.5),i.add(ka);const Yd=new E(new xt(.3,.22,.14,12),jt(3813416));Yd.position.set(0,k-.55,.5),i.add(Yd);const Ha=jt(15260866,{roughness:.92});[-1,1].forEach(H=>{const C=new E(new ht(.14,.16,S-ne-.1),Ha);C.position.set(H*(zt-.07),k-.22,Bt),i.add(C)}),[ne+.07,S-.07].forEach(H=>{const C=new E(new ht(zt*2-.1,.16,.14),Ha);C.position.set(0,k-.22,H),i.add(C)});const $d=new E(new xt(.42,.46,.06,20),Ha);$d.position.set(0,k-.145,.5),i.add($d);const zf=(H,C,K)=>{const J=document.createElement("canvas");J.width=160,J.height=210;const at=J.getContext("2d"),Ct=at.createLinearGradient(0,0,0,150);Ct.addColorStop(0,H),Ct.addColorStop(1,C),at.fillStyle=Ct,at.fillRect(0,0,160,150),at.fillStyle="rgba(255,238,200,0.85)",at.beginPath(),at.arc(104,96,15,0,Math.PI*2),at.fill(),at.fillStyle=K,at.beginPath(),at.moveTo(0,150),at.bezierCurveTo(40,132,92,156,160,138),at.lineTo(160,210),at.lineTo(0,210),at.closePath(),at.fill(),at.fillStyle="rgba(60,40,24,0.55)",at.beginPath(),at.moveTo(0,168),at.bezierCurveTo(50,158,100,178,160,164),at.lineTo(160,210),at.lineTo(0,210),at.closePath(),at.fill(),at.strokeStyle="rgba(48,32,20,0.8)",at.lineWidth=3,at.beginPath(),at.moveTo(44,168),at.quadraticCurveTo(40,140,46,122),at.stroke(),at.lineWidth=2;for(let de=0;de<6;de++){const Vt=-.35-de*.42;at.beginPath(),at.moveTo(46,122),at.quadraticCurveTo(46+Math.cos(Vt)*16,122+Math.sin(Vt)*16,46+Math.cos(Vt)*26,122+Math.sin(Vt)*26+7),at.stroke()}const pe=new rn(J);return pe.colorSpace=we,pe};return[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([H,C,K,J,at])=>{const Ct=.9*C,pe=1.18*C,de=new E(new ht(Ct,pe,.06),jt(11569982,{metalness:.45,roughness:.45}));de.position.set(H,2.12,ne+.21),i.add(de);const Vt=new E(new Fe(Ct-.14,pe-.14),new _e({map:zf(K,J,at),roughness:.9}));Vt.position.set(H,2.12,ne+.245),i.add(Vt)}),{fan:fi,roomLight:ka}}const Bn=new Map,au='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function lo(i,t){const e=new rn(i);return e.colorSpace=we,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ye,e.repeat.set(t[0],t[1])),e}function _f(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:r="#2B1B3A",border:o="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${r}|${o}`;if(Bn.has(a))return Bn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=o,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=r,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${au}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${au}`;l.fillText(i,e/2,n/2+n*.04);const u=lo(c);return Bn.set(a,u),u}function ox(){const i="sand";if(Bn.has(i))return Bn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const r=Math.random()*128,o=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(r,o,2,2)}const n=lo(t,[40,40]);return Bn.set(i,n),n}function cu(){const i="stone";if(Bn.has(i))return Bn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const r=s/32%2?32:0;for(let o=r;o<=128;o+=64)e.beginPath(),e.moveTo(o,s),e.lineTo(o,s+32),e.stroke()}const n=lo(t,[1,1]);return n.wrapS=n.wrapT=Ye,Bn.set(i,n),n}function lu(i="plain"){const t=`sidewin-${i}`;if(Bn.has(t))return Bn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");r.fillStyle="#E3CFAC",r.fillRect(0,0,e,n);const o=26,a=18,c=76,l=132;r.fillStyle="#8d7654",r.fillRect(o-5,a-5,c+10,l+10);const d=r.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),r.fillStyle=d,r.fillRect(o,a,c,l),r.save(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(o,a+l*.55),r.lineTo(o+c,a+l*.12),r.lineTo(o+c,a+l*.3),r.lineTo(o,a+l*.78),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#8a6b4a",r.lineWidth=6,r.strokeRect(o,a,c,l),r.lineWidth=4,r.beginPath(),r.moveTo(o+c/2,a),r.lineTo(o+c/2,a+l),r.moveTo(o,a+l*.42),r.lineTo(o+c,a+l*.42),r.stroke(),i==="shutters")for(const u of[4,e-22]){r.fillStyle="#6b4630",r.fillRect(u,a-2,18,l+4),r.fillStyle="#57381f";for(let f=0;f<9;f+=1)r.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){r.save(),r.beginPath(),r.rect(o,a+l*.42,c,l*.58),r.clip(),r.strokeStyle="#4a2f1f",r.lineWidth=3;for(let u=-6;u<12;u+=1)r.beginPath(),r.moveTo(o+u*12,a+l*.42),r.lineTo(o+u*12+60,a+l),r.stroke(),r.beginPath(),r.moveTo(o+u*12,a+l),r.lineTo(o+u*12+60,a+l*.42),r.stroke();r.restore()}r.save(),r.globalAlpha=.22,r.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=o+4+u*11,g=12+u*7%20;r.fillRect(f,a+l+6,3+u%3,g)}r.restore(),r.save(),r.globalAlpha=.35,r.fillStyle="#4a3524",r.fillRect(o-6,a+l+2,c+12,5),r.restore();const h=lo(s);return Bn.set(t,h),h}function Cc(){const i="plaster";if(Bn.has(i))return Bn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let o=0;o<90;o+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let o=0;o<26;o+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let o=0;o<6;o+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const r=lo(e,[1,1]);return r.wrapS=r.wrapT=Ye,Bn.set(i,r),r}const ax={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},cx={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},du=1,ea=.15,Rs=.22,Go=.8/(1-ea-Rs),Ts=3.8,hu=3.1,uu=3,fu={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},lx={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},pu=.46,dx=.86,hx=new Us;let na=0,jl;const ux=new Promise(i=>{jl=i});function Xr(i,t){na+=1;const e=hx.load(i,()=>{na-=1,t&&t(e),na===0&&jl()});return e.colorSpace=we,e.anisotropy=4,e}const Pc=new Map;function Ue(i,t={}){const e=i+JSON.stringify(t);return Pc.has(e)||Pc.set(e,new _e({color:i,roughness:.9,metalness:0,...t})),Pc.get(e)}function te(i,t,e,n,s){return new E(new ht(i,t,e),Ue(n,s))}const Jn={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},mu={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Jn.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function gu(i,t=6,e=1.5,n={}){const s=_f(i,n);return new E(new Fe(t,e),new Ve({map:s,toneMapped:!1}))}function fx(i=5){const t=new Jt,e=new E(new xt(.16,.26,i,6),Ue(10122576));e.position.y=i/2,t.add(e);const n=Ue(6261317,{side:fn});for(let s=0;s<6;s++){const r=new E(new $n(.42,2.6,4),n);r.position.y=i-.2,r.rotation.z=Math.PI*.42,r.rotation.y=s/6*Math.PI*2,r.position.x=Math.cos(s/6*Math.PI*2)*.9,r.position.z=Math.sin(s/6*Math.PI*2)*.9,r.rotation.x=0,t.add(r)}return t}function px(){const i=new Jt,t=Ue(3354682),e=new E(new xt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new E(new xt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new E(new xt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const r=new E(new xt(.075,.105,.2,6),new _e({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),o=new E(new zi(1.5,18),new Ve({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.02,r.position.y=2.86,i.add(r);const a=new E(new $n(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new E(new Wt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(o),i}function mx(i){const t=[],e=[],n=(T,ut,tt,nt,ct)=>e.push({minX:T,maxX:ut,minZ:tt,maxZ:nt,ceilY:ct}),s=[],r=new Map,o=[],a=new E(new Fe(900,900),new _e({color:Jn.sand,map:ox(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(T,ut,tt,nt)=>{t.push({minX:T-tt/2,maxX:T+tt/2,minZ:ut-nt/2,maxZ:ut+nt/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:Jn.wall,kind:"generic"},f=(T,ut)=>ut.slot||(ut.h>0&&T.facade?Math.min(ut.h,Ts)*Go:ut.w),g=[],v=[],p=[];cs.forEach((T,ut)=>{const tt=mu[T.id]||u,nt={pl:T,cf:tt,w:f(T,tt)};tt.h>0?(ut%2===0?g:v).push(nt):p.push(nt)});const m=new Map,x=[];let y=0,b=0;function I(T,ut){let nt=-(T.reduce((ct,wt)=>ct+wt.w,0)+h*Math.max(0,T.length-1))/2;y=Math.min(y,nt);for(const ct of T){const wt=nt+ct.w/2,Et=ut===0?-1:1;m.set(ct.pl.id,{x:wt,z:Et*(l+d+(ct.cf.setback||0)+ct.cf.d/2),facing:ut}),nt+=ct.w+h,b=Math.max(b,nt)}}I(g,Math.PI),I(v,0),p.forEach((T,ut)=>{const tt=ut%2===0?1:-1;m.set(T.pl.id,{x:-70+ut*42,z:tt*(l+d+T.cf.d/2+46),facing:tt>0?Math.PI:0})});for(const T of cs){const ut=mu[T.id]||u,tt=m.get(T.id)||{x:T.x*du,z:T.z*du,facing:0},nt=tt.x,ct=tt.z,wt=tt.facing,Et=Math.cos(wt),A=Math.sin(wt),M=(X,mt)=>({x:nt+X*Et+mt*A,z:ct-X*A+mt*Et}),D=new Jt;if(D.position.set(nt,.12,ct),D.rotation.y=wt,i.add(D),T.id==="villa"){rx({group:D,addCollider:c,toWorld:M,addInterior:n}),x.push({x:nt,side:Math.sign(ct)||1,gap:17.5}),x.push({x:nt,side:-(Math.sign(ct)||1),gap:6.5});const X=M(0,22.5);r.set(T.id,{place:T,center:{x:nt,z:ct},entrance:{x:X.x,z:X.z},group:D});continue}const st=ut.w+6,ft=ut.d+6,ot=cu().clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=Ye,ot.repeat.set(st/2,ft/4);const Nt=new E(new ht(st,.12,ft),new _e({color:13349778,map:ot,roughness:1}));Nt.position.set(nt,.06,ct),i.add(Nt),s.push({minX:nt-st/2,maxX:nt+st/2,minZ:ct-ft/2,maxZ:ct+ft/2,h:.12});const At=new E(new ht(st+.4,.18,ft+.4),Ue(12889734));At.position.set(nt,.09,ct),At.renderOrder=-1,i.add(At);const rt=ut.d,ae=T.facade?fu[T.id]:null,yt=ae?hu*uu:0,dt=ae?Math.max(1,Math.min(3,Math.round((ut.h-Ts)/yt))):0,et=ae?Ts+dt*yt+.5:ut.h;et>0&&x.push({x:nt,side:Math.sign(ct)||1});const vt=et>0&&T.facade?Xr("/emy-world-3d/"+T.facade):null,_t=ae?Xr("/emy-world-3d/art/storeys/g_"+T.id+".webp"):null,qt=T.facade?lx[T.id]:null,Ft=qt?Xr("/emy-world-3d/art/storeys/"+qt+".webp"):null,le=Ts*(ut.band||1),z=vt?Math.min(et,le):0,St=z*Go,V=ut.slot||(vt?St:ut.w);if(vt&&(vt.wrapS=vt.wrapT=xn,vt.repeat.set(1,1-ea-Rs),vt.offset.set(0,Rs)),et>0){if(vt){const X=Cc().clone();X.needsUpdate=!0,X.wrapS=X.wrapT=Ye,X.repeat.set(Math.max(1,rt/9),Math.max(1,et/9));const mt=ax[T.id]||15786178,Ht=[0,.16,.3,.09,.22][T.id.length%5],ee=new re(mt).lerp(new re(8019778),Ht).getHex(),Yt=ee,ue=new _e({color:ee,map:X,roughness:.95}),Re=Ue(10125148),Se=new E(new ht(V,et,rt),[ue,ue,Re,ue,ue,ue]);Se.position.y=et/2,Se.castShadow=!0,Se.receiveShadow=!0,D.add(Se);const en=new E(new Fe(St,z),new Ve({map:vt,toneMapped:!1}));en.position.set(0,z/2,rt/2+.01),D.add(en),[-1,1].forEach(Ee=>{for(let Te=.7;Te<et-.3;Te+=1.3){const zt=te(.28,1.05,.3,14271131);zt.position.set(Ee*(V/2-.04),Te,rt/2-.15),D.add(zt)}});const je=te(V+.2,.8,rt+.2,new re(ee).multiplyScalar(.82).getHex());je.position.y=.4,D.add(je),[-1,1].forEach(Ee=>{const Te=te(.32,.3,rt+.34,Yt);Te.position.set(Ee*(V/2+.05),et-.15,0),D.add(Te)});const zn=et>12?5:4,kn=Math.max(2,Math.round(rt/2.7)),nn=14996142,Ce=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Ee=>{for(let ne=0;ne<zn;ne++){const S=2.4+ne*((et-3.4)/Math.max(1,zn-1));for(let k=0;k<kn;k++){const Y=-rt/2+rt/(kn+1)*(k+1),$=(ne*3+k)%5,G=te(.12,1.66,1.26,nn);G.position.set(Ee*(V/2+.06),S,Y),D.add(G);const bt=new _e({map:lu($===0?"shutters":$===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),It=new E(new ht(.08,1.4,1),bt);It.position.set(Ee*(V/2+.035),S,Y),D.add(It);const kt=te(.34,.12,1.42,14206108);if(kt.position.set(Ee*(V/2+.1),S-.9,Y),D.add(kt),$===2||$===3){const Bt=Ce[(ne+k)%Ce.length];[-1,1].forEach(Kt=>{const se=te(.07,1.4,.44,Bt);se.position.set(Ee*(V/2+.1),S,Y+Kt*.42),D.add(se)})}if($===4){const Bt=te(.4,.42,.66,14078922);Bt.position.set(Ee*(V/2+.26),S-.58,Y),D.add(Bt);const Kt=te(.03,.34,.58,9407620);Kt.position.set(Ee*(V/2+.47),S-.58,Y),D.add(Kt)}}}const Te=new E(new xt(.07,.07,et,6),Ue(9274488));Te.position.set(Ee*(V/2+.1),et/2,rt/2-.3),D.add(Te);const zt=te(.02,2.2+et%1.7,1.5,7034176,{transparent:!0,opacity:.1});zt.position.set(Ee*(V/2+.02),1.2,-rt/2+1.6),D.add(zt)}),_t){const Ee=yt*.8,Te=Math.min(1,St/Ee);for(let zt=0;zt<dt;zt++){const ne=zt===0?_t:_t.clone();ne.needsUpdate=!0,ne.wrapS=ne.wrapT=xn;const S=zt%2===1;ne.repeat.set(S?-Te:Te,1),ne.offset.set(S?(1+Te)/2:(1-Te)/2,0);const k=new E(new Fe(St,yt),new Ve({map:ne,toneMapped:!1}));k.position.set(0,z+yt*(zt+.5),rt/2+.012+zt*.002),D.add(k)}}if(!_t&&et>z+1.4){const Ee=Math.max(2,Math.round(V/2.2));for(let Te=z+1.5;Te+1.2<et;Te+=3)for(let zt=0;zt<Ee;zt++){const ne=-V/2+V/(Ee+1)*(zt+1),S=(Math.round(Te)+zt)%3===1?"shutters":"plain",k=lu(S),Y=new _e({map:k,roughness:.55,metalness:.05}),$=new E(new ht(1.15,1.55,.1),Y);$.position.set(ne,Te,rt/2+.05),D.add($);const G=te(1.35,.12,.3,15258798);G.position.set(ne,Te-.84,rt/2+.09),D.add(G)}}if(Ft){Ft.wrapS=Ft.wrapT=xn;const Ee=dx-pu;Ft.repeat.set(1,Ee),Ft.offset.set(0,pu);const Te=1.5/Ee,zt=St/Te,ne=new E(new Fe(St,zt),new _e({map:Ft,color:cx[T.id]||16777215,roughness:1,metalness:0}));ne.position.set(0,et-.1+zt/2,rt/2+.02),D.add(ne)}const hn=te(V-.24,.25,rt-.24,9137997);hn.position.y=et+.45,D.add(hn);const Ze=te(St+1.2,.3,1.6,14469540);Ze.position.set(0,.15,rt/2+.7),D.add(Ze);const wn=te(St+1.2,.06,1.65,9270096);wn.position.set(0,.03,rt/2+.7),D.add(wn)}else{const X=Cc().clone();X.needsUpdate=!0,X.wrapS=X.wrapT=Ye,X.repeat.set(Math.max(1,V/9),Math.max(1,et/9));const mt=new _e({color:ut.color,map:X,roughness:.95}),Ht=new E(new ht(V,et,rt),mt);Ht.position.y=et/2,Ht.castShadow=!0,Ht.receiveShadow=!0,D.add(Ht);const ee=te(V+.6,.5,rt+.6,15984328);ee.position.y=et+.2,D.add(ee);const Yt=[...T.id].reduce((ue,Re)=>ue+Re.charCodeAt(0),7);tx(D,{w:V,h:et,d:rt,kind:ut.kind,seed:Yt,mat:Ue})}c(nt,ct,V,rt)}if(et===0&&T.facade){const X=Ts,mt=5,Ht=Ts*Go,ee=Xr("/emy-world-3d/"+T.facade);ee.wrapS=ee.wrapT=xn,ee.repeat.set(.94,1-ea-Rs),ee.offset.set(.03,Rs);const Yt=ct>0?Math.PI:0,ue=new Jt;ue.position.set(nt,.12,ct-Math.sign(ct)*(rt/2+3.2)),ue.rotation.y=Yt,i.add(ue);const Re=Cc().clone();Re.needsUpdate=!0,Re.wrapS=Re.wrapT=Ye,Re.repeat.set(Math.max(1,mt/9),Math.max(1,X/9));const Se=new _e({color:15786178,map:Re,roughness:.95}),en=Ue(10125148),je=new E(new ht(Ht,X,mt),[Se,Se,en,Se,Se,Se]);je.position.y=X/2,je.castShadow=!0,je.receiveShadow=!0,ue.add(je);const zn=new E(new Fe(Ht*1.16,X*1.16),new Ve({map:ee,toneMapped:!1}));zn.position.set(0,X/2,mt/2+.01),ue.add(zn),[-1,1].forEach(zt=>{for(let ne=.7;ne<X-.3;ne+=1.3){const S=te(.26,1.05,.28,14271131);S.position.set(zt*(Ht/2-.04),ne,mt/2-.14),ue.add(S)}});const kn=te(Ht+.1,.16,mt+.1,14271648);kn.position.y=X+.08,ue.add(kn);const nn=te(Ht+.06,.18,mt+.06,9137997);nn.position.y=X+.25,ue.add(nn);const Ce=te(Ht+.5,.16,1,14469540);Ce.position.set(0,.08,mt/2+.5),ue.add(Ce);const hn=1.15,Ze=2.15,wn=14205856,Ee=te(hn,Ze,.26,2365970);Ee.position.set(0,Ze/2,mt/2+.02),ue.add(Ee),[-1,1].forEach(zt=>{const ne=te(.14,Ze+.12,.34,wn);ne.position.set(zt*(hn/2+.07),(Ze+.12)/2,mt/2+.05),ue.add(ne)});const Te=te(hn+.42,.2,.38,wn);Te.position.set(0,Ze+.22,mt/2+.05),ue.add(Te),c(ue.position.x,ue.position.z,Ht,mt)}if(!vt){const X=Math.min(V*.2,2.6),mt=gu(T.name,X,X*.26);mt.position.set(0,et>0?Math.min(et*.62,et-1.6):2.2,rt/2+.22),D.add(mt);const Ht=te(X+.3,X*.26+.3,.12,Jn.ink);Ht.position.set(0,mt.position.y,rt/2+.06),D.add(Ht),et===0&&[-1,1].forEach(ee=>{const Yt=te(.1,mt.position.y,.1,9071172);Yt.position.set(ee*(X/2-.08),mt.position.y/2,rt/2+.2),D.add(Yt)})}if(!vt||ut.kind==="villa")switch(ut.kind){case"cinema":{const X=te(V*.8,2.2,1.2,Jn.ink);X.position.set(0,3.4,rt/2+.7),D.add(X);const mt=gu(T.name,Math.min(V*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});mt.position.set(0,3.4,rt/2+1.32),D.add(mt);for(let ee=0;ee<4;ee++){const Yt=te(V*.16,.12,1.6,ee%2?Jn.cream:Jn.rose);Yt.position.set(-V*.28+ee*V*.19,2.1,rt/2+1),D.add(Yt)}const Ht=te(3.4,2.4,.2,3811908);Ht.position.set(0,1.2,rt/2+.08),D.add(Ht);break}case"museum":{for(let X=0;X<4;X++){const mt=te(V*.9-X*1.6,.3,1.4,15786950);mt.position.set(0,.15+X*.3,rt/2+1.6-X*1.2),D.add(mt)}for(let X=0;X<6;X++){const mt=new E(new xt(.45,.5,et*.8,10),Ue(15918794));mt.position.set(-V*.36+X*(V*.72)/5,et*.4,rt/2+.9),D.add(mt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([mt,Ht],ee)=>{const Yt=new E(new $n(mt,Ht,4),Ue(14469020));Yt.rotation.y=Math.PI/4,Yt.position.set(-12+ee*13,Ht/2,-4+ee*3),D.add(Yt)});break}case"mosque":{const X=new E(new Wt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Ue(15326400));X.position.set(0,et,0),D.add(X);const mt=new E(new $n(.25,1.6,8),Ue(Jn.gold));mt.position.set(0,et+4.7,0),D.add(mt),[-1,1].forEach(Ht=>{const ee=new E(new xt(.55,.75,16,8),Ue(15524036));ee.position.set(Ht*(V/2+1.2),8,rt/2-1),D.add(ee);const Yt=new E(new $n(.8,1.8,8),Ue(Jn.gold));Yt.position.set(Ht*(V/2+1.2),16.8,rt/2-1),D.add(Yt)});break}case"arches":{for(let X=0;X<5;X++){const mt=te(1,et*.7,1,15918794);mt.position.set(-V*.36+X*(V*.72)/4,et*.35,rt/2+1),D.add(mt)}break}case"cairoTower":{const X=new E(new xt(2.2,3.2,40,12),Ue(15129021));X.position.y=20,D.add(X);const mt=new E(new xt(4.4,3.4,3.2,12),Ue(15787208));mt.position.y=33,D.add(mt);const Ht=new E(new xt(.6,1.2,8,8),Ue(Jn.gold));Ht.position.y=39,D.add(Ht);break}case"warehouse":{for(let X=0;X<3;X++){const mt=new E(new xt(.55,.55,1.2,10),Ue([14048384,7317718,16767370][X]));mt.position.set(-3+X*2.2,.6,rt/2+2.2),D.add(mt)}break}case"villa":{const X=ut.setback||0,mt=rt/2+X,Ht=14207400,ee=15260864,Yt=1.15,ue=te(V-.8,.12,X-.6,Ht);ue.position.set(0,.06,rt/2+X/2),D.add(ue);const Re=te(3.2,.14,X-.4,ee);Re.position.set(0,.08,rt/2+X/2),D.add(Re);const Se=2.4,en=(V-2*Se)/2;[-1,1].forEach(Ce=>{const hn=te(en,Yt,.45,ee);hn.position.set(Ce*(Se+en/2),Yt/2,mt-.3),D.add(hn);const Ze=te(en+.16,.14,.62,14470575);Ze.position.set(Ce*(Se+en/2),Yt+.07,mt-.3),D.add(Ze);const wn=M(Ce*(Se+en/2),mt-.3);c(wn.x,wn.z,en,.5);const Ee=te(.9,2.7,.9,ee);Ee.position.set(Ce*Se,1.35,mt-.3),D.add(Ee);const Te=te(1.1,.16,1.1,14470575);Te.position.set(Ce*Se,2.76,mt-.3),D.add(Te);const zt=new E(new Wt(.22,10,8),Ue(15128762));zt.position.set(Ce*Se,3,mt-.3),D.add(zt);const ne=M(Ce*Se,mt-.3);c(ne.x,ne.z,1,1);const S=new Jt;S.position.set(Ce*Se,0,mt-.35),S.rotation.y=Ce*1.15;for(let G=0;G<5;G++){const bt=te(.05,2.1,.05,2828848);bt.position.set(Ce*(.25+G*.32),1.1,0),S.add(bt)}[.25,2.05].forEach(G=>{const bt=te(1.7,.06,.05,2828848);bt.position.set(Ce*1.05,G,0),S.add(bt)}),D.add(S);const k=te(.45,1.7,X,ee);k.position.set(Ce*(V/2-.25),.85,rt/2+X/2),D.add(k);const Y=te(.6,.14,X,14470575);Y.position.set(Ce*(V/2-.25),1.75,rt/2+X/2),D.add(Y);const $=M(Ce*(V/2-.25),rt/2+X/2);c($.x,$.z,.55,X)});const je=new Jt;je.position.set(6.6,0,rt/2+X*.55);const zn=te(6.2,.1,4,6271186,{roughness:.15,metalness:.15});zn.position.y=.05,je.add(zn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Ce,hn,Ze,wn])=>{const Ee=te(Ze,.34,wn,14997434);Ee.position.set(Ce,.17,hn),je.add(Ee)}),D.add(je);const kn=M(6.6,rt/2+X*.55);c(kn.x,kn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Ce,hn])=>{const Ze=M(Ce,rt/2+X*hn);Xt(Ze.x,Ze.z,5)});const nn=new E(new Wt(.18,10,8),Ue(16769968,{emissive:16757575,emissiveIntensity:1.2}));nn.position.set(2.6,2.9,rt/2+.3),D.add(nn);break}case"cafe":{const X=te(V*.9,.2,2.4,Jn.rose);X.position.set(0,3.2,rt/2+1.1),D.add(X);for(let mt=0;mt<3;mt++){const Ht=new E(new xt(.55,.55,.1,12),Ue(16182488));Ht.position.set(-3.2+mt*3.2,.85,rt/2+2.6),D.add(Ht);const ee=new E(new xt(.08,.08,.85,6),Ue(7034176));ee.position.set(-3.2+mt*3.2,.42,rt/2+2.6),D.add(ee)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const X=Ue(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([mt,Ht,ee,Yt])=>{const ue=new E(new ht(ee||.4,1.2,Yt||.4),X);ue.position.set(mt,.6,Ht),D.add(ue)});break}case"gas":{const X=te(12,.5,8,15918794);X.position.set(0,4.6,0),D.add(X),[-3,3].forEach(mt=>{const Ht=te(.9,1.8,.6,14048384);Ht.position.set(mt,.9,0),D.add(Ht)});break}case"garden":{const X=new E(new An(2.6,.25,6,16,Math.PI),Ue(Jn.rose));X.position.set(0,2.6,0),D.add(X);for(let mt=0;mt<4;mt++){const Ht=te(.8,.1,.8,16182488);Ht.position.set(-6+mt*4,.55,5),D.add(Ht)}break}case"hall":{const X=new E(new xt(6,6,V*.9,16,1,!0,0,Math.PI),Ue(15260864,{side:fn}));X.rotation.z=Math.PI/2,X.position.set(0,et*.8,0),D.add(X);break}}const it=M(0,rt/2+2.5),pt={x:it.x,z:it.z};r.set(T.id,{place:T,center:{x:nt,z:ct},entrance:pt,group:D})}const R=b-y+26+54*2,O=(y+b)/2,j=cu().clone();j.needsUpdate=!0,j.wrapS=j.wrapT=Ye,j.repeat.set(R/4,l*2/4);const _=new E(new ht(R,.12,l*2),new _e({color:10129539,map:j,roughness:1}));_.position.set(O,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:O-R/2,maxX:O+R/2,minZ:-l,maxZ:l,h:.06});const w=1.15;[-1,1].forEach(T=>{const ut=[];for(let ct=O-R/2;ct<O+R/2;ct+=w+.06){const wt=new ht(w,.2,.36);wt.translate(ct+w/2,.1,T*(l+.18)),ut.push(wt)}const tt=wl(ut,!1),nt=new E(tt,Ue(13616038));nt.receiveShadow=!0,nt.castShadow=!0,i.add(nt)});const L=new Map;function F(T,ut,tt,nt){const ct=T.uuid+"|"+ut+"|"+tt+"|"+nt;let wt=L.get(ct);return wt||(wt=T.clone(),wt.needsUpdate=!0,wt.wrapS=Ye,wt.wrapT=xn,wt.repeat.set(ut,tt),wt.offset.set(0,nt),L.set(ct,wt)),wt}const B=new Map;function q(T,ut){let tt=B.get(T);tt||(tt={done:!1,subs:[],tex:null},B.set(T,tt),Xr(T,nt=>{tt.tex=nt,tt.done=!0,tt.subs.forEach(ct=>ct(nt)),tt.subs.length=0})),tt.done?ut(tt.tex):tt.subs.push(ut)}const N=cs.filter(T=>T.facade&&fu[T.id]);[1,-1].forEach(T=>{let ut=T>0?b+h:y-h;for(let tt=0;tt<15;tt++){const nt=8+tt*7%6,ct=8+tt*5%9+tt%4*2,wt=10+tt*3%5;[-1,1].forEach(Et=>{const A=ut+T*nt/2,M=Et*(l+d+wt/2+tt%3*1.4),D=new Jt;D.position.set(A,.12,M),D.rotation.y=Et>0?Math.PI:0,i.add(D);const st=N[(tt*5+(Et>0?3:0)+(T>0?7:0))%N.length],ft="/emy-world-3d/"+st.facade,ot="/emy-world-3d/art/storeys/g_"+st.id+".webp",Nt=[16777215,16182492,15391942,16643302,15720909,15918290],At=Nt[(tt+(Et>0?2:0)+(T>0?4:0))%Nt.length],rt=Math.min(Ts,Math.max(2.6,ct-2.2)),ae=hu*uu,yt=Math.max(1,Math.min(3,Math.round((ct-rt)/ae))),dt=yt*ae,et=rt+dt,vt=rt*Go,_t=Ue(10125148),qt=[{i:0,w:wt},{i:1,w:wt},{i:4,w:nt},{i:5,w:nt}],Ft=[_t,_t,_t,_t,_t,_t],le=[_t,_t,_t,_t,_t,_t];qt.forEach(V=>{Ft[V.i]=new Ve({color:At,toneMapped:!1}),le[V.i]=new Ve({color:At,toneMapped:!1})});const z=new E(new ht(nt,rt,wt),Ft);if(z.position.y=rt/2,D.add(z),dt>.4){const V=new E(new ht(nt,dt,wt),le);V.position.y=rt+dt/2,D.add(V)}q(ft,V=>{qt.forEach(it=>{const pt=Ft[it.i];pt.map=F(V,Math.max(1,Math.round(it.w/vt)),1-ea-Rs,Rs),pt.needsUpdate=!0})}),q(ot,V=>{qt.forEach(it=>{const pt=le[it.i];pt.map=F(V,Math.max(1,Math.round(it.w/(ae*.8))),yt,0),pt.needsUpdate=!0})});const St=te(nt+.4,.42,wt+.4,11047290);St.position.set(A,et+.21,M),i.add(St),c(A,M,nt,wt)}),ut+=T*(nt+h)}});const Z=9071172,W=7032625;function lt(T,ut,tt=.62,nt=0){const ct=new Jt,wt=te(tt,tt,tt,Z);wt.position.y=tt/2,ct.add(wt),[-1,1].forEach(A=>{const M=te(tt*.08,tt*.9,tt*1.02,W);M.position.set(A*tt*.32,tt/2,0),ct.add(M)});const Et=te(tt*1.02,tt*.08,tt*1.02,W);return Et.position.y=tt*.96,ct.add(Et),ct.position.set(T,.12,ut),ct.rotation.y=nt,i.add(ct),c(T,ut,tt,tt),ct}function Mt(T,ut,tt){const nt=new Jt,ct=te(1.7,.09,.46,Z);ct.position.y=.45,nt.add(ct);const wt=te(1.7,.42,.08,Z);return wt.position.set(0,.72,-.19),nt.add(wt),[-.72,.72].forEach(Et=>{const A=te(.1,.45,.42,W);A.position.set(Et,.22,0),nt.add(A)}),nt.position.set(T,.12,ut),nt.rotation.y=tt,i.add(nt),c(T,ut,1.7,.6),nt}function Tt(T,ut,tt){const nt=new Jt,ct=te(2,.16,1.1,Z);ct.position.y=.78,nt.add(ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Et,A])=>{const M=te(.08,.34,.08,W);M.position.set(Et*.92,.98,A*.48),nt.add(M)}),[-.72,.72].forEach(Et=>{const A=new E(new xt(.42,.42,.1,14),Ue(4863268));A.rotation.z=Math.PI/2,A.position.set(Et,.42,.6),nt.add(A)});const wt=te(.08,.08,1.5,W);return wt.position.set(0,.62,-1.2),wt.rotation.x=-.16,nt.add(wt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([Et,A],M)=>{const D=new E(new Wt(.24,10,8),Ue(M%2?13215864:14205850));D.scale.set(1,.8,.9),D.position.set(Et,.98,A),nt.add(D)}),nt.position.set(T,.12,ut),nt.rotation.y=tt,i.add(nt),c(T,ut,2,1.2),nt}function Xt(T,ut,tt=4.4){const nt=new Jt,ct=new E(new xt(.13,.2,tt*.55,8),Ue(8018490));ct.position.y=tt*.28,nt.add(ct);const wt=Ue(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([Et,A,M,D])=>{const st=new E(new Wt(1*D,10,8),wt);st.position.set(Et,tt*A,M),st.scale.set(1.1,.9,1.1),nt.add(st)}),nt.position.set(T,.12,ut),i.add(nt),c(T,ut,.5,.5),nt}const Qt=(T,ut,tt=2.4)=>{let nt=T;for(let ct=0;ct<12;ct++){const wt=x.find(Et=>Et.side===ut&&Math.abs(Et.x-nt)<(Et.gap||tt));if(!wt)break;nt=wt.x+(wt.gap||tt)}return nt},Q=14,gt=Math.ceil((O-R/2+6)/Q)*Q;for(let T=gt;T<O+R/2-6;T+=Q)[-1,1].forEach(ut=>{const tt=px(),nt=ut*(l+.75);tt.position.set(Qt(T+(ut>0?0:Q/2),ut),.12,nt),i.add(tt),c(tt.position.x,nt,.5,.5)});for(let T=gt-5;T<O+R/2-8;T+=27)[-1,1].forEach(ut=>{const tt=fx(5.2),nt=ut*(l+.9);tt.position.set(Qt(T+(ut>0?9:0),ut),.12,nt),i.add(tt),c(tt.position.x,nt,.6,.6)});const Rt=l+1,Dt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[T,ut,tt,nt]of Dt){const ct=tt*Rt,wt=Qt(ut,tt);T==="crate"?lt(wt,ct,.6,nt):T==="bench"?Mt(wt,ct,tt>0?Math.PI:0):T==="cart"?Tt(wt,ct,tt>0?Math.PI:0):Xt(wt,ct,nt)}const ie=(T,ut)=>{let tt=0;for(const nt of s)T>nt.minX&&T<nt.maxX&&ut>nt.minZ&&ut<nt.maxZ&&(tt=Math.max(tt,nt.h));return tt};i.updateMatrixWorld(!0);const Gt=new Map;i.traverse(T=>{if(!T.isMesh||!T.geometry||T.userData.dynamic)return;const ut=T.material;if(!ut||Array.isArray(ut)||ut.transparent||ut.uniforms||ut.map||!T.geometry.getAttribute("uv")||!T.geometry.getAttribute("normal"))return;Gt.has(ut.uuid)||Gt.set(ut.uuid,{mat:ut,geos:[],meshes:[]});const tt=Gt.get(ut.uuid),nt=T.geometry.clone();nt.applyMatrix4(T.matrixWorld),tt.geos.push(nt),tt.meshes.push(T)});let he=0,ge=0;Gt.forEach(({mat:T,geos:ut,meshes:tt})=>{if(ut.length<2){ut.forEach(wt=>wt.dispose());return}const nt=wl(ut,!1);if(!nt){ut.forEach(wt=>wt.dispose());return}ut.forEach(wt=>wt.dispose());const ct=new E(nt,T);ct.castShadow=!0,ct.receiveShadow=!0,ct.name="merged-static",i.add(ct),tt.forEach(wt=>{wt.parent&&wt.parent.remove(wt)}),he+=tt.length,ge+=tt.length-1}),i.userData.mergeReport={mergedMeshes:he,savedCalls:ge};const ce=T=>o.forEach(ut=>ut(T));return na===0&&jl(),{colliders:t,walkables:s,places:r,interiors:e,heightAt:ie,update:ce,ready:ux}}const _u={skin:15779488,hair:7161134};function yn(i,t={}){return new _e({color:i,roughness:.85,metalness:0,...t})}function gx(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let o=0;o<22;o++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let o=0;o<2200;o++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const r=new rn(t);return r.wrapS=r.wrapT=Ye,r.repeat.set(2.2,2.2),r.anisotropy=4,r}function Ci(i,t,e,n,s){const r=new Jt;return r.name=t,r.position.set(e,n,s),i.add(r),r}function _n(i,t,e,n=0,s=0,r=0){const o=new E(t,e);return o.position.set(s,n,r),i.add(o),o}function vf(i={}){const{height:t=1,skin:e=_u.skin,hair:n=_u.hair,top:s=15312814,lower:r=15312814,shoe:o=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Jt,h=new Jt;h.name="body",d.add(h);const u=yn(e,{roughness:.72}),f=yn(n,{roughness:.9}),g=gx(3),v=yn(s,{roughness:.92,map:g}),p=yn(r,{roughness:.92,map:g}),m=yn(o,{roughness:.6}),x=yn(new re(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),y=yn(new re(r).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),b=Ci(h,"hips",0,.62,0),I=Ci(b,"torso",0,0,0),P=new E(new xt(.08,.076,.12,16),v);P.position.y=.06,I.add(P);const R=new E(new xt(.104,.08,.19,16),v);R.position.y=.195,R.scale.set(1,1,.7),I.add(R);for(const dt of[1,-1]){const et=new E(new Wt(.03,12,10),v);et.position.set(.088*dt,.262,0),et.scale.set(1.1,.75,.85),I.add(et)}const O=new E(new xt(.04,.055,.045,14),v);O.position.y=.286,I.add(O);const j=new E(new An(.041,.007,6,16),x);j.position.y=.306,j.rotation.x=Math.PI/2,I.add(j);const _=new E(new ht(.012,.1,.008),x);_.position.set(0,.225,.07),I.add(_);const w=yn(3090982,{roughness:.4});for(let dt=0;dt<3;dt++){const et=new E(new Wt(.0055,10,8),w);et.position.set(0,.19+dt*.033,.075),et.scale.set(1,1,.55),I.add(et)}const L=new E(new xt(.085,.082,.026,16),x);if(L.position.y=.004,I.add(L),c){const dt=new xt(.084,.168,.27,40,6,!0),et=dt.attributes.position;for(let Ft=0;Ft<et.count;Ft++){const le=et.getX(Ft),z=et.getY(Ft),St=et.getZ(Ft),V=Math.atan2(St,le),it=(.135-z)/.27,pt=1+.045*Math.sin(V*11)*it+.02*Math.sin(V*23)*it;et.setX(Ft,le*pt),et.setZ(Ft,St*pt),et.setY(Ft,z-.012*it*it)}dt.computeVertexNormals();const vt=new E(dt,p);vt.position.y=-.115,vt.material.side=fn,b.add(vt);const _t=new E(new xt(.099,.096,.04,28),y);_t.position.y=.014,b.add(_t);const qt=new E(new An(.169,.006,6,28),y);qt.rotation.x=Math.PI/2,qt.position.y=-.252,b.add(qt)}else{const dt=new E(new xt(.079,.098,.17,14),p);dt.position.y=-.072,b.add(dt)}const F=Ci(I,"neck",0,.3,0);_n(F,new xt(.026,.03,.055,10),u,.018);const B=Ci(F,"head",0,.055,0),q=.075,N=q*.9;_n(B,new Wt(q,22,18),u,N).scale.set(.9,1.06,.94);const W=Math.PI/2,lt=1.5,Mt=new E(new Wt(q*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Mt.position.y=N+.001,Mt.scale.set(.94,1.06,.97),B.add(Mt);const Tt=new E(new Wt(q*1.045,30,20,W+lt/2,Math.PI*2-lt,Math.PI*.26,Math.PI*.2),f);Tt.position.y=N+.001,Tt.scale.set(.94,1.06,.97),B.add(Tt);const Xt=new E(new Wt(q*1.045,30,20,W+lt/2,Math.PI*2-lt,Math.PI*.4,Math.PI*.46),f);Xt.position.y=N,Xt.scale.set(.94,1.06,.97),B.add(Xt);const Qt=new E(new Wt(q*.86,26,16),f);Qt.position.set(0,N+.029,.02),Qt.scale.set(1.06,.4,1),Qt.rotation.x=-.22,B.add(Qt);for(const dt of[1,-1]){const et=new E(new Wt(.016,8,6),u);et.position.set(.07*dt,N-.004,-.004),et.scale.set(.5,1,.8),B.add(et)}if(c){const dt=Math.PI*(.72+l*2.2),et=new E(new Wt(q*.99,30,24,W+lt/2,Math.PI*2-lt,0,dt),f);et.position.set(0,N-.004,-.01),et.scale.set(1,1.42,1.03),et.material.side=fn,B.add(et)}const Q=(dt,et)=>{const vt=dt/.0675,_t=(et-N)/.0795;return .0705*Math.sqrt(Math.max(.02,1-vt*vt-_t*_t))},gt=yn(16183783,{roughness:.26}),Rt=yn(4861724,{roughness:.22}),Dt=yn(1707784,{roughness:.18}),ie=yn(16776696,{roughness:.08}),Gt=yn(2824720,{roughness:.5}),he=yn(new re(e).multiplyScalar(.9).getHex(),{roughness:.6}),ge=yn(new re(e).multiplyScalar(.62).getHex(),{roughness:.65}),ce=yn(new re(e).multiplyScalar(.84).getHex(),{roughness:.8}),T=N+.009,ut=.027;for(const dt of[1,-1]){const et=ut*dt,vt=Q(ut,T)-.0075;_n(B,new Wt(.0185,14,10),ce,T+.001,et,vt-.006).scale.set(1.05,.86,.5),_n(B,new Wt(.0155,16,12),gt,T,et,vt).scale.set(1,.86,.56),_n(B,new Wt(.009,14,12),Rt,T-4e-4,et,vt+.0145).scale.set(1,1,.35),_n(B,new Wt(.005,12,10),Dt,T-4e-4,et,vt+.017).scale.set(1,1,.3),_n(B,new Wt(.0022,8,8),ie,T+.004,et-.003,vt+.0182).scale.set(1,1,.6);const St=_n(B,new Wt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,T+.0016,et,vt+.0012);St.scale.set(1.08,.92,.74),St.rotation.x=-.44,_n(B,new Wt(.0135,12,10),ce,T+.0135,et,vt+.002).scale.set(1.15,.34,.42);const it=_n(B,new An(.0138,.0019,5,14,Math.PI*.95),Gt,T+.0092,et,vt+.0062);it.rotation.z=Math.PI*.04;const pt=_n(B,new An(.0114,.0024,5,12,Math.PI*.62),Gt,T+.0182,et,vt+.0015);pt.scale.set(1.25,1,.55),pt.rotation.z=Math.PI*.19}const tt=Q(0,N+.002);_n(B,new qn(.0055,.02,3,8),u,N-.004,0,tt-.001).scale.set(.9,1,.8),_n(B,new Wt(.0066,14,12),u,N-.0155,0,tt+.0025).scale.set(1.3,.52,.85),_n(B,new Wt(.0072,10,8),ce,N-.0225,0,tt+.001).scale.set(1.15,.4,.6);const Et=N-.036,A=Q(0,Et)-.001;_n(B,new Wt(.0105,14,12),he,Et+.002,0,A+.001).scale.set(1.22,.19,.28),_n(B,new Wt(.0105,14,12),he,Et-.0022,0,A+.0015).scale.set(1.06,.22,.3),_n(B,new ht(.0212,.0019,.004),ge,Et,0,A+.0026);for(const dt of[1,-1])_n(B,new Wt(.0032,8,8),ge,Et+.0016,.0118*dt,A+.0015).scale.set(1,.7,.6);function st(dt){const et=dt==="L"?1:-1,vt=Ci(I,`shoulder${dt}`,.086*et,.252,0);vt.rotation.z=.13*et;const _t=new E(new Wt(.032,16,12),v);_t.position.set(0,.004,0),_t.scale.set(1.15,.95,1.05),vt.add(_t);const qt=new E(new qn(.028,.085,3,10),v);qt.position.y=-.062,vt.add(qt);const Ft=new E(new xt(.0315,.0305,.028,14),x);Ft.position.y=-.114,vt.add(Ft);const le=Ci(vt,`elbow${dt}`,0,-.126,0);le.rotation.x=.16;const z=new E(new qn(.0235,.105,3,10),u);z.position.y=-.078,le.add(z);const St=new Jt;St.name=`hand${dt}`,St.position.y=-.152;const V=new E(new qn(.0195,.03,3,10),u);V.position.y=-.014,V.scale.set(1.05,1,.66),St.add(V);for(let pt=0;pt<4;pt++){const X=new E(new qn(.0062,.032,2,6),u);X.position.set(-.0125+pt*.0086,-.05,.001),X.rotation.z=(pt-1.5)*.06,X.rotation.x=.1,St.add(X)}const it=new E(new qn(.0072,.024,2,6),u);return it.position.set(.02,-.026,.007),it.rotation.z=-.95,St.add(it),le.add(St),{shoulder:vt,elbow:le}}st("L"),st("R");function ft(dt){const et=dt==="L"?1:-1,vt=Ci(b,`hip${dt}`,.046*et,-.02,0),_t=new E(new qn(.04,.2,3,9),c?u:p);if(_t.position.y=-.12,vt.add(_t),!c){const St=new E(new xt(.038,.036,.02,12),y);St.position.y=-.255,vt.add(St)}const qt=Ci(vt,`knee${dt}`,0,-.28,0),Ft=new E(new qn(.032,.2,3,9),u);Ft.position.y=-.11,qt.add(Ft);const le=Ci(qt,`ankle${dt}`,0,-.28,0),z=new E(new ht(.07,.045,.125),m);return z.position.set(0,-.014,.028),le.add(z),{hip:vt,knee:qt,ankle:le}}if(ft("L"),ft("R"),a){const dt=yn(a,{roughness:.7}),et=new E(new ht(.03,.34,.03),dt);et.position.set(.02,.16,.06),et.rotation.z=-.55,I.add(et);const vt=new E(new ht(.15,.13,.07),dt);vt.position.set(.16,-.06,.02),vt.rotation.z=-.08,b.add(vt)}const ot=new E(new zi(.34,18),new Ve({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ot.rotation.x=-Math.PI/2,ot.position.y=.015,d.add(ot),d.scale.setScalar(t);const Nt=new $v(h),At=_x(),rt={idle:Nt.clipAction(At.idle),walk:Nt.clipAction(At.walk),run:Nt.clipAction(At.run)};rt.idle.play();let ae="idle";function yt(dt,et=.18){if(ae===dt)return;const vt=rt[dt];if(!vt)return;const _t=rt[ae];vt.reset(),vt.setEffectiveWeight(1),vt.play(),_t&&_t.crossFadeTo(vt,et,!1),ae=dt}return{root:d,mixer:Nt,actions:rt,play:yt,get current(){return ae},shadow:ot}}function De(i,t,e,n){const s=[];return n.forEach(r=>s.push(r)),new io(`${i}.${t}`,e,s)}function _x(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=x=>x.slice(4,8).concat(x.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),r=[.1,.16,.12,.26,.52,.95,.72,.22,.1],o=e(r),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new Qr("walk",.95,[De("hipL","rotation[x]",t,n),De("hipR","rotation[x]",t,s),De("kneeL","rotation[x]",t,r),De("kneeR","rotation[x]",t,o),De("ankleL","rotation[x]",t,a),De("ankleR","rotation[x]",t,c),De("shoulderL","rotation[x]",t,l),De("shoulderR","rotation[x]",t,d),De("elbowL","rotation[x]",t,h),De("elbowR","rotation[x]",t,u),De("hips","position[y]",t,f),De("hips","rotation[z]",t,g),De("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),De("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),De("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new Qr("run",.62,[De("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),De("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),De("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),De("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),De("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),De("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),De("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),De("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),De("hips","position[y]",i,[.6,.65,.6,.65,.6]),De("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),De("torso","rotation[z]",i,[.07,0,-.07,0,.07]),De("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Qr("idle",3.6,[De("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),De("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),De("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:p,idle:m}}const Dn=18,ln=17,un=6;function Ae(i,t={}){return new _e({color:i,roughness:.9,metalness:.02,...t})}let Ji=null;function vx(){if(Ji)return Ji;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,r=n*128+s-64,o=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(r+3,o+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(r,o,128,3),t.fillRect(r,o,3,128)}return Ji=new rn(i),Ji.colorSpace=we,Ji.wrapS=Ji.wrapT=Ye,Ji.repeat.set(3,3),Ji}function Wo(i,t,e){const n=new Jt;n.position.set(i,0,t);const s=new E(new ht(1.1,1,1.1),Ae(14998472));s.position.y=.5,n.add(s);const r=new E(new ht(1.2,.06,1.2),Ae(13352870));r.position.y=1.03,n.add(r);const o=new E(new ht(1.04,1,1.04),new _e({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));o.position.y=1.56,n.add(o);const a=new E(new ht(1.08,.05,1.08),Ae(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function xx(){const i=new Jt,t=new E(new xt(.14,.1,.34,12),Ae(11822394));t.position.y=.17,i.add(t);const e=new E(new xt(.07,.12,.12,12),Ae(11033138));return e.position.y=.38,i.add(e),i}function yx(){const i=new Jt,t=new E(new xt(.11,.15,.36,8),Ae(3095108));t.position.y=.18,i.add(t);const e=new E(new Wt(.1,10,8),Ae(3819088));return e.position.y=.42,i.add(e),i}function Mx(){const i=new Jt,t=new E(new Wt(.16,12,10),Ae(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function wx(){const i=new Jt,t=new E(new xt(.2,.12,.14,14),Ae(9071162));return t.position.y=.08,i.add(t),i}function vu(i,t,e,n){const s=new Jt;s.position.set(i,0,t),s.rotation.y=n||0;const r=new E(new ht(.9,1.1,.9),Ae(14208438));r.position.y=.55,s.add(r);const o=new E(new xt(.22,.3,1.1,10),Ae(e));o.position.y=1.65,s.add(o);const a=new E(new Wt(.2,12,10),Ae(e));return a.position.y=2.32,s.add(a),s}function Sx(i){const t=new kl;t.background=new re(2760984),t.fog=new co(2760984,34,70);const e={minX:-Dn/2+.6,maxX:Dn/2-.6,minZ:-ln/2+.6,maxZ:ln/2-.6},n=new E(new ht(Dn,.2,ln),new _e({map:vx(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new E(new ht(Dn,.24,ln),Ae(7035464));s.position.y=un,t.add(s);for(let N=-2;N<=2;N++){const Z=new E(new ht(Dn,.34,.4),Ae(6048828));Z.position.set(0,un-.2,N*3.4),t.add(Z)}for(let N=-2;N<=2;N++){const Z=new E(new ht(.4,.3,ln),Ae(6048828));Z.position.set(N*3.6,un-.22,0),t.add(Z)}const r=Ae(12364428),o=Ae(9402974),a=(N,Z,W,lt,Mt,Tt)=>{const Xt=new E(new ht(N,Z,W),r);return Xt.position.set(lt,Mt,Tt),t.add(Xt),Xt};a(Dn,un,.3,0,un/2,-ln/2),a(.3,un,ln,-Dn/2,un/2,0),a(.3,un,ln,Dn/2,un/2,0);const c=3;[[-10.5/2,0],[(Dn/2+c/2)/2,0]].forEach(([N])=>{a(Dn/2-c/2,un,.3,N,un/2,ln/2)});const l=new E(new ht(c,un-2.9,.3),r);l.position.set(0,un-(un-2.9)/2,ln/2),t.add(l),[[-Dn/2+.2,0],[Dn/2-.2,0]].forEach(([N])=>{const Z=new E(new ht(.12,.5,ln),o);Z.position.set(N,.25,0),t.add(Z)});const d=new E(new ht(Dn,.5,.12),o);d.position.set(0,.25,-ln/2+.2),t.add(d);const h=new E(new ht(Dn/2-c/2,.5,.12),o);h.position.set(-10.5/2,.25,ln/2-.2),t.add(h);const u=h.clone();if(u.position.x=(Dn/2+c/2)/2,t.add(u),i.facade){const N=new Us().load("/emy-world-3d/"+i.facade);N.colorSpace=we,N.wrapS=N.wrapT=xn;const Z=5.8,W=Z/.8,lt=new E(new Fe(Z,W),new Ve({map:N,toneMapped:!1}));lt.position.set(0,W/2-.35,ln/2+.2),lt.rotation.y=Math.PI,t.add(lt)}const f=3.4,g=f*(1200/960),v=.85+g/2;if(i.interior){const N=new Us().load("/emy-world-3d/"+i.interior);N.colorSpace=we;const Z=new E(new Fe(f,g),new Ve({map:N,toneMapped:!1}));Z.position.set(0,v,-ln/2+.19),t.add(Z);const W=Ae(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([Mt,Tt,Xt,Qt])=>{const Q=new E(new ht(Xt,Qt,.14),W);Q.position.set(Mt,v+Tt,-ln/2+.22),t.add(Q)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Mt])=>{const Tt=new E(new ht(.18,g+.36,.14),W);Tt.position.set(Mt,v,-ln/2+.22),t.add(Tt)});const lt=new E(new ht(.7,.34,.05),Ae(2761504));lt.position.set(f/2+.9,1.9,-ln/2+.18),t.add(lt)}t.add(Wo(-6.4,-4.6,xx())),t.add(Wo(-6.4,-1.2,yx())),t.add(Wo(6.4,-4.6,Mx())),t.add(Wo(6.4,-1.2,wx())),t.add(vu(-5.2,3.4,4871520,.5)),t.add(vu(5.2,3.4,5917244,-.5));const p=new Jt;p.position.set(0,0,1.6);const m=new E(new ht(1.4,.35,3),Ae(9073488));m.position.y=.18,p.add(m);const x=new E(new ht(1.15,.85,2.7),Ae(12163683));x.position.y=.78,p.add(x);const y=new E(new ht(1.2,.16,2.78),Ae(10256204));y.position.y=1.28,p.add(y);for(let N=0;N<3;N++){const Z=new E(new ht(1.2,.09,.14),Ae(14203e3));Z.position.set(0,.95,-.9+N*.9),p.add(Z)}t.add(p);const b=new Jt;b.position.set(0,0,-5.8);const I=new E(new xt(.55,.65,1.1,12),Ae(14208438));I.position.y=.55,b.add(I);const P=new E(new Wt(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Ae(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));P.position.y=1.55,P.rotation.x=Math.PI,P.scale.set(1,1.15,.8),b.add(P),t.add(b);const R=Ae(3813416,{metalness:.5,roughness:.5}),O=Ae(8003368);for(let N=0;N<5;N++){const Z=new E(new xt(.05,.06,.95,8),R);Z.position.set(-3.2+N*1.6,.47,-4.3),t.add(Z);const W=new E(new Wt(.08,8,6),Ae(13214812,{metalness:.6,roughness:.4}));if(W.position.set(-3.2+N*1.6,.98,-4.3),t.add(W),N<4){const lt=new E(new xt(.03,.03,1.6,6),O);lt.rotation.z=Math.PI/2,lt.position.set(-3.2+N*1.6+.8,.86,-4.3),t.add(lt)}}[-1,1].forEach(N=>{const Z=new Jt;Z.position.set(N*7.4,0,5.6);const W=new E(new ht(.6,.14,2.4),Ae(7031344));W.position.y=.46,Z.add(W),[-.9,.9].forEach(lt=>{const Mt=new E(new ht(.5,.44,.16),Ae(4862752));Mt.position.set(0,.22,lt),Z.add(Mt)}),t.add(Z)});const j=new ql(16771532,6969930,1.15);t.add(j),[-5.2,0,5.2].forEach(N=>{const Z=new Nn(16769720,26,20,2);Z.position.set(0,un-.9,N),t.add(Z);const W=new E(new xt(.42,.3,.16,12),Ae(3813416));W.position.set(0,un-.62,N),t.add(W);const lt=new E(new Wt(.16,10,8),Ae(16773328,{emissive:16767392,emissiveIntensity:1.8}));lt.position.set(0,un-.78,N),t.add(lt)});const _=new tu(16770752,40,12,.62,.7,1.6);_.position.set(0,un-.7,-4.6),_.target.position.set(0,v,-ln/2),t.add(_),t.add(_.target);const w=new tu(16768160,34,10,.5,.75,1.6);w.position.set(0,un-.8,-3.6),w.target.position.set(0,1.5,-5.8),t.add(w),t.add(w.target);const L=new Jt;L.position.set(0,0,-4);const F=new E(new An(1,.07,8,26),Ae(16767370,{emissive:16767370,emissiveIntensity:.5}));F.rotation.x=-Math.PI/2,F.position.y=.05,L.add(F),t.add(L);let B=0;const q=N=>{B+=N,F.scale.setScalar(1+Math.sin(B*3)*.04),P.rotation.y=Math.sin(B*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:ln/2-1.2,r:1.6},update:q}}const bx={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function fe(i,t={}){return new _e({color:i,roughness:.9,metalness:0,...t})}let ji=null;function Ex(){if(ji)return ji;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,r=n*64+s-32,o=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(r+2,o+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(r+2,o+2,60,6)}return ji=new rn(i),ji.colorSpace=we,ji.wrapS=ji.wrapT=Ye,ji.repeat.set(5,12),ji}let Qi=null;function Tx(){if(Qi)return Qi;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return Qi=new rn(i),Qi.colorSpace=we,Qi.wrapS=Qi.wrapT=Ye,Qi.repeat.set(4,14),Qi}let ts=null;function Ax(){if(ts)return ts;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return ts=new rn(i),ts.colorSpace=we,ts.wrapS=ts.wrapT=Ye,ts.repeat.set(4,14),ts}let es=null;function Rx(){if(es)return es;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return es=new rn(i),es.colorSpace=we,es.wrapS=es.wrapT=Ye,es.repeat.set(1,6),es}function Cx(i){if(i.id==="gem")return Sx(i);const t=new kl;t.background=new re(2365478),t.fog=new co(2365478,26,48);const e=bx[i.id]||"room",n=e==="midway",s=e==="terrace",r=e==="hall",o=n||s||r,a=11,c=o?26:13,l=o?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new E(new ht(a,.2,c),fe(5521978)),u=new E(new ht(2.4,.04,c-1),fe(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!o||r)&&(r&&(u.material=new _e({map:Rx(),roughness:1})),t.add(u));const f=fe(o?r?6965828:s?7297604:7033152:7033152);o||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([F,B,q,N,Z,W])=>{const lt=new E(new ht(N,Z,W),f);lt.position.set(F,B,q),t.add(lt)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([L,F])=>{const B=new E(new ht(a/2-g/2,l,.3),f);B.position.set(L,l/2,F),t.add(B)});const v=new E(new ht(g,.8,.3),f);if(v.position.set(0,l-.4,c/2),t.add(v),i.facade){const L=new Us().load("/emy-world-3d/"+i.facade);L.colorSpace=we,L.wrapS=L.wrapT=xn;const F=5.8,B=F/.8,q=new E(new Fe(F,B),new Ve({map:L,toneMapped:!1}));q.position.set(0,B/2-.35,c/2+.2),q.rotation.y=Math.PI,t.add(q)}const p=new E(new ht(a,.2,c),fe(o?4140842:2365984));if(p.position.y=l,t.add(p),o){for(let L=0;L<5;L++){const F=new E(new ht(a,.22,.3),fe(2760218));F.position.set(0,l-.16,-c/2+2.6+L*5.2),t.add(F)}[6,-2,-9].forEach(L=>{const F=new Nn(16763274,7,14,2);F.position.set(0,l-.8,L),t.add(F)}),[-1,1].forEach(L=>{for(let F=0;F<9;F++){const B=new E(new Wt(.07,6,5),fe(16767392,{emissive:16757575,emissiveIntensity:1.6}));B.position.set(L*(a/2-1.9),l-.7,-c/2+2+F*2.8),t.add(B)}})}if(i.interior){const L=new Us().load("/emy-world-3d/"+i.interior);L.colorSpace=we;const F=960/1200,B=a/l;r?(L.repeat.set(1,l/a*F),L.offset.set(0,.22)):s?(L.repeat.set(1,l/a*F),L.offset.set(0,.3)):n?(L.repeat.set(1,l/a*F),L.offset.set(0,.47)):B>F?(L.repeat.set(F/B,1),L.offset.set((1-F/B)/2,0)):(L.repeat.set(1,B/F),L.offset.set(0,(1-B/F)/2));const q=new E(new Fe(a-.3,l-.2),new Ve({map:L,toneMapped:!1}));q.position.set(0,(l-.2)/2,-c/2+.19),t.add(q)}const m=new E(new Fe(6,1.7),new Ve({map:_f(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Mt=new E(new Fe(11,5.4),new Ve({color:16773839}));Mt.position.set(0,2.6,-c/2+.3),t.add(Mt);const Tt=new E(new ht(11.8,6.2,.3),fe(1774112));Tt.position.set(0,2.6,-c/2+.05),t.add(Tt)}const L=fe(6039090),F=fe(6958138),B=fe(2756632),q=5,N=4,Z=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),W=fe(2831696),lt=fe(9068357);for(let Mt=0;Mt<q;Mt++)for(const Tt of[-1,1])for(let Xt=0;Xt<N;Xt++){const Qt=Tt*(1.7+Xt*.92),Q=-4.9+Mt*1.5,gt=.06+Mt*.13,Rt=new Jt;Rt.position.set(Qt,gt,Q),t.add(Rt);const Dt=new E(new ht(.66,gt+.06,.7),B);Dt.position.y=-(gt+.06)/2+.02,Rt.add(Dt);const ie=new E(new ht(.64,.16,.6),L);ie.position.set(0,.3,.02),Rt.add(ie);const Gt=new E(new ht(.64,.62,.13),F);Gt.position.set(0,.6,-.24),Gt.rotation.x=-.14,Rt.add(Gt);const he=new E(new ht(.5,.16,.14),L);he.position.set(0,.92,-.28),he.rotation.x=-.14,Rt.add(he);for(const ge of[-1,1]){const ce=new E(new ht(.09,.12,.58),B);ce.position.set(ge*.365,.44,0),Rt.add(ce)}if(Z.has(`${Mt}-${Tt>0?1:0}-${Xt}`)){const ge=new E(new qn(.16,.22,3,10),W);ge.position.set(0,.62,-.06),ge.scale.set(1,1,.7),Rt.add(ge);const ce=new E(new Wt(.095,12,10),lt);ce.position.set(0,.94,-.08),Rt.add(ce);const T=new E(new Wt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),fe(2759700));T.position.set(0,.95,-.09),Rt.add(T);for(const ut of[-1,1]){const tt=new E(new qn(.075,.22,3,8),W);tt.position.set(ut*.1,.4,.2),tt.rotation.x=Math.PI*.42,Rt.add(tt)}}}}else if(o){h.material=new _e({map:r?Ax():s?Tx():Ex(),roughness:1});const L=fe(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(q=>{[-1,1].forEach(N=>{const Z=q.z0-q.z1,W=new E(new ht(.4,l,Z),L);if(W.position.set(N*q.x,l/2,(q.z0+q.z1)/2),t.add(W),q.x>a/2-2.5){const lt=new E(new ht(.1,.5,Z-.4),fe(r?9187130:s?3108730:12077119));lt.position.set(N*(q.x-.24),2.9,(q.z0+q.z1)/2),t.add(lt)}})});const B=new E(new ht(a,l,.4),L);if(B.position.set(0,l/2,-c/2-.1),t.add(B),n){const q=new Jt;q.position.set(-3.1,0,7.5);const N=new E(new ht(2.6,2.5,2.2),fe(15786696));N.position.y=1.25,q.add(N);for(let Xt=0;Xt<5;Xt++){const Qt=new E(new ht(.5,2.5,2.22),fe(Xt%2?12077119:15786696));Qt.position.set(-1.04+Xt*.52,1.25,0),q.add(Qt)}const Z=new E(new ht(2.8,.14,2.4),fe(15258798));Z.position.y=1.05,q.add(Z);const W=new E(new ht(2.9,.12,1.1),fe(12077119));W.position.set(0,2.7,1.5),W.rotation.x=-.22,q.add(W),t.add(q);const lt=new Jt;lt.position.set(3.2,0,5.5);const Mt=new E(new ht(1.8,.1,.5),fe(9071172));Mt.position.y=.45,lt.add(Mt);const Tt=new E(new ht(1.8,.45,.1),fe(9071172));Tt.position.set(0,.75,-.2),lt.add(Tt),[-.7,.7].forEach(Xt=>{const Qt=new E(new ht(.12,.45,.42),fe(7032625));Qt.position.set(Xt,.22,0),lt.add(Qt)}),t.add(lt)}(s||r)&&([-2.6,2.6].forEach((q,N)=>{const Z=new Jt;Z.position.set(q,0,r?N?.4:3.8:N?4.6:8.4);const W=new E(new xt(.72,.72,.08,20),fe(15127472));W.position.y=.74,Z.add(W);const lt=new E(new xt(.07,.09,.74,8),fe(4864556));lt.position.y=.37,Z.add(lt);const Mt=new E(new xt(.34,.34,.06,12),fe(3812900));Mt.position.y=.03,Z.add(Mt),[-1,1].forEach(Tt=>{const Xt=new E(new ht(.5,.06,.5),fe(9071172));Xt.position.set(Tt*.95,.46,0),Z.add(Xt);const Qt=new E(new ht(.06,.5,.5),fe(9071172));Qt.position.set(Tt*1.18,.72,0),Z.add(Qt);const Q=new E(new ht(.44,.44,.06),fe(7032625));Q.position.set(Tt*.95,.22,0),Z.add(Q)}),t.add(Z)}),[-1,1].forEach(q=>{const N=new E(new xt(.42,.32,.7,10),fe(11037002));N.position.set(q*(a/2-1.6),.35,2.2),t.add(N);const Z=new E(new Wt(.55,10,8),fe(4156218));Z.position.set(q*(a/2-1.6),1.05,2.2),t.add(Z)})),[8,1,-6].forEach(q=>{[-1,1].forEach(N=>{const Z=new E(new xt(.07,.09,3.2,8),fe(3813414));Z.position.set(N*(a/2-.9),1.6,q),t.add(Z);const W=new E(new Wt(.16,10,8),fe(16767392,{emissive:16757575,emissiveIntensity:1.4}));W.position.set(N*(a/2-.9),3.3,q),t.add(W);const lt=new Nn(16760954,5,11,2);lt.position.set(N*(a/2-.9),3.2,q),t.add(lt)})})}else if(e==="gallery"){for(let L=0;L<4;L++){const F=new E(new ht(1.6,1.1,1.6),fe(15128248));F.position.set(-3.9+L*2.6,.55,-4.6),t.add(F);const B=new E(new ht(1.2,1.2,1.2),fe(10475240,{transparent:!0,opacity:.35,roughness:.1}));B.position.set(-3.9+L*2.6,1.8,-4.6),t.add(B);const q=new E(new Ma(.32,0),fe(16767370,{emissive:6967840}));q.position.set(-3.9+L*2.6,1.8,-4.6),t.add(q)}[-1,1].forEach(L=>{const F=new E(new xt(.5,.55,l,10),fe(15128248));F.position.set(L*(a/2-.8),l/2,2),t.add(F)})}else{const L=new E(new xt(1.4,1.4,.15,16),fe(15128248));L.position.set(0,.9,-4.5),t.add(L);const F=new E(new xt(.16,.16,.9,8),fe(7034176));F.position.set(0,.45,-4.5),t.add(F);const B=new E(new ht(5,2.4,.5),fe(9136970));B.position.set(-5,1.2,-c/2+.5),t.add(B);const q=new E(new zi(2.4,20),fe(14048384));q.rotation.x=-Math.PI/2,q.position.set(0,.02,-2.5),t.add(q)}const x=new Jt;x.position.set(o?-2.7:0,0,o?-c/2+3.4:-c/2+1.7);const y=new E(new An(o?.9:1.2,o?.07:.09,8,24),fe(16767370,{emissive:16767370,emissiveIntensity:o?.5:1.2}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y);const b=new E(new zi(o?.55:.75,20),fe(16767370,{emissive:16757575,emissiveIntensity:o?.35:.9}));b.rotation.x=-Math.PI/2,b.position.y=.03,x.add(b);const I=new Nn(16763274,n?2.5:5,6,2);if(I.position.set(0,1.2,0),x.add(I),o){const L=new E(new xt(.02,.02,2.2,6),fe(2761504));L.position.y=l-1.1,x.add(L);const F=new E(new $n(.5,.42,12,1,!0),fe(9071162,{side:fn}));F.position.y=l-2.3,x.add(F);const B=new E(new Wt(.15,10,8),fe(16769968,{emissive:16760944,emissiveIntensity:1.6}));B.position.y=l-2.45,x.add(B)}t.add(x);const P=new ql(16770756,4864564,1.25);t.add(P);const R=new Nn(16763274,15,o?22:20,2);if(R.position.set(0,l-.6,o?6:1),t.add(R),!o){const L=new Nn(16765600,12,16,2);L.position.set(0,l-1.4,c/2-3.2),t.add(L)}const O=new Nn(11059455,40,20,2);O.position.set(0,3,-c/2+1.4),t.add(O);const j=new Nn(16752320,24,18,2);j.position.set(-5,2.6,-4),t.add(j);let _=0;const w=L=>{_+=L,b.scale.setScalar(1+Math.sin(_*2.2)*.08),y.scale.setScalar(1+Math.sin(_*3)*.04),I.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:x.position.x,z:x.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:w}}const ia=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],so=ia.length;let Xo=null;function xu(){if(Xo)return Xo;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Xo=new rn(i),Xo}function Pi(i,t={}){return new _e({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function Px(i,t){const e=new Jt,n=Pi(t),s=Pi(new re(t).multiplyScalar(.62).getHex());if(i==="lantern"){const r=Pi(1781611),o=Pi(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new E(new xt(.12,.14,.3,8),o);a.position.y=.2,e.add(a);const c=new E(new Wt(.055,8,6),Pi(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new E(new ht(.014,.3,.014),r);v.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(v)}const l=new E(new $n(.15,.1,8),r);l.position.y=.4,e.add(l);const d=new E(new Wt(.03,8,6),r);d.position.y=.47,e.add(d);const h=new E(new xt(.16,.17,.04,8),r);h.position.y=.03,e.add(h);const u=new E(new An(.05,.012,6,12),r);u.position.y=.53,e.add(u)}else if(i==="tea"){const r=new E(new xt(.085,.058,.16,14),n);r.position.y=.1,e.add(r);const o=new E(new xt(.078,.078,.06,14),Pi(8004624));o.position.y=.12,e.add(o);const a=new E(new xt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const r=new E(new xt(.125,.15,.17,14),n);r.position.y=.085,e.add(r);const o=new E(new xt(.125,.125,.012,14),s);o.position.y=.175,e.add(o);const a=new E(new xt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new E(new Wt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const r=new E(new xt(.11,.11,.5,14),n);r.rotation.z=Math.PI/2,r.position.y=.11,e.add(r),[-.25,.25].forEach(o=>{const a=new E(new xt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(o,.11,0),e.add(a)})}else if(i==="ball"){const r=new E(new Wt(.19,18,14),n);r.position.y=.19,e.add(r);const o=Pi(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new E(new Ma(.072,0),o),u=new U(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const r=new E(new qn(.085,.14,4,10),n);r.position.y=.2,e.add(r);const o=new E(new Wt(.078,12,10),n);o.position.y=.36,e.add(o),[-1,1].forEach(l=>{const d=new E(new $n(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new E(new An(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new E(new ht(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const r=new E(new xt(.05,.05,.4,14),n);r.rotation.z=Math.PI/2,r.position.y=.16,e.add(r),[-.2,.2].forEach(o=>{const a=new E(new xt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(o,.16,0),e.add(a)})}else if(i==="clock"){const r=new E(new xt(.13,.13,.09,18),n);r.rotation.x=Math.PI/2,r.position.y=.18,e.add(r);const o=new E(new zi(.105,20),Pi(16250086));o.position.set(0,.18,.048),e.add(o),[-1,1].forEach(a=>{const c=new E(new Wt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new E(new xt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const r=new E(new xt(.28,.28,.012,16,1,!1,-.5,1),n);r.rotation.x=Math.PI/2,r.position.y=.24,e.add(r);for(let o=0;o<5;o++){const a=new E(new ht(.008,.27,.008),s),c=-.5+o/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const r=new E(new Wt(.17,18,14),n);r.position.y=.19,e.add(r);const o=new E(new An(.17,.013,6,18),s);o.position.y=.19,o.rotation.x=Math.PI/2,e.add(o)}else if(i==="drum"){const r=new E(new xt(.16,.16,.2,16),n);r.position.y=.16,e.add(r);const o=new E(new xt(.155,.155,.012,16),Pi(16250086));o.position.y=.265,e.add(o);const a=new E(new An(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(o=>{const a=new E(new xt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,o),e.add(a)});const r=new E(new xt(.05,.05,.08,12),s);r.rotation.x=Math.PI/2,r.position.y=.22,e.add(r);for(let o=0;o<3;o++){const a=new E(new ht(.3,.03,.012),s);a.position.y=.22,a.rotation.z=o/3*Math.PI,e.add(a)}}return e}let ns=null;function Ix(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;ns=ns||new t,ns.state==="suspended"&&ns.resume();const e=ns.currentTime;[880,1320].forEach((n,s)=>{const r=ns.createOscillator(),o=ns.createGain();r.type="sine",r.frequency.value=n*(1+i%12*.015);const a=e+s*.07;o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(.16,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+.34),r.connect(o),o.connect(ns.destination),r.start(a),r.stop(a+.36)})}catch{}}function Lx({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let r=0,o=!1;function a(v,p,m,x,y){const b=new Jt;b.position.set(p,m,x);const I=Px(v.kind,v.color);I.scale.setScalar(.75),b.add(I);const P=[];I.traverse(j=>{j.isMesh&&j.material&&j.material.emissiveIntensity!==void 0&&P.push(j.material)});const R=new Yh(new Ml({map:xu(),color:v.color,transparent:!0,blending:pr,depthWrite:!1,opacity:.32}));R.scale.setScalar(.8),R.position.y=.18,b.add(R),y.add(b);const O={def:v,group:b,glow:R,mats:P,baseY:m,phase:Math.random()*6.28,scene:y};return n.push(O),O}function c(v){v.scene.remove(v.group),v.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(v);p>=0&&n.splice(p,1)}function l(v,p,m){const x=[];for(let y=0;y<14;y++){const b=new Yh(new Ml({map:xu(),color:m,transparent:!0,blending:pr,depthWrite:!1,opacity:1})),I=Math.random()*Math.PI*2,P=.6+Math.random()*1.4;b.position.copy(p),b.scale.setScalar(.14+Math.random()*.1),b.userData.v=new U(Math.cos(I)*(.6+Math.random()),P,Math.sin(I)*(.6+Math.random())),v.add(b),x.push(b)}s.push({sprites:x,life:0})}function d(v){const p=v.group.position.clone();p.y+=.25;const m=v.scene,x=v.def.color;c(v),l(m,p,x),Ix(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=so&&!o&&(o=!0,t&&t())}function h(v,p){ia.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const x=p.places.get(m.street.near);if(!x)return;const y=x.entrance.x-x.center.x,b=x.entrance.z-x.center.z,I=Math.hypot(y,b)||1,P=y/I,R=b/I,O=x.entrance.x+P*2.6-R*m.street.side*3.4,j=x.entrance.z+R*2.6+P*m.street.side*3.4,_=(p.heightAt(O,j)||0)+.78;a(m,O,_,j,v)})}function u(v,p){ia.filter(m=>m.place===v).forEach(m=>{if(e.has(m.id)||n.some(I=>I.def.id===m.id))return;const x=p.bounds,y=m.side*Math.max(1.2,x.maxX-1.9),b=x.minZ+m.depth*(x.maxZ-x.minZ);a(m,y,.78,b,p.scene)})}function f(v,p,m){r+=v;for(let x=n.length-1;x>=0;x--){const y=n[x];if(!(y.scene===m))continue;y.group.position.y=y.baseY+Math.sin(r*1.7+y.phase)*.07,y.group.rotation.y+=v*.9;const I=.55+.45*Math.sin(r*2.4+y.phase);y.glow.scale.setScalar(.72+I*.3),y.glow.material.opacity=.22+I*.22;for(const O of y.mats)O.emissiveIntensity=.34+I*.42;const P=y.group.position.x-p.x,R=y.group.position.z-p.z;P*P+R*R<1.15*1.15&&d(y)}for(let x=s.length-1;x>=0;x--){const y=s[x];y.life+=v;const b=y.life/.85;for(const I of y.sprites)I.position.addScaledVector(I.userData.v,v),I.userData.v.y-=v*2.2,I.material.opacity=Math.max(0,1-b);if(b>=1){for(const I of y.sprites)I.parent&&I.parent.remove(I),I.material.dispose();s.splice(x,1)}}}function g(v){e.clear(),(v||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);o=e.size>=so}return{addStreet:h,addInterior:u,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return ia},live:n}}function Dx(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const r=Math.random()*256,o=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,r,o,1.5+Math.random()*1.5)}const n=new rn(i);return n.colorSpace=we,n.wrapS=n.wrapT=Ye,n.repeat.set(18,18),n}function Ux(){const i=new Jt,t=new _e({color:7031342,roughness:.85}),e=new _e({color:14272676,roughness:.8}),n=new _e({color:15918797,roughness:.95,side:fn,emissive:16767392,emissiveIntensity:.12}),s=new E(new ht(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new E(new $n(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const r=new E(new ht(1.9,.08,5),e);r.position.y=.52,i.add(r),[-1,1].forEach(f=>{const g=new E(new ht(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const o=new E(new xt(.06,.08,6.4,8),t);o.position.set(0,3.6,-.6),i.add(o);const a=new E(new xt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new E(new Mn,n),l=new Mn;l.setAttribute("position",new Ke([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new E(new Wt(.14,10,8),new _e({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new E(new xt(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new Nn(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function Nx({scene:i,dockX:t,groundHeight:e=0}){const n=new E(new Fe(300,340),new _e({map:Dx(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new _e({color:12428926,roughness:1}),r=new E(new ht(4,1.1,60),s);r.position.set(t-2,e-.2,0),i.add(r);const o=new _e({color:8018490,roughness:.95}),a=new E(new ht(14,.25,3.2),o);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(p=>{const m=new E(new xt(.13,.13,1.6,7),o);m.position.set(t+1.5+v*4,e+.1,p*1.5),i.add(m)});const c=Ux();c.visible=!1,i.add(c);const l=new lf([new U(t+8,0,0),new U(t+26,0,6),new U(t+48,0,-18),new U(t+40,0,-52),new U(t+10,0,-46),new U(t+2,0,-8),new U(t+8,0,0)]);let d=0,h=!1;const u=42,f=new U,g=new U;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(v,p,m){if(!h)return null;d=Math.min(1,d+v/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const x=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=x,c.rotation.z=Math.sin(performance.now()/1400)*.012;const y=new U(Math.sin(x),0,Math.cos(x)),b=c.position.y+.56;return p.position.set(f.x+y.x*.6,b,f.z+y.z*.6),p.rotation.y=x,m&&(m.position.set(f.x-y.x*1.1+y.z*.5,b,f.z-y.z*1.1-y.x*.5),m.rotation.y=x),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const $e=i=>document.getElementById(i),xf="emyworld3d.save.v1",Ni=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),oe={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let $r=!1;const wr=$e("game"),wi=new av({canvas:wr,antialias:!0,powerPreference:"high-performance"});wi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));wi.setSize(window.innerWidth,window.innerHeight);wi.outputColorSpace=we;wi.toneMapping=Cu;wi.toneMappingExposure=1.12;wi.shadowMap.enabled=!0;wi.shadowMap.type=Au;const Yn=new Fn(58,window.innerWidth/window.innerHeight,.1,500),Xe=new kl;Xe.background=new re(16238224);Xe.fog=new co(16238224,110,420);const to=new U(-.62,.3,-.72).normalize(),yf=new E(new Wt(320,32,20),new xi({side:On,depthWrite:!1,uniforms:{top:{value:new re(3878758)},mid:{value:new re(13197662)},low:{value:new re(16758906)},bot:{value:new re(16769200)},sunDir:{value:to}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Xe.add(yf);const fa=new E(new zi(7,32),new Ve({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),pa=new E(new zi(15,32),new Ve({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:pr}));fa.renderOrder=-2;pa.renderOrder=-3;Xe.add(pa);Xe.add(fa);const Fx=new ql(16769725,11044703,1.75);Xe.add(Fx);const Cn=new $l(16761466,2.4);Cn.position.copy(to).multiplyScalar(90);Cn.castShadow=!0;Cn.shadow.mapSize.set(1024,1024);Cn.shadow.camera.left=-42;Cn.shadow.camera.right=42;Cn.shadow.camera.top=42;Cn.shadow.camera.bottom=-42;Cn.shadow.camera.near=1;Cn.shadow.camera.far=220;Cn.shadow.bias=-8e-4;Cn.shadow.normalBias=.04;Xe.add(Cn);Xe.add(Cn.target);const Mf=new $l(10467040,.5);Mf.position.set(30,18,40);Xe.add(Mf);const wf=new $l(16760970,.95);wf.position.set(34,26,88);Xe.add(wf);const Sl=new Jt,Ox=new Ve({color:8215122,fog:!0}),yu=new Ve({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,r=new E(new ht(s,n,s),i%3===0?yu:Ox);if(r.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),r.rotation.y=-t,Sl.add(r),i%7===0){const o=new E(new xt(.9,1.5,n+14,8),yu);o.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Sl.add(o)}}Xe.add(Sl);const tn=mx(Xe),Os=Lx({onPick:(i,t)=>{oe.found.push(i.id),us(),Kn(),ki(`وجدت ${i.name} — ${Ni(t)} من ${Ni(so)}`,3e3)},onAllFound:()=>{oe.unlockedRide=!0,Kn(),ki("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Ql(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Ql(Xe);await Promise.race([tn.ready,new Promise(i=>setTimeout(i,5e3))]);Os.addStreet(Xe,tn);let bl=-1/0;tn.places.forEach(i=>{bl=Math.max(bl,i.center.x)});const ro=Nx({scene:Xe,dockX:bl+18}),Ut=vf({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ye=vf({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Xe.add(Ut.root);Xe.add(ye.root);Ql(Ut.root);Ql(ye.root);const ma=Math.PI/2,gi=new U(-20,.06,0);Ut.root.position.copy(gi);Ut.root.rotation.y=ma;ye.root.position.set(gi.x+1.2,.12,gi.z+1.6);const Ls=new Jt,Ta=new E(new An(1.6,.1,8,30),new Ve({color:16767370,transparent:!0,opacity:.95}));Ta.rotation.x=-Math.PI/2;Ta.position.y=.16;const td=new E(new xt(.8,.8,8,14,1,!0),new Ve({color:16767370,transparent:!0,opacity:.14,side:fn,depthWrite:!1}));td.position.y=4;Ls.add(Ta,td);Xe.add(Ls);const Me={yaw:ma+Math.PI,pitch:.33,dist:10.5},sn=new U(gi.x,1.2,gi.z);let Sf=-10,ur="third";const ai=new URLSearchParams(location.search);if(ai.has("px")){const i=parseFloat(ai.get("px")),t=parseFloat(ai.get("pz")),e=tn.heightAt(i,t);Ut.root.position.set(i,e,t),ye.root.position.set(i+1.3,e,t+1.7),Me.yaw=parseFloat(ai.get("yaw")||"0"),Me.pitch=parseFloat(ai.get("pitch")||"0.33"),Me.dist=parseFloat(ai.get("dist")||"10.5"),sn.set(i,1.2,t),ai.has("pyaw")&&(Ut.root.rotation.y=parseFloat(ai.get("pyaw")))}const Mu=ai.has("pyaw")?parseFloat(ai.get("pyaw")):null;function Ic(i){for(const t of tn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}function Bx(i){if(ur==="first"){const o=Ut.root.position.clone();o.y+=1.62;const a=new U(Math.sin(Ut.root.rotation.y),0,Math.cos(Ut.root.rotation.y));o.addScaledVector(a,.14),Yn.position.copy(o);const c=new U(-Math.sin(Me.yaw)*Math.cos(Me.pitch),-Math.sin(Me.pitch),-Math.cos(Me.yaw)*Math.cos(Me.pitch));Yn.lookAt(o.clone().add(c)),Ut.root.visible=!1;return}Ut.root.visible=!0;const t=(tn.interiors||[]).find(o=>sn.x>o.minX&&sn.x<o.maxX&&sn.z>o.minZ&&sn.z<o.maxZ),e=t?Math.min(Me.dist,4.4):Me.dist,n=new U(Math.sin(Me.yaw)*Math.cos(Me.pitch),Math.sin(Me.pitch),Math.cos(Me.yaw)*Math.cos(Me.pitch)).multiplyScalar(e);let s=sn.clone().add(n);if(Ns==="street"){const o=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=sn.clone().add(o.clone().multiplyScalar(e*c));if(Ic(l))break;a=l}a?s=a:(s=sn.clone().add(o.clone().multiplyScalar(e*.22)),s.y=sn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Ui.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Ui.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Ns==="interior"&&ui){const o=ui.bounds,a=Ui.clamp(s.x,o.minX+.4,o.maxX-.4),c=Ui.clamp(s.z,o.minZ+.4,o.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(Ic(s)){const o=s.clone().sub(sn),a=o.length();if(a>.001){o.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=sn.clone().add(o.clone().multiplyScalar(c));if(!Ic(l)){s=l;break}}}}const r=1-Math.pow(.0015,i);Yn.position.lerp(s,r),Yn.lookAt(sn)}const Oi={x:0,y:0,active:!1},ci=new Set,fr=$e("joyBase"),zx=$e("joyKnob");let ga=null,El={x:0,y:0};const qr=46;function bf(i,t){zx.style.transform=`translate(${i}px, ${t}px)`}fr.addEventListener("pointerdown",i=>{ga=i.pointerId;const t=fr.getBoundingClientRect();El={x:t.left+t.width/2,y:t.top+t.height/2},fr.setPointerCapture(i.pointerId),Tf(i),i.preventDefault()});fr.addEventListener("pointermove",i=>{i.pointerId===ga&&Tf(i)});function Ef(i){i.pointerId===ga&&(ga=null,Oi.x=0,Oi.y=0,Oi.active=!1,bf(0,0))}fr.addEventListener("pointerup",Ef);fr.addEventListener("pointercancel",Ef);function Tf(i){let t=i.clientX-El.x,e=i.clientY-El.y;const n=Math.hypot(t,e);n>qr&&(t=t/n*qr,e=e/n*qr),bf(t,e),Oi.x=t/qr,Oi.y=-e/qr,Oi.active=!0}let oo=null,sa={x:0,y:0};wr.addEventListener("pointerdown",i=>{oo=i.pointerId,sa={x:i.clientX,y:i.clientY},wr.setPointerCapture(i.pointerId)});wr.addEventListener("pointermove",i=>{if(i.pointerId!==oo)return;const t=i.clientX-sa.x,e=i.clientY-sa.y;sa={x:i.clientX,y:i.clientY},Me.yaw-=t*.006,Me.pitch=Ui.clamp(Me.pitch+e*.004,.08,1),Sf=performance.now()/1e3});wr.addEventListener("pointerup",i=>{i.pointerId===oo&&(oo=null)});wr.addEventListener("pointercancel",()=>{oo=null});window.addEventListener("keydown",i=>ci.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>ci.delete(i.key.toLowerCase()));function kx(i,t,e){for(const n of e){const s=n.minX-t,r=n.maxX+t,o=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<r&&i.z>o&&i.z<a){const c=i.x-s,l=r-i.x,d=i.z-o,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=r:u===d?i.z=o:i.z=a}}}let wu=null;function ki(i,t=3600){const e=$e("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(wu),wu=setTimeout(()=>e.classList.add("hidden"),t)}function us(){$e("coins").textContent=Ni(oe.coins),$e("stops").textContent=`محطة ${Ni(oe.stopsDone)} / ١٣`;const i=oe.love>=15?3:oe.love>=10?2:oe.love>=5?1:0;$e("love").textContent=`القرب: ${mi.loveTiers[i]}`,$e("found").textContent=`${Ni(oe.found.length)} / ${Ni(so)}`}function ls(i,t){const e=$e("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Kn(){if($r)try{localStorage.setItem(xf,JSON.stringify({v:1,coins:oe.coins,love:oe.love,stopsDone:oe.stopsDone,visited:oe.visited,found:oe.found,x:Ut.root.position.x,z:Ut.root.position.z,inside:oe.inside,cam:ur,introSeen:oe.introSeen,savedAt:Date.now()}))}catch{}}function Hx(){try{const i=localStorage.getItem(xf);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function Vx(i){oe.coins=i.coins||0,oe.love=i.love||0,oe.stopsDone=i.stopsDone||0,oe.visited=Array.isArray(i.visited)?i.visited.slice():[],oe.found=Array.isArray(i.found)?i.found.slice():[],Os.setFound(oe.found),oe.introSeen=!!i.introSeen,i.cam&&Rf(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Ut.root.position.set(i.x,tn.heightAt(i.x,i.z),i.z),ye.root.position.set(i.x+1.2,tn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),sn.set(i.x,1.2,i.z)),us(),i.inside&&Jl(i.inside)&&nd(i.inside,!0)}function Gx(){oe.coins=0,oe.love=0,oe.stopsDone=0,oe.visited=[],oe.found=[],Os.setFound([]),Ut.root.position.copy(gi),ye.root.position.set(gi.x+1.2,.12,gi.z+1.6),sn.set(gi.x,1.2,gi.z),Ut.root.rotation.y=ma,Me.yaw=ma+Math.PI,us()}function Su({title:i,lines:t=[],buttons:e=[]}){$e("ovTitle").textContent=i;const n=$e("ovLines");n.innerHTML="",t.forEach(r=>{const o=document.createElement("p");o.className="line",o.textContent=r,n.appendChild(o)});const s=$e("ovButtons");s.innerHTML="",e.forEach(r=>{const o=document.createElement("button");o.className=r.cls||"primary",o.textContent=r.label,o.onclick=r.onClick,s.appendChild(o)}),$e("overlay").classList.remove("hidden")}function qo(){$e("overlay").classList.add("hidden")}function Wx(){const i=$e("placesList");i.innerHTML="";let t=null,e=null;if(oe.inside)t=oe.inside,e="in";else{let s=1/0;cs.forEach(r=>{const o=tn.places.get(r.id);if(!o)return;const a=Math.hypot(o.entrance.x-Ut.root.position.x,o.entrance.z-Ut.root.position.z);a<s&&(s=a,t=r.id)}),e=s<3?"in":"near"}let n=null;if(cs.forEach(s=>{const r=s.id===t,o=document.createElement("button");o.className="place-item"+(oe.visited.includes(s.id)?" done":"")+(r?e==="in"?" here":" near":""),r&&(n=o);const a=document.createElement("span");if(a.textContent=s.name,r){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Ni(s.tour):"•",o.appendChild(a),o.appendChild(c),o.onclick=()=>{$e("placesPanel").classList.add("hidden"),oe.inside&&Aa(!0);const l=tn.places.get(s.id);Ut.root.position.set(l.entrance.x,tn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ye.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),sn.set(l.entrance.x,1.2,l.entrance.z),ed(l,l.entrance.x,l.entrance.z),ki(s.blurb,5200),Kn()},i.appendChild(o)}),n){const s=i.getBoundingClientRect(),r=n.getBoundingClientRect();(r.top<s.top||r.bottom>s.bottom)&&(i.scrollTop+=r.top-s.top-i.clientHeight/2+r.height/2)}}$e("placesBtn").onclick=()=>{$e("placesPanel").classList.remove("hidden"),Wx()};$e("closePlaces").onclick=()=>$e("placesPanel").classList.add("hidden");const Lc=new Map;let ui=null,Ns="street";function ed(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Ut.root.rotation.y=Math.atan2(n,s),Me.yaw=Math.atan2(-n,-s))}function nd(i,t=!1){const e=Jl(i);if(!e)return;if(!Lc.has(i)){const s=Cx(e);Os.addInterior(i,s),Lc.set(i,s)}const n=Lc.get(i);ui=n,Ns="interior",oe.inside=i,Xe.remove(Ut.root),Xe.remove(ye.root),Xe.remove(Ls),n.scene.add(Ut.root),n.scene.add(ye.root),Ut.root.position.set(0,0,1.6),Ut.root.rotation.y=Math.PI,ye.root.position.set(1.7,0,2.7),sn.set(0,1.6,1.6),Me.dist=n.camDist||11,Me.yaw=0,Me.pitch=.33,$e("exitBtn").classList.remove("hidden"),ls(null),t||ki(e.blurb,4200),Kn()}function Aa(i=!1){const t=oe.inside;if(!t)return;const e=tn.places.get(t);ui.scene.remove(Ut.root),ui.scene.remove(ye.root),Xe.add(Ut.root),Xe.add(ye.root),Xe.add(Ls),Ut.root.position.set(e.entrance.x,tn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ye.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),sn.set(e.entrance.x,1.2,e.entrance.z),ed(e,e.entrance.x,e.entrance.z+2.2),Me.dist=11,Ns="street",oe.inside=null,ui=null,$e("exitBtn").classList.add("hidden"),ls(null),i||Kn()}$e("exitBtn").onclick=()=>Aa(!1);function Af(){ro.active||(Ns==="interior"&&Aa(!0),ro.start(),Me.yaw=-Math.PI/2,Me.pitch=.26,Me.dist=9.5,ki("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function Xx(){const i=tn.places.get("nile");i&&(Ut.root.position.set(i.entrance.x,tn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ye.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),sn.set(i.entrance.x,1.2,i.entrance.z),ed(i,i.entrance.x,i.entrance.z+2.2),Me.dist=11,ki("وصلنا المرسى تاني",3600),Kn())}function Rf(i,t){ur=i==="first"?"first":"third",Ut.root.visible=ur==="third",$e("camBtn").textContent=ur==="third"?"أول شخص":"خلف الشخص",t||Kn()}$e("camBtn").onclick=()=>Rf(ur==="third"?"first":"third",!1);function qx(){return Kv.find(i=>!oe.visited.includes(i.id))||null}function Yx(i){if(oe.visited.includes(i.id))return;oe.visited.push(i.id),oe.stopsDone=oe.visited.length,oe.coins+=5,us();const t=13-oe.stopsDone;ki(`محطة ${Ni(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Ni(t)}`:" · خلصت الجولة!"}`,4200),Kn()}const ss=new U;let bu=0,Yo=0,Dc=0;function Cf(){let i=Oi.x,t=Oi.y,e=Math.hypot(i,t);return e<.12&&(i=(ci.has("d")||ci.has("arrowright")?1:0)-(ci.has("a")||ci.has("arrowleft")?1:0),t=(ci.has("w")||ci.has("arrowup")?1:0)-(ci.has("s")||ci.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function _a(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Tl(i,t,e,n,s,r){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,kx(i.root.position,.34,s),i.root.position.y=r(i.root.position.x,i.root.position.z);const o=Math.atan2(t.x,t.z);i.root.rotation.y=_a(i.root.rotation.y,o,Math.min(1,n*12))}function $x(i){const{ix:t,iy:e,mag:n}=Cf(),s=n>.12;let r=!1;if(s){const l=t/n,d=e/n,h=new U(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),u=new U(Math.cos(Me.yaw),0,-Math.sin(Me.yaw));ss.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),r=n>.86||ci.has("shift");const f=r?5.2:2.3;Tl(Ut,ss,f,i,tn.colliders,tn.heightAt),Ut.play(r?"run":"walk"),Ut.mixer.timeScale=Ui.clamp(f/(r?3.23:1.6),.7,1.9),Dc+=f*i,performance.now()/1e3-Sf>1.1&&(Me.yaw=_a(Me.yaw,Ut.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new U(-ss.x,0,-ss.z).multiplyScalar(1.5),v=new U(ss.z,0,-ss.x).multiplyScalar(.7),p=Ut.root.position.clone().add(g).add(v),m=p.clone().sub(ye.root.position);m.y=0;const x=m.length();if(x>14)ye.root.position.set(p.x,Ut.root.position.y,p.z),ye.play("idle");else if(x>.35){const y=m.normalize(),b=Math.min(f*1.15,6.2);Tl(ye,y,b,i,tn.colliders,tn.heightAt),ye.play(r?"run":"walk"),ye.mixer.timeScale=ye.current==="run"?1.05:.95+Math.min(n,1)*.35}else ye.play("idle"),ye.root.rotation.y=_a(ye.root.rotation.y,Ut.root.rotation.y,Math.min(1,i*4));Yo+=i,Yo>17&&(Yo=0,ki(mi.emyLines[bu%mi.emyLines.length],4200),bu+=1)}else{if(Ut.play("idle"),ye.play("idle"),ye.root.position.distanceTo(Ut.root.position)>8){const d=-Math.sin(Ut.root.rotation.y)*1.6,h=-Math.cos(Ut.root.rotation.y)*1.6;ye.root.position.set(Ut.root.position.x+d,Ut.root.position.y,Ut.root.position.z+h),ye.root.rotation.y=Ut.root.rotation.y,ye.play("idle")}Yo=0}sn.lerp(new U(Ut.root.position.x,Ut.root.position.y+1.25,Ut.root.position.z),Math.min(1,i*8));const o=qx();if(o){const l=tn.places.get(o.id);Ls.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(Dc*1.6)*.06;Ta.scale.setScalar(d),td.material.opacity=.1+Math.sin(Dc*1.6)*.03,Ls.visible=!0}else Ls.visible=!1;let a=null,c=1e9;for(const l of cs){const d=tn.places.get(l.id),h=Math.hypot(d.entrance.x-Ut.root.position.x,d.entrance.z-Ut.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&Yx(a.place),a.place.id==="villa"?ls(null):ls(a.place.enterLabel,()=>nd(a.place.id))):ls(null),Os.update(i,Ut.root.position,Xe),tn.update(i)}function Kx(i){const{ix:t,iy:e,mag:n}=Cf();if(n>.12){const c=t/n,l=e/n,d=new U(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),h=new U(Math.cos(Me.yaw),0,-Math.sin(Me.yaw));ss.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=Ut.root.position.clone();Tl(Ut,ss,u,i,[],()=>0);const g=ui.bounds;Ut.root.position.x=Ui.clamp(Ut.root.position.x,g.minX,g.maxX),Ut.root.position.z=Ui.clamp(Ut.root.position.z,g.minZ,g.maxZ-1.6),Ut.play("walk"),Ut.mixer.timeScale=Ui.clamp(u/1.6,.7,1.9);const v=f.clone().sub(ye.root.position);if(v.y=0,v.length()>.5){const p=v.normalize();ye.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),ye.root.rotation.y=_a(ye.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ye.play("walk")}else ye.play("idle")}else Ut.play("idle"),ye.play("idle");sn.lerp(new U(Ut.root.position.x,Ut.root.position.y+1.15,Ut.root.position.z),Math.min(1,i*8));const r=ui.hotspot,o=Math.hypot(Ut.root.position.x-r.x,Ut.root.position.z-r.z),a=Jl(oe.inside);o<r.r+.8?oe.inside==="nile"&&oe.found.length>=so?ls("اركب الفلوكة",()=>Af()):ls(a.hotspotLabel,()=>{oe.coins+=2,oe.love+=1,us(),ki(`${a.hotspotLabel} — +٢ عملة`,3200),Kn()}):ls(mi.exit,()=>Aa(!1)),Os.update(i,Ut.root.position,ui.scene),ui.update(i)}const Zx=new Nv;let Eu=!1;function Pf(){const i=Math.min(Zx.getDelta(),.05);if(ro.active){const e=ro.update(i,Ut.root,ye.root);sn.lerp(new U(Ut.root.position.x,Ut.root.position.y+1.15,Ut.root.position.z),Math.min(1,i*8)),Ut.play("idle"),ye.play("idle"),e&&e.done&&Xx()}else Ns==="street"?$x(i):Kx(i);Mu!==null&&(Ut.root.rotation.y=Mu),Bx(i),Ut.mixer.update(i),ye.mixer.update(i);const t=Ut.root.position;Cn.position.copy(t).addScaledVector(to,90),Cn.target.position.copy(t),Cn.target.updateMatrixWorld(),yf.position.copy(Yn.position),pa.position.copy(Yn.position).addScaledVector(to,300),fa.position.copy(Yn.position).addScaledVector(to,300),pa.lookAt(Yn.position),fa.lookAt(Yn.position),wi.render(Ns==="street"?Xe:ui.scene,Yn),Eu||(Eu=!0,$e("loading").classList.add("hidden"),Jx()),requestAnimationFrame(Pf)}function Jx(){if(ai.has("px")){qo(),oe.introSeen=!0,$r=!0,us();return}const i=Hx();i&&i.introSeen?Su({title:mi.resume,lines:[],buttons:[{label:mi.resumeYes,cls:"primary",onClick:()=>{qo(),$r=!0,Vx(i)}},{label:mi.resumeNo,cls:"ghost",onClick:()=>{qo(),Gx(),oe.introSeen=!0,$r=!0,Kn()}}]}):Su({title:mi.title,lines:mi.intro,buttons:[{label:mi.start,cls:"primary",onClick:()=>{qo(),oe.introSeen=!0,$r=!0,Kn()}}]}),us()}window.__dbg={player:Ut,emy:ye,cam:Me,camera:Yn,scene:Xe,renderer:wi,input:Oi,enterPlace:nd,collectibles:Os,ride:ro,startRide:Af,state:oe,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{Yn.aspect=window.innerWidth/window.innerHeight,Yn.updateProjectionMatrix(),wi.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Kn()});window.addEventListener("pagehide",Kn);us();Pf();
