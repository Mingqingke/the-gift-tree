(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vh="169",ag=0,Ff=1,lg=2,kp=1,Gp=2,zi=3,Mr=0,dn=1,In=2,Xi=0,$s=1,Jn=2,Bf=3,zf=4,cg=5,Hr=100,ug=101,hg=102,fg=103,dg=104,pg=200,mg=201,gg=202,_g=203,Tu=204,Eu=205,vg=206,xg=207,Mg=208,yg=209,Sg=210,wg=211,bg=212,Tg=213,Eg=214,Au=0,Cu=1,Ru=2,so=3,Pu=4,Lu=5,Du=6,Iu=7,Hp=0,Ag=1,Cg=2,fr=0,Vp=1,Wp=2,Xp=3,Wh=4,Rg=5,Yp=6,qp=7,$p=300,oo=301,ao=302,Uu=303,Nu=304,ac=306,ha=1e3,Wr=1001,Ou=1002,On=1003,Pg=1004,Da=1005,xi=1006,Mc=1007,Xr=1008,Ki=1009,Kp=1010,Zp=1011,fa=1012,Xh=1013,ns=1014,Ci=1015,Yi=1016,Yh=1017,qh=1018,lo=1020,Jp=35902,jp=1021,Qp=1022,Mi=1023,tm=1024,em=1025,Ks=1026,co=1027,$h=1028,Kh=1029,nm=1030,Zh=1031,Jh=1033,wl=33776,bl=33777,Tl=33778,El=33779,Fu=35840,Bu=35841,zu=35842,ku=35843,Gu=36196,Hu=37492,Vu=37496,Wu=37808,Xu=37809,Yu=37810,qu=37811,$u=37812,Ku=37813,Zu=37814,Ju=37815,ju=37816,Qu=37817,th=37818,eh=37819,nh=37820,ih=37821,Al=36492,rh=36494,sh=36495,im=36283,oh=36284,ah=36285,lh=36286,Lg=3200,Dg=3201,rm=0,Ig=1,or="",hn="srgb",Tr="srgb-linear",jh="display-p3",lc="display-p3-linear",kl="linear",Ie="srgb",Gl="rec709",Hl="p3",ms=7680,kf=519,Ug=512,Ng=513,Og=514,sm=515,Fg=516,Bg=517,zg=518,kg=519,ch=35044,Gg=35048,Gf="300 es",Vi=2e3,Vl=2001;class yo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=Math.PI/180,uh=180/Math.PI;function qi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ln(r,t,e){return Math.max(t,Math.min(e,r))}function Hg(r,t){return(r%t+t)%t}function Sc(r,t,e){return(1-e)*r+e*t}function Ei(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,i,s,o,a,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],x=i[4],M=i[7],C=i[2],A=i[5],b=i[8];return s[0]=o*_+a*y+l*C,s[3]=o*p+a*x+l*A,s[6]=o*m+a*M+l*b,s[1]=c*_+u*y+h*C,s[4]=c*p+u*x+h*A,s[7]=c*m+u*M+h*b,s[2]=d*_+f*y+g*C,s[5]=d*p+f*x+g*A,s[8]=d*m+f*M+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=e*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wc.makeScale(t,e)),this}rotate(t){return this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wc=new re;function om(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function da(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vg(){const r=da("canvas");return r.style.display="block",r}const Hf={};function Cl(r){r in Hf||(Hf[r]=!0,console.warn(r))}function Wg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Xg(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yg(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Vf=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wf=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),To={[Tr]:{transfer:kl,primaries:Gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[hn]:{transfer:Ie,primaries:Gl,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[lc]:{transfer:kl,primaries:Hl,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(Wf),fromReference:r=>r.applyMatrix3(Vf)},[jh]:{transfer:Ie,primaries:Hl,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(Wf),fromReference:r=>r.applyMatrix3(Vf).convertLinearToSRGB()}},qg=new Set([Tr,lc]),Me={enabled:!0,_workingColorSpace:Tr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!qg.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=To[t].toReference,i=To[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return To[r].primaries},getTransfer:function(r){return r===or?kl:To[r].transfer},getLuminanceCoefficients:function(r,t=this._workingColorSpace){return r.fromArray(To[t].luminanceCoefficients)}};function Zs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bc(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let gs;class $g{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=da("canvas")),gs.width=t.width,gs.height=t.height;const n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zs(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zs(e[n]/255)*255):e[n]=Zs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kg=0;class am{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Tc(i[o].image)):s.push(Tc(i[o]))}else s=Tc(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Tc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$g.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zg=0;class pn extends yo{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,n=Wr,i=Wr,s=xi,o=Xr,a=Mi,l=Ki,c=pn.DEFAULT_ANISOTROPY,u=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=qi(),this.name="",this.source=new am(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case Wr:t.x=t.x<0?0:1;break;case Ou:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case Wr:t.y=t.y<0?0:1;break;case Ou:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=$p;pn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,i=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,C=(m+1)/2,A=(u+d)/4,b=(h+_)/4,P=(g+p)/4;return x>M&&x>C?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=A/n,s=b/n):M>C?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=A/i,s=P/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=b/s,i=P/s),this.set(n,i,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jg extends yo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new am(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Jg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lm extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jg extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let p=1-a;const m=l*d+c*f+u*g+h*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const C=Math.sqrt(x),A=Math.atan2(C,m*y);p=Math.sin(p*A)/C,a=Math.sin(a*A)/C}const M=a*y;if(l=l*p+d*M,c=c*p+f*M,u=u*p+g*M,h=h*p+_*M,p===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-a*f,t[e+2]=c*g+u*f+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ec=new I,Xf=new cs;class us{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(s,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),Ua.subVectors(this.max,Eo),_s.subVectors(t.a,Eo),vs.subVectors(t.b,Eo),xs.subVectors(t.c,Eo),Qi.subVectors(vs,_s),tr.subVectors(xs,vs),Rr.subVectors(_s,xs);let e=[0,-Qi.z,Qi.y,0,-tr.z,tr.y,0,-Rr.z,Rr.y,Qi.z,0,-Qi.x,tr.z,0,-tr.x,Rr.z,0,-Rr.x,-Qi.y,Qi.x,0,-tr.y,tr.x,0,-Rr.y,Rr.x,0];return!Ac(e,_s,vs,xs,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,_s,vs,xs,Ua))?!1:(Na.crossVectors(Qi,tr),e=[Na.x,Na.y,Na.z],Ac(e,_s,vs,xs,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new I,new I,new I,new I,new I,new I,new I,new I],mi=new I,Ia=new us,_s=new I,vs=new I,xs=new I,Qi=new I,tr=new I,Rr=new I,Eo=new I,Ua=new I,Na=new I,Pr=new I;function Ac(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Pr.fromArray(r,s);const a=i.x*Math.abs(Pr.x)+i.y*Math.abs(Pr.y)+i.z*Math.abs(Pr.z),l=t.dot(Pr),c=e.dot(Pr),u=n.dot(Pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Qg=new us,Ao=new I,Cc=new I;class hs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const e=Ao.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ao,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(Cc)),this.expandByPoint(Ao.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ni=new I,Rc=new I,Oa=new I,er=new I,Pc=new I,Fa=new I,Lc=new I;class cc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rc.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),er.copy(this.origin).sub(Rc);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Oa),a=er.dot(this.direction),l=-er.dot(Oa),c=er.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Rc).addScaledVector(Oa,d),f}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);const n=Ni.dot(this.direction),i=Ni.dot(Ni)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,i,s){Pc.subVectors(e,t),Fa.subVectors(n,t),Lc.crossVectors(Pc,Fa);let o=this.direction.dot(Lc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,t);const l=a*this.direction.dot(Fa.crossVectors(er,Fa));if(l<0)return null;const c=a*this.direction.dot(Pc.cross(er));if(c<0||l+c>o)return null;const u=-a*er.dot(Lc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,i,s,o,a,l,c,u,h,d,f,g,_,p){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,d,f,g,_,p)}set(t,e,n,i,s,o,a,l,c,u,h,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),s=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t_,t,e_)}lookAt(t,e,n){const i=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),nr.crossVectors(n,Vn),nr.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),nr.crossVectors(n,Vn)),nr.normalize(),Ba.crossVectors(Vn,nr),i[0]=nr.x,i[4]=Ba.x,i[8]=Vn.x,i[1]=nr.y,i[5]=Ba.y,i[9]=Vn.y,i[2]=nr.z,i[6]=Ba.z,i[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],x=n[7],M=n[11],C=n[15],A=i[0],b=i[4],P=i[8],O=i[12],v=i[1],w=i[5],D=i[9],U=i[13],H=i[2],$=i[6],G=i[10],Y=i[14],W=i[3],at=i[7],L=i[11],ut=i[15];return s[0]=o*A+a*v+l*H+c*W,s[4]=o*b+a*w+l*$+c*at,s[8]=o*P+a*D+l*G+c*L,s[12]=o*O+a*U+l*Y+c*ut,s[1]=u*A+h*v+d*H+f*W,s[5]=u*b+h*w+d*$+f*at,s[9]=u*P+h*D+d*G+f*L,s[13]=u*O+h*U+d*Y+f*ut,s[2]=g*A+_*v+p*H+m*W,s[6]=g*b+_*w+p*$+m*at,s[10]=g*P+_*D+p*G+m*L,s[14]=g*O+_*U+p*Y+m*ut,s[3]=y*A+x*v+M*H+C*W,s[7]=y*b+x*w+M*$+C*at,s[11]=y*P+x*D+M*G+C*L,s[15]=y*O+x*U+M*Y+C*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+p*(+e*c*h-e*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+m*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=h*p*c-_*d*c+_*l*f-a*p*f-h*l*m+a*d*m,x=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,M=u*_*c-g*h*c+g*a*f-o*_*f-u*a*m+o*h*m,C=g*h*l-u*_*l-g*a*d+o*_*d+u*a*p-o*h*p,A=e*y+n*x+i*M+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=y*b,t[1]=(_*d*s-h*p*s-_*i*f+n*p*f+h*i*m-n*d*m)*b,t[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*b,t[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*b,t[4]=x*b,t[5]=(u*p*s-g*d*s+g*i*f-e*p*f-u*i*m+e*d*m)*b,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*b,t[7]=(o*d*s-u*l*s+u*i*c-e*d*c-o*i*f+e*l*f)*b,t[8]=M*b,t[9]=(g*h*s-u*_*s-g*n*f+e*_*f+u*n*m-e*h*m)*b,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*m+e*a*m)*b,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*f-e*a*f)*b,t[12]=C*b,t[13]=(u*_*i-g*h*i+g*n*d-e*_*d-u*n*p+e*h*p)*b,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*b,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,_=o*u,p=o*h,m=a*h,y=l*c,x=l*u,M=l*h,C=n.x,A=n.y,b=n.z;return i[0]=(1-(_+m))*C,i[1]=(f+M)*C,i[2]=(g-x)*C,i[3]=0,i[4]=(f-M)*A,i[5]=(1-(d+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+x)*b,i[9]=(p-y)*b,i[10]=(1-(d+_))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ms.set(i[0],i[1],i[2]).length();const o=Ms.set(i[4],i[5],i[6]).length(),a=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],gi.copy(this);const c=1/s,u=1/o,h=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,e.setFromRotationMatrix(gi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Vi){const l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Vi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Vl)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Vi){const l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-s),d=(e+t)*c,f=(n+i)*u;let g,_;if(a===Vi)g=(o+s)*h,_=-2*h;else if(a===Vl)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ms=new I,gi=new ve,t_=new I(0,0,0),e_=new I(1,1,1),nr=new I,Ba=new I,Vn=new I,Yf=new ve,qf=new cs;class Si{constructor(t=0,e=0,n=0,i=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let n_=0;const $f=new I,ys=new cs,Oi=new ve,za=new I,Co=new I,i_=new I,r_=new cs,Kf=new I(1,0,0),Zf=new I(0,1,0),Jf=new I(0,0,1),jf={type:"added"},s_={type:"removed"},Ss={type:"childadded",child:null},Dc={type:"childremoved",child:null};class je extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new I,e=new Si,n=new cs,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new re}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(Zf,t)}rotateZ(t){return this.rotateOnAxis(Jf,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(Zf,t)}translateZ(t){return this.translateOnAxis(Jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Co,za,this.up):Oi.lookAt(za,Co,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(Oi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jf),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s_),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jf),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,t,i_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,r_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}je.DEFAULT_UP=new I(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new I,Fi=new I,Ic=new I,Bi=new I,ws=new I,bs=new I,Qf=new I,Uc=new I,Nc=new I,Oc=new I,Fc=new Le,Bc=new Le,zc=new Le;class ui{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_i.subVectors(t,e),i.cross(_i);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){_i.subVectors(i,e),Fi.subVectors(n,e),Ic.subVectors(t,e);const o=_i.dot(_i),a=_i.dot(Fi),l=_i.dot(Ic),c=Fi.dot(Fi),u=Fi.dot(Ic),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Fc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Fc,s.x),o.addScaledVector(Bc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(t,e,n,i){return _i.subVectors(n,e),Fi.subVectors(t,e),_i.cross(Fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),_i.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ui.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;ws.subVectors(i,n),bs.subVectors(s,n),Uc.subVectors(t,n);const l=ws.dot(Uc),c=bs.dot(Uc);if(l<=0&&c<=0)return e.copy(n);Nc.subVectors(t,i);const u=ws.dot(Nc),h=bs.dot(Nc);if(u>=0&&h<=u)return e.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ws,o);Oc.subVectors(t,s);const f=ws.dot(Oc),g=bs.dot(Oc);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(bs,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Qf.subVectors(s,i),a=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Qf,a);const m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(ws,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},ka={h:0,s:0,l:0};function kc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=Hg(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=kc(o,s,t+1/3),this.g=kc(o,s,t),this.b=kc(o,s,t-1/3)}return Me.toWorkingColorSpace(this,i),this}setStyle(t,e=hn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=cm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=bc(t.r),this.g=bc(t.g),this.b=bc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Me.fromWorkingColorSpace(_n.copy(this),t),Math.round(ln(_n.r*255,0,255))*65536+Math.round(ln(_n.g*255,0,255))*256+Math.round(ln(_n.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,s=_n.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=hn){Me.fromWorkingColorSpace(_n.copy(this),t);const e=_n.r,n=_n.g,i=_n.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL(ka);const n=Sc(ir.h,ka.h,e),i=Sc(ir.s,ka.s,e),s=Sc(ir.l,ka.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Kt;Kt.NAMES=cm;let o_=0;class Er extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=$s,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Eu,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==Mr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tu&&(n.blendSrc=this.blendSrc),this.blendDst!==Eu&&(n.blendDst=this.blendDst),this.blendEquation!==Hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pa extends Er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ke=new I,Ga=new st;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ch&&(t.usage=this.usage),t}}class um extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hm extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let a_=0;const ri=new ve,Gc=new je,Ts=new I,Wn=new us,Ro=new us,sn=new I;class Ne extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(om(t)?hm:um)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Wn.min,Ro.min),Wn.expandByPoint(sn),sn.addVectors(Wn.max,Ro.max),Wn.expandByPoint(sn)):(Wn.expandByPoint(Ro.min),Wn.expandByPoint(Ro.max))}Wn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)sn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(sn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),sn.add(Ts)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;const c=new I,u=new I,h=new I,d=new st,f=new st,g=new st,_=new I,p=new I;function m(P,O,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,v),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,O),g.fromBufferAttribute(s,v),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(w),a[P].add(_),a[O].add(_),a[v].add(_),l[P].add(p),l[O].add(p),l[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,O=y.length;P<O;++P){const v=y[P],w=v.start,D=v.count;for(let U=w,H=w+D;U<H;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new I,M=new I,C=new I,A=new I;function b(P){C.fromBufferAttribute(i,P),A.copy(C);const O=a[P];x.copy(O),x.sub(C.multiplyScalar(C.dot(O))).normalize(),M.crossVectors(A,O);const w=M.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,w)}for(let P=0,O=y.length;P<O;++P){const v=y[P],w=v.start,D=v.count;for(let U=w,H=w+D;U<H;U+=3)b(t.getX(U+0)),b(t.getX(U+1)),b(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,s=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new ue(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new ve,Lr=new cc,Ha=new hs,ed=new I,Va=new I,Wa=new I,Xa=new I,Hc=new I,Ya=new I,nd=new I,qa=new I;class zt extends je{constructor(t=new Ne,e=new Pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Hc.fromBufferAttribute(h,t),o?Ya.addScaledVector(Hc,u):Ya.addScaledVector(Hc.sub(e),u))}e.add(Ya)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Lr.copy(t.ray).recast(t.near),!(Ha.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Ha,ed)===null||Lr.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,C=x;M<C;M+=3){const A=a.getX(M),b=a.getX(M+1),P=a.getX(M+2);i=$a(this,m,t,n,c,u,h,A,b,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);i=$a(this,o,t,n,c,u,h,y,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,C=x;M<C;M+=3){const A=M,b=M+1,P=M+2;i=$a(this,m,t,n,c,u,h,A,b,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,x=p+1,M=p+2;i=$a(this,o,t,n,c,u,h,y,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function l_(r,t,e,n,i,s,o,a){let l;if(t.side===dn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Mr,a),l===null)return null;qa.copy(a),qa.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:r}}function $a(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Va),r.getVertexPosition(l,Wa),r.getVertexPosition(c,Xa);const u=l_(r,t,e,n,Va,Wa,Xa,nd);if(u){const h=new I;ui.getBarycoord(nd,Va,Wa,Xa,h),i&&(u.uv=ui.getInterpolatedAttribute(i,a,l,c,h,new st)),s&&(u.uv1=ui.getInterpolatedAttribute(s,a,l,c,h,new st)),o&&(u.normal=ui.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};ui.getNormal(Va,Wa,Xa,d.normal),u.face=d,u.barycoord=h}return u}class Sn extends Ne{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(h,2));function g(_,p,m,y,x,M,C,A,b,P,O){const v=M/b,w=C/P,D=M/2,U=C/2,H=A/2,$=b+1,G=P+1;let Y=0,W=0;const at=new I;for(let L=0;L<G;L++){const ut=L*w-U;for(let Gt=0;Gt<$;Gt++){const ht=Gt*v-D;at[_]=ht*y,at[p]=ut*x,at[m]=H,c.push(at.x,at.y,at.z),at[_]=0,at[p]=0,at[m]=A>0?1:-1,u.push(at.x,at.y,at.z),h.push(Gt/b),h.push(1-L/P),Y+=1}}for(let L=0;L<P;L++)for(let ut=0;ut<b;ut++){const Gt=d+ut+$*L,ht=d+ut+$*(L+1),V=d+(ut+1)+$*(L+1),j=d+(ut+1)+$*L;l.push(Gt,ht,j),l.push(ht,V,j),W+=6}a.addGroup(f,W,O),f+=W,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function uo(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function An(r){const t={};for(let e=0;e<r.length;e++){const n=uo(r[e]);for(const i in n)t[i]=n[i]}return t}function c_(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function fm(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const pa={clone:uo,merge:An};var u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends Er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=c_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class dm extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rr=new I,id=new st,rd=new st;class $n extends dm{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=uh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uh*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,id,rd),e.subVectors(rd,id)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Es=-90,As=1;class f_ extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $n(Es,As,t,e);i.layers=this.layers,this.add(i);const s=new $n(Es,As,t,e);s.layers=this.layers,this.add(s);const o=new $n(Es,As,t,e);o.layers=this.layers,this.add(o);const a=new $n(Es,As,t,e);a.layers=this.layers,this.add(a);const l=new $n(Es,As,t,e);l.layers=this.layers,this.add(l);const c=new $n(Es,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class pm extends pn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:oo,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class d_ extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pm(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Sn(5,5,5),s=new qe({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Xi});s.uniforms.tEquirect.value=e;const o=new zt(i,s),a=e.minFilter;return e.minFilter===Xr&&(e.minFilter=xi),new f_(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Vc=new I,p_=new I,m_=new re;class Fr{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Vc.subVectors(n,e).cross(p_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||m_.getNormalMatrix(t),i=this.coplanarPoint(Vc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dr=new hs,Ka=new I;class tf{constructor(t=new Fr,e=new Fr,n=new Fr,i=new Fr,s=new Fr,o=new Fr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-s,d-c,p-f,M-m).normalize(),n[1].setComponents(l+s,d+c,p+f,M+m).normalize(),n[2].setComponents(l+o,d+u,p+g,M+y).normalize(),n[3].setComponents(l-o,d-u,p-g,M-y).normalize(),n[4].setComponents(l-a,d-h,p-_,M-x).normalize(),e===Vi)n[5].setComponents(l+a,d+h,p+_,M+x).normalize();else if(e===Vl)n[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ka.x=i.normal.x>0?t.max.x:t.min.x,Ka.y=i.normal.y>0?t.max.y:t.min.y,Ka.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mm(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function g_(r){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class is extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const y=m*d-o;for(let x=0;x<c;x++){const M=x*h-s;g.push(M,-y,0),_.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const x=y+c*m,M=y+c*(m+1),C=y+1+c*(m+1),A=y+1+c*m;f.push(x,M,A),f.push(M,C,A)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.width,t.height,t.widthSegments,t.heightSegments)}}var __=`#ifdef USE_ALPHAHASH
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
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R_=`float G_BlinnPhong_Implicit( ) {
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,G_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H_=`vec3 transformedNormal = objectNormal;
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
#endif`,V_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:__,alphahash_pars_fragment:v_,alphamap_fragment:x_,alphamap_pars_fragment:M_,alphatest_fragment:y_,alphatest_pars_fragment:S_,aomap_fragment:w_,aomap_pars_fragment:b_,batching_pars_vertex:T_,batching_vertex:E_,begin_vertex:A_,beginnormal_vertex:C_,bsdfs:R_,iridescence_fragment:P_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:I_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:N_,color_fragment:O_,color_pars_fragment:F_,color_pars_vertex:B_,color_vertex:z_,common:k_,cube_uv_reflection_fragment:G_,defaultnormal_vertex:H_,displacementmap_pars_vertex:V_,displacementmap_vertex:W_,emissivemap_fragment:X_,emissivemap_pars_fragment:Y_,colorspace_fragment:q_,colorspace_pars_fragment:$_,envmap_fragment:K_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:J_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:cv,envmap_vertex:Q_,fog_vertex:tv,fog_pars_vertex:ev,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:sv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:hv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:vv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:yv,logdepthbuf_vertex:Sv,map_fragment:wv,map_pars_fragment:bv,map_particle_fragment:Tv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Rv,morphcolor_vertex:Pv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Iv,normal_fragment_begin:Uv,normal_fragment_maps:Nv,normal_pars_fragment:Ov,normal_pars_vertex:Fv,normal_vertex:Bv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:Yv,project_vertex:qv,dithering_fragment:$v,dithering_pars_fragment:Kv,roughnessmap_fragment:Zv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:tx,shadowmask_pars_fragment:ex,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:rx,skinnormal_vertex:sx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:ux,transmission_pars_fragment:hx,uv_pars_fragment:fx,uv_pars_vertex:dx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:_x,backgroundCube_vert:vx,backgroundCube_frag:xx,cube_vert:Mx,cube_frag:yx,depth_vert:Sx,depth_frag:wx,distanceRGBA_vert:bx,distanceRGBA_frag:Tx,equirect_vert:Ex,equirect_frag:Ax,linedashed_vert:Cx,linedashed_frag:Rx,meshbasic_vert:Px,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Ix,meshmatcap_vert:Ux,meshmatcap_frag:Nx,meshnormal_vert:Ox,meshnormal_frag:Fx,meshphong_vert:Bx,meshphong_frag:zx,meshphysical_vert:kx,meshphysical_frag:Gx,meshtoon_vert:Hx,meshtoon_frag:Vx,points_vert:Wx,points_frag:Xx,shadow_vert:Yx,shadow_frag:qx,sprite_vert:$x,sprite_frag:Kx},Lt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ti={basic:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:An([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:An([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:An([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:An([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:An([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:An([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:An([Lt.common,Lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:An([Lt.lights,Lt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ti.physical={uniforms:An([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Za={r:0,b:0,g:0},Ir=new Si,Zx=new ve;function Jx(r,t,e,n,i,s,o){const a=new Kt(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const M=g(y);M===null?m(a,l):M&&M.isColor&&(m(M,1),x=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===ac)?(u===void 0&&(u=new zt(new Sn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:uo(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ir.copy(x.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(Ir)),u.material.toneMapped=Me.getTransfer(M.colorSpace)!==Ie,(h!==M||d!==M.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new zt(new is(2,2),new qe({name:"BackgroundMaterial",uniforms:uo(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Me.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Za,fm(r)),n.buffers.color.setClear(Za.r,Za.g,Za.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function jx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(v,w,D,U,H){let $=!1;const G=h(U,D,w);s!==G&&(s=G,c(s.object)),$=f(v,U,D,H),$&&g(v,U,D,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(v,w,D,U),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function u(v){return r.deleteVertexArray(v)}function h(v,w,D){const U=D.wireframe===!0;let H=n[v.id];H===void 0&&(H={},n[v.id]=H);let $=H[w.id];$===void 0&&($={},H[w.id]=$);let G=$[U];return G===void 0&&(G=d(l()),$[U]=G),G}function d(v){const w=[],D=[],U=[];for(let H=0;H<e;H++)w[H]=0,D[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function f(v,w,D,U){const H=s.attributes,$=w.attributes;let G=0;const Y=D.getAttributes();for(const W in Y)if(Y[W].location>=0){const L=H[W];let ut=$[W];if(ut===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor)),L===void 0||L.attribute!==ut||ut&&L.data!==ut.data)return!0;G++}return s.attributesNum!==G||s.index!==U}function g(v,w,D,U){const H={},$=w.attributes;let G=0;const Y=D.getAttributes();for(const W in Y)if(Y[W].location>=0){let L=$[W];L===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(L=v.instanceColor));const ut={};ut.attribute=L,L&&L.data&&(ut.data=L.data),H[W]=ut,G++}s.attributes=H,s.attributesNum=G,s.index=U}function _(){const v=s.newAttributes;for(let w=0,D=v.length;w<D;w++)v[w]=0}function p(v){m(v,0)}function m(v,w){const D=s.newAttributes,U=s.enabledAttributes,H=s.attributeDivisors;D[v]=1,U[v]===0&&(r.enableVertexAttribArray(v),U[v]=1),H[v]!==w&&(r.vertexAttribDivisor(v,w),H[v]=w)}function y(){const v=s.newAttributes,w=s.enabledAttributes;for(let D=0,U=w.length;D<U;D++)w[D]!==v[D]&&(r.disableVertexAttribArray(D),w[D]=0)}function x(v,w,D,U,H,$,G){G===!0?r.vertexAttribIPointer(v,w,D,H,$):r.vertexAttribPointer(v,w,D,U,H,$)}function M(v,w,D,U){_();const H=U.attributes,$=D.getAttributes(),G=w.defaultAttributeValues;for(const Y in $){const W=$[Y];if(W.location>=0){let at=H[Y];if(at===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const L=at.normalized,ut=at.itemSize,Gt=t.get(at);if(Gt===void 0)continue;const ht=Gt.buffer,V=Gt.type,j=Gt.bytesPerElement,mt=V===r.INT||V===r.UNSIGNED_INT||at.gpuType===Xh;if(at.isInterleavedBufferAttribute){const lt=at.data,Dt=lt.stride,Rt=at.offset;if(lt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)p(W.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let Nt=0;Nt<W.locationSize;Nt++)x(W.location+Nt,ut/W.locationSize,V,L,Dt*j,(Rt+ut/W.locationSize*Nt)*j,mt)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt,at.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<W.locationSize;lt++)p(W.location+lt);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,ut/W.locationSize,V,L,ut*j,ut/W.locationSize*lt*j,mt)}}else if(G!==void 0){const L=G[Y];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(W.location,L);break;case 3:r.vertexAttrib3fv(W.location,L);break;case 4:r.vertexAttrib4fv(W.location,L);break;default:r.vertexAttrib1fv(W.location,L)}}}}y()}function C(){P();for(const v in n){const w=n[v];for(const D in w){const U=w[D];for(const H in U)u(U[H].object),delete U[H];delete w[D]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const w=n[v.id];for(const D in w){const U=w[D];for(const H in U)u(U[H].object),delete U[H];delete w[D]}delete n[v.id]}function b(v){for(const w in n){const D=n[w];if(D[v.id]===void 0)continue;const U=D[v.id];for(const H in U)u(U[H].object),delete U[H];delete D[v.id]}}function P(){O(),o=!0,s!==i&&(s=i,c(s.object))}function O(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:O,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Qx(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_];for(let _=0;_<d.length;_++)e.update(g,n,d[_])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Mi&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const P=b===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ki&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ci&&!P)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const b=t.get("EXT_clip_control");b.clipControlEXT(b.LOWER_LEFT_EXT,b.ZERO_TO_ONE_EXT)}const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:C,maxSamples:A}}function eM(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Fr,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,x=y*4;let M=m.clippingState||null;l.value=M,M=u(g,d,x,f);for(let C=0;C!==x;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=f;x!==_;++x,M+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function nM(r){let t=new WeakMap;function e(o,a){return a===Uu?o.mapping=oo:a===Nu&&(o.mapping=ao),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uu||a===Nu)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new d_(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ef extends dm{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vs=4,sd=[.125,.215,.35,.446,.526,.582],Vr=20,Wc=new ef,od=new Kt;let Xc=null,Yc=0,qc=0,$c=!1;const Br=(1+Math.sqrt(5))/2,Cs=1/Br,ad=[new I(-Br,Cs,0),new I(Br,Cs,0),new I(-Cs,0,Br),new I(Cs,0,Br),new I(0,Br,-Cs),new I(0,Br,Cs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class hh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xc,Yc,qc),this._renderer.xr.enabled=$c,t.scissorTest=!1,Ja(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oo||t.mapping===ao?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Yi,format:Mi,colorSpace:Tr,depthBuffer:!1},i=ld(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iM(s)),this._blurMaterial=rM(s,t,e)}return i}_compileMaterial(t){const e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,Wc)}_sceneToCubeUV(t,e,n,i){const a=new $n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(od),u.toneMapping=fr,u.autoClear=!1;const f=new Pa({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new zt(new Sn,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(od),_=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;Ja(i,y*x,m>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===oo||t.mapping===ao;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ja(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Wc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ad[(i-s-1)%ad.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new zt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Vr-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Vr;p>Vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vr}`);const m=[];let y=0;for(let b=0;b<Vr;++b){const P=b/_,O=Math.exp(-P*P/2);m.push(O),b===0?y+=O:b<p&&(y+=2*O)}for(let b=0;b<m.length;b++)m[b]=m[b]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const M=this._sizeLods[i],C=3*M*(i>x-Vs?i-x+Vs:0),A=4*(this._cubeSize-M);Ja(e,C,A,3*M,2*M),l.setRenderTarget(e),l.render(h,Wc)}}function iM(r){const t=[],e=[],n=[];let i=r;const s=r-Vs+1+sd.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Vs?l=sd[o-r+Vs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),x=new Float32Array(p*g*f),M=new Float32Array(m*g*f);for(let A=0;A<f;A++){const b=A%3*2/3-1,P=A>2?0:-1,O=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];y.set(O,_*g*A),x.set(d,p*g*A);const v=[A,A,A,A,A,A];M.set(v,m*g*A)}const C=new Ne;C.setAttribute("position",new ue(y,_)),C.setAttribute("uv",new ue(x,p)),C.setAttribute("faceIndex",new ue(M,m)),t.push(C),i>Vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ld(r,t,e){const n=new yi(r,t,e);return n.texture.mapping=ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function rM(r,t,e){const n=new Float32Array(Vr),i=new I(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function cd(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function ud(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function nf(){return`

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
	`}function sM(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uu||l===Nu,u=l===oo||l===ao;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new hh(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new hh(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function oM(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Cl("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function aM(r,t,e,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],r.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],r.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,M=y.length;x<M;x+=3){const C=y[x+0],A=y[x+1],b=y[x+2];d.push(C,A,A,b,b,C)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const C=x+0,A=x+1,b=x+2;d.push(C,A,A,b,b,C)}}else return;const p=new(om(d)?hm:um)(d,1);p.version=_;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function lM(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y];for(let y=0;y<_.length;y++)e.update(m,n,_[y])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function cM(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function uM(r,t,e){const n=new WeakMap,i=new Le;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let C=a.attributes.position.count*M,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const b=new Float32Array(C*A*4*h),P=new lm(b,C,A,h);P.type=Ci,P.needsUpdate=!0;const O=M*4;for(let w=0;w<h;w++){const D=m[w],U=y[w],H=x[w],$=C*A*4*w;for(let G=0;G<D.count;G++){const Y=G*O;g===!0&&(i.fromBufferAttribute(D,G),b[$+Y+0]=i.x,b[$+Y+1]=i.y,b[$+Y+2]=i.z,b[$+Y+3]=0),_===!0&&(i.fromBufferAttribute(U,G),b[$+Y+4]=i.x,b[$+Y+5]=i.y,b[$+Y+6]=i.z,b[$+Y+7]=0),p===!0&&(i.fromBufferAttribute(H,G),b[$+Y+8]=i.x,b[$+Y+9]=i.y,b[$+Y+10]=i.z,b[$+Y+11]=H.itemSize===4?i.w:1)}}d={count:h,texture:P,size:new st(C,A)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function hM(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class gm extends pn{constructor(t,e,n,i,s,o,a,l,c,u=Ks){if(u!==Ks&&u!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ks&&(n=ns),n===void 0&&u===co&&(n=lo),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const _m=new pn,hd=new gm(1,1),vm=new lm,xm=new jg,Mm=new pm,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function So(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=fd[i];if(s===void 0&&(s=new Float32Array(i),fd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function en(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function nn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function uc(r,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function fM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2fv(this.addr,t),nn(e,t)}}function pM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;r.uniform3fv(this.addr,t),nn(e,t)}}function mM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4fv(this.addr,t),nn(e,t)}}function gM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;gd.set(n),r.uniformMatrix2fv(this.addr,!1,gd),nn(e,n)}}function _M(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;md.set(n),r.uniformMatrix3fv(this.addr,!1,md),nn(e,n)}}function vM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;pd.set(n),r.uniformMatrix4fv(this.addr,!1,pd),nn(e,n)}}function xM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function MM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2iv(this.addr,t),nn(e,t)}}function yM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;r.uniform3iv(this.addr,t),nn(e,t)}}function SM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4iv(this.addr,t),nn(e,t)}}function wM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function bM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;r.uniform2uiv(this.addr,t),nn(e,t)}}function TM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;r.uniform3uiv(this.addr,t),nn(e,t)}}function EM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;r.uniform4uiv(this.addr,t),nn(e,t)}}function AM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(hd.compareFunction=sm,s=hd):s=_m,e.setTexture2D(t||s,i)}function CM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xm,i)}function RM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mm,i)}function PM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vm,i)}function LM(r){switch(r){case 5126:return fM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return MM;case 35668:case 35672:return yM;case 35669:case 35673:return SM;case 5125:return wM;case 36294:return bM;case 36295:return TM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return PM}}function DM(r,t){r.uniform1fv(this.addr,t)}function IM(r,t){const e=So(t,this.size,2);r.uniform2fv(this.addr,e)}function UM(r,t){const e=So(t,this.size,3);r.uniform3fv(this.addr,e)}function NM(r,t){const e=So(t,this.size,4);r.uniform4fv(this.addr,e)}function OM(r,t){const e=So(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function FM(r,t){const e=So(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function BM(r,t){const e=So(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function zM(r,t){r.uniform1iv(this.addr,t)}function kM(r,t){r.uniform2iv(this.addr,t)}function GM(r,t){r.uniform3iv(this.addr,t)}function HM(r,t){r.uniform4iv(this.addr,t)}function VM(r,t){r.uniform1uiv(this.addr,t)}function WM(r,t){r.uniform2uiv(this.addr,t)}function XM(r,t){r.uniform3uiv(this.addr,t)}function YM(r,t){r.uniform4uiv(this.addr,t)}function qM(r,t,e){const n=this.cache,i=t.length,s=uc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||_m,s[o])}function $M(r,t,e){const n=this.cache,i=t.length,s=uc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||xm,s[o])}function KM(r,t,e){const n=this.cache,i=t.length,s=uc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Mm,s[o])}function ZM(r,t,e){const n=this.cache,i=t.length,s=uc(e,i);en(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||vm,s[o])}function JM(r){switch(r){case 5126:return DM;case 35664:return IM;case 35665:return UM;case 35666:return NM;case 35674:return OM;case 35675:return FM;case 35676:return BM;case 5124:case 35670:return zM;case 35667:case 35671:return kM;case 35668:case 35672:return GM;case 35669:case 35673:return HM;case 5125:return VM;case 36294:return WM;case 36295:return XM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return ZM}}class jM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=LM(e.type)}}class QM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=JM(e.type)}}class ty{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function _d(r,t){r.seq.push(t),r.map[t.id]=t}function ey(r,t,e){const n=r.name,i=n.length;for(Kc.lastIndex=0;;){const s=Kc.exec(n),o=Kc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){_d(e,c===void 0?new jM(a,r,t):new QM(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new ty(a),_d(e,h)),e=h}}}class Rl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);ey(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function vd(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const ny=37297;let iy=0;function ry(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function sy(r){const t=Me.getPrimaries(Me.workingColorSpace),e=Me.getPrimaries(r);let n;switch(t===e?n="":t===Hl&&e===Gl?n="LinearDisplayP3ToLinearSRGB":t===Gl&&e===Hl&&(n="LinearSRGBToLinearDisplayP3"),r){case Tr:case lc:return[n,"LinearTransferOETF"];case hn:case jh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function xd(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+ry(r.getShaderSource(t),o)}else return i}function oy(r,t){const e=sy(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ay(r,t){let e;switch(t){case Vp:e="Linear";break;case Wp:e="Reinhard";break;case Xp:e="Cineon";break;case Wh:e="ACESFilmic";break;case Yp:e="AgX";break;case qp:e="Neutral";break;case Rg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ja=new I;function ly(){Me.getLuminanceCoefficients(ja);const r=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function uy(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hy(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ho(r){return r!==""}function Md(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(r){return r.replace(fy,py)}const dy=new Map;function py(r,t){let e=ie[t];if(e===void 0){const n=dy.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}const my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(r){return r.replace(my,gy)}function gy(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function wd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function _y(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===kp?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function vy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case oo:case ao:t="ENVMAP_TYPE_CUBE";break;case ac:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xy(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ao:t="ENVMAP_MODE_REFRACTION";break}return t}function My(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Hp:t="ENVMAP_BLENDING_MULTIPLY";break;case Ag:t="ENVMAP_BLENDING_MIX";break;case Cg:t="ENVMAP_BLENDING_ADD";break}return t}function yy(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Sy(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_y(e),c=vy(e),u=xy(e),h=My(e),d=yy(e),f=cy(e),g=uy(s),_=i.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(p=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fr?"#define TONE_MAPPING":"",e.toneMapping!==fr?ie.tonemapping_pars_fragment:"",e.toneMapping!==fr?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,oy("linearToOutputTexel",e.outputColorSpace),ly(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=fh(o),o=Md(o,e),o=yd(o,e),a=fh(a),a=Md(a,e),a=yd(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+p+o,M=y+m+a,C=vd(i,i.VERTEX_SHADER,x),A=vd(i,i.FRAGMENT_SHADER,M);i.attachShader(_,C),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(w){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(C).trim(),H=i.getShaderInfoLog(A).trim();let $=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,A);else{const Y=xd(i,C,"vertex"),W=xd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+Y+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||H==="")&&(G=!1);G&&(w.diagnostics={runnable:$,programLog:D,vertexShader:{log:U,prefix:p},fragmentShader:{log:H,prefix:m}})}i.deleteShader(C),i.deleteShader(A),P=new Rl(i,_),O=hy(i,_)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let O;this.getAttributes=function(){return O===void 0&&b(this),O};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,ny)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}let wy=0;class by{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ty(t),e.set(t,n)),n}}class Ty{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}}function Ey(r,t,e,n,i,s,o){const a=new Qh,l=new by,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,f=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,D,U,H){const $=U.fog,G=H.geometry,Y=v.isMeshStandardMaterial?U.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||Y),at=W&&W.mapping===ac?W.image.height:null,L=_[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Gt=ut!==void 0?ut.length:0;let ht=0;G.morphAttributes.position!==void 0&&(ht=1),G.morphAttributes.normal!==void 0&&(ht=2),G.morphAttributes.color!==void 0&&(ht=3);let V,j,mt,lt;if(L){const Pt=Ti[L];V=Pt.vertexShader,j=Pt.fragmentShader}else V=v.vertexShader,j=v.fragmentShader,l.update(v),mt=l.getVertexShaderID(v),lt=l.getFragmentShaderID(v);const Dt=r.getRenderTarget(),Rt=H.isInstancedMesh===!0,Nt=H.isBatchedMesh===!0,kt=!!v.map,Q=!!v.matcap,R=!!W,ot=!!v.aoMap,ct=!!v.lightMap,it=!!v.bumpMap,N=!!v.normalMap,At=!!v.displacementMap,gt=!!v.emissiveMap,T=!!v.metalnessMap,S=!!v.roughnessMap,F=v.anisotropy>0,Z=v.clearcoat>0,tt=v.dispersion>0,J=v.iridescence>0,It=v.sheen>0,dt=v.transmission>0,yt=F&&!!v.anisotropyMap,Zt=Z&&!!v.clearcoatMap,ft=Z&&!!v.clearcoatNormalMap,Ct=Z&&!!v.clearcoatRoughnessMap,Ut=J&&!!v.iridescenceMap,qt=J&&!!v.iridescenceThicknessMap,Tt=It&&!!v.sheenColorMap,te=It&&!!v.sheenRoughnessMap,$t=!!v.specularMap,ne=!!v.specularColorMap,B=!!v.specularIntensityMap,rt=dt&&!!v.transmissionMap,K=dt&&!!v.thicknessMap,et=!!v.gradientMap,_t=!!v.alphaMap,xt=v.alphaTest>0,nt=!!v.alphaHash,Ft=!!v.extensions;let St=fr;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(St=r.toneMapping);const Vt={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:j,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Nt,batchingColor:Nt&&H._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&H.instanceColor!==null,instancingMorph:Rt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?r.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Tr,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:Q,envMap:R,envMapMode:R&&W.mapping,envMapCubeUVHeight:at,aoMap:ot,lightMap:ct,bumpMap:it,normalMap:N,displacementMap:f&&At,emissiveMap:gt,normalMapObjectSpace:N&&v.normalMapType===Ig,normalMapTangentSpace:N&&v.normalMapType===rm,metalnessMap:T,roughnessMap:S,anisotropy:F,anisotropyMap:yt,clearcoat:Z,clearcoatMap:Zt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Ct,dispersion:tt,iridescence:J,iridescenceMap:Ut,iridescenceThicknessMap:qt,sheen:It,sheenColorMap:Tt,sheenRoughnessMap:te,specularMap:$t,specularColorMap:ne,specularIntensityMap:B,transmission:dt,transmissionMap:rt,thicknessMap:K,gradientMap:et,opaque:v.transparent===!1&&v.blending===$s&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:xt,alphaHash:nt,combine:v.combine,mapUv:kt&&p(v.map.channel),aoMapUv:ot&&p(v.aoMap.channel),lightMapUv:ct&&p(v.lightMap.channel),bumpMapUv:it&&p(v.bumpMap.channel),normalMapUv:N&&p(v.normalMap.channel),displacementMapUv:At&&p(v.displacementMap.channel),emissiveMapUv:gt&&p(v.emissiveMap.channel),metalnessMapUv:T&&p(v.metalnessMap.channel),roughnessMapUv:S&&p(v.roughnessMap.channel),anisotropyMapUv:yt&&p(v.anisotropyMap.channel),clearcoatMapUv:Zt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:ft&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(v.sheenRoughnessMap.channel),specularMapUv:$t&&p(v.specularMap.channel),specularColorMapUv:ne&&p(v.specularColorMap.channel),specularIntensityMapUv:B&&p(v.specularIntensityMap.channel),transmissionMapUv:rt&&p(v.transmissionMap.channel),thicknessMapUv:K&&p(v.thicknessMap.channel),alphaMapUv:_t&&p(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(N||F),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(kt||_t),fog:!!$,useFog:v.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:St,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ft&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&v.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function y(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)w.push(D),w.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(x(w,v),M(w,v),w.push(r.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function x(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function M(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),v.push(a.mask)}function C(v){const w=_[v.type];let D;if(w){const U=Ti[w];D=pa.clone(U.uniforms)}else D=v.uniforms;return D}function A(v,w){let D;for(let U=0,H=u.length;U<H;U++){const $=u[U];if($.cacheKey===w){D=$,++D.usedTimes;break}}return D===void 0&&(D=new Sy(r,w,v,s),u.push(D)),D}function b(v){if(--v.usedTimes===0){const w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),v.destroy()}}function P(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:C,acquireProgram:A,releaseProgram:b,releaseShaderCache:P,programs:u,dispose:O}}function Ay(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Cy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function bd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Td(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,f,g,_,p){let m=r[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},r[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function a(h,d,f,g,_,p){const m=o(h,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,d,f,g,_,p){const m=o(h,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||Cy),n.length>1&&n.sort(d||bd),i.length>1&&i.sort(d||bd)}function u(){for(let h=t,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function Ry(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Td,r.set(n,[o])):i>=s.length?(o=new Td,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Py(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Kt};break;case"SpotLight":e={position:new I,direction:new I,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function Ly(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Dy=0;function Iy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Uy(r){const t=new Py,e=Ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new ve,o=new ve;function a(c){let u=0,h=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,x=0,M=0,C=0,A=0,b=0;c.sort(Iy);for(let O=0,v=c.length;O<v;O++){const w=c[O],D=w.color,U=w.intensity,H=w.distance,$=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=D.r*U,h+=D.g*U,d+=D.b*U;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],U);b++}else if(w.isDirectionalLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Y=w.shadow,W=e.get(w);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=w.shadow.matrix,y++}n.directional[f]=G,f++}else if(w.isSpotLight){const G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(D).multiplyScalar(U),G.distance=H,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[_]=G;const Y=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,Y.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[_]=Y.matrix,w.castShadow){const W=e.get(w);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=$,M++}_++}else if(w.isRectAreaLight){const G=t.get(w);G.color.copy(D).multiplyScalar(U),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=G,p++}else if(w.isPointLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){const Y=w.shadow,W=e.get(w);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=w.shadow.matrix,x++}n.point[g]=G,g++}else if(w.isHemisphereLight){const G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(U),G.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[m]=G,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=b,n.version=Dy++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),h++}else if(x.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function Ed(r){const t=new Uy(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ny(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Ed(r),t.set(i,[a])):s>=o.length?(a=new Ed(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Oy extends Er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fy extends Er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`;function ky(r,t,e){let n=new tf;const i=new st,s=new st,o=new Le,a=new Oy({depthPacking:Dg}),l=new Fy,c={},u=e.maxTextureSize,h={[Mr]:dn,[dn]:Mr,[In]:In},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:By,fragmentShader:zy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new zt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kp;let m=this.type;this.render=function(A,b,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const O=r.getRenderTarget(),v=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Xi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==zi&&this.type===zi,H=m===zi&&this.type!==zi;for(let $=0,G=A.length;$<G;$++){const Y=A[$],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const at=W.getFrameExtents();if(i.multiply(at),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/at.x),i.x=s.x*at.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/at.y),i.y=s.y*at.y,W.mapSize.y=s.y)),W.map===null||U===!0||H===!0){const ut=this.type!==zi?{minFilter:On,magFilter:On}:{};W.map!==null&&W.map.dispose(),W.map=new yi(i.x,i.y,ut),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const L=W.getViewportCount();for(let ut=0;ut<L;ut++){const Gt=W.getViewport(ut);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),D.viewport(o),W.updateMatrices(Y,ut),n=W.getFrustum(),M(b,P,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===zi&&y(W,P),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(O,v,w)};function y(A,b){const P=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(b,null,P,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(b,null,P,f,_,null)}function x(A,b,P,O){let v=null;const w=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)v=w;else if(v=P.isPointLight===!0?l:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const D=v.uuid,U=b.uuid;let H=c[D];H===void 0&&(H={},c[D]=H);let $=H[U];$===void 0&&($=v.clone(),H[U]=$,b.addEventListener("dispose",C)),v=$}if(v.visible=b.visible,v.wireframe=b.wireframe,O===zi?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=r.properties.get(v);D.light=P}return v}function M(A,b,P,O,v){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===zi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const U=t.update(A),H=A.material;if(Array.isArray(H)){const $=U.groups;for(let G=0,Y=$.length;G<Y;G++){const W=$[G],at=H[W.materialIndex];if(at&&at.visible){const L=x(A,at,O,v);A.onBeforeShadow(r,A,b,P,U,L,W),r.renderBufferDirect(P,null,U,L,A,W),A.onAfterShadow(r,A,b,P,U,L,W)}}}else if(H.visible){const $=x(A,H,O,v);A.onBeforeShadow(r,A,b,P,U,$,null),r.renderBufferDirect(P,null,U,$,A,null),A.onAfterShadow(r,A,b,P,U,$,null)}}const D=A.children;for(let U=0,H=D.length;U<H;U++)M(D[U],b,P,O,v)}function C(A){A.target.removeEventListener("dispose",C);for(const P in c){const O=c[P],v=A.target.uuid;v in O&&(O[v].dispose(),delete O[v])}}}const Gy={[Au]:Cu,[Ru]:Du,[Pu]:Iu,[so]:Lu,[Cu]:Au,[Du]:Ru,[Iu]:Pu,[Lu]:so};function Hy(r){function t(){let B=!1;const rt=new Le;let K=null;const et=new Le(0,0,0,0);return{setMask:function(_t){K!==_t&&!B&&(r.colorMask(_t,_t,_t,_t),K=_t)},setLocked:function(_t){B=_t},setClear:function(_t,xt,nt,Ft,St){St===!0&&(_t*=Ft,xt*=Ft,nt*=Ft),rt.set(_t,xt,nt,Ft),et.equals(rt)===!1&&(r.clearColor(_t,xt,nt,Ft),et.copy(rt))},reset:function(){B=!1,K=null,et.set(-1,0,0,0)}}}function e(){let B=!1,rt=!1,K=null,et=null,_t=null;return{setReversed:function(xt){rt=xt},setTest:function(xt){xt?mt(r.DEPTH_TEST):lt(r.DEPTH_TEST)},setMask:function(xt){K!==xt&&!B&&(r.depthMask(xt),K=xt)},setFunc:function(xt){if(rt&&(xt=Gy[xt]),et!==xt){switch(xt){case Au:r.depthFunc(r.NEVER);break;case Cu:r.depthFunc(r.ALWAYS);break;case Ru:r.depthFunc(r.LESS);break;case so:r.depthFunc(r.LEQUAL);break;case Pu:r.depthFunc(r.EQUAL);break;case Lu:r.depthFunc(r.GEQUAL);break;case Du:r.depthFunc(r.GREATER);break;case Iu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=xt}},setLocked:function(xt){B=xt},setClear:function(xt){_t!==xt&&(r.clearDepth(xt),_t=xt)},reset:function(){B=!1,K=null,et=null,_t=null}}}function n(){let B=!1,rt=null,K=null,et=null,_t=null,xt=null,nt=null,Ft=null,St=null;return{setTest:function(Vt){B||(Vt?mt(r.STENCIL_TEST):lt(r.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!B&&(r.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,Pt,Et){(K!==Vt||et!==Pt||_t!==Et)&&(r.stencilFunc(Vt,Pt,Et),K=Vt,et=Pt,_t=Et)},setOp:function(Vt,Pt,Et){(xt!==Vt||nt!==Pt||Ft!==Et)&&(r.stencilOp(Vt,Pt,Et),xt=Vt,nt=Pt,Ft=Et)},setLocked:function(Vt){B=Vt},setClear:function(Vt){St!==Vt&&(r.clearStencil(Vt),St=Vt)},reset:function(){B=!1,rt=null,K=null,et=null,_t=null,xt=null,nt=null,Ft=null,St=null}}}const i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,d=[],f=null,g=!1,_=null,p=null,m=null,y=null,x=null,M=null,C=null,A=new Kt(0,0,0),b=0,P=!1,O=null,v=null,w=null,D=null,U=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,G=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=G>=2);let W=null,at={};const L=r.getParameter(r.SCISSOR_BOX),ut=r.getParameter(r.VIEWPORT),Gt=new Le().fromArray(L),ht=new Le().fromArray(ut);function V(B,rt,K,et){const _t=new Uint8Array(4),xt=r.createTexture();r.bindTexture(B,xt),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let nt=0;nt<K;nt++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(rt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(rt+nt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return xt}const j={};j[r.TEXTURE_2D]=V(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=V(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[r.TEXTURE_2D_ARRAY]=V(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=V(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),mt(r.DEPTH_TEST),s.setFunc(so),ct(!1),it(Ff),mt(r.CULL_FACE),R(Xi);function mt(B){c[B]!==!0&&(r.enable(B),c[B]=!0)}function lt(B){c[B]!==!1&&(r.disable(B),c[B]=!1)}function Dt(B,rt){return u[B]!==rt?(r.bindFramebuffer(B,rt),u[B]=rt,B===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=rt),B===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=rt),!0):!1}function Rt(B,rt){let K=d,et=!1;if(B){K=h.get(rt),K===void 0&&(K=[],h.set(rt,K));const _t=B.textures;if(K.length!==_t.length||K[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,nt=_t.length;xt<nt;xt++)K[xt]=r.COLOR_ATTACHMENT0+xt;K.length=_t.length,et=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,et=!0);et&&r.drawBuffers(K)}function Nt(B){return f!==B?(r.useProgram(B),f=B,!0):!1}const kt={[Hr]:r.FUNC_ADD,[ug]:r.FUNC_SUBTRACT,[hg]:r.FUNC_REVERSE_SUBTRACT};kt[fg]=r.MIN,kt[dg]=r.MAX;const Q={[pg]:r.ZERO,[mg]:r.ONE,[gg]:r.SRC_COLOR,[Tu]:r.SRC_ALPHA,[Sg]:r.SRC_ALPHA_SATURATE,[Mg]:r.DST_COLOR,[vg]:r.DST_ALPHA,[_g]:r.ONE_MINUS_SRC_COLOR,[Eu]:r.ONE_MINUS_SRC_ALPHA,[yg]:r.ONE_MINUS_DST_COLOR,[xg]:r.ONE_MINUS_DST_ALPHA,[wg]:r.CONSTANT_COLOR,[bg]:r.ONE_MINUS_CONSTANT_COLOR,[Tg]:r.CONSTANT_ALPHA,[Eg]:r.ONE_MINUS_CONSTANT_ALPHA};function R(B,rt,K,et,_t,xt,nt,Ft,St,Vt){if(B===Xi){g===!0&&(lt(r.BLEND),g=!1);return}if(g===!1&&(mt(r.BLEND),g=!0),B!==cg){if(B!==_||Vt!==P){if((p!==Hr||x!==Hr)&&(r.blendEquation(r.FUNC_ADD),p=Hr,x=Hr),Vt)switch(B){case $s:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.ONE,r.ONE);break;case Bf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zf:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $s:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zf:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}m=null,y=null,M=null,C=null,A.set(0,0,0),b=0,_=B,P=Vt}return}_t=_t||rt,xt=xt||K,nt=nt||et,(rt!==p||_t!==x)&&(r.blendEquationSeparate(kt[rt],kt[_t]),p=rt,x=_t),(K!==m||et!==y||xt!==M||nt!==C)&&(r.blendFuncSeparate(Q[K],Q[et],Q[xt],Q[nt]),m=K,y=et,M=xt,C=nt),(Ft.equals(A)===!1||St!==b)&&(r.blendColor(Ft.r,Ft.g,Ft.b,St),A.copy(Ft),b=St),_=B,P=!1}function ot(B,rt){B.side===In?lt(r.CULL_FACE):mt(r.CULL_FACE);let K=B.side===dn;rt&&(K=!K),ct(K),B.blending===$s&&B.transparent===!1?R(Xi):R(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),i.setMask(B.colorWrite);const et=B.stencilWrite;o.setTest(et),et&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),At(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ct(B){O!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),O=B)}function it(B){B!==ag?(mt(r.CULL_FACE),B!==v&&(B===Ff?r.cullFace(r.BACK):B===lg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):lt(r.CULL_FACE),v=B}function N(B){B!==w&&($&&r.lineWidth(B),w=B)}function At(B,rt,K){B?(mt(r.POLYGON_OFFSET_FILL),(D!==rt||U!==K)&&(r.polygonOffset(rt,K),D=rt,U=K)):lt(r.POLYGON_OFFSET_FILL)}function gt(B){B?mt(r.SCISSOR_TEST):lt(r.SCISSOR_TEST)}function T(B){B===void 0&&(B=r.TEXTURE0+H-1),W!==B&&(r.activeTexture(B),W=B)}function S(B,rt,K){K===void 0&&(W===null?K=r.TEXTURE0+H-1:K=W);let et=at[K];et===void 0&&(et={type:void 0,texture:void 0},at[K]=et),(et.type!==B||et.texture!==rt)&&(W!==K&&(r.activeTexture(K),W=K),r.bindTexture(B,rt||j[B]),et.type=B,et.texture=rt)}function F(){const B=at[W];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{r.texSubImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Zt(){try{r.texStorage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{r.texStorage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{r.texImage2D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{r.texImage3D.apply(r,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qt(B){Gt.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),Gt.copy(B))}function Tt(B){ht.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),ht.copy(B))}function te(B,rt){let K=l.get(rt);K===void 0&&(K=new WeakMap,l.set(rt,K));let et=K.get(B);et===void 0&&(et=r.getUniformBlockIndex(rt,B.name),K.set(B,et))}function $t(B,rt){const et=l.get(rt).get(B);a.get(rt)!==et&&(r.uniformBlockBinding(rt,et,B.__bindingPointIndex),a.set(rt,et))}function ne(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},W=null,at={},u={},h=new WeakMap,d=[],f=null,g=!1,_=null,p=null,m=null,y=null,x=null,M=null,C=null,A=new Kt(0,0,0),b=0,P=!1,O=null,v=null,w=null,D=null,U=null,Gt.set(0,0,r.canvas.width,r.canvas.height),ht.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:mt,disable:lt,bindFramebuffer:Dt,drawBuffers:Rt,useProgram:Nt,setBlending:R,setMaterial:ot,setFlipSided:ct,setCullFace:it,setLineWidth:N,setPolygonOffset:At,setScissorTest:gt,activeTexture:T,bindTexture:S,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:tt,texImage2D:Ct,texImage3D:Ut,updateUBOMapping:te,uniformBlockBinding:$t,texStorage2D:Zt,texStorage3D:ft,texSubImage2D:J,texSubImage3D:It,compressedTexSubImage2D:dt,compressedTexSubImage3D:yt,scissor:qt,viewport:Tt,reset:ne}}function Ad(r,t,e,n){const i=Vy(n);switch(e){case jp:return r*t;case tm:return r*t;case em:return r*t*2;case $h:return r*t/i.components*i.byteLength;case Kh:return r*t/i.components*i.byteLength;case nm:return r*t*2/i.components*i.byteLength;case Zh:return r*t*2/i.components*i.byteLength;case Qp:return r*t*3/i.components*i.byteLength;case Mi:return r*t*4/i.components*i.byteLength;case Jh:return r*t*4/i.components*i.byteLength;case wl:case bl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Tl:case El:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bu:case ku:return Math.max(r,16)*Math.max(t,8)/4;case Fu:case zu:return Math.max(r,8)*Math.max(t,8)/2;case Gu:case Hu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Wu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case qu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case $u:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ku:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ju:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Al:case rh:case sh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case im:case oh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ah:case lh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vy(r){switch(r){case Ki:case Kp:return{byteLength:1,components:1};case fa:case Zp:case Yi:return{byteLength:2,components:1};case Yh:case qh:return{byteLength:2,components:4};case ns:case Xh:case Ci:return{byteLength:4,components:1};case Jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Wy(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return f?new OffscreenCanvas(T,S):da("canvas")}function _(T,S,F){let Z=1;const tt=gt(T);if((tt.width>F||tt.height>F)&&(Z=F/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const J=Math.floor(Z*tt.width),It=Math.floor(Z*tt.height);h===void 0&&(h=g(J,It));const dt=S?g(J,It):h;return dt.width=J,dt.height=It,dt.getContext("2d").drawImage(T,0,0,J,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+It+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function p(T){return T.generateMipmaps&&T.minFilter!==On&&T.minFilter!==xi}function m(T){r.generateMipmap(T)}function y(T,S,F,Z,tt=!1){if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=S;if(S===r.RED&&(F===r.FLOAT&&(J=r.R32F),F===r.HALF_FLOAT&&(J=r.R16F),F===r.UNSIGNED_BYTE&&(J=r.R8)),S===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(J=r.R8UI),F===r.UNSIGNED_SHORT&&(J=r.R16UI),F===r.UNSIGNED_INT&&(J=r.R32UI),F===r.BYTE&&(J=r.R8I),F===r.SHORT&&(J=r.R16I),F===r.INT&&(J=r.R32I)),S===r.RG&&(F===r.FLOAT&&(J=r.RG32F),F===r.HALF_FLOAT&&(J=r.RG16F),F===r.UNSIGNED_BYTE&&(J=r.RG8)),S===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(J=r.RG8UI),F===r.UNSIGNED_SHORT&&(J=r.RG16UI),F===r.UNSIGNED_INT&&(J=r.RG32UI),F===r.BYTE&&(J=r.RG8I),F===r.SHORT&&(J=r.RG16I),F===r.INT&&(J=r.RG32I)),S===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(J=r.RGB8UI),F===r.UNSIGNED_SHORT&&(J=r.RGB16UI),F===r.UNSIGNED_INT&&(J=r.RGB32UI),F===r.BYTE&&(J=r.RGB8I),F===r.SHORT&&(J=r.RGB16I),F===r.INT&&(J=r.RGB32I)),S===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),F===r.UNSIGNED_INT&&(J=r.RGBA32UI),F===r.BYTE&&(J=r.RGBA8I),F===r.SHORT&&(J=r.RGBA16I),F===r.INT&&(J=r.RGBA32I)),S===r.RGB&&F===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),S===r.RGBA){const It=tt?kl:Me.getTransfer(Z);F===r.FLOAT&&(J=r.RGBA32F),F===r.HALF_FLOAT&&(J=r.RGBA16F),F===r.UNSIGNED_BYTE&&(J=It===Ie?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(T,S){let F;return T?S===null||S===ns||S===lo?F=r.DEPTH24_STENCIL8:S===Ci?F=r.DEPTH32F_STENCIL8:S===fa&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ns||S===lo?F=r.DEPTH_COMPONENT24:S===Ci?F=r.DEPTH_COMPONENT32F:S===fa&&(F=r.DEPTH_COMPONENT16),F}function M(T,S){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==On&&T.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){const S=T.target;S.removeEventListener("dispose",C),b(S),S.isVideoTexture&&u.delete(S)}function A(T){const S=T.target;S.removeEventListener("dispose",A),O(S)}function b(T){const S=n.get(T);if(S.__webglInit===void 0)return;const F=T.source,Z=d.get(F);if(Z){const tt=Z[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&P(T),Object.keys(Z).length===0&&d.delete(F)}n.remove(T)}function P(T){const S=n.get(T);r.deleteTexture(S.__webglTexture);const F=T.source,Z=d.get(F);delete Z[S.__cacheKey],o.memory.textures--}function O(T){const S=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let tt=0;tt<S.__webglFramebuffer[Z].length;tt++)r.deleteFramebuffer(S.__webglFramebuffer[Z][tt]);else r.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)r.deleteFramebuffer(S.__webglFramebuffer[Z]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=T.textures;for(let Z=0,tt=F.length;Z<tt;Z++){const J=n.get(F[Z]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(F[Z])}n.remove(T)}let v=0;function w(){v=0}function D(){const T=v;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),v+=1,T}function U(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function H(T,S){const F=n.get(T);if(T.isVideoTexture&&N(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(F,T,S);return}}e.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+S)}function $(T,S){const F=n.get(T);if(T.version>0&&F.__version!==T.version){ht(F,T,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+S)}function G(T,S){const F=n.get(T);if(T.version>0&&F.__version!==T.version){ht(F,T,S);return}e.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+S)}function Y(T,S){const F=n.get(T);if(T.version>0&&F.__version!==T.version){V(F,T,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+S)}const W={[ha]:r.REPEAT,[Wr]:r.CLAMP_TO_EDGE,[Ou]:r.MIRRORED_REPEAT},at={[On]:r.NEAREST,[Pg]:r.NEAREST_MIPMAP_NEAREST,[Da]:r.NEAREST_MIPMAP_LINEAR,[xi]:r.LINEAR,[Mc]:r.LINEAR_MIPMAP_NEAREST,[Xr]:r.LINEAR_MIPMAP_LINEAR},L={[Ug]:r.NEVER,[kg]:r.ALWAYS,[Ng]:r.LESS,[sm]:r.LEQUAL,[Og]:r.EQUAL,[zg]:r.GEQUAL,[Fg]:r.GREATER,[Bg]:r.NOTEQUAL};function ut(T,S){if(S.type===Ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xi||S.magFilter===Mc||S.magFilter===Da||S.magFilter===Xr||S.minFilter===xi||S.minFilter===Mc||S.minFilter===Da||S.minFilter===Xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(T,r.TEXTURE_WRAP_S,W[S.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,W[S.wrapT]),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,W[S.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,at[S.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,L[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===On||S.minFilter!==Da&&S.minFilter!==Xr||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");r.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(T,S){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));const Z=S.source;let tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));const J=U(S);if(J!==T.__cacheKey){tt[J]===void 0&&(tt[J]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,F=!0),tt[J].usedTimes++;const It=tt[T.__cacheKey];It!==void 0&&(tt[T.__cacheKey].usedTimes--,It.usedTimes===0&&P(S)),T.__cacheKey=J,T.__webglTexture=tt[J].texture}return F}function ht(T,S,F){let Z=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=r.TEXTURE_3D);const tt=Gt(T,S),J=S.source;e.bindTexture(Z,T.__webglTexture,r.TEXTURE0+F);const It=n.get(J);if(J.version!==It.__version||tt===!0){e.activeTexture(r.TEXTURE0+F);const dt=Me.getPrimaries(Me.workingColorSpace),yt=S.colorSpace===or?null:Me.getPrimaries(S.colorSpace),Zt=S.colorSpace===or||dt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ft=_(S.image,!1,i.maxTextureSize);ft=At(S,ft);const Ct=s.convert(S.format,S.colorSpace),Ut=s.convert(S.type);let qt=y(S.internalFormat,Ct,Ut,S.colorSpace,S.isVideoTexture);ut(Z,S);let Tt;const te=S.mipmaps,$t=S.isVideoTexture!==!0,ne=It.__version===void 0||tt===!0,B=J.dataReady,rt=M(S,ft);if(S.isDepthTexture)qt=x(S.format===co,S.type),ne&&($t?e.texStorage2D(r.TEXTURE_2D,1,qt,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,qt,ft.width,ft.height,0,Ct,Ut,null));else if(S.isDataTexture)if(te.length>0){$t&&ne&&e.texStorage2D(r.TEXTURE_2D,rt,qt,te[0].width,te[0].height);for(let K=0,et=te.length;K<et;K++)Tt=te[K],$t?B&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Tt.width,Tt.height,Ct,Ut,Tt.data):e.texImage2D(r.TEXTURE_2D,K,qt,Tt.width,Tt.height,0,Ct,Ut,Tt.data);S.generateMipmaps=!1}else $t?(ne&&e.texStorage2D(r.TEXTURE_2D,rt,qt,ft.width,ft.height),B&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft.width,ft.height,Ct,Ut,ft.data)):e.texImage2D(r.TEXTURE_2D,0,qt,ft.width,ft.height,0,Ct,Ut,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$t&&ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,rt,qt,te[0].width,te[0].height,ft.depth);for(let K=0,et=te.length;K<et;K++)if(Tt=te[K],S.format!==Mi)if(Ct!==null)if($t){if(B)if(S.layerUpdates.size>0){const _t=Ad(Tt.width,Tt.height,S.format,S.type);for(const xt of S.layerUpdates){const nt=Tt.data.subarray(xt*_t/Tt.data.BYTES_PER_ELEMENT,(xt+1)*_t/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,xt,Tt.width,Tt.height,1,Ct,nt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Tt.width,Tt.height,ft.depth,Ct,Tt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,qt,Tt.width,Tt.height,ft.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?B&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Tt.width,Tt.height,ft.depth,Ct,Ut,Tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,qt,Tt.width,Tt.height,ft.depth,0,Ct,Ut,Tt.data)}else{$t&&ne&&e.texStorage2D(r.TEXTURE_2D,rt,qt,te[0].width,te[0].height);for(let K=0,et=te.length;K<et;K++)Tt=te[K],S.format!==Mi?Ct!==null?$t?B&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,qt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?B&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Tt.width,Tt.height,Ct,Ut,Tt.data):e.texImage2D(r.TEXTURE_2D,K,qt,Tt.width,Tt.height,0,Ct,Ut,Tt.data)}else if(S.isDataArrayTexture)if($t){if(ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,rt,qt,ft.width,ft.height,ft.depth),B)if(S.layerUpdates.size>0){const K=Ad(ft.width,ft.height,S.format,S.type);for(const et of S.layerUpdates){const _t=ft.data.subarray(et*K/ft.data.BYTES_PER_ELEMENT,(et+1)*K/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,Ct,Ut,_t)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ct,Ut,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,qt,ft.width,ft.height,ft.depth,0,Ct,Ut,ft.data);else if(S.isData3DTexture)$t?(ne&&e.texStorage3D(r.TEXTURE_3D,rt,qt,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ct,Ut,ft.data)):e.texImage3D(r.TEXTURE_3D,0,qt,ft.width,ft.height,ft.depth,0,Ct,Ut,ft.data);else if(S.isFramebufferTexture){if(ne)if($t)e.texStorage2D(r.TEXTURE_2D,rt,qt,ft.width,ft.height);else{let K=ft.width,et=ft.height;for(let _t=0;_t<rt;_t++)e.texImage2D(r.TEXTURE_2D,_t,qt,K,et,0,Ct,Ut,null),K>>=1,et>>=1}}else if(te.length>0){if($t&&ne){const K=gt(te[0]);e.texStorage2D(r.TEXTURE_2D,rt,qt,K.width,K.height)}for(let K=0,et=te.length;K<et;K++)Tt=te[K],$t?B&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Ct,Ut,Tt):e.texImage2D(r.TEXTURE_2D,K,qt,Ct,Ut,Tt);S.generateMipmaps=!1}else if($t){if(ne){const K=gt(ft);e.texStorage2D(r.TEXTURE_2D,rt,qt,K.width,K.height)}B&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ct,Ut,ft)}else e.texImage2D(r.TEXTURE_2D,0,qt,Ct,Ut,ft);p(S)&&m(Z),It.__version=J.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function V(T,S,F){if(S.image.length!==6)return;const Z=Gt(T,S),tt=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+F);const J=n.get(tt);if(tt.version!==J.__version||Z===!0){e.activeTexture(r.TEXTURE0+F);const It=Me.getPrimaries(Me.workingColorSpace),dt=S.colorSpace===or?null:Me.getPrimaries(S.colorSpace),yt=S.colorSpace===or||It===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,ft=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!Zt&&!ft?Ct[et]=_(S.image[et],!0,i.maxCubemapSize):Ct[et]=ft?S.image[et].image:S.image[et],Ct[et]=At(S,Ct[et]);const Ut=Ct[0],qt=s.convert(S.format,S.colorSpace),Tt=s.convert(S.type),te=y(S.internalFormat,qt,Tt,S.colorSpace),$t=S.isVideoTexture!==!0,ne=J.__version===void 0||Z===!0,B=tt.dataReady;let rt=M(S,Ut);ut(r.TEXTURE_CUBE_MAP,S);let K;if(Zt){$t&&ne&&e.texStorage2D(r.TEXTURE_CUBE_MAP,rt,te,Ut.width,Ut.height);for(let et=0;et<6;et++){K=Ct[et].mipmaps;for(let _t=0;_t<K.length;_t++){const xt=K[_t];S.format!==Mi?qt!==null?$t?B&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,xt.width,xt.height,qt,xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,te,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,xt.width,xt.height,qt,Tt,xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,te,xt.width,xt.height,0,qt,Tt,xt.data)}}}else{if(K=S.mipmaps,$t&&ne){K.length>0&&rt++;const et=gt(Ct[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,rt,te,et.width,et.height)}for(let et=0;et<6;et++)if(ft){$t?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,qt,Tt,Ct[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,Ct[et].width,Ct[et].height,0,qt,Tt,Ct[et].data);for(let _t=0;_t<K.length;_t++){const nt=K[_t].image[et].image;$t?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,nt.width,nt.height,qt,Tt,nt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,te,nt.width,nt.height,0,qt,Tt,nt.data)}}else{$t?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,qt,Tt,Ct[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,qt,Tt,Ct[et]);for(let _t=0;_t<K.length;_t++){const xt=K[_t];$t?B&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,qt,Tt,xt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,te,qt,Tt,xt.image[et])}}}p(S)&&m(r.TEXTURE_CUBE_MAP),J.__version=tt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function j(T,S,F,Z,tt,J){const It=s.convert(F.format,F.colorSpace),dt=s.convert(F.type),yt=y(F.internalFormat,It,dt,F.colorSpace);if(!n.get(S).__hasExternalTextures){const ft=Math.max(1,S.width>>J),Ct=Math.max(1,S.height>>J);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,yt,ft,Ct,S.depth,0,It,dt,null):e.texImage2D(tt,J,yt,ft,Ct,0,It,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,T),it(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,tt,n.get(F).__webglTexture,0,ct(S)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,tt,n.get(F).__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function mt(T,S,F){if(r.bindRenderbuffer(r.RENDERBUFFER,T),S.depthBuffer){const Z=S.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,J=x(S.stencilBuffer,tt),It=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=ct(S);it(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,dt,J,S.width,S.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,J,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,J,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,It,r.RENDERBUFFER,T)}else{const Z=S.textures;for(let tt=0;tt<Z.length;tt++){const J=Z[tt],It=s.convert(J.format,J.colorSpace),dt=s.convert(J.type),yt=y(J.internalFormat,It,dt,J.colorSpace),Zt=ct(S);F&&it(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Zt,yt,S.width,S.height):it(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Zt,yt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,yt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function lt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);const Z=n.get(S.depthTexture).__webglTexture,tt=ct(S);if(S.depthTexture.format===Ks)it(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(S.depthTexture.format===co)it(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Dt(T){const S=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=Z}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");lt(S.__webglFramebuffer,T)}else if(F){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=r.createRenderbuffer(),mt(S.__webglDepthbuffer[Z],T,!1);else{const tt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),mt(S.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(T,S,F){const Z=n.get(T);S!==void 0&&j(Z.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&Dt(T)}function Nt(T){const S=T.texture,F=n.get(T),Z=n.get(S);T.addEventListener("dispose",A);const tt=T.textures,J=T.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=S.version,o.memory.textures++),J){F.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[dt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)F.__webglFramebuffer[dt][yt]=r.createFramebuffer()}else F.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)F.__webglFramebuffer[dt]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(It)for(let dt=0,yt=tt.length;dt<yt;dt++){const Zt=n.get(tt[dt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=r.createTexture(),o.memory.textures++)}if(T.samples>0&&it(T)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const yt=tt[dt];F.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);const Zt=s.convert(yt.format,yt.colorSpace),ft=s.convert(yt.type),Ct=y(yt.internalFormat,Zt,ft,yt.colorSpace,T.isXRRenderTarget===!0),Ut=ct(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,Ct,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),mt(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),ut(r.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)j(F.__webglFramebuffer[dt][yt],T,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else j(F.__webglFramebuffer[dt],T,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(S)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let dt=0,yt=tt.length;dt<yt;dt++){const Zt=tt[dt],ft=n.get(Zt);e.bindTexture(r.TEXTURE_2D,ft.__webglTexture),ut(r.TEXTURE_2D,Zt),j(F.__webglFramebuffer,T,Zt,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,0),p(Zt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,Z.__webglTexture),ut(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)j(F.__webglFramebuffer[yt],T,S,r.COLOR_ATTACHMENT0,dt,yt);else j(F.__webglFramebuffer,T,S,r.COLOR_ATTACHMENT0,dt,0);p(S)&&m(dt),e.unbindTexture()}T.depthBuffer&&Dt(T)}function kt(T){const S=T.textures;for(let F=0,Z=S.length;F<Z;F++){const tt=S[F];if(p(tt)){const J=T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,It=n.get(tt).__webglTexture;e.bindTexture(J,It),m(J),e.unbindTexture()}}}const Q=[],R=[];function ot(T){if(T.samples>0){if(it(T)===!1){const S=T.textures,F=T.width,Z=T.height;let tt=r.COLOR_BUFFER_BIT;const J=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,It=n.get(T),dt=S.length>1;if(dt)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,It.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,It.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,It.__webglColorRenderbuffer[yt]);const Zt=n.get(S[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Zt,0)}r.blitFramebuffer(0,0,F,Z,0,0,F,Z,tt,r.NEAREST),l===!0&&(Q.length=0,R.length=0,Q.push(r.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Q.push(J),R.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,R)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,It.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,It.__webglColorRenderbuffer[yt]);const Zt=n.get(S[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,It.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,Zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function ct(T){return Math.min(i.maxSamples,T.samples)}function it(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function N(T){const S=o.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function At(T,S){const F=T.colorSpace,Z=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Tr&&F!==or&&(Me.getTransfer(F)===Ie?(Z!==Mi||tt!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function gt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=w,this.setTexture2D=H,this.setTexture2DArray=$,this.setTexture3D=G,this.setTextureCube=Y,this.rebindTextures=Rt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=it}function Xy(r,t){function e(n,i=or){let s;const o=Me.getTransfer(i);if(n===Ki)return r.UNSIGNED_BYTE;if(n===Yh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===qh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Jp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Kp)return r.BYTE;if(n===Zp)return r.SHORT;if(n===fa)return r.UNSIGNED_SHORT;if(n===Xh)return r.INT;if(n===ns)return r.UNSIGNED_INT;if(n===Ci)return r.FLOAT;if(n===Yi)return r.HALF_FLOAT;if(n===jp)return r.ALPHA;if(n===Qp)return r.RGB;if(n===Mi)return r.RGBA;if(n===tm)return r.LUMINANCE;if(n===em)return r.LUMINANCE_ALPHA;if(n===Ks)return r.DEPTH_COMPONENT;if(n===co)return r.DEPTH_STENCIL;if(n===$h)return r.RED;if(n===Kh)return r.RED_INTEGER;if(n===nm)return r.RG;if(n===Zh)return r.RG_INTEGER;if(n===Jh)return r.RGBA_INTEGER;if(n===wl||n===bl||n===Tl||n===El)if(o===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===El)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fu||n===Bu||n===zu||n===ku)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gu||n===Hu||n===Vu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gu||n===Hu)return o===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wu||n===Xu||n===Yu||n===qu||n===$u||n===Ku||n===Zu||n===Ju||n===ju||n===Qu||n===th||n===eh||n===nh||n===ih)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$u)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ku)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ju)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ju)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qu)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===rh||n===sh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Al)return o===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===im||n===oh||n===ah||n===lh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Al)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Yy extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ye extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qy={type:"move"};class Zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`;class Zy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new pn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qe({vertexShader:$y,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jy extends yo{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=new Zy,p=e.getContextAttributes();let m=null,y=null;const x=[],M=[],C=new st;let A=null;const b=new $n;b.layers.enable(1),b.viewport=new Le;const P=new $n;P.layers.enable(2),P.viewport=new Le;const O=[b,P],v=new Yy;v.layers.enable(1),v.layers.enable(2);let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=x[V];return j===void 0&&(j=new Zc,x[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=x[V];return j===void 0&&(j=new Zc,x[V]=j),j.getGripSpace()},this.getHand=function(V){let j=x[V];return j===void 0&&(j=new Zc,x[V]=j),j.getHandSpace()};function U(V){const j=M.indexOf(V.inputSource);if(j===-1)return;const mt=x[j];mt!==void 0&&(mt.update(V.inputSource,V.frame,c||o),mt.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",$);for(let V=0;V<x.length;V++){const j=M[V];j!==null&&(M[V]=null,x[V].disconnect(j))}w=null,D=null,_.reset(),t.setRenderTarget(m),f=null,d=null,h=null,i=null,y=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",H),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Ki,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,mt=null,lt=null;p.depth&&(lt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?co:Ks,mt=p.stencil?lo:ns);const Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:Mi,type:Ki,depthTexture:new gm(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(V){for(let j=0;j<V.removed.length;j++){const mt=V.removed[j],lt=M.indexOf(mt);lt>=0&&(M[lt]=null,x[lt].disconnect(mt))}for(let j=0;j<V.added.length;j++){const mt=V.added[j];let lt=M.indexOf(mt);if(lt===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=M.length){M.push(mt),lt=Rt;break}else if(M[Rt]===null){M[Rt]=mt,lt=Rt;break}if(lt===-1)break}const Dt=x[lt];Dt&&Dt.connect(mt)}}const G=new I,Y=new I;function W(V,j,mt){G.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(mt.matrixWorld);const lt=G.distanceTo(Y),Dt=j.projectionMatrix.elements,Rt=mt.projectionMatrix.elements,Nt=Dt[14]/(Dt[10]-1),kt=Dt[14]/(Dt[10]+1),Q=(Dt[9]+1)/Dt[5],R=(Dt[9]-1)/Dt[5],ot=(Dt[8]-1)/Dt[0],ct=(Rt[8]+1)/Rt[0],it=Nt*ot,N=Nt*ct,At=lt/(-ot+ct),gt=At*-ot;if(j.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(gt),V.translateZ(At),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Dt[10]===-1)V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const T=Nt+At,S=kt+At,F=it-gt,Z=N+(lt-gt),tt=Q*kt/S*T,J=R*kt/S*T;V.projectionMatrix.makePerspective(F,Z,tt,J,T,S),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function at(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let j=V.near,mt=V.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),v.near=P.near=b.near=j,v.far=P.far=b.far=mt,(w!==v.near||D!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,D=v.far);const lt=V.parent,Dt=v.cameras;at(v,lt);for(let Rt=0;Rt<Dt.length;Rt++)at(Dt[Rt],lt);Dt.length===2?W(v,b,P):v.projectionMatrix.copy(b.projectionMatrix),L(V,v,lt)};function L(V,j,mt){mt===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(mt.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=uh*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ut=null;function Gt(V,j){if(u=j.getViewerPose(c||o),g=j,u!==null){const mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let lt=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Rt=0;Rt<mt.length;Rt++){const Nt=mt[Rt];let kt=null;if(f!==null)kt=f.getViewport(Nt);else{const R=h.getViewSubImage(d,Nt);kt=R.viewport,Rt===0&&(t.setRenderTargetTextures(y,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let Q=O[Rt];Q===void 0&&(Q=new $n,Q.layers.enable(Rt),Q.viewport=new Le,O[Rt]=Q),Q.matrix.fromArray(Nt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Nt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(kt.x,kt.y,kt.width,kt.height),Rt===0&&(v.matrix.copy(Q.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(Q)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Rt=h.getDepthInformation(mt[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,i.renderState)}}for(let mt=0;mt<x.length;mt++){const lt=M[mt],Dt=x[mt];lt!==null&&Dt!==void 0&&Dt.update(lt,j,c||o)}ut&&ut(V,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const ht=new mm;ht.setAnimationLoop(Gt),this.setAnimationLoop=function(V){ut=V},this.dispose=function(){}}}const Ur=new Si,jy=new ve;function Qy(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,fm(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,x,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,M=y.envMapRotation;x&&(p.envMap.value=x,Ur.copy(M),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),p.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(Ur)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tS(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=u(y),i[y.id]=M,y.addEventListener("dispose",p));const C=x.program;n.updateUBOMapping(y,C);const A=t.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function u(y){const x=h();y.__bindingPointIndex=x;const M=r.createBuffer(),C=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,C,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],M=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let A=0,b=M.length;A<b;A++){const P=Array.isArray(M[A])?M[A]:[M[A]];for(let O=0,v=P.length;O<v;O++){const w=P[O];if(f(w,A,O,C)===!0){const D=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let H=0;for(let $=0;$<U.length;$++){const G=U[$],Y=_(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,D+H,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,x,M,C){const A=y.value,b=x+"_"+M;if(C[b]===void 0)return typeof A=="number"||typeof A=="boolean"?C[b]=A:C[b]=A.clone(),!0;{const P=C[b];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[b]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){const x=y.uniforms;let M=0;const C=16;for(let b=0,P=x.length;b<P;b++){const O=Array.isArray(x[b])?x[b]:[x[b]];for(let v=0,w=O.length;v<w;v++){const D=O[v],U=Array.isArray(D.value)?D.value:[D.value];for(let H=0,$=U.length;H<$;H++){const G=U[H],Y=_(G),W=M%C,at=W%Y.boundary,L=W+at;M+=at,L!==0&&C-L<Y.storage&&(M+=C-L),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Y.storage}}}const A=M%C;return A>0&&(M+=C-A),y.__size=M,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class eS{constructor(t={}){const{canvas:e=Vg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=fr,this.toneMappingExposure=1;const x=this;let M=!1,C=0,A=0,b=null,P=-1,O=null;const v=new Le,w=new Le;let D=null;const U=new Kt(0);let H=0,$=e.width,G=e.height,Y=1,W=null,at=null;const L=new Le(0,0,$,G),ut=new Le(0,0,$,G);let Gt=!1;const ht=new tf;let V=!1,j=!1;const mt=new ve,lt=new ve,Dt=new I,Rt=new Le,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Q(){return b===null?Y:1}let R=n;function ot(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vh}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),R===null){const z="webgl2";if(R=ot(z,E),R===null)throw ot(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ct,it,N,At,gt,T,S,F,Z,tt,J,It,dt,yt,Zt,ft,Ct,Ut,qt,Tt,te,$t,ne,B;function rt(){ct=new oM(R),ct.init(),$t=new Xy(R,ct),it=new tM(R,ct,t,$t),N=new Hy(R),it.reverseDepthBuffer&&N.buffers.depth.setReversed(!0),At=new cM(R),gt=new Ay,T=new Wy(R,ct,N,gt,it,$t,At),S=new nM(x),F=new sM(x),Z=new g_(R),ne=new jx(R,Z),tt=new aM(R,Z,At,ne),J=new hM(R,tt,Z,At),qt=new uM(R,it,T),ft=new eM(gt),It=new Ey(x,S,F,ct,it,ne,ft),dt=new Qy(x,gt),yt=new Ry,Zt=new Ny(ct),Ut=new Jx(x,S,F,N,J,d,l),Ct=new ky(x,J,it),B=new tS(R,At,it,N),Tt=new Qx(R,ct,At),te=new lM(R,ct,At),At.programs=It.programs,x.capabilities=it,x.extensions=ct,x.properties=gt,x.renderLists=yt,x.shadowMap=Ct,x.state=N,x.info=At}rt();const K=new Jy(x,R);this.xr=K,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize($,G,!1))},this.getSize=function(E){return E.set($,G)},this.setSize=function(E,z,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,G=z,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),X===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set($*Y,G*Y).floor()},this.setDrawingBufferSize=function(E,z,X){$=E,G=z,Y=X,e.width=Math.floor(E*X),e.height=Math.floor(z*X),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(v)},this.getViewport=function(E){return E.copy(L)},this.setViewport=function(E,z,X,q){E.isVector4?L.set(E.x,E.y,E.z,E.w):L.set(E,z,X,q),N.viewport(v.copy(L).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,z,X,q){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,z,X,q),N.scissor(w.copy(ut).multiplyScalar(Y).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(E){N.setScissorTest(Gt=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(E=!0,z=!0,X=!0){let q=0;if(E){let k=!1;if(b!==null){const pt=b.texture.format;k=pt===Jh||pt===Zh||pt===Kh}if(k){const pt=b.texture.type,wt=pt===Ki||pt===ns||pt===fa||pt===lo||pt===Yh||pt===qh,Mt=Ut.getClearColor(),bt=Ut.getClearAlpha(),Xt=Mt.r,Jt=Mt.g,Wt=Mt.b;wt?(f[0]=Xt,f[1]=Jt,f[2]=Wt,f[3]=bt,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=Xt,g[1]=Jt,g[2]=Wt,g[3]=bt,R.clearBufferiv(R.COLOR,0,g))}else q|=R.COLOR_BUFFER_BIT}z&&(q|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),yt.dispose(),Zt.dispose(),gt.dispose(),S.dispose(),F.dispose(),J.dispose(),ne.dispose(),B.dispose(),It.dispose(),K.dispose(),K.removeEventListener("sessionstart",Qt),K.removeEventListener("sessionend",vt),Ht.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const E=At.autoReset,z=Ct.enabled,X=Ct.autoUpdate,q=Ct.needsUpdate,k=Ct.type;rt(),At.autoReset=E,Ct.enabled=z,Ct.autoUpdate=X,Ct.needsUpdate=q,Ct.type=k}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){const z=E.target;z.removeEventListener("dispose",nt),Ft(z)}function Ft(E){St(E),gt.remove(E)}function St(E){const z=gt.get(E).programs;z!==void 0&&(z.forEach(function(X){It.releaseProgram(X)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,q,k,pt){z===null&&(z=Nt);const wt=k.isMesh&&k.matrixWorld.determinant()<0,Mt=ge(E,z,X,q,k);N.setMaterial(q,wt);let bt=X.index,Xt=1;if(q.wireframe===!0){if(bt=tt.getWireframeAttribute(X),bt===void 0)return;Xt=2}const Jt=X.drawRange,Wt=X.attributes.position;let fe=Jt.start*Xt,he=(Jt.start+Jt.count)*Xt;pt!==null&&(fe=Math.max(fe,pt.start*Xt),he=Math.min(he,(pt.start+pt.count)*Xt)),bt!==null?(fe=Math.max(fe,0),he=Math.min(he,bt.count)):Wt!=null&&(fe=Math.max(fe,0),he=Math.min(he,Wt.count));const Ce=he-fe;if(Ce<0||Ce===1/0)return;ne.setup(k,q,Mt,X,bt);let rn,se=Tt;if(bt!==null&&(rn=Z.get(bt),se=te,se.setIndex(rn)),k.isMesh)q.wireframe===!0?(N.setLineWidth(q.wireframeLinewidth*Q()),se.setMode(R.LINES)):se.setMode(R.TRIANGLES);else if(k.isLine){let Yt=q.linewidth;Yt===void 0&&(Yt=1),N.setLineWidth(Yt*Q()),k.isLineSegments?se.setMode(R.LINES):k.isLineLoop?se.setMode(R.LINE_LOOP):se.setMode(R.LINE_STRIP)}else k.isPoints?se.setMode(R.POINTS):k.isSprite&&se.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)se.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))se.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Yt=k._multiDrawStarts,un=k._multiDrawCounts,Se=k._multiDrawCount,pi=bt?Z.get(bt).bytesPerElement:1,ps=gt.get(q).currentProgram.getUniforms();for(let Hn=0;Hn<Se;Hn++)ps.setValue(R,"_gl_DrawID",Hn),se.render(Yt[Hn]/pi,un[Hn])}else if(k.isInstancedMesh)se.renderInstances(fe,Ce,k.count);else if(X.isInstancedBufferGeometry){const Yt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,un=Math.min(X.instanceCount,Yt);se.renderInstances(fe,Ce,un)}else se.render(fe,Ce)};function Vt(E,z,X){E.transparent===!0&&E.side===In&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Ae(E,z,X),E.side=Mr,E.needsUpdate=!0,Ae(E,z,X),E.side=In):Ae(E,z,X)}this.compile=function(E,z,X=null){X===null&&(X=E),p=Zt.get(X),p.init(z),y.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==X&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const q=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const pt=k.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){const Mt=pt[wt];Vt(Mt,X,k),q.add(Mt)}else Vt(pt,X,k),q.add(pt)}),y.pop(),p=null,q},this.compileAsync=function(E,z,X=null){const q=this.compile(E,z,X);return new Promise(k=>{function pt(){if(q.forEach(function(wt){gt.get(wt).currentProgram.isReady()&&q.delete(wt)}),q.size===0){k(E);return}setTimeout(pt,10)}ct.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Pt=null;function Et(E){Pt&&Pt(E)}function Qt(){Ht.stop()}function vt(){Ht.start()}const Ht=new mm;Ht.setAnimationLoop(Et),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(E){Pt=E,K.setAnimationLoop(E),E===null?Ht.stop():Ht.start()},K.addEventListener("sessionstart",Qt),K.addEventListener("sessionend",vt),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(z),z=K.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,b),p=Zt.get(E,y.length),p.init(z),y.push(p),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ht.setFromProjectionMatrix(lt),j=this.localClippingEnabled,V=ft.init(this.clippingPlanes,j),_=yt.get(E,m.length),_.init(),m.push(_),K.enabled===!0&&K.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Ot(pt,z,-1/0,x.sortObjects)}Ot(E,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(W,at),kt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,kt&&Ut.addToRenderList(_,E),this.info.render.frame++,V===!0&&ft.beginShadows();const X=p.state.shadowsArray;Ct.render(X,E,z),V===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=_.opaque,k=_.transmissive;if(p.setupLights(),z.isArrayCamera){const pt=z.cameras;if(k.length>0)for(let wt=0,Mt=pt.length;wt<Mt;wt++){const bt=pt[wt];Oe(q,k,E,bt)}kt&&Ut.render(E);for(let wt=0,Mt=pt.length;wt<Mt;wt++){const bt=pt[wt];jt(_,E,bt,bt.viewport)}}else k.length>0&&Oe(q,k,E,z),kt&&Ut.render(E),jt(_,E,z);b!==null&&(T.updateMultisampleRenderTarget(b),T.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(x,E,z),ne.resetDefaultState(),P=-1,O=null,y.pop(),y.length>0?(p=y[y.length-1],V===!0&&ft.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Ot(E,z,X,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ht.intersectsSprite(E)){q&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);const wt=J.update(E),Mt=E.material;Mt.visible&&_.push(E,wt,Mt,X,Rt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ht.intersectsObject(E))){const wt=J.update(E),Mt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Rt.copy(wt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(Mt)){const bt=wt.groups;for(let Xt=0,Jt=bt.length;Xt<Jt;Xt++){const Wt=bt[Xt],fe=Mt[Wt.materialIndex];fe&&fe.visible&&_.push(E,wt,fe,X,Rt.z,Wt)}}else Mt.visible&&_.push(E,wt,Mt,X,Rt.z,null)}}const pt=E.children;for(let wt=0,Mt=pt.length;wt<Mt;wt++)Ot(pt[wt],z,X,q)}function jt(E,z,X,q){const k=E.opaque,pt=E.transmissive,wt=E.transparent;p.setupLightsView(X),V===!0&&ft.setGlobalState(x.clippingPlanes,X),q&&N.viewport(v.copy(q)),k.length>0&&ee(k,z,X),pt.length>0&&ee(pt,z,X),wt.length>0&&ee(wt,z,X),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Oe(E,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new yi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Yi:Ki,minFilter:Xr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const pt=p.state.transmissionRenderTarget[q.id],wt=q.viewport||v;pt.setSize(wt.z,wt.w);const Mt=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(U),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),kt&&Ut.render(X);const bt=x.toneMapping;x.toneMapping=fr;const Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),V===!0&&ft.setGlobalState(x.clippingPlanes,q),ee(E,X,q),T.updateMultisampleRenderTarget(pt),T.updateRenderTargetMipmap(pt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Wt=0,fe=z.length;Wt<fe;Wt++){const he=z[Wt],Ce=he.object,rn=he.geometry,se=he.material,Yt=he.group;if(se.side===In&&Ce.layers.test(q.layers)){const un=se.side;se.side=dn,se.needsUpdate=!0,Ee(Ce,X,q,rn,se,Yt),se.side=un,se.needsUpdate=!0,Jt=!0}}Jt===!0&&(T.updateMultisampleRenderTarget(pt),T.updateRenderTargetMipmap(pt))}x.setRenderTarget(Mt),x.setClearColor(U,H),Xt!==void 0&&(q.viewport=Xt),x.toneMapping=bt}function ee(E,z,X){const q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,pt=E.length;k<pt;k++){const wt=E[k],Mt=wt.object,bt=wt.geometry,Xt=q===null?wt.material:q,Jt=wt.group;Mt.layers.test(X.layers)&&Ee(Mt,z,X,bt,Xt,Jt)}}function Ee(E,z,X,q,k,pt){E.onBeforeRender(x,z,X,q,k,pt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,z,X,q,E,pt),k.transparent===!0&&k.side===In&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,x.renderBufferDirect(X,z,q,k,E,pt),k.side=Mr,k.needsUpdate=!0,x.renderBufferDirect(X,z,q,k,E,pt),k.side=In):x.renderBufferDirect(X,z,q,k,E,pt),E.onAfterRender(x,z,X,q,k,pt)}function Ae(E,z,X){z.isScene!==!0&&(z=Nt);const q=gt.get(E),k=p.state.lights,pt=p.state.shadowsArray,wt=k.state.version,Mt=It.getParameters(E,k.state,pt,z,X),bt=It.getProgramCacheKey(Mt);let Xt=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?F:S).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",nt),Xt=new Map,q.programs=Xt);let Jt=Xt.get(bt);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===wt)return ye(E,Mt),Jt}else Mt.uniforms=It.getUniforms(E),E.onBeforeCompile(Mt,x),Jt=It.acquireProgram(Mt,bt),Xt.set(bt,Jt),q.uniforms=Mt.uniforms;const Wt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=ft.uniform),ye(E,Mt),q.needsLights=xe(E),q.lightsStateVersion=wt,q.needsLights&&(Wt.ambientLightColor.value=k.state.ambient,Wt.lightProbe.value=k.state.probe,Wt.directionalLights.value=k.state.directional,Wt.directionalLightShadows.value=k.state.directionalShadow,Wt.spotLights.value=k.state.spot,Wt.spotLightShadows.value=k.state.spotShadow,Wt.rectAreaLights.value=k.state.rectArea,Wt.ltc_1.value=k.state.rectAreaLTC1,Wt.ltc_2.value=k.state.rectAreaLTC2,Wt.pointLights.value=k.state.point,Wt.pointLightShadows.value=k.state.pointShadow,Wt.hemisphereLights.value=k.state.hemi,Wt.directionalShadowMap.value=k.state.directionalShadowMap,Wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Wt.spotShadowMap.value=k.state.spotShadowMap,Wt.spotLightMatrix.value=k.state.spotLightMatrix,Wt.spotLightMap.value=k.state.spotLightMap,Wt.pointShadowMap.value=k.state.pointShadowMap,Wt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Jt,q.uniformsList=null,Jt}function me(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Rl.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ye(E,z){const X=gt.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ge(E,z,X,q,k){z.isScene!==!0&&(z=Nt),T.resetTextureUnits();const pt=z.fog,wt=q.isMeshStandardMaterial?z.environment:null,Mt=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Tr,bt=(q.isMeshStandardMaterial?F:S).get(q.envMap||wt),Xt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Wt=!!X.morphAttributes.position,fe=!!X.morphAttributes.normal,he=!!X.morphAttributes.color;let Ce=fr;q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ce=x.toneMapping);const rn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=rn!==void 0?rn.length:0,Yt=gt.get(q),un=p.state.lights;if(V===!0&&(j===!0||E!==O)){const ii=E===O&&q.id===P;ft.setState(q,E,ii)}let Se=!1;q.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==un.state.version||Yt.outputColorSpace!==Mt||k.isBatchedMesh&&Yt.batching===!1||!k.isBatchedMesh&&Yt.batching===!0||k.isBatchedMesh&&Yt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Yt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Yt.instancing===!1||!k.isInstancedMesh&&Yt.instancing===!0||k.isSkinnedMesh&&Yt.skinning===!1||!k.isSkinnedMesh&&Yt.skinning===!0||k.isInstancedMesh&&Yt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Yt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Yt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Yt.instancingMorph===!1&&k.morphTexture!==null||Yt.envMap!==bt||q.fog===!0&&Yt.fog!==pt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ft.numPlanes||Yt.numIntersection!==ft.numIntersection)||Yt.vertexAlphas!==Xt||Yt.vertexTangents!==Jt||Yt.morphTargets!==Wt||Yt.morphNormals!==fe||Yt.morphColors!==he||Yt.toneMapping!==Ce||Yt.morphTargetsCount!==se)&&(Se=!0):(Se=!0,Yt.__version=q.version);let pi=Yt.currentProgram;Se===!0&&(pi=Ae(q,z,k));let ps=!1,Hn=!1,_c=!1;const We=pi.getUniforms(),ji=Yt.uniforms;if(N.useProgram(pi.program)&&(ps=!0,Hn=!0,_c=!0),q.id!==P&&(P=q.id,Hn=!0),ps||O!==E){it.reverseDepthBuffer?(mt.copy(E.projectionMatrix),Xg(mt),Yg(mt),We.setValue(R,"projectionMatrix",mt)):We.setValue(R,"projectionMatrix",E.projectionMatrix),We.setValue(R,"viewMatrix",E.matrixWorldInverse);const ii=We.map.cameraPosition;ii!==void 0&&ii.setValue(R,Dt.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&We.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&We.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,Hn=!0,_c=!0)}if(k.isSkinnedMesh){We.setOptional(R,k,"bindMatrix"),We.setOptional(R,k,"bindMatrixInverse");const ii=k.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),We.setValue(R,"boneTexture",ii.boneTexture,T))}k.isBatchedMesh&&(We.setOptional(R,k,"batchingTexture"),We.setValue(R,"batchingTexture",k._matricesTexture,T),We.setOptional(R,k,"batchingIdTexture"),We.setValue(R,"batchingIdTexture",k._indirectTexture,T),We.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&We.setValue(R,"batchingColorTexture",k._colorsTexture,T));const vc=X.morphAttributes;if((vc.position!==void 0||vc.normal!==void 0||vc.color!==void 0)&&qt.update(k,X,pi),(Hn||Yt.receiveShadow!==k.receiveShadow)&&(Yt.receiveShadow=k.receiveShadow,We.setValue(R,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ji.envMap.value=bt,ji.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(ji.envMapIntensity.value=z.environmentIntensity),Hn&&(We.setValue(R,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&Be(ji,_c),pt&&q.fog===!0&&dt.refreshFogUniforms(ji,pt),dt.refreshMaterialUniforms(ji,q,Y,G,p.state.transmissionRenderTarget[E.id]),Rl.upload(R,me(Yt),ji,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Rl.upload(R,me(Yt),ji,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&We.setValue(R,"center",k.center),We.setValue(R,"modelViewMatrix",k.modelViewMatrix),We.setValue(R,"normalMatrix",k.normalMatrix),We.setValue(R,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const ii=q.uniformsGroups;for(let xc=0,og=ii.length;xc<og;xc++){const Of=ii[xc];B.update(Of,pi),B.bind(Of,pi)}}return pi}function Be(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function xe(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,z,X){gt.get(E.texture).__webglTexture=z,gt.get(E.depthTexture).__webglTexture=X;const q=gt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const X=gt.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,X=0){b=E,C=z,A=X;let q=!0,k=null,pt=!1,wt=!1;if(E){const bt=gt.get(E);if(bt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(bt.__hasExternalTextures)T.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Wt=E.depthTexture;if(bt.__boundDepthTexture!==Wt){if(Wt!==null&&gt.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Xt=E.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(wt=!0);const Jt=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?k=Jt[z][X]:k=Jt[z],pt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?k=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?k=Jt[X]:k=Jt,v.copy(E.viewport),w.copy(E.scissor),D=E.scissorTest}else v.copy(L).multiplyScalar(Y).floor(),w.copy(ut).multiplyScalar(Y).floor(),D=Gt;if(N.bindFramebuffer(R.FRAMEBUFFER,k)&&q&&N.drawBuffers(E,k),N.viewport(v),N.scissor(w),N.setScissorTest(D),pt){const bt=gt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,X)}else if(wt){const bt=gt.get(E.texture),Xt=z||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.__webglTexture,X||0,Xt)}P=-1},this.readRenderTargetPixels=function(E,z,X,q,k,pt,wt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt]),Mt){N.bindFramebuffer(R.FRAMEBUFFER,Mt);try{const bt=E.texture,Xt=bt.format,Jt=bt.type;if(!it.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&X>=0&&X<=E.height-k&&R.readPixels(z,X,q,k,$t.convert(Xt),$t.convert(Jt),pt)}finally{const bt=b!==null?gt.get(b).__webglFramebuffer:null;N.bindFramebuffer(R.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,q,k,pt,wt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt]),Mt){const bt=E.texture,Xt=bt.format,Jt=bt.type;if(!it.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-q&&X>=0&&X<=E.height-k){N.bindFramebuffer(R.FRAMEBUFFER,Mt);const Wt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Wt),R.bufferData(R.PIXEL_PACK_BUFFER,pt.byteLength,R.STREAM_READ),R.readPixels(z,X,q,k,$t.convert(Xt),$t.convert(Jt),0);const fe=b!==null?gt.get(b).__webglFramebuffer:null;N.bindFramebuffer(R.FRAMEBUFFER,fe);const he=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Wg(R,he,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Wt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pt),R.deleteBuffer(Wt),R.deleteSync(he),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,X=0){E.isTexture!==!0&&(Cl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-X),k=Math.floor(E.image.width*q),pt=Math.floor(E.image.height*q),wt=z!==null?z.x:0,Mt=z!==null?z.y:0;T.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,wt,Mt,k,pt),N.unbindTexture()},this.copyTextureToTexture=function(E,z,X=null,q=null,k=0){E.isTexture!==!0&&(Cl("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],z=arguments[2],k=arguments[3]||0,X=null);let pt,wt,Mt,bt,Xt,Jt;X!==null?(pt=X.max.x-X.min.x,wt=X.max.y-X.min.y,Mt=X.min.x,bt=X.min.y):(pt=E.image.width,wt=E.image.height,Mt=0,bt=0),q!==null?(Xt=q.x,Jt=q.y):(Xt=0,Jt=0);const Wt=$t.convert(z.format),fe=$t.convert(z.type);T.setTexture2D(z,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const he=R.getParameter(R.UNPACK_ROW_LENGTH),Ce=R.getParameter(R.UNPACK_IMAGE_HEIGHT),rn=R.getParameter(R.UNPACK_SKIP_PIXELS),se=R.getParameter(R.UNPACK_SKIP_ROWS),Yt=R.getParameter(R.UNPACK_SKIP_IMAGES),un=E.isCompressedTexture?E.mipmaps[k]:E.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,un.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,un.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Mt),R.pixelStorei(R.UNPACK_SKIP_ROWS,bt),E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,k,Xt,Jt,pt,wt,Wt,fe,un.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,k,Xt,Jt,un.width,un.height,Wt,un.data):R.texSubImage2D(R.TEXTURE_2D,k,Xt,Jt,pt,wt,Wt,fe,un),R.pixelStorei(R.UNPACK_ROW_LENGTH,he),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce),R.pixelStorei(R.UNPACK_SKIP_PIXELS,rn),R.pixelStorei(R.UNPACK_SKIP_ROWS,se),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Yt),k===0&&z.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),N.unbindTexture()},this.copyTextureToTexture3D=function(E,z,X=null,q=null,k=0){E.isTexture!==!0&&(Cl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],z=arguments[3],k=arguments[4]||0);let pt,wt,Mt,bt,Xt,Jt,Wt,fe,he;const Ce=E.isCompressedTexture?E.mipmaps[k]:E.image;X!==null?(pt=X.max.x-X.min.x,wt=X.max.y-X.min.y,Mt=X.max.z-X.min.z,bt=X.min.x,Xt=X.min.y,Jt=X.min.z):(pt=Ce.width,wt=Ce.height,Mt=Ce.depth,bt=0,Xt=0,Jt=0),q!==null?(Wt=q.x,fe=q.y,he=q.z):(Wt=0,fe=0,he=0);const rn=$t.convert(z.format),se=$t.convert(z.type);let Yt;if(z.isData3DTexture)T.setTexture3D(z,0),Yt=R.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)T.setTexture2DArray(z,0),Yt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const un=R.getParameter(R.UNPACK_ROW_LENGTH),Se=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pi=R.getParameter(R.UNPACK_SKIP_PIXELS),ps=R.getParameter(R.UNPACK_SKIP_ROWS),Hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ce.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,bt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Jt),E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Yt,k,Wt,fe,he,pt,wt,Mt,rn,se,Ce.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Yt,k,Wt,fe,he,pt,wt,Mt,rn,Ce.data):R.texSubImage3D(Yt,k,Wt,fe,he,pt,wt,Mt,rn,se,Ce),R.pixelStorei(R.UNPACK_ROW_LENGTH,un),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pi),R.pixelStorei(R.UNPACK_SKIP_ROWS,ps),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Hn),k===0&&z.generateMipmaps&&R.generateMipmap(Yt),N.unbindTexture()},this.initRenderTarget=function(E){gt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),N.unbindTexture()},this.resetState=function(){C=0,A=0,b=null,N.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===jh?"display-p3":"srgb",e.unpackColorSpace=Me.workingColorSpace===lc?"display-p3":"srgb"}}class rf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new rf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ym extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nS{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new I;class Wl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zo extends Er{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rs;const Po=new I,Ps=new I,Ls=new I,Ds=new st,Lo=new st,Sm=new ve,Qa=new I,Do=new I,tl=new I,Cd=new st,Jc=new st,Rd=new st;class Pl extends je{constructor(t=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nS(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Wl(n,3,0,!1)),Rs.setAttribute("uv",new Wl(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),Sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;el(Qa.set(-.5,-.5,0),Ls,o,Ps,i,s),el(Do.set(.5,-.5,0),Ls,o,Ps,i,s),el(tl.set(.5,.5,0),Ls,o,Ps,i,s),Cd.set(0,0),Jc.set(1,0),Rd.set(1,1);let a=t.ray.intersectTriangle(Qa,Do,tl,!1,Po);if(a===null&&(el(Do.set(-.5,.5,0),Ls,o,Ps,i,s),Jc.set(0,1),a=t.ray.intersectTriangle(Qa,tl,Do,!1,Po),a===null))return;const l=t.ray.origin.distanceTo(Po);l<t.near||l>t.far||e.push({distance:l,point:Po.clone(),uv:ui.getInterpolation(Po,Qa,Do,tl,Cd,Jc,Rd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function el(r,t,e,n,i,s){Ds.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Lo.x=s*Ds.x-i*Ds.y,Lo.y=i*Ds.x+s*Ds.y):Lo.copy(Ds),r.copy(t),r.x+=Lo.x,r.y+=Lo.y,r.applyMatrix4(Sm)}class iS extends pn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=On,u=On,h,d){super(null,o,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pd extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new ve,Ld=new ve,nl=[],Dd=new us,rS=new ve,Io=new zt,Uo=new hs;class jc extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rS)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Dd.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Dd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Uo.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Is),Ld.multiplyMatrices(n,Is),Io.matrixWorld=Ld,Io.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){const l=nl[o];l.instanceId=s,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new iS(new Float32Array(i*this.count),i,this.count,$h,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class wm extends Er{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xl=new I,Yl=new I,Id=new ve,No=new cc,il=new hs,Qc=new I,Ud=new I;class sS extends je{constructor(t=new Ne,e=new wm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Xl.fromBufferAttribute(e,i-1),Yl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Xl.distanceTo(Yl);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=s,t.ray.intersectsSphere(il)===!1)return;Id.copy(i).invert(),No.copy(t.ray).applyMatrix4(Id);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const m=u.getX(_),y=u.getX(_+1),x=rl(this,t,No,l,m,y);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(f),m=rl(this,t,No,l,_,p);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const m=rl(this,t,No,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=rl(this,t,No,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rl(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Xl.fromBufferAttribute(o,i),Yl.fromBufferAttribute(o,s),e.distanceSqToSegment(Xl,Yl,Qc,Ud)>n)return;Qc.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Qc);if(!(l<t.near||l>t.far))return{distance:l,point:Ud.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class bm extends Er{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nd=new ve,dh=new cc,sl=new hs,ol=new I;class wo extends je{constructor(t=new Ne,e=new bm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(i),sl.radius+=s,t.ray.intersectsSphere(sl)===!1)return;Nd.copy(i).invert(),dh.copy(t.ray).applyMatrix4(Nd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=c.getX(g);ol.fromBufferAttribute(h,p),Od(ol,p,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ol.fromBufferAttribute(h,g),Od(ol,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Od(r,t,e,n,i,s,o){const a=dh.distanceSqToPoint(r);if(a<e){const l=new I;dh.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ar extends pn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new st:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],s=[],o=[],a=new I,l=new ve;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ln(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ln(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sf extends Ii{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class oS extends sf{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function of(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const al=new I,tu=new of,eu=new of,nu=new of;class Tm extends Ii{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(al.subVectors(i[0],i[1]).add(i[0]),c=al);const h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(al.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=al),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),tu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,p),eu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,p),nu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),eu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),nu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(tu.calc(l),eu.calc(l),nu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fd(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function aS(r,t){const e=1-r;return e*e*t}function lS(r,t){return 2*(1-r)*r*t}function cS(r,t){return r*r*t}function Jo(r,t,e,n){return aS(r,t)+lS(r,e)+cS(r,n)}function uS(r,t){const e=1-r;return e*e*e*t}function hS(r,t){const e=1-r;return 3*e*e*r*t}function fS(r,t){return 3*(1-r)*r*r*t}function dS(r,t){return r*r*r*t}function jo(r,t,e,n,i){return uS(r,t)+hS(r,e)+fS(r,n)+dS(r,i)}class Em extends Ii{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,i.x,s.x,o.x,a.x),jo(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pS extends Ii{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,i.x,s.x,o.x,a.x),jo(t,i.y,s.y,o.y,a.y),jo(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Am extends Ii{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mS extends Ii{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cm extends Ii{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Jo(t,i.x,s.x,o.x),Jo(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rm extends Ii{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Jo(t,i.x,s.x,o.x),Jo(t,i.y,s.y,o.y),Jo(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pm extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Fd(a,l.x,c.x,u.x,h.x),Fd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new st().fromArray(i))}return this}}var ph=Object.freeze({__proto__:null,ArcCurve:oS,CatmullRomCurve3:Tm,CubicBezierCurve:Em,CubicBezierCurve3:pS,EllipseCurve:sf,LineCurve:Am,LineCurve3:mS,QuadraticBezierCurve:Cm,QuadraticBezierCurve3:Rm,SplineCurve:Pm});class gS extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ph[i.type]().fromJSON(i))}return this}}class Bd extends gS{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Am(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Cm(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Em(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pm(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new sf(t,e,n,i,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class af extends Ne{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ln(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,d=new st,f=new I,g=new I,_=new I;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){const x=n+y*u*i,M=Math.sin(x),C=Math.cos(x);for(let A=0;A<=t.length-1;A++){h.x=t[A].x*M,h.y=t[A].y,h.z=t[A].x*C,o.push(h.x,h.y,h.z),d.x=y/e,d.y=A/(t.length-1),a.push(d.x,d.y);const b=l[3*A+0]*M,P=l[3*A+1],O=l[3*A+0]*C;c.push(b,P,O)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const M=x+y*t.length,C=M,A=M+t.length,b=M+t.length+1,P=M+1;s.push(C,A,P),s.push(b,P,A)}this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new af(t.points,t.segments,t.phiStart,t.phiLength)}}class Js extends Ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new I,u=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class dr extends Ne{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function y(){const M=new I,C=new I;let A=0;const b=(e-t)/n;for(let P=0;P<=s;P++){const O=[],v=P/s,w=v*(e-t)+t;for(let D=0;D<=i;D++){const U=D/i,H=U*l+a,$=Math.sin(H),G=Math.cos(H);C.x=w*$,C.y=-v*n+p,C.z=w*G,h.push(C.x,C.y,C.z),M.set($,b,G).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-v),O.push(g++)}_.push(O)}for(let P=0;P<i;P++)for(let O=0;O<s;O++){const v=_[O][P],w=_[O+1][P],D=_[O+1][P+1],U=_[O][P+1];t>0&&(u.push(v,w,U),A+=3),e>0&&(u.push(w,D,U),A+=3)}c.addGroup(m,A,0),m+=A}function x(M){const C=g,A=new st,b=new I;let P=0;const O=M===!0?t:e,v=M===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;const w=g;for(let D=0;D<=i;D++){const H=D/i*l+a,$=Math.cos(H),G=Math.sin(H);b.x=O*G,b.y=p*v,b.z=O*$,h.push(b.x,b.y,b.z),d.push(0,v,0),A.x=$*.5+.5,A.y=G*.5*v+.5,f.push(A.x,A.y),g++}for(let D=0;D<i;D++){const U=C+D,H=w+D;M===!0?u.push(H,H+1,U):u.push(H+1,H,U),P+=3}c.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ho extends Bd{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Bd().fromJSON(i))}return this}}const _S={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Lm(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,d,f;if(n&&(s=SS(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let g=e;g<i;g+=e)h=r[g],d=r[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return ma(s,o,e,a,l,f,0),o}};function Lm(r,t,e,n,i){let s,o;if(i===IS(r,t,e,n)>0)for(s=t;s<e;s+=n)o=zd(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=zd(s,r[s],r[s+1],o);return o&&hc(o,o.next)&&(_a(o),o=o.next),o}function rs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(hc(e,e.next)||Ge(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(r,t,e,n,i,s,o){if(!r)return;!o&&s&&AS(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?xS(r,n,i,s):vS(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),_a(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=MS(rs(r),t,e),ma(r,t,e,n,i,s,2)):o===2&&yS(r,t,e,n,i,s):ma(rs(r),t,e,n,i,s,1);break}}}function vS(r){const t=r.prev,e=r,n=r.next;if(Ge(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ws(i,a,s,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xS(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Ge(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,_=a>l?a>c?a:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=mh(f,g,t,e,n),y=mh(_,p,t,e,n);let x=r.prevZ,M=r.nextZ;for(;x&&x.z>=m&&M&&M.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ws(a,u,l,h,c,d,x.x,x.y)&&Ge(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Ws(a,u,l,h,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ws(a,u,l,h,c,d,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&Ws(a,u,l,h,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function MS(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!hc(i,s)&&Dm(i,n,n.next,s)&&ga(i,s)&&ga(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),_a(n),_a(n.next),n=r=s),n=n.next}while(n!==r);return rs(n)}function yS(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PS(o,a)){let l=Im(o,a);o=rs(o,o.next),l=rs(l,l.next),ma(o,t,e,n,i,s,0),ma(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function SS(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Lm(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(RS(c));for(i.sort(wS),s=0;s<i.length;s++)e=bS(i[s],e);return e}function wS(r,t){return r.x-t.x}function bS(r,t){const e=TS(r,t);if(!e)return t;const n=Im(e,r);return rs(n,n.next),rs(e,e.next)}function TS(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let u=1/0,h;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Ws(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),ga(e,r)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&ES(i,e)))&&(i=e,u=h)),e=e.next;while(e!==a);return i}function ES(r,t){return Ge(r.prev,r,t.prev)<0&&Ge(t.next,r,r.next)<0}function AS(r,t,e,n){let i=r;do i.z===0&&(i.z=mh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,CS(i)}function CS(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function mh(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function RS(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ws(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function PS(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!LS(r,t)&&(ga(r,t)&&ga(t,r)&&DS(r,t)&&(Ge(r.prev,r,t.prev)||Ge(r,t.prev,t))||hc(r,t)&&Ge(r.prev,r,r.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function hc(r,t){return r.x===t.x&&r.y===t.y}function Dm(r,t,e,n){const i=cl(Ge(r,t,e)),s=cl(Ge(r,t,n)),o=cl(Ge(e,n,r)),a=cl(Ge(e,n,t));return!!(i!==s&&o!==a||i===0&&ll(r,e,t)||s===0&&ll(r,n,t)||o===0&&ll(e,r,n)||a===0&&ll(e,t,n))}function ll(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function cl(r){return r>0?1:r<0?-1:0}function LS(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Dm(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ga(r,t){return Ge(r.prev,r,r.next)<0?Ge(r,t,r.next)>=0&&Ge(r,r.prev,t)>=0:Ge(r,t,r.prev)<0||Ge(r,r.next,t)<0}function DS(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Im(r,t){const e=new gh(r.i,r.x,r.y),n=new gh(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function zd(r,t,e,n){const i=new gh(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function gh(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function IS(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class pr{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];kd(t),Gd(n,t);let o=t.length;e.forEach(kd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Gd(n,e[l]);const a=_S.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function kd(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Gd(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class va extends Ne{constructor(t=new ho([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:US;let x,M=!1,C,A,b,P;m&&(x=m.getSpacedPoints(u),M=!0,d=!1,C=m.computeFrenetFrames(u,!1),A=new I,b=new I,P=new I),d||(p=0,f=0,g=0,_=0);const O=a.extractPoints(c);let v=O.shape;const w=O.holes;if(!pr.isClockWise(v)){v=v.reverse();for(let Q=0,R=w.length;Q<R;Q++){const ot=w[Q];pr.isClockWise(ot)&&(w[Q]=ot.reverse())}}const U=pr.triangulateShape(v,w),H=v;for(let Q=0,R=w.length;Q<R;Q++){const ot=w[Q];v=v.concat(ot)}function $(Q,R,ot){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(R,ot)}const G=v.length,Y=U.length;function W(Q,R,ot){let ct,it,N;const At=Q.x-R.x,gt=Q.y-R.y,T=ot.x-Q.x,S=ot.y-Q.y,F=At*At+gt*gt,Z=At*S-gt*T;if(Math.abs(Z)>Number.EPSILON){const tt=Math.sqrt(F),J=Math.sqrt(T*T+S*S),It=R.x-gt/tt,dt=R.y+At/tt,yt=ot.x-S/J,Zt=ot.y+T/J,ft=((yt-It)*S-(Zt-dt)*T)/(At*S-gt*T);ct=It+At*ft-Q.x,it=dt+gt*ft-Q.y;const Ct=ct*ct+it*it;if(Ct<=2)return new st(ct,it);N=Math.sqrt(Ct/2)}else{let tt=!1;At>Number.EPSILON?T>Number.EPSILON&&(tt=!0):At<-Number.EPSILON?T<-Number.EPSILON&&(tt=!0):Math.sign(gt)===Math.sign(S)&&(tt=!0),tt?(ct=-gt,it=At,N=Math.sqrt(F)):(ct=At,it=gt,N=Math.sqrt(F/2))}return new st(ct/N,it/N)}const at=[];for(let Q=0,R=H.length,ot=R-1,ct=Q+1;Q<R;Q++,ot++,ct++)ot===R&&(ot=0),ct===R&&(ct=0),at[Q]=W(H[Q],H[ot],H[ct]);const L=[];let ut,Gt=at.concat();for(let Q=0,R=w.length;Q<R;Q++){const ot=w[Q];ut=[];for(let ct=0,it=ot.length,N=it-1,At=ct+1;ct<it;ct++,N++,At++)N===it&&(N=0),At===it&&(At=0),ut[ct]=W(ot[ct],ot[N],ot[At]);L.push(ut),Gt=Gt.concat(ut)}for(let Q=0;Q<p;Q++){const R=Q/p,ot=f*Math.cos(R*Math.PI/2),ct=g*Math.sin(R*Math.PI/2)+_;for(let it=0,N=H.length;it<N;it++){const At=$(H[it],at[it],ct);lt(At.x,At.y,-ot)}for(let it=0,N=w.length;it<N;it++){const At=w[it];ut=L[it];for(let gt=0,T=At.length;gt<T;gt++){const S=$(At[gt],ut[gt],ct);lt(S.x,S.y,-ot)}}}const ht=g+_;for(let Q=0;Q<G;Q++){const R=d?$(v[Q],Gt[Q],ht):v[Q];M?(b.copy(C.normals[0]).multiplyScalar(R.x),A.copy(C.binormals[0]).multiplyScalar(R.y),P.copy(x[0]).add(b).add(A),lt(P.x,P.y,P.z)):lt(R.x,R.y,0)}for(let Q=1;Q<=u;Q++)for(let R=0;R<G;R++){const ot=d?$(v[R],Gt[R],ht):v[R];M?(b.copy(C.normals[Q]).multiplyScalar(ot.x),A.copy(C.binormals[Q]).multiplyScalar(ot.y),P.copy(x[Q]).add(b).add(A),lt(P.x,P.y,P.z)):lt(ot.x,ot.y,h/u*Q)}for(let Q=p-1;Q>=0;Q--){const R=Q/p,ot=f*Math.cos(R*Math.PI/2),ct=g*Math.sin(R*Math.PI/2)+_;for(let it=0,N=H.length;it<N;it++){const At=$(H[it],at[it],ct);lt(At.x,At.y,h+ot)}for(let it=0,N=w.length;it<N;it++){const At=w[it];ut=L[it];for(let gt=0,T=At.length;gt<T;gt++){const S=$(At[gt],ut[gt],ct);M?lt(S.x,S.y+x[u-1].y,x[u-1].x+ot):lt(S.x,S.y,h+ot)}}}V(),j();function V(){const Q=i.length/3;if(d){let R=0,ot=G*R;for(let ct=0;ct<Y;ct++){const it=U[ct];Dt(it[2]+ot,it[1]+ot,it[0]+ot)}R=u+p*2,ot=G*R;for(let ct=0;ct<Y;ct++){const it=U[ct];Dt(it[0]+ot,it[1]+ot,it[2]+ot)}}else{for(let R=0;R<Y;R++){const ot=U[R];Dt(ot[2],ot[1],ot[0])}for(let R=0;R<Y;R++){const ot=U[R];Dt(ot[0]+G*u,ot[1]+G*u,ot[2]+G*u)}}n.addGroup(Q,i.length/3-Q,0)}function j(){const Q=i.length/3;let R=0;mt(H,R),R+=H.length;for(let ot=0,ct=w.length;ot<ct;ot++){const it=w[ot];mt(it,R),R+=it.length}n.addGroup(Q,i.length/3-Q,1)}function mt(Q,R){let ot=Q.length;for(;--ot>=0;){const ct=ot;let it=ot-1;it<0&&(it=Q.length-1);for(let N=0,At=u+p*2;N<At;N++){const gt=G*N,T=G*(N+1),S=R+ct+gt,F=R+it+gt,Z=R+it+T,tt=R+ct+T;Rt(S,F,Z,tt)}}}function lt(Q,R,ot){l.push(Q),l.push(R),l.push(ot)}function Dt(Q,R,ot){Nt(Q),Nt(R),Nt(ot);const ct=i.length/3,it=y.generateTopUV(n,i,ct-3,ct-2,ct-1);kt(it[0]),kt(it[1]),kt(it[2])}function Rt(Q,R,ot,ct){Nt(Q),Nt(R),Nt(ct),Nt(R),Nt(ot),Nt(ct);const it=i.length/3,N=y.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);kt(N[0]),kt(N[1]),kt(N[3]),kt(N[1]),kt(N[2]),kt(N[3])}function Nt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function kt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return NS(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ph[i.type]().fromJSON(i)),new va(n,t.options)}}const US={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new st(s,o),new st(a,l),new st(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-h),new st(d,1-g),new st(_,1-m)]:[new st(a,1-l),new st(u,1-h),new st(f,1-g),new st(p,1-m)]}};function NS(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ql extends Ne{constructor(t=new ho([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new be(i,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(o,2));function c(u){const h=i.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;pr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];pr.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=pr.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],x=y[0]+h,M=y[1]+h,C=y[2]+h;n.push(x,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return OS(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new ql(n,t.curveSegments)}}function OS(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class ss extends Ne{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,d=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){const A=C/e;h.x=-t*Math.cos(i+A*s)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(i+A*s)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(A+M,1-x),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=u[m][y+1],M=u[m][y],C=u[m+1][y],A=u[m+1][y+1];(m!==0||o>0)&&f.push(x,M,A),(m!==n-1||l<Math.PI)&&f.push(M,C,A)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mr extends Ne{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(_),h.y=(t+e*Math.cos(p))*Math.sin(_),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class FS extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ue extends Er{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rm,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $r extends Ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Hd={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Um{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const BS=new Um;class lf{constructor(t){this.manager=t!==void 0?t:BS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}lf.DEFAULT_MATERIAL_NAME="__DEFAULT";class zS extends lf{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Hd.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=da("img");function l(){u(),Hd.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){u(),i&&i(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class kS extends lf{constructor(t){super(t)}load(t,e,n,i){const s=new pn,o=new zS(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class fc extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class GS extends fc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const iu=new ve,Vd=new I,Wd=new I;class Nm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tf,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vd),Wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wd),e.updateMatrixWorld(),iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xd=new ve,Oo=new I,ru=new I;class HS extends Nm{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Oo),ru.copy(n.position),ru.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ru),n.updateMatrixWorld(),i.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd)}}class fo extends fc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new HS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class VS extends Nm{constructor(){super(new ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class su extends fc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new VS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class WS extends fc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Om{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yd(){return performance.now()}const qd=new ve;class XS{constructor(t,e,n=0,i=1/0){this.ray=new cc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Qh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qd),this}intersectObject(t,e=!0,n=[]){return _h(t,this,n,e),n.sort($d),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)_h(t[i],this,n,e);return n.sort($d),n}}function $d(r,t){return r.distance-t.distance}function _h(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)_h(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vh);function ki(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Fm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ti={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},xa={duration:.5,overwrite:!1,delay:0},cf,mn,Fe,hi=1e8,Pe=1/hi,vh=Math.PI*2,YS=vh/4,qS=0,Bm=Math.sqrt,$S=Math.cos,KS=Math.sin,cn=function(t){return typeof t=="string"},Ve=function(t){return typeof t=="function"},Zi=function(t){return typeof t=="number"},uf=function(t){return typeof t>"u"},Di=function(t){return typeof t=="object"},Fn=function(t){return t!==!1},hf=function(){return typeof window<"u"},ul=function(t){return Ve(t)||cn(t)},zm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},wn=Array.isArray,ZS=/random\([^)]+\)/g,JS=/,\s*/g,Kd=/(?:-?\.?\d|\.)+/gi,km=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Xs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ou=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Gm=/[+-]=-?[.\d]+/,jS=/[^,'"\[\]\s]+/gi,QS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ke,wi,xh,ff,ei={},$l={},Hm,Vm=function(t){return($l=po(t,ei))&&Gn},df=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ma=function(t,e){return!e&&console.warn(t)},Wm=function(t,e){return t&&(ei[t]=e)&&$l&&($l[t]=e)||ei},ya=function(){return 0},t1={suppressEvents:!0,isStart:!0,kill:!1},Ll={suppressEvents:!0,kill:!1},e1={suppressEvents:!0},pf={},gr=[],Mh={},Xm,qn={},au={},Zd=30,Dl=[],mf="",gf=function(t){var e=t[0],n,i;if(Di(e)||Ve(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Dl.length;i--&&!Dl[i].targetTest(e););n=Dl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new d0(t[i],n)))||t.splice(i,1);return t},Kr=function(t){return t._gsap||gf(fi(t))[0]._gsap},Ym=function(t,e,n){return(n=t[e])&&Ve(n)?t[e]():uf(n)&&t.getAttribute&&t.getAttribute(e)||n},Bn=function(t,e){return(t=t.split(",")).forEach(e)||t},Xe=function(t){return Math.round(t*1e5)/1e5||0},ze=function(t){return Math.round(t*1e7)/1e7||0},js=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},n1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Kl=function(){var t=gr.length,e=gr.slice(0),n,i;for(Mh={},gr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},_f=function(t){return!!(t._initted||t._startAt||t.add)},qm=function(t,e,n,i){gr.length&&!mn&&Kl(),t.render(e,n,!!(mn&&e<0&&_f(t))),gr.length&&!mn&&Kl()},$m=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(jS).length<2?e:cn(t)?t.trim():t},Km=function(t){return t},ni=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},i1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},po=function(t,e){for(var n in e)t[n]=e[n];return t},Jd=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Di(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Zl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Qo=function(t){var e=t.parent||ke,n=t.keyframes?i1(wn(t.keyframes)):ni;if(Fn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},r1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Zm=function(t,e,n,i,s){var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},dc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},yr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Zr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},s1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},yh=function(t,e,n,i){return t._startAt&&(mn?t._startAt.revert(Ll):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},o1=function r(t){return!t||t._ts&&r(t.parent)},jd=function(t){return t._repeat?mo(t._tTime,t=t.duration()+t._rDelay)*t:0},mo=function(t,e){var n=Math.floor(t=ze(t/e));return t&&n===t?n-1:n},Jl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},pc=function(t){return t._end=ze(t._start+(t._tDur/Math.abs(t._ts||t._rts||Pe)||0))},mc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ze(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),pc(t),n._dirty||Zr(n,t)),t},Jm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Jl(t.rawTime(),e),(!e._dur||La(0,e.totalDuration(),n)-e._tTime>Pe)&&e.render(n,!0)),Zr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Pe}},Ai=function(t,e,n,i){return e.parent&&yr(e),e._start=ze((Zi(n)?n:!n&&jl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ke?ai(t,n,e):t._time)+e._delay),e._end=ze(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Zm(t,e,"_first","_last",t._sort?"_start":0),jl(e)||(t._recent=e),i||Jm(t,e),t._ts<0&&mc(t,t._tTime),t},jm=function(t,e){return(ei.ScrollTrigger||df("scrollTrigger",e))&&ei.ScrollTrigger.create(e,t)},Qm=function(t,e,n,i,s){if(xf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Xm!==Zn.frame)return gr.push(t),t._lazy=[s,i],1},a1=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},jl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},l1=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&a1(t)&&!(!t._initted&&jl(t))||(t._ts<0||t._dp._ts<0)&&!jl(t))?0:1,a=t._rDelay,l=0,c,u,h;if(a&&t._repeat&&(l=La(0,t._tDur,e),u=mo(l,a),t._yoyo&&u&1&&(o=1-o),u!==mo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||mn||i||t._zTime===Pe||!e&&t._zTime){if(!t._initted&&Qm(t,e,i,n,l))return;for(h=t._zTime,t._zTime=e||(n?Pe:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&yh(t,e,n,!0),t._onUpdate&&!n&&jn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&jn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&yr(t,1),!n&&!mn&&(jn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},c1=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},go=function(t,e,n,i){var s=t._repeat,o=ze(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:ze(o*(s+1)+t._rDelay*s):o,a>0&&!i&&mc(t,t._tTime=t._tDur*a),t.parent&&pc(t),n||Zr(t.parent,t),t},Qd=function(t){return t instanceof Un?Zr(t):go(t,t._dur)},u1={_start:0,endTime:ya,totalDuration:ya},ai=function r(t,e,n){var i=t.labels,s=t._recent||u1,o=t.duration()>=hi?s.endTime(!1):t._dur,a,l,c;return cn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(wn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ta=function(t,e,n){var i=Zi(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Fn(l.vars.inherit)&&l.parent;o.immediateRender=Fn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Je(e[0],o,e[s+1])},Cr=function(t,e){return t||t===0?e(t):e},La=function(t,e,n){return n<t?t:n>e?e:n},Mn=function(t,e){return!cn(t)||!(e=QS.exec(t))?"":e[1]},h1=function(t,e,n){return Cr(n,function(i){return La(t,e,i)})},Sh=[].slice,t0=function(t,e){return t&&Di(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Di(t[0]))&&!t.nodeType&&t!==wi},f1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return cn(i)&&!e||t0(i,1)?(s=n).push.apply(s,fi(i)):n.push(i)})||n},fi=function(t,e,n){return Fe&&!e&&Fe.selector?Fe.selector(t):cn(t)&&!n&&(xh||!_o())?Sh.call((e||ff).querySelectorAll(t),0):wn(t)?f1(t,n):t0(t)?Sh.call(t,0):t?[t]:[]},wh=function(t){return t=fi(t)[0]||Ma("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return fi(e,n.querySelectorAll?n:n===t?Ma("Invalid scope")||ff.createElement("div"):t)}},e0=function(t){return t.sort(function(){return .5-Math.random()})},n0=function(t){if(Ve(t))return t;var e=Di(t)?t:{each:t},n=Jr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,h=i;return cn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,g){var _=(g||e).length,p=o[_],m,y,x,M,C,A,b,P,O;if(!p){if(O=e.grid==="auto"?0:(e.grid||[1,hi])[1],!O){for(b=-hi;b<(b=g[O++].getBoundingClientRect().left)&&O<_;);O<_&&O--}for(p=o[_]=[],m=l?Math.min(O,_)*u-.5:i%O,y=O===hi?0:l?_*h/O-.5:i/O|0,b=0,P=hi,A=0;A<_;A++)x=A%O-m,M=y-(A/O|0),p[A]=C=c?Math.abs(c==="y"?M:x):Bm(x*x+M*M),C>b&&(b=C),C<P&&(P=C);i==="random"&&e0(p),p.max=b-P,p.min=P,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(O>_?_-1:c?c==="y"?_/O:O:Math.max(O,_/O))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Mn(e.amount||e.each)||0,n=n&&_<0?T1(n):n}return _=(p[d]-p.min)/p.max||0,ze(p.b+(n?n(_):_)*p.v)+p.u}},bh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ze(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Zi(n)?0:Mn(n))}},i0=function(t,e){var n=wn(t),i,s;return!n&&Di(t)&&(i=n=t.radius||hi,t.values?(t=fi(t.values),(s=!Zi(t[0]))&&(i*=i)):t=bh(t.increment)),Cr(e,n?Ve(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=hi,u=0,h=t.length,d,f;h--;)s?(d=t[h].x-a,f=t[h].y-l,d=d*d+f*f):d=Math.abs(t[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?t[u]:o,s||u===o||Zi(o)?u:u+Mn(o)}:bh(t))},r0=function(t,e,n,i){return Cr(wn(t)?!e:n===!0?!!(n=0):!i,function(){return wn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},d1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},p1=function(t,e){return function(n){return t(parseFloat(n))+(e||Mn(n))}},m1=function(t,e,n){return o0(t,e,0,1,n)},s0=function(t,e,n){return Cr(n,function(i){return t[~~e(i)]})},g1=function r(t,e,n){var i=e-t;return wn(t)?s0(t,r(0,t.length),e):Cr(n,function(s){return(i+(s-t)%i)%i+t})},_1=function r(t,e,n){var i=e-t,s=i*2;return wn(t)?s0(t,r(0,t.length-1),e):Cr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Sa=function(t){return t.replace(ZS,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(JS);return r0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},o0=function(t,e,n,i,s){var o=e-t,a=i-n;return Cr(s,function(l){return n+((l-t)/o*a||0)})},v1=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=cn(t),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(wn(t)&&!wn(e)){for(u=[],h=t.length,d=h-2,c=1;c<h;c++)u.push(r(t[c-1],t[c]));h--,s=function(g){g*=h;var _=Math.min(d,~~g);return u[_](g-_)},n=e}else i||(t=po(wn(t)?[]:{},t));if(!u){for(l in e)vf.call(a,t,l,"get",e[l]);s=function(g){return Sf(g,a)||(o?t.p:t)}}}return Cr(n,s)},tp=function(t,e,n){var i=t.labels,s=hi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},jn=function(t,e,n){var i=t.vars,s=i[e],o=Fe,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&gr.length&&Kl(),a&&(Fe=a),u=l?s.apply(c,l):s.call(c),Fe=o,u},Vo=function(t){return yr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!mn),t.progress()<1&&jn(t,"onInterrupt"),t},Ys,a0=[],l0=function(t){if(t)if(t=!t.name&&t.default||t,hf()||t.headless){var e=t.name,n=Ve(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ya,render:Sf,add:vf,kill:N1,modifier:U1,rawVars:0},o={targetTest:0,get:0,getSetter:yf,aliases:{},register:0};if(_o(),t!==i){if(qn[e])return;ni(i,ni(Zl(t,s),o)),po(i.prototype,po(s,Zl(t,o))),qn[i.prop=e]=i,t.targetTest&&(Dl.push(i),pf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Wm(e,i),t.register&&t.register(Gn,i,zn)}else a0.push(t)},De=255,Wo={aqua:[0,De,De],lime:[0,De,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,De],navy:[0,0,128],white:[De,De,De],olive:[128,128,0],yellow:[De,De,0],orange:[De,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[De,0,0],pink:[De,192,203],cyan:[0,De,De],transparent:[De,De,De,0]},lu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*De+.5|0},c0=function(t,e,n){var i=t?Zi(t)?[t>>16,t>>8&De,t&De]:0:Wo.black,s,o,a,l,c,u,h,d,f,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Wo[t])i=Wo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&De,i&De,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&De,t&De]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Kd),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=lu(l+1/3,s,o),i[1]=lu(l,s,o),i[2]=lu(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(km),n&&i.length<4&&(i[3]=1),i}else i=t.match(Kd)||Wo.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/De,o=i[1]/De,a=i[2]/De,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},u0=function(t){var e=[],n=[],i=-1;return t.split(_r).forEach(function(s){var o=s.match(Xs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},ep=function(t,e,n){var i="",s=(t+i).match(_r),o=e?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return t;if(s=s.map(function(d){return(d=c0(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=u0(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(_r,"1").split(Xs),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(_r),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},_r=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Wo)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),x1=/hsl[a]?\(/,h0=function(t){var e=t.join(" "),n;if(_r.lastIndex=0,_r.test(e))return n=x1.test(e),t[1]=ep(t[1],n),t[0]=ep(t[0],n,u0(t[1])),!0},wa,Zn=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,g=function _(p){var m=r()-i,y=p===!0,x,M,C,A;if((m>t||m<0)&&(n+=m-e),i+=m,C=i-n,x=C-o,(x>0||y)&&(A=++h.frame,d=C-h.time*1e3,h.time=C=C/1e3,o+=x+(x>=s?0:s-x),M=1),y||(l=c(_)),M)for(f=0;f<a.length;f++)a[f](C,d,A,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Hm&&(!xh&&hf()&&(wi=xh=window,ff=wi.document||{},ei.gsap=Gn,(wi.gsapVersions||(wi.gsapVersions=[])).push(Gn.version),Vm($l||wi.GreenSockGlobals||!wi.gsap&&wi||{}),a0.forEach(l0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},wa=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),wa=0,c=ya},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,y){var x=m?function(M,C,A,b){p(M,C,A,b),h.remove(x)}:p;return h.remove(p),a[y?"unshift":"push"](x),_o(),x},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&f>=m&&f--},_listeners:a},h}(),_o=function(){return!wa&&Zn.wake()},de={},M1=/^[\d.\-M][\d.\-,\s]/,y1=/["']/g,S1=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(y1,"").trim():+c,i=l.substr(a+1).trim();return e},w1=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},b1=function(t){var e=(t+"").split("("),n=de[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[S1(e[1])]:w1(t).split(",").map($m)):de._CE&&M1.test(t)?de._CE("",t):n},T1=function(t){return function(e){return 1-t(1-e)}},Jr=function(t,e){return t&&(Ve(t)?t:de[t]||b1(t))||e},fs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Bn(t,function(a){de[a]=ei[a]=s,de[o=a.toLowerCase()]=n;for(var l in s)de[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=de[a+"."+l]=s[l]}),s},f0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},cu=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/vh*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*KS((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:f0(a);return s=vh/s,l.config=function(c,u){return r(t,c,u)},l},uu=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:f0(n);return i.config=function(s){return r(t,s)},i};Bn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;fs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});de.Linear.easeNone=de.none=de.Linear.easeIn;fs("Elastic",cu("in"),cu("out"),cu());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};fs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);fs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});fs("Circ",function(r){return-(Bm(1-r*r)-1)});fs("Sine",function(r){return r===1?1:-$S(r*YS)+1});fs("Back",uu("in"),uu("out"),uu());de.SteppedEase=de.steps=ei.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Pe;return function(a){return((i*La(0,o,a)|0)+s)*n}}};xa.ease=de["quad.out"];Bn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return mf+=r+","+r+"Params,"});var d0=function(t,e){this.id=qS++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Ym,this.set=e?e.getSetter:yf},ba=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,go(this,+e.duration,1,1),this.data=e.data,Fe&&(this._ctx=Fe,Fe.data.push(this)),wa||Zn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,go(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(_o(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(mc(this,n),!s._dp||s.parent||Jm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ai(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),qm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+jd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+jd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?mo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pe?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Jl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(La(-Math.abs(this._delay),a,s),i!==!1),pc(this),s1(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{_o(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Pe,o;if(s)for(this._tTime-=Pe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Pe){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=ze(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ai(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Fn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Jl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=e1);var i=mn;return mn=n,_f(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Qd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Qd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ai(this,n),Fn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Fn(i)),this._dur||(this._zTime=-Pe),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Pe)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Ve(n)?n:Km,l=function(){var u=i.then;i.then=null,s&&s(),Ve(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Vo(this)},r}();ni(ba.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pe,_prom:0,_ps:!1,_rts:1});var Un=function(r){Fm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Fn(n.sortChildren),ke&&Ai(n.parent||ke,ki(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&jm(ki(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return ta(0,arguments,this),this},e.from=function(i,s,o){return ta(1,arguments,this),this},e.fromTo=function(i,s,o,a){return ta(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Qo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Je(i,s,ai(this,o),1),this},e.call=function(i,s,o){return Ai(this,Je.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Je(i,o,ai(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Qo(o).immediateRender=Fn(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,Qo(a).immediateRender=Fn(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:ze(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,_,p,m,y,x,M,C,A,b;if(this!==ke&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,M=this._start,x=this._ts,m=!x,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(d=ze(u%p),u===l?(_=this._repeat,d=c):(C=ze(u/p),_=~~C,_&&_===C&&(d=c,_--),d>c&&(d=c)),C=mo(this._tTime,p),!a&&this._tTime&&C!==_&&this._tTime-C*p-this._dur<=0&&(C=_),A&&_&1&&(d=c-d,b=1),_!==C&&!this._lock){var P=A&&C&1,O=P===(A&&_&1);if(_<C&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(b?0:ze(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&jn(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,C=_),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,O&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=c1(this,ze(a),ze(d)),y&&(u-=d-(d=y._start))),this._tTime=u,this._time=d,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!C&&(jn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=-Pe);break}}f=g}else{f=this._last;for(var v=i<0?i:d;f;){if(g=f._prev,(f._act||v<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(v-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(v-f._start)*f._ts,s,o||mn&&_f(f)),d!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=v?-Pe:Pe);break}}f=g}}if(y&&!s&&(this.pause(),y.render(d>=a?0:-Pe)._zTime=d>=a?1:-1,this._ts))return this._start=M,pc(this),this.render(i,s,o);this._onUpdate&&!s&&jn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&yr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(jn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Zi(s)||(s=ai(this,s,i)),!(i instanceof ba)){if(wn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(cn(i))return this.addLabel(i,s);if(Ve(i))i=Je.delayedCall(0,i);else return this}return this!==i?Ai(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-hi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Je?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return cn(i)?this.removeLabel(i):Ve(i)?this.killTweensOf(i):(i.parent===this&&dc(this,i),i===this._recent&&(this._recent=this._last),Zr(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ze(Zn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=ai(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=Je.delayedCall(0,s||ya,o);return a.data="isPause",this._hasPause=1,Ai(this,a,ai(this,i))},e.removePause=function(i){var s=this._first;for(i=ai(this,i);s;)s._start===i&&s.data==="isPause"&&yr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ar!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=fi(i),l=this._first,c=Zi(s),u;l;)l instanceof Je?n1(l._targets,a)&&(c?(!ar||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=ai(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,g=Je.to(o,ni({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Pe,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&go(g,p,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,h||[])}},s));return d?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ni({startAt:{time:ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),tp(this,ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),tp(this,ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pe)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=ze(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Zr(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Zr(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=hi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ai(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=ze(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;go(o,o===ke&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(ke._ts&&(qm(ke,Jl(i,ke)),Xm=Zn.frame),Zn.frame>=Zd){Zd+=ti.autoSleep||120;var s=ke._first;if((!s||!s._ts)&&ti.autoSleep&&Zn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Zn.sleep()}}},t}(ba);ni(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var E1=function(t,e,n,i,s,o,a){var l=new zn(this._pt,t,e,0,1,v0,null,s),c=0,u=0,h,d,f,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Sa(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(ou)||[];h=ou.exec(i);)g=h[0],_=i.substring(c,h.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?js(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=ou.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Gm.test(i)||m)&&(l.e=0),this._pt=l,l},vf=function(t,e,n,i,s,o,a,l,c,u){Ve(i)&&(i=i(s||0,t,o));var h=t[e],d=n!=="get"?n:Ve(h)?c?t[e.indexOf("set")||!Ve(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,f=Ve(h)?c?L1:g0:Mf,g;if(cn(i)&&(~i.indexOf("random(")&&(i=Sa(i)),i.charAt(1)==="="&&(g=js(d,i)+(Mn(d)||0),(g||g===0)&&(i=g))),!u||d!==i||Th)return!isNaN(d*i)&&i!==""?(g=new zn(this._pt,t,e,+d||0,i-(d||0),typeof h=="boolean"?I1:_0,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!h&&!(e in t)&&df(e,i),E1.call(this,t,e,d,i,f,l||ti.stringFilter,c))},A1=function(t,e,n,i,s){if(Ve(t)&&(t=ea(t,s,e,n,i)),!Di(t)||t.style&&t.nodeType||wn(t)||zm(t))return cn(t)?ea(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=ea(t[a],s,e,n,i);return o},p0=function(t,e,n,i,s,o){var a,l,c,u;if(qn[t]&&(a=new qn[t]).init(s,a.rawVars?e[t]:A1(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new zn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Ys))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ar,Th,xf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,y=m&&m.data==="nested"?m.vars.targets:p,x=t._overwrite==="auto"&&!cf,M=t.timeline,C=i.easeReverse||h,A,b,P,O,v,w,D,U,H,$,G,Y,W;if(M&&(!d||!s)&&(s="none"),t._ease=Jr(s,xa.ease),t._rEase=C&&(Jr(C)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||d&&!i.stagger){if(U=p[0]?Kr(p[0]).harness:0,Y=U&&i[U.prop],A=Zl(i,pf),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!f?_.render(-1,!0):_.revert(u&&g?Ll:t1),_._lazy=0),o){if(yr(t._startAt=Je.set(p,ni({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&Fn(l),startAt:null,delay:0,onUpdate:c&&function(){return jn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn||!a&&!f)&&t._startAt.revert(Ll),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),P=ni({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Fn(l),immediateRender:a,stagger:0,parent:m},A),Y&&(P[U.prop]=Y),yr(t._startAt=Je.set(p,P)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn?t._startAt.revert(Ll):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Pe,Pe);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Fn(l)||l&&!g,b=0;b<p.length;b++){if(v=p[b],D=v._gsap||gf(p)[b]._gsap,t._ptLookup[b]=$={},Mh[D.id]&&gr.length&&Kl(),G=y===p?b:y.indexOf(v),U&&(H=new U).init(v,Y||A,t,G,y)!==!1&&(t._pt=O=new zn(t._pt,v,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function(at){$[at]=O}),H.priority&&(w=1)),!U||Y)for(P in A)qn[P]&&(H=p0(P,A,t,G,v,y))?H.priority&&(w=1):$[P]=O=vf.call(t,v,P,"get",A[P],G,y,0,i.stringFilter);t._op&&t._op[b]&&t.kill(v,t._op[b]),x&&t._pt&&(ar=t,ke.killTweensOf(v,$,t.globalTime(e)),W=!t.parent,ar=0),t._pt&&l&&(Mh[D.id]=1)}w&&x0(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!W,d&&e<=0&&M.render(hi,!0,!0)},C1=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,h,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(u=d[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Th=1,t.vars[e]="+=0",xf(t,a),Th=0,l?Ma(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Xe(n)+Mn(h.e)),h.b&&(h.b=u.s+Mn(h.b))},R1=function(t,e){var n=t[0]?Kr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=po({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},P1=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(wn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},ea=function(t,e,n,i,s){return Ve(t)?t.call(e,n,i,s):cn(t)&&~t.indexOf("random(")?Sa(t):t},Ql=mf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",m0={};Bn(Ql+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return m0[r]=1});Ql=Ql.split(",");var Je=function(r){Fm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Qo(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=i.parent||ke,y=(wn(n)||zm(n)?Zi(n[0]):"length"in i)?[n]:fi(n),x,M,C,A,b,P,O,v;if(a._targets=y.length?gf(y):Ma("GSAP target "+n+" not found. https://gsap.com",!ti.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||ul(c)||ul(u)){i=a.vars;var w=i.easeReverse||i.yoyoEase;if(x=a.timeline=new Un({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:y}),x.kill(),x.parent=x._dp=ki(a),x._start=0,d||ul(c)||ul(u)){if(A=y.length,O=d&&n0(d),Di(d))for(b in d)~Ql.indexOf(b)&&(v||(v={}),v[b]=d[b]);for(M=0;M<A;M++)C=Zl(i,m0),C.stagger=0,w&&(C.easeReverse=w),v&&po(C,v),P=y[M],C.duration=+ea(c,ki(a),M,P,y),C.delay=(+ea(u,ki(a),M,P,y)||0)-a._delay,!d&&A===1&&C.delay&&(a._delay=u=C.delay,a._start+=u,C.delay=0),x.to(P,C,O?O(M,P,y):0),x._ease=de.none;x.duration()?c=u=0:a.timeline=0}else if(g){Qo(ni(x.vars.defaults,{ease:"none"})),x._ease=Jr(g.ease||i.ease||"none");var D=0,U,H,$;if(wn(g))g.forEach(function(G){return x.to(y,G,">")}),x.duration();else{C={};for(b in g)b==="ease"||b==="easeEach"||P1(b,g[b],C,g.easeEach);for(b in C)for(U=C[b].sort(function(G,Y){return G.t-Y.t}),D=0,M=0;M<U.length;M++)H=U[M],$={ease:H.e,duration:(H.t-(M?U[M-1].t:0))/100*c},$[b]=H.v,x.to(y,$,D),D+=$.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!cf&&(ar=ki(a),ke.killTweensOf(y),ar=0),Ai(m,ki(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!g&&a._start===ze(m._time)&&Fn(h)&&o1(ki(a))&&m.data!=="nested")&&(a._tTime=-Pe,a.render(Math.max(0,-u)||0)),p&&jm(ki(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Pe&&!u?l:i<Pe?0:i,d,f,g,_,p,m,y,x;if(!c)l1(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,x=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(d=ze(h%_),h===l?(g=this._repeat,d=c):(p=ze(h/_),g=~~p,g&&g===p?(d=c,g--):d>c&&(d=c)),m=this._yoyo&&g&1,m&&(d=c-d),p=mo(this._tTime,_),d===a&&!o&&this._initted&&g===p)return this._tTime=h,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(ze(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Qm(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var M=d<a;if(M!==this._inv){var C=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=C?(M?-1:1)/C:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!p&&(jn(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;x&&x.render(i<0?i:x._dur*x._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&yh(this,i,s,o),jn(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&jn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&yh(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&yr(this,1),!s&&!(u&&!a)&&(h||a||m)&&(jn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){wa||Zn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||xf(this,c),u=this._ease(c/this._dur),C1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(mc(this,0),this.parent||Zm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Vo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ar&&ar.vars.overwrite!==!0)._first||Vo(this),this.parent&&o!==this.timeline.totalDuration()&&go(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?fi(i):a,c=this._ptLookup,u=this._pt,h,d,f,g,_,p,m;if((!s||s==="all")&&r1(a,l))return s==="all"&&(this._pt=0),Vo(this);for(h=this._op=this._op||[],s!=="all"&&(cn(s)&&(_={},Bn(s,function(y){return _[y]=1}),s=_),s=R1(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],s==="all"?(h[m]=s,g=d,f={}):(f=h[m]=h[m]||{},g=s);for(_ in g)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&dc(this,p,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Vo(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ta(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return ta(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return ke.killTweensOf(i,s,o)},t}(ba);ni(Je.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Bn("staggerTo,staggerFrom,staggerFromTo",function(r){Je[r]=function(){var t=new Un,e=Sh.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Mf=function(t,e,n){return t[e]=n},g0=function(t,e,n){return t[e](n)},L1=function(t,e,n,i){return t[e](i.fp,n)},D1=function(t,e,n){return t.setAttribute(e,n)},yf=function(t,e){return Ve(t[e])?g0:uf(t[e])&&t.setAttribute?D1:Mf},_0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},I1=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},v0=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Sf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},U1=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},N1=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?dc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},O1=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},x0=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},zn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||_0,this.d=l||this,this.set=c||Mf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=O1,this.m=n,this.mt=s,this.tween=i},r}();Bn(mf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return pf[r]=1});ei.TweenMax=ei.TweenLite=Je;ei.TimelineLite=ei.TimelineMax=Un;ke=new Un({sortChildren:!1,defaults:xa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ti.stringFilter=h0;var jr=[],Il={},F1=[],np=0,B1=0,hu=function(t){return(Il[t]||F1).map(function(e){return e()})},Ta=function(){var t=Date.now(),e=[];t-np>2&&(hu("matchMediaInit"),jr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=wi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),hu("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),np=t,hu("matchMedia"))},M0=function(){function r(e,n){this.selector=n&&wh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=B1++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ve(n)&&(s=i,i=n,n=Ve);var o=this,a=function(){var c=Fe,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=wh(s)),Fe=o,h=i.apply(o,arguments),Ve(h)&&o._r.push(h),Fe=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Ve?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Fe;Fe=null,n(this),Fe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Je&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Je)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=jr.length;o--;)jr[o].id===this.id&&jr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ta):a.removeEventListener("change",Ta)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r}(),z1=function(){function r(e){this.contexts=[],this.scope=e,Fe&&Fe.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Di(n)||(n={matches:n});var o=new M0(0,s||this.scope),a=o.conditions={},l,c,u;Fe&&!o.selector&&(o.selector=Fe.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=wi.matchMedia(n[c]),l&&(jr.indexOf(o)<0&&jr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ta):l.addEventListener("change",Ta),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),tc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return l0(i)})},timeline:function(t){return new Un(t)},getTweensOf:function(t,e){return ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){cn(t)&&(t=fi(t)[0]);var s=Kr(t||{}).get,o=n?Km:$m;return n==="native"&&(n=""),t&&(e?o((qn[e]&&qn[e].get||s)(t,e,n,i)):function(a,l,c){return o((qn[a]&&qn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=fi(t),t.length>1){var i=t.map(function(u){return Gn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}t=t[0]||{};var o=qn[e],a=Kr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var h=new o;Ys._pt=0,h.init(t,n?u+n:u,Ys,0,[t]),h.render(1,h),Ys._pt&&Sf(1,Ys)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Gn.to(t,ni((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Jr(t.ease,xa.ease)),Jd(xa,t||{})},config:function(t){return Jd(ti,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!qn[a]&&!ei[a]&&Ma(e+" effect requires "+a+" plugin.")}),au[e]=function(a,l,c){return n(fi(a),ni(l||{},s),c)},o&&(Un.prototype[e]=function(a,l,c){return this.add(au[e](a,Di(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){de[t]=Jr(e)},parseEase:function(t,e){return arguments.length?Jr(t,e):de},getById:function(t){return ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Un(t),i,s;for(n.smoothChildTiming=Fn(t.smoothChildTiming),ke.remove(n),n._dp=0,n._time=n._tTime=ke._time,i=ke._first;i;)s=i._next,(e||!(!i._dur&&i instanceof Je&&i.vars.onComplete===i._targets[0]))&&Ai(n,i,i._start-i._delay),i=s;return Ai(ke,n,0),n},context:function(t,e){return t?new M0(t,e):Fe},matchMedia:function(t){return new z1(t)},matchMediaRefresh:function(){return jr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ta()},addEventListener:function(t,e){var n=Il[t]||(Il[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Il[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:g1,wrapYoyo:_1,distribute:n0,random:r0,snap:i0,normalize:m1,getUnit:Mn,clamp:h1,splitColor:c0,toArray:fi,selector:wh,mapRange:o0,pipe:d1,unitize:p1,interpolate:v1,shuffle:e0},install:Vm,effects:au,ticker:Zn,updateRoot:Un.updateRoot,plugins:qn,globalTimeline:ke,core:{PropTween:zn,globals:Wm,Tween:Je,Timeline:Un,Animation:ba,getCache:Kr,_removeLinkedListItem:dc,reverting:function(){return mn},context:function(t){return t&&Fe&&(Fe.data.push(t),t._ctx=Fe),Fe},suppressOverwrites:function(t){return cf=t}}};Bn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return tc[r]=Je[r]});Zn.add(Un.updateRoot);Ys=tc.to({},{duration:0});var k1=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},G1=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=k1(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},fu=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(cn(s)&&(l={},Bn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}G1(a,s)}}}},Gn=tc.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},fu("roundProps",bh),fu("modifiers"),fu("snap",i0))||tc;Je.version=Un.version=Gn.version="3.15.1";Hm=1;hf()&&_o();de.Power0;de.Power1;de.Power2;de.Power3;de.Power4;de.Linear;de.Quad;de.Cubic;de.Quart;de.Quint;de.Strong;de.Elastic;de.Back;de.SteppedEase;de.Bounce;de.Sine;de.Expo;de.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ip,lr,Qs,wf,Yr,rp,bf,H1=function(){return typeof window<"u"},Ji={},zr=180/Math.PI,to=Math.PI/180,Us=Math.atan2,sp=1e8,Tf=/([A-Z])/g,V1=/(left|right|width|margin|padding|x)/i,W1=/[\s,\(]\S/,Ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Eh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},X1=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Y1=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},q1=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},$1=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},y0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},S0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},K1=function(t,e,n){return t.style[e]=n},Z1=function(t,e,n){return t.style.setProperty(e,n)},J1=function(t,e,n){return t._gsap[e]=n},j1=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Q1=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},tw=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},He="transform",kn=He+"Origin",ew=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Ji&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ri[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Gi(i,a)}):this.tfm[t]=o.x?o[t]:Gi(i,t),t===kn&&(this.tfm.zOrigin=o.zOrigin);else return Ri.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(He)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(kn,e,"")),t=He}(s||e)&&this.props.push(t,e,s[t])},w0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},nw=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Tf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=bf(),(!s||!s.isStart)&&!n[He]&&(w0(n),i.zOrigin&&n[kn]&&(n[kn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},b0=function(t,e){var n={target:t,props:[],revert:nw,save:ew};return t._gsap||Gn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},T0,Ah=function(t,e){var n=lr.createElementNS?lr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):lr.createElement(t);return n&&n.style?n:lr.createElement(t)},Qn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Tf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,vo(e)||e,1)||""},op="O,Moz,ms,Ms,Webkit".split(","),vo=function(t,e,n){var i=e||Yr,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(op[o]+t in s););return o<0?null:(o===3?"ms":o>=0?op[o]:"")+t},Ch=function(){H1()&&window.document&&(ip=window,lr=ip.document,Qs=lr.documentElement,Yr=Ah("div")||{style:{}},Ah("div"),He=vo(He),kn=He+"Origin",Yr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",T0=!!vo("perspective"),bf=Gn.core.reverting,wf=1)},ap=function(t){var e=t.ownerSVGElement,n=Ah("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Qs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Qs.removeChild(n),s},lp=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},E0=function(t){var e,n;try{e=t.getBBox()}catch{e=ap(t),n=1}return e&&(e.width||e.height)||n||(e=ap(t)),e&&!e.width&&!e.x&&!e.y?{x:+lp(t,["x","cx","x1"])||0,y:+lp(t,["y","cy","y1"])||0,width:0,height:0}:e},A0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&E0(t))},Sr=function(t,e){if(e){var n=t.style,i;e in Ji&&e!==kn&&(e=He),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Tf,"-$1").toLowerCase())):n.removeAttribute(e)}},cr=function(t,e,n,i,s,o){var a=new zn(t._pt,e,n,0,1,o?S0:y0);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},cp={deg:1,rad:1,turn:1},iw={grid:1,flex:1},wr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Yr.style,l=V1.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",g,_,p,m;if(i===o||!s||cp[i]||cp[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),m=t.getCTM&&A0(t),(f||o==="%")&&(Ji[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[u],Xe(f?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===lr||!_.appendChild)&&(_=lr.body),p=_._gsap,p&&f&&p.width&&l&&p.time===Zn.time&&!p.uncache)return Xe(s/p.width*h);if(f&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=h+i,g=t[u],y?t.style[e]=y:Sr(t,e)}else(f||o==="%")&&!iw[Qn(_,"display")]&&(a.position=Qn(t,"position")),_===t&&(a.position="static"),_.appendChild(Yr),g=Yr[u],_.removeChild(Yr),a.position="absolute";return l&&f&&(p=Kr(_),p.time=Zn.time,p.width=_[u]),Xe(d?g*s/h:g&&s?h/g*s:0)},Gi=function(t,e,n,i){var s;return wf||Ch(),e in Ri&&e!=="transform"&&(e=Ri[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ji[e]&&e!=="transform"?(s=Aa(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:nc(Qn(t,kn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=ec[e]&&ec[e](t,e,n)||Qn(t,e)||Ym(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?wr(t,e,s,n)+n:s},rw=function(t,e,n,i){if(!n||n==="none"){var s=vo(e,t,1),o=s&&Qn(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Qn(t,"borderTopColor"))}var a=new zn(this._pt,t.style,e,0,1,v0),l=0,c=0,u,h,d,f,g,_,p,m,y,x,M,C;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Qn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=Qn(t,e)||i,_?t.style[e]=_:Sr(t,e)),u=[n,i],h0(u),n=u[0],i=u[1],d=n.match(Xs)||[],C=i.match(Xs)||[],C.length){for(;h=Xs.exec(i);)p=h[0],y=i.substring(l,h.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=d[c++]||"")&&(f=parseFloat(_)||0,M=_.substr((f+"").length),p.charAt(1)==="="&&(p=js(f,p)+M),m=parseFloat(p),x=p.substr((m+"").length),l=Xs.lastIndex-x.length,x||(x=x||ti.units[e]||M,l===i.length&&(i+=x,a.e+=x)),M!==x&&(f=wr(t,e,_,x)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:f,c:m-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?S0:y0;return Gm.test(i)&&(a.e=0),this._pt=a,a},up={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},sw=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=up[n]||n,e[1]=up[i]||i,e.join(" ")},ow=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ji[a]&&(l=1,a=a==="transformOrigin"?kn:He),Sr(n,a);l&&(Sr(n,He),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Aa(n,1),o.uncache=1,w0(i)))}},ec={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new zn(t._pt,e,n,0,0,ow);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Ea=[1,0,0,1,0,0],C0={},R0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},hp=function(t){var e=Qn(t,He);return R0(e)?Ea:e.substr(7).match(km).map(Xe)},Ef=function(t,e){var n=t._gsap||Kr(t),i=t.style,s=hp(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ea:s):(s===Ea&&!t.offsetParent&&t!==Qs&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Qs.appendChild(t)),s=hp(t),l?i.display=l:Sr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Qs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Rh=function(t,e,n,i,s,o){var a=t._gsap,l=s||Ef(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],x=e.split(" "),M=parseFloat(x[0])||0,C=parseFloat(x[1])||0,A,b,P,O;n?l!==Ea&&(b=f*p-g*_)&&(P=M*(p/b)+C*(-_/b)+(_*y-p*m)/b,O=M*(-g/b)+C*(f/b)-(f*y-g*m)/b,M=P,C=O):(A=E0(t),M=A.x+(~x[0].indexOf("%")?M/100*A.width:M),C=A.y+(~(x[1]||x[0]).indexOf("%")?C/100*A.height:C)),i||i!==!1&&a.smooth?(m=M-c,y=C-u,a.xOffset=h+(m*f+y*_)-m,a.yOffset=d+(m*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=C,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[kn]="0px 0px",o&&(cr(o,a,"xOrigin",c,M),cr(o,a,"yOrigin",u,C),cr(o,a,"xOffset",h,a.xOffset),cr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+C)},Aa=function(t,e){var n=t._gsap||new d0(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Qn(t,kn)||"0",u,h,d,f,g,_,p,m,y,x,M,C,A,b,P,O,v,w,D,U,H,$,G,Y,W,at,L,ut,Gt,ht,V,j;return u=h=d=_=p=m=y=x=M=0,f=g=1,n.svg=!!(t.getCTM&&A0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[He]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[He]!=="none"?l[He]:"")),i.scale=i.rotate=i.translate="none"),b=Ef(t,n.svg),n.svg&&(n.uncache?(W=t.getBBox(),c=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",Y=""):Y=!e&&t.getAttribute("data-svg-origin"),Rh(t,Y||c,!!Y||n.originIsAbsolute,n.smooth!==!1,b)),C=n.xOrigin||0,A=n.yOrigin||0,b!==Ea&&(w=b[0],D=b[1],U=b[2],H=b[3],u=$=b[4],h=G=b[5],b.length===6?(f=Math.sqrt(w*w+D*D),g=Math.sqrt(H*H+U*U),_=w||D?Us(D,w)*zr:0,y=U||H?Us(U,H)*zr+_:0,y&&(g*=Math.abs(Math.cos(y*to))),n.svg&&(u-=C-(C*w+A*U),h-=A-(C*D+A*H))):(j=b[6],ht=b[7],L=b[8],ut=b[9],Gt=b[10],V=b[11],u=b[12],h=b[13],d=b[14],P=Us(j,Gt),p=P*zr,P&&(O=Math.cos(-P),v=Math.sin(-P),Y=$*O+L*v,W=G*O+ut*v,at=j*O+Gt*v,L=$*-v+L*O,ut=G*-v+ut*O,Gt=j*-v+Gt*O,V=ht*-v+V*O,$=Y,G=W,j=at),P=Us(-U,Gt),m=P*zr,P&&(O=Math.cos(-P),v=Math.sin(-P),Y=w*O-L*v,W=D*O-ut*v,at=U*O-Gt*v,V=H*v+V*O,w=Y,D=W,U=at),P=Us(D,w),_=P*zr,P&&(O=Math.cos(P),v=Math.sin(P),Y=w*O+D*v,W=$*O+G*v,D=D*O-w*v,G=G*O-$*v,w=Y,$=W),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),f=Xe(Math.sqrt(w*w+D*D+U*U)),g=Xe(Math.sqrt(G*G+j*j)),P=Us($,G),y=Math.abs(P)>2e-4?P*zr:0,M=V?1/(V<0?-V:V):0),n.svg&&(Y=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!R0(Qn(t,He)),Y&&t.setAttribute("transform",Y))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(f*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Xe(f),n.scaleY=Xe(g),n.rotation=Xe(_)+a,n.rotationX=Xe(p)+a,n.rotationY=Xe(m)+a,n.skewX=y+a,n.skewY=x+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[kn]=nc(c)),n.xOffset=n.yOffset=0,n.force3D=ti.force3D,n.renderTransform=n.svg?lw:T0?P0:aw,n.uncache=0,n},nc=function(t){return(t=t.split(" "))[0]+" "+t[1]},du=function(t,e,n){var i=Mn(e);return Xe(parseFloat(e)+parseFloat(wr(t,"x",n+"px",i)))+i},aw=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,P0(t,e)},Nr="0deg",Fo="0px",Or=") ",P0=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,x=n.zOrigin,M="",C=m==="auto"&&t&&t!==1||m===!0;if(x&&(h!==Nr||u!==Nr)){var A=parseFloat(u)*to,b=Math.sin(A),P=Math.cos(A),O;A=parseFloat(h)*to,O=Math.cos(A),o=du(y,o,b*O*-x),a=du(y,a,-Math.sin(A)*-x),l=du(y,l,P*O*-x+x)}p!==Fo&&(M+="perspective("+p+Or),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(C||o!==Fo||a!==Fo||l!==Fo)&&(M+=l!==Fo||C?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Or),c!==Nr&&(M+="rotate("+c+Or),u!==Nr&&(M+="rotateY("+u+Or),h!==Nr&&(M+="rotateX("+h+Or),(d!==Nr||f!==Nr)&&(M+="skew("+d+", "+f+Or),(g!==1||_!==1)&&(M+="scale("+g+", "+_+Or),y.style[He]=M||"translate(0, 0)"},lw=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,x=parseFloat(o),M=parseFloat(a),C,A,b,P,O;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=to,c*=to,C=Math.cos(l)*h,A=Math.sin(l)*h,b=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(u*=to,O=Math.tan(c-u),O=Math.sqrt(1+O*O),b*=O,P*=O,u&&(O=Math.tan(u),O=Math.sqrt(1+O*O),C*=O,A*=O)),C=Xe(C),A=Xe(A),b=Xe(b),P=Xe(P)):(C=h,P=d,A=b=0),(x&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(x=wr(f,"x",o,"px"),M=wr(f,"y",a,"px")),(g||_||p||m)&&(x=Xe(x+g-(g*C+_*b)+p),M=Xe(M+_-(g*A+_*P)+m)),(i||s)&&(O=f.getBBox(),x=Xe(x+i/100*O.width),M=Xe(M+s/100*O.height)),O="matrix("+C+","+A+","+b+","+P+","+x+","+M+")",f.setAttribute("transform",O),y&&(f.style[He]=O)},cw=function(t,e,n,i,s){var o=360,a=cn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?zr:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*sp)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*sp)%o-~~(c/o)*o)),t._pt=d=new zn(t._pt,e,n,i,c,X1),d.e=u,d.u="deg",t._props.push(n),d},fp=function(t,e){for(var n in e)t[n]=e[n];return t},uw=function(t,e,n){var i=fp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[He]=e,a=Aa(n,1),Sr(n,He),n.setAttribute("transform",c)):(c=getComputedStyle(n)[He],o[He]=e,a=Aa(n,1),o[He]=c);for(l in Ji)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Mn(c),g=Mn(u),h=f!==g?wr(n,l,c,g):parseFloat(c),d=parseFloat(u),t._pt=new zn(t._pt,a,l,h,d-h,Eh),t._pt.u=g||0,t._props.push(l));fp(a,i)};Bn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});ec[t>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(g){return Gi(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(g,_){return f[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,h)}});var L0={name:"css",register:Ch,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,h,d,f,g,_,p,m,y,x,M,C,A,b,P,O;wf||Ch(),this.styles=this.styles||b0(t),P=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(qn[_]&&p0(_,e,n,i,t,s)))){if(f=typeof u,g=ec[_],f==="function"&&(u=u.call(n,i,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Sa(u)),g)g(this,t,_,u,n)&&(b=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",_r.lastIndex=0,_r.test(c)||(p=Mn(c),m=Mn(u),m?p!==m&&(c=wr(t,_,c,m)+m):p&&(u+=p)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),P.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],cn(c)&&~c.indexOf("random(")&&(c=Sa(c)),Mn(c+"")||c==="auto"||(c+=ti.units[_]||Mn(Gi(t,_))||""),(c+"").charAt(1)==="="&&(c=Gi(t,_))):c=Gi(t,_),d=parseFloat(c),y=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),_ in Ri&&(_==="autoAlpha"&&(d===1&&Gi(t,"visibility")==="hidden"&&h&&(d=0),P.push("visibility",0,a.visibility),cr(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=Ri[_],~_.indexOf(",")&&(_=_.split(",")[0]))),x=_ in Ji,x){if(this.styles.save(_),O=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Qn(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var v=t.style.perspective;t.style.perspective=u,u=Qn(t,"perspective"),v?t.style.perspective=v:Sr(t,"perspective")}h=parseFloat(u)}if(M||(C=t._gsap,C.renderTransform&&!e.parseTransform||Aa(t,e.parseTransform),A=e.smoothOrigin!==!1&&C.smooth,M=this._pt=new zn(this._pt,a,He,0,1,C.renderTransform,C,0,-1),M.dep=1),_==="scale")this._pt=new zn(this._pt,C,"scaleY",C.scaleY,(y?js(C.scaleY,y+h):h)-C.scaleY||0,Eh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){P.push(kn,0,a[kn]),u=sw(u),C.svg?Rh(t,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==C.zOrigin&&cr(this,C,"zOrigin",C.zOrigin,m),cr(this,a,_,nc(c),nc(u)));continue}else if(_==="svgOrigin"){Rh(t,u,1,A,0,this);continue}else if(_ in C0){cw(this,C,_,d,y?js(d,y+u):u);continue}else if(_==="smoothOrigin"){cr(this,C,"smooth",C.smooth,u);continue}else if(_==="force3D"){C[_]=u;continue}else if(_==="transform"){uw(this,u,t);continue}}else _ in a||(_=vo(_)||_);if(x||(h||h===0)&&(d||d===0)&&!W1.test(u)&&_ in a)p=(c+"").substr((d+"").length),h||(h=0),m=Mn(u)||(_ in ti.units?ti.units[_]:p),p!==m&&(d=wr(t,_,c,m)),this._pt=new zn(this._pt,x?C:a,_,d,(y?js(d,y+h):h)-d,!x&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?$1:Eh),this._pt.u=m||0,x&&O!==u?(this._pt.b=c,this._pt.e=O,this._pt.r=q1):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=Y1);else if(_ in a)rw.call(this,t,_,c,y?y+u:u);else if(_ in t)this.add(t,_,c||t[_],y?y+u:u,i,s);else if(_!=="parseTransform"){df(_,u);continue}x||(_ in a?P.push(_,0,a[_]):typeof t[_]=="function"?P.push(_,2,t[_]()):P.push(_,1,c||t[_])),o.push(_)}}b&&x0(this)},render:function(t,e){if(e.tween._time||!bf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Gi,aliases:Ri,getSetter:function(t,e,n){var i=Ri[e];return i&&i.indexOf(",")<0&&(e=i),e in Ji&&e!==kn&&(t._gsap.x||Gi(t,"x"))?n&&rp===n?e==="scale"?j1:J1:(rp=n||{})&&(e==="scale"?Q1:tw):t.style&&!uf(t.style[e])?K1:~e.indexOf("-")?Z1:yf(t,e)},core:{_removeProperty:Sr,_getMatrix:Ef}};Gn.utils.checkPrefix=vo;Gn.core.getStyleSaver=b0;(function(r,t,e,n){var i=Bn(r+","+t+","+e,function(s){Ji[s]=1});Bn(t,function(s){ti.units[s]="deg",C0[s]=1}),Ri[i[13]]=r+","+t,Bn(n,function(s){var o=s.split(":");Ri[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Bn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ti.units[r]="px"});Gn.registerPlugin(L0);var pe=Gn.registerPlugin(L0)||Gn;pe.core.Tween;function hw(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function fw(r,t,e){return t&&hw(r.prototype,t),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var fn,Ul,Nn,ur,hr,eo,D0,kr,no,I0,Wi,vi,U0,N0=function(){return fn||typeof window<"u"&&(fn=window.gsap)&&fn.registerPlugin&&fn},O0=1,qs=[],le=[],Li=[],na=Date.now,Ph=function(t,e){return e},dw=function(){var t=no.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,le),i.push.apply(i,Li),le=n,Li=i,Ph=function(o,a){return e[o](a)}},vr=function(t,e){return~Li.indexOf(t)&&Li[Li.indexOf(t)+1][e]},ia=function(t){return!!~I0.indexOf(t)},En=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Tn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},hl="scrollLeft",fl="scrollTop",Lh=function(){return Wi&&Wi.isPressed||le.cache++},ic=function(t,e){var n=function i(s){if(s||s===0){O0&&Nn.history.scrollRestoration!=="manual"&&(Nn.history.scrollRestoration="manual");var o=Wi&&Wi.isPressed;s=i.v=Math.round(s)||(Wi&&Wi.iOS?1:0),t(s),i.cacheID=le.cache,o&&Ph("ss",s)}else(e||le.cache!==i.cacheID||Ph("ref"))&&(i.cacheID=le.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Ln={s:hl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ic(function(r){return arguments.length?Nn.scrollTo(r,tn.sc()):Nn.pageXOffset||ur[hl]||hr[hl]||eo[hl]||0})},tn={s:fl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ln,sc:ic(function(r){return arguments.length?Nn.scrollTo(Ln.sc(),r):Nn.pageYOffset||ur[fl]||hr[fl]||eo[fl]||0})},Dn=function(t,e){return(e&&e._ctx&&e._ctx.selector||fn.utils.toArray)(t)[0]||(typeof t=="string"&&fn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},pw=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},br=function(t,e){var n=e.s,i=e.sc;ia(t)&&(t=ur.scrollingElement||hr);var s=le.indexOf(t),o=i===tn.sc?1:2;!~s&&(s=le.push(t)-1),le[s+o]||En(t,"scroll",Lh);var a=le[s+o],l=a||(le[s+o]=ic(vr(t,n),!0)||(ia(t)?i:ic(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=fn.getProperty(t,"scrollBehavior")==="smooth"),l},Dh=function(t,e,n){var i=t,s=t,o=na(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var p=na();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},d=function(g){var _=a,p=s,m=na();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:h,getVelocity:d}},Bo=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},dp=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},F0=function(){no=fn.core.globals().ScrollTrigger,no&&no.core&&dw()},B0=function(t){return fn=t||N0(),!Ul&&fn&&typeof document<"u"&&document.body&&(Nn=window,ur=document,hr=ur.documentElement,eo=ur.body,I0=[Nn,ur,hr,eo],fn.utils.clamp,U0=fn.core.context||function(){},kr="onpointerenter"in eo?"pointer":"mouse",D0=$e.isTouch=Nn.matchMedia&&Nn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Nn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,vi=$e.eventTypes=("ontouchstart"in hr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in hr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return O0=0},500),Ul=1),no||F0(),Ul};Ln.op=tn;le.cache=0;var $e=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Ul||B0(fn)||console.warn("Please gsap.registerPlugin(Observer)"),no||F0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,y=n.onDrag,x=n.onPress,M=n.onRelease,C=n.onRight,A=n.onLeft,b=n.onUp,P=n.onDown,O=n.onChangeX,v=n.onChangeY,w=n.onChange,D=n.onToggleX,U=n.onToggleY,H=n.onHover,$=n.onHoverEnd,G=n.onMove,Y=n.ignoreCheck,W=n.isNormalizer,at=n.onGestureStart,L=n.onGestureEnd,ut=n.onWheel,Gt=n.onEnable,ht=n.onDisable,V=n.onClick,j=n.scrollSpeed,mt=n.capture,lt=n.allowClicks,Dt=n.lockAxis,Rt=n.onLockAxis;this.target=a=Dn(a)||hr,this.vars=n,f&&(f=fn.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,j=j||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Nn.getComputedStyle(eo).lineHeight)||22);var Nt,kt,Q,R,ot,ct,it,N=this,At=0,gt=0,T=n.passive||!u&&n.passive!==!1,S=br(a,Ln),F=br(a,tn),Z=S(),tt=F(),J=~o.indexOf("touch")&&!~o.indexOf("pointer")&&vi[0]==="pointerdown",It=ia(a),dt=a.ownerDocument||ur,yt=[0,0,0],Zt=[0,0,0],ft=0,Ct=function(){return ft=na()},Ut=function(Et,Qt){return(N.event=Et)&&f&&pw(Et.target,f)||Qt&&J&&Et.pointerType!=="touch"||Y&&Y(Et,Qt)},qt=function(){N._vx.reset(),N._vy.reset(),kt.pause(),h&&h(N)},Tt=function(){var Et=N.deltaX=dp(yt),Qt=N.deltaY=dp(Zt),vt=Math.abs(Et)>=i,Ht=Math.abs(Qt)>=i;w&&(vt||Ht)&&w(N,Et,Qt,yt,Zt),vt&&(C&&N.deltaX>0&&C(N),A&&N.deltaX<0&&A(N),O&&O(N),D&&N.deltaX<0!=At<0&&D(N),At=N.deltaX,yt[0]=yt[1]=yt[2]=0),Ht&&(P&&N.deltaY>0&&P(N),b&&N.deltaY<0&&b(N),v&&v(N),U&&N.deltaY<0!=gt<0&&U(N),gt=N.deltaY,Zt[0]=Zt[1]=Zt[2]=0),(R||Q)&&(G&&G(N),Q&&(p&&Q===1&&p(N),y&&y(N),Q=0),R=!1),ct&&!(ct=!1)&&Rt&&Rt(N),ot&&(ut(N),ot=!1),Nt=0},te=function(Et,Qt,vt){yt[vt]+=Et,Zt[vt]+=Qt,N._vx.update(Et),N._vy.update(Qt),c?Nt||(Nt=requestAnimationFrame(Tt)):Tt()},$t=function(Et,Qt){Dt&&!it&&(N.axis=it=Math.abs(Et)>Math.abs(Qt)?"x":"y",ct=!0),it!=="y"&&(yt[2]+=Et,N._vx.update(Et,!0)),it!=="x"&&(Zt[2]+=Qt,N._vy.update(Qt,!0)),c?Nt||(Nt=requestAnimationFrame(Tt)):Tt()},ne=function(Et){if(!Ut(Et,1)){Et=Bo(Et,u);var Qt=Et.clientX,vt=Et.clientY,Ht=Qt-N.x,Ot=vt-N.y,jt=N.isDragging;N.x=Qt,N.y=vt,(jt||(Ht||Ot)&&(Math.abs(N.startX-Qt)>=s||Math.abs(N.startY-vt)>=s))&&(Q||(Q=jt?2:1),jt||(N.isDragging=!0),$t(Ht,Ot))}},B=N.onPress=function(Pt){Ut(Pt,1)||Pt&&Pt.button||(N.axis=it=null,kt.pause(),N.isPressed=!0,Pt=Bo(Pt),At=gt=0,N.startX=N.x=Pt.clientX,N.startY=N.y=Pt.clientY,N._vx.reset(),N._vy.reset(),En(W?a:dt,vi[1],ne,T,!0),N.deltaX=N.deltaY=0,x&&x(N))},rt=N.onRelease=function(Pt){if(!Ut(Pt,1)){Tn(W?a:dt,vi[1],ne,!0);var Et=!isNaN(N.y-N.startY),Qt=N.isDragging,vt=Qt&&(Math.abs(N.x-N.startX)>3||Math.abs(N.y-N.startY)>3),Ht=Bo(Pt);!vt&&Et&&(N._vx.reset(),N._vy.reset(),u&&lt&&fn.delayedCall(.08,function(){if(na()-ft>300&&!Pt.defaultPrevented){if(Pt.target.click)Pt.target.click();else if(dt.createEvent){var Ot=dt.createEvent("MouseEvents");Ot.initMouseEvent("click",!0,!0,Nn,1,Ht.screenX,Ht.screenY,Ht.clientX,Ht.clientY,!1,!1,!1,!1,0,null),Pt.target.dispatchEvent(Ot)}}})),N.isDragging=N.isGesturing=N.isPressed=!1,h&&Qt&&!W&&kt.restart(!0),Q&&Tt(),m&&Qt&&m(N),M&&M(N,vt)}},K=function(Et){return Et.touches&&Et.touches.length>1&&(N.isGesturing=!0)&&at(Et,N.isDragging)},et=function(){return(N.isGesturing=!1)||L(N)},_t=function(Et){if(!Ut(Et)){var Qt=S(),vt=F();te((Qt-Z)*j,(vt-tt)*j,1),Z=Qt,tt=vt,h&&kt.restart(!0)}},xt=function(Et){if(!Ut(Et)){Et=Bo(Et,u),ut&&(ot=!0);var Qt=(Et.deltaMode===1?l:Et.deltaMode===2?Nn.innerHeight:1)*g;te(Et.deltaX*Qt,Et.deltaY*Qt,0),h&&!W&&kt.restart(!0)}},nt=function(Et){if(!Ut(Et)){var Qt=Et.clientX,vt=Et.clientY,Ht=Qt-N.x,Ot=vt-N.y;N.x=Qt,N.y=vt,R=!0,h&&kt.restart(!0),(Ht||Ot)&&$t(Ht,Ot)}},Ft=function(Et){N.event=Et,H(N)},St=function(Et){N.event=Et,$(N)},Vt=function(Et){return Ut(Et)||Bo(Et,u)&&V(N)};kt=N._dc=fn.delayedCall(d||.25,qt).pause(),N.deltaX=N.deltaY=0,N._vx=Dh(0,50,!0),N._vy=Dh(0,50,!0),N.scrollX=S,N.scrollY=F,N.isDragging=N.isGesturing=N.isPressed=!1,U0(this),N.enable=function(Pt){return N.isEnabled||(En(It?dt:a,"scroll",Lh),o.indexOf("scroll")>=0&&En(It?dt:a,"scroll",_t,T,mt),o.indexOf("wheel")>=0&&En(a,"wheel",xt,T,mt),(o.indexOf("touch")>=0&&D0||o.indexOf("pointer")>=0)&&(En(a,vi[0],B,T,mt),En(dt,vi[2],rt),En(dt,vi[3],rt),lt&&En(a,"click",Ct,!0,!0),V&&En(a,"click",Vt),at&&En(dt,"gesturestart",K),L&&En(dt,"gestureend",et),H&&En(a,kr+"enter",Ft),$&&En(a,kr+"leave",St),G&&En(a,kr+"move",nt)),N.isEnabled=!0,N.isDragging=N.isGesturing=N.isPressed=R=Q=!1,N._vx.reset(),N._vy.reset(),Z=S(),tt=F(),Pt&&Pt.type&&B(Pt),Gt&&Gt(N)),N},N.disable=function(){N.isEnabled&&(qs.filter(function(Pt){return Pt!==N&&ia(Pt.target)}).length||Tn(It?dt:a,"scroll",Lh),N.isPressed&&(N._vx.reset(),N._vy.reset(),Tn(W?a:dt,vi[1],ne,!0)),Tn(It?dt:a,"scroll",_t,mt),Tn(a,"wheel",xt,mt),Tn(a,vi[0],B,mt),Tn(dt,vi[2],rt),Tn(dt,vi[3],rt),Tn(a,"click",Ct,!0),Tn(a,"click",Vt),Tn(dt,"gesturestart",K),Tn(dt,"gestureend",et),Tn(a,kr+"enter",Ft),Tn(a,kr+"leave",St),Tn(a,kr+"move",nt),N.isEnabled=N.isPressed=N.isDragging=!1,ht&&ht(N))},N.kill=N.revert=function(){N.disable();var Pt=qs.indexOf(N);Pt>=0&&qs.splice(Pt,1),Wi===N&&(Wi=0)},qs.push(N),W&&ia(a)&&(Wi=N),N.enable(_)},fw(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();$e.version="3.15.1";$e.create=function(r){return new $e(r)};$e.register=B0;$e.getAll=function(){return qs.slice()};$e.getById=function(r){return qs.filter(function(t){return t.vars.id===r})[0]};N0()&&fn.registerPlugin($e);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Bt,Gs,ae,Te,Kn,we,Af,rc,Ca,ra,Xo,dl,vn,gc,Ih,Rn,pp,mp,Hs,z0,pu,k0,Cn,Uh,G0,H0,sr,Nh,Cf,io,Rf,xr,Oh,mu,pl=1,xn=Date.now,gu=xn(),di=0,Yo=0,gp=function(t,e,n){var i=Yn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},_p=function(t,e){return e&&(!Yn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},mw=function r(){return Yo&&requestAnimationFrame(r)},vp=function(){return gc=1},xp=function(){return gc=0},bi=function(t){return t},qo=function(t){return Math.round(t*1e5)/1e5||0},V0=function(){return typeof window<"u"},W0=function(){return Bt||V0()&&(Bt=window.gsap)&&Bt.registerPlugin&&Bt},os=function(t){return!!~Af.indexOf(t)},X0=function(t){return(t==="Height"?Rf:ae["inner"+t])||Kn["client"+t]||we["client"+t]},Y0=function(t){return vr(t,"getBoundingClientRect")||(os(t)?function(){return zl.width=ae.innerWidth,zl.height=Rf,zl}:function(){return Hi(t)})},gw=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=vr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?X0(s):t["client"+s])||0}},_w=function(t,e){return!e||~Li.indexOf(t)?Y0(t):function(){return zl}},Pi=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=vr(t,n))?o()-Y0(t)()[s]:os(t)?(Kn[n]||we[n])-X0(i):t[n]-t["offset"+i])},ml=function(t,e){for(var n=0;n<Hs.length;n+=3)(!e||~e.indexOf(Hs[n+1]))&&t(Hs[n],Hs[n+1],Hs[n+2])},Yn=function(t){return typeof t=="string"},yn=function(t){return typeof t=="function"},$o=function(t){return typeof t=="number"},Gr=function(t){return typeof t=="object"},zo=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Ns=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Os=Math.abs,q0="left",$0="top",Pf="right",Lf="bottom",Qr="width",ts="height",sa="Right",oa="Left",aa="Top",la="Bottom",Ze="padding",li="margin",xo="Width",Df="Height",Qe="px",ci=function(t){return ae.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},vw=function(t){var e=ci(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Mp=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Hi=function(t,e){var n=e&&ci(t)[Ih]!=="matrix(1, 0, 0, 1, 0, 0)"&&Bt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},sc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},K0=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},xw=function(t){return function(e){return Bt.utils.snap(K0(t),e)}},If=function(t){var e=Bt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Mw=function(t){return function(e,n){return If(K0(t))(e,n.direction)}},gl=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},an=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},on=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},_l=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},yp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},vl={toggleActions:"play",anticipatePin:0},oc={top:0,left:0,center:.5,bottom:1,right:1},Nl=function(t,e){if(Yn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in oc?oc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},xl=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,g=Te.createElement("div"),_=os(n)||vr(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=_?we:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,x=y?c:u,M="border-color:"+x+";font-size:"+h+";color:"+x+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(M+=(i===tn?Pf:Lf)+":"+(o+parseFloat(d))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=M,g.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Ol(g,0,i,y),g},Ol=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+xo]=1,s["border"+a+xo]=0,s[n.p]=e+"px",Bt.set(t,s)},oe=[],Fh={},Ra,Sp=function(){return xn()-di>34&&(Ra||(Ra=requestAnimationFrame($i)))},Fs=function(){(!Cn||!Cn.isPressed||Cn.startX>we.clientWidth)&&(le.cache++,Cn?Ra||(Ra=requestAnimationFrame($i)):$i(),di||ls("scrollStart"),di=xn())},_u=function(){H0=ae.innerWidth,G0=ae.innerHeight},Ko=function(t){le.cache++,(t===!0||!vn&&!k0&&!Te.fullscreenElement&&!Te.webkitFullscreenElement&&(!Uh||H0!==ae.innerWidth||Math.abs(ae.innerHeight-G0)>ae.innerHeight*.25))&&rc.restart(!0)},as={},yw=[],Z0=function r(){return on(ce,"scrollEnd",r)||qr(!0)},ls=function(t){return as[t]&&as[t].map(function(e){return e()})||yw},Xn=[],J0=function(t){for(var e=0;e<Xn.length;e+=5)(!t||Xn[e+4]&&Xn[e+4].query===t)&&(Xn[e].style.cssText=Xn[e+1],Xn[e].getBBox&&Xn[e].setAttribute("transform",Xn[e+2]||""),Xn[e+3].uncache=1)},j0=function(){le.cache++,le.forEach(function(t){return yn(t)&&(t.rec=t())})},Uf=function(t,e){var n;for(Rn=0;Rn<oe.length;Rn++)n=oe[Rn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));xr=!0,e&&J0(e),e||ls("revert")},Q0=function(t,e){le.cache++,(e||!Pn)&&le.forEach(function(n){return yn(n)&&n.cacheID++&&(n.rec=0)}),Yn(t)&&(Cf=t,ae.history.scrollRestoration!==t&&(ae.history.scrollRestoration=t))},Pn,es=0,wp,Sw=function(){if(wp!==es){var t=wp=es;requestAnimationFrame(function(){return t===es&&qr(!0)})}},tg=function(){we.appendChild(io),Rf=!Cn&&io.offsetHeight||ae.innerHeight,we.removeChild(io)},bp=function(t){return Ca(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},qr=function(t,e){if(Kn=Te.documentElement,we=Te.body,Af=[ae,Te,Kn,we],di&&!t&&!xr){an(ce,"scrollEnd",Z0);return}tg(),Pn=ce.isRefreshing=!0,xr||j0();var n=ls("refreshInit");z0&&ce.sort(),e||Uf(),le.forEach(function(i){yn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),oe.slice(0).forEach(function(i){return i.refresh()}),xr=!1,oe.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Oh=1,bp(!0),oe.forEach(function(i){var s=Pi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),bp(!1),Oh=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),le.forEach(function(i){yn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Q0(Cf,1),rc.pause(),es++,Pn=2,$i(2),oe.forEach(function(i){return yn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Pn=ce.isRefreshing=!1,ls("refresh")},Bh=0,Fl=1,ca,$i=function(t){if(t===2||!Pn&&!xr){ce.isUpdating=!0,ca&&ca.update(0);var e=oe.length,n=xn(),i=n-gu>=50,s=e&&oe[0].scroll();if(Fl=Bh>s?-1:1,Pn||(Bh=s),i&&(di&&!gc&&n-di>200&&(di=0,ls("scrollEnd")),Xo=gu,gu=n),Fl<0){for(Rn=e;Rn-- >0;)oe[Rn]&&oe[Rn].update(0,i);Fl=1}else for(Rn=0;Rn<e;Rn++)oe[Rn]&&oe[Rn].update(0,i);ce.isUpdating=!1}Ra=0},zh=[q0,$0,Lf,Pf,li+la,li+sa,li+aa,li+oa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Bl=zh.concat([Qr,ts,"boxSizing","max"+xo,"max"+Df,"position",li,Ze,Ze+aa,Ze+sa,Ze+la,Ze+oa]),ww=function(t,e,n){ro(n);var i=t._gsap;if(i.spacerIsNative)ro(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},vu=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=zh.length,o=e.style,a=t.style,l;s--;)l=zh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Lf]=a[Pf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Qr]=sc(t,Ln)+Qe,o[ts]=sc(t,tn)+Qe,o[Ze]=a[li]=a[$0]=a[q0]="0",ro(i),a[Qr]=a["max"+xo]=n[Qr],a[ts]=a["max"+Df]=n[ts],a[Ze]=n[Ze],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},bw=/([A-Z])/g,ro=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Bt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(bw,"-$1").toLowerCase())}},Ml=function(t){for(var e=Bl.length,n=t.style,i=[],s=0;s<e;s++)i.push(Bl[s],n[Bl[s]]);return i.t=t,i},Tw=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},zl={left:0,top:0},Tp=function(t,e,n,i,s,o,a,l,c,u,h,d,f,g){yn(t)&&(t=t(l)),Yn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Nl("0"+t.substr(3),n):0));var _=f?f.time():0,p,m,y;if(f&&f.seek(0),isNaN(t)||(t=+t),$o(t))f&&(t=Bt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&Ol(a,n,i,!0);else{yn(e)&&(e=e(l));var x=(t||"0").split(" "),M,C,A,b;y=Dn(e,l)||we,M=Hi(y)||{},(!M||!M.left&&!M.top)&&ci(y).display==="none"&&(b=y.style.display,y.style.display="block",M=Hi(y),b?y.style.display=b:y.style.removeProperty("display")),C=Nl(x[0],M[i.d]),A=Nl(x[1]||"0",n),t=M[i.p]-c[i.p]-u+C+s-A,a&&Ol(a,A,i,n-A<20||a._isStart&&A>20),n-=n-A}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var P=t+n,O=o._isStart;p="scroll"+i.d2,Ol(o,P,i,O&&P>20||!O&&(h?Math.max(we[p],Kn[p]):o.parentNode[p])<=P+1),h&&(c=Hi(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Qe))}return f&&y&&(p=Hi(y),f.seek(d),m=Hi(y),f._caScrollDist=p[i.p]-m[i.p],t=t/f._caScrollDist*d),f&&f.seek(_),f?t:Math.round(t)},Ew=/(webkit|moz|length|cssText|inset)/i,Ep=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===we){t._stOrig=s.cssText,a=ci(t);for(o in a)!+o&&!Ew.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Bt.core.getCache(t).uncache=1,e.appendChild(t)}},eg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},yl=function(t,e,n){var i={};i[e.p]="+="+n,Bt.set(t,i)},Ap=function(t,e){var n=br(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,g={};c=c||n();var _=eg(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){le.cache++,o.tween&&$i()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Bt.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},an(t,"wheel",n.wheelHandler),ce.isTouch&&an(t,"touchmove",n.wheelHandler),s},ce=function(){function r(e,n){Gs||r.register(Bt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Nh(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Yo){this.update=this.refresh=this.kill=bi;return}n=Mp(Yn(n)||$o(n)||n.nodeType?{trigger:n}:n,vl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,x=s.once,M=s.snap,C=s.pinReparent,A=s.pinSpacer,b=s.containerAnimation,P=s.fastScrollEnd,O=s.preventOverlaps,v=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ln:tn,w=!h&&h!==0,D=Dn(n.scroller||ae),U=Bt.core.getCache(D),H=os(D),$=("pinType"in n?n.pinType:vr(D,"pinType")||H&&"fixed")==="fixed",G=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Y=w&&n.toggleActions.split(" "),W="markers"in n?n.markers:vl.markers,at=H?0:parseFloat(ci(D)["border"+v.p2+xo])||0,L=this,ut=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Gt=gw(D,H,v),ht=_w(D,H),V=0,j=0,mt=0,lt=br(D,v),Dt,Rt,Nt,kt,Q,R,ot,ct,it,N,At,gt,T,S,F,Z,tt,J,It,dt,yt,Zt,ft,Ct,Ut,qt,Tt,te,$t,ne,B,rt,K,et,_t,xt,nt,Ft,St;if(L._startClamp=L._endClamp=!1,L._dir=v,p*=45,L.scroller=D,L.scroll=b?b.time.bind(b):lt,kt=lt(),xr&&lt.rec==null&&(lt.rec=kt),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(z0=1,n.refreshPriority===-9999&&(ca=L)),U.tweenScroll=U.tweenScroll||{top:Ap(D,tn),left:Ap(D,Ln)},L.tweenTo=Dt=U.tweenScroll[v.p],L.scrubDuration=function(vt){K=$o(vt)&&vt,K?rt?rt.duration(vt):rt=Bt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:K,paused:!0,onComplete:function(){return m&&m(L)}}):(rt&&rt.progress(1).kill(),rt=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(h),ne=0,l||(l=i.vars.id)),M&&((!Gr(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in we.style&&Bt.set(H?[we,Kn]:D,{scrollBehavior:"auto"}),le.forEach(function(vt){return yn(vt)&&vt.target===(H?Te.scrollingElement||Kn:D)&&(vt.smooth=!1)}),Nt=yn(M.snapTo)?M.snapTo:M.snapTo==="labels"?xw(i):M.snapTo==="labelsDirectional"?Mw(i):M.directional!==!1?function(vt,Ht){return If(M.snapTo)(vt,xn()-j<500?0:Ht.direction)}:Bt.utils.snap(M.snapTo),et=M.duration||{min:.1,max:2},et=Gr(et)?ra(et.min,et.max):ra(et,et),_t=Bt.delayedCall(M.delay||K/2||.1,function(){var vt=lt(),Ht=xn()-j<500,Ot=Dt.tween;if((Ht||Math.abs(L.getVelocity())<10)&&!Ot&&!gc&&V!==vt){var jt=(vt-R)/S,Oe=i&&!w?i.totalProgress():jt,ee=Ht?0:(Oe-B)/(xn()-Xo)*1e3||0,Ee=Bt.utils.clamp(-jt,1-jt,Os(ee/2)*ee/.185),Ae=jt+(M.inertia===!1?0:Ee),me,ye,ge=M,Be=ge.onStart,xe=ge.onInterrupt,E=ge.onComplete;if(me=Nt(Ae,L),$o(me)||(me=Ae),ye=Math.max(0,Math.round(R+me*S)),vt<=ot&&vt>=R&&ye!==vt){if(Ot&&!Ot._initted&&Ot.data<=Os(ye-vt))return;M.inertia===!1&&(Ee=me-jt),Dt(ye,{duration:et(Os(Math.max(Os(Ae-Oe),Os(me-Oe))*.185/ee/.05||0)),ease:M.ease||"power3",data:Os(ye-vt),onInterrupt:function(){return _t.restart(!0)&&xe&&Ns(L,xe)},onComplete:function(){L.update(),V=lt(),i&&!w&&(rt?rt.resetTo("totalProgress",me,i._tTime/i._tDur):i.progress(me)),ne=B=i&&!w?i.totalProgress():L.progress,y&&y(L),E&&Ns(L,E)}},vt,Ee*S,ye-vt-Ee*S),Be&&Ns(L,Be,Dt.tween)}}else L.isActive&&V!==vt&&_t.restart(!0)}).pause()),l&&(Fh[l]=L),d=L.trigger=Dn(d||f!==!0&&f),St=d&&d._gsap&&d._gsap.stRevert,St&&(St=St(L)),f=f===!0?d:Dn(f),Yn(a)&&(a={targets:d,className:a}),f&&(g===!1||g===li||(g=!g&&f.parentNode&&f.parentNode.style&&ci(f.parentNode).display==="flex"?!1:Ze),L.pin=f,Rt=Bt.core.getCache(f),Rt.spacer?F=Rt.pinState:(A&&(A=Dn(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),Rt.spacerIsNative=!!A,A&&(Rt.spacerState=Ml(A))),Rt.spacer=J=A||Te.createElement("div"),J.classList.add("pin-spacer"),l&&J.classList.add("pin-spacer-"+l),Rt.pinState=F=Ml(f)),n.force3D!==!1&&Bt.set(f,{force3D:!0}),L.spacer=J=Rt.spacer,$t=ci(f),Ct=$t[g+v.os2],dt=Bt.getProperty(f),yt=Bt.quickSetter(f,v.a,Qe),vu(f,J,$t),tt=Ml(f)),W){gt=Gr(W)?Mp(W,yp):yp,N=xl("scroller-start",l,D,v,gt,0),At=xl("scroller-end",l,D,v,gt,0,N),It=N["offset"+v.op.d2];var Vt=Dn(vr(D,"content")||D);ct=this.markerStart=xl("start",l,Vt,v,gt,It,0,b),it=this.markerEnd=xl("end",l,Vt,v,gt,It,0,b),b&&(Ft=Bt.quickSetter([ct,it],v.a,Qe)),!$&&!(Li.length&&vr(D,"fixedMarkers")===!0)&&(vw(H?we:D),Bt.set([N,At],{force3D:!0}),qt=Bt.quickSetter(N,v.a,Qe),te=Bt.quickSetter(At,v.a,Qe))}if(b){var Pt=b.vars.onUpdate,Et=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){L.update(0,0,1),Pt&&Pt.apply(b,Et||[])})}if(L.previous=function(){return oe[oe.indexOf(L)-1]},L.next=function(){return oe[oe.indexOf(L)+1]},L.revert=function(vt,Ht){if(!Ht)return L.kill(!0);var Ot=vt!==!1||!L.enabled,jt=vn;Ot!==L.isReverted&&(Ot&&(xt=Math.max(lt(),L.scroll.rec||0),mt=L.progress,nt=i&&i.progress()),ct&&[ct,it,N,At].forEach(function(Oe){return Oe.style.display=Ot?"none":"block"}),Ot&&(vn=L,L.update(Ot)),f&&(!C||!L.isActive)&&(Ot?ww(f,J,F):vu(f,J,ci(f),Ut)),Ot||L.update(Ot),vn=jt,L.isReverted=Ot)},L.refresh=function(vt,Ht,Ot,jt){if(!((vn||!L.enabled)&&!Ht)){if(f&&vt&&di){an(r,"scrollEnd",Z0);return}!Pn&&ut&&ut(L),vn=L,Dt.tween&&!Ot&&(Dt.tween.kill(),Dt.tween=0),rt&&rt.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(se){return se.vars.immediateRender&&se.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Oe=Gt(),ee=ht(),Ee=b?b.duration():Pi(D,v),Ae=S<=.01||!S,me=0,ye=jt||0,ge=Gr(Ot)?Ot.end:n.end,Be=n.endTrigger||d,xe=Gr(Ot)?Ot.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),E=L.pinnedContainer=n.pinnedContainer&&Dn(n.pinnedContainer,L),z=d&&Math.max(0,oe.indexOf(L))||0,X=z,q,k,pt,wt,Mt,bt,Xt,Jt,Wt,fe,he,Ce,rn;for(W&&Gr(Ot)&&(Ce=Bt.getProperty(N,v.p),rn=Bt.getProperty(At,v.p));X-- >0;)bt=oe[X],bt.end||bt.refresh(0,1)||(vn=L),Xt=bt.pin,Xt&&(Xt===d||Xt===f||Xt===E)&&!bt.isReverted&&(fe||(fe=[]),fe.unshift(bt),bt.revert(!0,!0)),bt!==oe[X]&&(z--,X--);for(yn(xe)&&(xe=xe(L)),xe=gp(xe,"start",L),R=Tp(xe,d,Oe,v,lt(),ct,N,L,ee,at,$,Ee,b,L._startClamp&&"_startClamp")||(f?-.001:0),yn(ge)&&(ge=ge(L)),Yn(ge)&&!ge.indexOf("+=")&&(~ge.indexOf(" ")?ge=(Yn(xe)?xe.split(" ")[0]:"")+ge:(me=Nl(ge.substr(2),Oe),ge=Yn(xe)?xe:(b?Bt.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,R):R)+me,Be=d)),ge=gp(ge,"end",L),ot=Math.max(R,Tp(ge||(Be?"100% 0":Ee),Be,Oe,v,lt()+me,it,At,L,ee,at,$,Ee,b,L._endClamp&&"_endClamp"))||-.001,me=0,X=z;X--;)bt=oe[X]||{},Xt=bt.pin,Xt&&bt.start-bt._pinPush<=R&&!b&&bt.end>0&&(q=bt.end-(L._startClamp?Math.max(0,bt.start):bt.start),(Xt===d&&bt.start-bt._pinPush<R||Xt===E)&&isNaN(xe)&&(me+=q*(1-bt.progress)),Xt===f&&(ye+=q));if(R+=me,ot+=me,L._startClamp&&(L._startClamp+=me),L._endClamp&&!Pn&&(L._endClamp=ot||-.001,ot=Math.min(ot,Pi(D,v))),S=ot-R||(R-=.01)&&.001,Ae&&(mt=Bt.utils.clamp(0,1,Bt.utils.normalize(R,ot,xt))),L._pinPush=ye,ct&&me&&(q={},q[v.a]="+="+me,E&&(q[v.p]="-="+lt()),Bt.set([ct,it],q)),f&&!(Oh&&L.end>=Pi(D,v)))q=ci(f),wt=v===tn,pt=lt(),Zt=parseFloat(dt(v.a))+ye,!Ee&&ot>1&&(he=(H?Te.scrollingElement||Kn:D).style,he={style:he,value:he["overflow"+v.a.toUpperCase()]},H&&ci(we)["overflow"+v.a.toUpperCase()]!=="scroll"&&(he.style["overflow"+v.a.toUpperCase()]="scroll")),vu(f,J,q),tt=Ml(f),k=Hi(f,!0),Jt=$&&br(D,wt?Ln:tn)(),g?(Ut=[g+v.os2,S+ye+Qe],Ut.t=J,X=g===Ze?sc(f,v)+S+ye:0,X&&(Ut.push(v.d,X+Qe),J.style.flexBasis!=="auto"&&(J.style.flexBasis=X+Qe)),ro(Ut),E&&oe.forEach(function(se){se.pin===E&&se.vars.pinSpacing!==!1&&(se._subPinOffset=!0)}),$&&lt(xt)):(X=sc(f,v),X&&J.style.flexBasis!=="auto"&&(J.style.flexBasis=X+Qe)),$&&(Mt={top:k.top+(wt?pt-R:Jt)+Qe,left:k.left+(wt?Jt:pt-R)+Qe,boxSizing:"border-box",position:"fixed"},Mt[Qr]=Mt["max"+xo]=Math.ceil(k.width)+Qe,Mt[ts]=Mt["max"+Df]=Math.ceil(k.height)+Qe,Mt[li]=Mt[li+aa]=Mt[li+sa]=Mt[li+la]=Mt[li+oa]="0",Mt[Ze]=q[Ze],Mt[Ze+aa]=q[Ze+aa],Mt[Ze+sa]=q[Ze+sa],Mt[Ze+la]=q[Ze+la],Mt[Ze+oa]=q[Ze+oa],Z=Tw(F,Mt,C),Pn&&lt(0)),i?(Wt=i._initted,pu(1),i.render(i.duration(),!0,!0),ft=dt(v.a)-Zt+S+ye,Tt=Math.abs(S-ft)>1,$&&Tt&&Z.splice(Z.length-2,2),i.render(0,!0,!0),Wt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),pu(0)):ft=S,he&&(he.value?he.style["overflow"+v.a.toUpperCase()]=he.value:he.style.removeProperty("overflow-"+v.a));else if(d&&lt()&&!b)for(k=d.parentNode;k&&k!==we;)k._pinOffset&&(R-=k._pinOffset,ot-=k._pinOffset),k=k.parentNode;fe&&fe.forEach(function(se){return se.revert(!1,!0)}),L.start=R,L.end=ot,kt=Q=Pn?xt:lt(),!b&&!Pn&&!xr&&(kt<xt&&lt(xt),L.scroll.rec=0),L.revert(!1,!0),j=xn(),_t&&(V=-1,_t.restart(!0)),vn=0,i&&w&&(i._initted||nt)&&i.progress()!==nt&&i.progress(nt||0,!0).render(i.time(),!0,!0),(Ae||mt!==L.progress||b||_||i&&!i._initted)&&(i&&!w&&(i._initted||mt||i.vars.immediateRender!==!1)&&i.totalProgress(b&&R<-.001&&!mt?Bt.utils.normalize(R,ot,0):mt,!0),L.progress=Ae||(kt-R)/S===mt?0:mt),f&&g&&(J._pinOffset=Math.round(L.progress*ft)),rt&&rt.invalidate(),isNaN(Ce)||(Ce-=Bt.getProperty(N,v.p),rn-=Bt.getProperty(At,v.p),yl(N,v,Ce),yl(ct,v,Ce-(jt||0)),yl(At,v,rn),yl(it,v,rn-(jt||0))),Ae&&!Pn&&L.update(),u&&!Pn&&!T&&(T=!0,u(L),T=!1)}},L.getVelocity=function(){return(lt()-Q)/(xn()-Xo)*1e3||0},L.endAnimation=function(){zo(L.callbackAnimation),i&&(rt?rt.progress(1):i.paused()?w||zo(i,L.direction<0,1):zo(i,i.reversed()))},L.labelToScroll=function(vt){return i&&i.labels&&(R||L.refresh()||R)+i.labels[vt]/i.duration()*S||0},L.getTrailing=function(vt){var Ht=oe.indexOf(L),Ot=L.direction>0?oe.slice(0,Ht).reverse():oe.slice(Ht+1);return(Yn(vt)?Ot.filter(function(jt){return jt.vars.preventOverlaps===vt}):Ot).filter(function(jt){return L.direction>0?jt.end<=R:jt.start>=ot})},L.update=function(vt,Ht,Ot){if(!(b&&!Ot&&!vt)){var jt=Pn===!0?xt:L.scroll(),Oe=vt?0:(jt-R)/S,ee=Oe<0?0:Oe>1?1:Oe||0,Ee=L.progress,Ae,me,ye,ge,Be,xe,E,z;if(Ht&&(Q=kt,kt=b?lt():jt,M&&(B=ne,ne=i&&!w?i.totalProgress():ee)),p&&f&&!vn&&!pl&&di&&(!ee&&R<jt+(jt-Q)/(xn()-Xo)*p?ee=1e-4:ee===1&&ot>jt+(jt-Q)/(xn()-Xo)*p&&(ee=.9999)),ee!==Ee&&L.enabled){if(Ae=L.isActive=!!ee&&ee<1,me=!!Ee&&Ee<1,xe=Ae!==me,Be=xe||!!ee!=!!Ee,L.direction=ee>Ee?1:-1,L.progress=ee,Be&&!vn&&(ye=ee&&!Ee?0:ee===1?1:Ee===1?2:3,w&&(ge=!xe&&Y[ye+1]!=="none"&&Y[ye+1]||Y[ye],z=i&&(ge==="complete"||ge==="reset"||ge in i))),O&&(xe||z)&&(z||h||!i)&&(yn(O)?O(L):L.getTrailing(O).forEach(function(pt){return pt.endAnimation()})),w||(rt&&!vn&&!pl?(rt._dp._time-rt._start!==rt._time&&rt.render(rt._dp._time-rt._start),rt.resetTo?rt.resetTo("totalProgress",ee,i._tTime/i._tDur):(rt.vars.totalProgress=ee,rt.invalidate().restart())):i&&i.totalProgress(ee,!!(vn&&(j||vt)))),f){if(vt&&g&&(J.style[g+v.os2]=Ct),!$)yt(qo(Zt+ft*ee));else if(Be){if(E=!vt&&ee>Ee&&ot+1>jt&&jt+1>=Pi(D,v),C)if(!vt&&(Ae||E)){var X=Hi(f,!0),q=jt-R;Ep(f,we,X.top+(v===tn?q:0)+Qe,X.left+(v===tn?0:q)+Qe)}else Ep(f,J);ro(Ae||E?Z:tt),Tt&&ee<1&&Ae||yt(Zt+(ee===1&&!E?ft:0))}}M&&!Dt.tween&&!vn&&!pl&&_t.restart(!0),a&&(xe||x&&ee&&(ee<1||!mu))&&Ca(a.targets).forEach(function(pt){return pt.classList[Ae||x?"add":"remove"](a.className)}),o&&!w&&!vt&&o(L),Be&&!vn?(w&&(z&&(ge==="complete"?i.pause().totalProgress(1):ge==="reset"?i.restart(!0).pause():ge==="restart"?i.restart(!0):i[ge]()),o&&o(L)),(xe||!mu)&&(c&&xe&&Ns(L,c),G[ye]&&Ns(L,G[ye]),x&&(ee===1?L.kill(!1,1):G[ye]=0),xe||(ye=ee===1?1:3,G[ye]&&Ns(L,G[ye]))),P&&!Ae&&Math.abs(L.getVelocity())>($o(P)?P:2500)&&(zo(L.callbackAnimation),rt?rt.progress(1):zo(i,ge==="reverse"?1:!ee,1))):w&&o&&!vn&&o(L)}if(te){var k=b?jt/b.duration()*(b._caScrollDist||0):jt;qt(k+(N._isFlipped?1:0)),te(k)}Ft&&Ft(-jt/b.duration()*(b._caScrollDist||0))}},L.enable=function(vt,Ht){L.enabled||(L.enabled=!0,an(D,"resize",Ko),H||an(D,"scroll",Fs),ut&&an(r,"refreshInit",ut),vt!==!1&&(L.progress=mt=0,kt=Q=V=lt()),Ht!==!1&&L.refresh())},L.getTween=function(vt){return vt&&Dt?Dt.tween:rt},L.setPositions=function(vt,Ht,Ot,jt){if(b){var Oe=b.scrollTrigger,ee=b.duration(),Ee=Oe.end-Oe.start;vt=Oe.start+Ee*vt/ee,Ht=Oe.start+Ee*Ht/ee}L.refresh(!1,!1,{start:_p(vt,Ot&&!!L._startClamp),end:_p(Ht,Ot&&!!L._endClamp)},jt),L.update()},L.adjustPinSpacing=function(vt){if(Ut&&vt){var Ht=Ut.indexOf(v.d)+1;Ut[Ht]=parseFloat(Ut[Ht])+vt+Qe,Ut[1]=parseFloat(Ut[1])+vt+Qe,ro(Ut)}},L.disable=function(vt,Ht){if(vt!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Ht||rt&&rt.pause(),xt=0,Rt&&(Rt.uncache=1),ut&&on(r,"refreshInit",ut),_t&&(_t.pause(),Dt.tween&&Dt.tween.kill()&&(Dt.tween=0)),!H)){for(var Ot=oe.length;Ot--;)if(oe[Ot].scroller===D&&oe[Ot]!==L)return;on(D,"resize",Ko),H||on(D,"scroll",Fs)}},L.kill=function(vt,Ht){L.disable(vt,Ht),rt&&!Ht&&rt.kill(),l&&delete Fh[l];var Ot=oe.indexOf(L);Ot>=0&&oe.splice(Ot,1),Ot===Rn&&Fl>0&&Rn--,Ot=0,oe.forEach(function(jt){return jt.scroller===L.scroller&&(Ot=1)}),Ot||Pn||xr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,vt&&i.revert({kill:!1}),Ht||i.kill()),ct&&[ct,it,N,At].forEach(function(jt){return jt.parentNode&&jt.parentNode.removeChild(jt)}),ca===L&&(ca=0),f&&(Rt&&(Rt.uncache=1),Ot=0,oe.forEach(function(jt){return jt.pin===f&&Ot++}),Ot||(Rt.spacer=0)),n.onKill&&n.onKill(L)},oe.push(L),L.enable(!1,!1),St&&St(L),i&&i.add&&!S){var Qt=L.update;L.update=function(){L.update=Qt,le.cache++,R||ot||L.refresh()},Bt.delayedCall(.01,L.update),S=.01,R=ot=0}else L.refresh();f&&Sw()},r.register=function(n){return Gs||(Bt=n||W0(),V0()&&window.document&&r.enable(),Gs=Yo),Gs},r.defaults=function(n){if(n)for(var i in n)vl[i]=n[i];return vl},r.disable=function(n,i){Yo=0,oe.forEach(function(o){return o[i?"kill":"disable"](n)}),on(ae,"wheel",Fs),on(Te,"scroll",Fs),clearInterval(dl),on(Te,"touchcancel",bi),on(we,"touchstart",bi),gl(on,Te,"pointerdown,touchstart,mousedown",vp),gl(on,Te,"pointerup,touchend,mouseup",xp),rc.kill(),ml(on);for(var s=0;s<le.length;s+=3)_l(on,le[s],le[s+1]),_l(on,le[s],le[s+2])},r.enable=function(){if(ae=window,Te=document,Kn=Te.documentElement,we=Te.body,Bt){if(Ca=Bt.utils.toArray,ra=Bt.utils.clamp,Nh=Bt.core.context||bi,pu=Bt.core.suppressOverwrites||bi,Cf=ae.history.scrollRestoration||"auto",Bh=ae.pageYOffset||0,Bt.core.globals("ScrollTrigger",r),we){Yo=1,io=document.createElement("div"),io.style.height="100vh",io.style.position="absolute",tg(),mw(),$e.register(Bt),r.isTouch=$e.isTouch,sr=$e.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Uh=$e.isTouch===1,an(ae,"wheel",Fs),Af=[ae,Te,Kn,we],Bt.matchMedia?(r.matchMedia=function(u){var h=Bt.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},Bt.addEventListener("matchMediaInit",function(){j0(),Uf()}),Bt.addEventListener("matchMediaRevert",function(){return J0()}),Bt.addEventListener("matchMedia",function(){qr(0,1),ls("matchMedia")}),Bt.matchMedia().add("(orientation: portrait)",function(){return _u(),_u})):console.warn("Requires GSAP 3.11.0 or later"),_u(),an(Te,"scroll",Fs);var n=we.hasAttribute("style"),i=we.style,s=i.borderTopStyle,o=Bt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Hi(we),tn.m=Math.round(a.top+tn.sc())||0,Ln.m=Math.round(a.left+Ln.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(we.setAttribute("style",""),we.removeAttribute("style")),dl=setInterval(Sp,250),Bt.delayedCall(.5,function(){return pl=0}),an(Te,"touchcancel",bi),an(we,"touchstart",bi),gl(an,Te,"pointerdown,touchstart,mousedown",vp),gl(an,Te,"pointerup,touchend,mouseup",xp),Ih=Bt.utils.checkPrefix("transform"),Bl.push(Ih),Gs=xn(),rc=Bt.delayedCall(.2,qr).pause(),Hs=[Te,"visibilitychange",function(){var u=ae.innerWidth,h=ae.innerHeight;Te.hidden?(pp=u,mp=h):(pp!==u||mp!==h)&&Ko()},Te,"DOMContentLoaded",qr,ae,"load",qr,ae,"resize",Ko],ml(an),oe.forEach(function(u){return u.enable(0,1)}),l=0;l<le.length;l+=3)_l(on,le[l],le[l+1]),_l(on,le[l],le[l+2])}else if(Te){var c=function u(){r.enable(),Te.removeEventListener("DOMContentLoaded",u)};Te.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(mu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(dl)||(dl=i)&&setInterval(Sp,i),"ignoreMobileResize"in n&&(Uh=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ml(on)||ml(an,n.autoRefreshEvents||"none"),k0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Dn(n),o=le.indexOf(s),a=os(s);~o&&le.splice(o,a?6:2),i&&(a?Li.unshift(ae,i,we,i,Kn,i):Li.unshift(s,i))},r.clearMatchMedia=function(n){oe.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Yn(n)?Dn(n):n).getBoundingClientRect(),a=o[s?Qr:ts]*i||0;return s?o.right-a>0&&o.left+a<ae.innerWidth:o.bottom-a>0&&o.top+a<ae.innerHeight},r.positionInViewport=function(n,i,s){Yn(n)&&(n=Dn(n));var o=n.getBoundingClientRect(),a=o[s?Qr:ts],l=i==null?a/2:i in oc?oc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ae.innerWidth:(o.top+l)/ae.innerHeight},r.killAll=function(n){if(oe.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=as.killAll||[];as={},i.forEach(function(s){return s()})}},r}();ce.version="3.15.1";ce.saveStyles=function(r){return r?Ca(r).forEach(function(t){if(t&&t.style){var e=Xn.indexOf(t);e>=0&&Xn.splice(e,5),Xn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Bt.core.getCache(t),Nh())}}):Xn};ce.revert=function(r,t){return Uf(!r,t)};ce.create=function(r,t){return new ce(r,t)};ce.refresh=function(r){return r?Ko(!0):(Gs||ce.register())&&qr(!0)};ce.update=function(r){return++le.cache&&$i(r===!0?2:0)};ce.clearScrollMemory=Q0;ce.maxScroll=function(r,t){return Pi(r,t?Ln:tn)};ce.getScrollFunc=function(r,t){return br(Dn(r),t?Ln:tn)};ce.getById=function(r){return Fh[r]};ce.getAll=function(){return oe.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ce.isScrolling=function(){return!!di};ce.snapDirectional=If;ce.addEventListener=function(r,t){var e=as[r]||(as[r]=[]);~e.indexOf(t)||e.push(t)};ce.removeEventListener=function(r,t){var e=as[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ce.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var h=[],d=[],f=Bt.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(g){h.length||f.restart(!0),h.push(g.trigger),d.push(g),s<=h.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&yn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return yn(s)&&(s=s(),an(ce,"refresh",function(){return s=t.batchMax()})),Ca(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ce.create(c))}),e};var Cp=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},xu=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+($e.isTouch?" pinch-zoom":""):"none",t===Kn&&r(we,e)},Sl={auto:1,scroll:1},Aw=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Bt.core.getCache(s),a=xn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==we&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Sl[(l=ci(s)).overflowY]||Sl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!os(s)&&(Sl[(l=ci(s)).overflowY]||Sl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},ng=function(t,e,n,i){return $e.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Aw,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&an(Te,$e.eventTypes[0],Pp,!1,!0)},onDisable:function(){return on(Te,$e.eventTypes[0],Pp,!0)}})},Cw=/(input|label|select|textarea)/i,Rp,Pp=function(t){var e=Cw.test(t.target.tagName);(e||Rp)&&(t._gsapAllow=!0,Rp=e)},Rw=function(t){Gr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Dn(t.target)||Kn,u=Bt.core.globals().ScrollSmoother,h=u&&u.get(),d=sr&&(t.content&&Dn(t.content)||h&&t.content!==!1&&!h.smooth()&&h.content()),f=br(c,tn),g=br(c,Ln),_=1,p=($e.isTouch&&ae.visualViewport?ae.visualViewport.scale*ae.visualViewport.width:ae.outerWidth)/ae.innerWidth,m=0,y=yn(i)?function(){return i(a)}:function(){return i||2.8},x,M,C=ng(c,t.type,!0,s),A=function(){return M=!1},b=bi,P=bi,O=function(){l=Pi(c,tn),P=ra(sr?1:0,l),n&&(b=ra(0,Pi(c,Ln))),x=es},v=function(){d._gsap.y=qo(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},w=function(){if(M){requestAnimationFrame(A);var W=qo(a.deltaY/2),at=P(f.v-W);if(d&&at!==f.v+f.offset){f.offset=at-f.v;var L=qo((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",f.cacheID=le.cache,$i()}return!0}f.offset&&v(),M=!0},D,U,H,$,G=function(){O(),D.isActive()&&D.vars.scrollY>l&&(f()>l?D.progress(1)&&f(l):D.resetTo("scrollY",l))};return d&&Bt.set(d,{y:"+=0"}),t.ignoreCheck=function(Y){return sr&&Y.type==="touchmove"&&w()||_>1.05&&Y.type!=="touchstart"||a.isGesturing||Y.touches&&Y.touches.length>1},t.onPress=function(){M=!1;var Y=_;_=qo((ae.visualViewport&&ae.visualViewport.scale||1)/p),D.pause(),Y!==_&&xu(c,_>1.01?!0:n?!1:"x"),U=g(),H=f(),O(),x=es},t.onRelease=t.onGestureStart=function(Y,W){if(f.offset&&v(),!W)$.restart(!0);else{le.cache++;var at=y(),L,ut;n&&(L=g(),ut=L+at*.05*-Y.velocityX/.227,at*=Cp(g,L,ut,Pi(c,Ln)),D.vars.scrollX=b(ut)),L=f(),ut=L+at*.05*-Y.velocityY/.227,at*=Cp(f,L,ut,Pi(c,tn)),D.vars.scrollY=P(ut),D.invalidate().duration(at).play(.01),(sr&&D.vars.scrollY>=l||L>=l-1)&&Bt.to({},{onUpdate:G,duration:at})}o&&o(Y)},t.onWheel=function(){D._ts&&D.pause(),xn()-m>1e3&&(x=0,m=xn())},t.onChange=function(Y,W,at,L,ut){if(es!==x&&O(),W&&n&&g(b(L[2]===W?U+(Y.startX-Y.x):g()+W-L[1])),at){f.offset&&v();var Gt=ut[2]===at,ht=Gt?H+Y.startY-Y.y:f()+at-ut[1],V=P(ht);Gt&&ht!==V&&(H+=V-ht),f(V)}(at||W)&&$i()},t.onEnable=function(){xu(c,n?!1:"x"),ce.addEventListener("refresh",G),an(ae,"resize",G),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),C.enable()},t.onDisable=function(){xu(c,!0),on(ae,"resize",G),ce.removeEventListener("refresh",G),C.kill()},t.lockAxis=t.lockAxis!==!1,a=new $e(t),a.iOS=sr,sr&&!f()&&f(1),sr&&Bt.ticker.add(bi),$=a._dc,D=Bt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:eg(f,f(),function(){return D.pause()})},onUpdate:$i,onComplete:$.vars.onComplete}),a};ce.sort=function(r){if(yn(r))return oe.sort(r);var t=ae.pageYOffset||0;return ce.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ae.innerHeight}),oe.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ce.observe=function(r){return new $e(r)};ce.normalizeScroll=function(r){if(typeof r>"u")return Cn;if(r===!0&&Cn)return Cn.enable();if(r===!1){Cn&&Cn.kill(),Cn=r;return}var t=r instanceof $e?r:Rw(r);return Cn&&Cn.target===t.target&&Cn.kill(),os(t.target)&&(Cn=t),t};ce.core={_getVelocityProp:Dh,_inputObserver:ng,_scrollers:le,_proxies:Li,bridge:{ss:function(){di||ls("scrollStart"),di=xn()},ref:function(){return vn}}};W0()&&Bt.registerPlugin(ce);const ig={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pw=new ef(-1,1,1,-1,0,1);class Lw extends Ne{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const Dw=new Lw;class Nf{constructor(t){this._mesh=new zt(Dw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Pw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kh extends bo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pa.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Nf(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Lp extends bo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Iw extends bo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Uw{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new yi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kh(ig),this.copyPass.material.blending=Xi,this.clock=new Om}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lp!==void 0&&(o instanceof Lp?n=!0:o instanceof Iw&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Nw extends bo{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Ow={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Mo extends bo{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yi(s,o,{type:Yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new yi(s,o,{type:Yi});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new yi(s,o,{type:Yi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=Ow;this.highPassUniforms=pa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=ig;this.copyUniforms=pa.clone(u.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Kt,this.oldClearAlpha=1,this.basic=new Pa,this.fsQuad=new Nf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Mo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Mo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Mo.BlurDirectionX=new st(1,0);Mo.BlurDirectionY=new st(0,1);const Fw={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Bw extends bo{constructor(){super();const t=Fw;this.uniforms=pa.clone(t.uniforms),this.material=new FS({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Nf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zw extends ym{constructor(){super();const t=new Sn;t.deleteAttribute("uv");const e=new Ue({side:dn}),n=new Ue,i=new fo(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new zt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new zt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new zt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new zt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new zt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new zt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new zt(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new zt(t,Bs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new zt(t,Bs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new zt(t,Bs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new zt(t,Bs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new zt(t,Bs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new zt(t,Bs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Bs(r){const t=new Pa;return t.color.setScalar(r),t}const Dp={high:{level:"high",particles:58e3,tiers:15,sprigsPerTier:46,lights:330,balls:27,bloom:!0,shadows:!0,dpr:2,snow:1500,dust:2200},med:{level:"med",particles:3e4,tiers:13,sprigsPerTier:28,lights:210,balls:18,bloom:!0,shadows:!0,dpr:1.8,snow:900,dust:1200},low:{level:"low",particles:16e3,tiers:11,sprigsPerTier:18,lights:130,balls:12,bloom:!1,shadows:!1,dpr:1.5,snow:600,dust:800}};function kw(){const r=Math.min(window.innerWidth,window.innerHeight),t=window.devicePixelRatio||1,e=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4,i=matchMedia("(hover: none)").matches;let s="high";r<520||i?s=e>=8&&n>=6&&r>=400?"med":"low":(e<8||n<4)&&(s="med"),r<380&&(s="low");const o=new URLSearchParams(location.search).get("q");o&&Dp[o]&&(s=o);const a={...Dp[s]};return a.dpr=Math.min(t,a.dpr),a}const Gw=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Hw=`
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
`,Vw={uniforms:{tDiffuse:{value:null},uAmount:{value:0},uCenter:{value:new st(.5,.5)},uRadius:{value:.26},uAspect:{value:1}},vertexShader:`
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
  `},Ww={uniforms:{tDiffuse:{value:null},uAmount:{value:.85},uRes:{value:new st(1440,900)}},vertexShader:`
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
  `};function Xw(r,t){const e=new eS({canvas:r,antialias:t.level!=="low",powerPreference:"high-performance",stencil:!1});e.setPixelRatio(t.dpr),e.setSize(window.innerWidth,window.innerHeight),e.outputColorSpace=hn,e.toneMapping=Wh,e.toneMappingExposure=1,e.shadowMap.enabled=!!t.shadows,e.shadowMap.type=Gp;const n=new ym;n.fog=new rf(727575,.0138);const i=new $n(38,window.innerWidth/window.innerHeight,.1,260);i.position.set(0,3.2,18);const s=new hh(e),o=s.fromScene(new zw,.06);n.environment=o.texture,n.environmentIntensity=.72;const a=new qe({uniforms:{uTop:{value:new Kt(397593)},uMid:{value:new Kt(796192)},uBottom:{value:new Kt(1454378)},uGlow:{value:new Kt(2761492)}},vertexShader:Gw,fragmentShader:Hw,side:dn,depthWrite:!1,fog:!1}),l=new zt(new ss(120,32,24),a);l.renderOrder=-1,n.add(l);const c=new GS(10138820,923410,.34);n.add(c);const u=new su(16764828,1.55);if(u.position.set(6.5,11,7.5),u.castShadow=!!t.shadows,t.shadows){const C=t.level==="low"?512:1024;u.shadow.mapSize.set(C,C),u.shadow.camera.near=1,u.shadow.camera.far=42,u.shadow.camera.left=-9,u.shadow.camera.right=9,u.shadow.camera.top=12,u.shadow.camera.bottom=-6,u.shadow.bias=-.0011,u.shadow.radius=4}n.add(u);const h=new su(10470632,.62);h.position.set(-8.5,6.5,-7.5),n.add(h);const d=new su(16769979,.26);d.position.set(-4,-1.5,8),n.add(d);const f=new fo(16758903,9,15,2);f.position.set(.6,.4,2.6),n.add(f);const g=new fo(16762767,3.2,9,2);g.position.set(0,-3.2,3.4),n.add(g),n.add(new WS(1055254,.9));const _=new Uw(e);_.setPixelRatio(t.dpr),_.setSize(window.innerWidth,window.innerHeight);const p=new Nw(n,i);_.addPass(p);let m=null;t.bloom&&(m=new Mo(new st(window.innerWidth,window.innerHeight),.3,.8,.9),_.addPass(m));const y=new kh(Vw);y.enabled=!1,_.addPass(y);const x=new kh(Ww);x.uniforms.uRes.value.set(window.innerWidth,window.innerHeight),_.addPass(x),_.addPass(new Bw);function M(){const C=window.innerWidth,A=window.innerHeight;i.aspect=C/A,y.uniforms.uAspect.value=Math.max(C/A,.4),x.uniforms.uRes.value.set(C,A),i.updateProjectionMatrix(),e.setSize(C,A),_.setSize(C,A),m&&m.setSize(C,A)}return{renderer:e,scene:n,camera:i,composer:_,bloom:m,focusPass:y,quality:t,key:u,hemi:c,warmCore:f,giftPool:g,render(){_.render()},capture(){return _.render(),e.domElement.toDataURL("image/png")},resize:M,dispose(){o.dispose(),s.dispose(),l.geometry.dispose(),a.dispose(),_.passes.forEach(C=>C.dispose?.()),e.dispose()}}}const _e={BASE_Y:-4,HEIGHT:9,R0:3.15},Mu=_e.BASE_Y+_e.HEIGHT+.42,rg=12;function Yw(r){const t=Math.pow(1-r,.94),e=r*rg%1;return _e.R0*t*(.85+.2*Math.sin(e*Math.PI))}function qw(r){const t=1-Math.pow(Math.random(),.55),e=_e.BASE_Y+t*_e.HEIGHT*.99,n=Yw(t);let i,s,o=0;if(Math.random()<.22)i=Math.random()*Math.PI*2*2.4+t*6,s=n*(.95+Math.random()*.1);else{const l=Math.floor(t*rg),c=Math.max(6,Math.round(5+n*3));i=Math.floor(Math.random()*c)/c*Math.PI*2+l*.7+(Math.random()-.5)*.7,s=n*(.32+.68*Math.pow(Math.random(),.5)),o=(Math.random()-.5)*.45}const a=s/Math.max(n,.001)*.3*(1-t*.4);return r.x=Math.cos(i)*s,r.y=e-a+o,r.z=Math.sin(i)*s,t}function $w(r){const i=[];for(let u=0;u<5*2;u++){const h=-Math.PI/2+u*Math.PI/5,d=u%2===0?.98:.4;i.push([Math.cos(h)*d,Math.sin(h)*d])}const s=Math.floor(Math.random()*i.length),o=i[s],a=i[(s+1)%i.length],l=Math.random(),c=.045;return r.x=o[0]+(a[0]-o[0])*l+(Math.random()-.5)*c,r.y=o[1]+(a[1]-o[1])*l+(Math.random()-.5)*c,r.z=(Math.random()-.5)*.14,r}const Ip=[{c:[1,.82,.5],w:.3},{c:[1,.95,.86],w:.26},{c:[.72,.86,.98],w:.14},{c:[.56,.84,.66],w:.16},{c:[.98,.72,.62],w:.14}];function Kw(r){let t=Math.random(),e=Ip[0];for(const i of Ip)if(t-=i.w,t<=0){e=i;break}const n=.86+Math.random()*.3;r[0]=e.c[0]*n,r[1]=e.c[1]*n,r[2]=e.c[2]*n}const Zw=`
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
`,Jw=`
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
`;function jw({count:r=48e3}={}){const t=Math.max(420,Math.round(r*.035)),e=r,n=new Ne,i=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e*4),l=new Float32Array(e*3),c=new Float32Array(e),u=new Float32Array(e*3),h=new I,d=[0,0,0];for(let p=0;p<e;p++){const m=p>=e-t,y=Math.random()*Math.PI*2,x=Math.acos(2*Math.random()-1),M=19+Math.pow(Math.random(),.7)*30;i[p*3]=Math.sin(x)*Math.cos(y)*M,i[p*3+1]=Math.cos(x)*M*.62+1.2,i[p*3+2]=Math.sin(x)*Math.sin(y)*M;let C=.5;m?($w(h),s[p*3]=h.x,s[p*3+1]=h.y+Mu,s[p*3+2]=h.z):(C=qw(h),s[p*3]=h.x,s[p*3+1]=h.y,s[p*3+2]=h.z);const A=Math.random()*Math.PI*2,b=2.6+Math.random()*8.5;o[p*3]=Math.cos(A)*b,o[p*3+1]=(Math.random()-.35)*b*.9,o[p*3+2]=Math.sin(A)*b;const P=Math.random();let O,v;if(m?(O=.905+P*.06,v=.09+Math.random()*.06):(O=.02+C*.6+Math.random()*.09,v=.24+Math.random()*.26),a[p*4]=O,a[p*4+1]=v,a[p*4+2]=(Math.random()-.5)*3.4,a[p*4+3]=P,m){const $=.9+Math.random()*.5;l[p*3]=1*$,l[p*3+1]=.86*$,l[p*3+2]=.6*$,c[p]=1+Math.random()*1.5}else Kw(d),l[p*3]=d[0],l[p*3+1]=d[1],l[p*3+2]=d[2],c[p]=.55+Math.pow(Math.random(),1.6)*2.1;const w=Math.random()*2-1,D=Math.random()*2-1,U=Math.random()*2-1,H=Math.hypot(w,D,U)||1;u[p*3]=w/H,u[p*3+1]=D/H,u[p*3+2]=U/H}n.setAttribute("position",new ue(new Float32Array(e*3),3)),n.setAttribute("aStart",new ue(i,3)),n.setAttribute("aTarget",new ue(s,3)),n.setAttribute("aCtrl",new ue(o,3)),n.setAttribute("aSeed",new ue(a,4)),n.setAttribute("aColor",new ue(l,3)),n.setAttribute("aSize",new ue(c,1)),n.setAttribute("aWob",new ue(u,3));const f={uTime:{value:0},uProgress:{value:0},uBurst:{value:0},uWave:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uSizeScale:{value:1},uStarY:{value:Mu},uBottomY:{value:_e.BASE_Y-.5},uProj:{value:34*(window.devicePixelRatio>1.5?1:1.15)}},g=new qe({uniforms:f,vertexShader:Zw,fragmentShader:Jw,transparent:!0,depthWrite:!1,blending:Jn}),_=new wo(n,g);return _.frustumCulled=!1,_.renderOrder=3,{points:_,material:g,uniforms:f,starY:Mu,setProgress(p){f.uProgress.value=p},setBurst(p){f.uBurst.value=p},update(p){f.uTime.value=p},dispose(){n.dispose(),g.dispose()}}}const Qw=`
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
`,tb=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vAlpha;
  gl_FragColor = vec4(vColor, a);
}
`;function eb({count:r=2200}={}){const t=new Ne,e=new Float32Array(r*3),n=new Float32Array(r),i=new Float32Array(r),s=new Float32Array(r*3);for(let c=0;c<r;c++){const u=8+Math.pow(Math.random(),.6)*40,h=Math.random()*Math.PI*2;e[c*3]=Math.cos(h)*u*(.6+Math.random()*.8),e[c*3+1]=(Math.random()-.34)*26,e[c*3+2]=Math.sin(h)*u,n[c]=.6+Math.random()*2.2,i[c]=Math.random();const d=Math.random();s[c*3]=.85+d*.15,s[c*3+1]=.84+d*.1,s[c*3+2]=.78+(1-d)*.2}t.setAttribute("position",new ue(e,3)),t.setAttribute("aSize",new ue(n,1)),t.setAttribute("aPhase",new ue(i,1)),t.setAttribute("aColor",new ue(s,3));const o={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uOpacity:{value:1}},a=new qe({uniforms:o,vertexShader:Qw,fragmentShader:tb,transparent:!0,depthWrite:!1,blending:Jn}),l=new wo(t,a);return l.frustumCulled=!1,l.renderOrder=2,{points:l,uniforms:o,update(c){o.uTime.value=c},dispose(){t.dispose(),a.dispose()}}}const ds=(r,t)=>{const e=document.createElement("canvas");return e.width=r,e.height=t,e};function nb(r=256){const t=ds(r,r),e=t.getContext("2d"),n=r,i=r,s=n*.04,o=i*.52,a=n*.98,l=i*.46,c=e.createLinearGradient(s,0,a,0);c.addColorStop(0,"rgba(26,44,33,1)"),c.addColorStop(1,"rgba(58,88,63,0.95)"),e.strokeStyle=c,e.lineWidth=Math.max(1.4,n*.012),e.lineCap="round",e.beginPath(),e.moveTo(s,o),e.quadraticCurveTo(n*.5,i*.44,a,l),e.stroke();const u=110;for(let d=0;d<u;d++){const f=d/u,g=s+(a-s)*f,_=o+(l-o)*f-Math.sin(f*Math.PI)*i*.06,p=(1-f*.82)*i*.42*(.65+Math.random()*.5),m=d%2===0?1:-1;for(let y=0;y<2;y++){const x=(-.95+Math.random()*.5)*m+(m>0?-.35:.35),M=Math.cos(x)*p*(y===0?1:.62),C=Math.sin(x)*p*(y===0?1:.62),A=.55+Math.random()*.45;e.strokeStyle=`rgba(${Math.round(30+40*A)},${Math.round(66+58*A)},${Math.round(46+26*A)},0.96)`,e.lineWidth=Math.max(.8,n*.0065),e.beginPath(),e.moveTo(g,_),e.lineTo(g+M,_+C),e.stroke()}}const h=new Ar(t);return h.colorSpace=hn,h.anisotropy=4,h}function ib(r=256){const t=ds(r,r),e=t.getContext("2d"),n=e.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.42,"rgba(0,0,0,0.32)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,r,r),new Ar(t)}function Up(r=512,t=[244,236,219]){const e=ds(r,r),n=e.getContext("2d");n.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,n.fillRect(0,0,r,r);for(let s=0;s<26e3;s++){const o=Math.random()*.055;n.fillStyle=Math.random()>.5?`rgba(90,72,44,${o})`:`rgba(255,255,255,${o})`,n.fillRect(Math.random()*r,Math.random()*r,1.4,1.4)}for(let s=0;s<90;s++){n.strokeStyle=`rgba(120,98,62,${.02+Math.random()*.03})`,n.lineWidth=.7,n.beginPath();const o=Math.random()*r;n.moveTo(0,o),n.bezierCurveTo(r*.3,o+6,r*.6,o-6,r,o+2),n.stroke()}const i=new Ar(e);return i.colorSpace=hn,i}function rb(r=512){const t=ds(r,r),e=t.getContext("2d"),n=e.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);n.addColorStop(0,"#f2f4f0"),n.addColorStop(.5,"#d9e0dc"),n.addColorStop(1,"#9fada8"),e.fillStyle=n,e.fillRect(0,0,r,r);for(let s=0;s<12e3;s++){const o=Math.random()*.09;e.fillStyle=Math.random()>.45?`rgba(255,255,255,${o})`:`rgba(120,140,138,${o})`,e.fillRect(Math.random()*r,Math.random()*r,2,2)}const i=new Ar(t);return i.colorSpace=hn,i}function sb(r=256){const t=ds(r,r),e=t.getContext("2d"),n=r/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255,250,230,0.95)"),i.addColorStop(.16,"rgba(255,238,198,0.5)"),i.addColorStop(.5,"rgba(240,205,140,0.1)"),i.addColorStop(1,"rgba(240,205,140,0)"),e.fillStyle=i,e.fillRect(0,0,r,r),e.globalCompositeOperation="lighter",e.translate(n,n);for(let o=0;o<4;o++){e.rotate(Math.PI/2);const a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(255,245,220,0.55)"),a.addColorStop(1,"rgba(255,245,220,0)"),e.fillStyle=a,e.beginPath(),e.moveTo(0,-r*.012),e.lineTo(n,0),e.lineTo(0,r*.012),e.closePath(),e.fill()}const s=new Ar(t);return s.colorSpace=hn,s}function Gh(r=256,t=.35,e=3.2){const n=ds(r,r),i=n.getContext("2d"),s=i.createImageData(r,r),o=Math.max(4,Math.round(r/22)),a=(h,d)=>{const f=Math.sin(h*127.1+d*311.7+e)*43758.5453;return f-Math.floor(f)},l=(h,d)=>{const f=Math.floor(h),g=Math.floor(d),_=h-f,p=d-g,m=_*_*(3-2*_),y=p*p*(3-2*p),x=a(f,g),M=a(f+1,g),C=a(f,g+1),A=a(f+1,g+1);return(x*(1-m)+M*m)*(1-y)+(C*(1-m)+A*m)*y},c=new Float32Array(r*r);for(let h=0;h<r;h++)for(let d=0;d<r;d++){const f=l(d/r*o,h/r*o)*.6+l(d/r*o*2.7,h/r*o*2.7)*.3+l(d/r*o*6.1,h/r*o*6.1)*.1;c[h*r+d]=f}for(let h=0;h<r;h++)for(let d=0;d<r;d++){const f=c[h*r+(d-1+r)%r],g=c[h*r+(d+1)%r],_=c[(h-1+r)%r*r+d],p=c[(h+1)%r*r+d];let m=(f-g)*t,y=(_-p)*t,x=1;const M=Math.hypot(m,y,x)||1;m/=M,y/=M,x/=M;const C=(h*r+d)*4;s.data[C]=Math.round((m*.5+.5)*255),s.data[C+1]=Math.round((y*.5+.5)*255),s.data[C+2]=Math.round((x*.5+.5)*255),s.data[C+3]=255}i.putImageData(s,0,0);const u=new Ar(n);return u.wrapS=u.wrapT=ha,u}function Np(r=256,t=.8,e=.12,n=4){const i=ds(r,r),s=i.getContext("2d"),o=s.createImageData(r,r);for(let l=0;l<r;l++)for(let c=0;c<r;c++){const u=Math.sin(c*.09*n+Math.sin(l*.05*n)*1.7)*.5+Math.sin(l*.11*n)*.5,h=t+u*e,d=(l*r+c)*4,f=Math.max(0,Math.min(255,Math.round(h*255)));o.data[d]=f,o.data[d+1]=f,o.data[d+2]=f,o.data[d+3]=255}s.putImageData(o,0,0);const a=new Ar(i);return a.wrapS=a.wrapT=ha,a}function Op(r,t,e){return r.onBeforeCompile=n=>{n.uniforms.uReveal=t,n.uniforms.uTime=e||{value:0},n.vertexShader=`uniform float uReveal;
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
        if (vRevealY > uReveal) discard;`)},r.customProgramCacheKey=()=>"reveal",r.needsUpdate=!0,r}const ob=12;function ko(r){const t=Math.pow(1-r,.94),e=r*ob%1;return _e.R0*t*(.85+.2*Math.sin(e*Math.PI))}function Fp(r=1,t=.42){const e=new ho;for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,s=n%2===0?r:t,o=Math.cos(i)*s,a=Math.sin(i)*s;n===0?e.moveTo(o,a):e.lineTo(o,a)}return e.closePath(),e}function ab({quality:r,manager:t,photos:e=[]}){const n=new Ye,i={value:-60},s=[],o=new Ue({color:14268792,metalness:1,roughness:.28,envMapIntensity:1.25}),a=new Ue({color:11766090,metalness:1,roughness:.46,envMapIntensity:1.25}),l=new Ue({color:7152692,metalness:.25,roughness:.4,envMapIntensity:.8}),c=new $r({color:15003382,metalness:0,roughness:.05,transparent:!0,opacity:.4,clearcoat:1,clearcoatRoughness:.04,iridescence:.16,iridescenceIOR:1.32,envMapIntensity:2.8,depthWrite:!1});s.push(o,a,l,c);const u=nb(256),h=Gh(256,.55,4.5);h.repeat.set(2.2,2.2);const d=Np(256,.88,.09,3.5);d.repeat.set(2,2);const f=new Ue({color:11059370,map:u,normalMap:h,normalScale:new st(.4,.4),roughnessMap:d,alphaTest:.42,side:In,roughness:.92,metalness:0,emissive:529935,emissiveIntensity:.32}),g={value:0};Op(f,i,g),s.push(f,u,h,d);const _=new is(1,1);_.translate(.5,0,0),s.push(_);const p=r.tiers,m=r.sprigsPerTier,y=p*m,x=new jc(_,f,y);x.instanceMatrix.setUsage(Gg),x.renderOrder=1;const M=new ve,C=new cs,A=new Si,b=new I,P=new I;let O=0;for(let nt=0;nt<p;nt++){const Ft=nt/(p-1),St=_e.BASE_Y+.45+Ft*(_e.HEIGHT-.9),Vt=ko(Ft);for(let Pt=0;Pt<m;Pt++){const Et=Pt/m*Math.PI*2+nt*2.1+Math.random()*.5,Qt=Vt*(.22+.78*Math.pow(Math.random(),.62));b.set(Math.cos(Et)*Qt,St+(Math.random()-.5)*.3-Qt/Math.max(Vt,.01)*.22,Math.sin(Et)*Qt);const vt=(.85+Math.random()*.95)*(.45+.75*(Vt/_e.R0)),Ht=vt*(.42+Math.random()*.2);P.set(vt,Ht,1),A.set(-.55+Math.random()*1.1,-Et+(Math.random()-.5)*.9,Math.random()*Math.PI*2),C.setFromEuler(A),M.compose(b,C,P),x.setMatrixAt(O++,M)}}x.count=O,x.instanceMatrix.needsUpdate=!0,n.add(x);const v=new dr(.13,.3,_e.HEIGHT*.92,10,1),w=new Ue({color:2760470,roughness:.95,metalness:0});Op(w,i,{value:0});const D=new zt(v,w);D.position.y=_e.BASE_Y+_e.HEIGHT*.42,D.castShadow=!0,n.add(D),s.push(v,w);const U=r.lights,H=new Float32Array(U*3),$=new Float32Array(U*3),G=new Float32Array(U),Y=new Float32Array(U),W=[],at=6.2;for(let nt=0;nt<U;nt++){const Ft=nt/(U-1),St=_e.BASE_Y+.5+Ft*(_e.HEIGHT-1.15),Vt=(St-_e.BASE_Y)/_e.HEIGHT,Pt=ko(Vt)*1.03+.06,Et=Ft*Math.PI*2*at,Qt=Math.cos(Et)*Pt,vt=Math.sin(Et)*Pt;H[nt*3]=Qt,H[nt*3+1]=St-Math.sin(Ft*Math.PI*at)*.02,H[nt*3+2]=vt,W.push(new I(Qt,St,vt));const Ht=Math.random();let Ot;Ht<.58?Ot=[1,.86,.62]:Ht<.86?Ot=[1,.97,.9]:Ot=[1,.42,.36],$[nt*3]=Ot[0],$[nt*3+1]=Ot[1],$[nt*3+2]=Ot[2],G[nt]=Math.random()*Math.PI*2,Y[nt]=Ft}const L=new Ne;L.setAttribute("position",new ue(H,3)),L.setAttribute("aColor",new ue($,3)),L.setAttribute("aPhase",new ue(G,1)),L.setAttribute("aT",new ue(Y,1));const ut={uTime:{value:0},uCascade:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},Gt=new qe({uniforms:ut,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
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
    `}),ht=new wo(L,Gt);ht.frustumCulled=!1,ht.renderOrder=4,n.add(ht);const V=new Ne().setFromPoints(W),j=new wm({color:4866869,transparent:!0,opacity:.45}),mt=new sS(V,j);n.add(mt),s.push(L,Gt,V,j);const lt=new ss(.15,18,14),Dt=new va(Fp(.16,.068),{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:1});Dt.center(),s.push(lt,Dt);const Rt=[],Nt=(nt,Ft=0)=>{const St=_e.BASE_Y+.6+nt*(_e.HEIGHT-1.3),Vt=(St-_e.BASE_Y)/_e.HEIGHT,Pt=ko(Vt)*1.02,Et=Ft+nt*9;return new I(Math.cos(Et)*Pt,St,Math.sin(Et)*Pt)},kt=[{mat:o,n:r.balls,u:[.06,.95]},{mat:l,n:Math.round(r.balls*.4),u:[.02,.9]},{mat:c,n:Math.round(r.balls*.32),u:[.1,.92]}];for(const nt of kt){const Ft=new jc(lt,nt.mat,nt.n);for(let St=0;St<nt.n;St++){const Vt=nt.u[0]+Math.random()*(nt.u[1]-nt.u[0]),Pt=Nt(Vt,Math.random()*Math.PI*2),Et=.85+Math.random()*.75;M.compose(Pt,C.identity(),P.set(Et,Et,Et)),Ft.setMatrixAt(St,M),Rt.push({mesh:Ft,i:St,scale:Et})}Ft.instanceMatrix.needsUpdate=!0,Ft.castShadow=!1,n.add(Ft)}const Q=new jc(Dt,a,Math.round(r.balls*.5));for(let nt=0;nt<Q.count;nt++){const Ft=Nt(.12+Math.random()*.8,Math.random()*Math.PI*2);A.set(Math.random()*.6,Math.random()*Math.PI*2,Math.random()*.6),C.setFromEuler(A),M.compose(Ft,C,P.set(1,1,1)),Q.setMatrixAt(nt,M)}Q.instanceMatrix.needsUpdate=!0,n.add(Q);const R=new Ye;R.position.y=_e.BASE_Y+_e.HEIGHT+.42;const ot=new Ue({color:16773327,emissive:16763256,emissiveIntensity:1.35,metalness:1,roughness:.22}),ct=new zt(new va(Fp(.62,.26),{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),ot);ct.geometry.center(),ct.scale.setScalar(.001),R.add(ct);const it=sb(256),N=new Pl(new Zo({map:it,transparent:!0,blending:Jn,depthWrite:!1,opacity:0,color:16769710}));N.scale.setScalar(3.4),R.add(N);const At=new fo(16765850,0,26,2);R.add(At),n.add(R),s.push(ot,ct.geometry,it);const gt=[],T=new kS(t),S=.62,F=new mr(S,.045,14,64),Z=new mr(S-.062,.015,8,56),tt=new dr(S-.012,S-.012,.062,56),J=new Js(S-.062,64),It=new mr(.052,.011,8,24),dt=new Sn(.05,.3,.012);s.push(F,Z,tt,J,It,dt);const yt=new Ue({color:1714980,roughness:.62,metalness:.35,envMapIntensity:.9});s.push(yt);const Zt=new Ue({color:13215850,roughness:.55,metalness:.6});s.push(Zt);const ft=[{u:.78,a:1.15},{u:.56,a:2.05},{u:.38,a:.62},{u:.18,a:2.55}],Ct=new Ue({color:2901043,roughness:.9,metalness:0});s.push(Ct),e.forEach((nt,Ft)=>{const St=ft[Ft%ft.length],Vt=_e.BASE_Y+.6+St.u*(_e.HEIGHT-1.3),Pt=Vt+S+.42,Et=(Pt-_e.BASE_Y)/_e.HEIGHT,Qt=ko(Math.min(1,Et))+1.22,vt=ko(Math.min(1,Et)),Ht=St.a,Ot=new Ye;Ot.position.y=Pt,Ot.rotation.y=-Ht;const jt=Math.max(.45,Qt-vt),Oe=new dr(.011,.026,jt,6),ee=new zt(Oe,Ct);ee.rotation.z=-Math.PI/2,ee.position.x=vt+jt/2,Ot.add(ee);const Ee=new zt(new ss(.028,8,6),Ct);Ee.position.x=Qt,Ot.add(Ee),n.add(Ot),s.push(Oe,Ee.geometry);const Ae=new Ye;Ae.position.set(Math.cos(Ht)*Qt,Pt,Math.sin(Ht)*Qt),Ae.rotation.y=-Ht+Math.PI/2;const me=new Ye;me.position.y=-1.04,Ae.add(me);const ye=new zt(dt,Zt);ye.position.y=S+.34,me.add(ye);const ge=new zt(It,o);ge.position.y=S+.075,me.add(ge);const Be=new Ye;me.add(Be);const xe=T.load(nt.ornament);xe.colorSpace=hn,xe.anisotropy=8;const E=o.clone();E.emissive=new Kt(0),E.emissiveIntensity=0,s.push(E);const z=new zt(tt,yt);z.rotation.x=Math.PI/2,z.position.z=-.005,z.userData.pick={type:"photo",index:Ft},Be.add(z);const X=new Ue({map:xe,roughness:.52,metalness:.02,envMapIntensity:.9}),q=new zt(J,X);q.position.z=.036,q.userData.pick={type:"photo",index:Ft},Be.add(q);const k=new zt(F,E);k.position.z=.012,k.userData.pick={type:"photo",index:Ft},Be.add(k);const pt=new zt(Z,a);pt.position.z=.03,Be.add(pt);const wt=new zt(new Js(S-.05,56),new $r({color:16777215,transparent:!0,opacity:.05,roughness:.2,metalness:0,clearcoat:1,clearcoatRoughness:.1,depthWrite:!1,envMapIntensity:1.2}));wt.position.z=.046,Be.add(wt);const Mt=new Pl(new Zo({map:it,transparent:!0,blending:Jn,depthWrite:!1,opacity:0,color:13215850}));Mt.scale.setScalar(2.2),Mt.position.z=-.12,Be.add(Mt),Be.scale.setScalar(.001),Ae.userData.pick={type:"photo",index:Ft},n.add(Ae),gt.push({pivot:Ae,face:Be,hang:me,glow:Mt,rimMat:E,index:Ft,tex:xe,photoMat:X,hover:0,baseGlow:.34,radius:S,frameY:Vt,radiusFromAxis:Qt}),s.push(X,xe,Z,Mt.material,wt.geometry,wt.material)});const Ut=rb(512),qt=Gh(256,.9,2.2);qt.repeat.set(9,9);const Tt=Np(256,.9,.1,2);Tt.repeat.set(7,7);const te=new Ue({map:Ut,normalMap:qt,normalScale:new st(.55,.55),roughnessMap:Tt,color:9082772,roughness:.94,metalness:.02,envMapIntensity:.7}),$t=new Js(46,96,0,Math.PI*2),ne=$t.attributes.position;for(let nt=0;nt<ne.count;nt++){const Ft=ne.getX(nt),St=ne.getY(nt),Vt=Math.hypot(Ft,St),Pt=Math.sin(Ft*.35)*Math.cos(St*.32)*.06+Math.sin(Vt*.9)*.03;ne.setZ(nt,Pt*Math.min(1,Vt/6))}$t.computeVertexNormals();const B=new zt($t,te);B.rotation.x=-Math.PI/2,B.position.y=_e.BASE_Y-.02,B.receiveShadow=!0,n.add(B);const rt=ib(256),K=new Pa({map:rt,transparent:!0,opacity:.42,depthWrite:!1}),et=new Pl(new Zo({map:it,transparent:!0,blending:Jn,depthWrite:!1,opacity:.16,color:16764826}));et.position.set(0,_e.BASE_Y+.06,0),et.scale.set(17,9,1),n.add(et);const _t=new zt(new is(11,11),K);_t.rotation.x=-Math.PI/2,_t.position.y=_e.BASE_Y+.005,_t.renderOrder=1,n.add(_t),s.push(Ut,te,$t,qt,Tt,rt,K,_t.geometry);let xt=0;return{group:n,foliage:x,reveal:i,starGroup:R,starMesh:ct,starGlow:N,starLight:At,photoPendants:gt,starY:_e.BASE_Y+_e.HEIGHT+.42,setReveal(nt){i.value=nt},setCascade(nt){ut.uCascade.value=nt},popOrnaments(nt){const Ft=Math.min(1,Math.max(0,nt));for(const St of Rt){const Vt=St.scale*(.001+Ft*.999);St.mesh.getMatrixAt(St.i,M),M.decompose(b,C,P),M.compose(b,C,P.set(Vt,Vt,Vt)),St.mesh.setMatrixAt(St.i,M)}for(const St of Rt)St.mesh.instanceMatrix.needsUpdate=!0;Q.scale.setScalar(.82+.18*Ft)},showPhotos(nt){const Ft=Math.max(.001,nt);for(const St of gt)St.face.scale.setScalar(Ft),St.glow.material.opacity=St.baseGlow*nt},setHover(nt){for(const Ft of gt)Ft.hoverTarget=Ft.index===nt?1:0},freezePendant(nt){for(const Ft of gt)Ft.frozen=Ft.index===nt},igniteStar(nt){xt=nt,ct.scale.setScalar(Math.max(.001,nt)),ot.emissiveIntensity=.4+2.2*nt,N.material.opacity=.9*nt,N.scale.setScalar(2.6+1.6*nt),At.intensity=9*nt},update(nt,Ft){ut.uTime.value=nt,g.value=nt;for(const St of gt){St.frozen?(St.hang.rotation.z*=.9,St.hang.rotation.x*=.9):(St.hang.rotation.z=Math.sin(nt*.55+St.index*1.7)*.038,St.hang.rotation.x=Math.cos(nt*.42+St.index)*.026);const Vt=St.hoverTarget||0;St.hover+=(Vt-St.hover)*Math.min(1,Ft*7),St.rimMat.emissiveIntensity=St.hover*.85,St.rimMat.emissive.setRGB(1*St.hover,.78*St.hover,.42*St.hover),St.glow.material&&(St.glow.material.opacity=Math.max(St.glow.material.opacity,St.baseGlow*.35+St.hover*.55))}if(xt>.5){const St=1+Math.sin(nt*1.3)*.05;ct.scale.setScalar(xt*St),N.material.opacity=(.75+Math.sin(nt*1.3)*.15)*xt,ot.emissiveIntensity=2.2+Math.sin(nt*1.6)*.4}},dispose(){for(const nt of s)nt.dispose?.();Ut.dispose(),rt.dispose(),n.traverse(nt=>{nt.geometry&&nt.geometry.dispose?.()})}}}const Go=new I;function si(r,t,e,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Go.copy(t),Go[n]=0,Go.normalize();const c=.5*o/(o+a),u=1-Go.angleTo(r)/l;return Math.sign(Go[e])===1?u*c:a/(o+a)+c+c*(1-u)}class yu extends Sn{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,g=new I,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),d[m+0]=si(g,l,"z","y",s,n),d[m+1]=1-si(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),d[m+0]=1-si(g,l,"z","y",s,n),d[m+1]=1-si(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),d[m+0]=1-si(g,l,"x","z",s,t),d[m+1]=si(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[m+0]=1-si(g,l,"x","z",s,t),d[m+1]=1-si(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[m+0]=1-si(g,l,"x","y",s,t),d[m+1]=1-si(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),d[m+0]=si(g,l,"x","y",s,t),d[m+1]=1-si(g,l,"y","x",s,e);break}}}const Bp=-4;function lb(r=150,t=16767392){const e=new Ne,n=new Float32Array(r*3),i=new Float32Array(r);for(let l=0;l<r;l++){const c=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1);n[l*3]=Math.sin(u)*Math.cos(c)*.7,n[l*3+1]=Math.abs(Math.cos(u))*.9+.5,n[l*3+2]=Math.sin(u)*Math.sin(c)*.7,i[l]=Math.random()}e.setAttribute("position",new ue(new Float32Array(r*3),3)),e.setAttribute("aDir",new ue(n,3)),e.setAttribute("aSeed",new ue(i,1));const s={uT:{value:0},uColor:{value:new Kt(t)},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},o=new qe({uniforms:s,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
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
    `}),a=new wo(e,o);return a.frustumCulled=!1,a.visible=!1,{points:a,uniforms:s,geo:e,mat:o}}function cb(r){const t=new Ye,e=new mr(.12,.032,8,20,Math.PI*1.35);for(let s=0;s<2;s++){const o=new zt(e,r);o.rotation.z=Math.PI/2,o.rotation.y=s===0?.5:-.5,o.position.x=s===0?.1:-.1,o.scale.set(1,1.15,1),t.add(o)}const n=new zt(new ss(.05,12,10),r);t.add(n);const i=new zt(new Sn(.26,.018,.05),r);return i.position.set(0,-.015,.045),t.add(i),t}function ub(r=.34,t=.14){const e=new ho;for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,s=n%2===0?r:t,o=Math.cos(i)*s,a=Math.sin(i)*s;n===0?e.moveTo(o,a):e.lineTo(o,a)}return e.closePath(),e}function hb(r){const t=new Ye;if(t.visible=!1,r==="star"){const e=new va(ub(.34,.14),{depth:.12,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3});e.center();const n=new $r({color:16181446,metalness:.25,roughness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.86,emissive:6965784,emissiveIntensity:.5,envMapIntensity:2}),i=new zt(e,n);i.position.y=.58,t.add(i);const s=new fo(16763274,3.2,2.2,2);s.position.y=.58,t.add(s),t.userData.core=s,t.userData.spin=i}if(r==="bell"){const e=[];[[.02,0],[.115,.012],[.14,.05],[.125,.13],[.095,.24],[.062,.33],[.052,.37],[.075,.4],[.075,.44]].forEach(([u,h])=>e.push(new st(u,h)));const i=new af(e,32),s=new Ue({color:14266474,metalness:1,roughness:.3,envMapIntensity:1.5,side:In}),o=new Ye,a=new zt(i,s);o.add(a);const l=new zt(new ss(.032,12,10),new Ue({color:9071156,metalness:1,roughness:.4}));l.position.y=.06,o.add(l);const c=new zt(new mr(.055,.012,8,20),new Ue({color:13279838,metalness:1,roughness:.28}));c.position.y=.47,c.rotation.y=Math.PI/2,o.add(c),o.position.y=.42,t.add(o),t.userData.sway=o}if(r==="snow"){const e=new $r({color:14676223,metalness:.05,roughness:.06,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.8,emissive:1780275,emissiveIntensity:.35,envMapIntensity:2.2}),n=new Ye,i=new Sn(.035,.62,.035),s=new Sn(.028,.24,.028);for(let a=0;a<6;a++){const l=new Ye,c=new zt(i,e);l.add(c);const u=new zt(s,e);u.position.set(-.09,.17,0),u.rotation.z=Math.PI/3.2,l.add(u);const h=new zt(s,e);h.position.set(.09,.17,0),h.rotation.z=-Math.PI/3.2,l.add(h),l.rotation.z=a/6*Math.PI*2,n.add(l)}const o=new zt(new dr(.075,.075,.05,12),e);o.rotation.x=Math.PI/2,n.add(o),n.position.y=.6,t.add(n),t.userData.spin=n}return t}function fb({quality:r,manager:t,photos:e,paperTex:n}){const i=new Ye,s=[],o=[],a=Gh(256,.32,6.5);a.repeat.set(2,2);const l=h=>{const d={color:h.color,normalMap:a,normalScale:new st(.22,.22),envMapIntensity:1.05};return h.finish==="velvet"?new $r({...d,roughness:.88,metalness:0,normalScale:new st(.12,.12),sheen:1,sheenRoughness:.55,sheenColor:new Kt(h.color).lerp(new Kt(16777215),.32)}):h.finish==="gloss"?new $r({...d,roughness:.42,metalness:.05,clearcoat:.45,clearcoatRoughness:.3,normalScale:new st(.14,.14)}):new Ue({...d,roughness:.84,metalness:0})},c=[{w:1.06,h:.78,d:1.02,color:8004147,ribbon:14268792,a:.62,r:3.62,open:!0,bow:!0,content:"star",finish:"gloss"},{w:1.3,h:.64,d:.94,color:2048564,ribbon:15129795,a:2.36,r:3.92,open:!0,bow:!0,content:"bell",finish:"matte"},{w:.9,h:1.04,d:.88,color:14998210,ribbon:9186108,a:4.18,r:3.74,open:!0,bow:!0,content:"snow",finish:"velvet"},{w:.7,h:.5,d:.7,color:1779252,ribbon:13215850,a:5.5,r:4.35,open:!1,bow:!0,finish:"gloss"},{w:1.12,h:.42,d:.78,color:12160847,ribbon:15919312,a:3.35,r:4.62,open:!1,bow:!1,finish:"matte"},{w:.62,h:.62,d:.62,color:6957884,ribbon:14268792,a:.02,r:4.7,open:!1,bow:!1,finish:"velvet"},{w:.78,h:.58,d:.78,color:2572346,ribbon:14730380,a:1.6,r:4.98,open:!1,bow:!1,finish:"matte"},{w:.56,h:.74,d:.56,color:9198123,ribbon:15260866,a:3.95,r:4.9,open:!1,bow:!0,finish:"gloss"}];let u=0;return c.forEach((h,d)=>{const f=new Ye,g=l(h),_=new $r({color:h.ribbon,roughness:.38,metalness:.08,sheen:.8,sheenRoughness:.38,sheenColor:16777215,envMapIntensity:1.25}),p=new Ue({color:new Kt(h.color).multiplyScalar(.32),roughness:.95,metalness:0,side:dn});o.push(g,_,p);const m=new yu(h.w,h.h,h.d,3,.03),y=new zt(m,g);y.position.y=h.h/2,y.castShadow=!0,y.receiveShadow=!0,f.add(y);const x=new zt(new yu(h.w*.94,h.h*.94,h.d*.94,2,.02),p);x.position.y=h.h/2+.02,f.add(x);const M=new zt(new Sn(h.w+.01,h.h+.006,h.d*.15),_);M.position.y=h.h/2,f.add(M);const C=new zt(new Sn(h.w*.15,h.h+.006,h.d+.01),_);C.position.y=h.h/2,f.add(C);const A=new Ye;A.position.set(0,h.h-.02,-h.d/2);const b=new yu(h.w+.06,.09,h.d+.06,3,.026);b.translate(0,.045,(h.d+.06)/2);const P=new zt(b,g);P.castShadow=!0,A.add(P);const O=new zt(new Sn(h.w+.07,.096,h.d*.15),_);O.position.set(0,.045,(h.d+.06)/2),A.add(O);const v=new zt(new Sn(h.w*.15,.096,h.d+.07),_);v.position.set(0,.045,(h.d+.06)/2),A.add(v);const w=new dr(.022,.022,h.w*.34,10),D=new zt(w,db());D.rotation.z=Math.PI/2,D.position.set(0,.02,0),A.add(D);let U=null;h.bow&&(U=cb(_),U.position.set(0,.11,(h.d+.06)/2),U.scale.setScalar(.92+Math.random()*.22),A.add(U)),f.add(A);const H=new fo(16763274,0,3.2,2);H.position.y=h.h*.7,f.add(H);let $=null;h.open&&($=hb(h.content),$.position.set(0,h.h*.32,0),f.add($));const G=h.open?lb(150,16766882):null;G&&(G.points.position.y=h.h*.8,f.add(G.points),o.push(G.geo,G.mat));const Y=h.a;f.position.set(Math.cos(Y)*h.r,Bp,Math.sin(Y)*h.r),f.rotation.y=-Y+Math.PI/2+(Math.random()-.5)*.5,f.rotation.z=(Math.random()-.5)*.04,h.open&&(y.userData.pick={type:"gift",index:u},P.userData.pick={type:"gift",index:u},A.userData.pick={type:"gift",index:u},f.userData.openIndex=u,u++),i.add(f),o.push(m,b,M.geometry,C.geometry,w),s.push({id:d,open:!!h.open,group:f,hinge:A,lid:P,bow:U,ribbons:[M,C],innerLight:H,burst:G,content:$,contentType:h.content,opened:!1,height:h.h,baseY:Bp,size:{w:h.w,h:h.h,d:h.d}})}),{group:i,gifts:s,openCount:u,update(h,d){for(const f of s)if(f.opened&&f.burst&&(f.burst.uniforms.uT.value=Math.min(2.4,f.burst.uniforms.uT.value+d*.5)),f.opened&&f.content){const g=f.content.userData;g.spin&&(g.spin.rotation.y+=d*.55),g.sway&&(g.sway.rotation.z=Math.sin(h*1.25)*.11),g.core&&(g.core.intensity=2.6+Math.sin(h*1.1)*.7)}},play(h){const f=s.filter(_=>_.open)[h];if(!f||f.opened)return!1;f.opened=!0;const g=pe.timeline();return g.to(f.group.position,{y:f.baseY+.11,duration:.7,ease:"power3.out"},0),g.to(f.group.rotation,{z:0,duration:.85,ease:"power3.out"},0),g.to(f.ribbons[0].scale,{y:.94,duration:.5,ease:"power2.out"},.1),g.to(f.ribbons[0].rotation,{z:.06,duration:.5,ease:"power2.out"},.1),g.to(f.ribbons[1].scale,{y:.94,duration:.5,ease:"power2.out"},.18),f.bow&&(g.to(f.bow.scale,{x:1.22,y:.46,z:1.22,duration:.7,ease:"power2.out"},.14),g.to(f.bow.rotation,{z:.42,duration:.9,ease:"power2.out"},.14)),g.to(f.hinge.rotation,{x:-1.78,duration:1,ease:"power3.inOut"},.34),g.to(f.innerLight,{intensity:5.2,duration:.85,ease:"power2.out"},.5),f.content&&(g.call(()=>{f.content.visible=!0,f.content.scale.set(.4,.4,.4),f.content.position.y=f.height*.34},null,.8),g.to(f.content.scale,{x:1,y:1,z:1,duration:.85,ease:"power2.out"},.85),g.to(f.content.position,{y:f.height*.34+.52,duration:.95,ease:"power2.out"},.85)),f.burst&&g.call(()=>{f.burst.points.visible=!0,f.burst.uniforms.uT.value=0},null,.7),g.to(f.innerLight,{intensity:2,duration:1,ease:"power2.inOut"},1.5),!0},reset(){for(const h of s)h.open&&(h.opened=!1,h.group.position.y=h.baseY,h.group.rotation.z=0,h.hinge.rotation.x=0,h.innerLight.intensity=0,h.ribbons.forEach(d=>{d.scale.y=1,d.rotation.z=0}),h.bow&&(h.bow.scale.setScalar(1),h.bow.rotation.z=0),h.content&&(h.content.visible=!1,h.content.scale.setScalar(1),h.content.position.y=h.height*.32),h.burst&&(h.burst.points.visible=!1,h.burst.uniforms.uT.value=0))},dispose(){for(const h of o)h.dispose?.()}}}let Su=null;function db(){return Su||(Su=new Ue({color:14268792,metalness:1,roughness:.3})),Su}const ua=new I(3.1,-1.25,2.6);function pb({manager:r}){const t=new Ye,e=2.9,n=1.95,i=Up(512,[243,234,214]),s=Up(512,[232,221,198]),o=new Ue({map:i,color:15985627,roughness:.94,metalness:0,side:In}),a=new Ue({map:s,color:15722196,roughness:.95,metalness:0,side:In}),l=new Ue({map:i,color:15985885,roughness:.97,metalness:0,side:In}),c=new Ue({color:8203060,roughness:.42,metalness:.25,envMapIntensity:.55}),u=[i,s,o,a,l,c],h=new Sn(e,n,.07),d=new zt(h,a);t.add(d);const f=(P,O,v)=>{const w=new ho;return w.moveTo(-P/2,0),w.lineTo(P/2,0),w.lineTo(0,-1.014),w.closePath(),new ql(w)},g=new zt(f(e*.98),o);g.position.set(0,-n/2+.001,.038),t.add(g);const _=new zt(new is(e*.86,n*.82),l);_.position.set(0,.02,.03),t.add(_);const p=new Ye;p.position.set(0,n/2,.045);const m=(()=>{const P=new ho;return P.moveTo(-e/2,0),P.lineTo(e/2,0),P.lineTo(0,-n*.68),P.closePath(),new ql(P)})(),y=new zt(m,o);p.add(y),t.add(p);const x=new zt(new dr(.23,.245,.06,28),c);x.rotation.x=Math.PI/2,x.position.set(0,-n*.2,.075),t.add(x);const M=new zt(new mr(.155,.012,8,28),new Ue({color:14268792,metalness:1,roughness:.3}));M.position.set(0,-n*.2,.108),t.add(M),u.push(M.material,M.geometry);const C=new zt(new Js(.085,5),new Ue({color:14268792,metalness:1,roughness:.28}));C.position.set(0,-n*.2,.112),t.add(C),u.push(C.material,C.geometry),t.position.copy(ua),t.rotation.set(-.06,-.42,0),t.scale.setScalar(.001);let A=!1;u.push(h,m,_.geometry,y.geometry,g.geometry,d.material);const b=new I;return{group:t,sheet:_,sheetSize:{w:e*.86,h:n*.82},getSheetWorld(){return _.getWorldPosition(b),b},async open(){if(A)return;A=!0;const P=pe.timeline();return P.to(t.scale,{x:1,y:1,z:1,duration:.9,ease:"power3.out"},0),P.to(x.scale,{x:.01,y:.01,z:.01,duration:.4,ease:"power2.in"},0),P.to([M.scale,C.scale],{x:.01,y:.01,z:.01,duration:.4,ease:"power2.in"},0),P.to(_.position,{y:1.24,z:.13,duration:1.05,ease:"power3.out"},.72),P.to(_.scale,{x:1.06,y:1.06,duration:1.05,ease:"power3.out"},.72),P.to(p.rotation,{x:-Math.PI*.94,duration:1,ease:"power3.inOut"},.25),new Promise(O=>P.call(O,null,1.42))},reset(){A=!1,pe.set(t.scale,{x:.001,y:.001,z:.001}),pe.set(p.rotation,{x:0}),pe.set(x.scale,{x:1,y:1,z:1}),pe.set([M.scale,C.scale],{x:1,y:1,z:1}),pe.set(_.position,{y:.02,z:.03}),pe.set(_.scale,{x:1,y:1})},appear(P=1){pe.to(t.scale,{x:P,y:P,z:P,duration:1.2,ease:"power3.out"})},update(P){t.position.y=ua.y+Math.sin(P*.6)*.045,t.rotation.z=Math.sin(P*.42)*.012},dispose(){for(const P of u)P.dispose?.();t.traverse(P=>P.geometry?.dispose?.())}}}function mb({count:r=1400}={}){const t=new Ne,e=new Float32Array(r*3),n=new Float32Array(r),i=new Float32Array(r),s=new Float32Array(r),o=new Float32Array(r);for(let u=0;u<r;u++){const h=Math.random();let d,f,g,_;h<.16?(d=0,f=3+Math.random()*7,g=2.1+Math.random()*1.6,_=.85+Math.random()*.55):h<.66?(d=1,f=6+Math.random()*8,g=.9+Math.random()*1.1,_=.42+Math.random()*.42):(d=2,f=12+Math.random()*12,g=.35+Math.random()*.55,_=.22+Math.random()*.3);const p=Math.random()*Math.PI*2;e[u*3]=Math.cos(p)*f,e[u*3+1]=Math.random()*16+3,e[u*3+2]=Math.sin(p)*f,n[u]=g,i[u]=Math.random(),s[u]=_,o[u]=d}t.setAttribute("aLayer",new ue(o,1)),t.setAttribute("position",new ue(e,3)),t.setAttribute("aSize",new ue(n,1)),t.setAttribute("aSeed",new ue(i,1)),t.setAttribute("aSpeed",new ue(s,1));const a={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uBottom:{value:-4.6},uHeight:{value:20},uOpacity:{value:.85}},l=new qe({uniforms:a,transparent:!0,depthWrite:!1,blending:Jn,vertexShader:`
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
    `}),c=new wo(t,l);return c.frustumCulled=!1,c.renderOrder=5,{points:c,uniforms:a,update(u){a.uTime.value=u},setOpacity(u){a.uOpacity.value=u},dispose(){t.dispose(),l.dispose()}}}function gb(){const r=new Ye,t=26,e=new Ne,n=new Float32Array(t*3);for(let o=0;o<t;o++){const a=Math.random()*Math.PI*2,l=16+Math.random()*16;n[o*3]=Math.cos(a)*l,n[o*3+1]=-3.2+Math.random()*3.4,n[o*3+2]=Math.sin(a)*l}e.setAttribute("position",new ue(n,3));const i=new bm({color:16764826,size:1.6,sizeAttenuation:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:Jn}),s=new wo(e,i);return r.add(s),{group:r,dispose(){e.dispose(),i.dispose()}}}const zs=(r,t,e)=>Math.min(e,Math.max(t,r));class _b{constructor(t,e){this.camera=t,this.dom=e,this.target=new I(0,.45,0),this.g={theta:.02,phi:1.3,radius:16.5,tx:0,ty:.45,tz:0},this.cur={...this.g},this.velTheta=0,this.velPhi=0,this.minRadius=6.5,this.maxRadius=34,this.minPhi=.5,this.maxPhi=1.78,this.enabled=!0,this.override=!1,this.pointers=new Map,this.dragging=!1,this.pinchDist=0,this.last={x:0,y:0},this.moved=0,this._bind()}_bind(){const t=this.dom;this._onDown=e=>{this.enabled&&(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1?(this.dragging=!0,this.moved=0,this.last={x:e.clientX,y:e.clientY},this.velTheta=0,this.velPhi=0,pe.killTweensOf(this.g)):this.pointers.size===2&&(this.pinchDist=this._pinchDistance()))},this._onMove=e=>{if(!this.enabled||!this.pointers.has(e.pointerId))return;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size>=2){const c=this._pinchDistance();if(this.pinchDist>0){const u=this.pinchDist/Math.max(c,1);this.g.radius=zs(this.g.radius*(1+(u-1)*.55),this.minRadius,this.maxRadius)}this.pinchDist=c,e.cancelable&&e.preventDefault();return}if(!this.dragging)return;const n=e.clientX-this.last.x,i=e.clientY-this.last.y;this.last={x:e.clientX,y:e.clientY},this.moved+=Math.abs(n)+Math.abs(i);const s=e.pointerType==="touch";if(s&&Math.abs(i)>Math.abs(n)*1.6)return;const o=s?.0062:.0052,a=-n*o,l=-i*o*.78;this.g.theta+=a,this.g.phi=zs(this.g.phi+l,this.minPhi,this.maxPhi),this.velTheta=a*.9,this.velPhi=l*.5},this._onUp=e=>{this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.pinchDist=0),this.pointers.size===0&&(this.dragging=!1)},this._onWheel=e=>{if(!this.enabled||!(e.ctrlKey||e.metaKey))return;e.preventDefault();const n=Math.exp(e.deltaY*.0016);this.g.radius=zs(this.g.radius*n,this.minRadius,this.maxRadius)},t.addEventListener("pointerdown",this._onDown,{passive:!0}),t.addEventListener("pointermove",this._onMove,{passive:!1}),t.addEventListener("pointerup",this._onUp,{passive:!0}),t.addEventListener("pointercancel",this._onUp,{passive:!0}),t.addEventListener("pointerleave",this._onUp,{passive:!0}),t.addEventListener("wheel",this._onWheel,{passive:!1})}_pinchDistance(){const t=[...this.pointers.values()];return t.length<2?0:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)}get wasDragging(){return this.moved>8}setPreset(t,e=1.6,n="power3.inOut"){return pe.killTweensOf(this.g),pe.to(this.g,{theta:t.theta,phi:t.phi,radius:t.radius,tx:t.tx??0,ty:t.ty??.45,tz:t.tz??0,duration:e,ease:n,overwrite:!0})}focusOn(t,e=6.2,n=1.5){return pe.killTweensOf(this.g),pe.to(this.g,{tx:t.x,ty:t.y,tz:t.z,radius:e,duration:n,ease:"power3.inOut",overwrite:!0})}zoomBy(t){this.g.radius=zs(this.g.radius*t,this.minRadius,this.maxRadius)}reset(){this.velTheta=0,this.velPhi=0,this.setPreset({theta:.02,phi:1.3,radius:16.5,tx:0,ty:.45,tz:0},1.1)}setOverride(t){this.override=!!t}syncTo(t,e){const n=this.g,i=t.clone().sub(e),s=Math.max(.1,i.length());n.radius=s,n.phi=Math.acos(zs(i.y/s,-.999,.999)),n.theta=Math.atan2(i.x,i.z),n.tx=e.x,n.ty=e.y,n.tz=e.z,Object.assign(this.cur,n),this.camera.position.copy(t),this.camera.lookAt(e)}poseOf(t){const e=new I(t.tx??0,t.ty??.45,t.tz??0),n=Math.sin(t.phi);return{pos:new I(e.x+t.radius*n*Math.sin(t.theta),e.y+t.radius*Math.cos(t.phi),e.z+t.radius*n*Math.cos(t.theta)),target:e}}update(t){if(this.override)return;if(!this.dragging&&(Math.abs(this.velTheta)>2e-5||Math.abs(this.velPhi)>2e-5)){this.g.theta+=this.velTheta,this.g.phi=zs(this.g.phi+this.velPhi,this.minPhi,this.maxPhi);const i=Math.pow(.0025,t);this.velTheta*=i,this.velPhi*=i}const e=1-Math.exp(-9*t);this.cur.theta+=(this.g.theta-this.cur.theta)*e,this.cur.phi+=(this.g.phi-this.cur.phi)*e,this.cur.radius+=(this.g.radius-this.cur.radius)*e,this.cur.tx+=(this.g.tx-this.cur.tx)*e,this.cur.ty+=(this.g.ty-this.cur.ty)*e,this.cur.tz+=(this.g.tz-this.cur.tz)*e,this.target.set(this.cur.tx,this.cur.ty,this.cur.tz);const n=Math.sin(this.cur.phi);this.camera.position.set(this.target.x+this.cur.radius*n*Math.sin(this.cur.theta),this.target.y+this.cur.radius*Math.cos(this.cur.phi),this.target.z+this.cur.radius*n*Math.cos(this.cur.theta)),this.camera.lookAt(this.target)}dispose(){const t=this.dom;t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),t.removeEventListener("pointerleave",this._onUp),t.removeEventListener("wheel",this._onWheel),pe.killTweensOf(this.g)}}const wu=r=>440*Math.pow(2,(r-69)/12);class vb{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.enabled=!1,this.timer=null,this.step=0,this.nextTime=0,this.bpm=66}_ensure(){if(this.ctx)return this.ctx;const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=1e-4,this.master.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=.5,this.sfxGain=e.createGain(),this.sfxGain.gain.value=.7;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.musicGain.connect(n),this.sfxGain.connect(n),n.connect(this.master);const i=e.createConvolver();i.buffer=this._impulse(2.6,2.4);const s=e.createGain();return s.gain.value=.42,i.connect(s),s.connect(this.master),this.reverb=i,e}_impulse(t,e){const n=this.ctx,i=n.sampleRate,s=Math.floor(i*t),o=n.createBuffer(2,s,i);for(let a=0;a<2;a++){const l=o.getChannelData(a);for(let c=0;c<s;c++){const u=c/s;l[c]=(Math.random()*2-1)*Math.pow(1-u,e)}}return o}bell(t,e,n=.14,i=2.6,s=0){const o=this.ctx;if(!o)return;const a=e??o.currentTime,l=o.createGain(),c=o.createStereoPanner?o.createStereoPanner():null,u=o.createOscillator(),h=o.createOscillator(),d=o.createBiquadFilter();u.type="sine",u.frequency.value=t,h.type="sine",h.frequency.value=t*2.006;const f=o.createGain();f.gain.value=.24,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+i),d.type="lowpass",d.frequency.value=4200,u.connect(l),h.connect(f),f.connect(l),l.connect(d),c?(c.pan.value=s,d.connect(c),c.connect(this.musicGain),c.connect(this.reverb)):(d.connect(this.musicGain),d.connect(this.reverb)),u.start(a),h.start(a),u.stop(a+i+.05),h.stop(a+i+.05)}pad(t,e,n=5.2,i=.05){const s=this.ctx;s&&t.forEach((o,a)=>{const l=s.createOscillator(),c=s.createGain();l.type="triangle",l.frequency.value=o,l.detune.value=(a-1)*4,c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(i,e+1.4),c.gain.linearRampToValueAtTime(1e-4,e+n);const u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=900,l.connect(c),c.connect(u),u.connect(this.musicGain),u.connect(this.reverb),l.start(e),l.stop(e+n+.1)})}start(){const t=this._ensure();return t?(t.state==="suspended"&&t.resume(),this.enabled=!0,this.master.gain.cancelScheduledValues(t.currentTime),this.master.gain.setValueAtTime(Math.max(this.master.gain.value,1e-4),t.currentTime),this.master.gain.exponentialRampToValueAtTime(.5,t.currentTime+1.6),this.timer||(this.nextTime=t.currentTime+.15,this.timer=setInterval(()=>this._schedule(),220)),!0):!1}stop(){this.ctx&&(this.enabled=!1,this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.6))}toggle(){return this.enabled?(this.stop(),!1):(this.start(),!0)}_schedule(){const t=this.ctx;if(!t||!this.enabled)return;const e=60/this.bpm;this.nextTime<t.currentTime-1.2&&(this.nextTime=t.currentTime+.08);const n=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],i=[0,2,3,2,1,3,2,0];for(;this.nextTime<t.currentTime+1.4;){const s=Math.floor(this.step/8)%n.length,o=this.step%8,a=n[s];o===0&&this.pad(a.map(u=>wu(u-12)),this.nextTime,e*8.4,.045);const l=a[i[o]]+24,c=Math.sin(this.step*.7)*.3;this.bell(wu(l),this.nextTime,.1+(o%2===0?.03:0),2.4,c),o===4&&this.bell(wu(a[3]+31),this.nextTime+e*.5,.045,3.4,-c),this.nextTime+=e/2,this.step++}}_blip(t,e,n="sine",i=.22,s=null){const o=this._ensure();if(!o)return;o.state==="suspended"&&o.resume();const a=o.currentTime,l=o.createOscillator(),c=o.createGain();l.type=n,l.frequency.setValueAtTime(t,a),s&&l.frequency.exponentialRampToValueAtTime(s,a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.02),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(this.sfxGain),c.connect(this.reverb),l.start(a),l.stop(a+e+.05)}_noise(t=.5,e=.16,n=2400){const i=this._ensure();if(!i)return;const s=i.currentTime,o=Math.floor(i.sampleRate*t),a=i.createBuffer(1,o,i.sampleRate),l=a.getChannelData(0);for(let d=0;d<o;d++)l[d]=(Math.random()*2-1)*(1-d/o);const c=i.createBufferSource();c.buffer=a;const u=i.createBiquadFilter();u.type="bandpass",u.frequency.value=n,u.Q.value=.8;const h=i.createGain();h.gain.value=e,c.connect(u),u.connect(h),h.connect(this.sfxGain),h.connect(this.reverb),c.start(s)}sfxStar(){[1046,1318,1568,2093].forEach((t,e)=>setTimeout(()=>this._blip(t,1.6,"sine",.12),e*90))}sfxGift(){this._noise(.32,.1,1800),this._blip(320,.5,"triangle",.16,620),setTimeout(()=>this._blip(1046,1.2,"sine",.1),160)}sfxLetter(){this._noise(.7,.12,3200),setTimeout(()=>this._blip(880,1.4,"sine",.1),220)}sfxChime(){[784,988,1175].forEach((t,e)=>setTimeout(()=>this._blip(t,1.8,"sine",.09),e*130))}sfxBell(){this._blip(1046,2.2,"sine",.05),setTimeout(()=>this._blip(1568,1.9,"sine",.032),70)}sfxTap(){this._blip(1200,.12,"sine",.05)}}function xb({recipient:r,audio:t,actions:e}){const n=(ht,V=document)=>V.querySelector(ht),i=(ht,V=document)=>[...V.querySelectorAll(ht)],s=n(".hero-for");s&&(s.innerHTML=`FOR <b>${r.name}</b>`),n(".finale-name").textContent=r.closing.line1,n(".finale-line").textContent=r.closing.line2,n(".finale-zh").textContent=r.closing.zh,n(".finale-made").textContent=r.closing.made,n(".finale-sign").textContent=r.closing.sign,document.title=`THE GIFT TREE · FOR ${r.name}`;const o=n("#gallery");r.photos.forEach((ht,V)=>{const j=document.createElement("button");j.className="shot",j.type="button",j.setAttribute("role","listitem"),j.innerHTML=`
      <div class="shot-frame">
        <img src="${ht.thumb}" alt="${ht.alt}" loading="lazy" decoding="async" />
        <span class="shot-num">0${V+1}</span>
      </div>
      <p class="shot-cap">${ht.caption}</p>`,j.addEventListener("click",()=>e.photo?.(V)),o.appendChild(j)});const a=n("#gift-row");r.gifts.forEach((ht,V)=>{const j=document.createElement("button");j.className="gift-btn",j.type="button",j.dataset.gift=String(V),j.innerHTML=`
      <span class="g-num">${ht.num}</span>
      <span class="g-title">${ht.title}</span>
      <span class="g-hint">${ht.hint}</span>`,j.addEventListener("click",()=>e.gift?.(V)),a.appendChild(j)});const l=n("#focus"),c=n(".f-kicker"),u=n(".f-title"),h=n(".f-sub"),d=n(".f-count"),f=n(".focus-nav");let g=null;function _({kicker:ht,title:V,sub:j,count:mt,nav:lt=!1,delay:Dt=1.05}){c.textContent=ht||"",u.textContent=V||"",h.textContent=j||"",d.textContent=mt||"",f.classList.toggle("show",!!lt),l.classList.add("show"),l.setAttribute("aria-hidden","false"),g?.kill();const Rt=[c,u,h].filter(Nt=>Nt.textContent.trim());pe.set(Rt,{opacity:0,y:12}),g=pe.timeline({delay:Dt}),Rt.forEach((Nt,kt)=>{g.to(Nt,{opacity:1,y:0,duration:.5,ease:"power2.out"},kt*.09)}),lt&&g.fromTo(f,{opacity:0},{opacity:1,duration:.4},.2)}function p(){g?.kill(),pe.to([c,u,h],{opacity:0,y:8,duration:.22,ease:"power2.in"})}function m(){g?.kill(),pe.to([c,u,h],{opacity:0,y:8,duration:.2}),l.classList.remove("show"),l.setAttribute("aria-hidden","true"),f.classList.remove("show")}function y(ht){document.body.classList.toggle("focusing",!!ht)}n(".f-close").addEventListener("click",()=>e.close?.()),n(".f-prev").addEventListener("click",()=>e.switch?.(-1)),n(".f-next").addEventListener("click",()=>e.switch?.(1));const x=n("#letter-panel"),M=n(".lp-to span"),C=n(".lp-to b"),A=n(".lp-body"),b=n(".lp-sign");function P({to:ht,name:V,body:j,sign:mt}){M.textContent=ht||"To:",C.textContent=V||"",A.textContent=j||"",b.textContent=mt||"",x.classList.add("open"),x.setAttribute("aria-hidden","false")}function O(){x.classList.remove("open"),x.setAttribute("aria-hidden","true")}n(".lp-close").addEventListener("click",()=>e.close?.());const v=n("#flat-photo"),w=n(".flat-photo img"),D=n(".fp-title"),U=n(".fp-sub");function H(ht){const V=r.photos[ht];V&&(w.src=V.src,w.alt=V.alt,D.textContent=V.caption,U.textContent="",v.classList.add("open"),v.setAttribute("aria-hidden","false"),document.documentElement.classList.add("locked"))}function $(){v.classList.remove("open"),v.setAttribute("aria-hidden","true"),document.documentElement.classList.remove("locked")}n(".fp-close").addEventListener("click",()=>e.close?.());const G=n("#toast");let Y=null;function W(ht,V=2200){G.textContent=ht,G.classList.add("show"),clearTimeout(Y),Y=setTimeout(()=>G.classList.remove("show"),V)}const at=n("#btn-sound");at.addEventListener("click",()=>{const ht=t.toggle();at.setAttribute("aria-pressed",String(ht)),at.setAttribute("aria-label",ht?"关闭声音":"开启声音"),W(ht?"声音已开启":"声音已关闭",1500)}),n("#btn-save").addEventListener("click",()=>e.save?.()),n("#btn-save2").addEventListener("click",()=>e.save?.()),n(".brand").addEventListener("click",ht=>{ht.preventDefault(),!e.close?.()&&window.scrollTo({top:0,behavior:"smooth"})}),n("#btn-letter").addEventListener("click",()=>e.letter?.()),n("#btn-replay").addEventListener("click",()=>e.replay?.()),i(".dock-btn").forEach(ht=>{ht.dataset.state&&ht.addEventListener("click",()=>{i(".dock-btn[data-state]").forEach(V=>V.classList.toggle("is-on",V===ht)),e.state?.(ht.dataset.state),t.sfxTap()}),ht.dataset.zoom&&ht.addEventListener("click",()=>e.zoom?.(ht.dataset.zoom==="in"?.86:1.16))});let L=0,ut=0,Gt=!1;return document.addEventListener("pointerdown",ht=>{ht.pointerType==="touch"&&document.body.classList.contains("focusing")&&(Gt=!0,L=ht.clientX,ut=ht.clientY)},{passive:!0}),document.addEventListener("pointerup",ht=>{if(!Gt)return;Gt=!1;const V=ht.clientX-L,j=ht.clientY-ut;Math.abs(V)>54&&Math.abs(V)>Math.abs(j)*1.4&&e.swipe?.(V)},{passive:!0}),{showFocus:_,hideFocus:m,hideFocusText:p,setFocusing:y,openLetter:P,closeLetter:O,showFlatPhoto:H,hideFlatPhoto:$,toast:W,setGiftOpened(ht){const V=a.querySelector(`[data-gift="${ht}"]`);V&&V.classList.add("is-opened")},setLoaderDone(){n("#loader")?.classList.add("is-done")},showExplore(ht){document.querySelector(".explore-hint")?.classList.toggle("show",!!ht)},showSkip(ht){n("#skip")?.classList.toggle("show",ht)},isModalOpen(){return x.classList.contains("open")}}}const Mb=38,Hh=Math.tan(Mb*Math.PI/360);function yb(r){const t={w:1,h:1,aspect:1,top:0,bottom:0,hud:0};function e(){const i=r.getBoundingClientRect();t.w=Math.max(1,Math.round(i.width)),t.h=Math.max(1,Math.round(i.height)),t.aspect=t.w/t.h;const s=t.h<560,o=matchMedia("(hover: none)").matches;return t.top=s?58:o?70:82,t.bottom=s?52:o?96:104,t.hud=t.aspect>1.15?0:150,t.usable=Math.max(.5,(t.h-t.top-t.bottom)/t.h),t}e();let n=null;return window.ResizeObserver?(n=new ResizeObserver(e),n.observe(r)):window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,180)),t.read=e,t.dispose=()=>{n&&n.disconnect(),window.removeEventListener("resize",e)},t}function Sb(r,t,e,n=1.12,i){const s=Math.max(.42,r.usable??.8),o=Math.max(r.aspect||1,.3),a=t/s/(2*Hh),l=e/(2*Hh*o),c=o>2.1?1.05:1;return Math.max(a,l)*n*c}function wb(r,t,e){const n=r.h||window.innerHeight;return e*2*t*Hh/n}const bb=Math.PI/180;class Tb{constructor({camera:t,world:e,rig:n,ui:i,audio:s,tree:o,gifts:a,envelope:l,recipient:c,view:u}){this.camera=t,this.world=e,this.rig=n,this.ui=i,this.audio=s,this.tree=o,this.gifts=a,this.envelope=l,this.recipient=c,this.view=u||{aspect:1,h:1,usable:.8,hud:0},this.mode="IDLE",this.index=-1,this.tl=null,this.snapshot=null,this._target=null,this._tmp=new I,this._tmpQ=new cs,this._right=new I,this._token=0,this._onKey=h=>{this.active&&(h.key==="Escape"&&this.close(),this.photoMode&&(h.key==="ArrowRight"&&this.switchPhoto(1),h.key==="ArrowLeft"&&this.switchPhoto(-1)))},window.addEventListener("keydown",this._onKey)}get active(){return this.mode!=="IDLE"}get photoMode(){return this.mode==="FOCUSING_PHOTO"||this.mode==="PHOTO_FOCUSED"}get giftMode(){return this.mode==="OPENING_GIFT"||this.mode==="GIFT_REVEALED"}_killTl(){this.tl&&(this.tl.kill(),this.tl=null)}_frameDistance(t,e,n,i){const s=Math.tan(this.camera.fov*bb/2),o=Math.max(this.view.aspect||this.camera.aspect,.34),a=Math.max(.5,this.view.usable||.8),l=t/(n*a)/(2*s),c=e/i/(2*s*o);return Math.max(l,c)}_fill(){return(this.view.aspect||this.camera.aspect)>1.15?{h:.56,w:.78}:{h:.58,w:.86}}_dirOf(t){const e=t.clone();return e.y+=.1,e.x+=.05,e.normalize()}_hudShift(t){return!((this.view.aspect||1)<1.15)||!this.view.hud?0:wb(this.view,t,this.view.hud*.42)}_maskFor(t,e){const n=this.world.focusPass;if(!n)return;this.camera.updateMatrixWorld(),this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert();const i=this._tmp.copy(t).project(this.camera);this._right.set(1,0,0).applyQuaternion(this.camera.quaternion).multiplyScalar(e*1.1);const s=t.clone().add(this._right).project(this.camera),o=Math.hypot((s.x-i.x)/2,(s.y-i.y)/2);n.uniforms.uCenter.value.set((i.x+1)/2,(i.y+1)/2),n.uniforms.uRadius.value=Math.max(.11,o*1.55)}updateMask(){this._target&&this._maskFor(this._target.pos,this._target.r)}_travel(t,e,n,i,s,o){const a=this._dirOf(e),l=t.clone(),c=l.clone().add(a.multiplyScalar(n)),u=this.camera.position.clone(),h=this.rig.target.clone(),d=u.clone().lerp(c,.5),f=Math.hypot(d.x,d.z)||1,g=Math.min(1.8,f*.14+.55);d.x+=d.x/f*g,d.z+=d.z/f*g;const _=new Tm([u,d,c],!1,"catmullrom",.35),p=new Rm(h.clone(),h.clone().lerp(l,.55),l.clone());this.rig.setOverride(!0),this.rig.enabled=!1;const m={v:0};return pe.to(m,{v:1,duration:i,ease:s,overwrite:!0,onUpdate:()=>{const x=_.getPoint(m.v),M=p.getPoint(m.v);this.camera.position.copy(x),this.camera.lookAt(M),this.rig.target.copy(M),this._maskFor(M,this._target?this._target.r:1)},onComplete:()=>{this.rig.syncTo(c,l),this.rig.setOverride(!1),o?.()}})}_beginFocus(){this.snapshot||(this.snapshot={...this.rig.g}),document.body.classList.add("focusing"),document.documentElement.classList.add("locked"),this.world.focusPass.enabled=!0,this.ui.setFocusing(!0)}_endFocus(){this.rig.enabled=!0,this.rig.setOverride(!1),document.body.classList.remove("focusing"),document.documentElement.classList.remove("locked"),this.ui.setFocusing(!1)}focusPhoto(t){const e=this.tree.photoPendants[t];if(!e||this.photoMode&&this.index===t)return;const n=this.active;this._beginFocus(),this._killTl(),this.index=t,this.mode="FOCUSING_PHOTO",e.pivot.updateWorldMatrix(!0,!1);const i=new I;e.face.getWorldPosition(i),e.face.getWorldQuaternion(this._tmpQ);const s=new I(0,0,1).applyQuaternion(this._tmpQ),o=this._fill(),a=this._frameDistance(e.radius*2.1,e.radius*2.1,o.h,o.w);i.y-=this._hudShift(a),this._target={pos:i.clone(),r:e.radius*1.05},this.tree.freezePendant(t),n||pe.to(this.world.focusPass.uniforms.uAmount,{value:1,duration:.8,ease:"power2.inOut",overwrite:!0});const l=this._travel(i,s,a,n?.95:1.3,"power3.inOut",()=>{this.mode="PHOTO_FOCUSED"});this.tl=l,n&&this.ui.hideFocusText(),this.audio.sfxTap(),this.ui.showFocus({kicker:"LITTLE MOMENTS",title:this.recipient.photos[t].caption,sub:"",count:`${String(t+1).padStart(2,"0")} / ${String(this.recipient.photos.length).padStart(2,"0")}`,nav:!0,delay:n?.5:1.1})}switchPhoto(t){if(!this.photoMode)return;const e=this.recipient.photos.length;this.focusPhoto((this.index+t+e)%e)}swipe(t){this.photoMode&&(Math.abs(t)<54||this.switchPhoto(t<0?1:-1))}giftList(){return this.gifts.gifts.filter(t=>t.open)}focusGift(t){const e=this.giftList(),n=e[t];if(!n||this.giftMode&&this.index===t)return;const i=this.active;this._beginFocus(),this._killTl(),this.index=t,this.mode="OPENING_GIFT",this.tree.freezePendant(-1),n.group.updateWorldMatrix(!0,!1);const s=new I;n.group.getWorldPosition(s),n.group.getWorldQuaternion(this._tmpQ);const o=new I(0,0,1).applyQuaternion(this._tmpQ);s.y+=n.height*.66;const a=this._fill(),l=this._frameDistance(2.35,1.85,a.h,a.w);s.y-=this._hudShift(l),this._target={pos:s.clone().add(new I(0,.3,0)),r:1.25},i||pe.to(this.world.focusPass.uniforms.uAmount,{value:1,duration:.85,ease:"power2.inOut",overwrite:!0});const c=this.gifts.play(t);c?(this.audio.sfxGift(),n.contentType==="bell"&&setTimeout(()=>this.audio.sfxBell(),950)):this.audio.sfxTap();const u=this._travel(s,o,l,i?1:1.4,"power3.inOut",()=>{this.mode="GIFT_REVEALED"});this.tl=u,i&&this.ui.hideFocusText();const h=this.recipient.gifts[t];this.ui.showFocus({kicker:h.num,title:h.title,sub:h.body,count:`${String(t+1).padStart(2,"0")} / ${String(e.length).padStart(2,"0")}`,nav:!0,delay:c?i?1.55:1.9:.7})}switchGift(t){if(!this.giftMode)return;const e=this.giftList().length;this.focusGift((this.index+t+e)%e)}async focusLetter(){if(this.mode==="OPENING_LETTER")return;const t=this.active;this._beginFocus(),this._killTl(),this.mode="OPENING_LETTER";const e=this._token=(this._token||0)+1;this.ui.hideFocusText(),this.tree.freezePendant(-1);const n=this.envelope.group,i=new I;n.getWorldPosition(i),n.getWorldQuaternion(this._tmpQ);const s=new I(0,0,1).applyQuaternion(this._tmpQ),o=this._fill(),a=this._frameDistance(2.3,3.2,Math.min(.72,o.h+.12),Math.min(.9,o.w+.06));if(this._target={pos:i.clone(),r:1.3},t||pe.to(this.world.focusPass.uniforms.uAmount,{value:1,duration:.75,ease:"power2.inOut",overwrite:!0}),this.audio.sfxLetter(),await new Promise(g=>{this.tl=this._travel(i,s,a,t?.9:1.15,"power3.inOut",g)}),this._token!==e||(await this.envelope.open(),this._token!==e))return;const c=this.envelope.getSheetWorld().clone(),u=this.envelope.sheetSize,h=this._frameDistance(u.h*1.05,u.w*1.05,.62,.82);if(this._target={pos:c.clone(),r:u.h*.55},await new Promise(g=>{this.tl=this._travel(c,s,h,.9,"power3.inOut",g)}),this._token!==e)return;this.mode="LETTER_REVEALED";const f=this.recipient.letter;this.ui.openLetter({to:f.to,name:f.greeting,body:f.paragraphs.join(`
`)+`

`+f.closing,sign:f.sign})}close(){if(!this.active)return!1;if(this._killTl(),this._token=(this._token||0)+1,this.mode="RETURNING",this.ui.hideFocus(),this.ui.closeLetter(),this.tree.freezePendant(-1),this.world.focusPass){const n=this.world.focusPass;pe.to(n.uniforms.uAmount,{value:0,duration:.55,ease:"power2.inOut",overwrite:!0,onComplete:()=>{n.enabled=!1}})}this.rig.setOverride(!1),this.rig.syncTo(this.camera.position.clone(),this.rig.target.clone()),this.rig.enabled=!0;const t=this.snapshot||this.rig.g,e=this.rig.setPreset(t,1.05,"power2.inOut");return this._endFocus(),this.index=-1,this._target=null,e.eventCallback("onComplete",()=>{this.mode==="RETURNING"&&(this.mode="IDLE",this.snapshot=null)}),!0}dispose(){window.removeEventListener("keydown",this._onKey),this._killTl()}}const oi="./assets/recipient",ks={name:"何蕊棋",shortName:"蕊棋",sender:"Linux",title:"A Christmas Gift Made Just for You.",subtitle:"A Little Wonder in Winter.",motto:"圣诞清欢 · 顺问冬安",photos:[{id:"p1",src:`${oi}/photos/p1.webp`,thumb:`${oi}/thumbnails/p1.webp`,ornament:`${oi}/ornaments/p1.webp`,caption:"夜色很好 你也是",note:"夜里的光 都偏暖一点",alt:"夜景里的照片"},{id:"p2",src:`${oi}/photos/p2.webp`,thumb:`${oi}/thumbnails/p2.webp`,ornament:`${oi}/ornaments/p2.webp`,caption:"安静 也有光",note:"蓝色也很衬你",alt:"蓝色灯光下的照片"},{id:"p3",src:`${oi}/photos/p3.webp`,thumb:`${oi}/thumbnails/p3.webp`,ornament:`${oi}/ornaments/p3.webp`,caption:"留一点孩子气",note:"认真的时候最可爱",alt:"操场上的照片"},{id:"p4",src:`${oi}/photos/p4.webp`,thumb:`${oi}/thumbnails/p4.webp`,ornament:`${oi}/ornaments/p4.webp`,caption:"笑一下 世界就亮",note:"会笑的人 运气一向不差",alt:"餐厅里的照片"}],gifts:[{id:"g1",num:"GIFT 01",title:"圣诞清欢",hint:"一句话",content:"card",body:"愿你一直保留心里的光",sign:""},{id:"g2",num:"GIFT 02",title:"星夜安暖",hint:"一句祝愿",content:"star",body:`愿每一个值得期待的日子
都如约而至`,sign:""},{id:"g3",num:"GIFT 03",title:"诞愿顺遂",hint:"一份心意",content:"photo",body:`愿你的冬天有温暖
往后的日子有惊喜`,sign:""}],letter:{kicker:"A LETTER FOR YOU",title:"写给你的信",to:"To:",greeting:"何蕊棋",paragraphs:["冬天来得很轻，像雪落在肩上。","写这封信的时候，窗外刚好有风。","","不祝你大富大贵，太吵了。","只愿今年剩下的日子——","你睡得安稳，醒得从容；","喜欢的事，慢慢做，也做得成；","难过的时刻，有人接得住。","","要一直亮着，哪怕只是一点点光。"],closing:"圣诞清欢，顺问冬安。",sign:"Linux"},closing:{line1:"Merry Christmas, 蕊棋",line2:"May every little moment bring you happiness.",zh:"雪落安暖 顺问冬安",made:"Made with love, just for you.",sign:"— Linux"}};pe.registerPlugin(ce);const bu=matchMedia("(prefers-reduced-motion: reduce)").matches,sg=new URLSearchParams(location.search),Eb=sg.has("nogl");function Ab(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}function Cb(){const r=document.createElement("canvas");r.width=256,r.height=32;const t=r.getContext("2d"),e=t.createLinearGradient(0,16,256,16);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,244,224,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,4,256,24);const n=new Ar(r);return n.colorSpace=hn,n}function zp(){const r=new vb,t={},e=xb({recipient:ks,audio:r,actions:{photo:s=>t.photo?.(s),gift:s=>t.gift?.(s),letter:()=>t.letter?.(),close:()=>t.close?.(),switch:s=>t.switch?.(s),swipe:s=>t.swipe?.(s),replay:()=>t.replay?.(),state:s=>t.state?.(s),zoom:s=>t.zoom?.(s),save:()=>t.save?.()}});function n(s=!1){document.body.classList.add("degraded");try{const a=new URL("./assets/recipient/poster.svg",document.baseURI).href;document.documentElement.style.setProperty("--poster-url",`url("${a}")`)}catch{}const o=document.getElementById("gl");o&&(o.style.display="none"),e.setLoaderDone(),e.showSkip(!1),document.querySelectorAll("[data-zoom], #btn-save, #btn-save2").forEach(a=>{a.setAttribute("aria-disabled","true")}),Object.assign(t,{photo(a){e.showFlatPhoto(a),r.sfxTap()},gift(a){const l=ks.gifts[a];l&&(e.setFocusing(!0),document.documentElement.classList.add("locked"),e.showFocus({kicker:l.num,title:l.title,sub:l.body,nav:!1,delay:.15}),e.setGiftOpened(a),r.sfxGift())},letter(){const a=ks.letter;e.closeLetter(),e.openLetter({to:a.to,name:a.greeting,body:a.paragraphs.join(`
`)+`

`+a.closing,sign:a.sign}),r.sfxLetter()},close(){e.hideFocus(),e.closeLetter(),e.hideFlatPhoto(),e.setFocusing(!1),document.documentElement.classList.remove("locked")},switch(){},swipe(){},replay(){window.scrollTo({top:0,behavior:"smooth"}),t.close()},state(){e.toast("轻量模式 · 已关闭粒子效果",2e3)},zoom(){},save(){e.toast("轻量模式暂不支持保存画面",2200)}}),s&&e.toast("渲染中断 · 已切换到轻量模式",3200)}if(Eb||!Ab()){n(!1);return}try{i()}catch(s){console.error(s),n(!1)}function i(){const s=kw(),o=document.getElementById("gl"),a=yb(o),l=Xw(o,s),{scene:c,camera:u}=l,h=new Um,d=ab({quality:s,manager:h,photos:ks.photos});c.add(d.group);const f=fb({quality:s,manager:h,photos:ks.photos});c.add(f.group);const g=pb({manager:h});c.add(g.group),g.group.traverse(T=>{T.userData.pick={type:"letter"}});const _=mb({count:s.snow});c.add(_.points),c.add(gb().group);const p=eb({count:s.dust});c.add(p.points);const m=jw({count:s.particles});c.add(m.points),d.starMesh.userData.pick={type:"star"};const y=new Pl(new Zo({map:Cb(),transparent:!0,blending:Jn,depthWrite:!1,opacity:0}));y.scale.set(9,.5,1),c.add(y);const x=new _b(u,o),M=(T,S,F=1.12)=>Sb(a,S,T,F),C={hero:()=>({theta:.02,phi:1.31,radius:M(7.6,11.4),ty:.7}),explore:()=>({theta:.42,phi:1.25,radius:M(7.2,10.8),ty:.75}),moments:()=>({theta:-.24,phi:1.2,radius:M(6.4,9.8),ty:1}),gifts:()=>({theta:.1,phi:1.47,radius:M(10.5,5.4),ty:-3}),letter:()=>({theta:-.22,phi:1.44,radius:M(3.4,2.6,1.05),tx:ua.x,ty:ua.y,tz:ua.z}),finale:()=>({theta:.04,phi:1.3,radius:M(7.8,11.6),ty:.65})},A=document.querySelector(".panel-hero"),b=T=>A.classList.toggle("veiled",!!T),P=M(7.6,11.4)*1.62;Object.assign(x.g,{theta:-.46,phi:1.08,radius:P,ty:2.2}),Object.assign(x.cur,x.g);let O="hero",v=!1,w=!1;const D=new Tb({camera:u,world:l,rig:x,ui:e,audio:r,tree:d,gifts:f,envelope:g,recipient:ks,view:a}),U={prog:{v:0},star:{v:0},rev:{v:-5.4},wave:{v:0},cas:{v:0},orn:{v:0},ph:{v:0},env:{v:0}};let H=null;function $(){Object.assign(U.prog,{v:0}),Object.assign(U.star,{v:0}),Object.assign(U.rev,{v:-5.4}),Object.assign(U.wave,{v:0}),Object.assign(U.cas,{v:0}),Object.assign(U.orn,{v:0}),Object.assign(U.ph,{v:0}),Object.assign(U.env,{v:0}),m.setProgress(0),m.uniforms.uWave.value=0,m.setBurst(0),d.setReveal(-5.4),d.setCascade(0),d.popOrnaments(0),d.showPhotos(0),d.igniteStar(0),d.starGlow.material.opacity=0,d.starLight.intensity=0,f.reset(),g.reset(),Object.assign(x.g,{theta:-.46,phi:1.08,radius:P,ty:2.2,tx:0,tz:0}),Object.assign(x.cur,x.g)}function G(){v=!1,b(!1),e.showExplore(!1);const T=C.hero(),S=pe.timeline({onComplete:()=>{v=!0,e.showSkip(!1)}});return H=S,S.to(x.g,{radius:T.radius,phi:T.phi,theta:T.theta,ty:T.ty,duration:9.2,ease:"power2.inOut"},0),S.to(U.prog,{v:1,duration:6,ease:"none",onUpdate:()=>m.setProgress(U.prog.v)},.95),S.to(U.star,{v:1,duration:1.15,ease:"power2.out",onUpdate:()=>d.igniteStar(U.star.v)},6.55),S.to(U.rev,{v:5.6,duration:3.7,ease:"power1.inOut",onUpdate:()=>d.setReveal(U.rev.v)},6.75),S.to(U.wave,{v:1,duration:2.1,ease:"power1.out",onUpdate:()=>m.uniforms.uWave.value=U.wave.v},6.95),S.to(U.cas,{v:1,duration:2,ease:"power1.inOut",onUpdate:()=>d.setCascade(U.cas.v)},7.05),S.to(U.orn,{v:1,duration:1.5,ease:"power2.out",onUpdate:()=>d.popOrnaments(U.orn.v)},7.35),S.to(U.ph,{v:1,duration:1.7,ease:"power2.out",onUpdate:()=>d.showPhotos(U.ph.v)},7.55),S.to(U.env,{v:1,duration:1.5,ease:"power2.out",onUpdate:()=>g.appear(U.env.v)},7.9),S.call(()=>{r.sfxChime(),b(!0),e.showExplore(!0)},null,9),e.showSkip(!0),S}function Y(){H&&(H.progress(1),v=!0,e.showSkip(!1))}document.getElementById("skip").addEventListener("click",Y);function W(T){pe.to(m.uniforms.uBurst,{value:T==="scatter"?1:0,duration:T==="scatter"?2.4:2.1,ease:"power2.inOut"}),e.toast(T==="scatter"?"SCATTER · 让粒子散开":"TREE · 回到圣诞树",1800)}function at(){r.sfxStar(),pe.fromTo(m.uniforms.uWave,{value:0},{value:1,duration:2,ease:"power1.out"}),pe.fromTo(d.starGlow.scale,{x:3,y:3,z:3},{x:7.4,y:7.4,z:7.4,duration:1.6,ease:"power2.out",yoyo:!0,repeat:1}),pe.fromTo(d.starLight,{intensity:9},{intensity:24,duration:.5,yoyo:!0,repeat:1,ease:"power2.out"}),y.position.set(-16,11,-22),pe.set(y.material,{opacity:0}),pe.timeline().to(y.material,{opacity:.9,duration:.18},.35).to(y.position,{x:14,y:2.5,duration:1.35,ease:"power1.in"},.35).to(y.material,{opacity:0,duration:.5},1.3)}function L(){try{const T=l.capture(),S=document.createElement("a");S.href=T,S.download=`the-gift-tree-${Date.now()}.png`,document.body.appendChild(S),S.click(),S.remove(),e.toast("已保存这一刻"),r.sfxTap()}catch{e.toast("这个浏览器暂不支持保存")}}const ut=new XS,Gt=new st,ht=[d.starMesh,g.group];d.photoPendants.forEach(T=>{T.face.traverse(S=>{S.isMesh&&ht.push(S)})}),f.gifts.forEach(T=>{T.open&&T.group.traverse(S=>S.userData.pick&&ht.push(S))});function V(T,S){const F=o.getBoundingClientRect();if(!F.width||!F.height)return null;Gt.set((T-F.left)/F.width*2-1,-((S-F.top)/F.height)*2+1),ut.setFromCamera(Gt,u);const Z=ut.intersectObjects(ht,!0);if(!Z.length)return null;let tt=Z[0].object;for(;tt;){if(tt.userData&&tt.userData.pick)return tt.userData.pick;tt=tt.parent}return null}let j=null;o.addEventListener("pointerdown",T=>{j={x:T.clientX,y:T.clientY}}),o.addEventListener("pointerup",T=>{const S=j;if(j=null,!S||!v||D.active||e.isModalOpen()||Math.hypot(T.clientX-S.x,T.clientY-S.y)>7)return;const F=V(T.clientX,T.clientY);F&&(F.type==="photo"?t.photo(F.index):F.type==="gift"?t.gift(F.index):F.type==="star"?at():F.type==="letter"&&t.letter())});let mt=null;o.addEventListener("pointermove",T=>{if(T.pointerType==="mouse"){if(!v||D.active){d.setHover(-1),o.style.cursor="";return}mt={x:T.clientX,y:T.clientY}}});function lt(){if(requestAnimationFrame(lt),!mt)return;const{x:T,y:S}=mt;mt=null;const F=V(T,S),Z=F&&F.type==="photo",tt=F&&F.type==="gift";d.setHover(Z?F.index:-1),o.style.cursor=Z||tt||F&&(F.type==="star"||F.type==="letter")?"pointer":""}function Dt(T){!C[T]||T===O||D.active||(O=T,x.setPreset(C[T](),1.6))}[...document.querySelectorAll(".panel")].forEach(T=>{const S=T.dataset.cam;ce.create({trigger:T,start:"top 55%",end:"bottom 45%",onToggle:F=>{F.isActive&&v&&!D.active&&!e.isModalOpen()&&Dt(S)}})}),window.addEventListener("scroll",()=>{!v&&window.scrollY>140&&Y()},{passive:!0});const Rt=new Om;let Nt=0;function kt(){if(w)return;requestAnimationFrame(kt);const T=Math.min(Rt.getDelta(),.05);if(document.hidden)return;Nt+=T,x.update(T),D.active&&D.updateMask(),l.warmCore&&(l.warmCore.intensity=16+Math.sin(Nt*.62)*1.1),l.giftPool&&(l.giftPool.intensity=6+Math.sin(Nt*.45+1.3)*.5);const S=D.active?.42:.85,F=_.uniforms.uOpacity;F.value+=(S-F.value)*Math.min(1,T*1.6),m.update(Nt),p.update(Nt),d.update(Nt,T),f.update(Nt,T),g.update(Nt),_.update(Nt),l.render()}function Q(){if(D.close(),pe.killTweensOf([m.uniforms.uBurst,m.uniforms.uWave,d.starGlow.scale,d.starLight]),window.scrollTo({top:0,behavior:bu?"auto":"smooth"}),O="hero",$(),bu){R();return}G()}function R(){m.setProgress(1),d.igniteStar(1),d.setReveal(5.6),d.setCascade(1),d.popOrnaments(1),d.showPhotos(1),g.appear(1);const T=C.hero();Object.assign(x.g,{radius:T.radius,phi:T.phi,theta:T.theta,ty:T.ty}),Object.assign(x.cur,x.g),v=!0,e.showSkip(!1)}let ot=null,ct=window.innerWidth,it=window.innerHeight;window.addEventListener("resize",()=>{clearTimeout(ot),ot=setTimeout(()=>{const T=window.innerWidth,S=window.innerHeight,F=Math.abs(T-ct)<2&&Math.abs(S-it)<150;if(ct=T,it=S,a.read(),l.resize(),!F&&(ce.refresh(),!D.active)){const Z=C[O]?C[O]():null;Z&&x.setPreset(Z,.5,"power2.out")}},140)});let N=null;o.addEventListener("webglcontextlost",T=>{T.preventDefault(),w=!0,e.toast("渲染中断 · 正在恢复…",2400),clearTimeout(N),N=setTimeout(()=>n(!0),2600)}),o.addEventListener("webglcontextrestored",()=>{clearTimeout(N),!(!w||document.body.classList.contains("degraded"))&&(w=!1,Rt.getDelta(),kt(),e.toast("已恢复",1600))}),Object.assign(t,{photo:T=>{e.showExplore(!1),D.focusPhoto(T)},gift:T=>{e.showExplore(!1),D.focusGift(T)},letter:()=>{e.showExplore(!1),D.focusLetter()},close:()=>D.active?(D.close(),!0):!1,switch:T=>D.photoMode?D.switchPhoto(T):D.switchGift(T),swipe:T=>D.swipe(T),replay:Q,state:W,zoom:T=>x.zoomBy(T),save:L}),sg.has("dev")&&(window.__app={world:l,rig:x,tree:d,particles:m,gifts:f,envelope:g,ui:e,focus:D,scene:c});let At=!1;const gt=()=>{At||(At=!0,e.setLoaderDone(),setTimeout(()=>{$(),bu?R():G(),kt(),lt()},420))};return h.onLoad=()=>setTimeout(gt,260),h.onError=T=>console.warn("asset failed",T),setTimeout(gt,7e3),l}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",zp):zp();
