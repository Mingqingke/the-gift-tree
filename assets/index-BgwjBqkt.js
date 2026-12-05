(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vh="169",ag=0,Ff=1,lg=2,Gp=1,Hp=2,ki=3,xr=0,dn=1,In=2,Yi=0,Xs=1,Jn=2,Bf=3,zf=4,cg=5,Gr=100,ug=101,hg=102,fg=103,dg=104,pg=200,mg=201,gg=202,_g=203,Eu=204,Au=205,vg=206,xg=207,Mg=208,yg=209,Sg=210,wg=211,Tg=212,bg=213,Eg=214,Cu=0,Ru=1,Pu=2,eo=3,Lu=4,Du=5,Iu=6,Uu=7,Vp=0,Ag=1,Cg=2,dr=0,Wp=1,Xp=2,Yp=3,Wh=4,Rg=5,qp=6,$p=7,Kp=300,no=301,io=302,Nu=303,Ou=304,hc=306,ua=1e3,Vr=1001,Fu=1002,On=1003,Pg=1004,Ua=1005,xi=1006,Tc=1007,Wr=1008,Ki=1009,Zp=1010,Jp=1011,ha=1012,Xh=1013,ns=1014,Ci=1015,qi=1016,Yh=1017,qh=1018,ro=1020,jp=35902,Qp=1021,tm=1022,yi=1023,em=1024,nm=1025,Ys=1026,so=1027,$h=1028,Kh=1029,im=1030,Zh=1031,Jh=1033,El=33776,Al=33777,Cl=33778,Rl=33779,Bu=35840,zu=35841,ku=35842,Gu=35843,Hu=36196,Vu=37492,Wu=37496,Xu=37808,Yu=37809,qu=37810,$u=37811,Ku=37812,Zu=37813,Ju=37814,ju=37815,Qu=37816,th=37817,eh=37818,nh=37819,ih=37820,rh=37821,Pl=36492,sh=36494,oh=36495,rm=36283,ah=36284,lh=36285,ch=36286,Lg=3200,Dg=3201,sm=0,Ig=1,ar="",tn="srgb",br="srgb-linear",jh="display-p3",fc="display-p3-linear",Wl="linear",Ie="srgb",Xl="rec709",Yl="p3",ds=7680,kf=519,Ug=512,Ng=513,Og=514,om=515,Fg=516,Bg=517,zg=518,kg=519,uh=35044,Gg=35048,Gf="300 es",Wi=2e3,ql=2001;class _o{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hf=1234567;const Yo=Math.PI/180,fa=180/Math.PI;function Li(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ln(r,t,e){return Math.max(t,Math.min(e,r))}function Qh(r,t){return(r%t+t)%t}function Hg(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Vg(r,t,e){return r!==t?(e-r)/(t-r):0}function qo(r,t,e){return(1-e)*r+e*t}function Wg(r,t,e,n){return qo(r,t,1-Math.exp(-e*n))}function Xg(r,t=1){return t-Math.abs(Qh(r,t*2)-t)}function Yg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function qg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function $g(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Kg(r,t){return r+Math.random()*(t-r)}function Zg(r){return r*(.5-Math.random())}function Jg(r){r!==void 0&&(Hf=r);let t=Hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jg(r){return r*Yo}function Qg(r){return r*fa}function t_(r){return(r&r-1)===0&&r!==0}function e_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function n_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function i_(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const r_={DEG2RAD:Yo,RAD2DEG:fa,generateUUID:Li,clamp:ln,euclideanModulo:Qh,mapLinear:Hg,inverseLerp:Vg,lerp:qo,damp:Wg,pingpong:Xg,smoothstep:Yg,smootherstep:qg,randInt:$g,randFloat:Kg,randFloatSpread:Zg,seededRandom:Jg,degToRad:jg,radToDeg:Qg,isPowerOfTwo:t_,ceilPowerOfTwo:e_,floorPowerOfTwo:n_,setQuaternionFromProperEuler:i_,normalize:Te,denormalize:Mi};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,i,s,o,a,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],x=i[4],M=i[7],E=i[2],A=i[5],T=i[8];return s[0]=o*_+a*y+l*E,s[3]=o*p+a*x+l*A,s[6]=o*m+a*M+l*T,s[1]=c*_+u*y+h*E,s[4]=c*p+u*x+h*A,s[7]=c*m+u*M+h*T,s[2]=f*_+d*y+g*E,s[5]=f*p+d*x+g*A,s[8]=f*m+d*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=e*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bc.makeScale(t,e)),this}rotate(t){return this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bc=new re;function am(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function da(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function s_(){const r=da("canvas");return r.style.display="block",r}const Vf={};function Ll(r){r in Vf||(Vf[r]=!0,console.warn(r))}function o_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function a_(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function l_(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wf=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xf=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yo={[br]:{transfer:Wl,primaries:Xl,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[tn]:{transfer:Ie,primaries:Xl,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[fc]:{transfer:Wl,primaries:Yl,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Xf),fromReference:r=>r.applyMatrix3(Wf)},[jh]:{transfer:Ie,primaries:Yl,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Xf),fromReference:r=>r.applyMatrix3(Wf).convertLinearToSRGB()}},c_=new Set([br,fc]),ve={enabled:!0,_workingColorSpace:br,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!c_.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=yo[t].toReference,i=yo[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return yo[r].primaries},getTransfer:function(r){return r===ar?Wl:yo[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(yo[t].luminanceCoefficients)}};function qs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ec(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ps;class u_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=da("canvas")),ps.width=t.width,ps.height=t.height;const n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=qs(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qs(e[n]/255)*255):e[n]=qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let h_=0;class lm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ac(i[o].image)):s.push(Ac(i[o]))}else s=Ac(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ac(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?u_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let f_=0;class pn extends _o{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,n=Vr,i=Vr,s=xi,o=Wr,a=yi,l=Ki,c=pn.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Li(),this.name="",this.source=new lm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Vr:t.x=t.x<0?0:1;break;case Fu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Vr:t.y=t.y<0?0:1;break;case Fu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Kp;pn.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,i=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(d+1)/2,E=(m+1)/2,A=(u+f)/4,T=(h+_)/4,P=(g+p)/4;return x>M&&x>E?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=A/n,s=T/n):M>E?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=A/i,s=P/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=T/s,i=P/s),this.set(n,i,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class d_ extends _o{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new lm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends d_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class cm extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class p_ extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let p=1-a;const m=l*f+c*d+u*g+h*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const E=Math.sqrt(x),A=Math.atan2(E,m*y);p=Math.sin(p*A)/E,a=Math.sin(a*A)/E}const M=a*y;if(l=l*p+f*M,c=c*p+d*M,u=u*p+g*M,h=h*p+_*M,p===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cc=new D,Yf=new as;class ls{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(s,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Oa.subVectors(this.max,So),ms.subVectors(t.a,So),gs.subVectors(t.b,So),_s.subVectors(t.c,So),tr.subVectors(gs,ms),er.subVectors(_s,gs),Cr.subVectors(ms,_s);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Cr.z,Cr.y,tr.z,0,-tr.x,er.z,0,-er.x,Cr.z,0,-Cr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Cr.y,Cr.x,0];return!Rc(e,ms,gs,_s,Oa)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,ms,gs,_s,Oa))?!1:(Fa.crossVectors(tr,er),e=[Fa.x,Fa.y,Fa.z],Rc(e,ms,gs,_s,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ni=[new D,new D,new D,new D,new D,new D,new D,new D],mi=new D,Na=new ls,ms=new D,gs=new D,_s=new D,tr=new D,er=new D,Cr=new D,So=new D,Oa=new D,Fa=new D,Rr=new D;function Rc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Rr.fromArray(r,s);const a=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),u=n.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const m_=new ls,wo=new D,Pc=new D;class cs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):m_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);const e=wo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(wo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Pc)),this.expandByPoint(wo.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new D,Lc=new D,Ba=new D,nr=new D,Dc=new D,za=new D,Ic=new D;class dc{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Lc);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=nr.dot(this.direction),l=-nr.dot(Ba),c=nr.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Lc).addScaledVector(Ba,f),d}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);const n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,i,s){Dc.subVectors(e,t),za.subVectors(n,t),Ic.crossVectors(Dc,za);let o=this.direction.dot(Ic),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);const l=a*this.direction.dot(za.crossVectors(nr,za));if(l<0)return null;const c=a*this.direction.dot(Dc.cross(nr));if(c<0||l+c>o)return null;const u=-a*nr.dot(Ic);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,s,o,a,l,c,u,h,f,d,g,_,p){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,f,d,g,_,p)}set(t,e,n,i,s,o,a,l,c,u,h,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/vs.setFromMatrixColumn(t,0).length(),s=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g_,t,__)}lookAt(t,e,n){const i=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ir.crossVectors(n,Vn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ir.crossVectors(n,Vn)),ir.normalize(),ka.crossVectors(Vn,ir),i[0]=ir.x,i[4]=ka.x,i[8]=Vn.x,i[1]=ir.y,i[5]=ka.y,i[9]=Vn.y,i[2]=ir.z,i[6]=ka.z,i[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],x=n[7],M=n[11],E=n[15],A=i[0],T=i[4],P=i[8],N=i[12],v=i[1],w=i[5],I=i[9],O=i[13],z=i[2],q=i[6],B=i[10],X=i[14],W=i[3],at=i[7],L=i[11],ht=i[15];return s[0]=o*A+a*v+l*z+c*W,s[4]=o*T+a*w+l*q+c*at,s[8]=o*P+a*I+l*B+c*L,s[12]=o*N+a*O+l*X+c*ht,s[1]=u*A+h*v+f*z+d*W,s[5]=u*T+h*w+f*q+d*at,s[9]=u*P+h*I+f*B+d*L,s[13]=u*N+h*O+f*X+d*ht,s[2]=g*A+_*v+p*z+m*W,s[6]=g*T+_*w+p*q+m*at,s[10]=g*P+_*I+p*B+m*L,s[14]=g*N+_*O+p*X+m*ht,s[3]=y*A+x*v+M*z+E*W,s[7]=y*T+x*w+M*q+E*at,s[11]=y*P+x*I+M*B+E*L,s[15]=y*N+x*O+M*X+E*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*l*h-i*c*h-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*u-s*l*u)+p*(+e*c*h-e*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-i*a*u-e*l*h+e*a*f+i*o*h-n*o*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=h*p*c-_*f*c+_*l*d-a*p*d-h*l*m+a*f*m,x=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,M=u*_*c-g*h*c+g*a*d-o*_*d-u*a*m+o*h*m,E=g*h*l-u*_*l-g*a*f+o*_*f+u*a*p-o*h*p,A=e*y+n*x+i*M+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(_*f*s-h*p*s-_*i*d+n*p*d+h*i*m-n*f*m)*T,t[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*T,t[3]=(h*l*s-a*f*s-h*i*c+n*f*c+a*i*d-n*l*d)*T,t[4]=x*T,t[5]=(u*p*s-g*f*s+g*i*d-e*p*d-u*i*m+e*f*m)*T,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*T,t[7]=(o*f*s-u*l*s+u*i*c-e*f*c-o*i*d+e*l*d)*T,t[8]=M*T,t[9]=(g*h*s-u*_*s-g*n*d+e*_*d+u*n*m-e*h*m)*T,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*m+e*a*m)*T,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*d-e*a*d)*T,t[12]=E*T,t[13]=(u*_*i-g*h*i+g*n*f-e*_*f-u*n*p+e*h*p)*T,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*T,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,_=o*u,p=o*h,m=a*h,y=l*c,x=l*u,M=l*h,E=n.x,A=n.y,T=n.z;return i[0]=(1-(_+m))*E,i[1]=(d+M)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(d-M)*A,i[5]=(1-(f+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+x)*T,i[9]=(p-y)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=vs.set(i[0],i[1],i[2]).length();const o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],gi.copy(this);const c=1/s,u=1/o,h=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,e.setFromRotationMatrix(gi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Wi){const l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===Wi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ql)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Wi){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-s),f=(e+t)*c,d=(n+i)*u;let g,_;if(a===Wi)g=(o+s)*h,_=-2*h;else if(a===ql)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vs=new D,gi=new _e,g_=new D(0,0,0),__=new D(1,1,1),ir=new D,ka=new D,Vn=new D,qf=new _e,$f=new as;class wi{constructor(t=0,e=0,n=0,i=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let v_=0;const Kf=new D,xs=new as,Fi=new _e,Ga=new D,To=new D,x_=new D,M_=new as,Zf=new D(1,0,0),Jf=new D(0,1,0),jf=new D(0,0,1),Qf={type:"added"},y_={type:"removed"},Ms={type:"childadded",child:null},Uc={type:"childremoved",child:null};class Ze extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new D,e=new wi,n=new as,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new re}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Zf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(jf,t)}translateOnAxis(t,e){return Kf.copy(t).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(To,Ga,this.up):Fi.lookAt(Ga,To,this.up),this.quaternion.setFromRotationMatrix(Fi),i&&(Fi.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(Fi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y_),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,x_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,M_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ze.DEFAULT_UP=new D(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new D,Bi=new D,Nc=new D,zi=new D,ys=new D,Ss=new D,td=new D,Oc=new D,Fc=new D,Bc=new D,zc=new Ce,kc=new Ce,Gc=new Ce;class ui{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_i.subVectors(t,e),i.cross(_i);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){_i.subVectors(i,e),Bi.subVectors(n,e),Nc.subVectors(t,e);const o=_i.dot(_i),a=_i.dot(Bi),l=_i.dot(Nc),c=Bi.dot(Bi),u=Bi.dot(Nc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return zc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),zc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(zc,s.x),o.addScaledVector(kc,s.y),o.addScaledVector(Gc,s.z),o}static isFrontFacing(t,e,n,i){return _i.subVectors(n,e),Bi.subVectors(t,e),_i.cross(Bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),_i.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ui.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;ys.subVectors(i,n),Ss.subVectors(s,n),Oc.subVectors(t,n);const l=ys.dot(Oc),c=Ss.dot(Oc);if(l<=0&&c<=0)return e.copy(n);Fc.subVectors(t,i);const u=ys.dot(Fc),h=Ss.dot(Fc);if(u>=0&&h<=u)return e.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ys,o);Bc.subVectors(t,s);const d=ys.dot(Bc),g=Ss.dot(Bc);if(g>=0&&d<=g)return e.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ss,a);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return td.subVectors(s,i),a=(h-u)/(h-u+(d-g)),e.copy(i).addScaledVector(td,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(ys,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Hc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=Qh(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Hc(o,s,t+1/3),this.g=Hc(o,s,t),this.b=Hc(o,s,t-1/3)}return ve.toWorkingColorSpace(this,i),this}setStyle(t,e=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=um[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}copyLinearToSRGB(t){return this.r=Ec(t.r),this.g=Ec(t.g),this.b=Ec(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ve.fromWorkingColorSpace(_n.copy(this),t),Math.round(ln(_n.r*255,0,255))*65536+Math.round(ln(_n.g*255,0,255))*256+Math.round(ln(_n.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,s=_n.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=tn){ve.fromWorkingColorSpace(_n.copy(this),t);const e=_n.r,n=_n.g,i=_n.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(Ha);const n=qo(rr.h,Ha.h,e),i=qo(rr.s,Ha.s,e),s=qo(rr.l,Ha.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Kt;Kt.NAMES=um;let S_=0;class Er extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Xs,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Au,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==xr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eu&&(n.blendSrc=this.blendSrc),this.blendDst!==Au&&(n.blendDst=this.blendDst),this.blendEquation!==Gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class La extends Er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new D,Va=new ft;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uh&&(t.usage=this.usage),t}}class hm extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fm extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let w_=0;const ri=new _e,Vc=new Ze,ws=new D,Wn=new ls,bo=new ls,sn=new D;class Fe extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(am(t)?fm:hm)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new De(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Wn.min,bo.min),Wn.expandByPoint(sn),sn.addVectors(Wn.max,bo.max),Wn.expandByPoint(sn)):(Wn.expandByPoint(bo.min),Wn.expandByPoint(bo.max))}Wn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)sn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(sn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),sn.add(ws)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;const c=new D,u=new D,h=new D,f=new ft,d=new ft,g=new ft,_=new D,p=new D;function m(P,N,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,v),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,N),g.fromBufferAttribute(s,v),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(w),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[P].add(_),a[N].add(_),a[v].add(_),l[P].add(p),l[N].add(p),l[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,N=y.length;P<N;++P){const v=y[P],w=v.start,I=v.count;for(let O=w,z=w+I;O<z;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new D,M=new D,E=new D,A=new D;function T(P){E.fromBufferAttribute(i,P),A.copy(E);const N=a[P];x.copy(N),x.sub(E.multiplyScalar(E.dot(N))).normalize(),M.crossVectors(A,N);const w=M.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,w)}for(let P=0,N=y.length;P<N;++P){const v=y[P],w=v.start,I=v.count;for(let O=w,z=w+I;O<z;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new ue(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ed=new _e,Pr=new dc,Wa=new cs,nd=new D,Xa=new D,Ya=new D,qa=new D,Wc=new D,$a=new D,id=new D,Ka=new D;class Gt extends Ze{constructor(t=new Fe,e=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){$a.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Wc.fromBufferAttribute(h,t),o?$a.addScaledVector(Wc,u):$a.addScaledVector(Wc.sub(e),u))}e.add($a)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Pr.copy(t.ray).recast(t.near),!(Wa.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Wa,nd)===null||Pr.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,E=x;M<E;M+=3){const A=a.getX(M),T=a.getX(M+1),P=a.getX(M+2);i=Za(this,m,t,n,c,u,h,A,T,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);i=Za(this,o,t,n,c,u,h,y,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,E=x;M<E;M+=3){const A=M,T=M+1,P=M+2;i=Za(this,m,t,n,c,u,h,A,T,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=p,x=p+1,M=p+2;i=Za(this,o,t,n,c,u,h,y,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function T_(r,t,e,n,i,s,o,a){let l;if(t.side===dn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===xr,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:r}}function Za(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Xa),r.getVertexPosition(l,Ya),r.getVertexPosition(c,qa);const u=T_(r,t,e,n,Xa,Ya,qa,id);if(u){const h=new D;ui.getBarycoord(id,Xa,Ya,qa,h),i&&(u.uv=ui.getInterpolatedAttribute(i,a,l,c,h,new ft)),s&&(u.uv1=ui.getInterpolatedAttribute(s,a,l,c,h,new ft)),o&&(u.normal=ui.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};ui.getNormal(Xa,Ya,qa,f.normal),u.face=f,u.barycoord=h}return u}class Ln extends Fe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2));function g(_,p,m,y,x,M,E,A,T,P,N){const v=M/T,w=E/P,I=M/2,O=E/2,z=A/2,q=T+1,B=P+1;let X=0,W=0;const at=new D;for(let L=0;L<B;L++){const ht=L*w-O;for(let Ft=0;Ft<q;Ft++){const mt=Ft*v-I;at[_]=mt*y,at[p]=ht*x,at[m]=z,c.push(at.x,at.y,at.z),at[_]=0,at[p]=0,at[m]=A>0?1:-1,u.push(at.x,at.y,at.z),h.push(Ft/T),h.push(1-L/P),X+=1}}for(let L=0;L<P;L++)for(let ht=0;ht<T;ht++){const Ft=f+ht+q*L,mt=f+ht+q*(L+1),V=f+(ht+1)+q*(L+1),Q=f+(ht+1)+q*L;l.push(Ft,mt,Q),l.push(mt,V,Q),W+=6}a.addGroup(d,W,N),d+=W,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function oo(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function En(r){const t={};for(let e=0;e<r.length;e++){const n=oo(r[e]);for(const i in n)t[i]=n[i]}return t}function b_(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function dm(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const pa={clone:oo,merge:En};var E_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends Er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E_,this.fragmentShader=A_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=b_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class pm extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new D,rd=new ft,sd=new ft;class $n extends pm{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,rd,sd),e.subVectors(sd,rd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,bs=1;class C_ extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $n(Ts,bs,t,e);i.layers=this.layers,this.add(i);const s=new $n(Ts,bs,t,e);s.layers=this.layers,this.add(s);const o=new $n(Ts,bs,t,e);o.layers=this.layers,this.add(o);const a=new $n(Ts,bs,t,e);a.layers=this.layers,this.add(a);const l=new $n(Ts,bs,t,e);l.layers=this.layers,this.add(l);const c=new $n(Ts,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ql)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mm extends pn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:no,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class R_ extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mm(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ln(5,5,5),s=new Xe({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Yi});s.uniforms.tEquirect.value=e;const o=new Gt(i,s),a=e.minFilter;return e.minFilter===Wr&&(e.minFilter=xi),new C_(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Xc=new D,P_=new D,L_=new re;class Or{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Xc.subVectors(n,e).cross(P_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||L_.getNormalMatrix(t),i=this.coplanarPoint(Xc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new cs,Ja=new D;class ef{constructor(t=new Or,e=new Or,n=new Or,i=new Or,s=new Or,o=new Or){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],d=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-s,f-c,p-d,M-m).normalize(),n[1].setComponents(l+s,f+c,p+d,M+m).normalize(),n[2].setComponents(l+o,f+u,p+g,M+y).normalize(),n[3].setComponents(l-o,f-u,p-g,M-y).normalize(),n[4].setComponents(l-a,f-h,p-_,M-x).normalize(),e===Wi)n[5].setComponents(l+a,f+h,p+_,M+x).normalize();else if(e===ql)n[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(t){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ja.x=i.normal.x>0?t.max.x:t.min.x,Ja.y=i.normal.y>0?t.max.y:t.min.y,Ja.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gm(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function D_(r){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Mr extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const y=m*f-o;for(let x=0;x<c;x++){const M=x*h-s;g.push(M,-y,0),_.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const x=y+c*m,M=y+c*(m+1),E=y+1+c*(m+1),A=y+1+c*m;d.push(x,M,A),d.push(M,E,A)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.width,t.height,t.widthSegments,t.heightSegments)}}var I_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U_=`#ifdef USE_ALPHAHASH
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
#endif`,N_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z_=`#ifdef USE_AOMAP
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
#endif`,k_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G_=`#ifdef USE_BATCHING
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
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y_=`#ifdef USE_IRIDESCENCE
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nv=`#define PI 3.141592653589793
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
} // validated`,iv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`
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
}`,hv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pv=`PhysicalMaterial material;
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
#endif`,Lv=`struct PhysicalMaterial {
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
}`,Dv=`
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hv=`#if defined( USE_POINTS_UV )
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
#endif`,Vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,eM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,rM=`#define TOON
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
}`,sM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:I_,alphahash_pars_fragment:U_,alphamap_fragment:N_,alphamap_pars_fragment:O_,alphatest_fragment:F_,alphatest_pars_fragment:B_,aomap_fragment:z_,aomap_pars_fragment:k_,batching_pars_vertex:G_,batching_vertex:H_,begin_vertex:V_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:Y_,bumpmap_pars_fragment:q_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:K_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:J_,color_fragment:j_,color_pars_fragment:Q_,color_pars_vertex:tv,color_vertex:ev,common:nv,cube_uv_reflection_fragment:iv,defaultnormal_vertex:rv,displacementmap_pars_vertex:sv,displacementmap_vertex:ov,emissivemap_fragment:av,emissivemap_pars_fragment:lv,colorspace_fragment:cv,colorspace_pars_fragment:uv,envmap_fragment:hv,envmap_common_pars_fragment:fv,envmap_pars_fragment:dv,envmap_pars_vertex:pv,envmap_physical_pars_fragment:bv,envmap_vertex:mv,fog_vertex:gv,fog_pars_vertex:_v,fog_fragment:vv,fog_pars_fragment:xv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:yv,lights_lambert_fragment:Sv,lights_lambert_pars_fragment:wv,lights_pars_begin:Tv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Av,lights_phong_fragment:Cv,lights_phong_pars_fragment:Rv,lights_physical_fragment:Pv,lights_physical_pars_fragment:Lv,lights_fragment_begin:Dv,lights_fragment_maps:Iv,lights_fragment_end:Uv,logdepthbuf_fragment:Nv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:Fv,logdepthbuf_vertex:Bv,map_fragment:zv,map_pars_fragment:kv,map_particle_fragment:Gv,map_particle_pars_fragment:Hv,metalnessmap_fragment:Vv,metalnessmap_pars_fragment:Wv,morphinstance_vertex:Xv,morphcolor_vertex:Yv,morphnormal_vertex:qv,morphtarget_pars_vertex:$v,morphtarget_vertex:Kv,normal_fragment_begin:Zv,normal_fragment_maps:Jv,normal_pars_fragment:jv,normal_pars_vertex:Qv,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:rx,iridescence_pars_fragment:sx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:ux,dithering_pars_fragment:hx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:_x,skinbase_vertex:vx,skinning_pars_vertex:xx,skinning_vertex:Mx,skinnormal_vertex:yx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:bx,transmission_fragment:Ex,transmission_pars_fragment:Ax,uv_pars_fragment:Cx,uv_pars_vertex:Rx,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:Ix,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:Ox,cube_frag:Fx,depth_vert:Bx,depth_frag:zx,distanceRGBA_vert:kx,distanceRGBA_frag:Gx,equirect_vert:Hx,equirect_frag:Vx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:Yx,meshbasic_frag:qx,meshlambert_vert:$x,meshlambert_frag:Kx,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:tM,meshphong_frag:eM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:rM,meshtoon_frag:sM,points_vert:oM,points_frag:aM,shadow_vert:lM,shadow_frag:cM,sprite_vert:uM,sprite_frag:hM},Pt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ei={basic:{uniforms:En([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:En([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:En([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:En([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:En([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:En([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:En([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:En([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:En([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:En([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:En([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:En([Pt.common,Pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:En([Pt.lights,Pt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ei.physical={uniforms:En([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ja={r:0,b:0,g:0},Dr=new wi,fM=new _e;function dM(r,t,e,n,i,s,o){const a=new Kt(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const M=g(y);M===null?m(a,l):M&&M.isColor&&(m(M,1),x=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===hc)?(u===void 0&&(u=new Gt(new Ln(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:oo(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Dr.copy(x.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(Dr)),u.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ie,(h!==M||f!==M.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Gt(new Mr(2,2),new Xe({name:"BackgroundMaterial",uniforms:oo(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ve.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(ja,dm(r)),n.buffers.color.setClear(ja.r,ja.g,ja.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function pM(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(v,w,I,O,z){let q=!1;const B=h(O,I,w);s!==B&&(s=B,c(s.object)),q=d(v,O,I,z),q&&g(v,O,I,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(v,w,I,O),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function u(v){return r.deleteVertexArray(v)}function h(v,w,I){const O=I.wireframe===!0;let z=n[v.id];z===void 0&&(z={},n[v.id]=z);let q=z[w.id];q===void 0&&(q={},z[w.id]=q);let B=q[O];return B===void 0&&(B=f(l()),q[O]=B),B}function f(v){const w=[],I=[],O=[];for(let z=0;z<e;z++)w[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,w,I,O){const z=s.attributes,q=w.attributes;let B=0;const X=I.getAttributes();for(const W in X)if(X[W].location>=0){const L=z[W];let ht=q[W];if(ht===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),L===void 0||L.attribute!==ht||ht&&L.data!==ht.data)return!0;B++}return s.attributesNum!==B||s.index!==O}function g(v,w,I,O){const z={},q=w.attributes;let B=0;const X=I.getAttributes();for(const W in X)if(X[W].location>=0){let L=q[W];L===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(L=v.instanceColor));const ht={};ht.attribute=L,L&&L.data&&(ht.data=L.data),z[W]=ht,B++}s.attributes=z,s.attributesNum=B,s.index=O}function _(){const v=s.newAttributes;for(let w=0,I=v.length;w<I;w++)v[w]=0}function p(v){m(v,0)}function m(v,w){const I=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;I[v]=1,O[v]===0&&(r.enableVertexAttribArray(v),O[v]=1),z[v]!==w&&(r.vertexAttribDivisor(v,w),z[v]=w)}function y(){const v=s.newAttributes,w=s.enabledAttributes;for(let I=0,O=w.length;I<O;I++)w[I]!==v[I]&&(r.disableVertexAttribArray(I),w[I]=0)}function x(v,w,I,O,z,q,B){B===!0?r.vertexAttribIPointer(v,w,I,z,q):r.vertexAttribPointer(v,w,I,O,z,q)}function M(v,w,I,O){_();const z=O.attributes,q=I.getAttributes(),B=w.defaultAttributeValues;for(const X in q){const W=q[X];if(W.location>=0){let at=z[X];if(at===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const L=at.normalized,ht=at.itemSize,Ft=t.get(at);if(Ft===void 0)continue;const mt=Ft.buffer,V=Ft.type,Q=Ft.bytesPerElement,_t=V===r.INT||V===r.UNSIGNED_INT||at.gpuType===Xh;if(at.isInterleavedBufferAttribute){const ct=at.data,wt=ct.stride,Et=at.offset;if(ct.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let zt=0;zt<W.locationSize;zt++)p(W.location+zt);r.bindBuffer(r.ARRAY_BUFFER,mt);for(let zt=0;zt<W.locationSize;zt++)x(W.location+zt,ht/W.locationSize,V,L,wt*Q,(Et+ht/W.locationSize*zt)*Q,_t)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct,at.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct);r.bindBuffer(r.ARRAY_BUFFER,mt);for(let ct=0;ct<W.locationSize;ct++)x(W.location+ct,ht/W.locationSize,V,L,ht*Q,ht/W.locationSize*ct*Q,_t)}}else if(B!==void 0){const L=B[X];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(W.location,L);break;case 3:r.vertexAttrib3fv(W.location,L);break;case 4:r.vertexAttrib4fv(W.location,L);break;default:r.vertexAttrib1fv(W.location,L)}}}}y()}function E(){P();for(const v in n){const w=n[v];for(const I in w){const O=w[I];for(const z in O)u(O[z].object),delete O[z];delete w[I]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const w=n[v.id];for(const I in w){const O=w[I];for(const z in O)u(O[z].object),delete O[z];delete w[I]}delete n[v.id]}function T(v){for(const w in n){const I=n[w];if(I[v.id]===void 0)continue;const O=I[v.id];for(const z in O)u(O[z].object),delete O[z];delete I[v.id]}}function P(){N(),o=!0,s!==i&&(s=i,c(s.object))}function N(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function mM(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==yi&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ki&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ci&&!P)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:E,maxSamples:A}}function _M(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Or,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,x=y*4;let M=m.clippingState||null;l.value=M,M=u(g,f,x,d);for(let E=0;E!==x;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function vM(r){let t=new WeakMap;function e(o,a){return a===Nu?o.mapping=no:a===Ou&&(o.mapping=io),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Nu||a===Ou)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new R_(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class nf extends pm{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ks=4,od=[.125,.215,.35,.446,.526,.582],Hr=20,Yc=new nf,ad=new Kt;let qc=null,$c=0,Kc=0,Zc=!1;const Fr=(1+Math.sqrt(5))/2,Es=1/Fr,ld=[new D(-Fr,Es,0),new D(Fr,Es,0),new D(-Es,0,Fr),new D(Es,0,Fr),new D(0,Fr,-Es),new D(0,Fr,Es),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class hh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){qc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,$c,Kc),this._renderer.xr.enabled=Zc,t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===no||t.mapping===io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:qi,format:yi,colorSpace:br,depthBuffer:!1},i=cd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(s)),this._blurMaterial=MM(s,t,e)}return i}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,i){const a=new $n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(ad),u.toneMapping=dr,u.autoClear=!1;const d=new La({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Gt(new Ln,d);let _=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(ad),_=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;Qa(i,y*x,m>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===no||t.mapping===io;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Qa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Yc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ld[(i-s-1)%ld.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Gt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hr-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Hr;p>Hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hr}`);const m=[];let y=0;for(let T=0;T<Hr;++T){const P=T/_,N=Math.exp(-P*P/2);m.push(N),T===0?y+=N:T<p&&(y+=2*N)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[i],E=3*M*(i>x-ks?i-x+ks:0),A=4*(this._cubeSize-M);Qa(e,E,A,3*M,2*M),l.setRenderTarget(e),l.render(h,Yc)}}function xM(r){const t=[],e=[],n=[];let i=r;const s=r-ks+1+od.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ks?l=od[o-r+ks-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*d),x=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,P=A>2?0:-1,N=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(N,_*g*A),x.set(f,p*g*A);const v=[A,A,A,A,A,A];M.set(v,m*g*A)}const E=new Fe;E.setAttribute("position",new ue(y,_)),E.setAttribute("uv",new ue(x,p)),E.setAttribute("faceIndex",new ue(M,m)),t.push(E),i>ks&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cd(r,t,e){const n=new Si(r,t,e);return n.texture.mapping=hc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function MM(r,t,e){const n=new Float32Array(Hr),i=new D(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ud(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function hd(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function yM(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Nu||l===Ou,u=l===no||l===io;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new hh(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new hh(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function SM(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ll("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wM(r,t,e,n){const i={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const g in f)t.update(f[g],r.ARRAY_BUFFER);const d=h.morphAttributes;for(const g in d){const _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],r.ARRAY_BUFFER)}}function c(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,M=y.length;x<M;x+=3){const E=y[x+0],A=y[x+1],T=y[x+2];f.push(E,A,A,T,T,E)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const E=x+0,A=x+1,T=x+2;f.push(E,A,A,T,T,E)}}else return;const p=new(am(f)?fm:hm)(f,1);p.version=_;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function TM(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y];for(let y=0;y<_.length;y++)e.update(m,n,_[y])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function bM(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function EM(r,t,e){const n=new WeakMap,i=new Ce;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var d=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let E=a.attributes.position.count*M,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*A*4*h),P=new cm(T,E,A,h);P.type=Ci,P.needsUpdate=!0;const N=M*4;for(let w=0;w<h;w++){const I=m[w],O=y[w],z=x[w],q=E*A*4*w;for(let B=0;B<I.count;B++){const X=B*N;g===!0&&(i.fromBufferAttribute(I,B),T[q+X+0]=i.x,T[q+X+1]=i.y,T[q+X+2]=i.z,T[q+X+3]=0),_===!0&&(i.fromBufferAttribute(O,B),T[q+X+4]=i.x,T[q+X+5]=i.y,T[q+X+6]=i.z,T[q+X+7]=0),p===!0&&(i.fromBufferAttribute(z,B),T[q+X+8]=i.x,T[q+X+9]=i.y,T[q+X+10]=i.z,T[q+X+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:P,size:new ft(E,A)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function AM(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class _m extends pn{constructor(t,e,n,i,s,o,a,l,c,u=Ys){if(u!==Ys&&u!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ys&&(n=ns),n===void 0&&u===so&&(n=ro),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const vm=new pn,fd=new _m(1,1),xm=new cm,Mm=new p_,ym=new mm,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),_d=new Float32Array(4);function vo(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=dd[i];if(s===void 0&&(s=new Float32Array(i),dd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function en(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function nn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function pc(r,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function CM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function RM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2fv(this.addr,t),nn(e,t)}}function PM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;r.uniform3fv(this.addr,t),nn(e,t)}}function LM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4fv(this.addr,t),nn(e,t)}}function DM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;_d.set(n),r.uniformMatrix2fv(this.addr,!1,_d),nn(e,n)}}function IM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;gd.set(n),r.uniformMatrix3fv(this.addr,!1,gd),nn(e,n)}}function UM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;md.set(n),r.uniformMatrix4fv(this.addr,!1,md),nn(e,n)}}function NM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function OM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2iv(this.addr,t),nn(e,t)}}function FM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;r.uniform3iv(this.addr,t),nn(e,t)}}function BM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4iv(this.addr,t),nn(e,t)}}function zM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function kM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2uiv(this.addr,t),nn(e,t)}}function GM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;r.uniform3uiv(this.addr,t),nn(e,t)}}function HM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4uiv(this.addr,t),nn(e,t)}}function VM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(fd.compareFunction=om,s=fd):s=vm,e.setTexture2D(t||s,i)}function WM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mm,i)}function XM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ym,i)}function YM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xm,i)}function qM(r){switch(r){case 5126:return CM;case 35664:return RM;case 35665:return PM;case 35666:return LM;case 35674:return DM;case 35675:return IM;case 35676:return UM;case 5124:case 35670:return NM;case 35667:case 35671:return OM;case 35668:case 35672:return FM;case 35669:case 35673:return BM;case 5125:return zM;case 36294:return kM;case 36295:return GM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return YM}}function $M(r,t){r.uniform1fv(this.addr,t)}function KM(r,t){const e=vo(t,this.size,2);r.uniform2fv(this.addr,e)}function ZM(r,t){const e=vo(t,this.size,3);r.uniform3fv(this.addr,e)}function JM(r,t){const e=vo(t,this.size,4);r.uniform4fv(this.addr,e)}function jM(r,t){const e=vo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function QM(r,t){const e=vo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ty(r,t){const e=vo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ey(r,t){r.uniform1iv(this.addr,t)}function ny(r,t){r.uniform2iv(this.addr,t)}function iy(r,t){r.uniform3iv(this.addr,t)}function ry(r,t){r.uniform4iv(this.addr,t)}function sy(r,t){r.uniform1uiv(this.addr,t)}function oy(r,t){r.uniform2uiv(this.addr,t)}function ay(r,t){r.uniform3uiv(this.addr,t)}function ly(r,t){r.uniform4uiv(this.addr,t)}function cy(r,t,e){const n=this.cache,i=t.length,s=pc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||vm,s[o])}function uy(r,t,e){const n=this.cache,i=t.length,s=pc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Mm,s[o])}function hy(r,t,e){const n=this.cache,i=t.length,s=pc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ym,s[o])}function fy(r,t,e){const n=this.cache,i=t.length,s=pc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||xm,s[o])}function dy(r){switch(r){case 5126:return $M;case 35664:return KM;case 35665:return ZM;case 35666:return JM;case 35674:return jM;case 35675:return QM;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return ry;case 5125:return sy;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return fy}}class py{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qM(e.type)}}class my{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dy(e.type)}}class gy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Jc=/(\w+)(\])?(\[|\.)?/g;function vd(r,t){r.seq.push(t),r.map[t.id]=t}function _y(r,t,e){const n=r.name,i=n.length;for(Jc.lastIndex=0;;){const s=Jc.exec(n),o=Jc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vd(e,c===void 0?new py(a,r,t):new my(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new gy(a),vd(e,h)),e=h}}}class Dl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);_y(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function xd(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const vy=37297;let xy=0;function My(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function yy(r){const t=ve.getPrimaries(ve.workingColorSpace),e=ve.getPrimaries(r);let n;switch(t===e?n="":t===Yl&&e===Xl?n="LinearDisplayP3ToLinearSRGB":t===Xl&&e===Yl&&(n="LinearSRGBToLinearDisplayP3"),r){case br:case fc:return[n,"LinearTransferOETF"];case tn:case jh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Md(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+My(r.getShaderSource(t),o)}else return i}function Sy(r,t){const e=yy(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wy(r,t){let e;switch(t){case Wp:e="Linear";break;case Xp:e="Reinhard";break;case Yp:e="Cineon";break;case Wh:e="ACESFilmic";break;case qp:e="AgX";break;case $p:e="Neutral";break;case Rg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tl=new D;function Ty(){ve.getLuminanceCoefficients(tl);const r=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function Ey(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ay(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Bo(r){return r!==""}function yd(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(r){return r.replace(Cy,Py)}const Ry=new Map;function Py(r,t){let e=ie[t];if(e===void 0){const n=Ry.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}const Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(r){return r.replace(Ly,Dy)}function Dy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Td(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Iy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Hp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Uy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case no:case io:t="ENVMAP_TYPE_CUBE";break;case hc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ny(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case io:t="ENVMAP_MODE_REFRACTION";break}return t}function Oy(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Vp:t="ENVMAP_BLENDING_MULTIPLY";break;case Ag:t="ENVMAP_BLENDING_MIX";break;case Cg:t="ENVMAP_BLENDING_ADD";break}return t}function Fy(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function By(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Iy(e),c=Uy(e),u=Ny(e),h=Oy(e),f=Fy(e),d=by(e),g=Ey(s),_=i.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(p=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dr?"#define TONE_MAPPING":"",e.toneMapping!==dr?ie.tonemapping_pars_fragment:"",e.toneMapping!==dr?wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=fh(o),o=yd(o,e),o=Sd(o,e),a=fh(a),a=yd(a,e),a=Sd(a,e),o=wd(o),a=wd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+p+o,M=y+m+a,E=xd(i,i.VERTEX_SHADER,x),A=xd(i,i.FRAGMENT_SHADER,M);i.attachShader(_,E),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(w){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(E).trim(),z=i.getShaderInfoLog(A).trim();let q=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,A);else{const X=Md(i,E,"vertex"),W=Md(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+X+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||z==="")&&(B=!1);B&&(w.diagnostics={runnable:q,programLog:I,vertexShader:{log:O,prefix:p},fragmentShader:{log:z,prefix:m}})}i.deleteShader(E),i.deleteShader(A),P=new Dl(i,_),N=Ay(i,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let N;this.getAttributes=function(){return N===void 0&&T(this),N};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,vy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let zy=0;class ky{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Gy(t),e.set(t,n)),n}}class Gy{constructor(t){this.id=zy++,this.code=t,this.usedTimes=0}}function Hy(r,t,e,n,i,s,o){const a=new tf,l=new ky,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,I,O,z){const q=O.fog,B=z.geometry,X=v.isMeshStandardMaterial?O.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),at=W&&W.mapping===hc?W.image.height:null,L=_[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const ht=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ft=ht!==void 0?ht.length:0;let mt=0;B.morphAttributes.position!==void 0&&(mt=1),B.morphAttributes.normal!==void 0&&(mt=2),B.morphAttributes.color!==void 0&&(mt=3);let V,Q,_t,ct;if(L){const Rt=Ei[L];V=Rt.vertexShader,Q=Rt.fragmentShader}else V=v.vertexShader,Q=v.fragmentShader,l.update(v),_t=l.getVertexShaderID(v),ct=l.getFragmentShaderID(v);const wt=r.getRenderTarget(),Et=z.isInstancedMesh===!0,zt=z.isBatchedMesh===!0,Bt=!!v.map,tt=!!v.matcap,R=!!W,lt=!!v.aoMap,ut=!!v.lightMap,st=!!v.bumpMap,U=!!v.normalMap,Z=!!v.displacementMap,nt=!!v.emissiveMap,C=!!v.metalnessMap,S=!!v.roughnessMap,H=v.anisotropy>0,et=v.clearcoat>0,rt=v.dispersion>0,j=v.iridescence>0,It=v.sheen>0,pt=v.transmission>0,St=H&&!!v.anisotropyMap,Zt=et&&!!v.clearcoatMap,dt=et&&!!v.clearcoatNormalMap,At=et&&!!v.clearcoatRoughnessMap,Ut=j&&!!v.iridescenceMap,Xt=j&&!!v.iridescenceThicknessMap,Ct=It&&!!v.sheenColorMap,Qt=It&&!!v.sheenRoughnessMap,Yt=!!v.specularMap,ne=!!v.specularColorMap,F=!!v.specularIntensityMap,ot=pt&&!!v.transmissionMap,J=pt&&!!v.thicknessMap,it=!!v.gradientMap,vt=!!v.alphaMap,K=v.alphaTest>0,yt=!!v.alphaHash,xt=!!v.extensions;let te=dr;v.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(te=r.toneMapping);const qt={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:Q,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:zt,batchingColor:zt&&z._colorsTexture!==null,instancing:Et,instancingColor:Et&&z.instanceColor!==null,instancingMorph:Et&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:wt===null?r.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:br,alphaToCoverage:!!v.alphaToCoverage,map:Bt,matcap:tt,envMap:R,envMapMode:R&&W.mapping,envMapCubeUVHeight:at,aoMap:lt,lightMap:ut,bumpMap:st,normalMap:U,displacementMap:d&&Z,emissiveMap:nt,normalMapObjectSpace:U&&v.normalMapType===Ig,normalMapTangentSpace:U&&v.normalMapType===sm,metalnessMap:C,roughnessMap:S,anisotropy:H,anisotropyMap:St,clearcoat:et,clearcoatMap:Zt,clearcoatNormalMap:dt,clearcoatRoughnessMap:At,dispersion:rt,iridescence:j,iridescenceMap:Ut,iridescenceThicknessMap:Xt,sheen:It,sheenColorMap:Ct,sheenRoughnessMap:Qt,specularMap:Yt,specularColorMap:ne,specularIntensityMap:F,transmission:pt,transmissionMap:ot,thicknessMap:J,gradientMap:it,opaque:v.transparent===!1&&v.blending===Xs&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:K,alphaHash:yt,combine:v.combine,mapUv:Bt&&p(v.map.channel),aoMapUv:lt&&p(v.aoMap.channel),lightMapUv:ut&&p(v.lightMap.channel),bumpMapUv:st&&p(v.bumpMap.channel),normalMapUv:U&&p(v.normalMap.channel),displacementMapUv:Z&&p(v.displacementMap.channel),emissiveMapUv:nt&&p(v.emissiveMap.channel),metalnessMapUv:C&&p(v.metalnessMap.channel),roughnessMapUv:S&&p(v.roughnessMap.channel),anisotropyMapUv:St&&p(v.anisotropyMap.channel),clearcoatMapUv:Zt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:dt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&p(v.sheenRoughnessMap.channel),specularMapUv:Yt&&p(v.specularMap.channel),specularColorMapUv:ne&&p(v.specularColorMap.channel),specularIntensityMapUv:F&&p(v.specularIntensityMap.channel),transmissionMapUv:ot&&p(v.transmissionMap.channel),thicknessMapUv:J&&p(v.thicknessMap.channel),alphaMapUv:vt&&p(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(U||H),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!B.attributes.uv&&(Bt||vt),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:z.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:te,decodeVideoTexture:Bt&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&v.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function y(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(x(w,v),M(w,v),w.push(r.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function x(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function M(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),v.push(a.mask)}function E(v){const w=_[v.type];let I;if(w){const O=Ei[w];I=pa.clone(O.uniforms)}else I=v.uniforms;return I}function A(v,w){let I;for(let O=0,z=u.length;O<z;O++){const q=u[O];if(q.cacheKey===w){I=q,++I.usedTimes;break}}return I===void 0&&(I=new By(r,w,v,s),u.push(I)),I}function T(v){if(--v.usedTimes===0){const w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function P(v){l.remove(v)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:E,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:N}}function Vy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Wy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function bd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ed(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,p){let m=r[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},r[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function a(h,f,d,g,_,p){const m=o(h,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(h,f,d,g,_,p){const m=o(h,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||Wy),n.length>1&&n.sort(f||bd),i.length>1&&i.sort(f||bd)}function u(){for(let h=t,f=r.length;h<f;h++){const d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function Xy(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Ed,r.set(n,[o])):i>=s.length?(o=new Ed,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Yy(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function qy(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let $y=0;function Ky(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Zy(r){const t=new Yy,e=qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new _e,o=new _e;function a(c){let u=0,h=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,x=0,M=0,E=0,A=0,T=0;c.sort(Ky);for(let N=0,v=c.length;N<v;N++){const w=c[N],I=w.color,O=w.intensity,z=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=I.r*O,h+=I.g*O,f+=I.b*O;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],O);T++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const X=w.shadow,W=e.get(w);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=B,d++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(I).multiplyScalar(O),B.distance=z,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[_]=B;const X=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,X.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,w.castShadow){const W=e.get(w);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=q,M++}_++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(I).multiplyScalar(O),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=B,p++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const X=w.shadow,W=e.get(w);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=w.shadow.matrix,x++}n.point[g]=B,g++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(O),B.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[m]=B,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==M||P.numSpotMaps!==E||P.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,P.directionalLength=d,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=M,P.numSpotMaps=E,P.numLightProbes=T,n.version=$y++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),h++}else if(x.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function Ad(r){const t=new Zy(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Jy(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Ad(r),t.set(i,[a])):s>=o.length?(a=new Ad(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class jy extends Er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qy extends Er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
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
}`;function nS(r,t,e){let n=new ef;const i=new ft,s=new ft,o=new Ce,a=new jy({depthPacking:Dg}),l=new Qy,c={},u=e.maxTextureSize,h={[xr]:dn,[dn]:xr,[In]:In},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Gt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gp;let m=this.type;this.render=function(A,T,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const N=r.getRenderTarget(),v=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Yi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=m!==ki&&this.type===ki,z=m===ki&&this.type!==ki;for(let q=0,B=A.length;q<B;q++){const X=A[q],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const at=W.getFrameExtents();if(i.multiply(at),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/at.x),i.x=s.x*at.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/at.y),i.y=s.y*at.y,W.mapSize.y=s.y)),W.map===null||O===!0||z===!0){const ht=this.type!==ki?{minFilter:On,magFilter:On}:{};W.map!==null&&W.map.dispose(),W.map=new Si(i.x,i.y,ht),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const L=W.getViewportCount();for(let ht=0;ht<L;ht++){const Ft=W.getViewport(ht);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),I.viewport(o),W.updateMatrices(X,ht),n=W.getFrustum(),M(T,P,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===ki&&y(W,P),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(N,v,w)};function y(A,T){const P=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Si(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(T,null,P,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(T,null,P,d,_,null)}function x(A,T,P,N){let v=null;const w=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)v=w;else if(v=P.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=v.uuid,O=T.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let q=z[O];q===void 0&&(q=v.clone(),z[O]=q,T.addEventListener("dispose",E)),v=q}if(v.visible=T.visible,v.wireframe=T.wireframe,N===ki?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:h[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=r.properties.get(v);I.light=P}return v}function M(A,T,P,N,v){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ki)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const O=t.update(A),z=A.material;if(Array.isArray(z)){const q=O.groups;for(let B=0,X=q.length;B<X;B++){const W=q[B],at=z[W.materialIndex];if(at&&at.visible){const L=x(A,at,N,v);A.onBeforeShadow(r,A,T,P,O,L,W),r.renderBufferDirect(P,null,O,L,A,W),A.onAfterShadow(r,A,T,P,O,L,W)}}}else if(z.visible){const q=x(A,z,N,v);A.onBeforeShadow(r,A,T,P,O,q,null),r.renderBufferDirect(P,null,O,q,A,null),A.onAfterShadow(r,A,T,P,O,q,null)}}const I=A.children;for(let O=0,z=I.length;O<z;O++)M(I[O],T,P,N,v)}function E(A){A.target.removeEventListener("dispose",E);for(const P in c){const N=c[P],v=A.target.uuid;v in N&&(N[v].dispose(),delete N[v])}}}const iS={[Cu]:Ru,[Pu]:Iu,[Lu]:Uu,[eo]:Du,[Ru]:Cu,[Iu]:Pu,[Uu]:Lu,[Du]:eo};function rS(r){function t(){let F=!1;const ot=new Ce;let J=null;const it=new Ce(0,0,0,0);return{setMask:function(vt){J!==vt&&!F&&(r.colorMask(vt,vt,vt,vt),J=vt)},setLocked:function(vt){F=vt},setClear:function(vt,K,yt,xt,te){te===!0&&(vt*=xt,K*=xt,yt*=xt),ot.set(vt,K,yt,xt),it.equals(ot)===!1&&(r.clearColor(vt,K,yt,xt),it.copy(ot))},reset:function(){F=!1,J=null,it.set(-1,0,0,0)}}}function e(){let F=!1,ot=!1,J=null,it=null,vt=null;return{setReversed:function(K){ot=K},setTest:function(K){K?_t(r.DEPTH_TEST):ct(r.DEPTH_TEST)},setMask:function(K){J!==K&&!F&&(r.depthMask(K),J=K)},setFunc:function(K){if(ot&&(K=iS[K]),it!==K){switch(K){case Cu:r.depthFunc(r.NEVER);break;case Ru:r.depthFunc(r.ALWAYS);break;case Pu:r.depthFunc(r.LESS);break;case eo:r.depthFunc(r.LEQUAL);break;case Lu:r.depthFunc(r.EQUAL);break;case Du:r.depthFunc(r.GEQUAL);break;case Iu:r.depthFunc(r.GREATER);break;case Uu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=K}},setLocked:function(K){F=K},setClear:function(K){vt!==K&&(r.clearDepth(K),vt=K)},reset:function(){F=!1,J=null,it=null,vt=null}}}function n(){let F=!1,ot=null,J=null,it=null,vt=null,K=null,yt=null,xt=null,te=null;return{setTest:function(qt){F||(qt?_t(r.STENCIL_TEST):ct(r.STENCIL_TEST))},setMask:function(qt){ot!==qt&&!F&&(r.stencilMask(qt),ot=qt)},setFunc:function(qt,Rt,Dt){(J!==qt||it!==Rt||vt!==Dt)&&(r.stencilFunc(qt,Rt,Dt),J=qt,it=Rt,vt=Dt)},setOp:function(qt,Rt,Dt){(K!==qt||yt!==Rt||xt!==Dt)&&(r.stencilOp(qt,Rt,Dt),K=qt,yt=Rt,xt=Dt)},setLocked:function(qt){F=qt},setClear:function(qt){te!==qt&&(r.clearStencil(qt),te=qt)},reset:function(){F=!1,ot=null,J=null,it=null,vt=null,K=null,yt=null,xt=null,te=null}}}const i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,y=null,x=null,M=null,E=null,A=new Kt(0,0,0),T=0,P=!1,N=null,v=null,w=null,I=null,O=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,B=0;const X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=B>=2);let W=null,at={};const L=r.getParameter(r.SCISSOR_BOX),ht=r.getParameter(r.VIEWPORT),Ft=new Ce().fromArray(L),mt=new Ce().fromArray(ht);function V(F,ot,J,it){const vt=new Uint8Array(4),K=r.createTexture();r.bindTexture(F,K),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let yt=0;yt<J;yt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,vt):r.texImage2D(ot+yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,vt);return K}const Q={};Q[r.TEXTURE_2D]=V(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=V(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=V(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=V(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),_t(r.DEPTH_TEST),s.setFunc(eo),ut(!1),st(Ff),_t(r.CULL_FACE),R(Yi);function _t(F){c[F]!==!0&&(r.enable(F),c[F]=!0)}function ct(F){c[F]!==!1&&(r.disable(F),c[F]=!1)}function wt(F,ot){return u[F]!==ot?(r.bindFramebuffer(F,ot),u[F]=ot,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ot),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function Et(F,ot){let J=f,it=!1;if(F){J=h.get(ot),J===void 0&&(J=[],h.set(ot,J));const vt=F.textures;if(J.length!==vt.length||J[0]!==r.COLOR_ATTACHMENT0){for(let K=0,yt=vt.length;K<yt;K++)J[K]=r.COLOR_ATTACHMENT0+K;J.length=vt.length,it=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,it=!0);it&&r.drawBuffers(J)}function zt(F){return d!==F?(r.useProgram(F),d=F,!0):!1}const Bt={[Gr]:r.FUNC_ADD,[ug]:r.FUNC_SUBTRACT,[hg]:r.FUNC_REVERSE_SUBTRACT};Bt[fg]=r.MIN,Bt[dg]=r.MAX;const tt={[pg]:r.ZERO,[mg]:r.ONE,[gg]:r.SRC_COLOR,[Eu]:r.SRC_ALPHA,[Sg]:r.SRC_ALPHA_SATURATE,[Mg]:r.DST_COLOR,[vg]:r.DST_ALPHA,[_g]:r.ONE_MINUS_SRC_COLOR,[Au]:r.ONE_MINUS_SRC_ALPHA,[yg]:r.ONE_MINUS_DST_COLOR,[xg]:r.ONE_MINUS_DST_ALPHA,[wg]:r.CONSTANT_COLOR,[Tg]:r.ONE_MINUS_CONSTANT_COLOR,[bg]:r.CONSTANT_ALPHA,[Eg]:r.ONE_MINUS_CONSTANT_ALPHA};function R(F,ot,J,it,vt,K,yt,xt,te,qt){if(F===Yi){g===!0&&(ct(r.BLEND),g=!1);return}if(g===!1&&(_t(r.BLEND),g=!0),F!==cg){if(F!==_||qt!==P){if((p!==Gr||x!==Gr)&&(r.blendEquation(r.FUNC_ADD),p=Gr,x=Gr),qt)switch(F){case Xs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.ONE,r.ONE);break;case Bf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,y=null,M=null,E=null,A.set(0,0,0),T=0,_=F,P=qt}return}vt=vt||ot,K=K||J,yt=yt||it,(ot!==p||vt!==x)&&(r.blendEquationSeparate(Bt[ot],Bt[vt]),p=ot,x=vt),(J!==m||it!==y||K!==M||yt!==E)&&(r.blendFuncSeparate(tt[J],tt[it],tt[K],tt[yt]),m=J,y=it,M=K,E=yt),(xt.equals(A)===!1||te!==T)&&(r.blendColor(xt.r,xt.g,xt.b,te),A.copy(xt),T=te),_=F,P=!1}function lt(F,ot){F.side===In?ct(r.CULL_FACE):_t(r.CULL_FACE);let J=F.side===dn;ot&&(J=!J),ut(J),F.blending===Xs&&F.transparent===!1?R(Yi):R(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),i.setMask(F.colorWrite);const it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Z(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(r.SAMPLE_ALPHA_TO_COVERAGE):ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function ut(F){N!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),N=F)}function st(F){F!==ag?(_t(r.CULL_FACE),F!==v&&(F===Ff?r.cullFace(r.BACK):F===lg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ct(r.CULL_FACE),v=F}function U(F){F!==w&&(q&&r.lineWidth(F),w=F)}function Z(F,ot,J){F?(_t(r.POLYGON_OFFSET_FILL),(I!==ot||O!==J)&&(r.polygonOffset(ot,J),I=ot,O=J)):ct(r.POLYGON_OFFSET_FILL)}function nt(F){F?_t(r.SCISSOR_TEST):ct(r.SCISSOR_TEST)}function C(F){F===void 0&&(F=r.TEXTURE0+z-1),W!==F&&(r.activeTexture(F),W=F)}function S(F,ot,J){J===void 0&&(W===null?J=r.TEXTURE0+z-1:J=W);let it=at[J];it===void 0&&(it={type:void 0,texture:void 0},at[J]=it),(it.type!==F||it.texture!==ot)&&(W!==J&&(r.activeTexture(J),W=J),r.bindTexture(F,ot||Q[F]),it.type=F,it.texture=ot)}function H(){const F=at[W];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(F){Ft.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Ft.copy(F))}function Ct(F){mt.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),mt.copy(F))}function Qt(F,ot){let J=l.get(ot);J===void 0&&(J=new WeakMap,l.set(ot,J));let it=J.get(F);it===void 0&&(it=r.getUniformBlockIndex(ot,F.name),J.set(F,it))}function Yt(F,ot){const it=l.get(ot).get(F);a.get(ot)!==it&&(r.uniformBlockBinding(ot,it,F.__bindingPointIndex),a.set(ot,it))}function ne(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},W=null,at={},u={},h=new WeakMap,f=[],d=null,g=!1,_=null,p=null,m=null,y=null,x=null,M=null,E=null,A=new Kt(0,0,0),T=0,P=!1,N=null,v=null,w=null,I=null,O=null,Ft.set(0,0,r.canvas.width,r.canvas.height),mt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:_t,disable:ct,bindFramebuffer:wt,drawBuffers:Et,useProgram:zt,setBlending:R,setMaterial:lt,setFlipSided:ut,setCullFace:st,setLineWidth:U,setPolygonOffset:Z,setScissorTest:nt,activeTexture:C,bindTexture:S,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:At,texImage3D:Ut,updateUBOMapping:Qt,uniformBlockBinding:Yt,texStorage2D:Zt,texStorage3D:dt,texSubImage2D:j,texSubImage3D:It,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:Xt,viewport:Ct,reset:ne}}function Cd(r,t,e,n){const i=sS(n);switch(e){case Qp:return r*t;case em:return r*t;case nm:return r*t*2;case $h:return r*t/i.components*i.byteLength;case Kh:return r*t/i.components*i.byteLength;case im:return r*t*2/i.components*i.byteLength;case Zh:return r*t*2/i.components*i.byteLength;case tm:return r*t*3/i.components*i.byteLength;case yi:return r*t*4/i.components*i.byteLength;case Jh:return r*t*4/i.components*i.byteLength;case El:case Al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Rl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case zu:case Gu:return Math.max(r,16)*Math.max(t,8)/4;case Bu:case ku:return Math.max(r,8)*Math.max(t,8)/2;case Hu:case Vu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case qu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case $u:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ju:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Qu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Pl:case sh:case oh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case rm:case ah:return Math.ceil(r/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sS(r){switch(r){case Ki:case Zp:return{byteLength:1,components:1};case ha:case Jp:case qi:return{byteLength:2,components:1};case Yh:case qh:return{byteLength:2,components:4};case ns:case Xh:case Ci:return{byteLength:4,components:1};case jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function oS(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):da("canvas")}function _(C,S,H){let et=1;const rt=nt(C);if((rt.width>H||rt.height>H)&&(et=H/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(et*rt.width),It=Math.floor(et*rt.height);h===void 0&&(h=g(j,It));const pt=S?g(j,It):h;return pt.width=j,pt.height=It,pt.getContext("2d").drawImage(C,0,0,j,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+j+"x"+It+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==On&&C.minFilter!==xi}function m(C){r.generateMipmap(C)}function y(C,S,H,et,rt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=S;if(S===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8)),S===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),S===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8)),S===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),S===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),S===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),S===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),S===r.RGBA){const It=rt?Wl:ve.getTransfer(et);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=It===Ie?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,S){let H;return C?S===null||S===ns||S===ro?H=r.DEPTH24_STENCIL8:S===Ci?H=r.DEPTH32F_STENCIL8:S===ha&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ns||S===ro?H=r.DEPTH_COMPONENT24:S===Ci?H=r.DEPTH_COMPONENT32F:S===ha&&(H=r.DEPTH_COMPONENT16),H}function M(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==On&&C.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&u.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),N(S)}function T(C){const S=n.get(C);if(S.__webglInit===void 0)return;const H=C.source,et=f.get(H);if(et){const rt=et[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&P(C),Object.keys(et).length===0&&f.delete(H)}n.remove(C)}function P(C){const S=n.get(C);r.deleteTexture(S.__webglTexture);const H=C.source,et=f.get(H);delete et[S.__cacheKey],o.memory.textures--}function N(C){const S=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let rt=0;rt<S.__webglFramebuffer[et].length;rt++)r.deleteFramebuffer(S.__webglFramebuffer[et][rt]);else r.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)r.deleteFramebuffer(S.__webglFramebuffer[et]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=C.textures;for(let et=0,rt=H.length;et<rt;et++){const j=n.get(H[et]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[et])}n.remove(C)}let v=0;function w(){v=0}function I(){const C=v;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),v+=1,C}function O(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function z(C,S){const H=n.get(C);if(C.isVideoTexture&&U(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(H,C,S);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+S)}function q(C,S){const H=n.get(C);if(C.version>0&&H.__version!==C.version){mt(H,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+S)}function B(C,S){const H=n.get(C);if(C.version>0&&H.__version!==C.version){mt(H,C,S);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+S)}function X(C,S){const H=n.get(C);if(C.version>0&&H.__version!==C.version){V(H,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+S)}const W={[ua]:r.REPEAT,[Vr]:r.CLAMP_TO_EDGE,[Fu]:r.MIRRORED_REPEAT},at={[On]:r.NEAREST,[Pg]:r.NEAREST_MIPMAP_NEAREST,[Ua]:r.NEAREST_MIPMAP_LINEAR,[xi]:r.LINEAR,[Tc]:r.LINEAR_MIPMAP_NEAREST,[Wr]:r.LINEAR_MIPMAP_LINEAR},L={[Ug]:r.NEVER,[kg]:r.ALWAYS,[Ng]:r.LESS,[om]:r.LEQUAL,[Og]:r.EQUAL,[zg]:r.GEQUAL,[Fg]:r.GREATER,[Bg]:r.NOTEQUAL};function ht(C,S){if(S.type===Ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xi||S.magFilter===Tc||S.magFilter===Ua||S.magFilter===Wr||S.minFilter===xi||S.minFilter===Tc||S.minFilter===Ua||S.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,W[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,W[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,W[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,at[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,L[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===On||S.minFilter!==Ua&&S.minFilter!==Wr||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const et=S.source;let rt=f.get(et);rt===void 0&&(rt={},f.set(et,rt));const j=O(S);if(j!==C.__cacheKey){rt[j]===void 0&&(rt[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[j].usedTimes++;const It=rt[C.__cacheKey];It!==void 0&&(rt[C.__cacheKey].usedTimes--,It.usedTimes===0&&P(S)),C.__cacheKey=j,C.__webglTexture=rt[j].texture}return H}function mt(C,S,H){let et=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=r.TEXTURE_3D);const rt=Ft(C,S),j=S.source;e.bindTexture(et,C.__webglTexture,r.TEXTURE0+H);const It=n.get(j);if(j.version!==It.__version||rt===!0){e.activeTexture(r.TEXTURE0+H);const pt=ve.getPrimaries(ve.workingColorSpace),St=S.colorSpace===ar?null:ve.getPrimaries(S.colorSpace),Zt=S.colorSpace===ar||pt===St?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let dt=_(S.image,!1,i.maxTextureSize);dt=Z(S,dt);const At=s.convert(S.format,S.colorSpace),Ut=s.convert(S.type);let Xt=y(S.internalFormat,At,Ut,S.colorSpace,S.isVideoTexture);ht(et,S);let Ct;const Qt=S.mipmaps,Yt=S.isVideoTexture!==!0,ne=It.__version===void 0||rt===!0,F=j.dataReady,ot=M(S,dt);if(S.isDepthTexture)Xt=x(S.format===so,S.type),ne&&(Yt?e.texStorage2D(r.TEXTURE_2D,1,Xt,dt.width,dt.height):e.texImage2D(r.TEXTURE_2D,0,Xt,dt.width,dt.height,0,At,Ut,null));else if(S.isDataTexture)if(Qt.length>0){Yt&&ne&&e.texStorage2D(r.TEXTURE_2D,ot,Xt,Qt[0].width,Qt[0].height);for(let J=0,it=Qt.length;J<it;J++)Ct=Qt[J],Yt?F&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ut,Ct.data):e.texImage2D(r.TEXTURE_2D,J,Xt,Ct.width,Ct.height,0,At,Ut,Ct.data);S.generateMipmaps=!1}else Yt?(ne&&e.texStorage2D(r.TEXTURE_2D,ot,Xt,dt.width,dt.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt.width,dt.height,At,Ut,dt.data)):e.texImage2D(r.TEXTURE_2D,0,Xt,dt.width,dt.height,0,At,Ut,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Xt,Qt[0].width,Qt[0].height,dt.depth);for(let J=0,it=Qt.length;J<it;J++)if(Ct=Qt[J],S.format!==yi)if(At!==null)if(Yt){if(F)if(S.layerUpdates.size>0){const vt=Cd(Ct.width,Ct.height,S.format,S.type);for(const K of S.layerUpdates){const yt=Ct.data.subarray(K*vt/Ct.data.BYTES_PER_ELEMENT,(K+1)*vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,K,Ct.width,Ct.height,1,At,yt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,dt.depth,At,Ct.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Xt,Ct.width,Ct.height,dt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,dt.depth,At,Ut,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,J,Xt,Ct.width,Ct.height,dt.depth,0,At,Ut,Ct.data)}else{Yt&&ne&&e.texStorage2D(r.TEXTURE_2D,ot,Xt,Qt[0].width,Qt[0].height);for(let J=0,it=Qt.length;J<it;J++)Ct=Qt[J],S.format!==yi?At!==null?Yt?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,J,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?F&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ut,Ct.data):e.texImage2D(r.TEXTURE_2D,J,Xt,Ct.width,Ct.height,0,At,Ut,Ct.data)}else if(S.isDataArrayTexture)if(Yt){if(ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Xt,dt.width,dt.height,dt.depth),F)if(S.layerUpdates.size>0){const J=Cd(dt.width,dt.height,S.format,S.type);for(const it of S.layerUpdates){const vt=dt.data.subarray(it*J/dt.data.BYTES_PER_ELEMENT,(it+1)*J/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,it,dt.width,dt.height,1,At,Ut,vt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,Ut,dt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Xt,dt.width,dt.height,dt.depth,0,At,Ut,dt.data);else if(S.isData3DTexture)Yt?(ne&&e.texStorage3D(r.TEXTURE_3D,ot,Xt,dt.width,dt.height,dt.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,Ut,dt.data)):e.texImage3D(r.TEXTURE_3D,0,Xt,dt.width,dt.height,dt.depth,0,At,Ut,dt.data);else if(S.isFramebufferTexture){if(ne)if(Yt)e.texStorage2D(r.TEXTURE_2D,ot,Xt,dt.width,dt.height);else{let J=dt.width,it=dt.height;for(let vt=0;vt<ot;vt++)e.texImage2D(r.TEXTURE_2D,vt,Xt,J,it,0,At,Ut,null),J>>=1,it>>=1}}else if(Qt.length>0){if(Yt&&ne){const J=nt(Qt[0]);e.texStorage2D(r.TEXTURE_2D,ot,Xt,J.width,J.height)}for(let J=0,it=Qt.length;J<it;J++)Ct=Qt[J],Yt?F&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,At,Ut,Ct):e.texImage2D(r.TEXTURE_2D,J,Xt,At,Ut,Ct);S.generateMipmaps=!1}else if(Yt){if(ne){const J=nt(dt);e.texStorage2D(r.TEXTURE_2D,ot,Xt,J.width,J.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,At,Ut,dt)}else e.texImage2D(r.TEXTURE_2D,0,Xt,At,Ut,dt);p(S)&&m(et),It.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function V(C,S,H){if(S.image.length!==6)return;const et=Ft(C,S),rt=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+H);const j=n.get(rt);if(rt.version!==j.__version||et===!0){e.activeTexture(r.TEXTURE0+H);const It=ve.getPrimaries(ve.workingColorSpace),pt=S.colorSpace===ar?null:ve.getPrimaries(S.colorSpace),St=S.colorSpace===ar||It===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,dt=S.image[0]&&S.image[0].isDataTexture,At=[];for(let it=0;it<6;it++)!Zt&&!dt?At[it]=_(S.image[it],!0,i.maxCubemapSize):At[it]=dt?S.image[it].image:S.image[it],At[it]=Z(S,At[it]);const Ut=At[0],Xt=s.convert(S.format,S.colorSpace),Ct=s.convert(S.type),Qt=y(S.internalFormat,Xt,Ct,S.colorSpace),Yt=S.isVideoTexture!==!0,ne=j.__version===void 0||et===!0,F=rt.dataReady;let ot=M(S,Ut);ht(r.TEXTURE_CUBE_MAP,S);let J;if(Zt){Yt&&ne&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Qt,Ut.width,Ut.height);for(let it=0;it<6;it++){J=At[it].mipmaps;for(let vt=0;vt<J.length;vt++){const K=J[vt];S.format!==yi?Xt!==null?Yt?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,0,0,K.width,K.height,Xt,K.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,Qt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,0,0,K.width,K.height,Xt,Ct,K.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,Qt,K.width,K.height,0,Xt,Ct,K.data)}}}else{if(J=S.mipmaps,Yt&&ne){J.length>0&&ot++;const it=nt(At[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Qt,it.width,it.height)}for(let it=0;it<6;it++)if(dt){Yt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,At[it].width,At[it].height,Xt,Ct,At[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Qt,At[it].width,At[it].height,0,Xt,Ct,At[it].data);for(let vt=0;vt<J.length;vt++){const yt=J[vt].image[it].image;Yt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,0,0,yt.width,yt.height,Xt,Ct,yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,Qt,yt.width,yt.height,0,Xt,Ct,yt.data)}}else{Yt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Xt,Ct,At[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Qt,Xt,Ct,At[it]);for(let vt=0;vt<J.length;vt++){const K=J[vt];Yt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,0,0,Xt,Ct,K.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,Qt,Xt,Ct,K.image[it])}}}p(S)&&m(r.TEXTURE_CUBE_MAP),j.__version=rt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,H,et,rt,j){const It=s.convert(H.format,H.colorSpace),pt=s.convert(H.type),St=y(H.internalFormat,It,pt,H.colorSpace);if(!n.get(S).__hasExternalTextures){const dt=Math.max(1,S.width>>j),At=Math.max(1,S.height>>j);rt===r.TEXTURE_3D||rt===r.TEXTURE_2D_ARRAY?e.texImage3D(rt,j,St,dt,At,S.depth,0,It,pt,null):e.texImage2D(rt,j,St,dt,At,0,It,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),st(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,rt,n.get(H).__webglTexture,0,ut(S)):(rt===r.TEXTURE_2D||rt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,rt,n.get(H).__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function _t(C,S,H){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const et=S.depthTexture,rt=et&&et.isDepthTexture?et.type:null,j=x(S.stencilBuffer,rt),It=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=ut(S);st(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,j,S.width,S.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,j,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,j,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,It,r.RENDERBUFFER,C)}else{const et=S.textures;for(let rt=0;rt<et.length;rt++){const j=et[rt],It=s.convert(j.format,j.colorSpace),pt=s.convert(j.type),St=y(j.internalFormat,It,pt,j.colorSpace),Zt=ut(S);H&&st(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,St,S.width,S.height):st(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt,St,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,St,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ct(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const et=n.get(S.depthTexture).__webglTexture,rt=ut(S);if(S.depthTexture.format===Ys)st(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,rt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(S.depthTexture.format===so)st(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,rt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function wt(C){const S=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=et}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ct(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=r.createRenderbuffer(),_t(S.__webglDepthbuffer[et],C,!1);else{const rt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),_t(S.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Et(C,S,H){const et=n.get(C);S!==void 0&&Q(et.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&wt(C)}function zt(C){const S=C.texture,H=n.get(C),et=n.get(S);C.addEventListener("dispose",A);const rt=C.textures,j=C.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=S.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[pt]=[];for(let St=0;St<S.mipmaps.length;St++)H.__webglFramebuffer[pt][St]=r.createFramebuffer()}else H.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)H.__webglFramebuffer[pt]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(It)for(let pt=0,St=rt.length;pt<St;pt++){const Zt=n.get(rt[pt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&st(C)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){const St=rt[pt];H.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[pt]);const Zt=s.convert(St.format,St.colorSpace),dt=s.convert(St.type),At=y(St.internalFormat,Zt,dt,St.colorSpace,C.isXRRenderTarget===!0),Ut=ut(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,At,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,H.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),ht(r.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)Q(H.__webglFramebuffer[pt][St],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else Q(H.__webglFramebuffer[pt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(S)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let pt=0,St=rt.length;pt<St;pt++){const Zt=rt[pt],dt=n.get(Zt);e.bindTexture(r.TEXTURE_2D,dt.__webglTexture),ht(r.TEXTURE_2D,Zt),Q(H.__webglFramebuffer,C,Zt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),p(Zt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,et.__webglTexture),ht(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)Q(H.__webglFramebuffer[St],C,S,r.COLOR_ATTACHMENT0,pt,St);else Q(H.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,pt,0);p(S)&&m(pt),e.unbindTexture()}C.depthBuffer&&wt(C)}function Bt(C){const S=C.textures;for(let H=0,et=S.length;H<et;H++){const rt=S[H];if(p(rt)){const j=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,It=n.get(rt).__webglTexture;e.bindTexture(j,It),m(j),e.unbindTexture()}}}const tt=[],R=[];function lt(C){if(C.samples>0){if(st(C)===!1){const S=C.textures,H=C.width,et=C.height;let rt=r.COLOR_BUFFER_BIT;const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,It=n.get(C),pt=S.length>1;if(pt)for(let St=0;St<S.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,It.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,It.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let St=0;St<S.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,It.__webglColorRenderbuffer[St]);const Zt=n.get(S[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Zt,0)}r.blitFramebuffer(0,0,H,et,0,0,H,et,rt,r.NEAREST),l===!0&&(tt.length=0,R.length=0,tt.push(r.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(tt.push(j),R.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,R)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let St=0;St<S.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,It.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,It.__webglColorRenderbuffer[St]);const Zt=n.get(S[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,It.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,Zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function ut(C){return Math.min(i.maxSamples,C.samples)}function st(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function U(C){const S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Z(C,S){const H=C.colorSpace,et=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==br&&H!==ar&&(ve.getTransfer(H)===Ie?(et!==yi||rt!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=w,this.setTexture2D=z,this.setTexture2DArray=q,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=Et,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=st}function aS(r,t){function e(n,i=ar){let s;const o=ve.getTransfer(i);if(n===Ki)return r.UNSIGNED_BYTE;if(n===Yh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===qh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===jp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Zp)return r.BYTE;if(n===Jp)return r.SHORT;if(n===ha)return r.UNSIGNED_SHORT;if(n===Xh)return r.INT;if(n===ns)return r.UNSIGNED_INT;if(n===Ci)return r.FLOAT;if(n===qi)return r.HALF_FLOAT;if(n===Qp)return r.ALPHA;if(n===tm)return r.RGB;if(n===yi)return r.RGBA;if(n===em)return r.LUMINANCE;if(n===nm)return r.LUMINANCE_ALPHA;if(n===Ys)return r.DEPTH_COMPONENT;if(n===so)return r.DEPTH_STENCIL;if(n===$h)return r.RED;if(n===Kh)return r.RED_INTEGER;if(n===im)return r.RG;if(n===Zh)return r.RG_INTEGER;if(n===Jh)return r.RGBA_INTEGER;if(n===El||n===Al||n===Cl||n===Rl)if(o===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===El)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===El)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bu||n===zu||n===ku||n===Gu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hu||n===Vu||n===Wu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hu||n===Vu)return o===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xu||n===Yu||n===qu||n===$u||n===Ku||n===Zu||n===Ju||n===ju||n===Qu||n===th||n===eh||n===nh||n===ih||n===rh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ku)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ju)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ju)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===sh||n===oh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Pl)return o===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rm||n===ah||n===lh||n===ch)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class lS extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class cn extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cS={type:"move"};class jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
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

}`;class fS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new pn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xe({vertexShader:uS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Mr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dS extends _o{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const _=new fS,p=e.getContextAttributes();let m=null,y=null;const x=[],M=[],E=new ft;let A=null;const T=new $n;T.layers.enable(1),T.viewport=new Ce;const P=new $n;P.layers.enable(2),P.viewport=new Ce;const N=[T,P],v=new lS;v.layers.enable(1),v.layers.enable(2);let w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=x[V];return Q===void 0&&(Q=new jc,x[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=x[V];return Q===void 0&&(Q=new jc,x[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=x[V];return Q===void 0&&(Q=new jc,x[V]=Q),Q.getHandSpace()};function O(V){const Q=M.indexOf(V.inputSource);if(Q===-1)return;const _t=x[Q];_t!==void 0&&(_t.update(V.inputSource,V.frame,c||o),_t.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",q);for(let V=0;V<x.length;V++){const Q=M[V];Q!==null&&(M[V]=null,x[V].disconnect(Q))}w=null,I=null,_.reset(),t.setRenderTarget(m),d=null,f=null,h=null,i=null,y=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Si(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,_t=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?so:Ys,_t=p.stencil?ro:ns);const wt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer(wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Si(f.textureWidth,f.textureHeight,{format:yi,type:Ki,depthTexture:new _m(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(V){for(let Q=0;Q<V.removed.length;Q++){const _t=V.removed[Q],ct=M.indexOf(_t);ct>=0&&(M[ct]=null,x[ct].disconnect(_t))}for(let Q=0;Q<V.added.length;Q++){const _t=V.added[Q];let ct=M.indexOf(_t);if(ct===-1){for(let Et=0;Et<x.length;Et++)if(Et>=M.length){M.push(_t),ct=Et;break}else if(M[Et]===null){M[Et]=_t,ct=Et;break}if(ct===-1)break}const wt=x[ct];wt&&wt.connect(_t)}}const B=new D,X=new D;function W(V,Q,_t){B.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(_t.matrixWorld);const ct=B.distanceTo(X),wt=Q.projectionMatrix.elements,Et=_t.projectionMatrix.elements,zt=wt[14]/(wt[10]-1),Bt=wt[14]/(wt[10]+1),tt=(wt[9]+1)/wt[5],R=(wt[9]-1)/wt[5],lt=(wt[8]-1)/wt[0],ut=(Et[8]+1)/Et[0],st=zt*lt,U=zt*ut,Z=ct/(-lt+ut),nt=Z*-lt;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(nt),V.translateZ(Z),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),wt[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const C=zt+Z,S=Bt+Z,H=st-nt,et=U+(ct-nt),rt=tt*Bt/S*C,j=R*Bt/S*C;V.projectionMatrix.makePerspective(H,et,rt,j,C,S),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function at(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let Q=V.near,_t=V.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),v.near=P.near=T.near=Q,v.far=P.far=T.far=_t,(w!==v.near||I!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,I=v.far);const ct=V.parent,wt=v.cameras;at(v,ct);for(let Et=0;Et<wt.length;Et++)at(wt[Et],ct);wt.length===2?W(v,T,P):v.projectionMatrix.copy(T.projectionMatrix),L(V,v,ct)};function L(V,Q,_t){_t===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(_t.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=fa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ht=null;function Ft(V,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){const _t=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ct=!1;_t.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Et=0;Et<_t.length;Et++){const zt=_t[Et];let Bt=null;if(d!==null)Bt=d.getViewport(zt);else{const R=h.getViewSubImage(f,zt);Bt=R.viewport,Et===0&&(t.setRenderTargetTextures(y,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let tt=N[Et];tt===void 0&&(tt=new $n,tt.layers.enable(Et),tt.viewport=new Ce,N[Et]=tt),tt.matrix.fromArray(zt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(zt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Et===0&&(v.matrix.copy(tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push(tt)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Et=h.getDepthInformation(_t[0]);Et&&Et.isValid&&Et.texture&&_.init(t,Et,i.renderState)}}for(let _t=0;_t<x.length;_t++){const ct=M[_t],wt=x[_t];ct!==null&&wt!==void 0&&wt.update(ct,Q,c||o)}ht&&ht(V,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const mt=new gm;mt.setAnimationLoop(Ft),this.setAnimationLoop=function(V){ht=V},this.dispose=function(){}}}const Ir=new wi,pS=new _e;function mS(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,dm(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,M=y.envMapRotation;x&&(p.envMap.value=x,Ir.copy(M),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),p.envMapRotation.value.setFromMatrix4(pS.makeRotationFromEuler(Ir)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gS(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=u(y),i[y.id]=M,y.addEventListener("dispose",p));const E=x.program;n.updateUBOMapping(y,E);const A=t.render.frame;s[y.id]!==A&&(f(y),s[y.id]=A)}function u(y){const x=h();y.__bindingPointIndex=x;const M=r.createBuffer(),E=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,E,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],M=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let A=0,T=M.length;A<T;A++){const P=Array.isArray(M[A])?M[A]:[M[A]];for(let N=0,v=P.length;N<v;N++){const w=P[N];if(d(w,A,N,E)===!0){const I=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let z=0;for(let q=0;q<O.length;q++){const B=O[q],X=_(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,I+z,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,x,M,E){const A=y.value,T=x+"_"+M;if(E[T]===void 0)return typeof A=="number"||typeof A=="boolean"?E[T]=A:E[T]=A.clone(),!0;{const P=E[T];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[T]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){const x=y.uniforms;let M=0;const E=16;for(let T=0,P=x.length;T<P;T++){const N=Array.isArray(x[T])?x[T]:[x[T]];for(let v=0,w=N.length;v<w;v++){const I=N[v],O=Array.isArray(I.value)?I.value:[I.value];for(let z=0,q=O.length;z<q;z++){const B=O[z],X=_(B),W=M%E,at=W%X.boundary,L=W+at;M+=at,L!==0&&E-L<X.storage&&(M+=E-L),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=X.storage}}}const A=M%E;return A>0&&(M+=E-A),y.__size=M,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class _S{constructor(t={}){const{canvas:e=s_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=dr,this.toneMappingExposure=1;const x=this;let M=!1,E=0,A=0,T=null,P=-1,N=null;const v=new Ce,w=new Ce;let I=null;const O=new Kt(0);let z=0,q=e.width,B=e.height,X=1,W=null,at=null;const L=new Ce(0,0,q,B),ht=new Ce(0,0,q,B);let Ft=!1;const mt=new ef;let V=!1,Q=!1;const _t=new _e,ct=new _e,wt=new D,Et=new Ce,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function tt(){return T===null?X:1}let R=n;function lt(b,G){return e.getContext(b,G)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vh}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",K,!1),R===null){const G="webgl2";if(R=lt(G,b),R===null)throw lt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ut,st,U,Z,nt,C,S,H,et,rt,j,It,pt,St,Zt,dt,At,Ut,Xt,Ct,Qt,Yt,ne,F;function ot(){ut=new SM(R),ut.init(),Yt=new aS(R,ut),st=new gM(R,ut,t,Yt),U=new rS(R),st.reverseDepthBuffer&&U.buffers.depth.setReversed(!0),Z=new bM(R),nt=new Vy,C=new oS(R,ut,U,nt,st,Yt,Z),S=new vM(x),H=new yM(x),et=new D_(R),ne=new pM(R,et),rt=new wM(R,et,Z,ne),j=new AM(R,rt,et,Z),Xt=new EM(R,st,C),dt=new _M(nt),It=new Hy(x,S,H,ut,st,ne,dt),pt=new mS(x,nt),St=new Xy,Zt=new Jy(ut),Ut=new dM(x,S,H,U,j,f,l),At=new nS(x,j,st),F=new gS(R,Z,st,U),Ct=new mM(R,ut,Z),Qt=new TM(R,ut,Z),Z.programs=It.programs,x.capabilities=st,x.extensions=ut,x.properties=nt,x.renderLists=St,x.shadowMap=At,x.state=U,x.info=Z}ot();const J=new dS(x,R);this.xr=J,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=ut.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ut.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(q,B,!1))},this.getSize=function(b){return b.set(q,B)},this.setSize=function(b,G,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,B=G,e.width=Math.floor(b*X),e.height=Math.floor(G*X),Y===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(q*X,B*X).floor()},this.setDrawingBufferSize=function(b,G,Y){q=b,B=G,X=Y,e.width=Math.floor(b*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(L)},this.setViewport=function(b,G,Y,$){b.isVector4?L.set(b.x,b.y,b.z,b.w):L.set(b,G,Y,$),U.viewport(v.copy(L).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(ht)},this.setScissor=function(b,G,Y,$){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,G,Y,$),U.scissor(w.copy(ht).multiplyScalar(X).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(b){U.setScissorTest(Ft=b)},this.setOpaqueSort=function(b){W=b},this.setTransparentSort=function(b){at=b},this.getClearColor=function(b){return b.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(b=!0,G=!0,Y=!0){let $=0;if(b){let k=!1;if(T!==null){const gt=T.texture.format;k=gt===Jh||gt===Zh||gt===Kh}if(k){const gt=T.texture.type,Lt=gt===Ki||gt===ns||gt===ha||gt===ro||gt===Yh||gt===qh,bt=Ut.getClearColor(),Tt=Ut.getClearAlpha(),Vt=bt.r,Jt=bt.g,Ht=bt.b;Lt?(d[0]=Vt,d[1]=Jt,d[2]=Ht,d[3]=Tt,R.clearBufferuiv(R.COLOR,0,d)):(g[0]=Vt,g[1]=Jt,g[2]=Ht,g[3]=Tt,R.clearBufferiv(R.COLOR,0,g))}else $|=R.COLOR_BUFFER_BIT}G&&($|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",K,!1),St.dispose(),Zt.dispose(),nt.dispose(),S.dispose(),H.dispose(),j.dispose(),ne.dispose(),F.dispose(),It.dispose(),J.dispose(),J.removeEventListener("sessionstart",jt),J.removeEventListener("sessionend",Mt),kt.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const b=Z.autoReset,G=At.enabled,Y=At.autoUpdate,$=At.needsUpdate,k=At.type;ot(),Z.autoReset=b,At.enabled=G,At.autoUpdate=Y,At.needsUpdate=$,At.type=k}function K(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function yt(b){const G=b.target;G.removeEventListener("dispose",yt),xt(G)}function xt(b){te(b),nt.remove(b)}function te(b){const G=nt.get(b).programs;G!==void 0&&(G.forEach(function(Y){It.releaseProgram(Y)}),b.isShaderMaterial&&It.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Y,$,k,gt){G===null&&(G=zt);const Lt=k.isMesh&&k.matrixWorld.determinant()<0,bt=me(b,G,Y,$,k);U.setMaterial($,Lt);let Tt=Y.index,Vt=1;if($.wireframe===!0){if(Tt=rt.getWireframeAttribute(Y),Tt===void 0)return;Vt=2}const Jt=Y.drawRange,Ht=Y.attributes.position;let fe=Jt.start*Vt,he=(Jt.start+Jt.count)*Vt;gt!==null&&(fe=Math.max(fe,gt.start*Vt),he=Math.min(he,(gt.start+gt.count)*Vt)),Tt!==null?(fe=Math.max(fe,0),he=Math.min(he,Tt.count)):Ht!=null&&(fe=Math.max(fe,0),he=Math.min(he,Ht.count));const Ee=he-fe;if(Ee<0||Ee===1/0)return;ne.setup(k,$,bt,Y,Tt);let rn,se=Ct;if(Tt!==null&&(rn=et.get(Tt),se=Qt,se.setIndex(rn)),k.isMesh)$.wireframe===!0?(U.setLineWidth($.wireframeLinewidth*tt()),se.setMode(R.LINES)):se.setMode(R.TRIANGLES);else if(k.isLine){let Wt=$.linewidth;Wt===void 0&&(Wt=1),U.setLineWidth(Wt*tt()),k.isLineSegments?se.setMode(R.LINES):k.isLineLoop?se.setMode(R.LINE_LOOP):se.setMode(R.LINE_STRIP)}else k.isPoints?se.setMode(R.POINTS):k.isSprite&&se.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)se.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))se.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Wt=k._multiDrawStarts,hn=k._multiDrawCounts,Me=k._multiDrawCount,pi=Tt?et.get(Tt).bytesPerElement:1,fs=nt.get($).currentProgram.getUniforms();for(let Hn=0;Hn<Me;Hn++)fs.setValue(R,"_gl_DrawID",Hn),se.render(Wt[Hn]/pi,hn[Hn])}else if(k.isInstancedMesh)se.renderInstances(fe,Ee,k.count);else if(Y.isInstancedBufferGeometry){const Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,hn=Math.min(Y.instanceCount,Wt);se.renderInstances(fe,Ee,hn)}else se.render(fe,Ee)};function qt(b,G,Y){b.transparent===!0&&b.side===In&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,Ue(b,G,Y),b.side=xr,b.needsUpdate=!0,Ue(b,G,Y),b.side=In):Ue(b,G,Y)}this.compile=function(b,G,Y=null){Y===null&&(Y=b),p=Zt.get(Y),p.init(G),y.push(p),Y.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==Y&&b.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const $=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const gt=k.material;if(gt)if(Array.isArray(gt))for(let Lt=0;Lt<gt.length;Lt++){const bt=gt[Lt];qt(bt,Y,k),$.add(bt)}else qt(gt,Y,k),$.add(gt)}),y.pop(),p=null,$},this.compileAsync=function(b,G,Y=null){const $=this.compile(b,G,Y);return new Promise(k=>{function gt(){if($.forEach(function(Lt){nt.get(Lt).currentProgram.isReady()&&$.delete(Lt)}),$.size===0){k(b);return}setTimeout(gt,10)}ut.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Rt=null;function Dt(b){Rt&&Rt(b)}function jt(){kt.stop()}function Mt(){kt.start()}const kt=new gm;kt.setAnimationLoop(Dt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(b){Rt=b,J.setAnimationLoop(b),b===null?kt.stop():kt.start()},J.addEventListener("sessionstart",jt),J.addEventListener("sessionend",Mt),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,G,T),p=Zt.get(b,y.length),p.init(G),y.push(p),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),mt.setFromProjectionMatrix(ct),Q=this.localClippingEnabled,V=dt.init(this.clippingPlanes,Q),_=St.get(b,m.length),_.init(),m.push(_),J.enabled===!0&&J.isPresenting===!0){const gt=x.xr.getDepthSensingMesh();gt!==null&&Nt(gt,G,-1/0,x.sortObjects)}Nt(b,G,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(W,at),Bt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Bt&&Ut.addToRenderList(_,b),this.info.render.frame++,V===!0&&dt.beginShadows();const Y=p.state.shadowsArray;At.render(Y,b,G),V===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=_.opaque,k=_.transmissive;if(p.setupLights(),G.isArrayCamera){const gt=G.cameras;if(k.length>0)for(let Lt=0,bt=gt.length;Lt<bt;Lt++){const Tt=gt[Lt];Re($,k,b,Tt)}Bt&&Ut.render(b);for(let Lt=0,bt=gt.length;Lt<bt;Lt++){const Tt=gt[Lt];$t(_,b,Tt,Tt.viewport)}}else k.length>0&&Re($,k,b,G),Bt&&Ut.render(b),$t(_,b,G);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(x,b,G),ne.resetDefaultState(),P=-1,N=null,y.pop(),y.length>0?(p=y[y.length-1],V===!0&&dt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Nt(b,G,Y,$){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||mt.intersectsSprite(b)){$&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ct);const Lt=j.update(b),bt=b.material;bt.visible&&_.push(b,Lt,bt,Y,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||mt.intersectsObject(b))){const Lt=j.update(b),bt=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Et.copy(Lt.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(ct)),Array.isArray(bt)){const Tt=Lt.groups;for(let Vt=0,Jt=Tt.length;Vt<Jt;Vt++){const Ht=Tt[Vt],fe=bt[Ht.materialIndex];fe&&fe.visible&&_.push(b,Lt,fe,Y,Et.z,Ht)}}else bt.visible&&_.push(b,Lt,bt,Y,Et.z,null)}}const gt=b.children;for(let Lt=0,bt=gt.length;Lt<bt;Lt++)Nt(gt[Lt],G,Y,$)}function $t(b,G,Y,$){const k=b.opaque,gt=b.transmissive,Lt=b.transparent;p.setupLightsView(Y),V===!0&&dt.setGlobalState(x.clippingPlanes,Y),$&&U.viewport(v.copy($)),k.length>0&&ee(k,G,Y),gt.length>0&&ee(gt,G,Y),Lt.length>0&&ee(Lt,G,Y),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Re(b,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Si(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?qi:Ki,minFilter:Wr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const gt=p.state.transmissionRenderTarget[$.id],Lt=$.viewport||v;gt.setSize(Lt.z,Lt.w);const bt=x.getRenderTarget();x.setRenderTarget(gt),x.getClearColor(O),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&Ut.render(Y);const Tt=x.toneMapping;x.toneMapping=dr;const Vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),V===!0&&dt.setGlobalState(x.clippingPlanes,$),ee(b,Y,$),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ht=0,fe=G.length;Ht<fe;Ht++){const he=G[Ht],Ee=he.object,rn=he.geometry,se=he.material,Wt=he.group;if(se.side===In&&Ee.layers.test($.layers)){const hn=se.side;se.side=dn,se.needsUpdate=!0,be(Ee,Y,$,rn,se,Wt),se.side=hn,se.needsUpdate=!0,Jt=!0}}Jt===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt))}x.setRenderTarget(bt),x.setClearColor(O,z),Vt!==void 0&&($.viewport=Vt),x.toneMapping=Tt}function ee(b,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let k=0,gt=b.length;k<gt;k++){const Lt=b[k],bt=Lt.object,Tt=Lt.geometry,Vt=$===null?Lt.material:$,Jt=Lt.group;bt.layers.test(Y.layers)&&be(bt,G,Y,Tt,Vt,Jt)}}function be(b,G,Y,$,k,gt){b.onBeforeRender(x,G,Y,$,k,gt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(x,G,Y,$,b,gt),k.transparent===!0&&k.side===In&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,x.renderBufferDirect(Y,G,$,k,b,gt),k.side=xr,k.needsUpdate=!0,x.renderBufferDirect(Y,G,$,k,b,gt),k.side=In):x.renderBufferDirect(Y,G,$,k,b,gt),b.onAfterRender(x,G,Y,$,k,gt)}function Ue(b,G,Y){G.isScene!==!0&&(G=zt);const $=nt.get(b),k=p.state.lights,gt=p.state.shadowsArray,Lt=k.state.version,bt=It.getParameters(b,k.state,gt,G,Y),Tt=It.getProgramCacheKey(bt);let Vt=$.programs;$.environment=b.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(b.isMeshStandardMaterial?H:S).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",yt),Vt=new Map,$.programs=Vt);let Jt=Vt.get(Tt);if(Jt!==void 0){if($.currentProgram===Jt&&$.lightsStateVersion===Lt)return xe(b,bt),Jt}else bt.uniforms=It.getUniforms(b),b.onBeforeCompile(bt,x),Jt=It.acquireProgram(bt,Tt),Vt.set(Tt,Jt),$.uniforms=bt.uniforms;const Ht=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=dt.uniform),xe(b,bt),$.needsLights=Ne(b),$.lightsStateVersion=Lt,$.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMap.value=k.state.directionalShadowMap,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotShadowMap.value=k.state.spotShadowMap,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMap.value=k.state.pointShadowMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=Jt,$.uniformsList=null,Jt}function Se(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=Dl.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function xe(b,G){const Y=nt.get(b);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function me(b,G,Y,$,k){G.isScene!==!0&&(G=zt),C.resetTextureUnits();const gt=G.fog,Lt=$.isMeshStandardMaterial?G.environment:null,bt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:br,Tt=($.isMeshStandardMaterial?H:S).get($.envMap||Lt),Vt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Jt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!Y.morphAttributes.position,fe=!!Y.morphAttributes.normal,he=!!Y.morphAttributes.color;let Ee=dr;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ee=x.toneMapping);const rn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,se=rn!==void 0?rn.length:0,Wt=nt.get($),hn=p.state.lights;if(V===!0&&(Q===!0||b!==N)){const ii=b===N&&$.id===P;dt.setState($,b,ii)}let Me=!1;$.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==hn.state.version||Wt.outputColorSpace!==bt||k.isBatchedMesh&&Wt.batching===!1||!k.isBatchedMesh&&Wt.batching===!0||k.isBatchedMesh&&Wt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Wt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Wt.instancing===!1||!k.isInstancedMesh&&Wt.instancing===!0||k.isSkinnedMesh&&Wt.skinning===!1||!k.isSkinnedMesh&&Wt.skinning===!0||k.isInstancedMesh&&Wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Wt.instancingMorph===!1&&k.morphTexture!==null||Wt.envMap!==Tt||$.fog===!0&&Wt.fog!==gt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==dt.numPlanes||Wt.numIntersection!==dt.numIntersection)||Wt.vertexAlphas!==Vt||Wt.vertexTangents!==Jt||Wt.morphTargets!==Ht||Wt.morphNormals!==fe||Wt.morphColors!==he||Wt.toneMapping!==Ee||Wt.morphTargetsCount!==se)&&(Me=!0):(Me=!0,Wt.__version=$.version);let pi=Wt.currentProgram;Me===!0&&(pi=Ue($,G,k));let fs=!1,Hn=!1,yc=!1;const Ve=pi.getUniforms(),Qi=Wt.uniforms;if(U.useProgram(pi.program)&&(fs=!0,Hn=!0,yc=!0),$.id!==P&&(P=$.id,Hn=!0),fs||N!==b){st.reverseDepthBuffer?(_t.copy(b.projectionMatrix),a_(_t),l_(_t),Ve.setValue(R,"projectionMatrix",_t)):Ve.setValue(R,"projectionMatrix",b.projectionMatrix),Ve.setValue(R,"viewMatrix",b.matrixWorldInverse);const ii=Ve.map.cameraPosition;ii!==void 0&&ii.setValue(R,wt.setFromMatrixPosition(b.matrixWorld)),st.logarithmicDepthBuffer&&Ve.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ve.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),N!==b&&(N=b,Hn=!0,yc=!0)}if(k.isSkinnedMesh){Ve.setOptional(R,k,"bindMatrix"),Ve.setOptional(R,k,"bindMatrixInverse");const ii=k.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),Ve.setValue(R,"boneTexture",ii.boneTexture,C))}k.isBatchedMesh&&(Ve.setOptional(R,k,"batchingTexture"),Ve.setValue(R,"batchingTexture",k._matricesTexture,C),Ve.setOptional(R,k,"batchingIdTexture"),Ve.setValue(R,"batchingIdTexture",k._indirectTexture,C),Ve.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&Ve.setValue(R,"batchingColorTexture",k._colorsTexture,C));const Sc=Y.morphAttributes;if((Sc.position!==void 0||Sc.normal!==void 0||Sc.color!==void 0)&&Xt.update(k,Y,pi),(Hn||Wt.receiveShadow!==k.receiveShadow)&&(Wt.receiveShadow=k.receiveShadow,Ve.setValue(R,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qi.envMap.value=Tt,Qi.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Qi.envMapIntensity.value=G.environmentIntensity),Hn&&(Ve.setValue(R,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&Je(Qi,yc),gt&&$.fog===!0&&pt.refreshFogUniforms(Qi,gt),pt.refreshMaterialUniforms(Qi,$,X,B,p.state.transmissionRenderTarget[b.id]),Dl.upload(R,Se(Wt),Qi,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Dl.upload(R,Se(Wt),Qi,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ve.setValue(R,"center",k.center),Ve.setValue(R,"modelViewMatrix",k.modelViewMatrix),Ve.setValue(R,"normalMatrix",k.normalMatrix),Ve.setValue(R,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ii=$.uniformsGroups;for(let wc=0,og=ii.length;wc<og;wc++){const Of=ii[wc];F.update(Of,pi),F.bind(Of,pi)}}return pi}function Je(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Ne(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,G,Y){nt.get(b.texture).__webglTexture=G,nt.get(b.depthTexture).__webglTexture=Y;const $=nt.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){const Y=nt.get(b);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,Y=0){T=b,E=G,A=Y;let $=!0,k=null,gt=!1,Lt=!1;if(b){const Tt=nt.get(b);if(Tt.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Tt.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(Tt.__hasExternalTextures)C.rebindTextures(b,nt.get(b.texture).__webglTexture,nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ht=b.depthTexture;if(Tt.__boundDepthTexture!==Ht){if(Ht!==null&&nt.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Lt=!0);const Jt=nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Jt[G])?k=Jt[G][Y]:k=Jt[G],gt=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?k=nt.get(b).__webglMultisampledFramebuffer:Array.isArray(Jt)?k=Jt[Y]:k=Jt,v.copy(b.viewport),w.copy(b.scissor),I=b.scissorTest}else v.copy(L).multiplyScalar(X).floor(),w.copy(ht).multiplyScalar(X).floor(),I=Ft;if(U.bindFramebuffer(R.FRAMEBUFFER,k)&&$&&U.drawBuffers(b,k),U.viewport(v),U.scissor(w),U.setScissorTest(I),gt){const Tt=nt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,Y)}else if(Lt){const Tt=nt.get(b.texture),Vt=G||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Tt.__webglTexture,Y||0,Vt)}P=-1},this.readRenderTargetPixels=function(b,G,Y,$,k,gt,Lt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(bt=bt[Lt]),bt){U.bindFramebuffer(R.FRAMEBUFFER,bt);try{const Tt=b.texture,Vt=Tt.format,Jt=Tt.type;if(!st.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-$&&Y>=0&&Y<=b.height-k&&R.readPixels(G,Y,$,k,Yt.convert(Vt),Yt.convert(Jt),gt)}finally{const Tt=T!==null?nt.get(T).__webglFramebuffer:null;U.bindFramebuffer(R.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(b,G,Y,$,k,gt,Lt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(bt=bt[Lt]),bt){const Tt=b.texture,Vt=Tt.format,Jt=Tt.type;if(!st.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-$&&Y>=0&&Y<=b.height-k){U.bindFramebuffer(R.FRAMEBUFFER,bt);const Ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.bufferData(R.PIXEL_PACK_BUFFER,gt.byteLength,R.STREAM_READ),R.readPixels(G,Y,$,k,Yt.convert(Vt),Yt.convert(Jt),0);const fe=T!==null?nt.get(T).__webglFramebuffer:null;U.bindFramebuffer(R.FRAMEBUFFER,fe);const he=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await o_(R,he,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,gt),R.deleteBuffer(Ht),R.deleteSync(he),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,Y=0){b.isTexture!==!0&&(Ll("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);const $=Math.pow(2,-Y),k=Math.floor(b.image.width*$),gt=Math.floor(b.image.height*$),Lt=G!==null?G.x:0,bt=G!==null?G.y:0;C.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Lt,bt,k,gt),U.unbindTexture()},this.copyTextureToTexture=function(b,G,Y=null,$=null,k=0){b.isTexture!==!0&&(Ll("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],G=arguments[2],k=arguments[3]||0,Y=null);let gt,Lt,bt,Tt,Vt,Jt;Y!==null?(gt=Y.max.x-Y.min.x,Lt=Y.max.y-Y.min.y,bt=Y.min.x,Tt=Y.min.y):(gt=b.image.width,Lt=b.image.height,bt=0,Tt=0),$!==null?(Vt=$.x,Jt=$.y):(Vt=0,Jt=0);const Ht=Yt.convert(G.format),fe=Yt.convert(G.type);C.setTexture2D(G,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);const he=R.getParameter(R.UNPACK_ROW_LENGTH),Ee=R.getParameter(R.UNPACK_IMAGE_HEIGHT),rn=R.getParameter(R.UNPACK_SKIP_PIXELS),se=R.getParameter(R.UNPACK_SKIP_ROWS),Wt=R.getParameter(R.UNPACK_SKIP_IMAGES),hn=b.isCompressedTexture?b.mipmaps[k]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,hn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,bt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Tt),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,k,Vt,Jt,gt,Lt,Ht,fe,hn.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,k,Vt,Jt,hn.width,hn.height,Ht,hn.data):R.texSubImage2D(R.TEXTURE_2D,k,Vt,Jt,gt,Lt,Ht,fe,hn),R.pixelStorei(R.UNPACK_ROW_LENGTH,he),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee),R.pixelStorei(R.UNPACK_SKIP_PIXELS,rn),R.pixelStorei(R.UNPACK_SKIP_ROWS,se),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wt),k===0&&G.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(b,G,Y=null,$=null,k=0){b.isTexture!==!0&&(Ll("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,b=arguments[2],G=arguments[3],k=arguments[4]||0);let gt,Lt,bt,Tt,Vt,Jt,Ht,fe,he;const Ee=b.isCompressedTexture?b.mipmaps[k]:b.image;Y!==null?(gt=Y.max.x-Y.min.x,Lt=Y.max.y-Y.min.y,bt=Y.max.z-Y.min.z,Tt=Y.min.x,Vt=Y.min.y,Jt=Y.min.z):(gt=Ee.width,Lt=Ee.height,bt=Ee.depth,Tt=0,Vt=0,Jt=0),$!==null?(Ht=$.x,fe=$.y,he=$.z):(Ht=0,fe=0,he=0);const rn=Yt.convert(G.format),se=Yt.convert(G.type);let Wt;if(G.isData3DTexture)C.setTexture3D(G,0),Wt=R.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)C.setTexture2DArray(G,0),Wt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);const hn=R.getParameter(R.UNPACK_ROW_LENGTH),Me=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pi=R.getParameter(R.UNPACK_SKIP_PIXELS),fs=R.getParameter(R.UNPACK_SKIP_ROWS),Hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Tt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Jt),b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Wt,k,Ht,fe,he,gt,Lt,bt,rn,se,Ee.data):G.isCompressedArrayTexture?R.compressedTexSubImage3D(Wt,k,Ht,fe,he,gt,Lt,bt,rn,Ee.data):R.texSubImage3D(Wt,k,Ht,fe,he,gt,Lt,bt,rn,se,Ee),R.pixelStorei(R.UNPACK_ROW_LENGTH,hn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pi),R.pixelStorei(R.UNPACK_SKIP_ROWS,fs),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Hn),k===0&&G.generateMipmaps&&R.generateMipmap(Wt),U.unbindTexture()},this.initRenderTarget=function(b){nt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),U.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,U.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===jh?"display-p3":"srgb",e.unpackColorSpace=ve.workingColorSpace===fc?"display-p3":"srgb"}}class sf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new sf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sm extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vS{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wn=new D;class $l{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $l(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $o extends Er{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let As;const Eo=new D,Cs=new D,Rs=new D,Ps=new ft,Ao=new ft,wm=new _e,el=new D,Co=new D,nl=new D,Rd=new ft,Qc=new ft,Pd=new ft;class Il extends Ze{constructor(t=new $o){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vS(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new $l(n,3,0,!1)),As.setAttribute("uv",new $l(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),wm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;il(el.set(-.5,-.5,0),Rs,o,Cs,i,s),il(Co.set(.5,-.5,0),Rs,o,Cs,i,s),il(nl.set(.5,.5,0),Rs,o,Cs,i,s),Rd.set(0,0),Qc.set(1,0),Pd.set(1,1);let a=t.ray.intersectTriangle(el,Co,nl,!1,Eo);if(a===null&&(il(Co.set(-.5,.5,0),Rs,o,Cs,i,s),Qc.set(0,1),a=t.ray.intersectTriangle(el,nl,Co,!1,Eo),a===null))return;const l=t.ray.origin.distanceTo(Eo);l<t.near||l>t.far||e.push({distance:l,point:Eo.clone(),uv:ui.getInterpolation(Eo,el,Co,nl,Rd,Qc,Pd,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function il(r,t,e,n,i,s){Ps.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ao.x=s*Ps.x-i*Ps.y,Ao.y=i*Ps.x+s*Ps.y):Ao.copy(Ps),r.copy(t),r.x+=Ao.x,r.y+=Ao.y,r.applyMatrix4(wm)}class xS extends pn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=On,u=On,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ld extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new _e,Dd=new _e,rl=[],Id=new ls,MS=new _e,Ro=new Gt,Po=new cs;class tu extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ld(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,MS)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Id.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Id)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Po.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ls),Dd.multiplyMatrices(n,Ls),Ro.matrixWorld=Dd,Ro.raycast(t,rl);for(let o=0,a=rl.length;o<a;o++){const l=rl[o];l.instanceId=s,l.object=this,e.push(l)}rl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ld(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xS(new Float32Array(i*this.count),i,this.count,$h,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Tm extends Er{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kl=new D,Zl=new D,Ud=new _e,Lo=new dc,sl=new cs,eu=new D,Nd=new D;class yS extends Ze{constructor(t=new Fe,e=new Tm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Kl.fromBufferAttribute(e,i-1),Zl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Kl.distanceTo(Zl);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(i),sl.radius+=s,t.ray.intersectsSphere(sl)===!1)return;Ud.copy(i).invert(),Lo.copy(t.ray).applyMatrix4(Ud);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){const m=u.getX(_),y=u.getX(_+1),x=ol(this,t,Lo,l,m,y);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(d),m=ol(this,t,Lo,l,_,p);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=c){const m=ol(this,t,Lo,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=ol(this,t,Lo,l,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ol(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Kl.fromBufferAttribute(o,i),Zl.fromBufferAttribute(o,s),e.distanceSqToSegment(Kl,Zl,eu,Nd)>n)return;eu.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(eu);if(!(l<t.near||l>t.far))return{distance:l,point:Nd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class bm extends Er{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Od=new _e,dh=new dc,al=new cs,ll=new D;class xo extends Ze{constructor(t=new Fe,e=new bm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(i),al.radius+=s,t.ray.intersectsSphere(al)===!1)return;Od.copy(i).invert(),dh.copy(t.ray).applyMatrix4(Od);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const p=c.getX(g);ll.fromBufferAttribute(h,p),Fd(ll,p,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ll.fromBufferAttribute(h,g),Fd(ll,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Fd(r,t,e,n,i,s,o){const a=dh.distanceSqToPoint(r);if(a<e){const l=new D;dh.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ji extends pn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ft:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,i=[],s=[],o=[],a=new D,l=new _e;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ln(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ln(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class of extends Ui{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class SS extends of{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function af(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const cl=new D,nu=new af,iu=new af,ru=new af;class wS extends Ui{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(cl.subVectors(i[0],i[1]).add(i[0]),c=cl);const h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(cl.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=cl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),nu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),iu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),ru.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),iu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ru.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(nu.calc(l),iu.calc(l),ru.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bd(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function TS(r,t){const e=1-r;return e*e*t}function bS(r,t){return 2*(1-r)*r*t}function ES(r,t){return r*r*t}function Ko(r,t,e,n){return TS(r,t)+bS(r,e)+ES(r,n)}function AS(r,t){const e=1-r;return e*e*e*t}function CS(r,t){const e=1-r;return 3*e*e*r*t}function RS(r,t){return 3*(1-r)*r*r*t}function PS(r,t){return r*r*r*t}function Zo(r,t,e,n,i){return AS(r,t)+CS(r,e)+RS(r,n)+PS(r,i)}class Em extends Ui{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zo(t,i.x,s.x,o.x,a.x),Zo(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class LS extends Ui{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zo(t,i.x,s.x,o.x,a.x),Zo(t,i.y,s.y,o.y,a.y),Zo(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Am extends Ui{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class DS extends Ui{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cm extends Ui{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ko(t,i.x,s.x,o.x),Ko(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class IS extends Ui{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ko(t,i.x,s.x,o.x),Ko(t,i.y,s.y,o.y),Ko(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rm extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Bd(a,l.x,c.x,u.x,h.x),Bd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var ph=Object.freeze({__proto__:null,ArcCurve:SS,CatmullRomCurve3:wS,CubicBezierCurve:Em,CubicBezierCurve3:LS,EllipseCurve:of,LineCurve:Am,LineCurve3:DS,QuadraticBezierCurve:Cm,QuadraticBezierCurve3:IS,SplineCurve:Rm});class US extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ph[i.type]().fromJSON(i))}return this}}class zd extends US{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Am(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Cm(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Em(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Rm(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new of(t,e,n,i,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qr extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new D,u=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ao extends Fe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function y(){const M=new D,E=new D;let A=0;const T=(e-t)/n;for(let P=0;P<=s;P++){const N=[],v=P/s,w=v*(e-t)+t;for(let I=0;I<=i;I++){const O=I/i,z=O*l+a,q=Math.sin(z),B=Math.cos(z);E.x=w*q,E.y=-v*n+p,E.z=w*B,h.push(E.x,E.y,E.z),M.set(q,T,B).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-v),N.push(g++)}_.push(N)}for(let P=0;P<i;P++)for(let N=0;N<s;N++){const v=_[N][P],w=_[N+1][P],I=_[N+1][P+1],O=_[N][P+1];t>0&&(u.push(v,w,O),A+=3),e>0&&(u.push(w,I,O),A+=3)}c.addGroup(m,A,0),m+=A}function x(M){const E=g,A=new ft,T=new D;let P=0;const N=M===!0?t:e,v=M===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,p*v,0),f.push(0,v,0),d.push(.5,.5),g++;const w=g;for(let I=0;I<=i;I++){const z=I/i*l+a,q=Math.cos(z),B=Math.sin(z);T.x=N*B,T.y=p*v,T.z=N*q,h.push(T.x,T.y,T.z),f.push(0,v,0),A.x=q*.5+.5,A.y=B*.5*v+.5,d.push(A.x,A.y),g++}for(let I=0;I<i;I++){const O=E+I,z=w+I;M===!0?u.push(z,z+1,O):u.push(z+1,z,O),P+=3}c.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lo extends zd{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new zd().fromJSON(i))}return this}}const NS={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Pm(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,f,d;if(n&&(s=kS(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let g=e;g<i;g+=e)h=r[g],f=r[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return ma(s,o,e,a,l,d,0),o}};function Pm(r,t,e,n,i){let s,o;if(i===JS(r,t,e,n)>0)for(s=t;s<e;s+=n)o=kd(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=kd(s,r[s],r[s+1],o);return o&&mc(o,o.next)&&(_a(o),o=o.next),o}function is(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(mc(e,e.next)||ke(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(r,t,e,n,i,s,o){if(!r)return;!o&&s&&XS(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?FS(r,n,i,s):OS(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),_a(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=BS(is(r),t,e),ma(r,t,e,n,i,s,2)):o===2&&zS(r,t,e,n,i,s):ma(is(r),t,e,n,i,s,1);break}}}function OS(r){const t=r.prev,e=r,n=r.next;if(ke(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Gs(i,a,s,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function FS(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ke(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,_=a>l?a>c?a:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,m=mh(d,g,t,e,n),y=mh(_,p,t,e,n);let x=r.prevZ,M=r.nextZ;for(;x&&x.z>=m&&M&&M.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Gs(a,u,l,h,c,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Gs(a,u,l,h,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Gs(a,u,l,h,c,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Gs(a,u,l,h,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function BS(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!mc(i,s)&&Lm(i,n,n.next,s)&&ga(i,s)&&ga(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),_a(n),_a(n.next),n=r=s),n=n.next}while(n!==r);return is(n)}function zS(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$S(o,a)){let l=Dm(o,a);o=is(o,o.next),l=is(l,l.next),ma(o,t,e,n,i,s,0),ma(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function kS(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Pm(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(qS(c));for(i.sort(GS),s=0;s<i.length;s++)e=HS(i[s],e);return e}function GS(r,t){return r.x-t.x}function HS(r,t){const e=VS(r,t);if(!e)return t;const n=Dm(e,r);return is(n,n.next),is(e,e.next)}function VS(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,h;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Gs(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),ga(e,r)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&WS(i,e)))&&(i=e,u=h)),e=e.next;while(e!==a);return i}function WS(r,t){return ke(r.prev,r,t.prev)<0&&ke(t.next,r,r.next)<0}function XS(r,t,e,n){let i=r;do i.z===0&&(i.z=mh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,YS(i)}function YS(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function mh(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function qS(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Gs(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function $S(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!KS(r,t)&&(ga(r,t)&&ga(t,r)&&ZS(r,t)&&(ke(r.prev,r,t.prev)||ke(r,t.prev,t))||mc(r,t)&&ke(r.prev,r,r.next)>0&&ke(t.prev,t,t.next)>0)}function ke(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function mc(r,t){return r.x===t.x&&r.y===t.y}function Lm(r,t,e,n){const i=hl(ke(r,t,e)),s=hl(ke(r,t,n)),o=hl(ke(e,n,r)),a=hl(ke(e,n,t));return!!(i!==s&&o!==a||i===0&&ul(r,e,t)||s===0&&ul(r,n,t)||o===0&&ul(e,r,n)||a===0&&ul(e,t,n))}function ul(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function hl(r){return r>0?1:r<0?-1:0}function KS(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Lm(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ga(r,t){return ke(r.prev,r,r.next)<0?ke(r,t,r.next)>=0&&ke(r,r.prev,t)>=0:ke(r,t,r.prev)<0||ke(r,r.next,t)<0}function ZS(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Dm(r,t){const e=new gh(r.i,r.x,r.y),n=new gh(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kd(r,t,e,n){const i=new gh(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function gh(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function JS(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class pr{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Gd(t),Hd(n,t);let o=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Hd(n,e[l]);const a=NS.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Gd(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Hd(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class va extends Fe{constructor(t=new lo([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:jS;let x,M=!1,E,A,T,P;m&&(x=m.getSpacedPoints(u),M=!0,f=!1,E=m.computeFrenetFrames(u,!1),A=new D,T=new D,P=new D),f||(p=0,d=0,g=0,_=0);const N=a.extractPoints(c);let v=N.shape;const w=N.holes;if(!pr.isClockWise(v)){v=v.reverse();for(let tt=0,R=w.length;tt<R;tt++){const lt=w[tt];pr.isClockWise(lt)&&(w[tt]=lt.reverse())}}const O=pr.triangulateShape(v,w),z=v;for(let tt=0,R=w.length;tt<R;tt++){const lt=w[tt];v=v.concat(lt)}function q(tt,R,lt){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(R,lt)}const B=v.length,X=O.length;function W(tt,R,lt){let ut,st,U;const Z=tt.x-R.x,nt=tt.y-R.y,C=lt.x-tt.x,S=lt.y-tt.y,H=Z*Z+nt*nt,et=Z*S-nt*C;if(Math.abs(et)>Number.EPSILON){const rt=Math.sqrt(H),j=Math.sqrt(C*C+S*S),It=R.x-nt/rt,pt=R.y+Z/rt,St=lt.x-S/j,Zt=lt.y+C/j,dt=((St-It)*S-(Zt-pt)*C)/(Z*S-nt*C);ut=It+Z*dt-tt.x,st=pt+nt*dt-tt.y;const At=ut*ut+st*st;if(At<=2)return new ft(ut,st);U=Math.sqrt(At/2)}else{let rt=!1;Z>Number.EPSILON?C>Number.EPSILON&&(rt=!0):Z<-Number.EPSILON?C<-Number.EPSILON&&(rt=!0):Math.sign(nt)===Math.sign(S)&&(rt=!0),rt?(ut=-nt,st=Z,U=Math.sqrt(H)):(ut=Z,st=nt,U=Math.sqrt(H/2))}return new ft(ut/U,st/U)}const at=[];for(let tt=0,R=z.length,lt=R-1,ut=tt+1;tt<R;tt++,lt++,ut++)lt===R&&(lt=0),ut===R&&(ut=0),at[tt]=W(z[tt],z[lt],z[ut]);const L=[];let ht,Ft=at.concat();for(let tt=0,R=w.length;tt<R;tt++){const lt=w[tt];ht=[];for(let ut=0,st=lt.length,U=st-1,Z=ut+1;ut<st;ut++,U++,Z++)U===st&&(U=0),Z===st&&(Z=0),ht[ut]=W(lt[ut],lt[U],lt[Z]);L.push(ht),Ft=Ft.concat(ht)}for(let tt=0;tt<p;tt++){const R=tt/p,lt=d*Math.cos(R*Math.PI/2),ut=g*Math.sin(R*Math.PI/2)+_;for(let st=0,U=z.length;st<U;st++){const Z=q(z[st],at[st],ut);ct(Z.x,Z.y,-lt)}for(let st=0,U=w.length;st<U;st++){const Z=w[st];ht=L[st];for(let nt=0,C=Z.length;nt<C;nt++){const S=q(Z[nt],ht[nt],ut);ct(S.x,S.y,-lt)}}}const mt=g+_;for(let tt=0;tt<B;tt++){const R=f?q(v[tt],Ft[tt],mt):v[tt];M?(T.copy(E.normals[0]).multiplyScalar(R.x),A.copy(E.binormals[0]).multiplyScalar(R.y),P.copy(x[0]).add(T).add(A),ct(P.x,P.y,P.z)):ct(R.x,R.y,0)}for(let tt=1;tt<=u;tt++)for(let R=0;R<B;R++){const lt=f?q(v[R],Ft[R],mt):v[R];M?(T.copy(E.normals[tt]).multiplyScalar(lt.x),A.copy(E.binormals[tt]).multiplyScalar(lt.y),P.copy(x[tt]).add(T).add(A),ct(P.x,P.y,P.z)):ct(lt.x,lt.y,h/u*tt)}for(let tt=p-1;tt>=0;tt--){const R=tt/p,lt=d*Math.cos(R*Math.PI/2),ut=g*Math.sin(R*Math.PI/2)+_;for(let st=0,U=z.length;st<U;st++){const Z=q(z[st],at[st],ut);ct(Z.x,Z.y,h+lt)}for(let st=0,U=w.length;st<U;st++){const Z=w[st];ht=L[st];for(let nt=0,C=Z.length;nt<C;nt++){const S=q(Z[nt],ht[nt],ut);M?ct(S.x,S.y+x[u-1].y,x[u-1].x+lt):ct(S.x,S.y,h+lt)}}}V(),Q();function V(){const tt=i.length/3;if(f){let R=0,lt=B*R;for(let ut=0;ut<X;ut++){const st=O[ut];wt(st[2]+lt,st[1]+lt,st[0]+lt)}R=u+p*2,lt=B*R;for(let ut=0;ut<X;ut++){const st=O[ut];wt(st[0]+lt,st[1]+lt,st[2]+lt)}}else{for(let R=0;R<X;R++){const lt=O[R];wt(lt[2],lt[1],lt[0])}for(let R=0;R<X;R++){const lt=O[R];wt(lt[0]+B*u,lt[1]+B*u,lt[2]+B*u)}}n.addGroup(tt,i.length/3-tt,0)}function Q(){const tt=i.length/3;let R=0;_t(z,R),R+=z.length;for(let lt=0,ut=w.length;lt<ut;lt++){const st=w[lt];_t(st,R),R+=st.length}n.addGroup(tt,i.length/3-tt,1)}function _t(tt,R){let lt=tt.length;for(;--lt>=0;){const ut=lt;let st=lt-1;st<0&&(st=tt.length-1);for(let U=0,Z=u+p*2;U<Z;U++){const nt=B*U,C=B*(U+1),S=R+ut+nt,H=R+st+nt,et=R+st+C,rt=R+ut+C;Et(S,H,et,rt)}}}function ct(tt,R,lt){l.push(tt),l.push(R),l.push(lt)}function wt(tt,R,lt){zt(tt),zt(R),zt(lt);const ut=i.length/3,st=y.generateTopUV(n,i,ut-3,ut-2,ut-1);Bt(st[0]),Bt(st[1]),Bt(st[2])}function Et(tt,R,lt,ut){zt(tt),zt(R),zt(ut),zt(R),zt(lt),zt(ut);const st=i.length/3,U=y.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Bt(U[0]),Bt(U[1]),Bt(U[3]),Bt(U[1]),Bt(U[2]),Bt(U[3])}function zt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function Bt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return QS(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ph[i.type]().fromJSON(i)),new va(n,t.options)}}const jS={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ft(s,o),new ft(a,l),new ft(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-h),new ft(f,1-g),new ft(_,1-m)]:[new ft(a,1-l),new ft(u,1-h),new ft(d,1-g),new ft(p,1-m)]}};function QS(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jl extends Fe{constructor(t=new lo([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(o,2));function c(u){const h=i.length/3,f=u.extractPoints(e);let d=f.shape;const g=f.holes;pr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];pr.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=pr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){const y=d[p];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],x=y[0]+h,M=y[1]+h,E=y[2]+h;n.push(x,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return t1(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Jl(n,t.curveSegments)}}function t1(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Da extends Fe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,f=new D,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){const A=E/e;h.x=-t*Math.cos(i+A*s)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(i+A*s)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(A+M,1-x),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=u[m][y+1],M=u[m][y],E=u[m+1][y],A=u[m+1][y+1];(m!==0||o>0)&&d.push(x,M,A),(m!==n-1||l<Math.PI)&&d.push(M,E,A)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $r extends Fe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const _=g/i*s,p=d/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(_),h.y=(t+e*Math.cos(p))*Math.sin(_),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const _=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class e1 extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Le extends Er{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sm,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jo extends Le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Vd={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Im{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}}const n1=new Im;class lf{constructor(t){this.manager=t!==void 0?t:n1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}lf.DEFAULT_MATERIAL_NAME="__DEFAULT";class i1 extends lf{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Vd.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=da("img");function l(){u(),Vd.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){u(),i&&i(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Um extends lf{constructor(t){super(t)}load(t,e,n,i){const s=new pn,o=new i1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class gc extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class r1 extends gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const su=new _e,Wd=new D,Xd=new D;class Nm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ef,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yd=new _e,Do=new D,ou=new D;class s1 extends Nm{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Do.setFromMatrixPosition(t.matrixWorld),n.position.copy(Do),ou.copy(n.position),ou.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ou),n.updateMatrixWorld(),i.makeTranslation(-Do.x,-Do.y,-Do.z),Yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd)}}class xa extends gc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new s1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class o1 extends Nm{constructor(){super(new nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class au extends gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new o1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class a1 extends gc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Om{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=qd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function qd(){return performance.now()}const $d=new _e;class l1{constructor(t,e,n=0,i=1/0){this.ray=new dc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new tf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($d),this}intersectObject(t,e=!0,n=[]){return _h(t,this,n,e),n.sort(Kd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)_h(t[i],this,n,e);return n.sort(Kd),n}}function Kd(r,t){return r.distance-t.distance}function _h(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)_h(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vh);function Gi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Fm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ti={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ma={duration:.5,overwrite:!1,delay:0},cf,mn,Oe,hi=1e8,Ae=1/hi,vh=Math.PI*2,c1=vh/4,u1=0,Bm=Math.sqrt,h1=Math.cos,f1=Math.sin,un=function(t){return typeof t=="string"},He=function(t){return typeof t=="function"},Zi=function(t){return typeof t=="number"},uf=function(t){return typeof t>"u"},Ii=function(t){return typeof t=="object"},Fn=function(t){return t!==!1},hf=function(){return typeof window<"u"},fl=function(t){return He(t)||un(t)},zm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Sn=Array.isArray,d1=/random\([^)]+\)/g,p1=/,\s*/g,Zd=/(?:-?\.?\d|\.)+/gi,km=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Hs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,lu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Gm=/[+-]=-?[.\d]+/,m1=/[^,'"\[\]\s]+/gi,g1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ze,Ti,xh,ff,ei={},jl={},Hm,Vm=function(t){return(jl=co(t,ei))&&Gn},df=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ya=function(t,e){return!e&&console.warn(t)},Wm=function(t,e){return t&&(ei[t]=e)&&jl&&(jl[t]=e)||ei},Sa=function(){return 0},_1={suppressEvents:!0,isStart:!0,kill:!1},Ul={suppressEvents:!0,kill:!1},v1={suppressEvents:!0},pf={},mr=[],Mh={},Xm,qn={},cu={},Jd=30,Nl=[],mf="",gf=function(t){var e=t[0],n,i;if(Ii(e)||He(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Nl.length;i--&&!Nl[i].targetTest(e););n=Nl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new d0(t[i],n)))||t.splice(i,1);return t},Kr=function(t){return t._gsap||gf(fi(t))[0]._gsap},Ym=function(t,e,n){return(n=t[e])&&He(n)?t[e]():uf(n)&&t.getAttribute&&t.getAttribute(e)||n},Bn=function(t,e){return(t=t.split(",")).forEach(e)||t},We=function(t){return Math.round(t*1e5)/1e5||0},Be=function(t){return Math.round(t*1e7)/1e7||0},$s=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},x1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ql=function(){var t=mr.length,e=mr.slice(0),n,i;for(Mh={},mr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},_f=function(t){return!!(t._initted||t._startAt||t.add)},qm=function(t,e,n,i){mr.length&&!mn&&Ql(),t.render(e,n,!!(mn&&e<0&&_f(t))),mr.length&&!mn&&Ql()},$m=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(m1).length<2?e:un(t)?t.trim():t},Km=function(t){return t},ni=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},M1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},co=function(t,e){for(var n in e)t[n]=e[n];return t},jd=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Ii(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},tc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},jo=function(t){var e=t.parent||ze,n=t.keyframes?M1(Sn(t.keyframes)):ni;if(Fn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},y1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Zm=function(t,e,n,i,s){var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},_c=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},yr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Zr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},S1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},yh=function(t,e,n,i){return t._startAt&&(mn?t._startAt.revert(Ul):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},w1=function r(t){return!t||t._ts&&r(t.parent)},Qd=function(t){return t._repeat?uo(t._tTime,t=t.duration()+t._rDelay)*t:0},uo=function(t,e){var n=Math.floor(t=Be(t/e));return t&&n===t?n-1:n},ec=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},vc=function(t){return t._end=Be(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ae)||0))},xc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Be(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),vc(t),n._dirty||Zr(n,t)),t},Jm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=ec(t.rawTime(),e),(!e._dur||Ia(0,e.totalDuration(),n)-e._tTime>Ae)&&e.render(n,!0)),Zr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ae}},Ai=function(t,e,n,i){return e.parent&&yr(e),e._start=Be((Zi(n)?n:!n&&nc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ze?ai(t,n,e):t._time)+e._delay),e._end=Be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Zm(t,e,"_first","_last",t._sort?"_start":0),nc(e)||(t._recent=e),i||Jm(t,e),t._ts<0&&xc(t,t._tTime),t},jm=function(t,e){return(ei.ScrollTrigger||df("scrollTrigger",e))&&ei.ScrollTrigger.create(e,t)},Qm=function(t,e,n,i,s){if(xf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Xm!==Zn.frame)return mr.push(t),t._lazy=[s,i],1},T1=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},nc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},b1=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&T1(t)&&!(!t._initted&&nc(t))||(t._ts<0||t._dp._ts<0)&&!nc(t))?0:1,a=t._rDelay,l=0,c,u,h;if(a&&t._repeat&&(l=Ia(0,t._tDur,e),u=uo(l,a),t._yoyo&&u&1&&(o=1-o),u!==uo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||mn||i||t._zTime===Ae||!e&&t._zTime){if(!t._initted&&Qm(t,e,i,n,l))return;for(h=t._zTime,t._zTime=e||(n?Ae:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&yh(t,e,n,!0),t._onUpdate&&!n&&jn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&jn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&yr(t,1),!n&&!mn&&(jn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},E1=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ho=function(t,e,n,i){var s=t._repeat,o=Be(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Be(o*(s+1)+t._rDelay*s):o,a>0&&!i&&xc(t,t._tTime=t._tDur*a),t.parent&&vc(t),n||Zr(t.parent,t),t},tp=function(t){return t instanceof Un?Zr(t):ho(t,t._dur)},A1={_start:0,endTime:Sa,totalDuration:Sa},ai=function r(t,e,n){var i=t.labels,s=t._recent||A1,o=t.duration()>=hi?s.endTime(!1):t._dur,a,l,c;return un(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Sn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Qo=function(t,e,n){var i=Zi(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Fn(l.vars.inherit)&&l.parent;o.immediateRender=Fn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Ke(e[0],o,e[s+1])},Ar=function(t,e){return t||t===0?e(t):e},Ia=function(t,e,n){return n<t?t:n>e?e:n},Mn=function(t,e){return!un(t)||!(e=g1.exec(t))?"":e[1]},C1=function(t,e,n){return Ar(n,function(i){return Ia(t,e,i)})},Sh=[].slice,t0=function(t,e){return t&&Ii(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ii(t[0]))&&!t.nodeType&&t!==Ti},R1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return un(i)&&!e||t0(i,1)?(s=n).push.apply(s,fi(i)):n.push(i)})||n},fi=function(t,e,n){return Oe&&!e&&Oe.selector?Oe.selector(t):un(t)&&!n&&(xh||!fo())?Sh.call((e||ff).querySelectorAll(t),0):Sn(t)?R1(t,n):t0(t)?Sh.call(t,0):t?[t]:[]},wh=function(t){return t=fi(t)[0]||ya("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return fi(e,n.querySelectorAll?n:n===t?ya("Invalid scope")||ff.createElement("div"):t)}},e0=function(t){return t.sort(function(){return .5-Math.random()})},n0=function(t){if(He(t))return t;var e=Ii(t)?t:{each:t},n=Jr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,h=i;return un(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,g){var _=(g||e).length,p=o[_],m,y,x,M,E,A,T,P,N;if(!p){if(N=e.grid==="auto"?0:(e.grid||[1,hi])[1],!N){for(T=-hi;T<(T=g[N++].getBoundingClientRect().left)&&N<_;);N<_&&N--}for(p=o[_]=[],m=l?Math.min(N,_)*u-.5:i%N,y=N===hi?0:l?_*h/N-.5:i/N|0,T=0,P=hi,A=0;A<_;A++)x=A%N-m,M=y-(A/N|0),p[A]=E=c?Math.abs(c==="y"?M:x):Bm(x*x+M*M),E>T&&(T=E),E<P&&(P=E);i==="random"&&e0(p),p.max=T-P,p.min=P,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(N>_?_-1:c?c==="y"?_/N:N:Math.max(N,_/N))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Mn(e.amount||e.each)||0,n=n&&_<0?H1(n):n}return _=(p[f]-p.min)/p.max||0,Be(p.b+(n?n(_):_)*p.v)+p.u}},Th=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Be(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Zi(n)?0:Mn(n))}},i0=function(t,e){var n=Sn(t),i,s;return!n&&Ii(t)&&(i=n=t.radius||hi,t.values?(t=fi(t.values),(s=!Zi(t[0]))&&(i*=i)):t=Th(t.increment)),Ar(e,n?He(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=hi,u=0,h=t.length,f,d;h--;)s?(f=t[h].x-a,d=t[h].y-l,f=f*f+d*d):f=Math.abs(t[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?t[u]:o,s||u===o||Zi(o)?u:u+Mn(o)}:Th(t))},r0=function(t,e,n,i){return Ar(Sn(t)?!e:n===!0?!!(n=0):!i,function(){return Sn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},P1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},L1=function(t,e){return function(n){return t(parseFloat(n))+(e||Mn(n))}},D1=function(t,e,n){return o0(t,e,0,1,n)},s0=function(t,e,n){return Ar(n,function(i){return t[~~e(i)]})},I1=function r(t,e,n){var i=e-t;return Sn(t)?s0(t,r(0,t.length),e):Ar(n,function(s){return(i+(s-t)%i)%i+t})},U1=function r(t,e,n){var i=e-t,s=i*2;return Sn(t)?s0(t,r(0,t.length-1),e):Ar(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},wa=function(t){return t.replace(d1,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(p1);return r0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},o0=function(t,e,n,i,s){var o=e-t,a=i-n;return Ar(s,function(l){return n+((l-t)/o*a||0)})},N1=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var o=un(t),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Sn(t)&&!Sn(e)){for(u=[],h=t.length,f=h-2,c=1;c<h;c++)u.push(r(t[c-1],t[c]));h--,s=function(g){g*=h;var _=Math.min(f,~~g);return u[_](g-_)},n=e}else i||(t=co(Sn(t)?[]:{},t));if(!u){for(l in e)vf.call(a,t,l,"get",e[l]);s=function(g){return Sf(g,a)||(o?t.p:t)}}}return Ar(n,s)},ep=function(t,e,n){var i=t.labels,s=hi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},jn=function(t,e,n){var i=t.vars,s=i[e],o=Oe,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&mr.length&&Ql(),a&&(Oe=a),u=l?s.apply(c,l):s.call(c),Oe=o,u},zo=function(t){return yr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!mn),t.progress()<1&&jn(t,"onInterrupt"),t},Vs,a0=[],l0=function(t){if(t)if(t=!t.name&&t.default||t,hf()||t.headless){var e=t.name,n=He(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Sa,render:Sf,add:vf,kill:j1,modifier:J1,rawVars:0},o={targetTest:0,get:0,getSetter:yf,aliases:{},register:0};if(fo(),t!==i){if(qn[e])return;ni(i,ni(tc(t,s),o)),co(i.prototype,co(s,tc(t,o))),qn[i.prop=e]=i,t.targetTest&&(Nl.push(i),pf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Wm(e,i),t.register&&t.register(Gn,i,zn)}else a0.push(t)},Pe=255,ko={aqua:[0,Pe,Pe],lime:[0,Pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pe],navy:[0,0,128],white:[Pe,Pe,Pe],olive:[128,128,0],yellow:[Pe,Pe,0],orange:[Pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pe,0,0],pink:[Pe,192,203],cyan:[0,Pe,Pe],transparent:[Pe,Pe,Pe,0]},uu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Pe+.5|0},c0=function(t,e,n){var i=t?Zi(t)?[t>>16,t>>8&Pe,t&Pe]:0:ko.black,s,o,a,l,c,u,h,f,d,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ko[t])i=ko[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Pe,i&Pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Pe,t&Pe]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Zd),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=uu(l+1/3,s,o),i[1]=uu(l,s,o),i[2]=uu(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(km),n&&i.length<4&&(i[3]=1),i}else i=t.match(Zd)||ko.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Pe,o=i[1]/Pe,a=i[2]/Pe,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},u0=function(t){var e=[],n=[],i=-1;return t.split(gr).forEach(function(s){var o=s.match(Hs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},np=function(t,e,n){var i="",s=(t+i).match(gr),o=e?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return t;if(s=s.map(function(f){return(f=c0(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=u0(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(gr,"1").split(Hs),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(gr),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},gr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ko)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),O1=/hsl[a]?\(/,h0=function(t){var e=t.join(" "),n;if(gr.lastIndex=0,gr.test(e))return n=O1.test(e),t[1]=np(t[1],n),t[0]=np(t[0],n,u0(t[1])),!0},Ta,Zn=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,g=function _(p){var m=r()-i,y=p===!0,x,M,E,A;if((m>t||m<0)&&(n+=m-e),i+=m,E=i-n,x=E-o,(x>0||y)&&(A=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=x+(x>=s?0:s-x),M=1),y||(l=c(_)),M)for(d=0;d<a.length;d++)a[d](E,f,A,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Hm&&(!xh&&hf()&&(Ti=xh=window,ff=Ti.document||{},ei.gsap=Gn,(Ti.gsapVersions||(Ti.gsapVersions=[])).push(Gn.version),Vm(jl||Ti.GreenSockGlobals||!Ti.gsap&&Ti||{}),a0.forEach(l0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Ta=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ta=0,c=Sa},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,y){var x=m?function(M,E,A,T){p(M,E,A,T),h.remove(x)}:p;return h.remove(p),a[y?"unshift":"push"](x),fo(),x},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h}(),fo=function(){return!Ta&&Zn.wake()},pe={},F1=/^[\d.\-M][\d.\-,\s]/,B1=/["']/g,z1=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(B1,"").trim():+c,i=l.substr(a+1).trim();return e},k1=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},G1=function(t){var e=(t+"").split("("),n=pe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[z1(e[1])]:k1(t).split(",").map($m)):pe._CE&&F1.test(t)?pe._CE("",t):n},H1=function(t){return function(e){return 1-t(1-e)}},Jr=function(t,e){return t&&(He(t)?t:pe[t]||G1(t))||e},us=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Bn(t,function(a){pe[a]=ei[a]=s,pe[o=a.toLowerCase()]=n;for(var l in s)pe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pe[a+"."+l]=s[l]}),s},f0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},hu=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/vh*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*f1((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:f0(a);return s=vh/s,l.config=function(c,u){return r(t,c,u)},l},fu=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:f0(n);return i.config=function(s){return r(t,s)},i};Bn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;us(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});pe.Linear.easeNone=pe.none=pe.Linear.easeIn;us("Elastic",hu("in"),hu("out"),hu());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};us("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);us("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});us("Circ",function(r){return-(Bm(1-r*r)-1)});us("Sine",function(r){return r===1?1:-h1(r*c1)+1});us("Back",fu("in"),fu("out"),fu());pe.SteppedEase=pe.steps=ei.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ae;return function(a){return((i*Ia(0,o,a)|0)+s)*n}}};Ma.ease=pe["quad.out"];Bn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return mf+=r+","+r+"Params,"});var d0=function(t,e){this.id=u1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Ym,this.set=e?e.getSetter:yf},ba=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ho(this,+e.duration,1,1),this.data=e.data,Oe&&(this._ctx=Oe,Oe.data.push(this)),Ta||Zn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ho(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(fo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(xc(this,n),!s._dp||s.parent||Jm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ai(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ae||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),qm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Qd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Qd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?uo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ae?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?ec(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ae?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ia(-Math.abs(this._delay),a,s),i!==!1),vc(this),S1(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ae,o;if(s)for(this._tTime-=Ae,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ae){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Be(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ai(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Fn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ec(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=v1);var i=mn;return mn=n,_f(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,tp(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,tp(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ai(this,n),Fn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Fn(i)),this._dur||(this._zTime=-Ae),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ae:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ae,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ae)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=He(n)?n:Km,l=function(){var u=i.then;i.then=null,s&&s(),He(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){zo(this)},r}();ni(ba.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ae,_prom:0,_ps:!1,_rts:1});var Un=function(r){Fm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Fn(n.sortChildren),ze&&Ai(n.parent||ze,Gi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&jm(Gi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Qo(0,arguments,this),this},e.from=function(i,s,o){return Qo(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Qo(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,jo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Ke(i,s,ai(this,o),1),this},e.call=function(i,s,o){return Ai(this,Ke.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Ke(i,o,ai(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,jo(o).immediateRender=Fn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,jo(a).immediateRender=Fn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Be(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,_,p,m,y,x,M,E,A,T;if(this!==ze&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,M=this._start,x=this._ts,m=!x,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=Be(u%p),u===l?(_=this._repeat,f=c):(E=Be(u/p),_=~~E,_&&_===E&&(f=c,_--),f>c&&(f=c)),E=uo(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),A&&_&1&&(f=c-f,T=1),_!==E&&!this._lock){var P=A&&E&1,N=P===(A&&_&1);if(_<E&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(T?0:Be(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&jn(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,E=_),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,N&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=E1(this,Be(a),Be(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!E&&(jn(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=-Ae);break}}d=g}else{d=this._last;for(var v=i<0?i:f;d;){if(g=d._prev,(d._act||v<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(v-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(v-d._start)*d._ts,s,o||mn&&_f(d)),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=v?-Ae:Ae);break}}d=g}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-Ae)._zTime=f>=a?1:-1,this._ts))return this._start=M,vc(this),this.render(i,s,o);this._onUpdate&&!s&&jn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&yr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(jn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Zi(s)||(s=ai(this,s,i)),!(i instanceof ba)){if(Sn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(un(i))return this.addLabel(i,s);if(He(i))i=Ke.delayedCall(0,i);else return this}return this!==i?Ai(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-hi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ke?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return un(i)?this.removeLabel(i):He(i)?this.killTweensOf(i):(i.parent===this&&_c(this,i),i===this._recent&&(this._recent=this._last),Zr(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Be(Zn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=ai(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Ke.delayedCall(0,s||Sa,o);return a.data="isPause",this._hasPause=1,Ai(this,a,ai(this,i))},e.removePause=function(i){var s=this._first;for(i=ai(this,i);s;)s._start===i&&s.data==="isPause"&&yr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)lr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=fi(i),l=this._first,c=Zi(s),u;l;)l instanceof Ke?x1(l._targets,a)&&(c?(!lr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=ai(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=Ke.to(o,ni({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ae,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&ho(g,p,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,h||[])}},s));return f?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ni({startAt:{time:ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),ep(this,ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),ep(this,ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ae)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Be(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Zr(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Zr(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=hi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ai(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Be(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ho(o,o===ze&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(ze._ts&&(qm(ze,ec(i,ze)),Xm=Zn.frame),Zn.frame>=Jd){Jd+=ti.autoSleep||120;var s=ze._first;if((!s||!s._ts)&&ti.autoSleep&&Zn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Zn.sleep()}}},t}(ba);ni(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var V1=function(t,e,n,i,s,o,a){var l=new zn(this._pt,t,e,0,1,v0,null,s),c=0,u=0,h,f,d,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=wa(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),f=n.match(lu)||[];h=lu.exec(i);)g=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?$s(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=lu.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Gm.test(i)||m)&&(l.e=0),this._pt=l,l},vf=function(t,e,n,i,s,o,a,l,c,u){He(i)&&(i=i(s||0,t,o));var h=t[e],f=n!=="get"?n:He(h)?c?t[e.indexOf("set")||!He(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,d=He(h)?c?$1:g0:Mf,g;if(un(i)&&(~i.indexOf("random(")&&(i=wa(i)),i.charAt(1)==="="&&(g=$s(f,i)+(Mn(f)||0),(g||g===0)&&(i=g))),!u||f!==i||bh)return!isNaN(f*i)&&i!==""?(g=new zn(this._pt,t,e,+f||0,i-(f||0),typeof h=="boolean"?Z1:_0,0,d),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!h&&!(e in t)&&df(e,i),V1.call(this,t,e,f,i,d,l||ti.stringFilter,c))},W1=function(t,e,n,i,s){if(He(t)&&(t=ta(t,s,e,n,i)),!Ii(t)||t.style&&t.nodeType||Sn(t)||zm(t))return un(t)?ta(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=ta(t[a],s,e,n,i);return o},p0=function(t,e,n,i,s,o){var a,l,c,u;if(qn[t]&&(a=new qn[t]).init(s,a.rawVars?e[t]:W1(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new zn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Vs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},lr,bh,xf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,y=m&&m.data==="nested"?m.vars.targets:p,x=t._overwrite==="auto"&&!cf,M=t.timeline,E=i.easeReverse||h,A,T,P,N,v,w,I,O,z,q,B,X,W;if(M&&(!f||!s)&&(s="none"),t._ease=Jr(s,Ma.ease),t._rEase=E&&(Jr(E)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||f&&!i.stagger){if(O=p[0]?Kr(p[0]).harness:0,X=O&&i[O.prop],A=tc(i,pf),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&g?Ul:_1),_._lazy=0),o){if(yr(t._startAt=Ke.set(p,ni({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&Fn(l),startAt:null,delay:0,onUpdate:c&&function(){return jn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn||!a&&!d)&&t._startAt.revert(Ul),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),P=ni({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Fn(l),immediateRender:a,stagger:0,parent:m},A),X&&(P[O.prop]=X),yr(t._startAt=Ke.set(p,P)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn?t._startAt.revert(Ul):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ae,Ae);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Fn(l)||l&&!g,T=0;T<p.length;T++){if(v=p[T],I=v._gsap||gf(p)[T]._gsap,t._ptLookup[T]=q={},Mh[I.id]&&mr.length&&Ql(),B=y===p?T:y.indexOf(v),O&&(z=new O).init(v,X||A,t,B,y)!==!1&&(t._pt=N=new zn(t._pt,v,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(at){q[at]=N}),z.priority&&(w=1)),!O||X)for(P in A)qn[P]&&(z=p0(P,A,t,B,v,y))?z.priority&&(w=1):q[P]=N=vf.call(t,v,P,"get",A[P],B,y,0,i.stringFilter);t._op&&t._op[T]&&t.kill(v,t._op[T]),x&&t._pt&&(lr=t,ze.killTweensOf(v,q,t.globalTime(e)),W=!t.parent,lr=0),t._pt&&l&&(Mh[I.id]=1)}w&&x0(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!W,f&&e<=0&&M.render(hi,!0,!0)},X1=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,h,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(u=f[d][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return bh=1,t.vars[e]="+=0",xf(t,a),bh=0,l?ya(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=We(n)+Mn(h.e)),h.b&&(h.b=u.s+Mn(h.b))},Y1=function(t,e){var n=t[0]?Kr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=co({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},q1=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Sn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},ta=function(t,e,n,i,s){return He(t)?t.call(e,n,i,s):un(t)&&~t.indexOf("random(")?wa(t):t},ic=mf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",m0={};Bn(ic+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return m0[r]=1});ic=ic.split(",");var Ke=function(r){Fm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:jo(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=i.parent||ze,y=(Sn(n)||zm(n)?Zi(n[0]):"length"in i)?[n]:fi(n),x,M,E,A,T,P,N,v;if(a._targets=y.length?gf(y):ya("GSAP target "+n+" not found. https://gsap.com",!ti.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||fl(c)||fl(u)){i=a.vars;var w=i.easeReverse||i.yoyoEase;if(x=a.timeline=new Un({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:y}),x.kill(),x.parent=x._dp=Gi(a),x._start=0,f||fl(c)||fl(u)){if(A=y.length,N=f&&n0(f),Ii(f))for(T in f)~ic.indexOf(T)&&(v||(v={}),v[T]=f[T]);for(M=0;M<A;M++)E=tc(i,m0),E.stagger=0,w&&(E.easeReverse=w),v&&co(E,v),P=y[M],E.duration=+ta(c,Gi(a),M,P,y),E.delay=(+ta(u,Gi(a),M,P,y)||0)-a._delay,!f&&A===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),x.to(P,E,N?N(M,P,y):0),x._ease=pe.none;x.duration()?c=u=0:a.timeline=0}else if(g){jo(ni(x.vars.defaults,{ease:"none"})),x._ease=Jr(g.ease||i.ease||"none");var I=0,O,z,q;if(Sn(g))g.forEach(function(B){return x.to(y,B,">")}),x.duration();else{E={};for(T in g)T==="ease"||T==="easeEach"||q1(T,g[T],E,g.easeEach);for(T in E)for(O=E[T].sort(function(B,X){return B.t-X.t}),I=0,M=0;M<O.length;M++)z=O[M],q={ease:z.e,duration:(z.t-(M?O[M-1].t:0))/100*c},q[T]=z.v,x.to(y,q,I),I+=q.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return d===!0&&!cf&&(lr=Gi(a),ze.killTweensOf(y),lr=0),Ai(m,Gi(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!g&&a._start===Be(m._time)&&Fn(h)&&w1(Gi(a))&&m.data!=="nested")&&(a._tTime=-Ae,a.render(Math.max(0,-u)||0)),p&&jm(Gi(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Ae&&!u?l:i<Ae?0:i,f,d,g,_,p,m,y,x;if(!c)b1(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=Be(h%_),h===l?(g=this._repeat,f=c):(p=Be(h/_),g=~~p,g&&g===p?(f=c,g--):f>c&&(f=c)),m=this._yoyo&&g&1,m&&(f=c-f),p=uo(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=h,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(Be(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Qm(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var M=f<a;if(M!==this._inv){var E=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(M?-1:1)/E:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!p&&(jn(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;x&&x.render(i<0?i:x._dur*x._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&yh(this,i,s,o),jn(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&jn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&yh(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&yr(this,1),!s&&!(u&&!a)&&(h||a||m)&&(jn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ta||Zn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||xf(this,c),u=this._ease(c/this._dur),X1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(xc(this,0),this.parent||Zm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?zo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,lr&&lr.vars.overwrite!==!0)._first||zo(this),this.parent&&o!==this.timeline.totalDuration()&&ho(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?fi(i):a,c=this._ptLookup,u=this._pt,h,f,d,g,_,p,m;if((!s||s==="all")&&y1(a,l))return s==="all"&&(this._pt=0),zo(this);for(h=this._op=this._op||[],s!=="all"&&(un(s)&&(_={},Bn(s,function(y){return _[y]=1}),s=_),s=Y1(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,g=f,d={}):(d=h[m]=h[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&_c(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&zo(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Qo(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Qo(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return ze.killTweensOf(i,s,o)},t}(ba);ni(Ke.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Bn("staggerTo,staggerFrom,staggerFromTo",function(r){Ke[r]=function(){var t=new Un,e=Sh.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Mf=function(t,e,n){return t[e]=n},g0=function(t,e,n){return t[e](n)},$1=function(t,e,n,i){return t[e](i.fp,n)},K1=function(t,e,n){return t.setAttribute(e,n)},yf=function(t,e){return He(t[e])?g0:uf(t[e])&&t.setAttribute?K1:Mf},_0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Z1=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},v0=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Sf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},J1=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},j1=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?_c(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Q1=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},x0=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},zn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||_0,this.d=l||this,this.set=c||Mf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Q1,this.m=n,this.mt=s,this.tween=i},r}();Bn(mf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return pf[r]=1});ei.TweenMax=ei.TweenLite=Ke;ei.TimelineLite=ei.TimelineMax=Un;ze=new Un({sortChildren:!1,defaults:Ma,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ti.stringFilter=h0;var jr=[],Ol={},tw=[],ip=0,ew=0,du=function(t){return(Ol[t]||tw).map(function(e){return e()})},Ea=function(){var t=Date.now(),e=[];t-ip>2&&(du("matchMediaInit"),jr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Ti.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),du("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ip=t,du("matchMedia"))},M0=function(){function r(e,n){this.selector=n&&wh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ew++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){He(n)&&(s=i,i=n,n=He);var o=this,a=function(){var c=Oe,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=wh(s)),Oe=o,h=i.apply(o,arguments),He(h)&&o._r.push(h),Oe=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===He?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Oe;Oe=null,n(this),Oe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Ke&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ke)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=jr.length;o--;)jr[o].id===this.id&&jr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ea):a.removeEventListener("change",Ea)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r}(),nw=function(){function r(e){this.contexts=[],this.scope=e,Oe&&Oe.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Ii(n)||(n={matches:n});var o=new M0(0,s||this.scope),a=o.conditions={},l,c,u;Oe&&!o.selector&&(o.selector=Oe.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Ti.matchMedia(n[c]),l&&(jr.indexOf(o)<0&&jr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ea):l.addEventListener("change",Ea),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),rc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return l0(i)})},timeline:function(t){return new Un(t)},getTweensOf:function(t,e){return ze.getTweensOf(t,e)},getProperty:function(t,e,n,i){un(t)&&(t=fi(t)[0]);var s=Kr(t||{}).get,o=n?Km:$m;return n==="native"&&(n=""),t&&(e?o((qn[e]&&qn[e].get||s)(t,e,n,i)):function(a,l,c){return o((qn[a]&&qn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=fi(t),t.length>1){var i=t.map(function(u){return Gn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}t=t[0]||{};var o=qn[e],a=Kr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var h=new o;Vs._pt=0,h.init(t,n?u+n:u,Vs,0,[t]),h.render(1,h),Vs._pt&&Sf(1,Vs)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Gn.to(t,ni((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return ze.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Jr(t.ease,Ma.ease)),jd(Ma,t||{})},config:function(t){return jd(ti,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!qn[a]&&!ei[a]&&ya(e+" effect requires "+a+" plugin.")}),cu[e]=function(a,l,c){return n(fi(a),ni(l||{},s),c)},o&&(Un.prototype[e]=function(a,l,c){return this.add(cu[e](a,Ii(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){pe[t]=Jr(e)},parseEase:function(t,e){return arguments.length?Jr(t,e):pe},getById:function(t){return ze.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Un(t),i,s;for(n.smoothChildTiming=Fn(t.smoothChildTiming),ze.remove(n),n._dp=0,n._time=n._tTime=ze._time,i=ze._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Ke&&i.vars.onComplete===i._targets[0]))&&Ai(n,i,i._start-i._delay),i=s;return Ai(ze,n,0),n},context:function(t,e){return t?new M0(t,e):Oe},matchMedia:function(t){return new nw(t)},matchMediaRefresh:function(){return jr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ea()},addEventListener:function(t,e){var n=Ol[t]||(Ol[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ol[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:I1,wrapYoyo:U1,distribute:n0,random:r0,snap:i0,normalize:D1,getUnit:Mn,clamp:C1,splitColor:c0,toArray:fi,selector:wh,mapRange:o0,pipe:P1,unitize:L1,interpolate:N1,shuffle:e0},install:Vm,effects:cu,ticker:Zn,updateRoot:Un.updateRoot,plugins:qn,globalTimeline:ze,core:{PropTween:zn,globals:Wm,Tween:Ke,Timeline:Un,Animation:ba,getCache:Kr,_removeLinkedListItem:_c,reverting:function(){return mn},context:function(t){return t&&Oe&&(Oe.data.push(t),t._ctx=Oe),Oe},suppressOverwrites:function(t){return cf=t}}};Bn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return rc[r]=Ke[r]});Zn.add(Un.updateRoot);Vs=rc.to({},{duration:0});var iw=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},rw=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=iw(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},pu=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(un(s)&&(l={},Bn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}rw(a,s)}}}},Gn=rc.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},pu("roundProps",Th),pu("modifiers"),pu("snap",i0))||rc;Ke.version=Un.version=Gn.version="3.15.1";Hm=1;hf()&&fo();pe.Power0;pe.Power1;pe.Power2;pe.Power3;pe.Power4;pe.Linear;pe.Quad;pe.Cubic;pe.Quart;pe.Quint;pe.Strong;pe.Elastic;pe.Back;pe.SteppedEase;pe.Bounce;pe.Sine;pe.Expo;pe.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var rp,cr,Ks,wf,Xr,sp,Tf,sw=function(){return typeof window<"u"},Ji={},Br=180/Math.PI,Zs=Math.PI/180,Ds=Math.atan2,op=1e8,bf=/([A-Z])/g,ow=/(left|right|width|margin|padding|x)/i,aw=/[\s,\(]\S/,Ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Eh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},lw=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},cw=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},uw=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},hw=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},y0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},S0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},fw=function(t,e,n){return t.style[e]=n},dw=function(t,e,n){return t.style.setProperty(e,n)},pw=function(t,e,n){return t._gsap[e]=n},mw=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},gw=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},_w=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ge="transform",kn=Ge+"Origin",vw=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Ji&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ri[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Hi(i,a)}):this.tfm[t]=o.x?o[t]:Hi(i,t),t===kn&&(this.tfm.zOrigin=o.zOrigin);else return Ri.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ge)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(kn,e,"")),t=Ge}(s||e)&&this.props.push(t,e,s[t])},w0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},xw=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(bf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Tf(),(!s||!s.isStart)&&!n[Ge]&&(w0(n),i.zOrigin&&n[kn]&&(n[kn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},T0=function(t,e){var n={target:t,props:[],revert:xw,save:vw};return t._gsap||Gn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},b0,Ah=function(t,e){var n=cr.createElementNS?cr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):cr.createElement(t);return n&&n.style?n:cr.createElement(t)},Qn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(bf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,po(e)||e,1)||""},ap="O,Moz,ms,Ms,Webkit".split(","),po=function(t,e,n){var i=e||Xr,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(ap[o]+t in s););return o<0?null:(o===3?"ms":o>=0?ap[o]:"")+t},Ch=function(){sw()&&window.document&&(rp=window,cr=rp.document,Ks=cr.documentElement,Xr=Ah("div")||{style:{}},Ah("div"),Ge=po(Ge),kn=Ge+"Origin",Xr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",b0=!!po("perspective"),Tf=Gn.core.reverting,wf=1)},lp=function(t){var e=t.ownerSVGElement,n=Ah("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ks.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ks.removeChild(n),s},cp=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},E0=function(t){var e,n;try{e=t.getBBox()}catch{e=lp(t),n=1}return e&&(e.width||e.height)||n||(e=lp(t)),e&&!e.width&&!e.x&&!e.y?{x:+cp(t,["x","cx","x1"])||0,y:+cp(t,["y","cy","y1"])||0,width:0,height:0}:e},A0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&E0(t))},Sr=function(t,e){if(e){var n=t.style,i;e in Ji&&e!==kn&&(e=Ge),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(bf,"-$1").toLowerCase())):n.removeAttribute(e)}},ur=function(t,e,n,i,s,o){var a=new zn(t._pt,e,n,0,1,o?S0:y0);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},up={deg:1,rad:1,turn:1},Mw={grid:1,flex:1},wr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Xr.style,l=ow.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",g,_,p,m;if(i===o||!s||up[i]||up[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),m=t.getCTM&&A0(t),(d||o==="%")&&(Ji[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[u],We(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===cr||!_.appendChild)&&(_=cr.body),p=_._gsap,p&&d&&p.width&&l&&p.time===Zn.time&&!p.uncache)return We(s/p.width*h);if(d&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=h+i,g=t[u],y?t.style[e]=y:Sr(t,e)}else(d||o==="%")&&!Mw[Qn(_,"display")]&&(a.position=Qn(t,"position")),_===t&&(a.position="static"),_.appendChild(Xr),g=Xr[u],_.removeChild(Xr),a.position="absolute";return l&&d&&(p=Kr(_),p.time=Zn.time,p.width=_[u]),We(f?g*s/h:g&&s?h/g*s:0)},Hi=function(t,e,n,i){var s;return wf||Ch(),e in Ri&&e!=="transform"&&(e=Ri[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ji[e]&&e!=="transform"?(s=Ca(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:oc(Qn(t,kn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=sc[e]&&sc[e](t,e,n)||Qn(t,e)||Ym(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?wr(t,e,s,n)+n:s},yw=function(t,e,n,i){if(!n||n==="none"){var s=po(e,t,1),o=s&&Qn(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Qn(t,"borderTopColor"))}var a=new zn(this._pt,t.style,e,0,1,v0),l=0,c=0,u,h,f,d,g,_,p,m,y,x,M,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Qn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=Qn(t,e)||i,_?t.style[e]=_:Sr(t,e)),u=[n,i],h0(u),n=u[0],i=u[1],f=n.match(Hs)||[],E=i.match(Hs)||[],E.length){for(;h=Hs.exec(i);)p=h[0],y=i.substring(l,h.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,M=_.substr((d+"").length),p.charAt(1)==="="&&(p=$s(d,p)+M),m=parseFloat(p),x=p.substr((m+"").length),l=Hs.lastIndex-x.length,x||(x=x||ti.units[e]||M,l===i.length&&(i+=x,a.e+=x)),M!==x&&(d=wr(t,e,_,x)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:d,c:m-d,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?S0:y0;return Gm.test(i)&&(a.e=0),this._pt=a,a},hp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Sw=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=hp[n]||n,e[1]=hp[i]||i,e.join(" ")},ww=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ji[a]&&(l=1,a=a==="transformOrigin"?kn:Ge),Sr(n,a);l&&(Sr(n,Ge),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ca(n,1),o.uncache=1,w0(i)))}},sc={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new zn(t._pt,e,n,0,0,ww);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Aa=[1,0,0,1,0,0],C0={},R0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},fp=function(t){var e=Qn(t,Ge);return R0(e)?Aa:e.substr(7).match(km).map(We)},Ef=function(t,e){var n=t._gsap||Kr(t),i=t.style,s=fp(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Aa:s):(s===Aa&&!t.offsetParent&&t!==Ks&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Ks.appendChild(t)),s=fp(t),l?i.display=l:Sr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Ks.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Rh=function(t,e,n,i,s,o){var a=t._gsap,l=s||Ef(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],x=e.split(" "),M=parseFloat(x[0])||0,E=parseFloat(x[1])||0,A,T,P,N;n?l!==Aa&&(T=d*p-g*_)&&(P=M*(p/T)+E*(-_/T)+(_*y-p*m)/T,N=M*(-g/T)+E*(d/T)-(d*y-g*m)/T,M=P,E=N):(A=E0(t),M=A.x+(~x[0].indexOf("%")?M/100*A.width:M),E=A.y+(~(x[1]||x[0]).indexOf("%")?E/100*A.height:E)),i||i!==!1&&a.smooth?(m=M-c,y=E-u,a.xOffset=h+(m*d+y*_)-m,a.yOffset=f+(m*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=E,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[kn]="0px 0px",o&&(ur(o,a,"xOrigin",c,M),ur(o,a,"yOrigin",u,E),ur(o,a,"xOffset",h,a.xOffset),ur(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+E)},Ca=function(t,e){var n=t._gsap||new d0(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Qn(t,kn)||"0",u,h,f,d,g,_,p,m,y,x,M,E,A,T,P,N,v,w,I,O,z,q,B,X,W,at,L,ht,Ft,mt,V,Q;return u=h=f=_=p=m=y=x=M=0,d=g=1,n.svg=!!(t.getCTM&&A0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ge]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ge]!=="none"?l[Ge]:"")),i.scale=i.rotate=i.translate="none"),T=Ef(t,n.svg),n.svg&&(n.uncache?(W=t.getBBox(),c=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",X=""):X=!e&&t.getAttribute("data-svg-origin"),Rh(t,X||c,!!X||n.originIsAbsolute,n.smooth!==!1,T)),E=n.xOrigin||0,A=n.yOrigin||0,T!==Aa&&(w=T[0],I=T[1],O=T[2],z=T[3],u=q=T[4],h=B=T[5],T.length===6?(d=Math.sqrt(w*w+I*I),g=Math.sqrt(z*z+O*O),_=w||I?Ds(I,w)*Br:0,y=O||z?Ds(O,z)*Br+_:0,y&&(g*=Math.abs(Math.cos(y*Zs))),n.svg&&(u-=E-(E*w+A*O),h-=A-(E*I+A*z))):(Q=T[6],mt=T[7],L=T[8],ht=T[9],Ft=T[10],V=T[11],u=T[12],h=T[13],f=T[14],P=Ds(Q,Ft),p=P*Br,P&&(N=Math.cos(-P),v=Math.sin(-P),X=q*N+L*v,W=B*N+ht*v,at=Q*N+Ft*v,L=q*-v+L*N,ht=B*-v+ht*N,Ft=Q*-v+Ft*N,V=mt*-v+V*N,q=X,B=W,Q=at),P=Ds(-O,Ft),m=P*Br,P&&(N=Math.cos(-P),v=Math.sin(-P),X=w*N-L*v,W=I*N-ht*v,at=O*N-Ft*v,V=z*v+V*N,w=X,I=W,O=at),P=Ds(I,w),_=P*Br,P&&(N=Math.cos(P),v=Math.sin(P),X=w*N+I*v,W=q*N+B*v,I=I*N-w*v,B=B*N-q*v,w=X,q=W),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=We(Math.sqrt(w*w+I*I+O*O)),g=We(Math.sqrt(B*B+Q*Q)),P=Ds(q,B),y=Math.abs(P)>2e-4?P*Br:0,M=V?1/(V<0?-V:V):0),n.svg&&(X=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!R0(Qn(t,Ge)),X&&t.setAttribute("transform",X))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=We(d),n.scaleY=We(g),n.rotation=We(_)+a,n.rotationX=We(p)+a,n.rotationY=We(m)+a,n.skewX=y+a,n.skewY=x+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[kn]=oc(c)),n.xOffset=n.yOffset=0,n.force3D=ti.force3D,n.renderTransform=n.svg?bw:b0?P0:Tw,n.uncache=0,n},oc=function(t){return(t=t.split(" "))[0]+" "+t[1]},mu=function(t,e,n){var i=Mn(e);return We(parseFloat(e)+parseFloat(wr(t,"x",n+"px",i)))+i},Tw=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,P0(t,e)},Ur="0deg",Io="0px",Nr=") ",P0=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,x=n.zOrigin,M="",E=m==="auto"&&t&&t!==1||m===!0;if(x&&(h!==Ur||u!==Ur)){var A=parseFloat(u)*Zs,T=Math.sin(A),P=Math.cos(A),N;A=parseFloat(h)*Zs,N=Math.cos(A),o=mu(y,o,T*N*-x),a=mu(y,a,-Math.sin(A)*-x),l=mu(y,l,P*N*-x+x)}p!==Io&&(M+="perspective("+p+Nr),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(E||o!==Io||a!==Io||l!==Io)&&(M+=l!==Io||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Nr),c!==Ur&&(M+="rotate("+c+Nr),u!==Ur&&(M+="rotateY("+u+Nr),h!==Ur&&(M+="rotateX("+h+Nr),(f!==Ur||d!==Ur)&&(M+="skew("+f+", "+d+Nr),(g!==1||_!==1)&&(M+="scale("+g+", "+_+Nr),y.style[Ge]=M||"translate(0, 0)"},bw=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,x=parseFloat(o),M=parseFloat(a),E,A,T,P,N;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Zs,c*=Zs,E=Math.cos(l)*h,A=Math.sin(l)*h,T=Math.sin(l-c)*-f,P=Math.cos(l-c)*f,c&&(u*=Zs,N=Math.tan(c-u),N=Math.sqrt(1+N*N),T*=N,P*=N,u&&(N=Math.tan(u),N=Math.sqrt(1+N*N),E*=N,A*=N)),E=We(E),A=We(A),T=We(T),P=We(P)):(E=h,P=f,A=T=0),(x&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(x=wr(d,"x",o,"px"),M=wr(d,"y",a,"px")),(g||_||p||m)&&(x=We(x+g-(g*E+_*T)+p),M=We(M+_-(g*A+_*P)+m)),(i||s)&&(N=d.getBBox(),x=We(x+i/100*N.width),M=We(M+s/100*N.height)),N="matrix("+E+","+A+","+T+","+P+","+x+","+M+")",d.setAttribute("transform",N),y&&(d.style[Ge]=N)},Ew=function(t,e,n,i,s){var o=360,a=un(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Br:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*op)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*op)%o-~~(c/o)*o)),t._pt=f=new zn(t._pt,e,n,i,c,lw),f.e=u,f.u="deg",t._props.push(n),f},dp=function(t,e){for(var n in e)t[n]=e[n];return t},Aw=function(t,e,n){var i=dp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ge]=e,a=Ca(n,1),Sr(n,Ge),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ge],o[Ge]=e,a=Ca(n,1),o[Ge]=c);for(l in Ji)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Mn(c),g=Mn(u),h=d!==g?wr(n,l,c,g):parseFloat(c),f=parseFloat(u),t._pt=new zn(t._pt,a,l,h,f-h,Eh),t._pt.u=g||0,t._props.push(l));dp(a,i)};Bn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});sc[t>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return Hi(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,h)}});var L0={name:"css",register:Ch,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,h,f,d,g,_,p,m,y,x,M,E,A,T,P,N;wf||Ch(),this.styles=this.styles||T0(t),P=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(qn[_]&&p0(_,e,n,i,t,s)))){if(d=typeof u,g=sc[_],d==="function"&&(u=u.call(n,i,t,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=wa(u)),g)g(this,t,_,u,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",gr.lastIndex=0,gr.test(c)||(p=Mn(c),m=Mn(u),m?p!==m&&(c=wr(t,_,c,m)+m):p&&(u+=p)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),P.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],un(c)&&~c.indexOf("random(")&&(c=wa(c)),Mn(c+"")||c==="auto"||(c+=ti.units[_]||Mn(Hi(t,_))||""),(c+"").charAt(1)==="="&&(c=Hi(t,_))):c=Hi(t,_),f=parseFloat(c),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),_ in Ri&&(_==="autoAlpha"&&(f===1&&Hi(t,"visibility")==="hidden"&&h&&(f=0),P.push("visibility",0,a.visibility),ur(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=Ri[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in Ji,x){if(this.styles.save(_),N=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Qn(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var v=t.style.perspective;t.style.perspective=u,u=Qn(t,"perspective"),v?t.style.perspective=v:Sr(t,"perspective")}h=parseFloat(u)}if(M||(E=t._gsap,E.renderTransform&&!e.parseTransform||Ca(t,e.parseTransform),A=e.smoothOrigin!==!1&&E.smooth,M=this._pt=new zn(this._pt,a,Ge,0,1,E.renderTransform,E,0,-1),M.dep=1),_==="scale")this._pt=new zn(this._pt,E,"scaleY",E.scaleY,(y?$s(E.scaleY,y+h):h)-E.scaleY||0,Eh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){P.push(kn,0,a[kn]),u=Sw(u),E.svg?Rh(t,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&ur(this,E,"zOrigin",E.zOrigin,m),ur(this,a,_,oc(c),oc(u)));continue}else if(_==="svgOrigin"){Rh(t,u,1,A,0,this);continue}else if(_ in C0){Ew(this,E,_,f,y?$s(f,y+u):u);continue}else if(_==="smoothOrigin"){ur(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){Aw(this,u,t);continue}}else _ in a||(_=po(_)||_);if(x||(h||h===0)&&(f||f===0)&&!aw.test(u)&&_ in a)p=(c+"").substr((f+"").length),h||(h=0),m=Mn(u)||(_ in ti.units?ti.units[_]:p),p!==m&&(f=wr(t,_,c,m)),this._pt=new zn(this._pt,x?E:a,_,f,(y?$s(f,y+h):h)-f,!x&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?hw:Eh),this._pt.u=m||0,x&&N!==u?(this._pt.b=c,this._pt.e=N,this._pt.r=uw):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=cw);else if(_ in a)yw.call(this,t,_,c,y?y+u:u);else if(_ in t)this.add(t,_,c||t[_],y?y+u:u,i,s);else if(_!=="parseTransform"){df(_,u);continue}x||(_ in a?P.push(_,0,a[_]):typeof t[_]=="function"?P.push(_,2,t[_]()):P.push(_,1,c||t[_])),o.push(_)}}T&&x0(this)},render:function(t,e){if(e.tween._time||!Tf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Hi,aliases:Ri,getSetter:function(t,e,n){var i=Ri[e];return i&&i.indexOf(",")<0&&(e=i),e in Ji&&e!==kn&&(t._gsap.x||Hi(t,"x"))?n&&sp===n?e==="scale"?mw:pw:(sp=n||{})&&(e==="scale"?gw:_w):t.style&&!uf(t.style[e])?fw:~e.indexOf("-")?dw:yf(t,e)},core:{_removeProperty:Sr,_getMatrix:Ef}};Gn.utils.checkPrefix=po;Gn.core.getStyleSaver=T0;(function(r,t,e,n){var i=Bn(r+","+t+","+e,function(s){Ji[s]=1});Bn(t,function(s){ti.units[s]="deg",C0[s]=1}),Ri[i[13]]=r+","+t,Bn(n,function(s){var o=s.split(":");Ri[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Bn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ti.units[r]="px"});Gn.registerPlugin(L0);var de=Gn.registerPlugin(L0)||Gn;de.core.Tween;function Cw(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Rw(r,t,e){return t&&Cw(r.prototype,t),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var fn,Fl,Nn,hr,fr,Js,D0,zr,js,I0,Xi,vi,U0,N0=function(){return fn||typeof window<"u"&&(fn=window.gsap)&&fn.registerPlugin&&fn},O0=1,Ws=[],le=[],Di=[],ea=Date.now,Ph=function(t,e){return e},Pw=function(){var t=js.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,le),i.push.apply(i,Di),le=n,Di=i,Ph=function(o,a){return e[o](a)}},_r=function(t,e){return~Di.indexOf(t)&&Di[Di.indexOf(t)+1][e]},na=function(t){return!!~I0.indexOf(t)},bn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Tn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},dl="scrollLeft",pl="scrollTop",Lh=function(){return Xi&&Xi.isPressed||le.cache++},ac=function(t,e){var n=function i(s){if(s||s===0){O0&&Nn.history.scrollRestoration!=="manual"&&(Nn.history.scrollRestoration="manual");var o=Xi&&Xi.isPressed;s=i.v=Math.round(s)||(Xi&&Xi.iOS?1:0),t(s),i.cacheID=le.cache,o&&Ph("ss",s)}else(e||le.cache!==i.cacheID||Ph("ref"))&&(i.cacheID=le.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Pn={s:dl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ac(function(r){return arguments.length?Nn.scrollTo(r,Qe.sc()):Nn.pageXOffset||hr[dl]||fr[dl]||Js[dl]||0})},Qe={s:pl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Pn,sc:ac(function(r){return arguments.length?Nn.scrollTo(Pn.sc(),r):Nn.pageYOffset||hr[pl]||fr[pl]||Js[pl]||0})},Dn=function(t,e){return(e&&e._ctx&&e._ctx.selector||fn.utils.toArray)(t)[0]||(typeof t=="string"&&fn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Lw=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Tr=function(t,e){var n=e.s,i=e.sc;na(t)&&(t=hr.scrollingElement||fr);var s=le.indexOf(t),o=i===Qe.sc?1:2;!~s&&(s=le.push(t)-1),le[s+o]||bn(t,"scroll",Lh);var a=le[s+o],l=a||(le[s+o]=ac(_r(t,n),!0)||(na(t)?i:ac(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=fn.getProperty(t,"scrollBehavior")==="smooth"),l},Dh=function(t,e,n){var i=t,s=t,o=ea(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var p=ea();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=ea();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:h,getVelocity:f}},Uo=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},pp=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},F0=function(){js=fn.core.globals().ScrollTrigger,js&&js.core&&Pw()},B0=function(t){return fn=t||N0(),!Fl&&fn&&typeof document<"u"&&document.body&&(Nn=window,hr=document,fr=hr.documentElement,Js=hr.body,I0=[Nn,hr,fr,Js],fn.utils.clamp,U0=fn.core.context||function(){},zr="onpointerenter"in Js?"pointer":"mouse",D0=Ye.isTouch=Nn.matchMedia&&Nn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Nn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,vi=Ye.eventTypes=("ontouchstart"in fr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in fr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return O0=0},500),Fl=1),js||F0(),Fl};Pn.op=Qe;le.cache=0;var Ye=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Fl||B0(fn)||console.warn("Please gsap.registerPlugin(Observer)"),js||F0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,y=n.onDrag,x=n.onPress,M=n.onRelease,E=n.onRight,A=n.onLeft,T=n.onUp,P=n.onDown,N=n.onChangeX,v=n.onChangeY,w=n.onChange,I=n.onToggleX,O=n.onToggleY,z=n.onHover,q=n.onHoverEnd,B=n.onMove,X=n.ignoreCheck,W=n.isNormalizer,at=n.onGestureStart,L=n.onGestureEnd,ht=n.onWheel,Ft=n.onEnable,mt=n.onDisable,V=n.onClick,Q=n.scrollSpeed,_t=n.capture,ct=n.allowClicks,wt=n.lockAxis,Et=n.onLockAxis;this.target=a=Dn(a)||fr,this.vars=n,d&&(d=fn.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,Q=Q||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Nn.getComputedStyle(Js).lineHeight)||22);var zt,Bt,tt,R,lt,ut,st,U=this,Z=0,nt=0,C=n.passive||!u&&n.passive!==!1,S=Tr(a,Pn),H=Tr(a,Qe),et=S(),rt=H(),j=~o.indexOf("touch")&&!~o.indexOf("pointer")&&vi[0]==="pointerdown",It=na(a),pt=a.ownerDocument||hr,St=[0,0,0],Zt=[0,0,0],dt=0,At=function(){return dt=ea()},Ut=function(Dt,jt){return(U.event=Dt)&&d&&Lw(Dt.target,d)||jt&&j&&Dt.pointerType!=="touch"||X&&X(Dt,jt)},Xt=function(){U._vx.reset(),U._vy.reset(),Bt.pause(),h&&h(U)},Ct=function(){var Dt=U.deltaX=pp(St),jt=U.deltaY=pp(Zt),Mt=Math.abs(Dt)>=i,kt=Math.abs(jt)>=i;w&&(Mt||kt)&&w(U,Dt,jt,St,Zt),Mt&&(E&&U.deltaX>0&&E(U),A&&U.deltaX<0&&A(U),N&&N(U),I&&U.deltaX<0!=Z<0&&I(U),Z=U.deltaX,St[0]=St[1]=St[2]=0),kt&&(P&&U.deltaY>0&&P(U),T&&U.deltaY<0&&T(U),v&&v(U),O&&U.deltaY<0!=nt<0&&O(U),nt=U.deltaY,Zt[0]=Zt[1]=Zt[2]=0),(R||tt)&&(B&&B(U),tt&&(p&&tt===1&&p(U),y&&y(U),tt=0),R=!1),ut&&!(ut=!1)&&Et&&Et(U),lt&&(ht(U),lt=!1),zt=0},Qt=function(Dt,jt,Mt){St[Mt]+=Dt,Zt[Mt]+=jt,U._vx.update(Dt),U._vy.update(jt),c?zt||(zt=requestAnimationFrame(Ct)):Ct()},Yt=function(Dt,jt){wt&&!st&&(U.axis=st=Math.abs(Dt)>Math.abs(jt)?"x":"y",ut=!0),st!=="y"&&(St[2]+=Dt,U._vx.update(Dt,!0)),st!=="x"&&(Zt[2]+=jt,U._vy.update(jt,!0)),c?zt||(zt=requestAnimationFrame(Ct)):Ct()},ne=function(Dt){if(!Ut(Dt,1)){Dt=Uo(Dt,u);var jt=Dt.clientX,Mt=Dt.clientY,kt=jt-U.x,Nt=Mt-U.y,$t=U.isDragging;U.x=jt,U.y=Mt,($t||(kt||Nt)&&(Math.abs(U.startX-jt)>=s||Math.abs(U.startY-Mt)>=s))&&(tt||(tt=$t?2:1),$t||(U.isDragging=!0),Yt(kt,Nt))}},F=U.onPress=function(Rt){Ut(Rt,1)||Rt&&Rt.button||(U.axis=st=null,Bt.pause(),U.isPressed=!0,Rt=Uo(Rt),Z=nt=0,U.startX=U.x=Rt.clientX,U.startY=U.y=Rt.clientY,U._vx.reset(),U._vy.reset(),bn(W?a:pt,vi[1],ne,C,!0),U.deltaX=U.deltaY=0,x&&x(U))},ot=U.onRelease=function(Rt){if(!Ut(Rt,1)){Tn(W?a:pt,vi[1],ne,!0);var Dt=!isNaN(U.y-U.startY),jt=U.isDragging,Mt=jt&&(Math.abs(U.x-U.startX)>3||Math.abs(U.y-U.startY)>3),kt=Uo(Rt);!Mt&&Dt&&(U._vx.reset(),U._vy.reset(),u&&ct&&fn.delayedCall(.08,function(){if(ea()-dt>300&&!Rt.defaultPrevented){if(Rt.target.click)Rt.target.click();else if(pt.createEvent){var Nt=pt.createEvent("MouseEvents");Nt.initMouseEvent("click",!0,!0,Nn,1,kt.screenX,kt.screenY,kt.clientX,kt.clientY,!1,!1,!1,!1,0,null),Rt.target.dispatchEvent(Nt)}}})),U.isDragging=U.isGesturing=U.isPressed=!1,h&&jt&&!W&&Bt.restart(!0),tt&&Ct(),m&&jt&&m(U),M&&M(U,Mt)}},J=function(Dt){return Dt.touches&&Dt.touches.length>1&&(U.isGesturing=!0)&&at(Dt,U.isDragging)},it=function(){return(U.isGesturing=!1)||L(U)},vt=function(Dt){if(!Ut(Dt)){var jt=S(),Mt=H();Qt((jt-et)*Q,(Mt-rt)*Q,1),et=jt,rt=Mt,h&&Bt.restart(!0)}},K=function(Dt){if(!Ut(Dt)){Dt=Uo(Dt,u),ht&&(lt=!0);var jt=(Dt.deltaMode===1?l:Dt.deltaMode===2?Nn.innerHeight:1)*g;Qt(Dt.deltaX*jt,Dt.deltaY*jt,0),h&&!W&&Bt.restart(!0)}},yt=function(Dt){if(!Ut(Dt)){var jt=Dt.clientX,Mt=Dt.clientY,kt=jt-U.x,Nt=Mt-U.y;U.x=jt,U.y=Mt,R=!0,h&&Bt.restart(!0),(kt||Nt)&&Yt(kt,Nt)}},xt=function(Dt){U.event=Dt,z(U)},te=function(Dt){U.event=Dt,q(U)},qt=function(Dt){return Ut(Dt)||Uo(Dt,u)&&V(U)};Bt=U._dc=fn.delayedCall(f||.25,Xt).pause(),U.deltaX=U.deltaY=0,U._vx=Dh(0,50,!0),U._vy=Dh(0,50,!0),U.scrollX=S,U.scrollY=H,U.isDragging=U.isGesturing=U.isPressed=!1,U0(this),U.enable=function(Rt){return U.isEnabled||(bn(It?pt:a,"scroll",Lh),o.indexOf("scroll")>=0&&bn(It?pt:a,"scroll",vt,C,_t),o.indexOf("wheel")>=0&&bn(a,"wheel",K,C,_t),(o.indexOf("touch")>=0&&D0||o.indexOf("pointer")>=0)&&(bn(a,vi[0],F,C,_t),bn(pt,vi[2],ot),bn(pt,vi[3],ot),ct&&bn(a,"click",At,!0,!0),V&&bn(a,"click",qt),at&&bn(pt,"gesturestart",J),L&&bn(pt,"gestureend",it),z&&bn(a,zr+"enter",xt),q&&bn(a,zr+"leave",te),B&&bn(a,zr+"move",yt)),U.isEnabled=!0,U.isDragging=U.isGesturing=U.isPressed=R=tt=!1,U._vx.reset(),U._vy.reset(),et=S(),rt=H(),Rt&&Rt.type&&F(Rt),Ft&&Ft(U)),U},U.disable=function(){U.isEnabled&&(Ws.filter(function(Rt){return Rt!==U&&na(Rt.target)}).length||Tn(It?pt:a,"scroll",Lh),U.isPressed&&(U._vx.reset(),U._vy.reset(),Tn(W?a:pt,vi[1],ne,!0)),Tn(It?pt:a,"scroll",vt,_t),Tn(a,"wheel",K,_t),Tn(a,vi[0],F,_t),Tn(pt,vi[2],ot),Tn(pt,vi[3],ot),Tn(a,"click",At,!0),Tn(a,"click",qt),Tn(pt,"gesturestart",J),Tn(pt,"gestureend",it),Tn(a,zr+"enter",xt),Tn(a,zr+"leave",te),Tn(a,zr+"move",yt),U.isEnabled=U.isPressed=U.isDragging=!1,mt&&mt(U))},U.kill=U.revert=function(){U.disable();var Rt=Ws.indexOf(U);Rt>=0&&Ws.splice(Rt,1),Xi===U&&(Xi=0)},Ws.push(U),W&&na(a)&&(Xi=U),U.enable(_)},Rw(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Ye.version="3.15.1";Ye.create=function(r){return new Ye(r)};Ye.register=B0;Ye.getAll=function(){return Ws.slice()};Ye.getById=function(r){return Ws.filter(function(t){return t.vars.id===r})[0]};N0()&&fn.registerPlugin(Ye);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ot,Bs,ae,we,Kn,ye,Af,lc,Ra,ia,Go,ml,vn,Mc,Ih,Cn,mp,gp,zs,z0,gu,k0,An,Uh,G0,H0,or,Nh,Cf,Qs,Rf,vr,Oh,_u,gl=1,xn=Date.now,vu=xn(),di=0,Ho=0,_p=function(t,e,n){var i=Yn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},vp=function(t,e){return e&&(!Yn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Dw=function r(){return Ho&&requestAnimationFrame(r)},xp=function(){return Mc=1},Mp=function(){return Mc=0},bi=function(t){return t},Vo=function(t){return Math.round(t*1e5)/1e5||0},V0=function(){return typeof window<"u"},W0=function(){return Ot||V0()&&(Ot=window.gsap)&&Ot.registerPlugin&&Ot},rs=function(t){return!!~Af.indexOf(t)},X0=function(t){return(t==="Height"?Rf:ae["inner"+t])||Kn["client"+t]||ye["client"+t]},Y0=function(t){return _r(t,"getBoundingClientRect")||(rs(t)?function(){return Hl.width=ae.innerWidth,Hl.height=Rf,Hl}:function(){return Vi(t)})},Iw=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=_r(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?X0(s):t["client"+s])||0}},Uw=function(t,e){return!e||~Di.indexOf(t)?Y0(t):function(){return Hl}},Pi=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=_r(t,n))?o()-Y0(t)()[s]:rs(t)?(Kn[n]||ye[n])-X0(i):t[n]-t["offset"+i])},_l=function(t,e){for(var n=0;n<zs.length;n+=3)(!e||~e.indexOf(zs[n+1]))&&t(zs[n],zs[n+1],zs[n+2])},Yn=function(t){return typeof t=="string"},yn=function(t){return typeof t=="function"},Wo=function(t){return typeof t=="number"},kr=function(t){return typeof t=="object"},No=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Is=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Us=Math.abs,q0="left",$0="top",Pf="right",Lf="bottom",Qr="width",ts="height",ra="Right",sa="Left",oa="Top",aa="Bottom",$e="padding",li="margin",mo="Width",Df="Height",je="px",ci=function(t){return ae.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Nw=function(t){var e=ci(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},yp=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Vi=function(t,e){var n=e&&ci(t)[Ih]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ot.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},cc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},K0=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Ow=function(t){return function(e){return Ot.utils.snap(K0(t),e)}},If=function(t){var e=Ot.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Fw=function(t){return function(e,n){return If(K0(t))(e,n.direction)}},vl=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},an=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},on=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},xl=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Sp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ml={toggleActions:"play",anticipatePin:0},uc={top:0,left:0,center:.5,bottom:1,right:1},Bl=function(t,e){if(Yn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in uc?uc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},yl=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=we.createElement("div"),_=rs(n)||_r(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=_?ye:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,x=y?c:u,M="border-color:"+x+";font-size:"+h+";color:"+x+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(M+=(i===Qe?Pf:Lf)+":"+(o+parseFloat(f))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=M,g.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],zl(g,0,i,y),g},zl=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+mo]=1,s["border"+a+mo]=0,s[n.p]=e+"px",Ot.set(t,s)},oe=[],Fh={},Pa,wp=function(){return xn()-di>34&&(Pa||(Pa=requestAnimationFrame($i)))},Ns=function(){(!An||!An.isPressed||An.startX>ye.clientWidth)&&(le.cache++,An?Pa||(Pa=requestAnimationFrame($i)):$i(),di||os("scrollStart"),di=xn())},xu=function(){H0=ae.innerWidth,G0=ae.innerHeight},Xo=function(t){le.cache++,(t===!0||!vn&&!k0&&!we.fullscreenElement&&!we.webkitFullscreenElement&&(!Uh||H0!==ae.innerWidth||Math.abs(ae.innerHeight-G0)>ae.innerHeight*.25))&&lc.restart(!0)},ss={},Bw=[],Z0=function r(){return on(ce,"scrollEnd",r)||Yr(!0)},os=function(t){return ss[t]&&ss[t].map(function(e){return e()})||Bw},Xn=[],J0=function(t){for(var e=0;e<Xn.length;e+=5)(!t||Xn[e+4]&&Xn[e+4].query===t)&&(Xn[e].style.cssText=Xn[e+1],Xn[e].getBBox&&Xn[e].setAttribute("transform",Xn[e+2]||""),Xn[e+3].uncache=1)},j0=function(){le.cache++,le.forEach(function(t){return yn(t)&&(t.rec=t())})},Uf=function(t,e){var n;for(Cn=0;Cn<oe.length;Cn++)n=oe[Cn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));vr=!0,e&&J0(e),e||os("revert")},Q0=function(t,e){le.cache++,(e||!Rn)&&le.forEach(function(n){return yn(n)&&n.cacheID++&&(n.rec=0)}),Yn(t)&&(Cf=t,ae.history.scrollRestoration!==t&&(ae.history.scrollRestoration=t))},Rn,es=0,Tp,zw=function(){if(Tp!==es){var t=Tp=es;requestAnimationFrame(function(){return t===es&&Yr(!0)})}},tg=function(){ye.appendChild(Qs),Rf=!An&&Qs.offsetHeight||ae.innerHeight,ye.removeChild(Qs)},bp=function(t){return Ra(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Yr=function(t,e){if(Kn=we.documentElement,ye=we.body,Af=[ae,we,Kn,ye],di&&!t&&!vr){an(ce,"scrollEnd",Z0);return}tg(),Rn=ce.isRefreshing=!0,vr||j0();var n=os("refreshInit");z0&&ce.sort(),e||Uf(),le.forEach(function(i){yn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),oe.slice(0).forEach(function(i){return i.refresh()}),vr=!1,oe.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Oh=1,bp(!0),oe.forEach(function(i){var s=Pi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),bp(!1),Oh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),le.forEach(function(i){yn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Q0(Cf,1),lc.pause(),es++,Rn=2,$i(2),oe.forEach(function(i){return yn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Rn=ce.isRefreshing=!1,os("refresh")},Bh=0,kl=1,la,$i=function(t){if(t===2||!Rn&&!vr){ce.isUpdating=!0,la&&la.update(0);var e=oe.length,n=xn(),i=n-vu>=50,s=e&&oe[0].scroll();if(kl=Bh>s?-1:1,Rn||(Bh=s),i&&(di&&!Mc&&n-di>200&&(di=0,os("scrollEnd")),Go=vu,vu=n),kl<0){for(Cn=e;Cn-- >0;)oe[Cn]&&oe[Cn].update(0,i);kl=1}else for(Cn=0;Cn<e;Cn++)oe[Cn]&&oe[Cn].update(0,i);ce.isUpdating=!1}Pa=0},zh=[q0,$0,Lf,Pf,li+aa,li+ra,li+oa,li+sa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Gl=zh.concat([Qr,ts,"boxSizing","max"+mo,"max"+Df,"position",li,$e,$e+oa,$e+ra,$e+aa,$e+sa]),kw=function(t,e,n){to(n);var i=t._gsap;if(i.spacerIsNative)to(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Mu=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=zh.length,o=e.style,a=t.style,l;s--;)l=zh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Lf]=a[Pf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Qr]=cc(t,Pn)+je,o[ts]=cc(t,Qe)+je,o[$e]=a[li]=a[$0]=a[q0]="0",to(i),a[Qr]=a["max"+mo]=n[Qr],a[ts]=a["max"+Df]=n[ts],a[$e]=n[$e],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Gw=/([A-Z])/g,to=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ot.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Gw,"-$1").toLowerCase())}},Sl=function(t){for(var e=Gl.length,n=t.style,i=[],s=0;s<e;s++)i.push(Gl[s],n[Gl[s]]);return i.t=t,i},Hw=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Hl={left:0,top:0},Ep=function(t,e,n,i,s,o,a,l,c,u,h,f,d,g){yn(t)&&(t=t(l)),Yn(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Bl("0"+t.substr(3),n):0));var _=d?d.time():0,p,m,y;if(d&&d.seek(0),isNaN(t)||(t=+t),Wo(t))d&&(t=Ot.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,t)),a&&zl(a,n,i,!0);else{yn(e)&&(e=e(l));var x=(t||"0").split(" "),M,E,A,T;y=Dn(e,l)||ye,M=Vi(y)||{},(!M||!M.left&&!M.top)&&ci(y).display==="none"&&(T=y.style.display,y.style.display="block",M=Vi(y),T?y.style.display=T:y.style.removeProperty("display")),E=Bl(x[0],M[i.d]),A=Bl(x[1]||"0",n),t=M[i.p]-c[i.p]-u+E+s-A,a&&zl(a,A,i,n-A<20||a._isStart&&A>20),n-=n-A}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var P=t+n,N=o._isStart;p="scroll"+i.d2,zl(o,P,i,N&&P>20||!N&&(h?Math.max(ye[p],Kn[p]):o.parentNode[p])<=P+1),h&&(c=Vi(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+je))}return d&&y&&(p=Vi(y),d.seek(f),m=Vi(y),d._caScrollDist=p[i.p]-m[i.p],t=t/d._caScrollDist*f),d&&d.seek(_),d?t:Math.round(t)},Vw=/(webkit|moz|length|cssText|inset)/i,Ap=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===ye){t._stOrig=s.cssText,a=ci(t);for(o in a)!+o&&!Vw.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ot.core.getCache(t).uncache=1,e.appendChild(t)}},eg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},wl=function(t,e,n){var i={};i[e.p]="+="+n,Ot.set(t,i)},Cp=function(t,e){var n=Tr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,g={};c=c||n();var _=eg(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){le.cache++,o.tween&&$i()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Ot.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},an(t,"wheel",n.wheelHandler),ce.isTouch&&an(t,"touchmove",n.wheelHandler),s},ce=function(){function r(e,n){Bs||r.register(Ot)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Nh(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ho){this.update=this.refresh=this.kill=bi;return}n=yp(Yn(n)||Wo(n)||n.nodeType?{trigger:n}:n,Ml);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,x=s.once,M=s.snap,E=s.pinReparent,A=s.pinSpacer,T=s.containerAnimation,P=s.fastScrollEnd,N=s.preventOverlaps,v=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Pn:Qe,w=!h&&h!==0,I=Dn(n.scroller||ae),O=Ot.core.getCache(I),z=rs(I),q=("pinType"in n?n.pinType:_r(I,"pinType")||z&&"fixed")==="fixed",B=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],X=w&&n.toggleActions.split(" "),W="markers"in n?n.markers:Ml.markers,at=z?0:parseFloat(ci(I)["border"+v.p2+mo])||0,L=this,ht=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Ft=Iw(I,z,v),mt=Uw(I,z),V=0,Q=0,_t=0,ct=Tr(I,v),wt,Et,zt,Bt,tt,R,lt,ut,st,U,Z,nt,C,S,H,et,rt,j,It,pt,St,Zt,dt,At,Ut,Xt,Ct,Qt,Yt,ne,F,ot,J,it,vt,K,yt,xt,te;if(L._startClamp=L._endClamp=!1,L._dir=v,p*=45,L.scroller=I,L.scroll=T?T.time.bind(T):ct,Bt=ct(),vr&&ct.rec==null&&(ct.rec=Bt),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(z0=1,n.refreshPriority===-9999&&(la=L)),O.tweenScroll=O.tweenScroll||{top:Cp(I,Qe),left:Cp(I,Pn)},L.tweenTo=wt=O.tweenScroll[v.p],L.scrubDuration=function(Mt){J=Wo(Mt)&&Mt,J?ot?ot.duration(Mt):ot=Ot.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:J,paused:!0,onComplete:function(){return m&&m(L)}}):(ot&&ot.progress(1).kill(),ot=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(h),ne=0,l||(l=i.vars.id)),M&&((!kr(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in ye.style&&Ot.set(z?[ye,Kn]:I,{scrollBehavior:"auto"}),le.forEach(function(Mt){return yn(Mt)&&Mt.target===(z?we.scrollingElement||Kn:I)&&(Mt.smooth=!1)}),zt=yn(M.snapTo)?M.snapTo:M.snapTo==="labels"?Ow(i):M.snapTo==="labelsDirectional"?Fw(i):M.directional!==!1?function(Mt,kt){return If(M.snapTo)(Mt,xn()-Q<500?0:kt.direction)}:Ot.utils.snap(M.snapTo),it=M.duration||{min:.1,max:2},it=kr(it)?ia(it.min,it.max):ia(it,it),vt=Ot.delayedCall(M.delay||J/2||.1,function(){var Mt=ct(),kt=xn()-Q<500,Nt=wt.tween;if((kt||Math.abs(L.getVelocity())<10)&&!Nt&&!Mc&&V!==Mt){var $t=(Mt-R)/S,Re=i&&!w?i.totalProgress():$t,ee=kt?0:(Re-F)/(xn()-Go)*1e3||0,be=Ot.utils.clamp(-$t,1-$t,Us(ee/2)*ee/.185),Ue=$t+(M.inertia===!1?0:be),Se,xe,me=M,Je=me.onStart,Ne=me.onInterrupt,b=me.onComplete;if(Se=zt(Ue,L),Wo(Se)||(Se=Ue),xe=Math.max(0,Math.round(R+Se*S)),Mt<=lt&&Mt>=R&&xe!==Mt){if(Nt&&!Nt._initted&&Nt.data<=Us(xe-Mt))return;M.inertia===!1&&(be=Se-$t),wt(xe,{duration:it(Us(Math.max(Us(Ue-Re),Us(Se-Re))*.185/ee/.05||0)),ease:M.ease||"power3",data:Us(xe-Mt),onInterrupt:function(){return vt.restart(!0)&&Ne&&Is(L,Ne)},onComplete:function(){L.update(),V=ct(),i&&!w&&(ot?ot.resetTo("totalProgress",Se,i._tTime/i._tDur):i.progress(Se)),ne=F=i&&!w?i.totalProgress():L.progress,y&&y(L),b&&Is(L,b)}},Mt,be*S,xe-Mt-be*S),Je&&Is(L,Je,wt.tween)}}else L.isActive&&V!==Mt&&vt.restart(!0)}).pause()),l&&(Fh[l]=L),f=L.trigger=Dn(f||d!==!0&&d),te=f&&f._gsap&&f._gsap.stRevert,te&&(te=te(L)),d=d===!0?f:Dn(d),Yn(a)&&(a={targets:f,className:a}),d&&(g===!1||g===li||(g=!g&&d.parentNode&&d.parentNode.style&&ci(d.parentNode).display==="flex"?!1:$e),L.pin=d,Et=Ot.core.getCache(d),Et.spacer?H=Et.pinState:(A&&(A=Dn(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),Et.spacerIsNative=!!A,A&&(Et.spacerState=Sl(A))),Et.spacer=j=A||we.createElement("div"),j.classList.add("pin-spacer"),l&&j.classList.add("pin-spacer-"+l),Et.pinState=H=Sl(d)),n.force3D!==!1&&Ot.set(d,{force3D:!0}),L.spacer=j=Et.spacer,Yt=ci(d),At=Yt[g+v.os2],pt=Ot.getProperty(d),St=Ot.quickSetter(d,v.a,je),Mu(d,j,Yt),rt=Sl(d)),W){nt=kr(W)?yp(W,Sp):Sp,U=yl("scroller-start",l,I,v,nt,0),Z=yl("scroller-end",l,I,v,nt,0,U),It=U["offset"+v.op.d2];var qt=Dn(_r(I,"content")||I);ut=this.markerStart=yl("start",l,qt,v,nt,It,0,T),st=this.markerEnd=yl("end",l,qt,v,nt,It,0,T),T&&(xt=Ot.quickSetter([ut,st],v.a,je)),!q&&!(Di.length&&_r(I,"fixedMarkers")===!0)&&(Nw(z?ye:I),Ot.set([U,Z],{force3D:!0}),Xt=Ot.quickSetter(U,v.a,je),Qt=Ot.quickSetter(Z,v.a,je))}if(T){var Rt=T.vars.onUpdate,Dt=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){L.update(0,0,1),Rt&&Rt.apply(T,Dt||[])})}if(L.previous=function(){return oe[oe.indexOf(L)-1]},L.next=function(){return oe[oe.indexOf(L)+1]},L.revert=function(Mt,kt){if(!kt)return L.kill(!0);var Nt=Mt!==!1||!L.enabled,$t=vn;Nt!==L.isReverted&&(Nt&&(K=Math.max(ct(),L.scroll.rec||0),_t=L.progress,yt=i&&i.progress()),ut&&[ut,st,U,Z].forEach(function(Re){return Re.style.display=Nt?"none":"block"}),Nt&&(vn=L,L.update(Nt)),d&&(!E||!L.isActive)&&(Nt?kw(d,j,H):Mu(d,j,ci(d),Ut)),Nt||L.update(Nt),vn=$t,L.isReverted=Nt)},L.refresh=function(Mt,kt,Nt,$t){if(!((vn||!L.enabled)&&!kt)){if(d&&Mt&&di){an(r,"scrollEnd",Z0);return}!Rn&&ht&&ht(L),vn=L,wt.tween&&!Nt&&(wt.tween.kill(),wt.tween=0),ot&&ot.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(se){return se.vars.immediateRender&&se.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Re=Ft(),ee=mt(),be=T?T.duration():Pi(I,v),Ue=S<=.01||!S,Se=0,xe=$t||0,me=kr(Nt)?Nt.end:n.end,Je=n.endTrigger||f,Ne=kr(Nt)?Nt.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),b=L.pinnedContainer=n.pinnedContainer&&Dn(n.pinnedContainer,L),G=f&&Math.max(0,oe.indexOf(L))||0,Y=G,$,k,gt,Lt,bt,Tt,Vt,Jt,Ht,fe,he,Ee,rn;for(W&&kr(Nt)&&(Ee=Ot.getProperty(U,v.p),rn=Ot.getProperty(Z,v.p));Y-- >0;)Tt=oe[Y],Tt.end||Tt.refresh(0,1)||(vn=L),Vt=Tt.pin,Vt&&(Vt===f||Vt===d||Vt===b)&&!Tt.isReverted&&(fe||(fe=[]),fe.unshift(Tt),Tt.revert(!0,!0)),Tt!==oe[Y]&&(G--,Y--);for(yn(Ne)&&(Ne=Ne(L)),Ne=_p(Ne,"start",L),R=Ep(Ne,f,Re,v,ct(),ut,U,L,ee,at,q,be,T,L._startClamp&&"_startClamp")||(d?-.001:0),yn(me)&&(me=me(L)),Yn(me)&&!me.indexOf("+=")&&(~me.indexOf(" ")?me=(Yn(Ne)?Ne.split(" ")[0]:"")+me:(Se=Bl(me.substr(2),Re),me=Yn(Ne)?Ne:(T?Ot.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,R):R)+Se,Je=f)),me=_p(me,"end",L),lt=Math.max(R,Ep(me||(Je?"100% 0":be),Je,Re,v,ct()+Se,st,Z,L,ee,at,q,be,T,L._endClamp&&"_endClamp"))||-.001,Se=0,Y=G;Y--;)Tt=oe[Y]||{},Vt=Tt.pin,Vt&&Tt.start-Tt._pinPush<=R&&!T&&Tt.end>0&&($=Tt.end-(L._startClamp?Math.max(0,Tt.start):Tt.start),(Vt===f&&Tt.start-Tt._pinPush<R||Vt===b)&&isNaN(Ne)&&(Se+=$*(1-Tt.progress)),Vt===d&&(xe+=$));if(R+=Se,lt+=Se,L._startClamp&&(L._startClamp+=Se),L._endClamp&&!Rn&&(L._endClamp=lt||-.001,lt=Math.min(lt,Pi(I,v))),S=lt-R||(R-=.01)&&.001,Ue&&(_t=Ot.utils.clamp(0,1,Ot.utils.normalize(R,lt,K))),L._pinPush=xe,ut&&Se&&($={},$[v.a]="+="+Se,b&&($[v.p]="-="+ct()),Ot.set([ut,st],$)),d&&!(Oh&&L.end>=Pi(I,v)))$=ci(d),Lt=v===Qe,gt=ct(),Zt=parseFloat(pt(v.a))+xe,!be&&lt>1&&(he=(z?we.scrollingElement||Kn:I).style,he={style:he,value:he["overflow"+v.a.toUpperCase()]},z&&ci(ye)["overflow"+v.a.toUpperCase()]!=="scroll"&&(he.style["overflow"+v.a.toUpperCase()]="scroll")),Mu(d,j,$),rt=Sl(d),k=Vi(d,!0),Jt=q&&Tr(I,Lt?Pn:Qe)(),g?(Ut=[g+v.os2,S+xe+je],Ut.t=j,Y=g===$e?cc(d,v)+S+xe:0,Y&&(Ut.push(v.d,Y+je),j.style.flexBasis!=="auto"&&(j.style.flexBasis=Y+je)),to(Ut),b&&oe.forEach(function(se){se.pin===b&&se.vars.pinSpacing!==!1&&(se._subPinOffset=!0)}),q&&ct(K)):(Y=cc(d,v),Y&&j.style.flexBasis!=="auto"&&(j.style.flexBasis=Y+je)),q&&(bt={top:k.top+(Lt?gt-R:Jt)+je,left:k.left+(Lt?Jt:gt-R)+je,boxSizing:"border-box",position:"fixed"},bt[Qr]=bt["max"+mo]=Math.ceil(k.width)+je,bt[ts]=bt["max"+Df]=Math.ceil(k.height)+je,bt[li]=bt[li+oa]=bt[li+ra]=bt[li+aa]=bt[li+sa]="0",bt[$e]=$[$e],bt[$e+oa]=$[$e+oa],bt[$e+ra]=$[$e+ra],bt[$e+aa]=$[$e+aa],bt[$e+sa]=$[$e+sa],et=Hw(H,bt,E),Rn&&ct(0)),i?(Ht=i._initted,gu(1),i.render(i.duration(),!0,!0),dt=pt(v.a)-Zt+S+xe,Ct=Math.abs(S-dt)>1,q&&Ct&&et.splice(et.length-2,2),i.render(0,!0,!0),Ht||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),gu(0)):dt=S,he&&(he.value?he.style["overflow"+v.a.toUpperCase()]=he.value:he.style.removeProperty("overflow-"+v.a));else if(f&&ct()&&!T)for(k=f.parentNode;k&&k!==ye;)k._pinOffset&&(R-=k._pinOffset,lt-=k._pinOffset),k=k.parentNode;fe&&fe.forEach(function(se){return se.revert(!1,!0)}),L.start=R,L.end=lt,Bt=tt=Rn?K:ct(),!T&&!Rn&&!vr&&(Bt<K&&ct(K),L.scroll.rec=0),L.revert(!1,!0),Q=xn(),vt&&(V=-1,vt.restart(!0)),vn=0,i&&w&&(i._initted||yt)&&i.progress()!==yt&&i.progress(yt||0,!0).render(i.time(),!0,!0),(Ue||_t!==L.progress||T||_||i&&!i._initted)&&(i&&!w&&(i._initted||_t||i.vars.immediateRender!==!1)&&i.totalProgress(T&&R<-.001&&!_t?Ot.utils.normalize(R,lt,0):_t,!0),L.progress=Ue||(Bt-R)/S===_t?0:_t),d&&g&&(j._pinOffset=Math.round(L.progress*dt)),ot&&ot.invalidate(),isNaN(Ee)||(Ee-=Ot.getProperty(U,v.p),rn-=Ot.getProperty(Z,v.p),wl(U,v,Ee),wl(ut,v,Ee-($t||0)),wl(Z,v,rn),wl(st,v,rn-($t||0))),Ue&&!Rn&&L.update(),u&&!Rn&&!C&&(C=!0,u(L),C=!1)}},L.getVelocity=function(){return(ct()-tt)/(xn()-Go)*1e3||0},L.endAnimation=function(){No(L.callbackAnimation),i&&(ot?ot.progress(1):i.paused()?w||No(i,L.direction<0,1):No(i,i.reversed()))},L.labelToScroll=function(Mt){return i&&i.labels&&(R||L.refresh()||R)+i.labels[Mt]/i.duration()*S||0},L.getTrailing=function(Mt){var kt=oe.indexOf(L),Nt=L.direction>0?oe.slice(0,kt).reverse():oe.slice(kt+1);return(Yn(Mt)?Nt.filter(function($t){return $t.vars.preventOverlaps===Mt}):Nt).filter(function($t){return L.direction>0?$t.end<=R:$t.start>=lt})},L.update=function(Mt,kt,Nt){if(!(T&&!Nt&&!Mt)){var $t=Rn===!0?K:L.scroll(),Re=Mt?0:($t-R)/S,ee=Re<0?0:Re>1?1:Re||0,be=L.progress,Ue,Se,xe,me,Je,Ne,b,G;if(kt&&(tt=Bt,Bt=T?ct():$t,M&&(F=ne,ne=i&&!w?i.totalProgress():ee)),p&&d&&!vn&&!gl&&di&&(!ee&&R<$t+($t-tt)/(xn()-Go)*p?ee=1e-4:ee===1&&lt>$t+($t-tt)/(xn()-Go)*p&&(ee=.9999)),ee!==be&&L.enabled){if(Ue=L.isActive=!!ee&&ee<1,Se=!!be&&be<1,Ne=Ue!==Se,Je=Ne||!!ee!=!!be,L.direction=ee>be?1:-1,L.progress=ee,Je&&!vn&&(xe=ee&&!be?0:ee===1?1:be===1?2:3,w&&(me=!Ne&&X[xe+1]!=="none"&&X[xe+1]||X[xe],G=i&&(me==="complete"||me==="reset"||me in i))),N&&(Ne||G)&&(G||h||!i)&&(yn(N)?N(L):L.getTrailing(N).forEach(function(gt){return gt.endAnimation()})),w||(ot&&!vn&&!gl?(ot._dp._time-ot._start!==ot._time&&ot.render(ot._dp._time-ot._start),ot.resetTo?ot.resetTo("totalProgress",ee,i._tTime/i._tDur):(ot.vars.totalProgress=ee,ot.invalidate().restart())):i&&i.totalProgress(ee,!!(vn&&(Q||Mt)))),d){if(Mt&&g&&(j.style[g+v.os2]=At),!q)St(Vo(Zt+dt*ee));else if(Je){if(b=!Mt&&ee>be&&lt+1>$t&&$t+1>=Pi(I,v),E)if(!Mt&&(Ue||b)){var Y=Vi(d,!0),$=$t-R;Ap(d,ye,Y.top+(v===Qe?$:0)+je,Y.left+(v===Qe?0:$)+je)}else Ap(d,j);to(Ue||b?et:rt),Ct&&ee<1&&Ue||St(Zt+(ee===1&&!b?dt:0))}}M&&!wt.tween&&!vn&&!gl&&vt.restart(!0),a&&(Ne||x&&ee&&(ee<1||!_u))&&Ra(a.targets).forEach(function(gt){return gt.classList[Ue||x?"add":"remove"](a.className)}),o&&!w&&!Mt&&o(L),Je&&!vn?(w&&(G&&(me==="complete"?i.pause().totalProgress(1):me==="reset"?i.restart(!0).pause():me==="restart"?i.restart(!0):i[me]()),o&&o(L)),(Ne||!_u)&&(c&&Ne&&Is(L,c),B[xe]&&Is(L,B[xe]),x&&(ee===1?L.kill(!1,1):B[xe]=0),Ne||(xe=ee===1?1:3,B[xe]&&Is(L,B[xe]))),P&&!Ue&&Math.abs(L.getVelocity())>(Wo(P)?P:2500)&&(No(L.callbackAnimation),ot?ot.progress(1):No(i,me==="reverse"?1:!ee,1))):w&&o&&!vn&&o(L)}if(Qt){var k=T?$t/T.duration()*(T._caScrollDist||0):$t;Xt(k+(U._isFlipped?1:0)),Qt(k)}xt&&xt(-$t/T.duration()*(T._caScrollDist||0))}},L.enable=function(Mt,kt){L.enabled||(L.enabled=!0,an(I,"resize",Xo),z||an(I,"scroll",Ns),ht&&an(r,"refreshInit",ht),Mt!==!1&&(L.progress=_t=0,Bt=tt=V=ct()),kt!==!1&&L.refresh())},L.getTween=function(Mt){return Mt&&wt?wt.tween:ot},L.setPositions=function(Mt,kt,Nt,$t){if(T){var Re=T.scrollTrigger,ee=T.duration(),be=Re.end-Re.start;Mt=Re.start+be*Mt/ee,kt=Re.start+be*kt/ee}L.refresh(!1,!1,{start:vp(Mt,Nt&&!!L._startClamp),end:vp(kt,Nt&&!!L._endClamp)},$t),L.update()},L.adjustPinSpacing=function(Mt){if(Ut&&Mt){var kt=Ut.indexOf(v.d)+1;Ut[kt]=parseFloat(Ut[kt])+Mt+je,Ut[1]=parseFloat(Ut[1])+Mt+je,to(Ut)}},L.disable=function(Mt,kt){if(Mt!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,kt||ot&&ot.pause(),K=0,Et&&(Et.uncache=1),ht&&on(r,"refreshInit",ht),vt&&(vt.pause(),wt.tween&&wt.tween.kill()&&(wt.tween=0)),!z)){for(var Nt=oe.length;Nt--;)if(oe[Nt].scroller===I&&oe[Nt]!==L)return;on(I,"resize",Xo),z||on(I,"scroll",Ns)}},L.kill=function(Mt,kt){L.disable(Mt,kt),ot&&!kt&&ot.kill(),l&&delete Fh[l];var Nt=oe.indexOf(L);Nt>=0&&oe.splice(Nt,1),Nt===Cn&&kl>0&&Cn--,Nt=0,oe.forEach(function($t){return $t.scroller===L.scroller&&(Nt=1)}),Nt||Rn||vr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,Mt&&i.revert({kill:!1}),kt||i.kill()),ut&&[ut,st,U,Z].forEach(function($t){return $t.parentNode&&$t.parentNode.removeChild($t)}),la===L&&(la=0),d&&(Et&&(Et.uncache=1),Nt=0,oe.forEach(function($t){return $t.pin===d&&Nt++}),Nt||(Et.spacer=0)),n.onKill&&n.onKill(L)},oe.push(L),L.enable(!1,!1),te&&te(L),i&&i.add&&!S){var jt=L.update;L.update=function(){L.update=jt,le.cache++,R||lt||L.refresh()},Ot.delayedCall(.01,L.update),S=.01,R=lt=0}else L.refresh();d&&zw()},r.register=function(n){return Bs||(Ot=n||W0(),V0()&&window.document&&r.enable(),Bs=Ho),Bs},r.defaults=function(n){if(n)for(var i in n)Ml[i]=n[i];return Ml},r.disable=function(n,i){Ho=0,oe.forEach(function(o){return o[i?"kill":"disable"](n)}),on(ae,"wheel",Ns),on(we,"scroll",Ns),clearInterval(ml),on(we,"touchcancel",bi),on(ye,"touchstart",bi),vl(on,we,"pointerdown,touchstart,mousedown",xp),vl(on,we,"pointerup,touchend,mouseup",Mp),lc.kill(),_l(on);for(var s=0;s<le.length;s+=3)xl(on,le[s],le[s+1]),xl(on,le[s],le[s+2])},r.enable=function(){if(ae=window,we=document,Kn=we.documentElement,ye=we.body,Ot){if(Ra=Ot.utils.toArray,ia=Ot.utils.clamp,Nh=Ot.core.context||bi,gu=Ot.core.suppressOverwrites||bi,Cf=ae.history.scrollRestoration||"auto",Bh=ae.pageYOffset||0,Ot.core.globals("ScrollTrigger",r),ye){Ho=1,Qs=document.createElement("div"),Qs.style.height="100vh",Qs.style.position="absolute",tg(),Dw(),Ye.register(Ot),r.isTouch=Ye.isTouch,or=Ye.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Uh=Ye.isTouch===1,an(ae,"wheel",Ns),Af=[ae,we,Kn,ye],Ot.matchMedia?(r.matchMedia=function(u){var h=Ot.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},Ot.addEventListener("matchMediaInit",function(){j0(),Uf()}),Ot.addEventListener("matchMediaRevert",function(){return J0()}),Ot.addEventListener("matchMedia",function(){Yr(0,1),os("matchMedia")}),Ot.matchMedia().add("(orientation: portrait)",function(){return xu(),xu})):console.warn("Requires GSAP 3.11.0 or later"),xu(),an(we,"scroll",Ns);var n=ye.hasAttribute("style"),i=ye.style,s=i.borderTopStyle,o=Ot.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Vi(ye),Qe.m=Math.round(a.top+Qe.sc())||0,Pn.m=Math.round(a.left+Pn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(ye.setAttribute("style",""),ye.removeAttribute("style")),ml=setInterval(wp,250),Ot.delayedCall(.5,function(){return gl=0}),an(we,"touchcancel",bi),an(ye,"touchstart",bi),vl(an,we,"pointerdown,touchstart,mousedown",xp),vl(an,we,"pointerup,touchend,mouseup",Mp),Ih=Ot.utils.checkPrefix("transform"),Gl.push(Ih),Bs=xn(),lc=Ot.delayedCall(.2,Yr).pause(),zs=[we,"visibilitychange",function(){var u=ae.innerWidth,h=ae.innerHeight;we.hidden?(mp=u,gp=h):(mp!==u||gp!==h)&&Xo()},we,"DOMContentLoaded",Yr,ae,"load",Yr,ae,"resize",Xo],_l(an),oe.forEach(function(u){return u.enable(0,1)}),l=0;l<le.length;l+=3)xl(on,le[l],le[l+1]),xl(on,le[l],le[l+2])}else if(we){var c=function u(){r.enable(),we.removeEventListener("DOMContentLoaded",u)};we.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(_u=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(ml)||(ml=i)&&setInterval(wp,i),"ignoreMobileResize"in n&&(Uh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(_l(on)||_l(an,n.autoRefreshEvents||"none"),k0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Dn(n),o=le.indexOf(s),a=rs(s);~o&&le.splice(o,a?6:2),i&&(a?Di.unshift(ae,i,ye,i,Kn,i):Di.unshift(s,i))},r.clearMatchMedia=function(n){oe.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Yn(n)?Dn(n):n).getBoundingClientRect(),a=o[s?Qr:ts]*i||0;return s?o.right-a>0&&o.left+a<ae.innerWidth:o.bottom-a>0&&o.top+a<ae.innerHeight},r.positionInViewport=function(n,i,s){Yn(n)&&(n=Dn(n));var o=n.getBoundingClientRect(),a=o[s?Qr:ts],l=i==null?a/2:i in uc?uc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ae.innerWidth:(o.top+l)/ae.innerHeight},r.killAll=function(n){if(oe.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ss.killAll||[];ss={},i.forEach(function(s){return s()})}},r}();ce.version="3.15.1";ce.saveStyles=function(r){return r?Ra(r).forEach(function(t){if(t&&t.style){var e=Xn.indexOf(t);e>=0&&Xn.splice(e,5),Xn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ot.core.getCache(t),Nh())}}):Xn};ce.revert=function(r,t){return Uf(!r,t)};ce.create=function(r,t){return new ce(r,t)};ce.refresh=function(r){return r?Xo(!0):(Bs||ce.register())&&Yr(!0)};ce.update=function(r){return++le.cache&&$i(r===!0?2:0)};ce.clearScrollMemory=Q0;ce.maxScroll=function(r,t){return Pi(r,t?Pn:Qe)};ce.getScrollFunc=function(r,t){return Tr(Dn(r),t?Pn:Qe)};ce.getById=function(r){return Fh[r]};ce.getAll=function(){return oe.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ce.isScrolling=function(){return!!di};ce.snapDirectional=If;ce.addEventListener=function(r,t){var e=ss[r]||(ss[r]=[]);~e.indexOf(t)||e.push(t)};ce.removeEventListener=function(r,t){var e=ss[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ce.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var h=[],f=[],d=Ot.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&yn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return yn(s)&&(s=s(),an(ce,"refresh",function(){return s=t.batchMax()})),Ra(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ce.create(c))}),e};var Rp=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},yu=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ye.isTouch?" pinch-zoom":""):"none",t===Kn&&r(ye,e)},Tl={auto:1,scroll:1},Ww=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ot.core.getCache(s),a=xn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==ye&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Tl[(l=ci(s)).overflowY]||Tl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!rs(s)&&(Tl[(l=ci(s)).overflowY]||Tl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},ng=function(t,e,n,i){return Ye.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Ww,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&an(we,Ye.eventTypes[0],Lp,!1,!0)},onDisable:function(){return on(we,Ye.eventTypes[0],Lp,!0)}})},Xw=/(input|label|select|textarea)/i,Pp,Lp=function(t){var e=Xw.test(t.target.tagName);(e||Pp)&&(t._gsapAllow=!0,Pp=e)},Yw=function(t){kr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Dn(t.target)||Kn,u=Ot.core.globals().ScrollSmoother,h=u&&u.get(),f=or&&(t.content&&Dn(t.content)||h&&t.content!==!1&&!h.smooth()&&h.content()),d=Tr(c,Qe),g=Tr(c,Pn),_=1,p=(Ye.isTouch&&ae.visualViewport?ae.visualViewport.scale*ae.visualViewport.width:ae.outerWidth)/ae.innerWidth,m=0,y=yn(i)?function(){return i(a)}:function(){return i||2.8},x,M,E=ng(c,t.type,!0,s),A=function(){return M=!1},T=bi,P=bi,N=function(){l=Pi(c,Qe),P=ia(or?1:0,l),n&&(T=ia(0,Pi(c,Pn))),x=es},v=function(){f._gsap.y=Vo(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},w=function(){if(M){requestAnimationFrame(A);var W=Vo(a.deltaY/2),at=P(d.v-W);if(f&&at!==d.v+d.offset){d.offset=at-d.v;var L=Vo((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",d.cacheID=le.cache,$i()}return!0}d.offset&&v(),M=!0},I,O,z,q,B=function(){N(),I.isActive()&&I.vars.scrollY>l&&(d()>l?I.progress(1)&&d(l):I.resetTo("scrollY",l))};return f&&Ot.set(f,{y:"+=0"}),t.ignoreCheck=function(X){return or&&X.type==="touchmove"&&w()||_>1.05&&X.type!=="touchstart"||a.isGesturing||X.touches&&X.touches.length>1},t.onPress=function(){M=!1;var X=_;_=Vo((ae.visualViewport&&ae.visualViewport.scale||1)/p),I.pause(),X!==_&&yu(c,_>1.01?!0:n?!1:"x"),O=g(),z=d(),N(),x=es},t.onRelease=t.onGestureStart=function(X,W){if(d.offset&&v(),!W)q.restart(!0);else{le.cache++;var at=y(),L,ht;n&&(L=g(),ht=L+at*.05*-X.velocityX/.227,at*=Rp(g,L,ht,Pi(c,Pn)),I.vars.scrollX=T(ht)),L=d(),ht=L+at*.05*-X.velocityY/.227,at*=Rp(d,L,ht,Pi(c,Qe)),I.vars.scrollY=P(ht),I.invalidate().duration(at).play(.01),(or&&I.vars.scrollY>=l||L>=l-1)&&Ot.to({},{onUpdate:B,duration:at})}o&&o(X)},t.onWheel=function(){I._ts&&I.pause(),xn()-m>1e3&&(x=0,m=xn())},t.onChange=function(X,W,at,L,ht){if(es!==x&&N(),W&&n&&g(T(L[2]===W?O+(X.startX-X.x):g()+W-L[1])),at){d.offset&&v();var Ft=ht[2]===at,mt=Ft?z+X.startY-X.y:d()+at-ht[1],V=P(mt);Ft&&mt!==V&&(z+=V-mt),d(V)}(at||W)&&$i()},t.onEnable=function(){yu(c,n?!1:"x"),ce.addEventListener("refresh",B),an(ae,"resize",B),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),E.enable()},t.onDisable=function(){yu(c,!0),on(ae,"resize",B),ce.removeEventListener("refresh",B),E.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ye(t),a.iOS=or,or&&!d()&&d(1),or&&Ot.ticker.add(bi),q=a._dc,I=Ot.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:eg(d,d(),function(){return I.pause()})},onUpdate:$i,onComplete:q.vars.onComplete}),a};ce.sort=function(r){if(yn(r))return oe.sort(r);var t=ae.pageYOffset||0;return ce.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ae.innerHeight}),oe.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ce.observe=function(r){return new Ye(r)};ce.normalizeScroll=function(r){if(typeof r>"u")return An;if(r===!0&&An)return An.enable();if(r===!1){An&&An.kill(),An=r;return}var t=r instanceof Ye?r:Yw(r);return An&&An.target===t.target&&An.kill(),rs(t.target)&&(An=t),t};ce.core={_getVelocityProp:Dh,_inputObserver:ng,_scrollers:le,_proxies:Di,bridge:{ss:function(){di||os("scrollStart"),di=xn()},ref:function(){return vn}}};W0()&&Ot.registerPlugin(ce);const ig={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Mo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qw=new nf(-1,1,1,-1,0,1);class $w extends Fe{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}}const Kw=new $w;class Nf{constructor(t){this._mesh=new Gt(Kw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kh extends Mo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pa.clone(t.uniforms),this.material=new Xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Nf(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Dp extends Mo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Zw extends Mo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Jw{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ft);this._width=n.width,this._height=n.height,e=new Si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kh(ig),this.copyPass.material.blending=Yi,this.clock=new Om}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dp!==void 0&&(o instanceof Dp?n=!0:o instanceof Zw&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jw extends Mo{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Qw={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class go extends Mo{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new Kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Si(s,o,{type:qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Si(s,o,{type:qi});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Si(s,o,{type:qi});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Qw;this.highPassUniforms=pa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ft(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=ig;this.copyUniforms=pa.clone(u.uniforms),this.blendMaterial=new Xe({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Kt,this.oldClearAlpha=1,this.basic=new La,this.fsQuad=new Nf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ft(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=go.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=go.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}go.BlurDirectionX=new ft(1,0);go.BlurDirectionY=new ft(0,1);const tT={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class eT extends Mo{constructor(){super();const t=tT;this.uniforms=pa.clone(t.uniforms),this.material=new e1({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Nf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$p&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nT extends Sm{constructor(){super();const t=new Ln;t.deleteAttribute("uv");const e=new Le({side:dn}),n=new Le,i=new xa(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Gt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Gt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Gt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Gt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Gt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new Gt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new Gt(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const f=new Gt(t,Os(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Gt(t,Os(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Gt(t,Os(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Gt(t,Os(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new Gt(t,Os(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Gt(t,Os(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Os(r){const t=new La;return t.color.setScalar(r),t}const Ip={high:{level:"high",particles:58e3,tiers:15,sprigsPerTier:46,lights:330,balls:27,bloom:!0,shadows:!0,dpr:2,snow:1500,dust:2200},med:{level:"med",particles:3e4,tiers:13,sprigsPerTier:28,lights:210,balls:18,bloom:!0,shadows:!0,dpr:1.8,snow:900,dust:1200},low:{level:"low",particles:16e3,tiers:11,sprigsPerTier:18,lights:130,balls:12,bloom:!1,shadows:!1,dpr:1.5,snow:600,dust:800}};function iT(){const r=Math.min(window.innerWidth,window.innerHeight),t=window.devicePixelRatio||1,e=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4,i=matchMedia("(hover: none)").matches;let s="high";r<520||i?s=e>=8&&n>=6&&r>=400?"med":"low":(e<8||n<4)&&(s="med"),r<380&&(s="low");const o=new URLSearchParams(location.search).get("q");o&&Ip[o]&&(s=o);const a={...Ip[s]};return a.dpr=Math.min(t,a.dpr),a}const rT=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,sT=`
varying vec3 vDir;
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uBottom;
uniform vec3 uGlow;
void main() {
  float h = vDir.y * 0.5 + 0.5;
  vec3 col = mix(uBottom, uMid, smoothstep(0.0, 0.52, h));
  col = mix(col, uTop, smoothstep(0.5, 1.0, h));

  // 地平线暖光
  float glow = pow(max(0.0, 1.0 - abs(vDir.y) * 2.6), 3.0);
  float side = 0.55 + 0.45 * sin(atan(vDir.z, vDir.x) * 1.0 + 1.2);
  col += uGlow * glow * side * 0.85;

  // 极轻的云带
  float band = sin(vDir.y * 9.0 + vDir.x * 2.2) * 0.5 + 0.5;
  col += vec3(0.02, 0.028, 0.026) * band * smoothstep(0.2, 0.8, h);

  gl_FragColor = vec4(col, 1.0);
}
`,oT={uniforms:{tDiffuse:{value:null},uAmount:{value:0},uCenter:{value:new ft(.5,.5)},uRadius:{value:.26},uAspect:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAmount;
    uniform vec2 uCenter;
    uniform float uRadius;
    uniform float uAspect;
    varying vec2 vUv;

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uAmount < 0.004) { gl_FragColor = base; return; }

      vec2 d = (vUv - uCenter) * vec2(uAspect, 1.0);
      float dist = length(d);
      float mask = smoothstep(uRadius, uRadius * 1.85, dist) * uAmount;
      if (mask < 0.004) { gl_FragColor = base; return; }

      vec3 acc = vec3(0.0);
      float r = 0.014 * mask;
      for (int i = 0; i < 12; i++) {
        float a = float(i) * 0.5236;
        float rad = r * (0.55 + 0.45 * mod(float(i), 3.0) / 2.0);
        acc += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * rad).rgb;
      }
      acc /= 12.0;
      gl_FragColor = vec4(mix(base.rgb, acc, mask), base.a);
    }
  `},aT={uniforms:{tDiffuse:{value:null},uAmount:{value:.85},uRes:{value:new ft(1440,900)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAmount;
    uniform vec2 uRes;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float d = distance(vUv, vec2(0.5));
      float v = smoothstep(0.82, 0.22, d);
      c.rgb *= mix(1.0, v, uAmount * 0.42);
      // 轻微暖调
      c.rgb = mix(c.rgb, c.rgb * vec3(1.03, 1.0, 0.96), 0.6);
      gl_FragColor = c;
    }
  `};function lT(r,t){const e=new _S({canvas:r,antialias:t.level!=="low",powerPreference:"high-performance",stencil:!1});e.setPixelRatio(t.dpr),e.setSize(window.innerWidth,window.innerHeight),e.outputColorSpace=tn,e.toneMapping=Wh,e.toneMappingExposure=1.05,e.shadowMap.enabled=!!t.shadows,e.shadowMap.type=Hp;const n=new Sm;n.fog=new sf(727575,.0138);const i=new $n(38,window.innerWidth/window.innerHeight,.1,260);i.position.set(0,3.2,18);const s=new hh(e),o=s.fromScene(new nT,.06);n.environment=o.texture,n.environmentIntensity=.95;const a=new Xe({uniforms:{uTop:{value:new Kt(397593)},uMid:{value:new Kt(796192)},uBottom:{value:new Kt(1454378)},uGlow:{value:new Kt(2761492)}},vertexShader:rT,fragmentShader:sT,side:dn,depthWrite:!1,fog:!1}),l=new Gt(new Da(120,32,24),a);l.renderOrder=-1,n.add(l);const c=new r1(10138820,923410,.34);n.add(c);const u=new au(16764828,1.7);if(u.position.set(6.5,11,7.5),u.castShadow=!!t.shadows,t.shadows){const E=t.level==="low"?512:1024;u.shadow.mapSize.set(E,E),u.shadow.camera.near=1,u.shadow.camera.far=42,u.shadow.camera.left=-9,u.shadow.camera.right=9,u.shadow.camera.top=12,u.shadow.camera.bottom=-6,u.shadow.bias=-.0011,u.shadow.radius=4}n.add(u);const h=new au(10470632,.78);h.position.set(-8.5,6.5,-7.5),n.add(h);const f=new au(16769979,.26);f.position.set(-4,-1.5,8),n.add(f);const d=new xa(16758903,16,16,2);d.position.set(.6,.4,2.6),n.add(d);const g=new xa(16762767,6,9,2);g.position.set(0,-3.2,3.4),n.add(g),n.add(new a1(1055254,.9));const _=new Jw(e);_.setPixelRatio(t.dpr),_.setSize(window.innerWidth,window.innerHeight);const p=new jw(n,i);_.addPass(p);let m=null;t.bloom&&(m=new go(new ft(window.innerWidth,window.innerHeight),.42,.85,.82),_.addPass(m));const y=new kh(oT);y.enabled=!1,_.addPass(y);const x=new kh(aT);x.uniforms.uRes.value.set(window.innerWidth,window.innerHeight),_.addPass(x),_.addPass(new eT);function M(){const E=window.innerWidth,A=window.innerHeight;i.aspect=E/A,y.uniforms.uAspect.value=Math.max(E/A,.4),x.uniforms.uRes.value.set(E,A),i.updateProjectionMatrix(),e.setSize(E,A),_.setSize(E,A),m&&m.setSize(E,A)}return{renderer:e,scene:n,camera:i,composer:_,bloom:m,focusPass:y,quality:t,key:u,hemi:c,warmCore:d,giftPool:g,render(){_.render()},capture(){return _.render(),e.domElement.toDataURL("image/png")},resize:M,dispose(){o.dispose(),s.dispose(),l.geometry.dispose(),a.dispose(),_.passes.forEach(E=>E.dispose?.()),e.dispose()}}}const ge={BASE_Y:-4,HEIGHT:9,R0:3.15},Su=ge.BASE_Y+ge.HEIGHT+.42,rg=12;function cT(r){const t=Math.pow(1-r,.94),e=r*rg%1;return ge.R0*t*(.85+.2*Math.sin(e*Math.PI))}function uT(r){const t=1-Math.pow(Math.random(),.55),e=ge.BASE_Y+t*ge.HEIGHT*.99,n=cT(t);let i,s,o=0;if(Math.random()<.22)i=Math.random()*Math.PI*2*2.4+t*6,s=n*(.95+Math.random()*.1);else{const l=Math.floor(t*rg),c=Math.max(6,Math.round(5+n*3));i=Math.floor(Math.random()*c)/c*Math.PI*2+l*.7+(Math.random()-.5)*.7,s=n*(.32+.68*Math.pow(Math.random(),.5)),o=(Math.random()-.5)*.45}const a=s/Math.max(n,.001)*.3*(1-t*.4);return r.x=Math.cos(i)*s,r.y=e-a+o,r.z=Math.sin(i)*s,t}function hT(r){const i=[];for(let u=0;u<5*2;u++){const h=-Math.PI/2+u*Math.PI/5,f=u%2===0?.98:.4;i.push([Math.cos(h)*f,Math.sin(h)*f])}const s=Math.floor(Math.random()*i.length),o=i[s],a=i[(s+1)%i.length],l=Math.random(),c=.045;return r.x=o[0]+(a[0]-o[0])*l+(Math.random()-.5)*c,r.y=o[1]+(a[1]-o[1])*l+(Math.random()-.5)*c,r.z=(Math.random()-.5)*.14,r}const Up=[{c:[1,.82,.5],w:.3},{c:[1,.95,.86],w:.26},{c:[.72,.86,.98],w:.14},{c:[.56,.84,.66],w:.16},{c:[.98,.72,.62],w:.14}];function fT(r){let t=Math.random(),e=Up[0];for(const i of Up)if(t-=i.w,t<=0){e=i;break}const n=.86+Math.random()*.3;r[0]=e.c[0]*n,r[1]=e.c[1]*n,r[2]=e.c[2]*n}const dT=`
attribute vec3 aStart;
attribute vec3 aTarget;
attribute vec3 aCtrl;
attribute vec4 aSeed;
attribute vec3 aColor;
attribute float aSize;
attribute vec3 aWob;

uniform float uTime;
uniform float uProgress;
uniform float uBurst;
uniform float uWave;
uniform float uPixelRatio;
uniform float uSizeScale;
uniform float uStarY;
uniform float uBottomY;
uniform float uProj;

varying vec3 vColor;
varying float vAlpha;

float easeInOutCubic(float x) {
  return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
}

mat2 rot(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  float t = clamp((uProgress - aSeed.x) / max(aSeed.y, 0.0001), 0.0, 1.0);
  float e = easeInOutCubic(t);

  vec3 a = aStart;
  vec3 b = aTarget;
  vec3 c = mix(a, b, 0.52) + aCtrl;
  vec3 p = (1.0 - e) * (1.0 - e) * a + 2.0 * (1.0 - e) * e * c + e * e * b;

  float ang = aSeed.z * (1.0 - e) * (1.0 - e);
  p.xz = rot(ang) * p.xz;

  // 散开状态
  p += aWob * uBurst * (7.0 + aSeed.w * 6.0);

  // 稳定后的轻柔呼吸
  float breathe = e * (0.05 + 0.045 * aSeed.w);
  p += aWob * sin(uTime * (0.55 + aSeed.w * 0.9) + aSeed.x * 6.2831) * breathe;

  // 汇聚之前的自由漂浮
  float idle = 1.0 - e;
  p += aWob * sin(uTime * (0.28 + aSeed.w * 0.35) + aSeed.w * 30.0) * 0.6 * idle;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float depth = max(-mv.z, 0.001);
  float size = aSize * uSizeScale * uPixelRatio;
  gl_PointSize = clamp(size * (uProj / depth), 0.6, 9.0);

  float travel = sin(e * 3.14159);
  float twinkle = 0.7 + 0.3 * sin(uTime * 1.35 + aSeed.w * 43.0);

  float waveBoost = 0.0;
  if (uWave > 0.0001) {
    float d = clamp((uStarY - p.y) / max(uStarY - uBottomY, 0.001), 0.0, 1.0);
    float band = smoothstep(0.13, 0.0, abs(uWave - d));
    waveBoost = band;
  }

  vColor = aColor * (0.72 + 0.6 * travel) * (0.66 + 0.34 * twinkle) + aColor * waveBoost * 1.6;
  vAlpha = (0.34 + 0.66 * e) * (0.6 + 0.4 * twinkle) + waveBoost * 0.35;
  vAlpha *= 1.0 - 0.42 * clamp(uBurst, 0.0, 1.0);
  vAlpha *= smoothstep(2.5, 9.0, depth);
}
`,pT=`
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.0, d);
  float glow = pow(core, 2.4);
  vec3 col = vColor * (0.6 + 1.05 * glow);
  float a = clamp(glow * vAlpha, 0.0, 1.0);
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}
`;function mT({count:r=48e3}={}){const t=Math.max(420,Math.round(r*.035)),e=r,n=new Fe,i=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e*4),l=new Float32Array(e*3),c=new Float32Array(e),u=new Float32Array(e*3),h=new D,f=[0,0,0];for(let p=0;p<e;p++){const m=p>=e-t,y=Math.random()*Math.PI*2,x=Math.acos(2*Math.random()-1),M=19+Math.pow(Math.random(),.7)*30;i[p*3]=Math.sin(x)*Math.cos(y)*M,i[p*3+1]=Math.cos(x)*M*.62+1.2,i[p*3+2]=Math.sin(x)*Math.sin(y)*M;let E=.5;m?(hT(h),s[p*3]=h.x,s[p*3+1]=h.y+Su,s[p*3+2]=h.z):(E=uT(h),s[p*3]=h.x,s[p*3+1]=h.y,s[p*3+2]=h.z);const A=Math.random()*Math.PI*2,T=2.6+Math.random()*8.5;o[p*3]=Math.cos(A)*T,o[p*3+1]=(Math.random()-.35)*T*.9,o[p*3+2]=Math.sin(A)*T;const P=Math.random();let N,v;if(m?(N=.905+P*.06,v=.09+Math.random()*.06):(N=.02+E*.6+Math.random()*.09,v=.24+Math.random()*.26),a[p*4]=N,a[p*4+1]=v,a[p*4+2]=(Math.random()-.5)*3.4,a[p*4+3]=P,m){const q=.9+Math.random()*.5;l[p*3]=1*q,l[p*3+1]=.86*q,l[p*3+2]=.6*q,c[p]=1+Math.random()*1.5}else fT(f),l[p*3]=f[0],l[p*3+1]=f[1],l[p*3+2]=f[2],c[p]=.55+Math.pow(Math.random(),1.6)*2.1;const w=Math.random()*2-1,I=Math.random()*2-1,O=Math.random()*2-1,z=Math.hypot(w,I,O)||1;u[p*3]=w/z,u[p*3+1]=I/z,u[p*3+2]=O/z}n.setAttribute("position",new ue(new Float32Array(e*3),3)),n.setAttribute("aStart",new ue(i,3)),n.setAttribute("aTarget",new ue(s,3)),n.setAttribute("aCtrl",new ue(o,3)),n.setAttribute("aSeed",new ue(a,4)),n.setAttribute("aColor",new ue(l,3)),n.setAttribute("aSize",new ue(c,1)),n.setAttribute("aWob",new ue(u,3));const d={uTime:{value:0},uProgress:{value:0},uBurst:{value:0},uWave:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uSizeScale:{value:1},uStarY:{value:Su},uBottomY:{value:ge.BASE_Y-.5},uProj:{value:34*(window.devicePixelRatio>1.5?1:1.15)}},g=new Xe({uniforms:d,vertexShader:dT,fragmentShader:pT,transparent:!0,depthWrite:!1,blending:Jn}),_=new xo(n,g);return _.frustumCulled=!1,_.renderOrder=3,{points:_,material:g,uniforms:d,starY:Su,setProgress(p){d.uProgress.value=p},setBurst(p){d.uBurst.value=p},update(p){d.uTime.value=p},dispose(){n.dispose(),g.dispose()}}}const gT=`
attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;

uniform float uTime;
uniform float uPixelRatio;
uniform float uOpacity;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.13 + aPhase * 6.0) * 1.4;
  p.y += cos(uTime * 0.1 + aPhase * 9.0) * 0.9;
  p.z += cos(uTime * 0.11 + aPhase * 4.0) * 1.2;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uPixelRatio * (60.0 / max(-mv.z, 0.1)), 0.6, 9.0);

  float tw = 0.45 + 0.55 * sin(uTime * 0.7 + aPhase * 21.0);
  vColor = aColor;
  vAlpha = uOpacity * (0.16 + 0.34 * tw) * smoothstep(3.0, 10.0, -mv.z);
}
`,_T=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vAlpha;
  gl_FragColor = vec4(vColor, a);
}
`;function vT({count:r=2200}={}){const t=new Fe,e=new Float32Array(r*3),n=new Float32Array(r),i=new Float32Array(r),s=new Float32Array(r*3);for(let c=0;c<r;c++){const u=8+Math.pow(Math.random(),.6)*40,h=Math.random()*Math.PI*2;e[c*3]=Math.cos(h)*u*(.6+Math.random()*.8),e[c*3+1]=(Math.random()-.34)*26,e[c*3+2]=Math.sin(h)*u,n[c]=.6+Math.random()*2.2,i[c]=Math.random();const f=Math.random();s[c*3]=.85+f*.15,s[c*3+1]=.84+f*.1,s[c*3+2]=.78+(1-f)*.2}t.setAttribute("position",new ue(e,3)),t.setAttribute("aSize",new ue(n,1)),t.setAttribute("aPhase",new ue(i,1)),t.setAttribute("aColor",new ue(s,3));const o={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uOpacity:{value:1}},a=new Xe({uniforms:o,vertexShader:gT,fragmentShader:_T,transparent:!0,depthWrite:!1,blending:Jn}),l=new xo(t,a);return l.frustumCulled=!1,l.renderOrder=2,{points:l,uniforms:o,update(c){o.uTime.value=c},dispose(){t.dispose(),a.dispose()}}}const hs=(r,t)=>{const e=document.createElement("canvas");return e.width=r,e.height=t,e};function xT(r=256){const t=hs(r,r),e=t.getContext("2d"),n=r,i=r,s=n*.04,o=i*.52,a=n*.98,l=i*.46,c=e.createLinearGradient(s,0,a,0);c.addColorStop(0,"rgba(26,44,33,1)"),c.addColorStop(1,"rgba(58,88,63,0.95)"),e.strokeStyle=c,e.lineWidth=Math.max(1.4,n*.012),e.lineCap="round",e.beginPath(),e.moveTo(s,o),e.quadraticCurveTo(n*.5,i*.44,a,l),e.stroke();const u=110;for(let f=0;f<u;f++){const d=f/u,g=s+(a-s)*d,_=o+(l-o)*d-Math.sin(d*Math.PI)*i*.06,p=(1-d*.82)*i*.42*(.65+Math.random()*.5),m=f%2===0?1:-1;for(let y=0;y<2;y++){const x=(-.95+Math.random()*.5)*m+(m>0?-.35:.35),M=Math.cos(x)*p*(y===0?1:.62),E=Math.sin(x)*p*(y===0?1:.62),A=.55+Math.random()*.45;e.strokeStyle=`rgba(${Math.round(30+40*A)},${Math.round(66+58*A)},${Math.round(46+26*A)},0.96)`,e.lineWidth=Math.max(.8,n*.0065),e.beginPath(),e.moveTo(g,_),e.lineTo(g+M,_+E),e.stroke()}}const h=new ji(t);return h.colorSpace=tn,h.anisotropy=4,h}function MT(r=256){const t=hs(r,r),e=t.getContext("2d"),n=e.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.42,"rgba(0,0,0,0.32)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,r,r),new ji(t)}function Np(r=512,t=[244,236,219]){const e=hs(r,r),n=e.getContext("2d");n.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,n.fillRect(0,0,r,r);for(let s=0;s<26e3;s++){const o=Math.random()*.055;n.fillStyle=Math.random()>.5?`rgba(90,72,44,${o})`:`rgba(255,255,255,${o})`,n.fillRect(Math.random()*r,Math.random()*r,1.4,1.4)}for(let s=0;s<90;s++){n.strokeStyle=`rgba(120,98,62,${.02+Math.random()*.03})`,n.lineWidth=.7,n.beginPath();const o=Math.random()*r;n.moveTo(0,o),n.bezierCurveTo(r*.3,o+6,r*.6,o-6,r,o+2),n.stroke()}const i=new ji(e);return i.colorSpace=tn,i}function yT(r=512){const t=hs(r,r),e=t.getContext("2d"),n=e.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);n.addColorStop(0,"#f2f4f0"),n.addColorStop(.5,"#d9e0dc"),n.addColorStop(1,"#9fada8"),e.fillStyle=n,e.fillRect(0,0,r,r);for(let s=0;s<12e3;s++){const o=Math.random()*.09;e.fillStyle=Math.random()>.45?`rgba(255,255,255,${o})`:`rgba(120,140,138,${o})`,e.fillRect(Math.random()*r,Math.random()*r,2,2)}const i=new ji(t);return i.colorSpace=tn,i}function ST(r=256){const t=hs(r,r),e=t.getContext("2d"),n=r/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255,250,230,0.95)"),i.addColorStop(.16,"rgba(255,238,198,0.5)"),i.addColorStop(.5,"rgba(240,205,140,0.1)"),i.addColorStop(1,"rgba(240,205,140,0)"),e.fillStyle=i,e.fillRect(0,0,r,r),e.globalCompositeOperation="lighter",e.translate(n,n);for(let o=0;o<4;o++){e.rotate(Math.PI/2);const a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(255,245,220,0.55)"),a.addColorStop(1,"rgba(255,245,220,0)"),e.fillStyle=a,e.beginPath(),e.moveTo(0,-r*.012),e.lineTo(n,0),e.lineTo(0,r*.012),e.closePath(),e.fill()}const s=new ji(t);return s.colorSpace=tn,s}function Gh(r=256,t=.35,e=3.2){const n=hs(r,r),i=n.getContext("2d"),s=i.createImageData(r,r),o=Math.max(4,Math.round(r/22)),a=(h,f)=>{const d=Math.sin(h*127.1+f*311.7+e)*43758.5453;return d-Math.floor(d)},l=(h,f)=>{const d=Math.floor(h),g=Math.floor(f),_=h-d,p=f-g,m=_*_*(3-2*_),y=p*p*(3-2*p),x=a(d,g),M=a(d+1,g),E=a(d,g+1),A=a(d+1,g+1);return(x*(1-m)+M*m)*(1-y)+(E*(1-m)+A*m)*y},c=new Float32Array(r*r);for(let h=0;h<r;h++)for(let f=0;f<r;f++){const d=l(f/r*o,h/r*o)*.6+l(f/r*o*2.7,h/r*o*2.7)*.3+l(f/r*o*6.1,h/r*o*6.1)*.1;c[h*r+f]=d}for(let h=0;h<r;h++)for(let f=0;f<r;f++){const d=c[h*r+(f-1+r)%r],g=c[h*r+(f+1)%r],_=c[(h-1+r)%r*r+f],p=c[(h+1)%r*r+f];let m=(d-g)*t,y=(_-p)*t,x=1;const M=Math.hypot(m,y,x)||1;m/=M,y/=M,x/=M;const E=(h*r+f)*4;s.data[E]=Math.round((m*.5+.5)*255),s.data[E+1]=Math.round((y*.5+.5)*255),s.data[E+2]=Math.round((x*.5+.5)*255),s.data[E+3]=255}i.putImageData(s,0,0);const u=new ji(n);return u.wrapS=u.wrapT=ua,u}function Op(r=256,t=.8,e=.12,n=4){const i=hs(r,r),s=i.getContext("2d"),o=s.createImageData(r,r);for(let l=0;l<r;l++)for(let c=0;c<r;c++){const u=Math.sin(c*.09*n+Math.sin(l*.05*n)*1.7)*.5+Math.sin(l*.11*n)*.5,h=t+u*e,f=(l*r+c)*4,d=Math.max(0,Math.min(255,Math.round(h*255)));o.data[f]=d,o.data[f+1]=d,o.data[f+2]=d,o.data[f+3]=255}s.putImageData(o,0,0);const a=new ji(i);return a.wrapS=a.wrapT=ua,a}function Fp(r,t,e){return r.onBeforeCompile=n=>{n.uniforms.uReveal=t,n.uniforms.uTime=e||{value:0},n.vertexShader=`uniform float uReveal;
uniform float uTime;
varying float vRevealY;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed.x += sin(uTime * 0.55 + transformed.y * 0.45 + transformed.z * 0.35) * 0.013;
        transformed.z += cos(uTime * 0.48 + transformed.y * 0.38) * 0.010;
        #ifdef USE_INSTANCING
          vRevealY = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).y;
        #else
          vRevealY = (modelMatrix * vec4(transformed, 1.0)).y;
        #endif`),n.fragmentShader=`uniform float uReveal;
varying float vRevealY;
`+n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if (vRevealY > uReveal) discard;`)},r.customProgramCacheKey=()=>"reveal",r.needsUpdate=!0,r}const wT=12;function bl(r){const t=Math.pow(1-r,.94),e=r*wT%1;return ge.R0*t*(.85+.2*Math.sin(e*Math.PI))}function Bp(r=1,t=.42){const e=new lo;for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,s=n%2===0?r:t,o=Math.cos(i)*s,a=Math.sin(i)*s;n===0?e.moveTo(o,a):e.lineTo(o,a)}return e.closePath(),e}function TT({quality:r,manager:t,photos:e=[]}){const n=new cn,i={value:-60},s=[],o=new Le({color:14268792,metalness:1,roughness:.28,envMapIntensity:1.6}),a=new Le({color:11766090,metalness:1,roughness:.46,envMapIntensity:1.25}),l=new Le({color:7152692,metalness:.25,roughness:.4,envMapIntensity:.8}),c=new Jo({color:15003382,metalness:0,roughness:.05,transparent:!0,opacity:.46,clearcoat:1,clearcoatRoughness:.04,iridescence:.35,iridescenceIOR:1.32,envMapIntensity:2.8,depthWrite:!1});s.push(o,a,l,c);const u=xT(256),h=Gh(256,.55,4.5);h.repeat.set(2.2,2.2);const f=Op(256,.88,.09,3.5);f.repeat.set(2,2);const d=new Le({color:11059370,map:u,normalMap:h,normalScale:new ft(.4,.4),roughnessMap:f,alphaTest:.42,side:In,roughness:.92,metalness:0,emissive:529935,emissiveIntensity:.5}),g={value:0};Fp(d,i,g),s.push(d,u,h,f);const _=new Mr(1,1);_.translate(.5,0,0),s.push(_);const p=r.tiers,m=r.sprigsPerTier,y=p*m,x=new tu(_,d,y);x.instanceMatrix.setUsage(Gg),x.renderOrder=1;const M=new _e,E=new as,A=new wi,T=new D,P=new D;let N=0;for(let K=0;K<p;K++){const yt=K/(p-1),xt=ge.BASE_Y+.45+yt*(ge.HEIGHT-.9),te=bl(yt);for(let qt=0;qt<m;qt++){const Rt=qt/m*Math.PI*2+K*2.1+Math.random()*.5,Dt=te*(.22+.78*Math.pow(Math.random(),.62));T.set(Math.cos(Rt)*Dt,xt+(Math.random()-.5)*.3-Dt/Math.max(te,.01)*.22,Math.sin(Rt)*Dt);const jt=(.85+Math.random()*.95)*(.45+.75*(te/ge.R0)),Mt=jt*(.42+Math.random()*.2);P.set(jt,Mt,1),A.set(-.55+Math.random()*1.1,-Rt+(Math.random()-.5)*.9,Math.random()*Math.PI*2),E.setFromEuler(A),M.compose(T,E,P),x.setMatrixAt(N++,M)}}x.count=N,x.instanceMatrix.needsUpdate=!0,n.add(x);const v=new ao(.13,.3,ge.HEIGHT*.92,10,1),w=new Le({color:2760470,roughness:.95,metalness:0});Fp(w,i,{value:0});const I=new Gt(v,w);I.position.y=ge.BASE_Y+ge.HEIGHT*.42,I.castShadow=!0,n.add(I),s.push(v,w);const O=r.lights,z=new Float32Array(O*3),q=new Float32Array(O*3),B=new Float32Array(O),X=new Float32Array(O),W=[],at=6.2;for(let K=0;K<O;K++){const yt=K/(O-1),xt=ge.BASE_Y+.5+yt*(ge.HEIGHT-1.15),te=(xt-ge.BASE_Y)/ge.HEIGHT,qt=bl(te)*1.03+.06,Rt=yt*Math.PI*2*at,Dt=Math.cos(Rt)*qt,jt=Math.sin(Rt)*qt;z[K*3]=Dt,z[K*3+1]=xt-Math.sin(yt*Math.PI*at)*.02,z[K*3+2]=jt,W.push(new D(Dt,xt,jt));const Mt=Math.random();let kt;Mt<.58?kt=[1,.86,.62]:Mt<.86?kt=[1,.97,.9]:kt=[1,.42,.36],q[K*3]=kt[0],q[K*3+1]=kt[1],q[K*3+2]=kt[2],B[K]=Math.random()*Math.PI*2,X[K]=yt}const L=new Fe;L.setAttribute("position",new ue(z,3)),L.setAttribute("aColor",new ue(q,3)),L.setAttribute("aPhase",new ue(B,1)),L.setAttribute("aT",new ue(X,1));const ht={uTime:{value:0},uCascade:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},Ft=new Xe({uniforms:ht,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
      attribute vec3 aColor;
      attribute float aPhase;
      attribute float aT;
      uniform float uTime;
      uniform float uCascade;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((34.0 * uPixelRatio) / max(-mv.z, 0.2), 2.0, 24.0);

        float on = smoothstep(aT - 0.12, aT + 0.02, uCascade);
        float breathe = 0.55 + 0.45 * sin(uTime * 1.6 + aPhase);
        float wave = 0.75 + 0.25 * sin(uTime * 0.9 + aT * 9.0 + aPhase * 2.0);
        float flow = 0.6 + 0.4 * sin(uTime * 2.4 - aT * 22.0);
        vAlpha = on * (0.35 + 0.65 * breathe) * (0.7 + 0.3 * flow) * wave;
        vColor = aColor * (0.9 + 0.9 * on);
        vAlpha *= 0.9;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.08, d);
        float halo = pow(smoothstep(0.5, 0.0, d), 2.2);
        vec3 col = vColor * (0.8 + core * 1.5);
        gl_FragColor = vec4(col, clamp((core + halo * 0.55) * vAlpha, 0.0, 1.0));
      }
    `}),mt=new xo(L,Ft);mt.frustumCulled=!1,mt.renderOrder=4,n.add(mt);const V=new Fe().setFromPoints(W),Q=new Tm({color:4866869,transparent:!0,opacity:.45}),_t=new yS(V,Q);n.add(_t),s.push(L,Ft,V,Q);const ct=new Da(.15,18,14),wt=new va(Bp(.16,.068),{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:1});wt.center(),s.push(ct,wt);const Et=[],zt=(K,yt=0)=>{const xt=ge.BASE_Y+.6+K*(ge.HEIGHT-1.3),te=(xt-ge.BASE_Y)/ge.HEIGHT,qt=bl(te)*1.02,Rt=yt+K*9;return new D(Math.cos(Rt)*qt,xt,Math.sin(Rt)*qt)},Bt=[{mat:o,n:r.balls,u:[.06,.95]},{mat:l,n:Math.round(r.balls*.4),u:[.02,.9]},{mat:c,n:Math.round(r.balls*.32),u:[.1,.92]}];for(const K of Bt){const yt=new tu(ct,K.mat,K.n);for(let xt=0;xt<K.n;xt++){const te=K.u[0]+Math.random()*(K.u[1]-K.u[0]),qt=zt(te,Math.random()*Math.PI*2),Rt=.85+Math.random()*.75;M.compose(qt,E.identity(),P.set(Rt,Rt,Rt)),yt.setMatrixAt(xt,M),Et.push({mesh:yt,i:xt,scale:Rt})}yt.instanceMatrix.needsUpdate=!0,yt.castShadow=!1,n.add(yt)}const tt=new tu(wt,a,Math.round(r.balls*.5));for(let K=0;K<tt.count;K++){const yt=zt(.12+Math.random()*.8,Math.random()*Math.PI*2);A.set(Math.random()*.6,Math.random()*Math.PI*2,Math.random()*.6),E.setFromEuler(A),M.compose(yt,E,P.set(1,1,1)),tt.setMatrixAt(K,M)}tt.instanceMatrix.needsUpdate=!0,n.add(tt);const R=new cn;R.position.y=ge.BASE_Y+ge.HEIGHT+.42;const lt=new Le({color:16773327,emissive:16763256,emissiveIntensity:1.35,metalness:1,roughness:.22}),ut=new Gt(new va(Bp(.62,.26),{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),lt);ut.geometry.center(),ut.scale.setScalar(.001),R.add(ut);const st=ST(256),U=new Il(new $o({map:st,transparent:!0,blending:Jn,depthWrite:!1,opacity:0,color:16769710}));U.scale.setScalar(3.4),R.add(U);const Z=new xa(16765850,0,26,2);R.add(Z),n.add(R),s.push(lt,ut.geometry,st);const nt=[],C=new Um(t),S=.62,H=new $r(S,.045,14,64),et=new $r(S-.062,.015,8,56),rt=new ao(S-.012,S-.012,.062,56),j=new qr(S-.062,64),It=new $r(.052,.011,8,24),pt=new Ln(.05,.3,.012);s.push(H,et,rt,j,It,pt);const St=new Le({color:1714980,roughness:.62,metalness:.35,envMapIntensity:.9});s.push(St);const Zt=new Le({color:13215850,roughness:.55,metalness:.6});s.push(Zt);const dt=[{u:.78,a:1.15},{u:.56,a:2.05},{u:.38,a:.62},{u:.18,a:2.55}];e.forEach((K,yt)=>{const xt=dt[yt%dt.length],te=ge.BASE_Y+.6+xt.u*(ge.HEIGHT-1.3),qt=(te-ge.BASE_Y)/ge.HEIGHT,Rt=bl(qt)*1.02+.42,Dt=new cn;Dt.position.set(Math.cos(xt.a)*Rt,te,Math.sin(xt.a)*Rt),Dt.rotation.y=-xt.a+Math.PI/2;const jt=new cn;jt.position.y=-1.04,Dt.add(jt);const Mt=new Gt(pt,Zt);Mt.position.y=S+.34,jt.add(Mt);const kt=new Gt(It,o);kt.position.y=S+.075,jt.add(kt);const Nt=new cn;jt.add(Nt);const $t=C.load(K.ornament);$t.colorSpace=tn,$t.anisotropy=8;const Re=o.clone();Re.emissive=new Kt(0),Re.emissiveIntensity=0,s.push(Re);const ee=new Gt(rt,St);ee.rotation.x=Math.PI/2,ee.position.z=-.005,ee.userData.pick={type:"photo",index:yt},Nt.add(ee);const be=new Le({map:$t,roughness:.42,metalness:.04,envMapIntensity:1.05}),Ue=new Gt(j,be);Ue.position.z=.036,Ue.userData.pick={type:"photo",index:yt},Nt.add(Ue);const Se=new Gt(H,Re);Se.position.z=.012,Se.userData.pick={type:"photo",index:yt},Nt.add(Se);const xe=new Gt(et,a);xe.position.z=.03,Nt.add(xe);const me=new Gt(new qr(S-.05,56),new Jo({color:16777215,transparent:!0,opacity:.07,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1,envMapIntensity:1.6}));me.position.z=.046,Nt.add(me);const Je=new Il(new $o({map:st,transparent:!0,blending:Jn,depthWrite:!1,opacity:0,color:13215850}));Je.scale.setScalar(2.4),Je.position.z=-.12,Nt.add(Je),Nt.scale.setScalar(.001),Dt.userData.pick={type:"photo",index:yt},n.add(Dt),nt.push({pivot:Dt,face:Nt,hang:jt,glow:Je,rimMat:Re,index:yt,tex:$t,photoMat:be,hover:0,baseGlow:.5,radius:S}),s.push(be,$t,et,Je.material,me.geometry,me.material)});const At=yT(512),Ut=Gh(256,.9,2.2);Ut.repeat.set(9,9);const Xt=Op(256,.9,.1,2);Xt.repeat.set(7,7);const Ct=new Le({map:At,normalMap:Ut,normalScale:new ft(.55,.55),roughnessMap:Xt,color:9082772,roughness:.94,metalness:.02,envMapIntensity:.7}),Qt=new qr(46,96,0,Math.PI*2),Yt=Qt.attributes.position;for(let K=0;K<Yt.count;K++){const yt=Yt.getX(K),xt=Yt.getY(K),te=Math.hypot(yt,xt),qt=Math.sin(yt*.35)*Math.cos(xt*.32)*.06+Math.sin(te*.9)*.03;Yt.setZ(K,qt*Math.min(1,te/6))}Qt.computeVertexNormals();const ne=new Gt(Qt,Ct);ne.rotation.x=-Math.PI/2,ne.position.y=ge.BASE_Y-.02,ne.receiveShadow=!0,n.add(ne);const F=MT(256),ot=new La({map:F,transparent:!0,opacity:.62,depthWrite:!1}),J=new Il(new $o({map:st,transparent:!0,blending:Jn,depthWrite:!1,opacity:.16,color:16764826}));J.position.set(0,ge.BASE_Y+.06,0),J.scale.set(17,9,1),n.add(J);const it=new Gt(new Mr(11,11),ot);it.rotation.x=-Math.PI/2,it.position.y=ge.BASE_Y+.005,it.renderOrder=1,n.add(it),s.push(At,Ct,Qt,Ut,Xt,F,ot,it.geometry);let vt=0;return{group:n,foliage:x,reveal:i,starGroup:R,starMesh:ut,starGlow:U,starLight:Z,photoPendants:nt,starY:ge.BASE_Y+ge.HEIGHT+.42,setReveal(K){i.value=K},setCascade(K){ht.uCascade.value=K},popOrnaments(K){const yt=Math.min(1,Math.max(0,K));for(const xt of Et){const te=xt.scale*(.001+yt*.999);xt.mesh.getMatrixAt(xt.i,M),M.decompose(T,E,P),M.compose(T,E,P.set(te,te,te)),xt.mesh.setMatrixAt(xt.i,M)}for(const xt of Et)xt.mesh.instanceMatrix.needsUpdate=!0;tt.scale.setScalar(.82+.18*yt)},showPhotos(K){const yt=Math.max(.001,K);for(const xt of nt)xt.face.scale.setScalar(yt),xt.glow.material.opacity=xt.baseGlow*K},setHover(K){for(const yt of nt)yt.hoverTarget=yt.index===K?1:0},freezePendant(K){for(const yt of nt)yt.frozen=yt.index===K},igniteStar(K){vt=K,ut.scale.setScalar(Math.max(.001,K)),lt.emissiveIntensity=.4+2.2*K,U.material.opacity=.9*K,U.scale.setScalar(2.6+1.6*K),Z.intensity=9*K},update(K,yt){ht.uTime.value=K,g.value=K;for(const xt of nt){xt.frozen?(xt.hang.rotation.z*=.9,xt.hang.rotation.x*=.9):(xt.hang.rotation.z=Math.sin(K*.55+xt.index*1.7)*.038,xt.hang.rotation.x=Math.cos(K*.42+xt.index)*.026);const te=xt.hoverTarget||0;xt.hover+=(te-xt.hover)*Math.min(1,yt*7),xt.rimMat.emissiveIntensity=xt.hover*.85,xt.rimMat.emissive.setRGB(1*xt.hover,.78*xt.hover,.42*xt.hover),xt.glow.material&&(xt.glow.material.opacity=Math.max(xt.glow.material.opacity,xt.baseGlow*.35+xt.hover*.55))}if(vt>.5){const xt=1+Math.sin(K*1.3)*.05;ut.scale.setScalar(vt*xt),U.material.opacity=(.75+Math.sin(K*1.3)*.15)*vt,lt.emissiveIntensity=2.2+Math.sin(K*1.6)*.4}},dispose(){for(const K of s)K.dispose?.();At.dispose(),F.dispose(),n.traverse(K=>{K.geometry&&K.geometry.dispose?.()})}}}const Oo=new D;function si(r,t,e,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Oo.copy(t),Oo[n]=0,Oo.normalize();const c=.5*o/(o+a),u=1-Oo.angleTo(r)/l;return Math.sign(Oo[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Vl extends Ln{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new D,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=si(g,l,"z","y",s,n),f[m+1]=1-si(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[m+0]=1-si(g,l,"z","y",s,n),f[m+1]=1-si(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[m+0]=1-si(g,l,"x","z",s,t),f[m+1]=si(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-si(g,l,"x","z",s,t),f[m+1]=1-si(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-si(g,l,"x","y",s,t),f[m+1]=1-si(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[m+0]=si(g,l,"x","y",s,t),f[m+1]=1-si(g,l,"y","x",s,e);break}}}const zp=-4;function bT(r=150,t=16767392){const e=new Fe,n=new Float32Array(r*3),i=new Float32Array(r);for(let l=0;l<r;l++){const c=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);n[l*3]=Math.sin(u)*Math.cos(c)*.7,n[l*3+1]=Math.abs(Math.cos(u))*.9+.5,n[l*3+2]=Math.sin(u)*Math.sin(c)*.7,i[l]=Math.random()}e.setAttribute("position",new ue(new Float32Array(r*3),3)),e.setAttribute("aDir",new ue(n,3)),e.setAttribute("aSeed",new ue(i,1));const s={uT:{value:0},uColor:{value:new Kt(t)},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},o=new Xe({uniforms:s,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
      attribute vec3 aDir;
      attribute float aSeed;
      uniform float uT;
      uniform float uPixelRatio;
      varying float vA;
      void main() {
        float t = clamp(uT, 0.0, 1.0);
        float e = 1.0 - pow(1.0 - t, 2.2);
        vec3 p = aDir * (0.5 + aSeed * 1.6) * (0.2 + e * 2.0);
        p.y -= e * e * (0.4 + aSeed * 0.7);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((15.0 * uPixelRatio * (0.4 + aSeed)) / max(-mv.z, 0.2), 1.0, 13.0);
        vA = pow(1.0 - t, 1.5);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vA;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vA;
        gl_FragColor = vec4(uColor, a);
      }
    `}),a=new xo(e,o);return a.frustumCulled=!1,a.visible=!1,{points:a,uniforms:s,geo:e,mat:o}}function ET(r){const t=new cn,e=new $r(.12,.032,8,20,Math.PI*1.35);for(let s=0;s<2;s++){const o=new Gt(e,r);o.rotation.z=Math.PI/2,o.rotation.y=s===0?.5:-.5,o.position.x=s===0?.1:-.1,o.scale.set(1,1.15,1),t.add(o)}const n=new Gt(new Da(.05,12,10),r);t.add(n);const i=new Gt(new Ln(.26,.018,.05),r);return i.position.set(0,-.015,.045),t.add(i),t}function AT(r=.34,t=.14){const e=new lo;for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,s=n%2===0?r:t,o=Math.cos(i)*s,a=Math.sin(i)*s;n===0?e.moveTo(o,a):e.lineTo(o,a)}return e.closePath(),e}function CT(r,{photos:t,paperTex:e}){const n=new cn;if(n.visible=!1,r==="card"){const i=document.createElement("canvas");i.width=512,i.height=660;const s=i.getContext("2d"),o=s.createLinearGradient(0,0,0,660);o.addColorStop(0,"#fbf5e8"),o.addColorStop(1,"#ece0c8"),s.fillStyle=o,s.fillRect(0,0,512,660),s.strokeStyle="rgba(170,132,74,0.55)",s.lineWidth=1.5,s.strokeRect(26,26,460,608),s.fillStyle="#a3803f",s.font='300 20px "Songti SC", serif',s.textAlign="center",s.letterSpacing="6px",s.fillText("GIFT 01",256,120),s.fillStyle="#2f2a1e",s.font='400 54px "Songti SC", serif',s.fillText("圣诞清欢",256,330),s.strokeStyle="rgba(170,132,74,0.5)",s.beginPath(),s.moveTo(206,380),s.lineTo(306,380),s.stroke();const a=new ji(i);a.colorSpace=tn;const l=new Gt(new Mr(.78,1),new Le({map:a,roughness:.9,metalness:0,side:In}));l.position.y=.5,n.add(l),n.userData.tex=a}if(r==="star"){const i=new va(AT(.32,.13),{depth:.09,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});i.center();const s=new Le({color:16774104,emissive:16763256,emissiveIntensity:1.1,metalness:.9,roughness:.16,envMapIntensity:1.6}),o=new Gt(i,s);o.position.y=.55,n.add(o),n.userData.star=o}if(r==="photo"&&t&&t.length){const i=t[t.length-1],o=new Um().load(i.ornament);o.colorSpace=tn;const a=new Gt(new Vl(.62,.76,.05,2,.02),new Le({color:14268792,metalness:1,roughness:.3})),l=new Gt(new qr(.26,40),new Le({map:o,roughness:.45,metalness:.05}));l.position.z=.028;const c=new cn;c.add(a),c.add(l),c.position.y=.52;const u=new Gt(new Ln(.3,.03,.12),new Le({color:3811868,roughness:.8}));u.position.y=.13,n.add(c),n.add(u),n.userData.tex=o,n.userData.holder=c}return n}function RT({quality:r,manager:t,photos:e,paperTex:n}){const i=new cn,s=[],o=[],a=Gh(256,.32,6.5);a.repeat.set(2,2);const l=h=>{const f={color:h.color,normalMap:a,normalScale:new ft(.22,.22),envMapIntensity:1.05};return h.finish==="velvet"?new Jo({...f,roughness:.88,metalness:0,normalScale:new ft(.12,.12),sheen:1,sheenRoughness:.55,sheenColor:new Kt(h.color).lerp(new Kt(16777215),.32)}):h.finish==="gloss"?new Jo({...f,roughness:.42,metalness:.05,clearcoat:.45,clearcoatRoughness:.3,normalScale:new ft(.14,.14)}):new Le({...f,roughness:.84,metalness:0})},c=[{w:1.06,h:.78,d:1.02,color:8004147,ribbon:14268792,a:.62,r:3.62,open:!0,bow:!0,content:"card",finish:"gloss"},{w:1.3,h:.64,d:.94,color:2048564,ribbon:15129795,a:2.36,r:3.92,open:!0,bow:!0,content:"star",finish:"matte"},{w:.9,h:1.04,d:.88,color:14998210,ribbon:9186108,a:4.18,r:3.74,open:!0,bow:!0,content:"photo",finish:"velvet"},{w:.7,h:.5,d:.7,color:1779252,ribbon:13215850,a:5.5,r:4.35,open:!1,bow:!0,finish:"gloss"},{w:1.12,h:.42,d:.78,color:12160847,ribbon:15919312,a:3.35,r:4.62,open:!1,bow:!1,finish:"matte"},{w:.62,h:.62,d:.62,color:6957884,ribbon:14268792,a:.02,r:4.7,open:!1,bow:!1,finish:"velvet"},{w:.78,h:.58,d:.78,color:2572346,ribbon:14730380,a:1.6,r:4.98,open:!1,bow:!1,finish:"matte"},{w:.56,h:.74,d:.56,color:9198123,ribbon:15260866,a:3.95,r:4.9,open:!1,bow:!0,finish:"gloss"}];let u=0;return c.forEach((h,f)=>{const d=new cn,g=l(h),_=new Jo({color:h.ribbon,roughness:.38,metalness:.08,sheen:.8,sheenRoughness:.38,sheenColor:16777215,envMapIntensity:1.25}),p=new Le({color:new Kt(h.color).multiplyScalar(.32),roughness:.95,metalness:0,side:dn});o.push(g,_,p);const m=new Vl(h.w,h.h,h.d,3,.03),y=new Gt(m,g);y.position.y=h.h/2,y.castShadow=!0,y.receiveShadow=!0,d.add(y);const x=new Gt(new Vl(h.w*.94,h.h*.94,h.d*.94,2,.02),p);x.position.y=h.h/2+.02,d.add(x);const M=new Gt(new Ln(h.w+.01,h.h+.006,h.d*.15),_);M.position.y=h.h/2,d.add(M);const E=new Gt(new Ln(h.w*.15,h.h+.006,h.d+.01),_);E.position.y=h.h/2,d.add(E);const A=new cn;A.position.set(0,h.h-.02,-h.d/2);const T=new Vl(h.w+.06,.09,h.d+.06,3,.026);T.translate(0,.045,(h.d+.06)/2);const P=new Gt(T,g);P.castShadow=!0,A.add(P);const N=new Gt(new Ln(h.w+.07,.096,h.d*.15),_);N.position.set(0,.045,(h.d+.06)/2),A.add(N);const v=new Gt(new Ln(h.w*.15,.096,h.d+.07),_);v.position.set(0,.045,(h.d+.06)/2),A.add(v);const w=new ao(.022,.022,h.w*.34,10),I=new Gt(w,PT());I.rotation.z=Math.PI/2,I.position.set(0,.02,0),A.add(I);let O=null;h.bow&&(O=ET(_),O.position.set(0,.11,(h.d+.06)/2),O.scale.setScalar(.92+Math.random()*.22),A.add(O)),d.add(A);const z=new xa(16763274,0,3.2,2);z.position.y=h.h*.7,d.add(z);let q=null;h.open&&(q=CT(h.content,{photos:e,paperTex:n}),q.position.set(0,h.h*.32,0),d.add(q));const B=h.open?bT(150,16766882):null;B&&(B.points.position.y=h.h*.8,d.add(B.points),o.push(B.geo,B.mat));const X=h.a;d.position.set(Math.cos(X)*h.r,zp,Math.sin(X)*h.r),d.rotation.y=-X+Math.PI/2+(Math.random()-.5)*.5,d.rotation.z=(Math.random()-.5)*.04,h.open&&(y.userData.pick={type:"gift",index:u},P.userData.pick={type:"gift",index:u},A.userData.pick={type:"gift",index:u},d.userData.openIndex=u,u++),i.add(d),o.push(m,T,M.geometry,E.geometry,w),s.push({id:f,open:!!h.open,group:d,hinge:A,lid:P,bow:O,ribbons:[M,E],innerLight:z,burst:B,content:q,contentType:h.content,opened:!1,height:h.h,baseY:zp,size:{w:h.w,h:h.h,d:h.d}})}),{group:i,gifts:s,openCount:u,update(h,f){for(const d of s)d.opened&&d.burst&&(d.burst.uniforms.uT.value=Math.min(2.4,d.burst.uniforms.uT.value+f*.5)),d.opened&&d.content&&d.contentType==="star"&&(d.content.userData.star.rotation.y+=f*.6)},play(h){const d=s.filter(_=>_.open)[h];if(!d||d.opened)return!1;d.opened=!0;const g=de.timeline();return g.to(d.group.position,{y:d.baseY+.12,duration:.85,ease:"power3.out"},0),g.to(d.group.rotation,{z:0,duration:.85,ease:"power3.out"},0),g.to(d.ribbons[0].scale,{y:.94,duration:.5,ease:"power2.out"},.1),g.to(d.ribbons[0].rotation,{z:.06,duration:.5,ease:"power2.out"},.1),g.to(d.ribbons[1].scale,{y:.94,duration:.5,ease:"power2.out"},.18),d.bow&&(g.to(d.bow.scale,{x:1.22,y:.46,z:1.22,duration:.7,ease:"power2.out"},.14),g.to(d.bow.rotation,{z:.42,duration:.9,ease:"power2.out"},.14)),g.to(d.hinge.rotation,{x:-1.78,duration:1.1,ease:"power3.inOut"},.42),g.to(d.innerLight,{intensity:7.5,duration:.9,ease:"power2.out"},.55),d.content&&(g.call(()=>{d.content.visible=!0,d.content.scale.set(.4,.4,.4),d.content.position.y=d.height*.34},null,.95),g.to(d.content.scale,{x:1,y:1,z:1,duration:.95,ease:"power2.out"},1),g.to(d.content.position,{y:d.height*.34+.78,duration:1.05,ease:"power2.out"},1)),d.burst&&g.call(()=>{d.burst.points.visible=!0,d.burst.uniforms.uT.value=0},null,.8),g.to(d.innerLight,{intensity:2.6,duration:1,ease:"power2.inOut"},1.7),!0},reset(){for(const h of s)h.open&&(h.opened=!1,h.group.position.y=h.baseY,h.group.rotation.z=0,h.hinge.rotation.x=0,h.innerLight.intensity=0,h.ribbons.forEach(f=>{f.scale.y=1,f.rotation.z=0}),h.bow&&(h.bow.scale.setScalar(1),h.bow.rotation.z=0),h.content&&(h.content.visible=!1,h.content.scale.setScalar(1),h.content.position.y=h.height*.32),h.burst&&(h.burst.points.visible=!1,h.burst.uniforms.uT.value=0))},dispose(){for(const h of o)h.dispose?.()}}}let wu=null;function PT(){return wu||(wu=new Le({color:14268792,metalness:1,roughness:.3})),wu}const ca=new D(3.1,-1.25,2.6);function LT({manager:r}){const t=new cn,e=2.9,n=1.95,i=Np(512,[243,234,214]),s=Np(512,[232,221,198]),o=new Le({map:i,color:16777215,roughness:.94,metalness:0,side:In}),a=new Le({map:s,color:16777215,roughness:.95,metalness:0,side:In}),l=new Le({map:i,color:16776694,roughness:.96,metalness:0,emissive:1183238,emissiveIntensity:.12,side:In}),c=new Le({color:8203060,roughness:.42,metalness:.25,envMapIntensity:.9}),u=[i,s,o,a,l,c],h=new Ln(e,n,.07),f=new Gt(h,a);t.add(f);const d=(P,N,v)=>{const w=new lo;return w.moveTo(-P/2,0),w.lineTo(P/2,0),w.lineTo(0,-1.014),w.closePath(),new Jl(w)},g=new Gt(d(e*.98),o);g.position.set(0,-n/2+.001,.038),t.add(g);const _=new Gt(new Mr(e*.86,n*.82),l);_.position.set(0,.02,.03),t.add(_);const p=new cn;p.position.set(0,n/2,.045);const m=(()=>{const P=new lo;return P.moveTo(-e/2,0),P.lineTo(e/2,0),P.lineTo(0,-n*.68),P.closePath(),new Jl(P)})(),y=new Gt(m,o);p.add(y),t.add(p);const x=new Gt(new ao(.23,.245,.06,28),c);x.rotation.x=Math.PI/2,x.position.set(0,-n*.2,.075),t.add(x);const M=new Gt(new $r(.155,.012,8,28),new Le({color:14268792,metalness:1,roughness:.3}));M.position.set(0,-n*.2,.108),t.add(M),u.push(M.material,M.geometry);const E=new Gt(new qr(.085,5),new Le({color:14268792,metalness:1,roughness:.28}));E.position.set(0,-n*.2,.112),t.add(E),u.push(E.material,E.geometry),t.position.copy(ca),t.rotation.set(-.06,-.42,0),t.scale.setScalar(.001);let A=!1;u.push(h,m,_.geometry,y.geometry,g.geometry,f.material);const T=new D;return{group:t,sheet:_,sheetSize:{w:e*.86,h:n*.82},getSheetWorld(){return _.getWorldPosition(T),T},async open(){if(A)return;A=!0;const P=de.timeline();return P.to(t.scale,{x:1,y:1,z:1,duration:.9,ease:"power3.out"},0),P.to(x.scale,{x:.01,y:.01,z:.01,duration:.4,ease:"power2.in"},0),P.to([M.scale,E.scale],{x:.01,y:.01,z:.01,duration:.4,ease:"power2.in"},0),P.to(_.position,{y:1.24,z:.13,duration:1.05,ease:"power3.out"},.72),P.to(_.scale,{x:1.06,y:1.06,duration:1.05,ease:"power3.out"},.72),P.to(p.rotation,{x:-Math.PI*.94,duration:1,ease:"power3.inOut"},.25),new Promise(N=>P.call(N,null,1.42))},reset(){A=!1,de.set(t.scale,{x:.001,y:.001,z:.001}),de.set(p.rotation,{x:0}),de.set(x.scale,{x:1,y:1,z:1}),de.set([M.scale,E.scale],{x:1,y:1,z:1}),de.set(_.position,{y:.02,z:.03}),de.set(_.scale,{x:1,y:1})},appear(P=1){de.to(t.scale,{x:P,y:P,z:P,duration:1.2,ease:"power3.out"})},update(P){t.position.y=ca.y+Math.sin(P*.6)*.045,t.rotation.z=Math.sin(P*.42)*.012},dispose(){for(const P of u)P.dispose?.();t.traverse(P=>P.geometry?.dispose?.())}}}function DT({count:r=1400}={}){const t=new Fe,e=new Float32Array(r*3),n=new Float32Array(r),i=new Float32Array(r),s=new Float32Array(r),o=new Float32Array(r);for(let u=0;u<r;u++){const h=Math.random();let f,d,g,_;h<.16?(f=0,d=3+Math.random()*7,g=2.1+Math.random()*1.6,_=.85+Math.random()*.55):h<.66?(f=1,d=6+Math.random()*8,g=.9+Math.random()*1.1,_=.42+Math.random()*.42):(f=2,d=12+Math.random()*12,g=.35+Math.random()*.55,_=.22+Math.random()*.3);const p=Math.random()*Math.PI*2;e[u*3]=Math.cos(p)*d,e[u*3+1]=Math.random()*16+3,e[u*3+2]=Math.sin(p)*d,n[u]=g,i[u]=Math.random(),s[u]=_,o[u]=f}t.setAttribute("aLayer",new ue(o,1)),t.setAttribute("position",new ue(e,3)),t.setAttribute("aSize",new ue(n,1)),t.setAttribute("aSeed",new ue(i,1)),t.setAttribute("aSpeed",new ue(s,1));const a={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uBottom:{value:-4.6},uHeight:{value:20},uOpacity:{value:.85}},l=new Xe({uniforms:a,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
      attribute float aSize;
      attribute float aSeed;
      attribute float aSpeed;
      attribute float aLayer;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uBottom;
      uniform float uHeight;
      varying float vA;
      void main() {
        vec3 p = position;
        float fall = mod(position.y - uTime * aSpeed * 0.62, uHeight);
        p.y = uBottom + fall;
        p.x += sin(uTime * 0.34 + aSeed * 21.0) * 0.85 * (0.4 + aSeed) + uTime * 0.06;
        p.z += cos(uTime * 0.27 + aSeed * 13.0) * 0.75 * (0.4 + aSeed);

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uPixelRatio * (46.0 / max(-mv.z, 0.4)), 0.8, 12.0);
        vA = (0.3 + 0.42 * aSeed) * smoothstep(0.0, 2.0, fall) * (1.0 - smoothstep(uHeight - 3.0, uHeight, fall));
        vA *= smoothstep(2.5, 8.0, -mv.z);
        vA *= aLayer < 0.5 ? 0.85 : (aLayer < 1.5 ? 1.0 : 0.55);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying float vA;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float a = pow(smoothstep(0.5, 0.0, d), 1.7) * vA * uOpacity;
        gl_FragColor = vec4(0.93, 0.96, 1.0, a);
      }
    `}),c=new xo(t,l);return c.frustumCulled=!1,c.renderOrder=5,{points:c,uniforms:a,update(u){a.uTime.value=u},setOpacity(u){a.uOpacity.value=u},dispose(){t.dispose(),l.dispose()}}}function IT(){const r=new cn,t=26,e=new Fe,n=new Float32Array(t*3);for(let o=0;o<t;o++){const a=Math.random()*Math.PI*2,l=16+Math.random()*16;n[o*3]=Math.cos(a)*l,n[o*3+1]=-3.2+Math.random()*3.4,n[o*3+2]=Math.sin(a)*l}e.setAttribute("position",new ue(n,3));const i=new bm({color:16764826,size:1.6,sizeAttenuation:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:Jn}),s=new xo(e,i);return r.add(s),{group:r,dispose(){e.dispose(),i.dispose()}}}const Fo=(r,t,e)=>Math.min(e,Math.max(t,r));class UT{constructor(t,e){this.camera=t,this.dom=e,this.target=new D(0,.45,0),this.g={theta:.02,phi:1.3,radius:16.5,tx:0,ty:.45,tz:0},this.cur={...this.g},this.velTheta=0,this.velPhi=0,this.minRadius=6.5,this.maxRadius=34,this.minPhi=.5,this.maxPhi=1.78,this.enabled=!0,this.pointers=new Map,this.dragging=!1,this.pinchDist=0,this.last={x:0,y:0},this.moved=0,this._bind()}_bind(){const t=this.dom;this._onDown=e=>{this.enabled&&(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1?(this.dragging=!0,this.moved=0,this.last={x:e.clientX,y:e.clientY},this.velTheta=0,this.velPhi=0,de.killTweensOf(this.g)):this.pointers.size===2&&(this.pinchDist=this._pinchDistance()))},this._onMove=e=>{if(!this.enabled||!this.pointers.has(e.pointerId))return;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size>=2){const c=this._pinchDistance();if(this.pinchDist>0){const u=this.pinchDist/Math.max(c,1);this.g.radius=Fo(this.g.radius*(1+(u-1)*.55),this.minRadius,this.maxRadius)}this.pinchDist=c,e.cancelable&&e.preventDefault();return}if(!this.dragging)return;const n=e.clientX-this.last.x,i=e.clientY-this.last.y;this.last={x:e.clientX,y:e.clientY},this.moved+=Math.abs(n)+Math.abs(i);const s=e.pointerType==="touch";if(s&&Math.abs(i)>Math.abs(n)*1.6)return;const o=s?.0062:.0052,a=-n*o,l=-i*o*.78;this.g.theta+=a,this.g.phi=Fo(this.g.phi+l,this.minPhi,this.maxPhi),this.velTheta=a*.9,this.velPhi=l*.5},this._onUp=e=>{this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.pinchDist=0),this.pointers.size===0&&(this.dragging=!1)},this._onWheel=e=>{if(!this.enabled||!(e.ctrlKey||e.metaKey))return;e.preventDefault();const n=Math.exp(e.deltaY*.0016);this.g.radius=Fo(this.g.radius*n,this.minRadius,this.maxRadius)},t.addEventListener("pointerdown",this._onDown,{passive:!0}),t.addEventListener("pointermove",this._onMove,{passive:!1}),t.addEventListener("pointerup",this._onUp,{passive:!0}),t.addEventListener("pointercancel",this._onUp,{passive:!0}),t.addEventListener("pointerleave",this._onUp,{passive:!0}),t.addEventListener("wheel",this._onWheel,{passive:!1})}_pinchDistance(){const t=[...this.pointers.values()];return t.length<2?0:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)}get wasDragging(){return this.moved>8}setPreset(t,e=1.6,n="power3.inOut"){return de.killTweensOf(this.g),de.to(this.g,{theta:t.theta,phi:t.phi,radius:t.radius,tx:t.tx??0,ty:t.ty??.45,tz:t.tz??0,duration:e,ease:n,overwrite:!0})}focusOn(t,e=6.2,n=1.5){return de.killTweensOf(this.g),de.to(this.g,{tx:t.x,ty:t.y,tz:t.z,radius:e,duration:n,ease:"power3.inOut",overwrite:!0})}zoomBy(t){this.g.radius=Fo(this.g.radius*t,this.minRadius,this.maxRadius)}reset(){this.velTheta=0,this.velPhi=0,this.setPreset({theta:.02,phi:1.3,radius:16.5,tx:0,ty:.45,tz:0},1.1)}update(t){if(!this.dragging&&(Math.abs(this.velTheta)>2e-5||Math.abs(this.velPhi)>2e-5)){this.g.theta+=this.velTheta,this.g.phi=Fo(this.g.phi+this.velPhi,this.minPhi,this.maxPhi);const i=Math.pow(.0025,t);this.velTheta*=i,this.velPhi*=i}const e=1-Math.exp(-9*t);this.cur.theta+=(this.g.theta-this.cur.theta)*e,this.cur.phi+=(this.g.phi-this.cur.phi)*e,this.cur.radius+=(this.g.radius-this.cur.radius)*e,this.cur.tx+=(this.g.tx-this.cur.tx)*e,this.cur.ty+=(this.g.ty-this.cur.ty)*e,this.cur.tz+=(this.g.tz-this.cur.tz)*e,this.target.set(this.cur.tx,this.cur.ty,this.cur.tz);const n=Math.sin(this.cur.phi);this.camera.position.set(this.target.x+this.cur.radius*n*Math.sin(this.cur.theta),this.target.y+this.cur.radius*Math.cos(this.cur.phi),this.target.z+this.cur.radius*n*Math.cos(this.cur.theta)),this.camera.lookAt(this.target)}dispose(){const t=this.dom;t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),t.removeEventListener("pointerleave",this._onUp),t.removeEventListener("wheel",this._onWheel),de.killTweensOf(this.g)}}const Tu=r=>440*Math.pow(2,(r-69)/12);class NT{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.enabled=!1,this.timer=null,this.step=0,this.nextTime=0,this.bpm=66}_ensure(){if(this.ctx)return this.ctx;const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=1e-4,this.master.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=.5,this.sfxGain=e.createGain(),this.sfxGain.gain.value=.7;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.musicGain.connect(n),this.sfxGain.connect(n),n.connect(this.master);const i=e.createConvolver();i.buffer=this._impulse(2.6,2.4);const s=e.createGain();return s.gain.value=.42,i.connect(s),s.connect(this.master),this.reverb=i,e}_impulse(t,e){const n=this.ctx,i=n.sampleRate,s=Math.floor(i*t),o=n.createBuffer(2,s,i);for(let a=0;a<2;a++){const l=o.getChannelData(a);for(let c=0;c<s;c++){const u=c/s;l[c]=(Math.random()*2-1)*Math.pow(1-u,e)}}return o}bell(t,e,n=.14,i=2.6,s=0){const o=this.ctx;if(!o)return;const a=e??o.currentTime,l=o.createGain(),c=o.createStereoPanner?o.createStereoPanner():null,u=o.createOscillator(),h=o.createOscillator(),f=o.createBiquadFilter();u.type="sine",u.frequency.value=t,h.type="sine",h.frequency.value=t*2.006;const d=o.createGain();d.gain.value=.24,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+i),f.type="lowpass",f.frequency.value=4200,u.connect(l),h.connect(d),d.connect(l),l.connect(f),c?(c.pan.value=s,f.connect(c),c.connect(this.musicGain),c.connect(this.reverb)):(f.connect(this.musicGain),f.connect(this.reverb)),u.start(a),h.start(a),u.stop(a+i+.05),h.stop(a+i+.05)}pad(t,e,n=5.2,i=.05){const s=this.ctx;s&&t.forEach((o,a)=>{const l=s.createOscillator(),c=s.createGain();l.type="triangle",l.frequency.value=o,l.detune.value=(a-1)*4,c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(i,e+1.4),c.gain.linearRampToValueAtTime(1e-4,e+n);const u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=900,l.connect(c),c.connect(u),u.connect(this.musicGain),u.connect(this.reverb),l.start(e),l.stop(e+n+.1)})}start(){const t=this._ensure();return t?(t.state==="suspended"&&t.resume(),this.enabled=!0,this.master.gain.cancelScheduledValues(t.currentTime),this.master.gain.setValueAtTime(Math.max(this.master.gain.value,1e-4),t.currentTime),this.master.gain.exponentialRampToValueAtTime(.5,t.currentTime+1.6),this.timer||(this.nextTime=t.currentTime+.15,this.timer=setInterval(()=>this._schedule(),220)),!0):!1}stop(){this.ctx&&(this.enabled=!1,this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.6))}toggle(){return this.enabled?(this.stop(),!1):(this.start(),!0)}_schedule(){const t=this.ctx;if(!t||!this.enabled)return;const e=60/this.bpm;this.nextTime<t.currentTime-1.2&&(this.nextTime=t.currentTime+.08);const n=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],i=[0,2,3,2,1,3,2,0];for(;this.nextTime<t.currentTime+1.4;){const s=Math.floor(this.step/8)%n.length,o=this.step%8,a=n[s];o===0&&this.pad(a.map(u=>Tu(u-12)),this.nextTime,e*8.4,.045);const l=a[i[o]]+24,c=Math.sin(this.step*.7)*.3;this.bell(Tu(l),this.nextTime,.1+(o%2===0?.03:0),2.4,c),o===4&&this.bell(Tu(a[3]+31),this.nextTime+e*.5,.045,3.4,-c),this.nextTime+=e/2,this.step++}}_blip(t,e,n="sine",i=.22,s=null){const o=this._ensure();if(!o)return;o.state==="suspended"&&o.resume();const a=o.currentTime,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(t,a),s&&l.frequency.exponentialRampToValueAtTime(s,a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.02),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(this.sfxGain),c.connect(this.reverb),l.start(a),l.stop(a+e+.05)}_noise(t=.5,e=.16,n=2400){const i=this._ensure();if(!i)return;const s=i.currentTime,o=Math.floor(i.sampleRate*t),a=i.createBuffer(1,o,i.sampleRate),l=a.getChannelData(0);for(let f=0;f<o;f++)l[f]=(Math.random()*2-1)*(1-f/o);const c=i.createBufferSource();c.buffer=a;const u=i.createBiquadFilter();u.type="bandpass",u.frequency.value=n,u.Q.value=.8;const h=i.createGain();h.gain.value=e,c.connect(u),u.connect(h),h.connect(this.sfxGain),h.connect(this.reverb),c.start(s)}sfxStar(){[1046,1318,1568,2093].forEach((t,e)=>setTimeout(()=>this._blip(t,1.6,"sine",.12),e*90))}sfxGift(){this._noise(.32,.1,1800),this._blip(320,.5,"triangle",.16,620),setTimeout(()=>this._blip(1046,1.2,"sine",.1),160)}sfxLetter(){this._noise(.7,.12,3200),setTimeout(()=>this._blip(880,1.4,"sine",.1),220)}sfxChime(){[784,988,1175].forEach((t,e)=>setTimeout(()=>this._blip(t,1.8,"sine",.09),e*130))}sfxTap(){this._blip(1200,.12,"sine",.05)}}function OT({recipient:r,audio:t,actions:e}){const n=(mt,V=document)=>V.querySelector(mt),i=(mt,V=document)=>[...V.querySelectorAll(mt)],s=n(".hero-for");s&&(s.innerHTML=`FOR <b>${r.name}</b>`),n(".finale-name").textContent=r.closing.line1,n(".finale-line").textContent=r.closing.line2,n(".finale-zh").textContent=r.closing.zh,n(".finale-made").textContent=r.closing.made,n(".finale-sign").textContent=r.closing.sign,document.title=`THE GIFT TREE · FOR ${r.name}`;const o=n("#gallery");r.photos.forEach((mt,V)=>{const Q=document.createElement("button");Q.className="shot",Q.type="button",Q.setAttribute("role","listitem"),Q.innerHTML=`
      <div class="shot-frame">
        <img src="${mt.thumb}" alt="${mt.alt}" loading="lazy" decoding="async" />
        <span class="shot-num">0${V+1}</span>
      </div>
      <p class="shot-cap">${mt.caption}</p>`,Q.addEventListener("click",()=>e.photo?.(V)),o.appendChild(Q)});const a=n("#gift-row");r.gifts.forEach((mt,V)=>{const Q=document.createElement("button");Q.className="gift-btn",Q.type="button",Q.dataset.gift=String(V),Q.innerHTML=`
      <span class="g-num">${mt.num}</span>
      <span class="g-title">${mt.title}</span>
      <span class="g-hint">${mt.hint}</span>`,Q.addEventListener("click",()=>e.gift?.(V)),a.appendChild(Q)});const l=n("#focus"),c=n(".f-kicker"),u=n(".f-title"),h=n(".f-sub"),f=n(".f-count"),d=n(".focus-nav");let g=null;function _({kicker:mt,title:V,sub:Q,count:_t,nav:ct=!1,delay:wt=1.05}){c.textContent=mt||"",u.textContent=V||"",h.textContent=Q||"",f.textContent=_t||"",d.classList.toggle("show",!!ct),l.classList.add("show"),l.setAttribute("aria-hidden","false"),g?.kill();const Et=[c,u,h].filter(zt=>zt.textContent.trim());de.set(Et,{opacity:0,y:12}),g=de.timeline({delay:wt}),Et.forEach((zt,Bt)=>{g.to(zt,{opacity:1,y:0,duration:.5,ease:"power2.out"},Bt*.09)}),ct&&g.fromTo(d,{opacity:0},{opacity:1,duration:.4},.2)}function p(){g?.kill(),de.to([c,u,h],{opacity:0,y:8,duration:.22,ease:"power2.in"})}function m(){g?.kill(),de.to([c,u,h],{opacity:0,y:8,duration:.2}),l.classList.remove("show"),l.setAttribute("aria-hidden","true"),d.classList.remove("show")}function y(mt){document.body.classList.toggle("focusing",!!mt)}n(".f-close").addEventListener("click",()=>e.close?.()),n(".f-prev").addEventListener("click",()=>e.switch?.(-1)),n(".f-next").addEventListener("click",()=>e.switch?.(1));const x=n("#letter-panel"),M=n(".lp-to span"),E=n(".lp-to b"),A=n(".lp-body"),T=n(".lp-sign");function P({to:mt,name:V,body:Q,sign:_t}){M.textContent=mt||"To:",E.textContent=V||"",A.textContent=Q||"",T.textContent=_t||"",x.classList.add("open"),x.setAttribute("aria-hidden","false")}function N(){x.classList.remove("open"),x.setAttribute("aria-hidden","true")}n(".lp-close").addEventListener("click",()=>e.close?.());const v=n("#flat-photo"),w=n(".flat-photo img"),I=n(".fp-title"),O=n(".fp-sub");function z(mt){const V=r.photos[mt];V&&(w.src=V.src,w.alt=V.alt,I.textContent=V.caption,O.textContent="",v.classList.add("open"),v.setAttribute("aria-hidden","false"),document.documentElement.classList.add("locked"))}function q(){v.classList.remove("open"),v.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("locked")}n(".fp-close").addEventListener("click",()=>e.close?.());const B=n("#toast");let X=null;function W(mt,V=2200){B.textContent=mt,B.classList.add("show"),clearTimeout(X),X=setTimeout(()=>B.classList.remove("show"),V)}const at=n("#btn-sound");at.addEventListener("click",()=>{const mt=t.toggle();at.setAttribute("aria-pressed",String(mt)),at.setAttribute("aria-label",mt?"关闭声音":"开启声音"),W(mt?"声音已开启":"声音已关闭",1500)}),n("#btn-save").addEventListener("click",()=>e.save?.()),n("#btn-save2").addEventListener("click",()=>e.save?.()),n(".brand").addEventListener("click",mt=>{mt.preventDefault(),!e.close?.()&&window.scrollTo({top:0,behavior:"smooth"})}),n("#btn-letter").addEventListener("click",()=>e.letter?.()),n("#btn-replay").addEventListener("click",()=>e.replay?.()),i(".dock-btn").forEach(mt=>{mt.dataset.state&&mt.addEventListener("click",()=>{i(".dock-btn[data-state]").forEach(V=>V.classList.toggle("is-on",V===mt)),e.state?.(mt.dataset.state),t.sfxTap()}),mt.dataset.zoom&&mt.addEventListener("click",()=>e.zoom?.(mt.dataset.zoom==="in"?.86:1.16))});let L=0,ht=0,Ft=!1;return document.addEventListener("pointerdown",mt=>{mt.pointerType==="touch"&&document.body.classList.contains("focusing")&&(Ft=!0,L=mt.clientX,ht=mt.clientY)},{passive:!0}),document.addEventListener("pointerup",mt=>{if(!Ft)return;Ft=!1;const V=mt.clientX-L,Q=mt.clientY-ht;Math.abs(V)>54&&Math.abs(V)>Math.abs(Q)*1.4&&e.swipe?.(V)},{passive:!0}),{showFocus:_,hideFocus:m,hideFocusText:p,setFocusing:y,openLetter:P,closeLetter:N,showFlatPhoto:z,hideFlatPhoto:q,toast:W,setGiftOpened(mt){const V=a.querySelector(`[data-gift="${mt}"]`);V&&V.classList.add("is-opened")},setLoaderDone(){n("#loader")?.classList.add("is-done")},showSkip(mt){n("#skip")?.classList.toggle("show",mt)},isModalOpen(){return x.classList.contains("open")}}}const FT=38,Hh=Math.tan(FT*Math.PI/360);function BT(r){const t={w:1,h:1,aspect:1,top:0,bottom:0,hud:0};function e(){const i=r.getBoundingClientRect();t.w=Math.max(1,Math.round(i.width)),t.h=Math.max(1,Math.round(i.height)),t.aspect=t.w/t.h;const s=t.h<560,o=matchMedia("(hover: none)").matches;return t.top=s?58:o?70:82,t.bottom=s?52:o?96:104,t.hud=t.aspect>1.15?0:150,t.usable=Math.max(.5,(t.h-t.top-t.bottom)/t.h),t}e();let n=null;return window.ResizeObserver?(n=new ResizeObserver(e),n.observe(r)):window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,180)),t.read=e,t.dispose=()=>{n&&n.disconnect(),window.removeEventListener("resize",e)},t}function zT(r,t,e,n=1.12,i){const s=Math.max(.42,r.usable??.8),o=Math.max(r.aspect||1,.3),a=t/s/(2*Hh),l=e/(2*Hh*o),c=o>2.1?1.05:1;return Math.max(a,l)*n*c}function kT(r,t,e){const n=r.h||window.innerHeight;return e*2*t*Hh/n}const GT=Math.PI/180;class HT{constructor({camera:t,world:e,rig:n,ui:i,audio:s,tree:o,gifts:a,envelope:l,recipient:c,view:u}){this.view=u||{aspect:1,h:1,usable:.8},this.camera=t,this.world=e,this.rig=n,this.ui=i,this.audio=s,this.tree=o,this.gifts=a,this.envelope=l,this.recipient=c,this.mode="IDLE",this.index=-1,this.tl=null,this.snapshot=null,this._tmp=new D,this._tmpQ=new as,this._right=new D,this._onKey=h=>{this.active&&(h.key==="Escape"&&this.close(),(this.mode==="PHOTO_FOCUSED"||this.mode==="FOCUSING_PHOTO")&&(h.key==="ArrowRight"&&this.switchPhoto(1),h.key==="ArrowLeft"&&this.switchPhoto(-1)))},window.addEventListener("keydown",this._onKey)}get active(){return this.mode!=="IDLE"}get photoMode(){return this.mode==="FOCUSING_PHOTO"||this.mode==="PHOTO_FOCUSED"}_killTl(){this.tl&&(this.tl.kill(),this.tl=null)}_frameDistance(t,e,n,i){const s=Math.tan(this.camera.fov*GT/2),o=Math.max(this.view.aspect||this.camera.aspect,.34),a=Math.max(.5,this.view.usable||.8),l=t/(n*a)/(2*s),c=e/i/(2*s*o);return Math.max(l,c)}_fill(){return this.camera.aspect>1.15?{h:.56,w:.78}:{h:.58,w:.86}}_aim(t,e,n,i,s="power3.inOut"){const a=(this.view.aspect||1)<1.15&&this.view.hud?kT(this.view,n,this.view.hud*.42):0,l=t.clone();l.y-=a;const c=e.clone();c.y+=.1,c.normalize(),c.x+=.06,c.normalize();const u=Math.atan2(c.x,c.z),h=Math.acos(r_.clamp(c.y,-.98,.98));return this.rig.setPreset({theta:u,phi:h,radius:n,tx:l.x,ty:l.y,tz:l.z},i,s)}updateMask(){this._target&&this._maskFor(this._target.pos,this._target.r)}_maskFor(t,e){const n=this.world.focusPass;if(!n)return;const i=this._tmp.copy(t).project(this.camera);this._right.set(1,0,0).applyQuaternion(this.camera.quaternion).multiplyScalar(e*1.1);const s=t.clone().add(this._right).project(this.camera),o=Math.hypot((s.x-i.x)/2,(s.y-i.y)/2);n.uniforms.uCenter.value.set((i.x+1)/2,(i.y+1)/2),n.uniforms.uRadius.value=Math.max(.11,o*1.55)}_beginFocus(){this.snapshot||(this.snapshot={...this.rig.g}),this.rig.enabled=!1,document.body.classList.add("focusing"),document.documentElement.classList.add("locked"),this.world.focusPass.enabled=!0,this.ui.setFocusing(!0)}_endFocus(){this.rig.enabled=!0,document.body.classList.remove("focusing"),document.documentElement.classList.remove("locked"),this.ui.setFocusing(!1)}focusPhoto(t,{fromList:e=!1}={}){const n=this.tree.photoPendants[t];if(!n||this.photoMode&&this.index===t&&!e)return;const s=this.active||this.mode==="RETURNING";this._beginFocus(),this._killTl(),this.index=t,this.mode="FOCUSING_PHOTO",n.pivot.updateWorldMatrix(!0,!1);const o=new D;n.face.getWorldPosition(o),n.face.getWorldQuaternion(this._tmpQ);const a=new D(0,0,1).applyQuaternion(this._tmpQ),l=this._fill(),c=this._frameDistance(n.radius*2.1,n.radius*2.1,l.h,l.w);this._target={pos:o.clone(),r:n.radius*1.05};const u=de.timeline({onUpdate:()=>this._maskFor(o,n.radius*1.05)});this.tl=u,u.add(this._aim(o,a,c,1.35),0),u.to(this.world.focusPass.uniforms.uAmount,{value:1,duration:.85,ease:"power2.inOut"},.3),u.add(()=>this._maskFor(o,n.radius*1.05),0),this.tree.freezePendant(t),this.audio.sfxTap(),this.ui.showFocus({kind:"photo",kicker:"LITTLE MOMENTS",title:this.recipient.photos[t].caption,sub:"",count:`${String(t+1).padStart(2,"0")} / ${String(this.recipient.photos.length).padStart(2,"0")}`,nav:!0,delay:s?.5:1.15}),u.call(()=>{this.mode="PHOTO_FOCUSED"},null,1.35)}switchPhoto(t){if(!this.photoMode)return;const e=this.recipient.photos.length,n=(this.index+t+e)%e;this.ui.hideFocusText(),de.delayedCall(.12,()=>this.focusPhoto(n)),this.audio.sfxTap()}swipe(t){this.photoMode&&(Math.abs(t)<54||this.switchPhoto(t<0?1:-1))}focusGift(t){const n=this.gifts.gifts.filter(h=>h.open)[t];if(!n)return;this.mode==="GIFT_REVEALED"&&this.index,this._beginFocus(),this._killTl(),this.index=t,this.mode="OPENING_GIFT",n.group.updateWorldMatrix(!0,!1);const i=new D;n.group.getWorldPosition(i),n.group.getWorldQuaternion(this._tmpQ);const s=new D(0,0,1).applyQuaternion(this._tmpQ);i.y+=n.height*.62;const o=this._fill(),a=this._frameDistance(2.1,1.75,o.h,o.w);this._target={pos:i.clone().add(new D(0,.3,0)),r:1.25};const l=this.gifts.play(t),c=de.timeline({onUpdate:()=>this._maskFor(i,.9)});this.tl=c,c.add(this._aim(i,s,a,1.45),0),c.to(this.world.focusPass.uniforms.uAmount,{value:1,duration:.85,ease:"power2.inOut"},.35),l?this.audio.sfxGift():this.audio.sfxTap();const u=l?2.05:.75;this.ui.showFocus({kind:"gift",kicker:this.recipient.gifts[t].num,title:this.recipient.gifts[t].title,sub:this.recipient.gifts[t].body,nav:!1,delay:u}),c.call(()=>{this.mode="GIFT_REVEALED"},null,l?1.9:.7)}async focusLetter(){if(this.mode==="OPENING_LETTER")return;this._beginFocus(),this._killTl(),this.mode="OPENING_LETTER";const t=this._token=(this._token||0)+1,e=this.envelope.group,n=new D;e.getWorldPosition(n),e.getWorldQuaternion(this._tmpQ);const i=new D(0,0,1).applyQuaternion(this._tmpQ);this._target={pos:n.clone(),r:1.3},this.ui.hideFocusText();const s=this._fill(),o=this._frameDistance(2.3,3.2,Math.min(.72,s.h+.12),Math.min(.9,s.w+.06)),a=de.timeline({onUpdate:()=>this._maskFor(n,1.2)});if(this.tl=a,a.add(this._aim(n,i,o,1.1),0),a.to(this.world.focusPass.uniforms.uAmount,{value:1,duration:.75,ease:"power2.inOut"},.25),this.audio.sfxLetter(),await new Promise(f=>a.call(f,null,.95)),this._token!==t||(await this.envelope.open(),this._token!==t))return;const l=this.envelope.getSheetWorld().clone(),c=this.envelope.sheetSize,u=this._frameDistance(c.h*1.05,c.w*1.05,.62,.82);this._target={pos:l.clone(),r:c.h*.55};const h=de.timeline({onUpdate:()=>this._maskFor(l,c.h*.5)});this.tl=h,h.add(this._aim(l,i,u,1),0),await new Promise(f=>h.call(f,null,.85)),this._token===t&&(this.mode="LETTER_REVEALED",this.ui.openLetter({to:this.recipient.letter.to,name:this.recipient.letter.greeting,body:this.recipient.letter.paragraphs.join(`
`)+`

`+this.recipient.letter.closing,sign:this.recipient.letter.sign}))}closeLetter(){this.ui.closeLetter()}close(){if(!this.active)return;if(this._killTl(),this.mode="RETURNING",this.ui.hideFocus(),this.ui.closeLetter(),this.tree.freezePendant(-1),this.world.focusPass){const n=this.world.focusPass;de.to(n.uniforms.uAmount,{value:0,duration:.55,ease:"power2.inOut",onComplete:()=>{n.enabled=!1}})}const t=this.snapshot||this.rig.g;this._token=(this._token||0)+1;const e=this.rig.setPreset(t,1.05,"power2.inOut");this._endFocus(),this.index=-1,this._target=null,e.eventCallback("onComplete",()=>{this.mode==="RETURNING"&&(this.mode="IDLE",this.snapshot=null)})}dispose(){window.removeEventListener("keydown",this._onKey),this._killTl()}}const oi="./assets/recipient",Fs={name:"何蕊棋",shortName:"蕊棋",sender:"Linux",title:"A Christmas Gift Made Just for You.",subtitle:"A Little Wonder in Winter.",motto:"圣诞清欢 · 顺问冬安",photos:[{id:"p1",src:`${oi}/photos/p1.webp`,thumb:`${oi}/thumbnails/p1.webp`,ornament:`${oi}/ornaments/p1.webp`,caption:"夜色很好 你也是",note:"夜里的光 都偏暖一点",alt:"夜景里的照片"},{id:"p2",src:`${oi}/photos/p2.webp`,thumb:`${oi}/thumbnails/p2.webp`,ornament:`${oi}/ornaments/p2.webp`,caption:"安静 也有光",note:"蓝色也很衬你",alt:"蓝色灯光下的照片"},{id:"p3",src:`${oi}/photos/p3.webp`,thumb:`${oi}/thumbnails/p3.webp`,ornament:`${oi}/ornaments/p3.webp`,caption:"留一点孩子气",note:"认真的时候最可爱",alt:"操场上的照片"},{id:"p4",src:`${oi}/photos/p4.webp`,thumb:`${oi}/thumbnails/p4.webp`,ornament:`${oi}/ornaments/p4.webp`,caption:"笑一下 世界就亮",note:"会笑的人 运气一向不差",alt:"餐厅里的照片"}],gifts:[{id:"g1",num:"GIFT 01",title:"圣诞清欢",hint:"一句话",content:"card",body:`愿你今年的冬天
干净 明亮 也有自己的节奏`,sign:""},{id:"g2",num:"GIFT 02",title:"星夜安暖",hint:"一句祝愿",content:"star",body:`夜色再深
也记得给自己留一盏灯`,sign:""},{id:"g3",num:"GIFT 03",title:"诞愿顺遂",hint:"一份心意",content:"photo",body:`愿你所愿 都如期而至
不必赶 也不会迟`,sign:""}],letter:{kicker:"A LETTER FOR YOU",title:"写给你的信",to:"To:",greeting:"何蕊棋",paragraphs:["冬天来得很轻，像雪落在肩上。","写这封信的时候，窗外刚好有风。","","不祝你大富大贵，太吵了。","只愿今年剩下的日子——","你睡得安稳，醒得从容；","喜欢的事，慢慢做，也做得成；","难过的时刻，有人接得住。","","要一直亮着，哪怕只是一点点光。"],closing:"圣诞清欢，顺问冬安。",sign:"Linux"},closing:{line1:"Merry Christmas, 蕊棋",line2:"May every little moment bring you happiness.",zh:"雪落安暖 顺问冬安",made:"Made with love, just for you.",sign:"— Linux"}};de.registerPlugin(ce);const bu=matchMedia("(prefers-reduced-motion: reduce)").matches,sg=new URLSearchParams(location.search),VT=sg.has("nogl");function WT(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}function XT(){const r=document.createElement("canvas");r.width=256,r.height=32;const t=r.getContext("2d"),e=t.createLinearGradient(0,16,256,16);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,244,224,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,4,256,24);const n=new ji(r);return n.colorSpace=tn,n}function kp(){const r=new NT,t={},e=OT({recipient:Fs,audio:r,actions:{photo:s=>t.photo?.(s),gift:s=>t.gift?.(s),letter:()=>t.letter?.(),close:()=>t.close?.(),switch:s=>t.switch?.(s),swipe:s=>t.swipe?.(s),replay:()=>t.replay?.(),state:s=>t.state?.(s),zoom:s=>t.zoom?.(s),save:()=>t.save?.()}});function n(s=!1){document.body.classList.add("degraded");try{const a=new URL("./assets/recipient/poster.svg",document.baseURI).href;document.documentElement.style.setProperty("--poster-url",`url("${a}")`)}catch{}const o=document.getElementById("gl");o&&(o.style.display="none"),e.setLoaderDone(),e.showSkip(!1),document.querySelectorAll("[data-zoom], #btn-save, #btn-save2").forEach(a=>{a.setAttribute("aria-disabled","true")}),Object.assign(t,{photo(a){e.showFlatPhoto(a),r.sfxTap()},gift(a){const l=Fs.gifts[a];l&&(e.setFocusing(!0),document.documentElement.classList.add("locked"),e.showFocus({kicker:l.num,title:l.title,sub:l.body,nav:!1,delay:.15}),e.setGiftOpened(a),r.sfxGift())},letter(){const a=Fs.letter;e.closeLetter(),e.openLetter({to:a.to,name:a.greeting,body:a.paragraphs.join(`
`)+`

`+a.closing,sign:a.sign}),r.sfxLetter()},close(){e.hideFocus(),e.closeLetter(),e.hideFlatPhoto(),e.setFocusing(!1),document.documentElement.classList.remove("locked")},switch(){},swipe(){},replay(){window.scrollTo({top:0,behavior:"smooth"}),t.close()},state(){e.toast("轻量模式 · 已关闭粒子效果",2e3)},zoom(){},save(){e.toast("轻量模式暂不支持保存画面",2200)}}),s&&e.toast("渲染中断 · 已切换到轻量模式",3200)}if(VT||!WT()){n(!1);return}try{i()}catch(s){console.error(s),n(!1)}function i(){const s=iT(),o=document.getElementById("gl"),a=BT(o),l=lT(o,s),{scene:c,camera:u}=l,h=new Im,f=TT({quality:s,manager:h,photos:Fs.photos});c.add(f.group);const d=RT({quality:s,manager:h,photos:Fs.photos});c.add(d.group);const g=LT({manager:h});c.add(g.group),g.group.traverse(Z=>{Z.userData.pick={type:"letter"}});const _=DT({count:s.snow});c.add(_.points),c.add(IT().group);const p=vT({count:s.dust});c.add(p.points);const m=mT({count:s.particles});c.add(m.points),f.starMesh.userData.pick={type:"star"};const y=new Il(new $o({map:XT(),transparent:!0,blending:Jn,depthWrite:!1,opacity:0}));y.scale.set(9,.5,1),c.add(y);const x=new UT(u,o),M=(Z,nt,C=1.12)=>zT(a,nt,Z,C),E={hero:()=>({theta:.02,phi:1.31,radius:M(7.6,11.4),ty:.7}),explore:()=>({theta:.42,phi:1.25,radius:M(7.2,10.8),ty:.75}),moments:()=>({theta:-.24,phi:1.2,radius:M(6.4,9.8),ty:1}),gifts:()=>({theta:.1,phi:1.47,radius:M(10.5,5.4),ty:-3}),letter:()=>({theta:-.22,phi:1.44,radius:M(3.4,2.6,1.05),tx:ca.x,ty:ca.y,tz:ca.z}),finale:()=>({theta:.04,phi:1.3,radius:M(7.8,11.6),ty:.65})},A=M(7.6,11.4)*1.62;Object.assign(x.g,{theta:-.46,phi:1.08,radius:A,ty:2.2}),Object.assign(x.cur,x.g);let T="hero",P=!1,N=!1;const v=new HT({camera:u,world:l,rig:x,ui:e,audio:r,tree:f,gifts:d,envelope:g,recipient:Fs,view:a}),w={prog:{v:0},star:{v:0},rev:{v:-5.4},wave:{v:0},cas:{v:0},orn:{v:0},ph:{v:0},env:{v:0}};let I=null;function O(){Object.assign(w.prog,{v:0}),Object.assign(w.star,{v:0}),Object.assign(w.rev,{v:-5.4}),Object.assign(w.wave,{v:0}),Object.assign(w.cas,{v:0}),Object.assign(w.orn,{v:0}),Object.assign(w.ph,{v:0}),Object.assign(w.env,{v:0}),m.setProgress(0),m.uniforms.uWave.value=0,m.setBurst(0),f.setReveal(-5.4),f.setCascade(0),f.popOrnaments(0),f.showPhotos(0),f.igniteStar(0),f.starGlow.material.opacity=0,f.starLight.intensity=0,d.reset(),g.reset(),Object.assign(x.g,{theta:-.46,phi:1.08,radius:A,ty:2.2,tx:0,tz:0}),Object.assign(x.cur,x.g)}function z(){P=!1;const Z=E.hero(),nt=de.timeline({onComplete:()=>{P=!0,e.showSkip(!1)}});return I=nt,nt.to(x.g,{radius:Z.radius,phi:Z.phi,theta:Z.theta,ty:Z.ty,duration:9.2,ease:"power2.inOut"},0),nt.to(w.prog,{v:1,duration:6,ease:"none",onUpdate:()=>m.setProgress(w.prog.v)},.95),nt.to(w.star,{v:1,duration:1.15,ease:"power2.out",onUpdate:()=>f.igniteStar(w.star.v)},6.55),nt.to(w.rev,{v:5.6,duration:3.7,ease:"power1.inOut",onUpdate:()=>f.setReveal(w.rev.v)},6.75),nt.to(w.wave,{v:1,duration:2.1,ease:"power1.out",onUpdate:()=>m.uniforms.uWave.value=w.wave.v},6.95),nt.to(w.cas,{v:1,duration:2,ease:"power1.inOut",onUpdate:()=>f.setCascade(w.cas.v)},7.05),nt.to(w.orn,{v:1,duration:1.5,ease:"power2.out",onUpdate:()=>f.popOrnaments(w.orn.v)},7.35),nt.to(w.ph,{v:1,duration:1.7,ease:"power2.out",onUpdate:()=>f.showPhotos(w.ph.v)},7.55),nt.to(w.env,{v:1,duration:1.5,ease:"power2.out",onUpdate:()=>g.appear(w.env.v)},7.9),nt.call(()=>r.sfxChime(),null,9),e.showSkip(!0),nt}function q(){I&&(I.progress(1),P=!0,e.showSkip(!1))}document.getElementById("skip").addEventListener("click",q);function B(Z){de.to(m.uniforms.uBurst,{value:Z==="scatter"?1:0,duration:Z==="scatter"?2.4:2.1,ease:"power2.inOut"}),e.toast(Z==="scatter"?"SCATTER · 让粒子散开":"TREE · 回到圣诞树",1800)}function X(){r.sfxStar(),de.fromTo(m.uniforms.uWave,{value:0},{value:1,duration:2,ease:"power1.out"}),de.fromTo(f.starGlow.scale,{x:3,y:3,z:3},{x:7.4,y:7.4,z:7.4,duration:1.6,ease:"power2.out",yoyo:!0,repeat:1}),de.fromTo(f.starLight,{intensity:9},{intensity:24,duration:.5,yoyo:!0,repeat:1,ease:"power2.out"}),y.position.set(-16,11,-22),de.set(y.material,{opacity:0}),de.timeline().to(y.material,{opacity:.9,duration:.18},.35).to(y.position,{x:14,y:2.5,duration:1.35,ease:"power1.in"},.35).to(y.material,{opacity:0,duration:.5},1.3)}function W(){try{const Z=l.capture(),nt=document.createElement("a");nt.href=Z,nt.download=`the-gift-tree-${Date.now()}.png`,document.body.appendChild(nt),nt.click(),nt.remove(),e.toast("已保存这一刻"),r.sfxTap()}catch{e.toast("这个浏览器暂不支持保存")}}const at=new l1,L=new ft,ht=[f.starMesh,g.group];f.photoPendants.forEach(Z=>{Z.face.traverse(nt=>{nt.isMesh&&ht.push(nt)})}),d.gifts.forEach(Z=>{Z.open&&Z.group.traverse(nt=>nt.userData.pick&&ht.push(nt))});function Ft(Z,nt){const C=o.getBoundingClientRect();if(!C.width||!C.height)return null;L.set((Z-C.left)/C.width*2-1,-((nt-C.top)/C.height)*2+1),at.setFromCamera(L,u);const S=at.intersectObjects(ht,!0);if(!S.length)return null;let H=S[0].object;for(;H;){if(H.userData&&H.userData.pick)return H.userData.pick;H=H.parent}return null}let mt=null;o.addEventListener("pointerdown",Z=>{mt={x:Z.clientX,y:Z.clientY}}),o.addEventListener("pointerup",Z=>{const nt=mt;if(mt=null,!nt||!P||v.active||e.isModalOpen()||Math.hypot(Z.clientX-nt.x,Z.clientY-nt.y)>7)return;const C=Ft(Z.clientX,Z.clientY);C&&(C.type==="photo"?v.focusPhoto(C.index):C.type==="gift"?v.focusGift(C.index):C.type==="star"?X():C.type==="letter"&&v.focusLetter())});let V=null;o.addEventListener("pointermove",Z=>{if(Z.pointerType==="mouse"){if(!P||v.active){f.setHover(-1),o.style.cursor="";return}V={x:Z.clientX,y:Z.clientY}}});function Q(){if(requestAnimationFrame(Q),!V)return;const{x:Z,y:nt}=V;V=null;const C=Ft(Z,nt),S=C&&C.type==="photo",H=C&&C.type==="gift";f.setHover(S?C.index:-1),o.style.cursor=S||H||C&&(C.type==="star"||C.type==="letter")?"pointer":""}function _t(Z){!E[Z]||Z===T||v.active||(T=Z,x.setPreset(E[Z](),1.6))}[...document.querySelectorAll(".panel")].forEach(Z=>{const nt=Z.dataset.cam;ce.create({trigger:Z,start:"top 55%",end:"bottom 45%",onToggle:C=>{C.isActive&&P&&!v.active&&!e.isModalOpen()&&_t(nt)}})}),window.addEventListener("scroll",()=>{!P&&window.scrollY>140&&q()},{passive:!0});const ct=new Om;let wt=0;function Et(){if(N)return;requestAnimationFrame(Et);const Z=Math.min(ct.getDelta(),.05);if(document.hidden)return;wt+=Z,x.update(Z),v.active&&v.updateMask(),l.warmCore&&(l.warmCore.intensity=16+Math.sin(wt*.62)*1.1),l.giftPool&&(l.giftPool.intensity=6+Math.sin(wt*.45+1.3)*.5);const nt=v.active?.42:.85,C=_.uniforms.uOpacity;C.value+=(nt-C.value)*Math.min(1,Z*1.6),m.update(wt),p.update(wt),f.update(wt,Z),d.update(wt,Z),g.update(wt),_.update(wt),l.render()}function zt(){if(v.close(),de.killTweensOf([m.uniforms.uBurst,m.uniforms.uWave,f.starGlow.scale,f.starLight]),window.scrollTo({top:0,behavior:bu?"auto":"smooth"}),T="hero",O(),bu){Bt();return}z()}function Bt(){m.setProgress(1),f.igniteStar(1),f.setReveal(5.6),f.setCascade(1),f.popOrnaments(1),f.showPhotos(1),g.appear(1);const Z=E.hero();Object.assign(x.g,{radius:Z.radius,phi:Z.phi,theta:Z.theta,ty:Z.ty}),Object.assign(x.cur,x.g),P=!0,e.showSkip(!1)}let tt=null,R=window.innerWidth,lt=window.innerHeight;window.addEventListener("resize",()=>{clearTimeout(tt),tt=setTimeout(()=>{const Z=window.innerWidth,nt=window.innerHeight,C=Math.abs(Z-R)<2&&Math.abs(nt-lt)<150;if(R=Z,lt=nt,a.read(),l.resize(),!C&&(ce.refresh(),!v.active)){const S=E[T]?E[T]():null;S&&x.setPreset(S,.5,"power2.out")}},140)});let ut=null;o.addEventListener("webglcontextlost",Z=>{Z.preventDefault(),N=!0,e.toast("渲染中断 · 正在恢复…",2400),clearTimeout(ut),ut=setTimeout(()=>n(!0),2600)}),o.addEventListener("webglcontextrestored",()=>{clearTimeout(ut),!(!N||document.body.classList.contains("degraded"))&&(N=!1,ct.getDelta(),Et(),e.toast("已恢复",1600))}),Object.assign(t,{photo:Z=>v.focusPhoto(Z,{fromList:!0}),gift:Z=>v.focusGift(Z),letter:()=>v.focusLetter(),close:()=>v.active?(v.close(),!0):!1,switch:Z=>v.switchPhoto(Z),swipe:Z=>v.swipe(Z),replay:zt,state:B,zoom:Z=>x.zoomBy(Z),save:W}),sg.has("dev")&&(window.__app={world:l,rig:x,tree:f,particles:m,gifts:d,envelope:g,ui:e,focus:v,scene:c});let st=!1;const U=()=>{st||(st=!0,e.setLoaderDone(),setTimeout(()=>{O(),bu?Bt():z(),Et(),Q()},420))};return h.onLoad=()=>setTimeout(U,260),h.onError=Z=>console.warn("asset failed",Z),setTimeout(U,7e3),l}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",kp):kp();
