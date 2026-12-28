"use strict";(()=>{var Vr=class{elapsed=0;frames=0;late=0;stable=0;cooldown=0;reset(){this.frames=this.elapsed=this.late=this.stable=0}sample(e,t,i,n=e){if(e>500||e<=0)return this.reset(),t;if(this.elapsed+=Math.min(e,80),this.frames++,(e>24||n>26)&&this.late++,this.elapsed<1100)return t;let r=1e3*this.frames/this.elapsed,d=this.late/this.frames;if(this.frames=this.elapsed=this.late=0,this.cooldown=Math.max(0,this.cooldown-1),r<55||d>.055){if(this.stable=0,!this.cooldown)return this.cooldown=2,Math.max(.6,t-(r<42?.16:.085))}else if(r>=58&&d<.025&&i&&t<1){if(++this.stable>=14)return this.stable=0,Math.min(1,t+.065)}else this.stable=0;return t}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Dl=0,hc=1,Pl=2;var or=1,bl=2,pn=3,oa=0,ti=1,Ct=2,Ra=0,mn=1,kt=2,lc=3,fc=4,$l=5;var Ea=100,Al=101,Ll=102,Il=103,Hl=104,Ml=200,Tl=201,Bl=202,Rl=203,uc=204,pc=205,El=206,Ul=207,Cl=208,Sl=209,Fl=210,gl=211,Jl=212,xl=213,Xl=214,Md=0,Td=1,Bd=2,tn=3,Rd=4,Ed=5,Ud=6,Cd=7,mc=0,Ql=1,yl=2,L0=0,Dc=1,Pc=2,bc=3,$c=4,Ac=5,Lc=6,Ic=7;var Hc=300,v0=301,ca=302,cr=303,hr=304,an=1e3,P0=1001,Sd=1002,Lt=1003,ns=1004;var Mc=1005;var xt=1006,vl=1007;var Y0=1008;var Di=1009,Tc=1010,Bc=1011,Dn=1012,rs=1013,Ci=1014,Si=1015,Fi=1016,ds=1017,ss=1018,Ua=1020,Rc=35902,Ec=35899,Uc=1021,Cc=1022,gi=1023,b0=1026,I0=1027,os=1028,cs=1029,ha=1030,hs=1031;var ls=1033,lr=33776,fr=33777,ur=33778,pr=33779,fs=35840,us=35841,ps=35842,ms=35843,Ds=36196,Ps=37492,bs=37496,$s=37488,As=37489,mr=37490,Ls=37491,Is=37808,Hs=37809,Ms=37810,Ts=37811,Bs=37812,Rs=37813,Es=37814,Us=37815,Cs=37816,Ss=37817,Fs=37818,gs=37819,Js=37820,xs=37821,Xs=36492,Qs=36494,ys=36495,vs=36283,Ys=36284,Dr=36285,Ns=36286;var jn=2300,Fd=2301,Ld=2302,ac=2303,nc=2400,rc=2401,dc=2402;var Yl=3200;var Sc=0,Nl=1,N0="",Ei="srgb",Vn="srgb-linear",Zn="linear",ft="srgb";var Id=7680;var kl=519,jl=512,Vl=513,Zl=514,Fc=515,Kl=516,wl=517,gc=518,Jc=519,_l=35044;var xc="300 es",wi=2e3,Kn=2001;function Su(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}var Fu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fu.Float16Array=Float16Array);function gu(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function nn(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ol(){let a=nn("canvas");return a.style.display="block",a}var xh={},rn=null;function Xc(...a){let e="THREE."+a.shift();rn?rn("log",e,...a):console.log(e,...a)}function ql(a){let e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function xe(...a){a=ql(a);let e="THREE."+a.shift();if(rn)rn("warn",e,...a);else{let t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function ve(...a){a=ql(a);let e="THREE."+a.shift();if(rn)rn("error",e,...a);else{let t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function d0(...a){let e=a.join(" ");e in xh||(xh[e]=!0,xe(...a))}function Gl(a,e,t){return new Promise(function(i,n){function r(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zl={[Md]:Md,[Bd]:Ud,[Rd]:Rd,[tn]:Ed,[Td]:Td,[Ud]:Bd,[Cd]:Cd,[Ed]:tn},$0=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,d=n.length;r<d;r++)n[r].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,gd=180/Math.PI;function Pr(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[a&255]+ni[a>>8&255]+ni[a>>16&255]+ni[a>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function it(a,e,t){return Math.max(e,Math.min(t,a))}function Ju(a,e){return(a%e+e)%e}function So(a,e,t){return(1-t)*a+t*e}function ks(a){return Math.pow(2,Math.floor(Math.log2(a)))}function Qc(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xu(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/t,-1)}function Xu(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*t)}var Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,d=this.y-e.y;return this.x=r*i-d*n+e.x,this.y=r*n+d*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},A0=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,d,s){let o=i[n+0],c=i[n+1],h=i[n+2],l=i[n+3],f=r[d+0],u=r[d+1],m=r[d+2],b=r[d+3];if(l!==b||o!==f||c!==u||h!==m){let p=o*f+c*u+h*m+l*b;p<0&&(f=-f,u=-u,m=-m,b=-b,p=-p);let D=1-s;if(p<.9995){let $=Math.acos(p),I=Math.sin($);D=Math.sin(D*$)/I,s=Math.sin(s*$)/I,o=o*D+f*s,c=c*D+u*s,h=h*D+m*s,l=l*D+b*s}else{o=o*D+f*s,c=c*D+u*s,h=h*D+m*s,l=l*D+b*s;let $=1/Math.sqrt(o*o+c*c+h*h+l*l);o*=$,c*=$,h*=$,l*=$}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,n,r,d){let s=i[n],o=i[n+1],c=i[n+2],h=i[n+3],l=r[d],f=r[d+1],u=r[d+2],m=r[d+3];return e[t]=s*m+h*l+o*u-c*f,e[t+1]=o*m+h*f+c*l-s*u,e[t+2]=c*m+h*u+s*f-o*l,e[t+3]=h*m-s*l-o*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,d=e._order,s=Math.cos,o=Math.sin,c=s(i/2),h=s(n/2),l=s(r/2),f=o(i/2),u=o(n/2),m=o(r/2);switch(d){case"XYZ":this._x=f*h*l+c*u*m,this._y=c*u*l-f*h*m,this._z=c*h*m+f*u*l,this._w=c*h*l-f*u*m;break;case"YXZ":this._x=f*h*l+c*u*m,this._y=c*u*l-f*h*m,this._z=c*h*m-f*u*l,this._w=c*h*l+f*u*m;break;case"ZXY":this._x=f*h*l-c*u*m,this._y=c*u*l+f*h*m,this._z=c*h*m+f*u*l,this._w=c*h*l-f*u*m;break;case"ZYX":this._x=f*h*l-c*u*m,this._y=c*u*l+f*h*m,this._z=c*h*m-f*u*l,this._w=c*h*l+f*u*m;break;case"YZX":this._x=f*h*l+c*u*m,this._y=c*u*l+f*h*m,this._z=c*h*m-f*u*l,this._w=c*h*l-f*u*m;break;case"XZY":this._x=f*h*l-c*u*m,this._y=c*u*l-f*h*m,this._z=c*h*m+f*u*l,this._w=c*h*l+f*u*m;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],d=t[1],s=t[5],o=t[9],c=t[2],h=t[6],l=t[10],f=i+s+l;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-o)*u,this._y=(r-c)*u,this._z=(d-n)*u}else if(i>s&&i>l){let u=2*Math.sqrt(1+i-s-l);this._w=(h-o)/u,this._x=.25*u,this._y=(n+d)/u,this._z=(r+c)/u}else if(s>l){let u=2*Math.sqrt(1+s-i-l);this._w=(r-c)/u,this._x=(n+d)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+l-i-s);this._w=(d-n)/u,this._x=(r+c)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,d=e._w,s=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+d*s+n*c-r*o,this._y=n*h+d*o+r*s-i*c,this._z=r*h+d*c+i*o-n*s,this._w=d*h-i*s-n*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,d=e._w,s=this.dot(e);s<0&&(i=-i,n=-n,r=-r,d=-d,s=-s);let o=1-t;if(s<.9995){let c=Math.acos(s),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+r*t,this._w=this._w*o+d*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+r*t,this._w=this._w*o+d*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,d=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*d,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*d,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*d,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,d=e.y,s=e.z,o=e.w,c=2*(d*n-s*i),h=2*(s*t-r*n),l=2*(r*i-d*t);return this.x=t+o*c+d*l-s*h,this.y=i+o*h+s*c-r*l,this.z=n+o*l+r*h-d*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,d=t.x,s=t.y,o=t.z;return this.x=n*o-r*s,this.y=r*d-i*o,this.z=i*s-n*d,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fo.copy(this).projectOnVector(e),this.sub(Fo)}reflect(e){return this.sub(Fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new Q,Xh=new A0,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,d,s,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,d,s,o,c)}set(e,t,i,n,r,d,s,o,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=s,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=d,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,d=i[0],s=i[3],o=i[6],c=i[1],h=i[4],l=i[7],f=i[2],u=i[5],m=i[8],b=n[0],p=n[3],D=n[6],$=n[1],I=n[4],L=n[7],M=n[2],A=n[5],P=n[8];return r[0]=d*b+s*$+o*M,r[3]=d*p+s*I+o*A,r[6]=d*D+s*L+o*P,r[1]=c*b+h*$+l*M,r[4]=c*p+h*I+l*A,r[7]=c*D+h*L+l*P,r[2]=f*b+u*$+m*M,r[5]=f*p+u*I+m*A,r[8]=f*D+u*L+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],d=e[4],s=e[5],o=e[6],c=e[7],h=e[8];return t*d*h-t*s*c-i*r*h+i*s*o+n*r*c-n*d*o}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],d=e[4],s=e[5],o=e[6],c=e[7],h=e[8],l=h*d-s*c,f=s*o-h*r,u=c*r-d*o,m=t*l+i*f+n*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=l*b,e[1]=(n*c-h*i)*b,e[2]=(s*i-n*d)*b,e[3]=f*b,e[4]=(h*t-n*o)*b,e[5]=(n*r-s*t)*b,e[6]=u*b,e[7]=(i*o-c*t)*b,e[8]=(d*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,d,s){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*d+c*s)+d+e,-n*c,n*o,-n*(-c*d+o*s)+s+t,0,0,1),this}scale(e,t){return d0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(go.makeScale(e,t)),this}rotate(e){return d0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(go.makeRotation(-e)),this}translate(e,t){return d0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},go=new je,Qh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let a={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(n,r,d){return this.enabled===!1||r===d||!r||!d||(this.spaces[r].transfer===ft&&(n.r=X0(n.r),n.g=X0(n.g),n.b=X0(n.b)),this.spaces[r].primaries!==this.spaces[d].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===ft&&(n.r=en(n.r),n.g=en(n.g),n.b=en(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===N0?Zn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,d){return n.copy(this.spaces[d].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Vn]:{primaries:e,whitePoint:i,transfer:Zn,toXYZ:Qh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Qh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),a}var dt=Qu();function X0(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function en(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var va,Jd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=nn("canvas")),va.width=e.width,va.height=e.height;let n=va.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let d=0;d<r.length;d++)r[d]=X0(r[d]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(X0(t[i]/255)*255):t[i]=X0(t[i]);return{data:t,width:e.width,height:e.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,dn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let d=0,s=n.length;d<s;d++)n[d].isDataTexture?r.push(Jo(n[d].image)):r.push(Jo(n[d]))}else r=Jo(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jo(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Jd.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var vu=0,xo=new Q,si=class a extends $0{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,i=P0,n=P0,r=xt,d=Y0,s=gi,o=Di,c=a.DEFAULT_ANISOTROPY,h=N0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Pr(),this.name="",this.source=new dn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=d,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=o,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){xe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case P0:e.x=e.x<0?0:1;break;case Sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case P0:e.y=e.y<0?0:1;break;case Sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Hc;si.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,d=e.elements;return this.x=d[0]*t+d[4]*i+d[8]*n+d[12]*r,this.y=d[1]*t+d[5]*i+d[9]*n+d[13]*r,this.z=d[2]*t+d[6]*i+d[10]*n+d[14]*r,this.w=d[3]*t+d[7]*i+d[11]*n+d[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,o=e.elements,c=o[0],h=o[4],l=o[8],f=o[1],u=o[5],m=o[9],b=o[2],p=o[6],D=o[10];if(Math.abs(h-f)<.01&&Math.abs(l-b)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(l+b)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+D-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,L=(u+1)/2,M=(D+1)/2,A=(h+f)/4,P=(l+b)/4,H=(m+p)/4;return I>L&&I>M?I<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(I),n=A/i,r=P/i):L>M?L<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(L),i=A/n,r=H/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=P/r,n=H/r),this.set(i,n,r,t),this}let $=Math.sqrt((p-m)*(p-m)+(l-b)*(l-b)+(f-h)*(f-h));return Math.abs($)<.001&&($=1),this.x=(p-m)/$,this.y=(l-b)/$,this.z=(f-h)/$,this.w=Math.acos((c+u+D-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xd=class extends $0{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new si({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,d=this.textures.length;r<d;r++){let s=this.textures[r],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new dn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends xd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wn=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=P0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sn=class extends si{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=P0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class a{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,d,s,o,c,h,l,f,u,m,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,d,s,o,c,h,l,f,u,m,b,p)}set(e,t,i,n,r,d,s,o,c,h,l,f,u,m,b,p){let D=this.elements;return D[0]=e,D[4]=t,D[8]=i,D[12]=n,D[1]=r,D[5]=d,D[9]=s,D[13]=o,D[2]=c,D[6]=h,D[10]=l,D[14]=f,D[3]=u,D[7]=m,D[11]=b,D[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Ya.setFromMatrixColumn(e,0).length(),r=1/Ya.setFromMatrixColumn(e,1).length(),d=1/Ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*d,t[9]=i[9]*d,t[10]=i[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,d=Math.cos(i),s=Math.sin(i),o=Math.cos(n),c=Math.sin(n),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let f=d*h,u=d*l,m=s*h,b=s*l;t[0]=o*h,t[4]=-o*l,t[8]=c,t[1]=u+m*c,t[5]=f-b*c,t[9]=-s*o,t[2]=b-f*c,t[6]=m+u*c,t[10]=d*o}else if(e.order==="YXZ"){let f=o*h,u=o*l,m=c*h,b=c*l;t[0]=f+b*s,t[4]=m*s-u,t[8]=d*c,t[1]=d*l,t[5]=d*h,t[9]=-s,t[2]=u*s-m,t[6]=b+f*s,t[10]=d*o}else if(e.order==="ZXY"){let f=o*h,u=o*l,m=c*h,b=c*l;t[0]=f-b*s,t[4]=-d*l,t[8]=m+u*s,t[1]=u+m*s,t[5]=d*h,t[9]=b-f*s,t[2]=-d*c,t[6]=s,t[10]=d*o}else if(e.order==="ZYX"){let f=d*h,u=d*l,m=s*h,b=s*l;t[0]=o*h,t[4]=m*c-u,t[8]=f*c+b,t[1]=o*l,t[5]=b*c+f,t[9]=u*c-m,t[2]=-c,t[6]=s*o,t[10]=d*o}else if(e.order==="YZX"){let f=d*o,u=d*c,m=s*o,b=s*c;t[0]=o*h,t[4]=b-f*l,t[8]=m*l+u,t[1]=l,t[5]=d*h,t[9]=-s*h,t[2]=-c*h,t[6]=u*l+m,t[10]=f-b*l}else if(e.order==="XZY"){let f=d*o,u=d*c,m=s*o,b=s*c;t[0]=o*h,t[4]=-l,t[8]=c*h,t[1]=f*l+b,t[5]=d*h,t[9]=u*l-m,t[2]=m*l-u,t[6]=s*h,t[10]=b*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,Nu)}lookAt(e,t,i){let n=this.elements;return Bi.subVectors(e,t),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),W0.crossVectors(i,Bi),W0.lengthSq()===0&&(Math.abs(i.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),W0.crossVectors(i,Bi)),W0.normalize(),Zr.crossVectors(Bi,W0),n[0]=W0.x,n[4]=Zr.x,n[8]=Bi.x,n[1]=W0.y,n[5]=Zr.y,n[9]=Bi.y,n[2]=W0.z,n[6]=Zr.z,n[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,d=i[0],s=i[4],o=i[8],c=i[12],h=i[1],l=i[5],f=i[9],u=i[13],m=i[2],b=i[6],p=i[10],D=i[14],$=i[3],I=i[7],L=i[11],M=i[15],A=n[0],P=n[4],H=n[8],R=n[12],E=n[1],C=n[5],g=n[9],S=n[13],x=n[2],k=n[6],O=n[10],N=n[14],_=n[3],Z=n[7],W=n[11],pe=n[15];return r[0]=d*A+s*E+o*x+c*_,r[4]=d*P+s*C+o*k+c*Z,r[8]=d*H+s*g+o*O+c*W,r[12]=d*R+s*S+o*N+c*pe,r[1]=h*A+l*E+f*x+u*_,r[5]=h*P+l*C+f*k+u*Z,r[9]=h*H+l*g+f*O+u*W,r[13]=h*R+l*S+f*N+u*pe,r[2]=m*A+b*E+p*x+D*_,r[6]=m*P+b*C+p*k+D*Z,r[10]=m*H+b*g+p*O+D*W,r[14]=m*R+b*S+p*N+D*pe,r[3]=$*A+I*E+L*x+M*_,r[7]=$*P+I*C+L*k+M*Z,r[11]=$*H+I*g+L*O+M*W,r[15]=$*R+I*S+L*N+M*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],d=e[1],s=e[5],o=e[9],c=e[13],h=e[2],l=e[6],f=e[10],u=e[14],m=e[3],b=e[7],p=e[11],D=e[15],$=o*u-c*f,I=s*u-c*l,L=s*f-o*l,M=d*u-c*h,A=d*f-o*h,P=d*l-s*h;return t*(b*$-p*I+D*L)-i*(m*$-p*M+D*A)+n*(m*I-b*M+D*P)-r*(m*L-b*A+p*P)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],d=e[5],s=e[9],o=e[2],c=e[6],h=e[10];return t*(d*h-s*c)-i*(r*h-s*o)+n*(r*c-d*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],d=e[4],s=e[5],o=e[6],c=e[7],h=e[8],l=e[9],f=e[10],u=e[11],m=e[12],b=e[13],p=e[14],D=e[15],$=t*s-i*d,I=t*o-n*d,L=t*c-r*d,M=i*o-n*s,A=i*c-r*s,P=n*c-r*o,H=h*b-l*m,R=h*p-f*m,E=h*D-u*m,C=l*p-f*b,g=l*D-u*b,S=f*D-u*p,x=$*S-I*g+L*C+M*E-A*R+P*H;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/x;return e[0]=(s*S-o*g+c*C)*k,e[1]=(n*g-i*S-r*C)*k,e[2]=(b*P-p*A+D*M)*k,e[3]=(f*A-l*P-u*M)*k,e[4]=(o*E-d*S-c*R)*k,e[5]=(t*S-n*E+r*R)*k,e[6]=(p*L-m*P-D*I)*k,e[7]=(h*P-f*L+u*I)*k,e[8]=(d*g-s*E+c*H)*k,e[9]=(i*E-t*g-r*H)*k,e[10]=(m*A-b*L+D*$)*k,e[11]=(l*L-h*A-u*$)*k,e[12]=(s*R-d*C-o*H)*k,e[13]=(t*C-i*R+n*H)*k,e[14]=(b*I-m*M-p*$)*k,e[15]=(h*M-l*I+f*$)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,d=e.x,s=e.y,o=e.z,c=r*d,h=r*s;return this.set(c*d+i,c*s-n*o,c*o+n*s,0,c*s+n*o,h*s+i,h*o-n*d,0,c*o-n*s,h*o+n*d,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,d){return this.set(1,i,r,0,e,1,d,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,d=t._y,s=t._z,o=t._w,c=r+r,h=d+d,l=s+s,f=r*c,u=r*h,m=r*l,b=d*h,p=d*l,D=s*l,$=o*c,I=o*h,L=o*l,M=i.x,A=i.y,P=i.z;return n[0]=(1-(b+D))*M,n[1]=(u+L)*M,n[2]=(m-I)*M,n[3]=0,n[4]=(u-L)*A,n[5]=(1-(f+D))*A,n[6]=(p+$)*A,n[7]=0,n[8]=(m+I)*P,n[9]=(p-$)*P,n[10]=(1-(f+b))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let d=Ya.set(n[0],n[1],n[2]).length(),s=Ya.set(n[4],n[5],n[6]).length(),o=Ya.set(n[8],n[9],n[10]).length();r<0&&(d=-d),t0.copy(this);let c=1/d,h=1/s,l=1/o;return t0.elements[0]*=c,t0.elements[1]*=c,t0.elements[2]*=c,t0.elements[4]*=h,t0.elements[5]*=h,t0.elements[6]*=h,t0.elements[8]*=l,t0.elements[9]*=l,t0.elements[10]*=l,t.setFromRotationMatrix(t0),i.x=d,i.y=s,i.z=o,this}makePerspective(e,t,i,n,r,d,s=wi,o=!1){let c=this.elements,h=2*r/(t-e),l=2*r/(i-n),f=(t+e)/(t-e),u=(i+n)/(i-n),m,b;if(o)m=r/(d-r),b=d*r/(d-r);else if(s===wi)m=-(d+r)/(d-r),b=-2*d*r/(d-r);else if(s===Kn)m=-d/(d-r),b=-d*r/(d-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,d,s=wi,o=!1){let c=this.elements,h=2/(t-e),l=2/(i-n),f=-(t+e)/(t-e),u=-(i+n)/(i-n),m,b;if(o)m=1/(d-r),b=d/(d-r);else if(s===wi)m=-2/(d-r),b=-(d+r)/(d-r);else if(s===Kn)m=-1/(d-r),b=-r/(d-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=l,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ya=new Q,t0=new Ge,Yu=new Q(0,0,0),Nu=new Q(1,1,1),W0=new Q,Zr=new Q,Bi=new Q,vh=new Ge,Yh=new A0,aa=class a{constructor(e=0,t=0,i=0,n=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],d=n[4],s=n[8],o=n[1],c=n[5],h=n[9],l=n[2],f=n[6],u=n[10];switch(t){case"XYZ":this._y=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-d,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,u),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-d,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-d,c));break;case"YZX":this._z=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(s,u));break;case"XZY":this._z=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER="XYZ";var _n=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ku=0,Nh=new Q,Na=new A0,S0=new Ge,Kr=new Q,Xn=new Q,ju=new Q,Vu=new A0,kh=new Q(1,0,0),jh=new Q(0,1,0),Vh=new Q(0,0,1),Zh={type:"added"},Zu={type:"removed"},ka={type:"childadded",child:null},Xo={type:"childremoved",child:null},Qo=!0,yo=!0,_i=class a extends $0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new Q,t=new aa,i=new A0,n=new Q(1,1,1);function r(){i.setFromEuler(t,!1)}function d(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ge},normalMatrix:{value:new je}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=yo,this.matrixWorldNeedsUpdate=!1,this.layers=new _n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Na.setFromAxisAngle(e,t),this.quaternion.multiply(Na),this}rotateOnWorldAxis(e,t){return Na.setFromAxisAngle(e,t),this.quaternion.premultiply(Na),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(S0.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kr.copy(e):Kr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?S0.lookAt(Xn,Kr,this.up):S0.lookAt(Kr,Xn,this.up),this.quaternion.setFromRotationMatrix(S0),n&&(S0.extractRotation(n.matrixWorld),Na.setFromRotationMatrix(S0),this.quaternion.premultiply(Na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),ka.child=e,this.dispatchEvent(ka),ka.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zu),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),S0.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),S0.multiply(e.parent.matrixWorld)),e.applyMatrix4(S0),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),ka.child=e,this.dispatchEvent(ka),ka.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let d=this.children[i].getObjectByProperty(e,t);if(d!==void 0)return d}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,d=n.length;r<d;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,Vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let d=0,s=r.length;d<s;d++)r[d].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(s,o){return s[o.uuid]===void 0&&(s[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let o=s.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let l=o[c];r(e.shapes,l)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let o=0,c=this.material.length;o<c;o++)s.push(r(e.materials,this.material[o]));n.material=s}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let o=this.animations[s];n.animations.push(r(e.animations,o))}}if(t){let s=d(e.geometries),o=d(e.materials),c=d(e.textures),h=d(e.images),l=d(e.shapes),f=d(e.skeletons),u=d(e.animations),m=d(e.nodes);s.length>0&&(i.geometries=s),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=n,i;function d(s){let o=[];for(let c in s){let h=s[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return d0('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){d0('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return d0('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){d0('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yo=e}};_i.DEFAULT_UP=new Q(0,1,0);var wt=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ku={type:"move"},on=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,d=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){d=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,i),D=this._getHandJoint(c,b);p!==null&&(D.matrix.fromArray(p.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=p.radius),D.visible=p!==null}let h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],f=h.position.distanceTo(l.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return s!==null&&(s.visible=n!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=d!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},i0={h:0,s:0,l:0},$a={h:0,s:0,l:0};function vo(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=dt.workingColorSpace){if(e=Ju(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,d=2*i-r;this.r=vo(d,r,e+1/3),this.g=vo(d,r,e),this.b=vo(d,r,e-1/3)}return dt.colorSpaceToWorking(this,n),this}setStyle(e,t=Ei){function i(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,d=n[1],s=n[2];switch(d){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],d=r.length;if(d===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(d===6)return this.setHex(parseInt(r,16),t);xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ei){let i=Wl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=X0(e.r),this.g=X0(e.g),this.b=X0(e.b),this}copyLinearToSRGB(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return dt.workingToColorSpace(ri.copy(this),e),Math.round(it(ri.r*255,0,255))*65536+Math.round(it(ri.g*255,0,255))*256+Math.round(it(ri.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(ri.copy(this),t);let i=ri.r,n=ri.g,r=ri.b,d=Math.max(i,n,r),s=Math.min(i,n,r),o,c,h=(s+d)/2;if(s===d)o=0,c=0;else{let l=d-s;switch(c=h<=.5?l/(d+s):l/(2-d-s),d){case i:o=(n-r)/l+(n<r?6:0);break;case n:o=(r-i)/l+2;break;case r:o=(i-n)/l+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=Ei){dt.workingToColorSpace(ri.copy(this),e);let t=ri.r,i=ri.g,n=ri.b;return e!==Ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(i0),this.setHSL(i0.h+e,i0.s+t,i0.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(i0),e.getHSL($a),i0.s===0&&(i0.h=$a.h),$a.s===0&&($a.h=i0.h);let i=So(i0.h,$a.h,t),n=So(i0.s,$a.s,t),r=So(i0.l,$a.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new et;et.NAMES=Wl;var On=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},a0=new Q,F0=new Q,Yo=new Q,g0=new Q,ja=new Q,Va=new Q,Kh=new Q,No=new Q,ko=new Q,jo=new Q,Vo=new It,Zo=new It,Ko=new It,qn=class a{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),a0.subVectors(e,t),n.cross(a0);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){a0.subVectors(n,t),F0.subVectors(i,t),Yo.subVectors(e,t);let d=a0.dot(a0),s=a0.dot(F0),o=a0.dot(Yo),c=F0.dot(F0),h=F0.dot(Yo),l=d*c-s*s;if(l===0)return r.set(0,0,0),null;let f=1/l,u=(c*o-s*h)*f,m=(d*h-s*o)*f;return r.set(1-u-m,m,u)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,g0)===null?!1:g0.x>=0&&g0.y>=0&&g0.x+g0.y<=1}static getInterpolation(e,t,i,n,r,d,s,o){return this.getBarycoord(e,t,i,n,g0)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,g0.x),o.addScaledVector(d,g0.y),o.addScaledVector(s,g0.z),o)}static getInterpolatedAttribute(e,t,i,n,r,d){return Vo.setScalar(0),Zo.setScalar(0),Ko.setScalar(0),Vo.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,i),Ko.fromBufferAttribute(e,n),d.setScalar(0),d.addScaledVector(Vo,r.x),d.addScaledVector(Zo,r.y),d.addScaledVector(Ko,r.z),d}static isFrontFacing(e,t,i,n){return a0.subVectors(i,t),F0.subVectors(e,t),a0.cross(F0).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return a0.subVectors(this.c,this.b),F0.subVectors(this.a,this.b),a0.cross(F0).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return a.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,d,s;ja.subVectors(n,i),Va.subVectors(r,i),No.subVectors(e,i);let o=ja.dot(No),c=Va.dot(No);if(o<=0&&c<=0)return t.copy(i);ko.subVectors(e,n);let h=ja.dot(ko),l=Va.dot(ko);if(h>=0&&l<=h)return t.copy(n);let f=o*l-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return d=o/(o-h),t.copy(i).addScaledVector(ja,d);jo.subVectors(e,r);let u=ja.dot(jo),m=Va.dot(jo);if(m>=0&&u<=m)return t.copy(r);let b=u*c-o*m;if(b<=0&&c>=0&&m<=0)return s=c/(c-m),t.copy(i).addScaledVector(Va,s);let p=h*m-u*l;if(p<=0&&l-h>=0&&u-m>=0)return Kh.subVectors(r,n),s=(l-h)/(l-h+(u-m)),t.copy(n).addScaledVector(Kh,s);let D=1/(p+b+f);return d=b*D,s=f*D,t.copy(i).addScaledVector(ja,d).addScaledVector(Va,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(n0.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(n0.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=n0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,s=r.count;d<s;d++)e.isMesh===!0?e.getVertexPosition(d,n0):n0.fromBufferAttribute(r,d),n0.applyMatrix4(e.matrixWorld),this.expandByPoint(n0);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wr.copy(i.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let n=e.children;for(let r=0,d=n.length;r<d;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,n0),n0.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qn),_r.subVectors(this.max,Qn),Za.subVectors(e.a,Qn),Ka.subVectors(e.b,Qn),wa.subVectors(e.c,Qn),!wo(wu,Za,Ka,wa,_r)))return!1;ea.subVectors(Ka,Za),ta.subVectors(wa,Ka),Aa.subVectors(Za,wa);let t=[0,-ea.z,ea.y,0,-ta.z,ta.y,0,-Aa.z,Aa.y,ea.z,0,-ea.x,ta.z,0,-ta.x,Aa.z,0,-Aa.x,-ea.y,ea.x,0,-ta.y,ta.x,0,-Aa.y,Aa.x,0];return wo(t,Za,Ka,wa,_r)?(Or.crossVectors(ea,ta),t=[Or.x,Or.y,Or.z],wo(t,Za,Ka,wa,_r)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,n0).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(n0).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(J0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),J0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),J0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),J0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),J0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),J0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),J0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),J0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(J0),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},J0=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],n0=new Q,wr=new bi,Za=new Q,Ka=new Q,wa=new Q,ea=new Q,ta=new Q,Aa=new Q,Qn=new Q,_r=new Q,Or=new Q,La=new Q,wu=[1,0,0,0,1,0,0,0,1];function wo(a,e,t,i,n){for(let r=0,d=a.length-3;r<=d;r+=3){La.fromArray(a,r);let s=n.x*Math.abs(La.x)+n.y*Math.abs(La.y)+n.z*Math.abs(La.z),o=e.dot(La),c=t.dot(La),h=i.dot(La);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>s)return!1}return!0}var Nt=new Q,qr=new Ke,_u=0,pi=class extends $0{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_u++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xu(e,this.array)}};var Gn=class extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zn=class extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Wn=class extends pi{constructor(e,t,i){typeof Float16Array<"u"?super(new Float16Array(e),t,i):(d0("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,i)),this.isFloat16BufferAttribute=!0}},ze=class extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ou=new bi,yn=new Q,_o=new Q,Oi=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ou.setFromPoints(e).getCenter(i);let n=0;for(let r=0,d=e.length;r<d;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yn.subVectors(e,this.center);let t=yn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(yn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yn.copy(e.center).add(_o)),this.expandByPoint(yn.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qu=0,Ki=new Ge,Oo=new _i,_a=new Q,Ri=new bi,vn=new bi,m0=new Q,Gr=new Q,zr=new Q,ht=class a extends $0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Su(e)?zn:Gn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ki.makeRotationFromQuaternion(e),this.applyMatrix4(Ki),this}rotateX(e){return Ki.makeRotationX(e),this.applyMatrix4(Ki),this}rotateY(e){return Ki.makeRotationY(e),this.applyMatrix4(Ki),this}rotateZ(e){return Ki.makeRotationZ(e),this.applyMatrix4(Ki),this}translate(e,t,i){return Ki.makeTranslation(e,t,i),this.applyMatrix4(Ki),this}scale(e,t,i){return Ki.makeScale(e,t,i),this.applyMatrix4(Ki),this}lookAt(e){return Oo.lookAt(e),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let d=e[n];i.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,Ri.min),zr.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,d=t.length;r<d;r++){let s=t[r];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gr.addVectors(Ri.min,vn.min),zr.addVectors(Ri.max,vn.max),Ri.expandByPoint(Gr),Ri.expandByPoint(zr)):(Ri.expandByPoint(vn.min),Ri.expandByPoint(vn.max))}Ri.getCenter(i);let n=0;for(let r=0,d=e.count;r<d;r++)m0.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(m0));if(t)for(let r=0,d=t.length;r<d;r++){let s=t[r],o=this.morphTargetsRelative;for(let c=0,h=s.count;c<h;c++)m0.fromBufferAttribute(s,c),o&&(_a.fromBufferAttribute(e,c),m0.add(_a)),n=Math.max(n,i.distanceToSquared(m0))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,d=this.getAttribute("tangent");(d===void 0||d.count!==i.count)&&(d=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",d));let s=[],o=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)s[R]=new Q,o[R]=new Q;let h=new Q,l=new Q,f=new Q,u=new Ke,m=new Ke,b=new Ke,p=new Q,D=new Q;function $(R,E,C){c[R]=c[E]=c[C]=1,h.fromBufferAttribute(i,R),l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),b.fromBufferAttribute(r,C),l.sub(h),f.sub(h),m.sub(u),b.sub(u);let g=1/(m.x*b.y-b.x*m.y);isFinite(g)&&(p.copy(l).multiplyScalar(b.y).addScaledVector(f,-m.y).multiplyScalar(g),D.copy(f).multiplyScalar(m.x).addScaledVector(l,-b.x).multiplyScalar(g),s[R].add(p),s[E].add(p),s[C].add(p),o[R].add(D),o[E].add(D),o[C].add(D))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let R=0,E=I.length;R<E;++R){let C=I[R],g=C.start,S=C.count;for(let x=g,k=Math.min(e.count,g+S);x<k;x+=3)$(e.getX(x+0),e.getX(x+1),e.getX(x+2))}let L=new Q,M=new Q,A=new Q,P=new Q;function H(R){A.fromBufferAttribute(n,R),P.copy(A);let E=s[R];L.copy(E),L.sub(A.multiplyScalar(A.dot(E))).normalize(),L.lengthSq()===0&&(Math.abs(P.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(P,L).normalize()),M.crossVectors(P,E);let g=M.dot(o[R])<0?-1:1;d.setXYZW(R,L.x,L.y,L.z,g)}for(let R=0,E=i.count;R<E;++R)c[R]&&H(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let n=new Q,r=new Q,d=new Q,s=new Q,o=new Q,c=new Q,h=new Q,l=new Q;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),d.fromBufferAttribute(t,p),h.subVectors(d,r),l.subVectors(n,r),h.cross(l),s.fromBufferAttribute(i,m),o.fromBufferAttribute(i,b),c.fromBufferAttribute(i,p),s.add(h),o.add(h),c.add(h),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)n.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),d.fromBufferAttribute(t,f+2),h.subVectors(d,r),l.subVectors(n,r),h.cross(l),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)m0.fromBufferAttribute(e,t),m0.normalize(),e.setXYZ(t,m0.x,m0.y,m0.z)}toNonIndexed(){function e(s,o){let c=s.array,h=s.itemSize,l=s.normalized,f=new c.constructor(o.length*h),u=0,m=0;for(let b=0,p=o.length;b<p;b++){s.isInterleavedBufferAttribute?u=o[b]*s.data.stride+s.offset:u=o[b]*h;for(let D=0;D<h;D++)f[m++]=c[u++]}return new pi(f,h,l)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,i=this.index.array,n=this.attributes;for(let s in n){let o=n[s],c=e(o,i);t.setAttribute(s,c)}let r=this.morphAttributes;for(let s in r){let o=[],c=r[s];for(let h=0,l=c.length;h<l;h++){let f=c[h],u=e(f,i);o.push(u)}t.morphAttributes[s]=o}t.morphTargetsRelative=this.morphTargetsRelative;let d=this.groups;for(let s=0,o=d.length;s<o;s++){let c=d[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let n={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let l=0,f=c.length;l<f;l++){let u=c[l];h.push(u.toJSON(e.data))}h.length>0&&(n[o]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],l=r[c];for(let f=0,u=l.length;f<u;f++)h.push(l[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let d=e.groups;for(let c=0,h=d.length;c<h;c++){let l=d[c];this.addGroup(l.start,l.count,l.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qo=new Q,Gu=new Q,zu=new je,r0=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=qo.subVectors(i,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(qo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let d=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(d<0||d>1)?null:t.copy(e.start).addScaledVector(n,d)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zu.getNormalMatrix(e),n=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wu=0,Q0=class extends $0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=mn,this.side=oa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=pc,this.blendEquation=Ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=tn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Id,this.stencilZFail=Id,this.stencilZPass=Id,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){xe(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let d=[];for(let s in r){let o=r[s];delete o.metadata,d.push(o)}return d}if(t){let r=n(e.textures),d=n(e.images);r.length>0&&(i.textures=r),d.length>0&&(i.images=d)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new r0().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var x0=new Q,Go=new Q,Wr=new Q,ed=new Q,cn=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,x0)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=x0.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(x0.copy(this.origin).addScaledVector(this.direction,t),x0.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Go.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),ed.copy(this.origin).sub(Go);let r=e.distanceTo(t)*.5,d=-this.direction.dot(Wr),s=ed.dot(this.direction),o=-ed.dot(Wr),c=ed.lengthSq(),h=Math.abs(1-d*d),l,f,u,m;if(h>0)if(l=d*o-s,f=d*s-o,m=r*h,l>=0)if(f>=-m)if(f<=m){let b=1/h;l*=b,f*=b,u=l*(l+d*f+2*s)+f*(d*l+f+2*o)+c}else f=r,l=Math.max(0,-(d*f+s)),u=-l*l+f*(f+2*o)+c;else f=-r,l=Math.max(0,-(d*f+s)),u=-l*l+f*(f+2*o)+c;else f<=-m?(l=Math.max(0,-(-d*r+s)),f=l>0?-r:Math.min(Math.max(-r,-o),r),u=-l*l+f*(f+2*o)+c):f<=m?(l=0,f=Math.min(Math.max(-r,-o),r),u=f*(f+2*o)+c):(l=Math.max(0,-(d*r+s)),f=l>0?r:Math.min(Math.max(-r,-o),r),u=-l*l+f*(f+2*o)+c);else f=d>0?-r:r,l=Math.max(0,-(d*f+s)),u=-l*l+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,l),n&&n.copy(Go).addScaledVector(Wr,f),u}intersectSphere(e,t){if(e.radius<0)return null;x0.subVectors(e.center,this.origin);let i=x0.dot(this.direction),n=x0.dot(x0)-i*i,r=e.radius*e.radius;if(n>r)return null;let d=Math.sqrt(r-n),s=i-d,o=i+d;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,d,s,o,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,d=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,d=(e.min.y-f.y)*h),i>d||r>n||((r>i||isNaN(i))&&(i=r),(d<n||isNaN(n))&&(n=d),l>=0?(s=(e.min.z-f.z)*l,o=(e.max.z-f.z)*l):(s=(e.max.z-f.z)*l,o=(e.min.z-f.z)*l),i>o||s>n)||((s>i||i!==i)&&(i=s),(o<n||n!==n)&&(n=o),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,x0)!==null}intersectTriangle(e,t,i,n,r){let d=this.origin,s=this.direction,o=s.x,c=s.y,h=s.z,l=e.x-d.x,f=e.y-d.y,u=e.z-d.z,m=t.x-d.x,b=t.y-d.y,p=t.z-d.z,D=i.x-d.x,$=i.y-d.y,I=i.z-d.z,L=Math.abs(o),M=Math.abs(c),A=Math.abs(h),P,H,R,E,C,g,S,x,k,O,N,_;if(L>=M&&L>=A?(R=o,g=l,k=m,_=D,o>=0?(P=c,H=h,E=f,C=u,S=b,x=p,O=$,N=I):(P=h,H=c,E=u,C=f,S=p,x=b,O=I,N=$)):M>=A?(R=c,g=f,k=b,_=$,c>=0?(P=h,H=o,E=u,C=l,S=p,x=m,O=I,N=D):(P=o,H=h,E=l,C=u,S=m,x=p,O=D,N=I)):(R=h,g=u,k=p,_=I,h>=0?(P=o,H=c,E=l,C=f,S=m,x=b,O=D,N=$):(P=c,H=o,E=f,C=l,S=b,x=m,O=$,N=D)),R===0)return null;let Z=P/R,W=H/R,pe=1/R,me=E-Z*g,se=C-W*g,j=S-Z*k,oe=x-W*k,Ie=O-Z*_,Fe=N-W*_,Ae=Ie*oe-Fe*j,_e=me*Fe-se*Ie,vt=j*se-oe*me;if(n){if(Ae<0||_e<0||vt<0)return null}else if((Ae<0||_e<0||vt<0)&&(Ae>0||_e>0||vt>0))return null;let Xe=Ae+_e+vt;if(Xe===0)return null;let ut=pe*(Ae*g+_e*k+vt*_);return(Xe>0?ut<0:ut>0)?null:this.at(ut/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Q0{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wh=new Ge,Ia=new cn,td=new Oi,_h=new Q,id=new Q,ad=new Q,nd=new Q,Oh=new Q,qh=new Q,Gh=new Q,rd=new Ke,dd=new Ke,sd=new Ke,zo=new It,od=new It,zh=new Q,cd=new Q,st=class extends _i{constructor(e=new ht,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,d=n.length;r<d;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,r=n.attributes[e],d=n.morphAttributes[e],s=n.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(d&&o){od.setScalar(0);for(let c=0,h=d.length;c<h;c++){let l=o[c];l!==0&&(zo.fromBufferAttribute(d[c],t),s?od.addScaledVector(zo,l):od.addScaledVector(zo.sub(i),l))}i.add(od)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),td.copy(i.boundingSphere),td.applyMatrix4(r),Ia.copy(e.ray).recast(e.near),!(td.containsPoint(Ia.origin)===!1&&(Ia.intersectSphere(td,_h)===null||Ia.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(wh.copy(r).invert(),Ia.copy(e.ray).applyMatrix4(wh),!(i.boundingBox!==null&&Ia.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ia)))}_computeIntersections(e,t,i){let n,r=this.geometry,d=this.material,s=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,f=r.groups,u=r.drawRange;if(s!==null)if(Array.isArray(d))for(let m=0,b=f.length;m<b;m++){let p=f[m],D=d[p.materialIndex],$=Math.max(p.start,u.start),I=Math.min(s.count,Math.min(p.start+p.count,u.start+u.count));for(let L=$,M=I;L<M;L+=3){let A=s.getX(L),P=s.getX(L+1),H=s.getX(L+2);n=hd(this,D,e,i,c,h,l,A,P,H),n&&(n.faceIndex=Math.floor(L/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,u.start),b=Math.min(s.count,u.start+u.count);for(let p=m,D=b;p<D;p+=3){let $=s.getX(p),I=s.getX(p+1),L=s.getX(p+2);n=hd(this,d,e,i,c,h,l,$,I,L),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(o!==void 0)if(Array.isArray(d))for(let m=0,b=f.length;m<b;m++){let p=f[m],D=d[p.materialIndex],$=Math.max(p.start,u.start),I=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let L=$,M=I;L<M;L+=3){let A=L,P=L+1,H=L+2;n=hd(this,D,e,i,c,h,l,A,P,H),n&&(n.faceIndex=Math.floor(L/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let p=m,D=b;p<D;p+=3){let $=p,I=p+1,L=p+2;n=hd(this,d,e,i,c,h,l,$,I,L),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function ep(a,e,t,i,n,r,d,s){let o;if(e.side===ti?o=i.intersectTriangle(d,r,n,!0,s):o=i.intersectTriangle(n,r,d,e.side===oa,s),o===null)return null;cd.copy(s),cd.applyMatrix4(a.matrixWorld);let c=t.ray.origin.distanceTo(cd);return c<t.near||c>t.far?null:{distance:c,point:cd.clone(),object:a}}function hd(a,e,t,i,n,r,d,s,o,c){a.getVertexAttribute("position",s,id),a.getVertexAttribute("position",o,ad),a.getVertexAttribute("position",c,nd);let h=ep(a,e,t,i,id,ad,nd,zh);if(h){let l=new Q;qn.getBarycoord(zh,id,ad,nd,l),n&&(a.getVertexAttribute("uv",s,rd),a.getVertexAttribute("uv",o,dd),a.getVertexAttribute("uv",c,sd),h.uv=new Ke().addScaledVector(rd,l.x).addScaledVector(dd,l.y).addScaledVector(sd,l.z)),r&&(a.getVertexAttribute("uv1",s,rd),a.getVertexAttribute("uv1",o,dd),a.getVertexAttribute("uv1",c,sd),h.uv1=new Ke().addScaledVector(rd,l.x).addScaledVector(dd,l.y).addScaledVector(sd,l.z)),d&&(a.getVertexAttribute("normal",s,Oh),a.getVertexAttribute("normal",o,qh),a.getVertexAttribute("normal",c,Gh),h.normal=new Q().addScaledVector(Oh,l.x).addScaledVector(qh,l.y).addScaledVector(Gh,l.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:s,b:o,c,normal:new Q,materialIndex:0};qn.getNormal(id,ad,nd,f.normal),h.face=f,h.barycoord=l}return h}var Ma=class extends si{constructor(e=null,t=1,i=1,n,r,d,s,o,c=Lt,h=Lt,l,f){super(null,d,s,o,c,h,n,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends pi{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new Ge,Wh=new Ge,ld=[],el=new bi,tp=new Ge,Yn=new st,Nn=new Oi,s0=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),el.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(el)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),Nn.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Nn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,d=e*r+1;for(let s=0;s<i.length;s++)i[s]=n[d+s]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Yn.geometry=this.geometry,Yn.material=this.material,Yn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nn.copy(this.boundingSphere),Nn.applyMatrix4(i),e.ray.intersectsSphere(Nn)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Oa),Wh.multiplyMatrices(i,Oa),Yn.matrixWorld=Wh,Yn.raycast(e,ld);for(let d=0,s=ld.length;d<s;d++){let o=ld[d];o.instanceId=r,o.object=this,t.push(o)}ld.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(n*this.count),n,this.count,os,Si));let r=this.morphTexture.source.data.data,d=0;for(let c=0;c<i.length;c++)d+=i[c];let s=this.geometry.morphTargetsRelative?1:1-d,o=n*e;return r[o]=s,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ha=new Oi,ip=new Ke(.5,.5),fd=new Q,y0=class{constructor(e=new r0,t=new r0,i=new r0,n=new r0,r=new r0,d=new r0){this.planes=[e,t,i,n,r,d]}set(e,t,i,n,r,d){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(r),s[5].copy(d),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi,i=!1){let n=this.planes,r=e.elements,d=r[0],s=r[1],o=r[2],c=r[3],h=r[4],l=r[5],f=r[6],u=r[7],m=r[8],b=r[9],p=r[10],D=r[11],$=r[12],I=r[13],L=r[14],M=r[15];if(n[0].setComponents(c-d,u-h,D-m,M-$).normalize(),n[1].setComponents(c+d,u+h,D+m,M+$).normalize(),n[2].setComponents(c+s,u+l,D+b,M+I).normalize(),n[3].setComponents(c-s,u-l,D-b,M-I).normalize(),i)n[4].setComponents(o,f,p,L).normalize(),n[5].setComponents(c-o,u-f,D-p,M-L).normalize();else if(n[4].setComponents(c-o,u-f,D-p,M-L).normalize(),t===wi)n[5].setComponents(c+o,u+f,D+p,M+L).normalize();else if(t===Kn)n[5].setComponents(o,f,p,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ha.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ha.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ha)}intersectsSprite(e){Ha.center.set(0,0,0);let t=ip.distanceTo(e.center);return Ha.radius=.7071067811865476+t,Ha.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ha)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(fd.x=n.normal.x>0?e.max.x:e.min.x,fd.y=n.normal.y>0?e.max.y:e.min.y,fd.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(fd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new Ge,Xd=class a{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new y0),i[n].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new y0),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new a().copy(this)}};var Qd=class extends Q0{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yd=new Q,vd=new Q,il=new Ge,kn=new cn,ud=new Oi,Wo=new Q,al=new Q,Yd=class extends _i{constructor(e=new ht,t=new Qd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)yd.fromBufferAttribute(t,n-1),vd.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=yd.distanceTo(vd);e.setAttribute("lineDistance",new ze(i,1))}else xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ud.copy(i.boundingSphere),ud.applyMatrix4(n),ud.radius+=r,e.ray.intersectsSphere(ud)===!1)return;il.copy(n).invert(),kn.copy(e.ray).applyMatrix4(il);let s=r/n.getMaxScaleOnAxis(),o=s*s,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,d.start),m=Math.min(h.count,d.start+d.count);for(let b=u,p=m-1;b<p;b+=c){let D=h.getX(b),$=h.getX(b+1),I=pd(this,e,kn,o,D,$,b);I&&t.push(I)}if(this.isLineLoop){let b=h.getX(m-1),p=h.getX(u),D=pd(this,e,kn,o,b,p,m-1);D&&t.push(D)}}else{let u=Math.max(0,d.start),m=Math.min(f.count,d.start+d.count);for(let b=u,p=m-1;b<p;b+=c){let D=pd(this,e,kn,o,b,b+1,b);D&&t.push(D)}if(this.isLineLoop){let b=pd(this,e,kn,o,m-1,u,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,d=n.length;r<d;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function pd(a,e,t,i,n,r,d){let s=a.geometry.attributes.position;if(yd.fromBufferAttribute(s,n),vd.fromBufferAttribute(s,r),t.distanceSqToSegment(yd,vd,Wo,al)>i)return;Wo.applyMatrix4(a.matrixWorld);let c=e.ray.origin.distanceTo(Wo);if(!(c<e.near||c>e.far))return{distance:c,point:al.clone().applyMatrix4(a.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:a}}var nl=new Q,rl=new Q,Ta=class extends Yd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)nl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+nl.distanceTo(rl);e.setAttribute("lineDistance",new ze(i,1))}else xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nd=class extends Q0{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dl=new Ge,sc=new cn,md=new Oi,Dd=new Q,$i=class extends _i{constructor(e=new ht,t=new Nd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),md.copy(i.boundingSphere),md.applyMatrix4(n),md.radius+=r,e.ray.intersectsSphere(md)===!1)return;dl.copy(n).invert(),sc.copy(e.ray).applyMatrix4(dl);let s=r/n.getMaxScaleOnAxis(),o=s*s,c=i.index,l=i.attributes.position;if(c!==null){let f=Math.max(0,d.start),u=Math.min(c.count,d.start+d.count);for(let m=f,b=u;m<b;m++){let p=c.getX(m);Dd.fromBufferAttribute(l,p),sl(Dd,p,o,n,e,t,this)}}else{let f=Math.max(0,d.start),u=Math.min(l.count,d.start+d.count);for(let m=f,b=u;m<b;m++)Dd.fromBufferAttribute(l,m),sl(Dd,m,o,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,d=n.length;r<d;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function sl(a,e,t,i,n,r,d){let s=sc.distanceSqToPoint(a);if(s<t){let o=new Q;sc.closestPointToPoint(a,o),o.applyMatrix4(i);let c=n.ray.origin.distanceTo(o);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(s),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}var tr=class extends si{constructor(e=[],t=v0,i,n,r,d,s,o,c,h){super(e,t,i,n,r,d,s,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},o0=class extends si{constructor(e,t,i,n,r,d,s,o,c){super(e,t,i,n,r,d,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var c0=class extends si{constructor(e,t,i=Ci,n,r,d,s=Lt,o=Lt,c,h=b0,l=1){if(h!==b0&&h!==I0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:l};super(f,n,r,d,s,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ir=class extends c0{constructor(e,t=Ci,i=v0,n,r,d=Lt,s=Lt,o,c=b0){let h={width:e,height:e,depth:1},l=[h,h,h,h,h,h];super(e,e,t,i,n,r,d,s,o,c),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ar=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},na=class a extends ht{constructor(e=1,t=1,i=1,n=1,r=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:d};let s=this;n=Math.floor(n),r=Math.floor(r),d=Math.floor(d);let o=[],c=[],h=[],l=[],f=0,u=0;m("z","y","x",-1,-1,i,t,e,d,r,0),m("z","y","x",1,-1,i,t,-e,d,r,1),m("x","z","y",1,1,e,i,t,n,d,2),m("x","z","y",1,-1,e,i,-t,n,d,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(o),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(l,2));function m(b,p,D,$,I,L,M,A,P,H,R){let E=L/P,C=M/H,g=L/2,S=M/2,x=A/2,k=P+1,O=H+1,N=0,_=0,Z=new Q;for(let W=0;W<O;W++){let pe=W*C-S;for(let me=0;me<k;me++){let se=me*E-g;Z[b]=se*$,Z[p]=pe*I,Z[D]=x,c.push(Z.x,Z.y,Z.z),Z[b]=0,Z[p]=0,Z[D]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),l.push(me/P),l.push(1-W/H),N+=1}}for(let W=0;W<H;W++)for(let pe=0;pe<P;pe++){let me=f+pe+k*W,se=f+pe+k*(W+1),j=f+(pe+1)+k*(W+1),oe=f+(pe+1)+k*W;o.push(me,se,oe),o.push(se,j,oe),_+=6}s.addGroup(u,_,R),u+=_,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var nr=class a extends ht{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],d=[],s=[],o=[],c=new Q,h=new Ke;d.push(0,0,0),s.push(0,0,1),o.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){let u=i+l/t*n;c.x=e*Math.cos(u),c.y=e*Math.sin(u),d.push(c.x,c.y,c.z),s.push(0,0,1),h.x=(d[f]/e+1)/2,h.y=(d[f+1]/e+1)/2,o.push(h.x,h.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(s,3)),this.setAttribute("uv",new ze(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rr=class a extends ht{constructor(e=1,t=1,i=1,n=32,r=1,d=!1,s=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:d,thetaStart:s,thetaLength:o};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],l=[],f=[],u=[],m=0,b=[],p=i/2,D=0;$(),d===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(u,2));function $(){let L=new Q,M=new Q,A=0,P=(t-e)/i;for(let H=0;H<=r;H++){let R=[],E=H/r,C=E*(t-e)+e;for(let g=0;g<=n;g++){let S=g/n,x=S*o+s,k=Math.sin(x),O=Math.cos(x);M.x=C*k,M.y=-E*i+p,M.z=C*O,l.push(M.x,M.y,M.z),L.set(k,P,O).normalize(),f.push(L.x,L.y,L.z),u.push(S,1-E),R.push(m++)}b.push(R)}for(let H=0;H<n;H++)for(let R=0;R<r;R++){let E=b[R][H],C=b[R+1][H],g=b[R+1][H+1],S=b[R][H+1];(e>0||R!==0)&&(h.push(E,C,S),A+=3),(t>0||R!==r-1)&&(h.push(C,g,S),A+=3)}c.addGroup(D,A,0),D+=A}function I(L){let M=m,A=new Ke,P=new Q,H=0,R=L===!0?e:t,E=L===!0?1:-1;for(let g=1;g<=n;g++)l.push(0,p*E,0),f.push(0,E,0),u.push(.5,.5),m++;let C=m;for(let g=0;g<=n;g++){let x=g/n*o+s,k=Math.cos(x),O=Math.sin(x);P.x=R*O,P.y=p*E,P.z=R*k,l.push(P.x,P.y,P.z),f.push(0,E,0),A.x=k*.5+.5,A.y=O*.5*E+.5,u.push(A.x,A.y),m++}for(let g=0;g<n;g++){let S=M+g,x=C+g;L===!0?h.push(x,x+1,S):h.push(x+1,x,S),H+=3}c.addGroup(D,H,L===!0?1:2),D+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kd=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let d=1;d<=e;d++)i=this.getPoint(d/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,d;t?d=t:d=e*i[r-1];let s=0,o=r-1,c;for(;s<=o;)if(n=Math.floor(s+(o-s)/2),c=i[n]-d,c<0)s=n+1;else if(c>0)o=n-1;else{o=n;break}if(n=o,i[n]===d)return n/(r-1);let h=i[n],f=i[n+1]-h,u=(d-h)/f;return(n+u)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let d=this.getPoint(n),s=this.getPoint(r),o=t||(d.isVector2?new Ke:new Q);return o.copy(s).sub(d).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new Q,n=[],r=[],d=[],s=new Q,o=new Ge;for(let u=0;u<=e;u++){let m=u/e;n[u]=this.getTangentAt(m,new Q)}r[0]=new Q,d[0]=new Q;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),l=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),l<=c&&(c=l,i.set(0,1,0)),f<=c&&i.set(0,0,1),s.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],s),d[0].crossVectors(n[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),d[u]=d[u-1].clone(),s.crossVectors(n[u-1],n[u]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos(it(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(o.makeRotationAxis(s,m))}d[u].crossVectors(n[u],r[u])}if(t===!0){let u=Math.acos(it(r[0].dot(r[e]),-1,1));u/=e,n[0].dot(s.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(n[m],u*m)),d[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function yc(){let a=0,e=0,t=0,i=0;function n(r,d,s,o){a=r,e=s,t=-3*r+3*d-2*s-o,i=2*r-2*d+s+o}return{initCatmullRom:function(r,d,s,o,c){n(d,s,c*(s-r),c*(o-d))},initNonuniformCatmullRom:function(r,d,s,o,c,h,l){let f=(d-r)/c-(s-r)/(c+h)+(s-d)/h,u=(s-d)/h-(o-d)/(h+l)+(o-s)/l;f*=h,u*=h,n(d,s,f,u)},calc:function(r){let d=r*r,s=d*r;return a+e*r+t*d+i*s}}}var ol=new Q,cl=new Q,ec=new yc,tc=new yc,ic=new yc,dr=class extends kd{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new Q){let i=t,n=this.points,r=n.length,d=(r-(this.closed?0:1))*e,s=Math.floor(d),o=d-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:o===0&&s===r-1&&(s=r-2,o=1);let c,h;this.closed||s>0?c=n[(s-1)%r]:(cl.subVectors(n[0],n[1]).add(n[0]),c=cl);let l=n[s%r],f=n[(s+1)%r];if(this.closed||s+2<r?h=n[(s+2)%r]:(ol.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(l),u),b=Math.pow(l.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);b<1e-4&&(b=1),m<1e-4&&(m=b),p<1e-4&&(p=b),ec.initNonuniformCatmullRom(c.x,l.x,f.x,h.x,m,b,p),tc.initNonuniformCatmullRom(c.y,l.y,f.y,h.y,m,b,p),ic.initNonuniformCatmullRom(c.z,l.z,f.z,h.z,m,b,p)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,l.x,f.x,h.x,this.tension),tc.initCatmullRom(c.y,l.y,f.y,h.y,this.tension),ic.initCatmullRom(c.z,l.z,f.z,h.z,this.tension));return i.set(ec.calc(o),tc.calc(o),ic.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ai=class a extends ht{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,d=t/2,s=Math.floor(i),o=Math.floor(n),c=s+1,h=o+1,l=e/s,f=t/o,u=[],m=[],b=[],p=[];for(let D=0;D<h;D++){let $=D*f-d;for(let I=0;I<c;I++){let L=I*l-r;m.push(L,-$,0),b.push(0,0,1),p.push(I/s),p.push(1-D/o)}}for(let D=0;D<o;D++)for(let $=0;$<s;$++){let I=$+c*D,L=$+c*(D+1),M=$+1+c*(D+1),A=$+1+c*D;u.push(I,L,A),u.push(L,M,A)}this.setIndex(u),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ca(a){let e={};for(let t in a){e[t]={};for(let i in a[t]){let n=a[t][i];if(hl(n))n.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(hl(n[0])){let r=[];for(let d=0,s=n.length;d<s;d++)r[d]=n[d].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function oi(a){let e={};for(let t=0;t<a.length;t++){let i=Ca(a[t]);for(let n in i)e[n]=i[n]}return e}function hl(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function ap(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function vc(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ef={clone:Ca,merge:oi},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Q0{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let d=this.uniforms[n].value;d&&d.isTexture?t.uniforms[n]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[n]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[n]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[n]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[n]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[n]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[n]={type:"m4",value:d.toArray()}:t.uniforms[n]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(n.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(n.value);break;case"v4":this.uniforms[i].value=new It().fromArray(n.value);break;case"m3":this.uniforms[i].value=new je().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jd=class extends we{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vd=class extends Q0{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zd=class extends Q0{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qa(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Pd(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var ra=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let d;t:{a:if(!(e<n)){for(let s=i+2;;){if(n===void 0){if(e<r)break a;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=n,n=t[++i],e<n)break e}d=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=r,r=t[--i-1],e>=r)break e}d=i,i=0;break t}break i}for(;i<d;){let s=i+d>>>1;e<t[s]?d=s:i=s+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let d=0;d!==n;++d)t[d]=i[r+d];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kd=class extends ra{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,d=e+1,s=n[r],o=n[d];if(s===void 0)switch(this.getSettings_().endingStart){case rc:r=e,s=2*t-i;break;case dc:r=n.length-2,s=t+n[r]-n[r+1];break;default:r=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case rc:d=e,o=2*i-t;break;case dc:d=1,o=i+n[1]-n[0];break;default:d=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=d*h}interpolate_(e,t,i,n){let r=this.resultBuffer,d=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-t)/(n-t),b=m*m,p=b*m,D=-f*p+2*f*b-f*m,$=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*m+1,I=(-1-u)*p+(1.5+u)*b+.5*m,L=u*p-u*b;for(let M=0;M!==s;++M)r[M]=D*d[h+M]+$*d[c+M]+I*d[o+M]+L*d[l+M];return r}},wd=class extends ra{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,d=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=(i-t)/(n-t),l=1-h;for(let f=0;f!==s;++f)r[f]=d[c+f]*l+d[o+f]*h;return r}},_d=class extends ra{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Od=class extends ra{interpolate_(e,t,i,n){let r=this.resultBuffer,d=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=this.inTangents,l=this.outTangents;if(!h||!l){let m=(i-t)/(n-t),b=1-m;for(let p=0;p!==s;++p)r[p]=d[c+p]*b+d[o+p]*m;return r}let f=s*2,u=e-1;for(let m=0;m!==s;++m){let b=d[c+m],p=d[o+m],D=u*f+m*2,$=l[D],I=l[D+1],L=e*f+m*2,M=h[L],A=h[L+1],P=sp(i,t,$,M,n);r[m]=tf(P,b,I,A,p)}return r}};function tf(a,e,t,i,n){let r=1-a;return r*r*r*e+3*r*r*a*t+3*r*a*a*i+a*a*a*n}function dp(a,e,t,i,n){let r=1-a;return 3*r*r*(t-e)+6*r*a*(i-t)+3*a*a*(n-i)}function sp(a,e,t,i,n){let r=(a-e)/(n-e);for(let d=0;d<8;d++){let s=tf(r,e,t,i,n)-a;if(Math.abs(s)<1e-10)break;let o=dp(r,e,t,i,n);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-s/o))}return r}var Ui=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Pd(e.settings)&&(i.settings={inTangents:qa(e.settings.inTangents,Array),outTangents:qa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Od(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jn:t=this.InterpolantFactoryMethodDiscrete;break;case Fd:t=this.InterpolantFactoryMethodLinear;break;case Ld:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jn;case this.InterpolantFactoryMethodLinear:return Fd;case this.InterpolantFactoryMethodSmooth:return Ld;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Pd(this.settings)&&(ll(this.settings.inTangents,e),ll(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Pd(this.settings)&&(fl(this.settings.inTangents,e),fl(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,d=n-1;for(;r!==n&&i[r]<e;)++r;for(;d!==-1&&i[d]>t;)--d;if(++d,r!==0||d!==n){r>=d&&(d=Math.max(d,1),r=d-1);let s=this.getValueSize();this.times=i.slice(r,d),this.values=this.values.slice(r*s,d*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),e=!1);let d=null;for(let s=0;s!==r;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){ve("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(d!==null&&d>o){ve("KeyframeTrack: Out of order keys.",this,s,o,d),e=!1;break}d=o}if(n!==void 0&&gu(n))for(let s=0,o=n.length;s!==o;++s){let c=n[s];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ld,r=e.length-1,d=1;for(let s=1;s<r;++s){let o=!1,c=e[s],h=e[s+1];if(c!==h&&(s!==1||c!==e[0]))if(n)o=!0;else{let l=s*i,f=l-i,u=l+i;for(let m=0;m!==i;++m){let b=t[l+m];if(b!==t[f+m]||b!==t[u+m]){o=!0;break}}}if(o){if(s!==d){e[d]=e[s];let l=s*i,f=d*i;for(let u=0;u!==i;++u)t[f+u]=t[l+u]}++d}}if(r>0){e[d]=e[r];for(let s=r*i,o=d*i,c=0;c!==i;++c)t[o+c]=t[s+c];++d}return d!==e.length?(this.times=e.slice(0,d),this.values=t.slice(0,d*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Pd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ll(a,e){for(let t=0,i=a.length;t!==i;t+=2)a[t]+=e}function fl(a,e){for(let t=0,i=a.length;t!==i;t+=2)a[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Fd;var da=class extends Ui{constructor(e,t,i){super(e,t,i)}};da.prototype.ValueTypeName="bool";da.prototype.ValueBufferType=Array;da.prototype.DefaultInterpolation=jn;da.prototype.InterpolantFactoryMethodLinear=void 0;da.prototype.InterpolantFactoryMethodSmooth=void 0;var qd=class extends Ui{constructor(e,t,i,n){super(e,t,i,n)}};qd.prototype.ValueTypeName="color";var Gd=class extends Ui{constructor(e,t,i,n){super(e,t,i,n)}};Gd.prototype.ValueTypeName="number";var zd=class extends ra{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,d=this.sampleValues,s=this.valueSize,o=(i-t)/(n-t),c=e*s;for(let h=c+s;c!==h;c+=4)A0.slerpFlat(r,0,d,c-s,d,c,o);return r}},sr=class extends Ui{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new zd(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Ui{constructor(e,t,i){super(e,t,i)}};sa.prototype.ValueTypeName="string";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=jn;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Wd=class extends Ui{constructor(e,t,i,n){super(e,t,i,n)}};Wd.prototype.ValueTypeName="vector";var Hd={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(ul(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!ul(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function ul(a){try{let e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var es=class{constructor(e,t,i){let n=this,r=!1,d=0,s=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,r===!1&&n.onStart!==void 0&&n.onStart(h,d,s),r=!0},this.itemEnd=function(h){d++,n.onProgress!==void 0&&n.onProgress(h,d,s),d===s&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);return l!==-1&&c.splice(l,2),this},this.getHandler=function(h){for(let l=0,f=c.length;l<f;l+=2){let u=c[l],m=c[l+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new es,ln=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=new WeakMap,ts=class extends ln{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,d=Hd.get(`image:${e}`);if(d!==void 0){if(d.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(d),r.manager.itemEnd(e)},0);else{let l=Ga.get(d);l===void 0&&(l=[],Ga.set(d,l)),l.push({onLoad:t,onError:n})}return d}let s=nn("img");function o(){h(),t&&t(this);let l=Ga.get(this)||[];for(let f=0;f<l.length;f++){let u=l[f];u.onLoad&&u.onLoad(this)}Ga.delete(this),r.manager.itemEnd(e)}function c(l){h(),n&&n(l),Hd.remove(`image:${e}`);let f=Ga.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onError&&m.onError(l)}Ga.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",c,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Hd.add(`image:${e}`,s),r.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}};var fn=class extends ln{constructor(e){super(e)}load(e,t,i,n){let r=new si,d=new ts(this.manager);return d.setPriority(this.priority),d.setCache(this.cache),d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(s){r.image=s,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}};var bd=new Q,$d=new A0,D0=new Q,Ba=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bd,$d,D0),D0.x===1&&D0.y===1&&D0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,$d,D0.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(bd,$d,D0),D0.x===1&&D0.y===1&&D0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,$d,D0.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ia=new Q,pl=new Ke,ml=new Ke,di=class extends Ba{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gd*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ia.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ia.x,ia.y).multiplyScalar(-e/ia.z),ia.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ia.x,ia.y).multiplyScalar(-e/ia.z)}getViewSize(e,t){return this.getViewBounds(e,pl,ml),t.subVectors(ml,pl)}setViewOffset(e,t,i,n,r,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,d=this.view;if(this.view!==null&&this.view.enabled){let o=d.fullWidth,c=d.fullHeight;r+=d.offsetX*n/o,t-=d.offsetY*i/c,n*=d.width/o,i*=d.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var is=class extends Ba{constructor(e=-1,t=1,i=1,n=-1,r=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,d=i+e,s=n+t,o=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,d=r+c*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(r,d,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var za=-90,Wa=1,un=class extends _i{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(za,Wa,e,t);n.layers=this.layers,this.add(n);let r=new di(za,Wa,e,t);r.layers=this.layers,this.add(r);let d=new di(za,Wa,e,t);d.layers=this.layers,this.add(d);let s=new di(za,Wa,e,t);s.layers=this.layers,this.add(s);let o=new di(za,Wa,e,t);o.layers=this.layers,this.add(o);let c=new di(za,Wa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,d,s,o]=t;for(let c of t)this.remove(c);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Kn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,d,s,o,c,h]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(l,f,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},as=class extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",op=new RegExp("["+Yc+"]","g"),Nc="[^"+Yc+"]",cp="[^"+Yc.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",Nc),lp=/(WCOD+)?/.source.replace("WCOD",cp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),pp=new RegExp("^"+hp+lp+fp+up+"$"),mp=["material","materials","bones","map"],Ad=["__proto__","constructor","prototype"],oc=class{constructor(e,t,i){let n=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class a{constructor(e,t,i){this.path=t,this.parsedPath=i||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,i):new a(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);mp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let d=0;d<r.length;d++){let s=r[d];if(s.name===t||s.uuid===t)return s;let o=i(s.children);if(o)return o}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ad.includes(i)||Ad.includes(t.objectIndex)||Ad.includes(n)||Ad.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let d=e[n];if(d===void 0){let c=t.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(d[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=d,this.propertyIndex=r}else d.fromArray!==void 0&&d.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=d):Array.isArray(d)?(o=this.BindingType.EntireArray,this.resolvedProperty=d):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=oc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X$=new Float32Array(1);var cc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};function kc(a,e,t,i){let n=Dp(i);switch(t){case Uc:return a*e;case os:return a*e/n.components*n.byteLength;case cs:return a*e/n.components*n.byteLength;case ha:return a*e*2/n.components*n.byteLength;case hs:return a*e*2/n.components*n.byteLength;case Cc:return a*e*3/n.components*n.byteLength;case gi:return a*e*4/n.components*n.byteLength;case ls:return a*e*4/n.components*n.byteLength;case lr:case fr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ur:case pr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case us:case ms:return Math.max(a,16)*Math.max(e,8)/4;case fs:case ps:return Math.max(a,8)*Math.max(e,8)/2;case Ds:case Ps:case $s:case As:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case bs:case mr:case Ls:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Is:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Hs:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Ms:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Ts:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Bs:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Rs:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Es:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Us:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Cs:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Ss:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Fs:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case gs:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Js:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case xs:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Xs:case Qs:case ys:return Math.ceil(a/4)*Math.ceil(e/4)*16;case vs:case Ys:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Dr:case Ns:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(a){switch(a){case Di:case Tc:return{byteLength:1,components:1};case Dn:case Bc:case Fi:return{byteLength:2,components:1};case ds:case ss:return{byteLength:2,components:4};case Ci:case rs:case Si:return{byteLength:4,components:1};case Rc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tf(){let a=null,e=!1,t=null,i=null;function n(r,d){i=a.requestAnimationFrame(n),t(r,d)}return{start:function(){e!==!0&&t!==null&&a!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function bp(a){let e=new WeakMap;function t(o,c){let h=o.array,l=o.usage,f=h.byteLength,u=a.createBuffer();a.bindBuffer(c,u),a.bufferData(c,h,l),o.onUploadCallback();let m;if(h instanceof Float32Array)m=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=a.HALF_FLOAT;else if(h instanceof Uint16Array)m=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=a.SHORT;else if(h instanceof Uint32Array)m=a.UNSIGNED_INT;else if(h instanceof Int32Array)m=a.INT;else if(h instanceof Int8Array)m=a.BYTE;else if(h instanceof Uint8Array)m=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,h){let l=c.array,f=c.updateRanges;if(a.bindBuffer(h,o),f.length===0)a.bufferSubData(h,0,l);else{f.sort(n);let u=0;for(let m=1;m<f.length;m++){let b=f[u],p=f[m];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++u,f[u]=p)}f.length=u+1;for(let m=0,b=f.length;m<b;m++){let p=f[m];a.bufferSubData(h,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function d(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(a.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:d,update:s}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,h2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,l2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f2=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,D2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,P2=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,L2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E2=`#if defined( USE_POINTS_UV )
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
#endif`,U2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J2=`#ifdef USE_MORPHTARGETS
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
#endif`,x2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N2=`#ifdef USE_NORMALMAP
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
#endif`,j2=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Z2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,am=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Xm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,ym=`#define NORMAL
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
}`,vm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ym=`#define PHONG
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
}`,Nm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,km=`#define STANDARD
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
}`,jm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Vm=`#define TOON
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
}`,Zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Km=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,qm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:$p,alphahash_pars_fragment:Ap,alphamap_fragment:Lp,alphamap_pars_fragment:Ip,alphatest_fragment:Hp,alphatest_pars_fragment:Mp,aomap_fragment:Tp,aomap_pars_fragment:Bp,batching_pars_vertex:Rp,batching_vertex:Ep,begin_vertex:Up,beginnormal_vertex:Cp,bsdfs:Sp,iridescence_fragment:Fp,bumpmap_pars_fragment:gp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:Qp,color_fragment:yp,color_pars_fragment:vp,color_pars_vertex:Yp,color_vertex:Np,common:kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Zp,emissivemap_fragment:Kp,emissivemap_pars_fragment:wp,colorspace_fragment:_p,colorspace_pars_fragment:Op,envmap_fragment:qp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:zp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:h2,envmap_vertex:e2,fog_vertex:t2,fog_pars_vertex:i2,fog_fragment:a2,fog_pars_fragment:n2,gradientmap_pars_fragment:r2,lightmap_pars_fragment:d2,lights_lambert_fragment:s2,lights_lambert_pars_fragment:o2,lights_pars_begin:c2,lights_toon_fragment:l2,lights_toon_pars_fragment:f2,lights_phong_fragment:u2,lights_phong_pars_fragment:p2,lights_physical_fragment:m2,lights_physical_pars_fragment:D2,lights_fragment_begin:P2,lights_fragment_maps:b2,lights_fragment_end:$2,lightprobes_pars_fragment:A2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:I2,logdepthbuf_pars_vertex:H2,logdepthbuf_vertex:M2,map_fragment:T2,map_pars_fragment:B2,map_particle_fragment:R2,map_particle_pars_fragment:E2,metalnessmap_fragment:U2,metalnessmap_pars_fragment:C2,morphinstance_vertex:S2,morphcolor_vertex:F2,morphnormal_vertex:g2,morphtarget_pars_vertex:J2,morphtarget_vertex:x2,normal_fragment_begin:X2,normal_fragment_maps:Q2,normal_pars_fragment:y2,normal_pars_vertex:v2,normal_vertex:Y2,normalmap_pars_fragment:N2,clearcoat_normal_fragment_begin:k2,clearcoat_normal_fragment_maps:j2,clearcoat_pars_fragment:V2,iridescence_pars_fragment:Z2,opaque_fragment:K2,packing:w2,premultiplied_alpha_fragment:_2,project_vertex:O2,dithering_fragment:q2,dithering_pars_fragment:G2,roughnessmap_fragment:z2,roughnessmap_pars_fragment:W2,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:im,shadowmask_pars_fragment:am,skinbase_vertex:nm,skinning_pars_vertex:rm,skinning_vertex:dm,skinnormal_vertex:sm,specularmap_fragment:om,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:lm,transmission_fragment:fm,transmission_pars_fragment:um,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:Dm,worldpos_vertex:Pm,background_vert:bm,background_frag:$m,backgroundCube_vert:Am,backgroundCube_frag:Lm,cube_vert:Im,cube_frag:Hm,depth_vert:Mm,depth_frag:Tm,distance_vert:Bm,distance_frag:Rm,equirect_vert:Em,equirect_frag:Um,linedashed_vert:Cm,linedashed_frag:Sm,meshbasic_vert:Fm,meshbasic_frag:gm,meshlambert_vert:Jm,meshlambert_frag:xm,meshmatcap_vert:Xm,meshmatcap_frag:Qm,meshnormal_vert:ym,meshnormal_frag:vm,meshphong_vert:Ym,meshphong_frag:Nm,meshphysical_vert:km,meshphysical_frag:jm,meshtoon_vert:Vm,meshtoon_frag:Zm,points_vert:Km,points_frag:wm,shadow_vert:_m,shadow_frag:Om,sprite_vert:qm,sprite_frag:Gm},Ar=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new tr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new na(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Ra});r.uniforms.tEquirect.value=t;let d=new st(n,r),s=t.minFilter;return t.minFilter===Y0&&(t.minFilter=xt),new un(1,10,this).update(e,d),t.minFilter=s,d.geometry.dispose(),d.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,i,n);e.setRenderTarget(r)}},Zs=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new un(1,10,null),this._boxMesh=new st(new na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===v0||e.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let d=e.width>>t;e.viewport.set(0,0,d,d),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ks(a,e,t){return new Ar(a,{minFilter:Y0,generateMipmaps:e,type:Fi,colorSpace:Vn,depthBuffer:t})}function bn(a,e,t){return new we({name:a,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:ti,blending:Ra,depthTest:!1,depthWrite:!1})}function nf(a){return bn(a+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rf(a){return bn(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zm=256,df=256,Wm=512,Zc=class{constructor(e){this._cubeMapGenerator=new Zs(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,d=Math.min(Math.max(ks(6/r),16),zm),s=Math.min(2*d,df),o=2/s,c=2/d,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==d&&(i.dispose(),i=null),i===null&&(i=Ks(d,!1,!1),i.texture.minFilter=xt);let l=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eD());let f=this._blurMaterial.uniforms;return f.envMap.value=l.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(l.width/s),f.sourceSize.value=s,f.radius.value=d>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===v0||e.mapping===ca?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ks(n),df),Wm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ks(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eD(){return bn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $e={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},M0={basic:{uniforms:oi([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:oi([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:oi([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:oi([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:oi([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new et(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:oi([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:oi([$e.points,$e.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:oi([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:oi([$e.common,$e.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:oi([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:oi([$e.sprite,$e.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:oi([$e.common,$e.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:oi([$e.lights,$e.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};M0.physical={uniforms:oi([M0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var js={r:0,b:0,g:0},tD=new Ge,Bf=new je;Bf.set(-1,0,0,0,1,0,0,0,1);function iD(a,e,t,i,n,r){let d=new et(0),s=n===!0?0:1,o,c,h=null,l=0,f=null,u=new WeakMap,m=null;function b(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let P=A.mapping;(P===v0||P===ca||P===cr||P===hr)&&M.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(M):A=e.get(A)}return A}function p(M){let A=M.background,P=u.get(M);P===void 0&&(P={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){P.texture.removeEventListener("dispose",P.onTextureDispose),P.texture=null,P.renderTarget.dispose(),P.renderTarget=null}},u.set(M,P));let H=M.backgroundBlurriness;if(P.texture!==A||P.version!==A.pmremVersion||P.blurriness!==H){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Zc(a)),P.renderTarget=m.fromTexture(A,H,P.renderTarget),P.texture!==A&&(P.texture!==null&&P.texture.removeEventListener("dispose",P.onTextureDispose),A.addEventListener("dispose",P.onTextureDispose),P.texture=A),P.version=A.pmremVersion,P.blurriness=H}return P.renderTarget.texture}function D(M){let A=!1,P=b(M);P===null?I(d,s):P&&P.isColor&&(I(P,1),A=!0);let H=a.xr.getEnvironmentBlendMode();H==="additive"?t.buffers.color.setClear(0,0,0,1,r):H==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(a.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function $(M,A){let P=b(A);P&&P.isCubeTexture?(c===void 0&&(c=new st(new na(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Ca(M0.backgroundCube.uniforms),vertexShader:M0.backgroundCube.vertexShader,fragmentShader:M0.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(H,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=P,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tD.makeRotationFromEuler(A.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=dt.getTransfer(P.colorSpace)!==ft,(h!==P||l!==P.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,h=P,l=P.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(o===void 0&&(o=new st(new Ai(2,2),new we({name:"BackgroundMaterial",uniforms:Ca(M0.background.uniforms),vertexShader:M0.background.vertexShader,fragmentShader:M0.background.fragmentShader,side:oa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=P,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=dt.getTransfer(P.colorSpace)!==ft,P.matrixAutoUpdate===!0&&P.updateMatrix(),o.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||l!==P.version||f!==a.toneMapping)&&(o.material.needsUpdate=!0,h=P,l=P.version,f=a.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function I(M,A){M.getRGB(js,vc(a)),t.buffers.color.setClear(js.r,js.g,js.b,A,r)}function L(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return d},setClearColor:function(M,A=1){d.set(M),s=A,I(d,s)},getClearAlpha:function(){return s},setClearAlpha:function(M){s=M,I(d,s)},render:D,addToRenderList:$,dispose:L}}function aD(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,d=!1;function s(C,g,S,x,k){let O=!1,N=l(C,x,S,g);r!==N&&(r=N,c(r.object)),O=u(C,x,S,k),O&&m(C,x,S,k),k!==null&&e.update(k,a.ELEMENT_ARRAY_BUFFER),(O||d)&&(d=!1,L(C,g,S,x),k!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function o(){return a.createVertexArray()}function c(C){return a.bindVertexArray(C)}function h(C){return a.deleteVertexArray(C)}function l(C,g,S,x){let k=x.wireframe===!0,O=i[g.id];O===void 0&&(O={},i[g.id]=O);let N=C.isInstancedMesh===!0?C.id:0,_=O[N];_===void 0&&(_={},O[N]=_);let Z=_[S.id];Z===void 0&&(Z={},_[S.id]=Z);let W=Z[k];return W===void 0&&(W=f(o()),Z[k]=W),W}function f(C){let g=[],S=[],x=[];for(let k=0;k<t;k++)g[k]=0,S[k]=0,x[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:S,attributeDivisors:x,object:C,attributes:{},index:null}}function u(C,g,S,x){let k=r.attributes,O=g.attributes,N=0,_=S.getAttributes();for(let Z in _)if(_[Z].location>=0){let pe=k[Z],me=O[Z];if(me===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(me=C.instanceColor)),pe===void 0||pe.attribute!==me||me&&pe.data!==me.data)return!0;N++}return r.attributesNum!==N||r.index!==x}function m(C,g,S,x){let k={},O=g.attributes,N=0,_=S.getAttributes();for(let Z in _)if(_[Z].location>=0){let pe=O[Z];pe===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor));let me={};me.attribute=pe,pe&&pe.data&&(me.data=pe.data),k[Z]=me,N++}r.attributes=k,r.attributesNum=N,r.index=x}function b(){let C=r.newAttributes;for(let g=0,S=C.length;g<S;g++)C[g]=0}function p(C){D(C,0)}function D(C,g){let S=r.newAttributes,x=r.enabledAttributes,k=r.attributeDivisors;S[C]=1,x[C]===0&&(a.enableVertexAttribArray(C),x[C]=1),k[C]!==g&&(a.vertexAttribDivisor(C,g),k[C]=g)}function $(){let C=r.newAttributes,g=r.enabledAttributes;for(let S=0,x=g.length;S<x;S++)g[S]!==C[S]&&(a.disableVertexAttribArray(S),g[S]=0)}function I(C,g,S,x,k,O,N){N===!0?a.vertexAttribIPointer(C,g,S,k,O):a.vertexAttribPointer(C,g,S,x,k,O)}function L(C,g,S,x){b();let k=x.attributes,O=S.getAttributes(),N=g.defaultAttributeValues;for(let _ in O){let Z=O[_];if(Z.location>=0){let W=k[_];if(W===void 0&&(_==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),_==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){let pe=W.normalized,me=W.itemSize,se=e.get(W);if(se===void 0)continue;let j=se.buffer,oe=se.type,Ie=se.bytesPerElement,Fe=oe===a.INT||oe===a.UNSIGNED_INT||W.gpuType===rs;if(W.isInterleavedBufferAttribute){let Ae=W.data,_e=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,vt=W.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Xe=0;Xe<Z.locationSize;Xe++)D(Z.location+Xe,Ae.meshPerAttribute);C.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Xe=0;Xe<Z.locationSize;Xe++)p(Z.location+Xe);a.bindBuffer(a.ARRAY_BUFFER,j);for(let Xe=0;Xe<Z.locationSize;Xe++)I(Z.location+Xe,me/Z.locationSize,oe,pe,_e*Ie,(vt+me/Z.locationSize*Xe)*Ie,Fe)}else{if(W.isInstancedBufferAttribute){for(let Ae=0;Ae<Z.locationSize;Ae++)D(Z.location+Ae,W.meshPerAttribute);C.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)p(Z.location+Ae);a.bindBuffer(a.ARRAY_BUFFER,j);for(let Ae=0;Ae<Z.locationSize;Ae++)I(Z.location+Ae,me/Z.locationSize,oe,pe,me*Ie,me/Z.locationSize*Ae*Ie,Fe)}}else if(N!==void 0){let pe=N[_];if(pe!==void 0)switch(pe.length){case 2:a.vertexAttrib2fv(Z.location,pe);break;case 3:a.vertexAttrib3fv(Z.location,pe);break;case 4:a.vertexAttrib4fv(Z.location,pe);break;default:a.vertexAttrib1fv(Z.location,pe)}}}}$()}function M(){R();for(let C in i){let g=i[C];for(let S in g){let x=g[S];for(let k in x){let O=x[k];for(let N in O)h(O[N].object),delete O[N];delete x[k]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;let g=i[C.id];for(let S in g){let x=g[S];for(let k in x){let O=x[k];for(let N in O)h(O[N].object),delete O[N];delete x[k]}}delete i[C.id]}function P(C){for(let g in i){let S=i[g];for(let x in S){let k=S[x];if(k[C.id]===void 0)continue;let O=k[C.id];for(let N in O)h(O[N].object),delete O[N];delete k[C.id]}}}function H(C){for(let g in i){let S=i[g],x=C.isInstancedMesh===!0?C.id:0,k=S[x];if(k!==void 0){for(let O in k){let N=k[O];for(let _ in N)h(N[_].object),delete N[_];delete k[O]}delete S[x],Object.keys(S).length===0&&delete i[g]}}}function R(){E(),d=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:R,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfObject:H,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:p,disableUnusedAttributes:$}}function nD(a,e,t){let i;function n(o){i=o}function r(o,c){a.drawArrays(i,o,c),t.update(c,i,1)}function d(o,c,h){h!==0&&(a.drawArraysInstanced(i,o,c,h),t.update(c,i,h))}function s(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=d,this.renderMultiDraw=s}function rD(a,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function d(P){return!(P!==gi&&i.convert(P)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(P){let H=P===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Di&&P!==Si&&!H&&i.convert(P)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function o(P){if(P==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&l===!1;t.reversedDepthBuffer===!0&&l===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=a.getParameter(a.MAX_TEXTURE_SIZE),p=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),D=a.getParameter(a.MAX_VERTEX_ATTRIBS),$=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),I=a.getParameter(a.MAX_VARYING_VECTORS),L=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),M=a.getParameter(a.MAX_SAMPLES),A=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:d,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:p,maxAttributes:D,maxVertexUniforms:$,maxVaryings:I,maxFragmentUniforms:L,maxSamples:M,samples:A}}function dD(a){let e=this,t=null,i=0,n=!1,r=!1,d=new r0,s=new je,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let u=l.length!==0||f||i!==0||n;return n=f,i=l.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=h(l,f,0)},this.setState=function(l,f,u){let m=l.clippingPlanes,b=l.clipIntersection,p=l.clipShadows,D=a.get(l);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let $=r?0:i,I=$*4,L=D.clippingState||null;o.value=L,L=h(m,f,I,u);for(let M=0;M!==I;++M)L[M]=t[M];D.clippingState=L,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=$}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(l,f,u,m){let b=l!==null?l.length:0,p=null;if(b!==0){if(p=o.value,m!==!0||p===null){let D=u+b*4,$=f.matrixWorldInverse;s.getNormalMatrix($),(p===null||p.length<D)&&(p=new Float32Array(D));for(let I=0,L=u;I!==b;++I,L+=4)d.copy(l[I]).applyMatrix4($,s),d.normal.toArray(p,L),p[L+3]=d.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var sf=256,sD=3,oD=20,Rf=256,Ef=16,cD=3,hD=new Q,lD=new et,ws=class a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zs(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:d=256,position:s=hD}=r,o=this._renderer;this._setSize(d);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let l=o.autoClear,f=o.autoClearColor,u=o.autoClearDepth,m=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(lD));let p=new un(i,n,h);return p.position.copy(s),p.update(o,e),o.autoClear=l,o.autoClearColor=f,o.autoClearDepth=u,o.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,ks(e))}_fromTexture(e,t){e.mapping===v0||e.mapping===ca?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ks(e,!1,!1),i=Math.log2(e)-sD;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ks(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fD(),this._integrationMaterial=uD());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ef);for(let d=0;d<=i;d++){let s=a.lodToRoughness(d,i);if(d>i-cD)r.roughness.value=s,this._cubeMapGenerator.render(e,d,this._integrationMaterial);else{let o=s>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(s,4)))+.5:0;n.roughness.value=s,n.lodBias.value=o,this._cubeMapGenerator.render(e,d,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pD());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function fD(){return bn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uD(){return bn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pD(){return bn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oD}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mD(a){let e=new WeakMap,t=new WeakMap,i=null;function n(f,u=!1){return f==null?null:u?d(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===cr||u===hr)if(e.has(f)){let m=e.get(f).texture;return s(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let b=new Ar(m.height);return b.fromEquirectangularTexture(a,f),e.set(f,b),f.addEventListener("dispose",c),s(b.texture,f.mapping)}else return null}}return f}function d(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===cr||u===hr,b=u===v0||u===ca;if(m||b){let p=t.get(f),D=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==D)return i===null&&(i=new ws(a)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let $=f.image;return m&&$&&$.height>0||b&&$&&o($)?(i===null&&(i=new ws(a)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function s(f,u){return u===cr?f.mapping=v0:u===hr&&(f.mapping=ca),f}function o(f){let u=0,m=6;for(let b=0;b<m;b++)f[b]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function l(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:l}}function DD(a){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=a.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&d0("WebGLRenderer: "+i+" extension not supported."),n}}}function PD(a,e,t,i){let n={},r=new WeakMap,d=new FinalizationRegistry(m=>delete n[m]);function s(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",s),delete n[m.id],d.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,b){return n[b.id]!==void 0||(b.addEventListener("dispose",s),n[b.id]=new WeakRef(b),d.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let p in b)e.update(b[p],a.ARRAY_BUFFER)}function l(m){let b=m.index,p=m.attributes.position,D=0;if(p===void 0)return;let $=b!==null?b.count:p.count-1,I=p.count>=65535?zn:Gn,L=new I(Math.ceil($/3)*6,1),M=L.array;if(b!==null){let P=b.array;D=b.version;for(let H=0,R=0;H<$;H+=3){let E=P[H+0],C=P[H+1],g=P[H+2];M[R++]=E,M[R++]=C,M[R++]=C,M[R++]=g,M[R++]=g,M[R++]=E}}else{D=p.version;for(let P=0,H=0;P<$;P+=3){let R=P+0,E=P+1,C=P+2;M[H++]=R,M[H++]=E,M[H++]=E,M[H++]=C,M[H++]=C,M[H++]=R}}L.version=D;let A=r.get(m);A&&e.remove(A),r.set(m,L)}function f(m){let b=r.get(m);if(b){let p=m.index;p!==null&&b.version<p.version&&l(m)}else l(m);return r.get(m)}function u(){for(let m in n){let b=n[m].deref();b!==void 0&&o(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function bD(a,e,t){let i;function n(l){i=l}let r,d;function s(l){r=l.type,d=l.bytesPerElement}function o(l,f){a.drawElements(i,f,r,l*d),t.update(f,i,1)}function c(l,f,u){u!==0&&(a.drawElementsInstanced(i,f,r,l*d,u),t.update(f,i,u))}function h(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,l,0,u);let b=0;for(let p=0;p<u;p++)b+=f[p];t.update(b,i,1)}this.setMode=n,this.setIndex=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function $D(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,d,s){switch(t.calls++,d){case a.TRIANGLES:t.triangles+=s*(r/3);break;case a.LINES:t.lines+=s*(r/2);break;case a.LINE_STRIP:t.lines+=s*(r-1);break;case a.LINE_LOOP:t.lines+=s*r;break;case a.POINTS:t.points+=s*r;break;default:ve("WebGLInfo: Unknown draw mode:",d);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function AD(a,e,t){let i=new WeakMap,n=new It;function r(d,s,o){let c=d.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=h!==void 0?h.length:0,f=i.get(s);if(f===void 0||f.count!==l){let R=function(){P.dispose(),i.delete(s),s.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let u=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,b=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],D=s.morphAttributes.normal||[],$=s.morphAttributes.color||[],I=0;u===!0&&(I=1),m===!0&&(I=2),b===!0&&(I=3);let L=s.attributes.position.count*I,M=1;L>e.maxTextureSize&&(M=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let A=new Float32Array(L*M*4*l),P=new wn(A,L,M,l);P.type=Si,P.needsUpdate=!0;let H=I*4;for(let E=0;E<l;E++){let C=p[E],g=D[E],S=$[E],x=L*M*4*E;for(let k=0;k<C.count;k++){let O=k*H;u===!0&&(n.fromBufferAttribute(C,k),A[x+O+0]=n.x,A[x+O+1]=n.y,A[x+O+2]=n.z,A[x+O+3]=0),m===!0&&(n.fromBufferAttribute(g,k),A[x+O+4]=n.x,A[x+O+5]=n.y,A[x+O+6]=n.z,A[x+O+7]=0),b===!0&&(n.fromBufferAttribute(S,k),A[x+O+8]=n.x,A[x+O+9]=n.y,A[x+O+10]=n.z,A[x+O+11]=S.itemSize===4?n.w:1)}}f={count:l,texture:P,size:new Ke(L,M)},i.set(s,f),s.addEventListener("dispose",R)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)o.getUniforms().setValue(a,"morphTexture",d.morphTexture,t);else{let u=0;for(let b=0;b<c.length;b++)u+=c[b];let m=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(a,"morphTargetBaseInfluence",m),o.getUniforms().setValue(a,"morphTargetInfluences",c)}o.getUniforms().setValue(a,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(a,"morphTargetsTextureSize",f.size)}return{update:r}}function LD(a,e,t,i,n){let r=new WeakMap;function d(c){let h=n.render.frame,l=c.geometry,f=e.get(c,l);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,a.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function s(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:d,dispose:s}}var ID={[Dc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[bc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function HD(a,e,t,i,n,r){let d=new mi(e,t,{type:a,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,o=null,c=null,h=new ht;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let l=new jd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new st(h,l),u=new is(-1,1,1,-1,0,1),m=null,b=null,p=!1,D,$=null,I=[],L=!1,M=performance.now();this.setSize=function(A,P){d.setSize(A,P),s!==null&&s.setSize(A,P),o!==null&&o.setSize(A,P);for(let H=0;H<I.length;H++){let R=I[H];R.setSize&&R.setSize(A,P)}},this.setEffects=function(A){I=A,L=I.length>0&&I[0].isRenderPass===!0;let P=d.width,H=d.height;I.length>0&&s===null&&(s=new mi(P,H,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),o=new mi(P,H,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&I.some(E=>E.needsDepthTexture===!0);R!==(d.depthTexture!==null)&&(R===!0&&c===null&&(c=new c0(P,H),r===!0&&(c.format=I0,c.type=Ua)),d.dispose(),d.depthTexture=R?c:null,d.resolveDepthBuffer=R,d.storeMultisampledDepthBuffer=R);for(let E=0;E<I.length;E++){let C=I[E];C.setSize&&C.setSize(P,H),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,P){if(p||A.toneMapping===L0&&I.length===0)return!1;if($=P,P!==null){let H=P.width,R=P.height;(d.width!==H||d.height!==R)&&this.setSize(H,R)}return L===!1&&A.setRenderTarget(d),D=A.toneMapping,A.toneMapping=L0,!0},this.hasRenderPass=function(){return L},this.end=function(A){A.toneMapping=D,p=!0;let P=performance.now(),H=(P-M)/1e3;M=P;let R=d,E=s;for(let C=0;C<I.length;C++){let g=I[C];g.enabled!==!1&&(g.render(A,E,R,H),g.needsSwap!==!1&&(R=E,E=E===s?o:s))}if(m!==A.outputColorSpace||b!==A.toneMapping){m=A.outputColorSpace,b=A.toneMapping,l.defines={},dt.getTransfer(m)===ft&&(l.defines.SRGB_TRANSFER="");let C=ID[b];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=R.texture,A.setRenderTarget($),A.render(f,u),$=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){d.dispose(),s!==null&&s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),l.dispose()}}var Uf=new si,Cf=new c0(1,1),Sf=new ir(1),Ff=new wn,gf=new sn,Jf=new tr,of=[],cf=[],hf=new Float32Array(16),lf=new Float32Array(9),ff=new Float32Array(4);function $n(a,e,t){let i=a[0];if(i<=0||i>0)return a;let n=e*t,r=of[n];if(r===void 0&&(r=new Float32Array(n),of[n]=r),e!==0){i.toArray(r,0);for(let d=1,s=0;d!==e;++d)s+=t,a[d].toArray(r,s)}return r}function _t(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function Ot(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Os(a,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function MD(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function TD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2fv(this.addr,e),Ot(t,e)}}function BD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;a.uniform3fv(this.addr,e),Ot(t,e)}}function RD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4fv(this.addr,e),Ot(t,e)}}function ED(a,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(_t(t,i))return;ff.set(i),a.uniformMatrix2fv(this.addr,!1,ff),Ot(t,i)}}function UD(a,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(_t(t,i))return;lf.set(i),a.uniformMatrix3fv(this.addr,!1,lf),Ot(t,i)}}function CD(a,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(_t(t,i))return;hf.set(i),a.uniformMatrix4fv(this.addr,!1,hf),Ot(t,i)}}function SD(a,e){let t=this.cache;e=Number(e),t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function FD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2iv(this.addr,e),Ot(t,e)}}function gD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3iv(this.addr,e),Ot(t,e)}}function JD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4iv(this.addr,e),Ot(t,e)}}function xD(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function XD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;a.uniform2uiv(this.addr,e),Ot(t,e)}}function QD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;a.uniform3uiv(this.addr,e),Ot(t,e)}}function yD(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;a.uniform4uiv(this.addr,e),Ot(t,e)}}function qs(a){return a.version===0&&(a.compareFunction=Jc,a.needsUpdate=!0),a}function vD(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let r;this.type===a.SAMPLER_2D_SHADOW?r=qs(Cf):r=Uf,t.setTexture2D(e||r,n)}function YD(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||gf,n)}function ND(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let r;this.type===a.SAMPLER_CUBE_SHADOW?r=qs(Sf):r=Jf,t.setTextureCube(e||r,n)}function kD(a,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ff,n)}function jD(a){switch(a){case 5126:return MD;case 35664:return TD;case 35665:return BD;case 35666:return RD;case 35674:return ED;case 35675:return UD;case 35676:return CD;case 5124:case 35670:return SD;case 35667:case 35671:return FD;case 35668:case 35672:return gD;case 35669:case 35673:return JD;case 5125:return xD;case 36294:return XD;case 36295:return QD;case 36296:return yD;case 35678:case 36198:case 36298:case 36306:case 35682:return vD;case 35679:case 36299:case 36307:return YD;case 35680:case 36300:case 36308:case 36293:return ND;case 36289:case 36303:case 36311:case 36292:return kD}}function VD(a,e){a.uniform1fv(this.addr,e)}function ZD(a,e){let t=$n(e,this.size,2);a.uniform2fv(this.addr,t)}function KD(a,e){let t=$n(e,this.size,3);a.uniform3fv(this.addr,t)}function wD(a,e){let t=$n(e,this.size,4);a.uniform4fv(this.addr,t)}function _D(a,e){let t=$n(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function OD(a,e){let t=$n(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function qD(a,e){let t=$n(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function GD(a,e){a.uniform1iv(this.addr,e)}function zD(a,e){a.uniform2iv(this.addr,e)}function WD(a,e){a.uniform3iv(this.addr,e)}function eP(a,e){a.uniform4iv(this.addr,e)}function tP(a,e){a.uniform1uiv(this.addr,e)}function iP(a,e){a.uniform2uiv(this.addr,e)}function aP(a,e){a.uniform3uiv(this.addr,e)}function nP(a,e){a.uniform4uiv(this.addr,e)}function rP(a,e,t){let i=this.cache,n=e.length,r=Os(t,n);_t(i,r)||(a.uniform1iv(this.addr,r),Ot(i,r));let d;this.type===a.SAMPLER_2D_SHADOW?d=qs(Cf):d=Uf;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||d,r[s])}function dP(a,e,t){let i=this.cache,n=e.length,r=Os(t,n);_t(i,r)||(a.uniform1iv(this.addr,r),Ot(i,r));for(let d=0;d!==n;++d)t.setTexture3D(e[d]||gf,r[d])}function sP(a,e,t){let i=this.cache,n=e.length,r=Os(t,n);_t(i,r)||(a.uniform1iv(this.addr,r),Ot(i,r));let d;this.type===a.SAMPLER_CUBE_SHADOW?d=qs(Sf):d=Jf;for(let s=0;s!==n;++s)t.setTextureCube(e[s]||d,r[s])}function oP(a,e,t){let i=this.cache,n=e.length,r=Os(t,n);_t(i,r)||(a.uniform1iv(this.addr,r),Ot(i,r));for(let d=0;d!==n;++d)t.setTexture2DArray(e[d]||Ff,r[d])}function cP(a){switch(a){case 5126:return VD;case 35664:return ZD;case 35665:return KD;case 35666:return wD;case 35674:return _D;case 35675:return OD;case 35676:return qD;case 5124:case 35670:return GD;case 35667:case 35671:return zD;case 35668:case 35672:return WD;case 35669:case 35673:return eP;case 5125:return tP;case 36294:return iP;case 36295:return aP;case 36296:return nP;case 35678:case 36198:case 36298:case 36306:case 35682:return rP;case 35679:case 36299:case 36307:return dP;case 35680:case 36300:case 36308:case 36293:return sP;case 36289:case 36303:case 36311:case 36292:return oP}}var Kc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jD(t.type)}},wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cP(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,d=n.length;r!==d;++r){let s=n[r];s.setValue(e,t[s.id],i)}}},jc=/(\w+)(\])?(\[|\.)?/g;function uf(a,e){a.seq.push(e),a.map[e.id]=e}function hP(a,e,t){let i=a.name,n=i.length;for(jc.lastIndex=0;;){let r=jc.exec(i),d=jc.lastIndex,s=r[1],o=r[2]==="]",c=r[3];if(o&&(s=s|0),c===void 0||c==="["&&d+2===n){uf(t,c===void 0?new Kc(s,a,e):new wc(s,a,e));break}else{let l=t.map[s];l===void 0&&(l=new _c(s),uf(t,l)),t=l}}}var Pn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){let s=e.getActiveUniform(t,d),o=e.getUniformLocation(t,s.name);hP(s,o,this)}let n=[],r=[];for(let d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(d):r.push(d);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,d=t.length;r!==d;++r){let s=t[r],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let d=e[n];d.id in t&&i.push(d)}return i}};function pf(a,e,t){let i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}var lP=37297,fP=0;function uP(a,e){let t=a.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let d=n;d<r;d++){let s=d+1;i.push(`${s===e?">":" "} ${s}: ${t[d]}`)}return i.join(`
`)}var mf=new je;function pP(a){dt._getMatrix(mf,dt.workingColorSpace,a);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(a)){case Zn:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Df(a,e,t){let i=a.getShaderParameter(e,a.COMPILE_STATUS),r=(a.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let d=/ERROR: 0:(\d+)/.exec(r);if(d){let s=parseInt(d[1]);return t.toUpperCase()+`

`+r+`

`+uP(a.getShaderSource(e),s)}else return r}function mP(a,e){let t=pP(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DP={[Dc]:"Linear",[Pc]:"Reinhard",[bc]:"Cineon",[$c]:"ACESFilmic",[Lc]:"AgX",[Ic]:"Neutral",[Ac]:"Custom"};function PP(a,e){let t=DP[e];return t===void 0?(xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vs=new Q;function bP(){dt.getLuminanceCoefficients(Vs);let a=Vs.x.toFixed(4),e=Vs.y.toFixed(4),t=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $P(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function AP(a){let e=[];for(let t in a){let i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function LP(a,e){let t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=a.getActiveAttrib(e,n),d=r.name,s=1;r.type===a.FLOAT_MAT2&&(s=2),r.type===a.FLOAT_MAT3&&(s=3),r.type===a.FLOAT_MAT4&&(s=4),t[d]={type:r.type,location:a.getAttribLocation(e,d),locationSize:s}}return t}function $r(a){return a!==""}function Pf(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bf(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IP=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(a){return a.replace(IP,HP)}function HP(a,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oc(t)}var MP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(a){return a.replace(MP,TP)}function TP(a,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Af(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var BP={[or]:"SHADOWMAP_TYPE_PCF",[pn]:"SHADOWMAP_TYPE_VSM"};function RP(a){return BP[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EP={[ca]:"ENVMAP_MODE_REFRACTION"};function UP(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":EP[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CP={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Ql]:"ENVMAP_BLENDING_MIX",[yl]:"ENVMAP_BLENDING_ADD"};function SP(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":CP[a.combine]||"ENVMAP_BLENDING_NONE"}function FP(a,e,t,i){let n=a.getContext(),r=t.defines,d=t.vertexShader,s=t.fragmentShader,o=RP(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=UP(t),l=SP(t),f=$P(t),u=AP(r),m=n.createProgram(),b,p,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter($r).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter($r).join(`
`),p.length>0&&(p+=`
`)):(b=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==L0?"#define TONE_MAPPING":"",t.toneMapping!==L0?We.tonemapping_pars_fragment:"",t.toneMapping!==L0?PP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,mP("linearToOutputTexel",t.outputColorSpace),bP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),d=Oc(d),d=Pf(d,t),d=bf(d,t),s=Oc(s),s=Pf(s,t),s=bf(s,t),d=$f(d),s=$f(s),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let $=D+b+d,I=D+p+s,L=pf(n,n.VERTEX_SHADER,$),M=pf(n,n.FRAGMENT_SHADER,I);n.attachShader(m,L),n.attachShader(m,M),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function A(E){if(a.debug.checkShaderErrors){let C=n.getProgramInfoLog(m)||"",g=n.getShaderInfoLog(L)||"",S=n.getShaderInfoLog(M)||"",x=C.trim(),k=g.trim(),O=S.trim(),N=!0,_=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(N=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,m,L,M);else{let Z=Df(n,L,"vertex"),W=Df(n,M,"fragment");ve("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+x+`
`+Z+`
`+W)}else x!==""?xe("WebGLProgram: Program Info Log:",x):(k===""||O==="")&&(_=!1);_&&(E.diagnostics={runnable:N,programLog:x,vertexShader:{log:k,prefix:b},fragmentShader:{log:O,prefix:p}})}n.deleteShader(L),n.deleteShader(M),P=new Pn(n,m),H=LP(n,m)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let H;this.getAttributes=function(){return H===void 0&&A(this),H};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(m,lP)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fP++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=M,this}var gP=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gc(e),t.set(e,i)),i}},Gc=class{constructor(e){this.id=gP++,this.code=e,this.usedTimes=0}};function JP(a){return a===ha||a===mr||a===Dr}function xP(a,e,t,i,n,r){let d=new _n,s=new qc,o=new Set,c=[],h=new Map,l=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(P){return o.add(P),P===0?"uv":`uv${P}`}function m(P,H,R,E,C,g){let S=E.fog,x=C.geometry,k=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?E.environment:null,O=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,N=e.get(P.envMap||k,O),_=f[P.type],Z=i.precision;P.precision!==null&&(Z=i.getMaxPrecision(P.precision),Z!==P.precision&&xe("WebGLProgram.getParameters:",P.precision,"not supported, using",Z,"instead."));let W=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,pe=W!==void 0?W.length:0,me=0;x.morphAttributes.position!==void 0&&(me=1),x.morphAttributes.normal!==void 0&&(me=2),x.morphAttributes.color!==void 0&&(me=3);let se,j,oe,Ie;if(_){let be=M0[_];se=be.vertexShader,j=be.fragmentShader}else{se=P.vertexShader,j=P.fragmentShader;let be=s.getVertexShaderStage(P),qe=s.getFragmentShaderStage(P);s.update(P,be,qe),oe=be.id,Ie=qe.id}let Fe=a.getRenderTarget(),Ae=a.state.buffers.depth.getReversed(),_e=C.isInstancedMesh===!0,vt=C.isBatchedMesh===!0,Xe=!!P.map,ut=!!P.matcap,Bt=!!N,nt=Bt&&N.isPMREMTexture===!0,Wt=!!P.aoMap,gt=!!P.lightMap,ki=!!P.bumpMap&&P.wireframe===!1,Rt=!!P.normalMap,zi=!!P.displacementMap,ei=!!P.emissiveMap,Ti=!!P.metalnessMap,ji=!!P.roughnessMap,Vi=P.anisotropy>0,X=P.clearcoat>0,Zi=P.diffuseRoughness>0,Et=P.dispersion>0,Ut=P.retroreflectivity>0,ce=P.iridescence>0,Zt=P.sheen>0,Qe=P.transmission>0,Ze=Vi&&!!P.anisotropyMap,U=X&&!!P.clearcoatMap,T=X&&!!P.clearcoatNormalMap,y=X&&!!P.clearcoatRoughnessMap,ee=Zi&&!!P.diffuseRoughnessMap,z=ce&&!!P.iridescenceMap,re=ce&&!!P.iridescenceThicknessMap,he=Zt&&!!P.sheenColorMap,q=Zt&&!!P.sheenRoughnessMap,G=!!P.specularMap,de=!!P.specularColorMap,He=!!P.specularIntensityMap,F=Qe&&!!P.transmissionMap,w=Qe&&!!P.thicknessMap,te=!!P.gradientMap,ne=!!P.alphaMap,ue=P.alphaTest>0,Pe=!!P.alphaHash,ye=!!P.extensions,ie=L0;P.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ie=a.toneMapping);let Oe=nt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ce={shaderID:_,shaderType:P.type,shaderName:P.name,vertexShader:se,fragmentShader:j,defines:P.defines,customVertexShaderID:oe,customFragmentShaderID:Ie,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:Z,batching:vt,batchingColor:vt&&C._colorsTexture!==null,instancing:_e,instancingColor:_e&&C.instanceColor!==null,instancingMorph:_e&&C.morphTexture!==null,outputColorSpace:Fe===null?a.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!P.alphaToCoverage,map:Xe,matcap:ut,envMap:Bt,envMapMode:Bt&&N.mapping,envMapPMREM:nt,envMapMaxLod:nt?Oe.length-1:null,envMapSize:nt?Oe[0].width:null,aoMap:Wt,lightMap:gt,bumpMap:ki,normalMap:Rt,displacementMap:zi,emissiveMap:ei,normalMapObjectSpace:Rt&&P.normalMapType===Nl,normalMapTangentSpace:Rt&&P.normalMapType===Sc,packedNormalMap:Rt&&P.normalMapType===Sc&&JP(P.normalMap.format),metalnessMap:Ti,roughnessMap:ji,anisotropy:Vi,anisotropyMap:Ze,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:y,diffuseRoughness:Zi,diffuseRoughnessMap:ee,dispersion:Et,retroreflection:Ut,iridescence:ce,iridescenceMap:z,iridescenceThicknessMap:re,sheen:Zt,sheenColorMap:he,sheenRoughnessMap:q,specularMap:G,specularColorMap:de,specularIntensityMap:He,transmission:Qe,transmissionMap:F,thicknessMap:w,gradientMap:te,opaque:P.transparent===!1&&P.blending===mn&&P.alphaToCoverage===!1,alphaMap:ne,alphaTest:ue,alphaHash:Pe,combine:P.combine,mapUv:Xe&&u(P.map.channel),aoMapUv:Wt&&u(P.aoMap.channel),lightMapUv:gt&&u(P.lightMap.channel),bumpMapUv:ki&&u(P.bumpMap.channel),normalMapUv:Rt&&u(P.normalMap.channel),displacementMapUv:zi&&u(P.displacementMap.channel),emissiveMapUv:ei&&u(P.emissiveMap.channel),metalnessMapUv:Ti&&u(P.metalnessMap.channel),roughnessMapUv:ji&&u(P.roughnessMap.channel),anisotropyMapUv:Ze&&u(P.anisotropyMap.channel),clearcoatMapUv:U&&u(P.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&u(P.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&u(P.diffuseRoughnessMap.channel),iridescenceMapUv:z&&u(P.iridescenceMap.channel),iridescenceThicknessMapUv:re&&u(P.iridescenceThicknessMap.channel),sheenColorMapUv:he&&u(P.sheenColorMap.channel),sheenRoughnessMapUv:q&&u(P.sheenRoughnessMap.channel),specularMapUv:G&&u(P.specularMap.channel),specularColorMapUv:de&&u(P.specularColorMap.channel),specularIntensityMapUv:He&&u(P.specularIntensityMap.channel),transmissionMapUv:F&&u(P.transmissionMap.channel),thicknessMapUv:w&&u(P.thicknessMap.channel),alphaMapUv:ne&&u(P.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Rt||Vi),vertexNormals:!!x.attributes.normal,vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!x.attributes.uv&&(Xe||ne),fog:!!S,useFog:P.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:P.wireframe===!1&&(P.flatShading===!0||x.attributes.normal===void 0&&Rt===!1&&(P.isMeshLambertMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isMeshPhysicalMaterial)),sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:me,numSunLights:H.sun.length,numDirLights:H.directional.length,numPointLights:H.point.length,numSpotLights:H.spot.length,numSpotLightMaps:H.spotLightMap.length,numRectAreaLights:H.rectArea.length,numHemiLights:H.hemi.length,numSunLightShadows:H.sunShadowMap.length,numDirLightShadows:H.directionalShadowMap.length,numPointLightShadows:H.pointShadowMap.length,numSpotLightShadows:H.spotShadowMap.length,numSpotLightShadowsWithMaps:H.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:P.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:ie,decodeVideoTexture:Xe&&P.map.isVideoTexture===!0&&dt.getTransfer(P.map.colorSpace)===ft,decodeVideoTextureEmissive:ei&&P.emissiveMap.isVideoTexture===!0&&dt.getTransfer(P.emissiveMap.colorSpace)===ft,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ct,flipSided:P.side===ti,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ye&&P.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&P.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Ce.vertexUv1s=o.has(1),Ce.vertexUv2s=o.has(2),Ce.vertexUv3s=o.has(3),o.clear(),Ce}function b(P){let H=[];if(P.shaderID?H.push(P.shaderID):(H.push(P.customVertexShaderID),H.push(P.customFragmentShaderID)),P.defines!==void 0)for(let R in P.defines)H.push(R),H.push(P.defines[R]);return P.isRawShaderMaterial===!1&&(p(H,P),D(H,P)),H.push(P.customProgramCacheKey),H.join()}function p(P,H){P.push(H.precision),P.push(H.outputColorSpace),P.push(H.envMapMode),P.push(H.envMapPMREM),P.push(H.envMapMaxLod),P.push(H.envMapSize),P.push(H.mapUv),P.push(H.alphaMapUv),P.push(H.lightMapUv),P.push(H.aoMapUv),P.push(H.bumpMapUv),P.push(H.normalMapUv),P.push(H.displacementMapUv),P.push(H.emissiveMapUv),P.push(H.metalnessMapUv),P.push(H.roughnessMapUv),P.push(H.anisotropyMapUv),P.push(H.clearcoatMapUv),P.push(H.clearcoatNormalMapUv),P.push(H.clearcoatRoughnessMapUv),P.push(H.diffuseRoughnessMapUv),P.push(H.iridescenceMapUv),P.push(H.iridescenceThicknessMapUv),P.push(H.sheenColorMapUv),P.push(H.sheenRoughnessMapUv),P.push(H.specularMapUv),P.push(H.specularColorMapUv),P.push(H.specularIntensityMapUv),P.push(H.transmissionMapUv),P.push(H.thicknessMapUv),P.push(H.combine),P.push(H.fogExp2),P.push(H.sizeAttenuation),P.push(H.morphTargetsCount),P.push(H.numSunLights),P.push(H.numDirLights),P.push(H.numPointLights),P.push(H.numSpotLights),P.push(H.numSpotLightMaps),P.push(H.numHemiLights),P.push(H.numRectAreaLights),P.push(H.numSunLightShadows),P.push(H.numDirLightShadows),P.push(H.numPointLightShadows),P.push(H.numSpotLightShadows),P.push(H.numSpotLightShadowsWithMaps),P.push(H.numLightProbeGrids),P.push(H.shadowMapType),P.push(H.toneMapping),P.push(H.numClippingPlanes),P.push(H.numClipIntersection),P.push(H.depthPacking)}function D(P,H){d.disableAll(),H.instancing&&d.enable(0),H.instancingColor&&d.enable(1),H.instancingMorph&&d.enable(2),H.matcap&&d.enable(3),H.envMap&&d.enable(4),H.normalMapObjectSpace&&d.enable(5),H.normalMapTangentSpace&&d.enable(6),H.clearcoat&&d.enable(7),H.iridescence&&d.enable(8),H.alphaTest&&d.enable(9),H.vertexColors&&d.enable(10),H.vertexAlphas&&d.enable(11),H.vertexUv1s&&d.enable(12),H.vertexUv2s&&d.enable(13),H.vertexUv3s&&d.enable(14),H.vertexTangents&&d.enable(15),H.anisotropy&&d.enable(16),H.alphaHash&&d.enable(17),H.batching&&d.enable(18),H.dispersion&&d.enable(19),H.retroreflection&&d.enable(24),H.diffuseRoughness&&d.enable(25),H.batchingColor&&d.enable(20),H.gradientMap&&d.enable(21),H.packedNormalMap&&d.enable(22),H.vertexNormals&&d.enable(23),P.push(d.mask),d.disableAll(),H.fog&&d.enable(0),H.useFog&&d.enable(1),H.flatShading&&d.enable(2),H.logarithmicDepthBuffer&&d.enable(3),H.reversedDepthBuffer&&d.enable(4),H.skinning&&d.enable(5),H.morphTargets&&d.enable(6),H.morphNormals&&d.enable(7),H.morphColors&&d.enable(8),H.premultipliedAlpha&&d.enable(9),H.shadowMapEnabled&&d.enable(10),H.doubleSided&&d.enable(11),H.flipSided&&d.enable(12),H.useDepthPacking&&d.enable(13),H.dithering&&d.enable(14),H.transmission&&d.enable(15),H.sheen&&d.enable(16),H.opaque&&d.enable(17),H.pointsUvs&&d.enable(18),H.decodeVideoTexture&&d.enable(19),H.decodeVideoTextureEmissive&&d.enable(20),H.alphaToCoverage&&d.enable(21),H.numLightProbeGrids>0&&d.enable(22),H.hasPositionAttribute&&d.enable(23),P.push(d.mask)}function $(P){let H=f[P.type],R;if(H){let E=M0[H];R=ef.clone(E.uniforms)}else R=P.uniforms;return R}function I(P,H){let R=h.get(H);return R!==void 0?++R.usedTimes:(R=new FP(a,H,P,n),c.push(R),h.set(H,R)),R}function L(P){if(--P.usedTimes===0){let H=c.indexOf(P);c[H]=c[c.length-1],c.pop(),h.delete(P.cacheKey),P.destroy()}}function M(P){s.remove(P)}function A(){s.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:$,acquireProgram:I,releaseProgram:L,releaseShaderCache:M,programs:c,dispose:A}}function XP(){let a=new WeakMap;function e(d){return a.has(d)}function t(d){let s=a.get(d);return s===void 0&&(s={},a.set(d,s)),s}function i(d){a.delete(d)}function n(d,s,o){a.get(d)[s]=o}function r(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function QP(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function Lf(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function If(){let a=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function d(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function s(f,u,m,b,p,D){let $=a[e];return $===void 0?($={id:f.id,object:f,geometry:u,material:m,materialVariant:d(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:D},a[e]=$):($.id=f.id,$.object=f,$.geometry=u,$.material=m,$.materialVariant=d(f),$.groupOrder=b,$.renderOrder=f.renderOrder,$.z=p,$.group=D),e++,$}function o(f,u,m,b,p,D,$){$.reversedDepth===!0&&(p=-p);let I=s(f,u,m,b,p,D);m.transmission>0?i.push(I):m.transparent===!0?n.push(I):t.push(I)}function c(f,u,m,b,p,D){let $=s(f,u,m,b,p,D);m.transmission>0?i.unshift($):m.transparent===!0?n.unshift($):t.unshift($)}function h(f,u){t.length>1&&t.sort(f||QP),i.length>1&&i.sort(u||Lf),n.length>1&&n.sort(u||Lf)}function l(){for(let f=e,u=a.length;f<u;f++){let m=a[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:l,sort:h}}function yP(){let a=new WeakMap;function e(i,n){let r=a.get(i),d;return r===void 0?(d=new If,a.set(i,[d])):n>=r.length?(d=new If,r.push(d)):d=r[n],d}function t(){a=new WeakMap}return{get:e,dispose:t}}function vP(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new et};break;case"SpotLight":t={position:new Q,direction:new Q,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return a[e.id]=t,t}}}function YP(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var NP=0;function kP(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function jP(a){let e=new vP,t=YP(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new Q,r=new Ge,d=new Ge;function s(c){let h=0,l=0,f=0,u=0,m=0,b=0,p=0,D=0,$=0,I=0,L=0,M=0,A=0,P=0,H=0,R=0;c.sort(kP);for(let C=0,g=c.length;C<g;C++){let S=c[C],x=S.color,k=S.intensity,O=S.distance,N=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===ha?N=S.shadow.map.texture:N=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=x.r*k,l+=x.g*k,f+=x.b*k;else if(S.isSunLight){let _=e.get(S);if(_.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Z=S.shadow,W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=N;let pe=Z.getViewportCount();for(let me=0;me<pe;me++)i.sunShadowMatrix[b+me]=Z.getMatrix(me),i.sunShadowCascade[b+me]=Z._cascadeData[me];b+=pe,m++}i.sun[u]=_,u++}else if(S.isDirectionalLight){let _=e.get(S);if(_.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Z=S.shadow,W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=S.shadow.matrix,M++}i.directional[p]=_,p++}else if(S.isSpotLight){let _=e.get(S);_.position.setFromMatrixPosition(S.matrixWorld),_.color.copy(x).multiplyScalar(k),_.distance=O,_.coneCos=Math.cos(S.angle),_.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),_.decay=S.decay,i.spot[$]=_;let Z=S.shadow;if(S.map&&(i.spotLightMap[H]=S.map,H++,Z.updateMatrices(S),S.castShadow&&R++),i.spotLightMatrix[$]=Z.matrix,S.castShadow){let W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[$]=W,i.spotShadowMap[$]=N,P++}$++}else if(S.isRectAreaLight){let _=e.get(S);_.color.copy(x).multiplyScalar(k),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),i.rectArea[I]=_,I++}else if(S.isPointLight){let _=e.get(S);if(_.color.copy(S.color).multiplyScalar(S.intensity),_.distance=S.distance,_.decay=S.decay,S.castShadow){let Z=S.shadow,W=t.get(S);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[D]=W,i.pointShadowMap[D]=N,i.pointShadowMatrix[D]=S.shadow.matrix,A++}i.point[D]=_,D++}else if(S.isHemisphereLight){let _=e.get(S);_.skyColor.copy(S.color).multiplyScalar(k),_.groundColor.copy(S.groundColor).multiplyScalar(k),i.hemi[L]=_,L++}}I>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=l,i.ambient[2]=f;let E=i.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==D||E.spotLength!==$||E.rectAreaLength!==I||E.hemiLength!==L||E.numSunShadows!==m||E.numDirectionalShadows!==M||E.numPointShadows!==A||E.numSpotShadows!==P||E.numSpotMaps!==H)&&(i.sun.length=u,i.directional.length=p,i.spot.length=$,i.rectArea.length=I,i.point.length=D,i.hemi.length=L,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=P,i.spotShadowMap.length=P,i.spotLightMatrix.length=P+H-R,i.spotLightMap.length=H,i.numSpotLightShadowsWithMaps=R,E.sunLength=u,E.directionalLength=p,E.pointLength=D,E.spotLength=$,E.rectAreaLength=I,E.hemiLength=L,E.numSunShadows=m,E.numDirectionalShadows=M,E.numPointShadows=A,E.numSpotShadows=P,E.numSpotMaps=H,i.version=NP++)}function o(c,h){let l=0,f=0,u=0,m=0,b=0,p=0,D=h.matrixWorldInverse;for(let $=0,I=c.length;$<I;$++){let L=c[$];if(L.isSunLight){let M=i.sun[l];M.direction.setFromMatrixPosition(L.matrixWorld),M.direction.transformDirection(D),l++}else if(L.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(L.matrixWorld),n.setFromMatrixPosition(L.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(D),f++}else if(L.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(L.matrixWorld),M.position.applyMatrix4(D),M.direction.setFromMatrixPosition(L.matrixWorld),n.setFromMatrixPosition(L.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(D),m++}else if(L.isRectAreaLight){let M=i.rectArea[b];M.position.setFromMatrixPosition(L.matrixWorld),M.position.applyMatrix4(D),d.identity(),r.copy(L.matrixWorld),r.premultiply(D),d.extractRotation(r),M.halfWidth.set(L.width*.5,0,0),M.halfHeight.set(0,L.height*.5,0),M.halfWidth.applyMatrix4(d),M.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(L.matrixWorld),M.position.applyMatrix4(D),u++}else if(L.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(L.matrixWorld),M.direction.transformDirection(D),p++}}}return{setup:s,setupView:o,state:i}}function Hf(a){let e=new jP(a),t=[],i=[],n=[];function r(l){h.camera=l,t.length=0,i.length=0,n.length=0}function d(l){l.isLightProbeGrid?n.push(l):t.push(l)}function s(l){i.push(l)}function o(){e.setup(t),n.sort((l,f)=>l.priority-f.priority||l.id-f.id)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:d,pushShadow:s}}function VP(a){let e=new WeakMap;function t(n,r=0){let d=e.get(n),s;return d===void 0?(s=new Hf(a),e.set(n,[s])):r>=d.length?(s=new Hf(a),d.push(s)):s=d[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var ZP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KP=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wP=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],_P=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Mf=new Ge,br=new Q,Vc=new Q;function OP(a,e,t){let i=new y0,n=new Ke,r=new Ke,d=new It,s=new Vd,o=new Zd,c={},h=t.maxTextureSize,l={[oa]:ti,[ti]:oa,[Ct]:Ct},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:ZP,fragmentShader:KP}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new st(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let D=this.type;this.render=function(A,P,H){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===bl&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let R=a.getRenderTarget(),E=a.getActiveCubeFace(),C=a.getActiveMipmapLevel(),g=a.state;g.setBlending(Ra),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let S=D!==this.type;S&&P.traverse(function(x){x.material&&(Array.isArray(x.material)?x.material.forEach(k=>k.needsUpdate=!0):x.material.needsUpdate=!0)});for(let x=0,k=A.length;x<k;x++){let O=A[x],N=O.shadow;if(N===void 0){xe("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let _=N.getFrameExtents();n.multiply(_),r.copy(N.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/_.x),n.x=r.x*_.x,N.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/_.y),n.y=r.y*_.y,N.mapSize.y=r.y));let Z=a.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Z,N.map===null||S===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===pn){if(O.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new mi(n.x,n.y,{format:ha,type:Fi,minFilter:xt,magFilter:xt,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new c0(n.x,n.y,Si),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=b0,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Lt,N.map.depthTexture.magFilter=Lt}else O.isPointLight?(N.map=new Ar(n.x),N.map.depthTexture=new ir(n.x,Ci)):(N.map=new mi(n.x,n.y),N.map.depthTexture=new c0(n.x,n.y,Ci)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=b0,this.type===or?(N.map.depthTexture.compareFunction=Z?gc:Fc,N.map.depthTexture.minFilter=xt,N.map.depthTexture.magFilter=xt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Lt,N.map.depthTexture.magFilter=Lt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==n.x||N.map.height!==n.y)&&N.map.setSize(n.x,n.y);let W=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,H);let pe=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:H.layers;for(let me=0;me<W;me++){let se=N.getCamera(me);if(O.isPointLight){let j=N.camera,oe=N.matrix,Ie=O.distance||j.far;Ie!==j.far&&(j.far=Ie,j.updateProjectionMatrix()),br.setFromMatrixPosition(O.matrixWorld),j.position.copy(br),Vc.copy(j.position),Vc.add(wP[me]),j.up.copy(_P[me]),j.lookAt(Vc),j.updateMatrixWorld(),oe.makeTranslation(-br.x,-br.y,-br.z),Mf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Mf,j.coordinateSystem,j.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)a.setRenderTarget(N.map,me),a.clear();else{me===0&&(a.setRenderTarget(N.map),a.clear());let j=N.getViewport(me);d.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),g.viewport(d)}i=N.getFrustum(me),L(P,H,se,O,pe,this.type)}N.isPointLightShadow!==!0&&this.type===pn&&$(N,H),N.needsUpdate=!1}D=this.type,p.needsUpdate=!1,a.setRenderTarget(R,E,C)};function $(A,P){let H=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new mi(n.x,n.y,{format:ha,type:Fi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(P,null,H,f,b,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(P,null,H,u,b,null)}function I(A,P,H,R){let E=null,C=H.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)E=C;else if(E=H.isPointLight===!0?o:s,a.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let g=E.uuid,S=P.uuid,x=c[g];x===void 0&&(x={},c[g]=x);let k=x[S];k===void 0&&(k=E.clone(),x[S]=k,P.addEventListener("dispose",M)),E=k}if(E.visible=P.visible,E.wireframe=P.wireframe,R===pn?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:l[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,H.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let g=a.properties.get(E);g.light=H}return E}function L(A,P,H,R,E,C){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===pn)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld);let x=e.update(A),k=A.material;if(Array.isArray(k)){let O=x.groups;for(let N=0,_=O.length;N<_;N++){let Z=O[N],W=k[Z.materialIndex];if(W&&W.visible){let pe=I(A,W,R,C);A.onBeforeShadow(a,A,P,H,x,pe,Z),a.renderBufferDirect(H,null,x,pe,A,Z),A.onAfterShadow(a,A,P,H,x,pe,Z)}}}else if(k.visible){let O=I(A,k,R,C);A.onBeforeShadow(a,A,P,H,x,O,null),a.renderBufferDirect(H,null,x,O,A,null),A.onAfterShadow(a,A,P,H,x,O,null)}}let S=A.children;for(let x=0,k=S.length;x<k;x++)L(S[x],P,H,R,E,C)}function M(A){A.target.removeEventListener("dispose",M);for(let H in c){let R=c[H],E=A.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function qP(a,e){function t(){let F=!1,w=new It,te=null,ne=new It(0,0,0,0);return{setMask:function(ue){te!==ue&&!F&&(a.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){F=ue},setClear:function(ue,Pe,ye,ie,Oe){Oe===!0&&(ue*=ie,Pe*=ie,ye*=ie),w.set(ue,Pe,ye,ie),ne.equals(w)===!1&&(a.clearColor(ue,Pe,ye,ie),ne.copy(w))},reset:function(){F=!1,te=null,ne.set(-1,0,0,0)}}}function i(){let F=!1,w=!1,te=null,ne=null,ue=null;return{setReversed:function(Pe){if(w!==Pe){let ye=e.get("EXT_clip_control");Pe?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),w=Pe;let ie=ue;ue=null,this.setClear(ie)}},getReversed:function(){return w},setTest:function(Pe){Pe?Ae(a.DEPTH_TEST):_e(a.DEPTH_TEST)},setMask:function(Pe){te!==Pe&&!F&&(a.depthMask(Pe),te=Pe)},setFunc:function(Pe){if(w&&(Pe=zl[Pe]),ne!==Pe){switch(Pe){case Md:a.depthFunc(a.NEVER);break;case Td:a.depthFunc(a.ALWAYS);break;case Bd:a.depthFunc(a.LESS);break;case tn:a.depthFunc(a.LEQUAL);break;case Rd:a.depthFunc(a.EQUAL);break;case Ed:a.depthFunc(a.GEQUAL);break;case Ud:a.depthFunc(a.GREATER);break;case Cd:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ne=Pe}},setLocked:function(Pe){F=Pe},setClear:function(Pe){ue!==Pe&&(ue=Pe,w&&(Pe=1-Pe),a.clearDepth(Pe))},reset:function(){F=!1,te=null,ne=null,ue=null,w=!1}}}function n(){let F=!1,w=null,te=null,ne=null,ue=null,Pe=null,ye=null,ie=null,Oe=null;return{setTest:function(Ce){F||(Ce?Ae(a.STENCIL_TEST):_e(a.STENCIL_TEST))},setMask:function(Ce){w!==Ce&&!F&&(a.stencilMask(Ce),w=Ce)},setFunc:function(Ce,be,qe){(te!==Ce||ne!==be||ue!==qe)&&(a.stencilFunc(Ce,be,qe),te=Ce,ne=be,ue=qe)},setOp:function(Ce,be,qe){(Pe!==Ce||ye!==be||ie!==qe)&&(a.stencilOp(Ce,be,qe),Pe=Ce,ye=be,ie=qe)},setLocked:function(Ce){F=Ce},setClear:function(Ce){Oe!==Ce&&(a.clearStencil(Ce),Oe=Ce)},reset:function(){F=!1,w=null,te=null,ne=null,ue=null,Pe=null,ye=null,ie=null,Oe=null}}}let r=new t,d=new i,s=new n,o={},c=new WeakMap,h={},l={},f={},u=new WeakMap,m=[],b=null,p=!1,D=null,$=null,I=null,L=null,M=null,A=null,P=null,H=new et(0,0,0),R=0,E=!1,C=null,g=null,S=null,x=null,k=null,O=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,_=0,Z=a.getParameter(a.VERSION);Z.indexOf("WebGL")!==-1?(_=parseFloat(/^WebGL (\d)/.exec(Z)[1]),N=_>=1):Z.indexOf("OpenGL ES")!==-1&&(_=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),N=_>=2);let W=null,pe={},me=a.getParameter(a.SCISSOR_BOX),se=a.getParameter(a.VIEWPORT),j=new It().fromArray(me),oe=new It().fromArray(se);function Ie(F,w,te,ne){let ue=new Uint8Array(4),Pe=a.createTexture();a.bindTexture(F,Pe),a.texParameteri(F,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(F,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ye=0;ye<te;ye++)F===a.TEXTURE_3D||F===a.TEXTURE_2D_ARRAY?a.texImage3D(w,0,a.RGBA,1,1,ne,0,a.RGBA,a.UNSIGNED_BYTE,ue):a.texImage2D(w+ye,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ue);return Pe}let Fe={};Fe[a.TEXTURE_2D]=Ie(a.TEXTURE_2D,a.TEXTURE_2D,1),Fe[a.TEXTURE_CUBE_MAP]=Ie(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[a.TEXTURE_2D_ARRAY]=Ie(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Fe[a.TEXTURE_3D]=Ie(a.TEXTURE_3D,a.TEXTURE_3D,1,1),r.setClear(0,0,0,1),d.setClear(1),s.setClear(0),Ae(a.DEPTH_TEST),d.setFunc(tn),Rt(!1),zi(hc),Ae(a.CULL_FACE),gt(Ra);function Ae(F){h[F]!==!0&&(a.enable(F),h[F]=!0)}function _e(F){h[F]!==!1&&(a.disable(F),h[F]=!1)}function vt(F,w){return F===a.FRAMEBUFFER?f[a.DRAW_FRAMEBUFFER]===w&&f[a.READ_FRAMEBUFFER]===w?!1:(a.bindFramebuffer(a.FRAMEBUFFER,w),f[a.DRAW_FRAMEBUFFER]=w,f[a.READ_FRAMEBUFFER]=w,!0):f[F]===w?!1:(a.bindFramebuffer(F,w),f[F]=w,!0)}function Xe(F){return F===a.FRAMEBUFFER&&(F=a.DRAW_FRAMEBUFFER),f[F]||null}function ut(F,w){let te=m,ne=!1;if(F){te=u.get(w),te===void 0&&(te=[],u.set(w,te));let ue=F.textures;if(te.length!==ue.length||te[0]!==a.COLOR_ATTACHMENT0){for(let Pe=0,ye=ue.length;Pe<ye;Pe++)te[Pe]=a.COLOR_ATTACHMENT0+Pe;te.length=ue.length,ne=!0}}else te[0]!==a.BACK&&(te[0]=a.BACK,ne=!0);ne&&a.drawBuffers(te)}function Bt(F){return b!==F?(a.useProgram(F),b=F,!0):!1}let nt={[Ea]:a.FUNC_ADD,[Al]:a.FUNC_SUBTRACT,[Ll]:a.FUNC_REVERSE_SUBTRACT};nt[Il]=a.MIN,nt[Hl]=a.MAX;let Wt={[Ml]:a.ZERO,[Tl]:a.ONE,[Bl]:a.SRC_COLOR,[uc]:a.SRC_ALPHA,[Fl]:a.SRC_ALPHA_SATURATE,[Cl]:a.DST_COLOR,[El]:a.DST_ALPHA,[Rl]:a.ONE_MINUS_SRC_COLOR,[pc]:a.ONE_MINUS_SRC_ALPHA,[Sl]:a.ONE_MINUS_DST_COLOR,[Ul]:a.ONE_MINUS_DST_ALPHA,[gl]:a.CONSTANT_COLOR,[Jl]:a.ONE_MINUS_CONSTANT_COLOR,[xl]:a.CONSTANT_ALPHA,[Xl]:a.ONE_MINUS_CONSTANT_ALPHA};function gt(F,w,te,ne,ue,Pe,ye,ie,Oe,Ce){if(F===Ra){p===!0&&(_e(a.BLEND),p=!1);return}if(p===!1&&(Ae(a.BLEND),p=!0),F!==$l){if(F!==D||Ce!==E){if(($!==Ea||M!==Ea)&&(a.blendEquation(a.FUNC_ADD),$=Ea,M=Ea),Ce)switch(F){case mn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case kt:a.blendFunc(a.ONE,a.ONE);break;case lc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case fc:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:ve("WebGLState: Invalid blending: ",F);break}else switch(F){case mn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case kt:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case lc:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",F);break}I=null,L=null,A=null,P=null,H.set(0,0,0),R=0,D=F,E=Ce}return}ue=ue||w,Pe=Pe||te,ye=ye||ne,(w!==$||ue!==M)&&(a.blendEquationSeparate(nt[w],nt[ue]),$=w,M=ue),(te!==I||ne!==L||Pe!==A||ye!==P)&&(a.blendFuncSeparate(Wt[te],Wt[ne],Wt[Pe],Wt[ye]),I=te,L=ne,A=Pe,P=ye),(ie.equals(H)===!1||Oe!==R)&&(a.blendColor(ie.r,ie.g,ie.b,Oe),H.copy(ie),R=Oe),D=F,E=!1}function ki(F,w){F.side===Ct?_e(a.CULL_FACE):Ae(a.CULL_FACE);let te=F.side===ti;w&&(te=!te),Rt(te),F.blending===mn&&F.transparent===!1?gt(Ra):gt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),r.setMask(F.colorWrite);let ne=F.stencilWrite;s.setTest(ne),ne&&(s.setMask(F.stencilWriteMask),s.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),s.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ti(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ae(a.SAMPLE_ALPHA_TO_COVERAGE):_e(a.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(F){C!==F&&(F?a.frontFace(a.CW):a.frontFace(a.CCW),C=F)}function zi(F){F!==Dl?(Ae(a.CULL_FACE),F!==g&&(F===hc?a.cullFace(a.BACK):F===Pl?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):_e(a.CULL_FACE),g=F}function ei(F){F!==S&&(N&&a.lineWidth(F),S=F)}function Ti(F,w,te){F?(Ae(a.POLYGON_OFFSET_FILL),(x!==w||k!==te)&&(x=w,k=te,d.getReversed()&&(w=-w,te=-te),a.polygonOffset(w,te))):_e(a.POLYGON_OFFSET_FILL)}function ji(F){F?Ae(a.SCISSOR_TEST):_e(a.SCISSOR_TEST)}function Vi(F){F===void 0&&(F=a.TEXTURE0+O-1),W!==F&&(a.activeTexture(F),W=F)}function X(F,w,te){te===void 0&&(W===null?te=a.TEXTURE0+O-1:te=W);let ne=pe[te];ne===void 0&&(ne={type:void 0,texture:void 0},pe[te]=ne),(ne.type!==F||ne.texture!==w)&&(W!==te&&(a.activeTexture(te),W=te),a.bindTexture(F,w||Fe[F]),ne.type=F,ne.texture=w)}function Zi(){let F=pe[W];F!==void 0&&F.type!==void 0&&(a.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Et(){try{a.compressedTexImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function Ut(){try{a.compressedTexImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function ce(){try{a.texSubImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function Zt(){try{a.texSubImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function Qe(){try{a.compressedTexSubImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function Ze(){try{a.compressedTexSubImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function U(){try{a.texStorage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function T(){try{a.texStorage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function y(){try{a.texImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function ee(){try{a.texImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function z(F){return l[F]!==void 0?l[F]:a.getParameter(F)}function re(F,w){l[F]!==w&&(a.pixelStorei(F,w),l[F]=w)}function he(F){j.equals(F)===!1&&(a.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function q(F){oe.equals(F)===!1&&(a.viewport(F.x,F.y,F.z,F.w),oe.copy(F))}function G(F,w){let te=c.get(w);te===void 0&&(te=new WeakMap,c.set(w,te));let ne=te.get(F);ne===void 0&&(ne=a.getUniformBlockIndex(w,F.name),a.uniformBlockBinding(w,ne,ne),te.set(F,ne))}function de(F,w,te){let ue=c.get(w).get(F);o[ue]!==te&&(a.bindBufferBase(a.UNIFORM_BUFFER,ue,te),o[ue]=te)}function He(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),d.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},l={},W=null,pe={},f={},o={},u=new WeakMap,m=[],b=null,p=!1,D=null,$=null,I=null,L=null,M=null,A=null,P=null,H=new et(0,0,0),R=0,E=!1,C=null,g=null,S=null,x=null,k=null,j.set(0,0,a.canvas.width,a.canvas.height),oe.set(0,0,a.canvas.width,a.canvas.height),r.reset(),d.reset(),s.reset()}return{buffers:{color:r,depth:d,stencil:s},enable:Ae,disable:_e,bindFramebuffer:vt,getBoundFramebuffer:Xe,drawBuffers:ut,useProgram:Bt,setBlending:gt,setMaterial:ki,setFlipSided:Rt,setCullFace:zi,setLineWidth:ei,setPolygonOffset:Ti,setScissorTest:ji,activeTexture:Vi,bindTexture:X,unbindTexture:Zi,compressedTexImage2D:Et,compressedTexImage3D:Ut,texImage2D:y,texImage3D:ee,pixelStorei:re,getParameter:z,updateUBOMapping:G,uniformBlockBinding:de,texStorage2D:U,texStorage3D:T,texSubImage2D:ce,texSubImage3D:Zt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Ze,scissor:he,viewport:q,reset:He}}function GP(a,e,t,i,n,r,d){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,l=new Set,f,u=new WeakMap,m=new Set,b=new FinalizationRegistry(U=>m.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function D(U,T){return p?new OffscreenCanvas(U,T):nn("canvas")}function $(U,T,y){let ee=1,z=Ze(U);if((z.width>y||z.height>y)&&(ee=y/Math.max(z.width,z.height)),ee<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let re=Math.floor(ee*z.width),he=Math.floor(ee*z.height);f===void 0&&(f=D(re,he));let q=T?D(re,he):f;return q.width=re,q.height=he,q.getContext("2d").drawImage(U,0,0,re,he),xe("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+re+"x"+he+")."),q}else return"data"in U&&xe("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),U;return U}function I(U){return U.type===Si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function L(U){a.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?a.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function A(U,T,y,ee,z,re=!1){if(U!==null){if(a[U]!==void 0)return a[U];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===a.RED&&(y===a.FLOAT&&(q=a.R32F),y===a.HALF_FLOAT&&(q=a.R16F),y===a.UNSIGNED_BYTE&&(q=a.R8),y===a.UNSIGNED_SHORT&&he&&(q=he.R16_EXT),y===a.SHORT&&he&&(q=he.R16_SNORM_EXT)),T===a.RED_INTEGER&&(y===a.UNSIGNED_BYTE&&(q=a.R8UI),y===a.UNSIGNED_SHORT&&(q=a.R16UI),y===a.UNSIGNED_INT&&(q=a.R32UI),y===a.BYTE&&(q=a.R8I),y===a.SHORT&&(q=a.R16I),y===a.INT&&(q=a.R32I)),T===a.RG&&(y===a.FLOAT&&(q=a.RG32F),y===a.HALF_FLOAT&&(q=a.RG16F),y===a.UNSIGNED_BYTE&&(q=a.RG8),y===a.UNSIGNED_SHORT&&he&&(q=he.RG16_EXT),y===a.SHORT&&he&&(q=he.RG16_SNORM_EXT)),T===a.RG_INTEGER&&(y===a.UNSIGNED_BYTE&&(q=a.RG8UI),y===a.UNSIGNED_SHORT&&(q=a.RG16UI),y===a.UNSIGNED_INT&&(q=a.RG32UI),y===a.BYTE&&(q=a.RG8I),y===a.SHORT&&(q=a.RG16I),y===a.INT&&(q=a.RG32I)),T===a.RGB_INTEGER&&(y===a.UNSIGNED_BYTE&&(q=a.RGB8UI),y===a.UNSIGNED_SHORT&&(q=a.RGB16UI),y===a.UNSIGNED_INT&&(q=a.RGB32UI),y===a.BYTE&&(q=a.RGB8I),y===a.SHORT&&(q=a.RGB16I),y===a.INT&&(q=a.RGB32I)),T===a.RGBA_INTEGER&&(y===a.UNSIGNED_BYTE&&(q=a.RGBA8UI),y===a.UNSIGNED_SHORT&&(q=a.RGBA16UI),y===a.UNSIGNED_INT&&(q=a.RGBA32UI),y===a.BYTE&&(q=a.RGBA8I),y===a.SHORT&&(q=a.RGBA16I),y===a.INT&&(q=a.RGBA32I)),T===a.RGB&&(y===a.UNSIGNED_SHORT&&he&&(q=he.RGB16_EXT),y===a.SHORT&&he&&(q=he.RGB16_SNORM_EXT),y===a.UNSIGNED_INT_5_9_9_9_REV&&(q=a.RGB9_E5),y===a.UNSIGNED_INT_10F_11F_11F_REV&&(q=a.R11F_G11F_B10F)),T===a.RGBA){let G=re?Zn:dt.getTransfer(z);y===a.FLOAT&&(q=a.RGBA32F),y===a.HALF_FLOAT&&(q=a.RGBA16F),y===a.UNSIGNED_BYTE&&(q=G===ft?a.SRGB8_ALPHA8:a.RGBA8),y===a.UNSIGNED_SHORT&&he&&(q=he.RGBA16_EXT),y===a.SHORT&&he&&(q=he.RGBA16_SNORM_EXT),y===a.UNSIGNED_SHORT_4_4_4_4&&(q=a.RGBA4),y===a.UNSIGNED_SHORT_5_5_5_1&&(q=a.RGB5_A1)}return(q===a.R16F||q===a.R32F||q===a.RG16F||q===a.RG32F||q===a.RGBA16F||q===a.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function P(U,T){let y;return U?T===null||T===Ci||T===Ua?y=a.DEPTH24_STENCIL8:T===Si?y=a.DEPTH32F_STENCIL8:T===Dn&&(y=a.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===Ua?y=a.DEPTH_COMPONENT24:T===Si?y=a.DEPTH_COMPONENT32F:T===Dn&&(y=a.DEPTH_COMPONENT16),y}function H(U,T){return I(U)===!0||U.isFramebufferTexture&&U.minFilter!==Lt&&U.minFilter!==xt?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function R(U){let T=new WeakRef(U);i.get(U).__ref=T,m.add(T),b.register(U,T,T)}function E(U){let T=i.get(U).__ref;T!==void 0&&(m.delete(T),b.unregister(T))}function C(U){S(U.target)}function g(U){x(U.target)}function S(U){U.removeEventListener("dispose",C),E(U),O(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&l.delete(U)}function x(U){U.removeEventListener("dispose",g),E(U),_(U)}function k(){for(let U of m){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?x(T):S(T))}m.clear(),l.clear()}function O(U){let T=i.get(U);if(T.__webglInit===void 0)return;let y=U.source,ee=u.get(y);if(ee){let z=ee[T.__cacheKey];z.usedTimes--,z.usedTimes===0&&N(U),Object.keys(ee).length===0&&u.delete(y)}i.remove(U)}function N(U){let T=i.get(U);a.deleteTexture(T.__webglTexture);let y=U.source,ee=u.get(y);delete ee[T.__cacheKey],d.memory.textures--}function _(U){let T=i.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let y=U.depthTexture;if(y&&y.renderTarget===U&&S(y),U.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let re=0;re<T.__webglFramebuffer[z].length;re++)a.deleteFramebuffer(T.__webglFramebuffer[z][re]);else a.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)a.deleteFramebuffer(T.__webglFramebuffer[z]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=U.textures;for(let z=0,re=ee.length;z<re;z++){let he=i.get(ee[z]);he.__webglTexture&&(a.deleteTexture(he.__webglTexture),d.memory.textures--),i.remove(ee[z])}i.remove(U)}let Z=0;function W(){Z=0}function pe(){return Z}function me(U){Z=U}function se(){let U=Z;return U>=n.maxTextures&&xe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),Z+=1,U}function j(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function oe(U,T){let y=i.get(U);if(U.isVideoTexture&&Zt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&y.__version!==U.version){let ee=U.image;if(ee===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(y,U,T);return}}else U.isExternalTexture&&(y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,y.__webglTexture,a.TEXTURE0+T)}function Ie(U,T){let y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&y.__version!==U.version){gt(y,U,T);return}else U.isExternalTexture&&(y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,y.__webglTexture,a.TEXTURE0+T)}function Fe(U,T){let y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&y.__version!==U.version){gt(y,U,T);return}t.bindTexture(a.TEXTURE_3D,y.__webglTexture,a.TEXTURE0+T)}function Ae(U,T){let y=i.get(U);if(U.version>0&&y.__version!==U.version){ki(y,U,T);return}t.bindTexture(a.TEXTURE_CUBE_MAP,y.__webglTexture,a.TEXTURE0+T)}let _e={[an]:a.REPEAT,[P0]:a.CLAMP_TO_EDGE,[Sd]:a.MIRRORED_REPEAT},vt={[Lt]:a.NEAREST,[ns]:a.NEAREST_MIPMAP_NEAREST,[Mc]:a.NEAREST_MIPMAP_LINEAR,[xt]:a.LINEAR,[vl]:a.LINEAR_MIPMAP_NEAREST,[Y0]:a.LINEAR_MIPMAP_LINEAR},Xe={[jl]:a.NEVER,[Jc]:a.ALWAYS,[Vl]:a.LESS,[Fc]:a.LEQUAL,[Zl]:a.EQUAL,[gc]:a.GEQUAL,[Kl]:a.GREATER,[wl]:a.NOTEQUAL};function ut(U,T){let y=T.magFilter,ee=T.minFilter;if(T.type===Si&&T.format!==b0&&T.format!==I0&&e.has("OES_texture_float_linear")===!1&&((y!==Lt||ee!==Lt&&ee!==ns)&&d0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),y=Lt,ee=ee!==Lt&&ee!==xt&&T.mipmaps.length>0?ns:Lt),a.texParameteri(U,a.TEXTURE_WRAP_S,_e[T.wrapS]),a.texParameteri(U,a.TEXTURE_WRAP_T,_e[T.wrapT]),(U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY)&&a.texParameteri(U,a.TEXTURE_WRAP_R,_e[T.wrapR]),a.texParameteri(U,a.TEXTURE_MAG_FILTER,vt[y]),a.texParameteri(U,a.TEXTURE_MIN_FILTER,vt[ee]),T.compareFunction&&(a.texParameteri(U,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(U,a.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Lt||T.minFilter!==Mc&&T.minFilter!==Y0||T.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");a.texParameterf(U,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(U,T){let y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",C),R(T));let ee=T.source,z=u.get(ee);z===void 0&&(z={},u.set(ee,z));let re=j(T);if(re!==U.__cacheKey){z[re]===void 0&&(z[re]={texture:a.createTexture(),usedTimes:0},d.memory.textures++,y=!0),z[re].usedTimes++;let he=z[U.__cacheKey];he!==void 0&&(z[U.__cacheKey].usedTimes--,he.usedTimes===0&&N(T)),U.__cacheKey=re,U.__webglTexture=z[re].texture}return y}function nt(U,T,y){return Math.floor(Math.floor(U/y)/T)}function Wt(U,T,y,ee){let re=U.updateRanges;if(re.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,y,ee,T.data);else{re.sort((He,F)=>He.start-F.start);let he=0;for(let He=1;He<re.length;He++){let F=re[he],w=re[He],te=F.start+F.count,ne=nt(w.start,T.width,4),ue=nt(F.start,T.width,4);w.start<=te+1&&ne===ue&&nt(w.start+w.count-1,T.width,4)===ne?F.count=Math.max(F.count,w.start+w.count-F.start):(++he,re[he]=w)}re.length=he+1;let q=t.getParameter(a.UNPACK_ROW_LENGTH),G=t.getParameter(a.UNPACK_SKIP_PIXELS),de=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let He=0,F=re.length;He<F;He++){let w=re[He],te=Math.floor(w.start/4),ne=Math.ceil(w.count/4),ue=te%T.width,Pe=Math.floor(te/T.width),ye=ne,ie=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(a.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(a.TEXTURE_2D,0,ue,Pe,ye,ie,y,ee,T.data)}U.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,q),t.pixelStorei(a.UNPACK_SKIP_PIXELS,G),t.pixelStorei(a.UNPACK_SKIP_ROWS,de)}}function gt(U,T,y){let ee=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=a.TEXTURE_3D);let z=Bt(U,T),re=T.source;t.bindTexture(ee,U.__webglTexture,a.TEXTURE0+y);let he=i.get(re);if(re.version!==he.__version||z===!0){if(t.activeTexture(a.TEXTURE0+y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ie=dt.getPrimaries(dt.workingColorSpace),Oe=T.colorSpace===N0?null:dt.getPrimaries(T.colorSpace),Ce=T.colorSpace===N0||ie===Oe?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment);let G=$(T.image,!1,n.maxTextureSize);G=Qe(T,G);let de=r.convert(T.format,T.colorSpace),He=r.convert(T.type),F=A(T.internalFormat,de,He,T.normalized,T.colorSpace,T.isVideoTexture);ut(ee,T);let w,te=T.mipmaps,ne=T.isVideoTexture!==!0,ue=he.__version===void 0||z===!0,Pe=re.dataReady,ye=H(T,G);if(T.isDepthTexture)F=P(T.format===I0,T.type),ue&&(ne?t.texStorage2D(a.TEXTURE_2D,1,F,G.width,G.height):t.texImage2D(a.TEXTURE_2D,0,F,G.width,G.height,0,de,He,null));else if(T.isDataTexture)if(te.length>0){ne&&ue&&t.texStorage2D(a.TEXTURE_2D,ye,F,te[0].width,te[0].height);for(let ie=0,Oe=te.length;ie<Oe;ie++)w=te[ie],ne?Pe&&t.texSubImage2D(a.TEXTURE_2D,ie,0,0,w.width,w.height,de,He,w.data):t.texImage2D(a.TEXTURE_2D,ie,F,w.width,w.height,0,de,He,w.data);T.generateMipmaps=!1}else ne?(ue&&t.texStorage2D(a.TEXTURE_2D,ye,F,G.width,G.height),Pe&&Wt(T,G,de,He)):t.texImage2D(a.TEXTURE_2D,0,F,G.width,G.height,0,de,He,G.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&ue&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ye,F,te[0].width,te[0].height,G.depth);for(let ie=0,Oe=te.length;ie<Oe;ie++)if(w=te[ie],T.format!==gi)if(de!==null)if(ne){if(Pe)if(T.layerUpdates.size>0){let Ce=kc(w.width,w.height,T.format,T.type);for(let be of T.layerUpdates){let qe=w.data.subarray(be*Ce/w.data.BYTES_PER_ELEMENT,(be+1)*Ce/w.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ie,0,0,be,w.width,w.height,1,de,qe)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ie,0,0,0,w.width,w.height,G.depth,de,w.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ie,F,w.width,w.height,G.depth,0,w.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Pe&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,ie,0,0,0,w.width,w.height,G.depth,de,He,w.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ie,F,w.width,w.height,G.depth,0,de,He,w.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ne&&ue&&t.texStorage2D(a.TEXTURE_2D,ye,F,te[0].width,te[0].height);for(let ie=0,Oe=te.length;ie<Oe;ie++)w=te[ie],T.format!==gi?de!==null?ne?Pe&&t.compressedTexSubImage2D(a.TEXTURE_2D,ie,0,0,w.width,w.height,de,w.data):t.compressedTexImage2D(a.TEXTURE_2D,ie,F,w.width,w.height,0,w.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Pe&&t.texSubImage2D(a.TEXTURE_2D,ie,0,0,w.width,w.height,de,He,w.data):t.texImage2D(a.TEXTURE_2D,ie,F,w.width,w.height,0,de,He,w.data)}else if(T.isDataArrayTexture)if(ne){if(ue&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ye,F,G.width,G.height,G.depth),Pe)if(T.layerUpdates.size>0){let ie=kc(G.width,G.height,T.format,T.type);for(let Oe of T.layerUpdates){let Ce=G.data.subarray(Oe*ie/G.data.BYTES_PER_ELEMENT,(Oe+1)*ie/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Oe,G.width,G.height,1,de,He,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,de,He,G.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,F,G.width,G.height,G.depth,0,de,He,G.data);else if(T.isData3DTexture)ne?(ue&&t.texStorage3D(a.TEXTURE_3D,ye,F,G.width,G.height,G.depth),Pe&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,de,He,G.data)):t.texImage3D(a.TEXTURE_3D,0,F,G.width,G.height,G.depth,0,de,He,G.data);else if(T.isFramebufferTexture){if(ue)if(ne)t.texStorage2D(a.TEXTURE_2D,ye,F,G.width,G.height);else{let ie=G.width,Oe=G.height;for(let Ce=0;Ce<ye;Ce++)t.texImage2D(a.TEXTURE_2D,Ce,F,ie,Oe,0,de,He,null),ie>>=1,Oe>>=1}}else if(T.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){let ie=a.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==ie){ie.appendChild(G),l.add(T),ie.onpaint=qe=>{let Yt=qe.changedElements;for(let Wi of l)Yt.includes(Wi.image)&&(Wi.needsUpdate=!0)},ie.requestPaint();return}let Oe;try{Oe=ie.getElementImageDefaultSize(G)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;ie.requestPaint();return}let Ce=Math.ceil(Oe.width),be=Math.ceil(Oe.height);if(Ce===0||be===0)return;(ue||U.__width!==Ce||U.__height!==be)&&(t.texImage2D(a.TEXTURE_2D,0,a.RGBA8,Ce,be,0,a.RGBA,a.UNSIGNED_BYTE,null),U.__width=Ce,U.__height=be),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,G,{width:Ce,height:be}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(te.length>0){if(ne&&ue){let ie=Ze(te[0]);t.texStorage2D(a.TEXTURE_2D,ye,F,ie.width,ie.height)}for(let ie=0,Oe=te.length;ie<Oe;ie++)w=te[ie],ne?Pe&&t.texSubImage2D(a.TEXTURE_2D,ie,0,0,de,He,w):t.texImage2D(a.TEXTURE_2D,ie,F,de,He,w);T.generateMipmaps=!1}else if(ne){if(ue){let ie=Ze(G);t.texStorage2D(a.TEXTURE_2D,ye,F,ie.width,ie.height)}Pe&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,de,He,G)}else t.texImage2D(a.TEXTURE_2D,0,F,de,He,G);I(T)&&T.mipmapsAutoUpdate===!0&&L(ee),he.__version=re.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ki(U,T,y){if(T.image.length!==6)return;let ee=Bt(U,T),z=T.source;t.bindTexture(a.TEXTURE_CUBE_MAP,U.__webglTexture,a.TEXTURE0+y);let re=i.get(z);if(z.version!==re.__version||ee===!0){t.activeTexture(a.TEXTURE0+y);let he=dt.getPrimaries(dt.workingColorSpace),q=T.colorSpace===N0?null:dt.getPrimaries(T.colorSpace),G=T.colorSpace===N0||he===q?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let de=T.isCompressedTexture||T.image[0].isCompressedTexture,He=T.image[0]&&T.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!de&&!He?F[be]=$(T.image[be],!0,n.maxCubemapSize):F[be]=He?T.image[be].image:T.image[be],F[be]=Qe(T,F[be]);let w=F[0],te=r.convert(T.format,T.colorSpace),ne=r.convert(T.type),ue=A(T.internalFormat,te,ne,T.normalized,T.colorSpace),Pe=T.isVideoTexture!==!0,ye=re.__version===void 0||ee===!0,ie=z.dataReady,Oe=H(T,w);ut(a.TEXTURE_CUBE_MAP,T);let Ce;if(T.isDepthTexture){if(ue=P(T.format===I0,T.type),ye)if(Pe)t.texStorage2D(a.TEXTURE_CUBE_MAP,1,ue,w.width,w.height);else for(let be=0;be<6;be++)t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,w.width,w.height,0,te,ne,null)}else if(de){Pe&&ye&&t.texStorage2D(a.TEXTURE_CUBE_MAP,Oe,ue,w.width,w.height);for(let be=0;be<6;be++){Ce=F[be].mipmaps;for(let qe=0;qe<Ce.length;qe++){let Yt=Ce[qe];T.format!==gi?te!==null?Pe?ie&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Yt.width,Yt.height,te,Yt.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,ue,Yt.width,Yt.height,0,Yt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Yt.width,Yt.height,te,ne,Yt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,ue,Yt.width,Yt.height,0,te,ne,Yt.data)}}}else{if(Ce=T.mipmaps,Pe&&ye){Ce.length>0&&Oe++;let be=Ze(F[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,Oe,ue,be.width,be.height)}for(let be=0;be<6;be++)if(He){Pe?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,te,ne,F[be].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,F[be].width,F[be].height,0,te,ne,F[be].data);for(let qe=0;qe<Ce.length;qe++){let Wi=Ce[qe].image[be].image;Pe?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,Wi.width,Wi.height,te,ne,Wi.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,ue,Wi.width,Wi.height,0,te,ne,Wi.data)}}else{Pe?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te,ne,F[be]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,te,ne,F[be]);for(let qe=0;qe<Ce.length;qe++){let Yt=Ce[qe];Pe?ie&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,te,ne,Yt.image[be]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,ue,te,ne,Yt.image[be])}}}I(T)&&T.mipmapsAutoUpdate===!0&&L(a.TEXTURE_CUBE_MAP),re.__version=z.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Rt(U,T,y,ee,z,re){let he=r.convert(y.format,y.colorSpace),q=r.convert(y.type),G=A(y.internalFormat,he,q,y.normalized,y.colorSpace),de=i.get(T),He=i.get(y);if(He.__renderTarget=T,!de.__hasExternalTextures){let F=Math.max(1,T.width>>re),w=Math.max(1,T.height>>re);z===a.TEXTURE_3D||z===a.TEXTURE_2D_ARRAY?t.texImage3D(z,re,G,F,w,T.depth,0,he,q,null):t.texImage2D(z,re,G,F,w,0,he,q,null)}t.bindFramebuffer(a.FRAMEBUFFER,U),ce(T)?s.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ee,z,He.__webglTexture,0,Ut(T)):(z===a.TEXTURE_2D||z>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ee,z,He.__webglTexture,re),t.bindFramebuffer(a.FRAMEBUFFER,null)}function zi(U,T,y){if(a.bindRenderbuffer(a.RENDERBUFFER,U),T.depthBuffer){let ee=T.depthTexture,z=ee&&ee.isDepthTexture?ee.type:null,re=P(T.stencilBuffer,z),he=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ce(T)?s.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ut(T),re,T.width,T.height):y?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ut(T),re,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,re,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,he,a.RENDERBUFFER,U)}else{let ee=T.textures;for(let z=0;z<ee.length;z++){let re=ee[z],he=r.convert(re.format,re.colorSpace),q=r.convert(re.type),G=A(re.internalFormat,he,q,re.normalized,re.colorSpace);ce(T)?s.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ut(T),G,T.width,T.height):y?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ut(T),G,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,G,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function ei(U,T,y){let ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(T.depthTexture);z.__renderTarget=T;let re=ee?T.depthTexture.image[0]:T.depthTexture.image;(!z.__webglTexture||re.width!==T.width||re.height!==T.height)&&(re.width=T.width,re.height=T.height,T.depthTexture.needsUpdate=!0),ee?Ae(T.depthTexture,0):oe(T.depthTexture,0);let he=z.__webglTexture,q=Ut(T),G=ee?a.TEXTURE_CUBE_MAP_POSITIVE_X+y:a.TEXTURE_2D,de=T.depthTexture.format===I0?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===b0)ce(T)?s.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,de,G,he,0,q):a.framebufferTexture2D(a.FRAMEBUFFER,de,G,he,0);else if(T.depthTexture.format===I0)ce(T)?s.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,de,G,he,0,q):a.framebufferTexture2D(a.FRAMEBUFFER,de,G,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ti(U){let T=i.get(U),y=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let ee=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",z)};ee.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=ee}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(y)for(let ee=0;ee<6;ee++)ei(T.__webglFramebuffer[ee],U,ee);else U.texture.mipmaps.length>0?ei(T.__webglFramebuffer[0],U,0):ei(T.__webglFramebuffer,U,0);else if(y){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=a.createRenderbuffer(),zi(T.__webglDepthbuffer[ee],U,!1);else{let z=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[ee];a.bindRenderbuffer(a.RENDERBUFFER,re),a.framebufferRenderbuffer(a.FRAMEBUFFER,z,a.RENDERBUFFER,re)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),zi(T.__webglDepthbuffer,U,!1);else{let z=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,re),a.framebufferRenderbuffer(a.FRAMEBUFFER,z,a.RENDERBUFFER,re)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function ji(U,T,y){let ee=i.get(U);T!==void 0&&Rt(ee.__webglFramebuffer,U,U.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),y!==void 0&&Ti(U)}function Vi(U){let T=U.texture,y=i.get(U),ee=i.get(T);U.addEventListener("dispose",g),R(U);let z=U.textures,re=U.isWebGLCubeRenderTarget===!0,he=z.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=a.createTexture()),ee.__version=T.version,d.memory.textures++),re){y.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){y.__webglFramebuffer[q]=[];for(let G=0;G<T.mipmaps.length;G++)y.__webglFramebuffer[q][G]=a.createFramebuffer()}else y.__webglFramebuffer[q]=a.createFramebuffer()}else{if(T.mipmaps.length>0){y.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)y.__webglFramebuffer[q]=a.createFramebuffer()}else y.__webglFramebuffer=a.createFramebuffer();if(he)for(let q=0,G=z.length;q<G;q++){let de=i.get(z[q]);de.__webglTexture===void 0&&(de.__webglTexture=a.createTexture(),d.memory.textures++)}if(U.samples>0&&ce(U)===!1){y.__webglMultisampledFramebuffer=a.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let q=0;q<z.length;q++){let G=z[q];y.__webglColorRenderbuffer[q]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,y.__webglColorRenderbuffer[q]);let de=r.convert(G.format,G.colorSpace),He=r.convert(G.type),F=A(G.internalFormat,de,He,G.normalized,G.colorSpace,U.isXRRenderTarget===!0),w=Ut(U);a.renderbufferStorageMultisample(a.RENDERBUFFER,w,F,U.width,U.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+q,a.RENDERBUFFER,y.__webglColorRenderbuffer[q])}a.bindRenderbuffer(a.RENDERBUFFER,null),U.depthBuffer&&(y.__webglDepthRenderbuffer=a.createRenderbuffer(),zi(y.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(re){t.bindTexture(a.TEXTURE_CUBE_MAP,ee.__webglTexture),ut(a.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)Rt(y.__webglFramebuffer[q][G],U,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+q,G);else Rt(y.__webglFramebuffer[q],U,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);I(T)?L(a.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(he){for(let q=0,G=z.length;q<G;q++){let de=z[q],He=i.get(de),F=a.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(F=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(F,He.__webglTexture),ut(F,de),Rt(y.__webglFramebuffer,U,de,a.COLOR_ATTACHMENT0+q,F,0),I(de)&&L(F)}t.unbindTexture()}else{let q=a.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(q=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(q,ee.__webglTexture),ut(q,T),T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)Rt(y.__webglFramebuffer[G],U,T,a.COLOR_ATTACHMENT0,q,G);else Rt(y.__webglFramebuffer,U,T,a.COLOR_ATTACHMENT0,q,0);I(T)?L(q):T.mipmaps.length>0&&a.texParameteri(q,a.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ti(U)}function X(U){let T=U.textures;for(let y=0,ee=T.length;y<ee;y++){let z=T[y];if(I(z)&&z.mipmapsAutoUpdate===!0){let re=M(U),he=i.get(z).__webglTexture;t.bindTexture(re,he),L(re),t.unbindTexture()}}}let Zi=[];function Et(U){if(U.samples>0){if(ce(U)===!1){let T=U.textures,y=U.width,ee=U.height,z=a.COLOR_BUFFER_BIT,re=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,he=i.get(U),q=T.length>1;if(q)for(let de=0;de<T.length;de++)t.bindFramebuffer(a.FRAMEBUFFER,he.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+de,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,he.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+de,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let de=0;de<T.length;de++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(z|=a.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(z|=a.STENCIL_BUFFER_BIT)),q){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let He=i.get(T[de]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,He,0)}a.blitFramebuffer(0,0,y,ee,0,0,y,ee,z,a.NEAREST),o===!0&&(Zi.length=0,Zi.push(a.COLOR_ATTACHMENT0+de),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Zi.push(re),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Zi))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),q)for(let de=0;de<T.length;de++){t.bindFramebuffer(a.FRAMEBUFFER,he.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+de,a.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let He=i.get(T[de]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,he.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+de,a.TEXTURE_2D,He,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&o){let T=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function Ut(U){return Math.min(n.maxSamples,U.samples)}function ce(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Zt(U){let T=d.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function Qe(U,T){let y=U.colorSpace,ee=U.format,z=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||y!==Vn&&y!==N0&&(dt.getTransfer(y)===ft?(ee!==gi||z!==Di)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",y)),T}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=W,this.getTextureUnits=pe,this.setTextureUnits=me,this.setTexture2D=oe,this.setTexture2DArray=Ie,this.setTexture3D=Fe,this.setTextureCube=Ae,this.rebindTextures=ji,this.setupRenderTarget=Vi,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ti,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ce,this.dispose=k}function zP(a,e){function t(i,n=N0){let r,d=dt.getTransfer(n);if(i===Di)return a.UNSIGNED_BYTE;if(i===ds)return a.UNSIGNED_SHORT_4_4_4_4;if(i===ss)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Rc)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return a.BYTE;if(i===Bc)return a.SHORT;if(i===Dn)return a.UNSIGNED_SHORT;if(i===rs)return a.INT;if(i===Ci)return a.UNSIGNED_INT;if(i===Si)return a.FLOAT;if(i===Fi)return a.HALF_FLOAT;if(i===Uc)return a.ALPHA;if(i===Cc)return a.RGB;if(i===gi)return a.RGBA;if(i===b0)return a.DEPTH_COMPONENT;if(i===I0)return a.DEPTH_STENCIL;if(i===os)return a.RED;if(i===cs)return a.RED_INTEGER;if(i===ha)return a.RG;if(i===hs)return a.RG_INTEGER;if(i===ls)return a.RGBA_INTEGER;if(i===lr||i===fr||i===ur||i===pr)if(d===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fs||i===us||i===ps||i===ms)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===us)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ps)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ms)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ds||i===Ps||i===bs||i===$s||i===As||i===mr||i===Ls)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ds||i===Ps)return d===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$s)return r.COMPRESSED_R11_EAC;if(i===As)return r.COMPRESSED_SIGNED_R11_EAC;if(i===mr)return r.COMPRESSED_RG11_EAC;if(i===Ls)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Is||i===Hs||i===Ms||i===Ts||i===Bs||i===Rs||i===Es||i===Us||i===Cs||i===Ss||i===Fs||i===gs||i===Js||i===xs)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Is)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ms)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ts)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Es)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Us)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ss)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Js)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xs)return d===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xs||i===Qs||i===ys)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xs)return d===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qs)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ys)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vs||i===Ys||i===Dr||i===Ns)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vs)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ys)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ns)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ua?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}var WP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new we({vertexShader:WP,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends $0{constructor(e,t){super();let i=this,n=null,r=1,d=null,s="local-floor",o=1,c=null,h=null,l=null,f=null,u=null,m=null,b=typeof XRWebGLBinding<"u",p=new zc,D={},$=t.getContextAttributes(),I=null,L=null,M=[],A=[],P=new Ke,H=null,R=null,E=new di;E.viewport=new It;let C=new di;C.viewport=new It;let g=[E,C],S=new as,x=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=M[j];return oe===void 0&&(oe=new on,M[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=M[j];return oe===void 0&&(oe=new on,M[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=M[j];return oe===void 0&&(oe=new on,M[j]=oe),oe.getHandSpace()};function O(j){let oe=A.indexOf(j.inputSource);if(oe===-1)return;let Ie=M[oe];Ie!==void 0&&(Ie.update(j.inputSource,j.frame,c||d),Ie.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",_);for(let j=0;j<M.length;j++){let oe=A[j];oe!==null&&(A[j]=null,M[j].disconnect(oe))}x=null,k=null,p.reset();for(let j in D)delete D[j];if(e.setRenderTarget(I),u=null,f=null,l=null,n=null,L=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(H),e.setSize(P.width,P.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,i.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||d},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return l===null&&b&&(l=new XRWebGLBinding(n,t)),l},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(I=e.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",N),n.addEventListener("inputsourceschange",_),$.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Fe=null,Ae=null;$.depth&&(Ae=$.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=$.stencil?I0:b0,Fe=$.stencil?Ua:Ci);let _e={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(_e),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),L=new mi(f.textureWidth,f.textureHeight,{format:gi,type:Di,depthTexture:new c0(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:$.stencil,colorSpace:e.outputColorSpace,samples:$.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:$.antialias,alpha:!0,depth:$.depth,stencil:$.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,t,Ie),n.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),L=new mi(u.framebufferWidth,u.framebufferHeight,{format:gi,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:$.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(o),c=null,d=await n.requestReferenceSpace(s),se.setContext(n),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function _(j){for(let oe=0;oe<j.removed.length;oe++){let Ie=j.removed[oe],Fe=A.indexOf(Ie);Fe>=0&&(A[Fe]=null,M[Fe].disconnect(Ie))}for(let oe=0;oe<j.added.length;oe++){let Ie=j.added[oe],Fe=A.indexOf(Ie);if(Fe===-1){for(let _e=0;_e<M.length;_e++)if(_e>=A.length){A.push(Ie),Fe=_e;break}else if(A[_e]===null){A[_e]=Ie,Fe=_e;break}if(Fe===-1)break}let Ae=M[Fe];Ae&&Ae.connect(Ie)}}function Z(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let oe=j.near,Ie=j.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(Ie=p.depthFar)),S.near=C.near=E.near=oe,S.far=C.far=E.far=Ie,(x!==S.near||k!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),x=S.near,k=S.far),S.layers.mask=j.layers.mask|6,E.layers.mask=S.layers.mask&-5,C.layers.mask=S.layers.mask&-3;let Fe=j.parent,Ae=S.cameras;Z(S,Fe);for(let _e=0;_e<Ae.length;_e++)Z(Ae[_e],Fe);S.projectionMatrix.copy(E.projectionMatrix),S.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),W(j,S,Fe)};function W(j,oe,Ie){Ie===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(Ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gd*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return o},this.setFoveation=function(j){o=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(S)},this.getCameraTexture=function(j){return D[j]};let pe=null;function me(j,oe){if(h=oe.getViewerPose(c||d),m=oe,h!==null){let Ie=h.views;u!==null&&(e.setRenderTargetFramebuffer(L,u.framebuffer),e.setRenderTarget(L));let Fe=!1;Ie.length!==S.cameras.length&&(S.cameras.length=0,Fe=!0);for(let Xe=0;Xe<Ie.length;Xe++){let ut=Ie[Xe],Bt=null;if(u!==null)Bt=u.getViewport(ut);else{let Wt=l.getViewSubImage(f,ut);Bt=Wt.viewport,Xe===0&&(e.setRenderTargetTextures(L,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(L))}let nt=g[Xe];nt===void 0&&(nt=new di,nt.layers.enable(Xe),nt.viewport=new It,g[Xe]=nt),nt.matrix.fromArray(ut.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ut.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Xe===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Fe===!0&&S.cameras.push(nt)}let Ae=n.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){l=i.getBinding();let Xe=l.getDepthInformation(Ie[0]);Xe&&Xe.isValid&&Xe.texture&&p.init(Xe,n.renderState)}if(Ae&&Ae.includes("camera-access")&&b){e.state.unbindTexture(),l=i.getBinding();for(let Xe=0;Xe<Ie.length;Xe++){let ut=Ie[Xe].camera;if(ut){let Bt=D[ut];Bt||(Bt=new ar,D[ut]=Bt);let nt=l.getCameraImage(ut);Bt.sourceTexture=nt}}}}for(let Ie=0;Ie<M.length;Ie++){let Fe=A[Ie],Ae=M[Ie];Fe!==null&&Ae!==void 0&&Ae.update(Fe,oe,c||d)}pe&&pe(j,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let se=new Tf;se.setAnimationLoop(me),this.setAnimationLoop=function(j){pe=j},this.dispose=function(){}}},tb=new Ge,xf=new je;xf.set(-1,0,0,0,1,0,0,0,1);function ib(a,e){function t(p,D){p.matrixAutoUpdate===!0&&p.updateMatrix(),D.value.copy(p.matrix)}function i(p,D){D.color.getRGB(p.fogColor.value,vc(a)),D.isFog?(p.fogNear.value=D.near,p.fogFar.value=D.far):D.isFogExp2&&(p.fogDensity.value=D.density)}function n(p,D,$,I,L){D.isNodeMaterial?D.uniformsNeedUpdate=!1:D.isMeshBasicMaterial?r(p,D):D.isMeshLambertMaterial?(r(p,D),D.envMap&&(p.envMapIntensity.value=D.envMapIntensity)):D.isMeshToonMaterial?(r(p,D),l(p,D)):D.isMeshPhongMaterial?(r(p,D),h(p,D),D.envMap&&(p.envMapIntensity.value=D.envMapIntensity)):D.isMeshStandardMaterial?(r(p,D),f(p,D),D.isMeshPhysicalMaterial&&u(p,D,L)):D.isMeshMatcapMaterial?(r(p,D),m(p,D)):D.isMeshDepthMaterial?r(p,D):D.isMeshDistanceMaterial?(r(p,D),b(p,D)):D.isMeshNormalMaterial?r(p,D):D.isLineBasicMaterial?(d(p,D),D.isLineDashedMaterial&&s(p,D)):D.isPointsMaterial?o(p,D,$,I):D.isSpriteMaterial?c(p,D):D.isShadowMaterial?(p.color.value.copy(D.color),p.opacity.value=D.opacity):D.isShaderMaterial&&(D.uniformsNeedUpdate=!1)}function r(p,D){p.opacity.value=D.opacity,D.color&&p.diffuse.value.copy(D.color),D.emissive&&p.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity),D.map&&(p.map.value=D.map,t(D.map,p.mapTransform)),D.alphaMap&&(p.alphaMap.value=D.alphaMap,t(D.alphaMap,p.alphaMapTransform)),D.bumpMap&&(p.bumpMap.value=D.bumpMap,t(D.bumpMap,p.bumpMapTransform),p.bumpScale.value=D.bumpScale,D.side===ti&&(p.bumpScale.value*=-1)),D.normalMap&&(p.normalMap.value=D.normalMap,t(D.normalMap,p.normalMapTransform),p.normalScale.value.copy(D.normalScale),D.side===ti&&p.normalScale.value.negate()),D.displacementMap&&(p.displacementMap.value=D.displacementMap,t(D.displacementMap,p.displacementMapTransform),p.displacementScale.value=D.displacementScale,p.displacementBias.value=D.displacementBias),D.emissiveMap&&(p.emissiveMap.value=D.emissiveMap,t(D.emissiveMap,p.emissiveMapTransform)),D.specularMap&&(p.specularMap.value=D.specularMap,t(D.specularMap,p.specularMapTransform)),D.alphaTest>0&&(p.alphaTest.value=D.alphaTest);let $=e.get(D),I=$.envMap,L=$.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(L)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xf),p.reflectivity.value=D.reflectivity,p.ior.value=D.ior,p.refractionRatio.value=D.refractionRatio),D.lightMap&&(p.lightMap.value=D.lightMap,p.lightMapIntensity.value=D.lightMapIntensity,t(D.lightMap,p.lightMapTransform)),D.aoMap&&(p.aoMap.value=D.aoMap,p.aoMapIntensity.value=D.aoMapIntensity,t(D.aoMap,p.aoMapTransform))}function d(p,D){p.diffuse.value.copy(D.color),p.opacity.value=D.opacity,D.map&&(p.map.value=D.map,t(D.map,p.mapTransform))}function s(p,D){p.dashSize.value=D.dashSize,p.totalSize.value=D.dashSize+D.gapSize,p.scale.value=D.scale}function o(p,D,$,I){p.diffuse.value.copy(D.color),p.opacity.value=D.opacity,p.size.value=D.size*$,p.scale.value=I*.5,D.map&&(p.map.value=D.map,t(D.map,p.uvTransform)),D.alphaMap&&(p.alphaMap.value=D.alphaMap,t(D.alphaMap,p.alphaMapTransform)),D.alphaTest>0&&(p.alphaTest.value=D.alphaTest)}function c(p,D){p.diffuse.value.copy(D.color),p.opacity.value=D.opacity,p.rotation.value=D.rotation,D.map&&(p.map.value=D.map,t(D.map,p.mapTransform)),D.alphaMap&&(p.alphaMap.value=D.alphaMap,t(D.alphaMap,p.alphaMapTransform)),D.alphaTest>0&&(p.alphaTest.value=D.alphaTest)}function h(p,D){p.specular.value.copy(D.specular),p.shininess.value=Math.max(D.shininess,1e-4)}function l(p,D){D.gradientMap&&(p.gradientMap.value=D.gradientMap)}function f(p,D){p.metalness.value=D.metalness,D.metalnessMap&&(p.metalnessMap.value=D.metalnessMap,t(D.metalnessMap,p.metalnessMapTransform)),p.roughness.value=D.roughness,D.roughnessMap&&(p.roughnessMap.value=D.roughnessMap,t(D.roughnessMap,p.roughnessMapTransform)),D.envMap&&(p.envMapIntensity.value=D.envMapIntensity)}function u(p,D,$){p.ior.value=D.ior,D.diffuseRoughness>0&&(p.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=D.diffuseRoughnessMap,t(D.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),D.sheen>0&&(p.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),p.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap&&(p.sheenColorMap.value=D.sheenColorMap,t(D.sheenColorMap,p.sheenColorMapTransform)),D.sheenRoughnessMap&&(p.sheenRoughnessMap.value=D.sheenRoughnessMap,t(D.sheenRoughnessMap,p.sheenRoughnessMapTransform))),D.clearcoat>0&&(p.clearcoat.value=D.clearcoat,p.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap&&(p.clearcoatMap.value=D.clearcoatMap,t(D.clearcoatMap,p.clearcoatMapTransform)),D.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,t(D.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),D.clearcoatNormalMap&&(p.clearcoatNormalMap.value=D.clearcoatNormalMap,t(D.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===ti&&p.clearcoatNormalScale.value.negate())),D.dispersion>0&&(p.dispersion.value=D.dispersion),D.retroreflectivity>0&&(p.retroreflectivity.value=D.retroreflectivity),D.iridescence>0&&(p.iridescence.value=D.iridescence,p.iridescenceIOR.value=D.iridescenceIOR,p.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap&&(p.iridescenceMap.value=D.iridescenceMap,t(D.iridescenceMap,p.iridescenceMapTransform)),D.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=D.iridescenceThicknessMap,t(D.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),D.transmission>0&&(p.transmission.value=D.transmission,p.transmissionSamplerMap.value=$.texture,p.transmissionSamplerSize.value.set($.width,$.height),D.transmissionMap&&(p.transmissionMap.value=D.transmissionMap,t(D.transmissionMap,p.transmissionMapTransform)),p.thickness.value=D.thickness,D.thicknessMap&&(p.thicknessMap.value=D.thicknessMap,t(D.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=D.attenuationDistance,p.attenuationColor.value.copy(D.attenuationColor)),D.anisotropy>0&&(p.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap&&(p.anisotropyMap.value=D.anisotropyMap,t(D.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=D.specularIntensity,p.specularColor.value.copy(D.specularColor),D.specularColorMap&&(p.specularColorMap.value=D.specularColorMap,t(D.specularColorMap,p.specularColorMapTransform)),D.specularIntensityMap&&(p.specularIntensityMap.value=D.specularIntensityMap,t(D.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,D){D.matcap&&(p.matcap.value=D.matcap)}function b(p,D){let $=e.get(D).light;p.referencePosition.value.setFromMatrixPosition($.matrixWorld),p.nearDistance.value=$.shadow.camera.near,p.farDistance.value=$.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ab(a,e,t,i){let n={},r={};function d($,I){let L=I.program;i.uniformBlockBinding($,L,n[$.id])}function s($,I){let L=n[$.id];L===void 0&&(m($),L=o($),n[$.id]=L,$.addEventListener("dispose",p));let M=I.program;i.updateUBOMapping($,M);let A=e.render.frame;r[$.id]!==A&&(c($),r[$.id]=A)}function o($){let I=a.createBuffer(),L=$.__size,M=$.usage;return a.bindBuffer(a.UNIFORM_BUFFER,I),a.bufferData(a.UNIFORM_BUFFER,L,M),a.bindBuffer(a.UNIFORM_BUFFER,null),I}function c($){let I=n[$.id],L=$.uniforms,M=$.__cache;a.bindBuffer(a.UNIFORM_BUFFER,I);for(let A=0,P=L.length;A<P;A++){let H=L[A];if(Array.isArray(H))for(let R=0,E=H.length;R<E;R++)h(H[R],A,R,M);else h(H,A,0,M)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function h($,I,L,M){if(f($,I,L,M)===!0){let A=$.__offset,P=$.value;if(Array.isArray(P)){let H=0;for(let R=0;R<P.length;R++){let E=P[R],C=b(E,!0);l(E,$.__data,H),H+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else l(P,$.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,A,$.__data)}}function l($,I,L){typeof $=="number"||typeof $=="boolean"?I[L]=$:$.isMatrix3?(I[L]=$.elements[0],I[L+1]=$.elements[1],I[L+2]=$.elements[2],I[L+3]=0,I[L+4]=$.elements[3],I[L+5]=$.elements[4],I[L+6]=$.elements[5],I[L+7]=0,I[L+8]=$.elements[6],I[L+9]=$.elements[7],I[L+10]=$.elements[8],I[L+11]=0):ArrayBuffer.isView($)?I.set($.subarray(0,I.length-L),L):$.toArray(I,L)}function f($,I,L,M){let A=$.value,P=I+"_"+L;if(Array.isArray(A)){M[P]===void 0&&(M[P]=[]);let H=M[P],R=!1;for(let E=0;E<A.length;E++)u(A[E],H,E)===!0&&(R=!0);return R}return u(A,M,P)}function u($,I,L){if(I[L]===void 0)return typeof $=="number"||typeof $=="boolean"?I[L]=$:ArrayBuffer.isView($)?I[L]=$.slice():I[L]=$.clone(),!0;{let M=I[L];if(typeof $=="number"||typeof $=="boolean"){if(M!==$)return I[L]=$,!0}else{if(ArrayBuffer.isView($))return!0;if(M.equals($)===!1)return M.copy($),!0}}return!1}function m($){let I=$.uniforms,L=0,M=16;for(let P=0,H=I.length;P<H;P++){let R=Array.isArray(I[P])?I[P]:[I[P]];for(let E=0,C=R.length;E<C;E++){let g=R[E],S=Array.isArray(g.value)?g.value:[g.value],x=Array.isArray(I[P])||Array.isArray(g.value),k=L;for(let N=0,_=S.length;N<_;N++){let Z=S[N],W=b(Z,x),pe=L%M,me=pe%W.boundary,se=pe+me;L+=me,se!==0&&M-se<W.storage&&(L+=M-se),N===0&&(k=L),L+=W.storage}let O=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new O((L-k)/Float32Array.BYTES_PER_ELEMENT),g.__offset=k}}let A=L%M;return A>0&&(L+=M-A),$.__size=L,$.__cache={},this}function b($,I){let L={boundary:0,storage:0};return typeof $=="number"||typeof $=="boolean"?(L.boundary=4,L.storage=4):$.isVector2?(L.boundary=8,L.storage=8):$.isVector3||$.isColor?(L.boundary=16,L.storage=12):$.isVector4?(L.boundary=16,L.storage=16):$.isMatrix3?(L.boundary=16,L.storage=48):$.isMatrix4?(L.boundary=16,L.storage=64):$.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView($)?(L.boundary=16,L.storage=$.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",$),I===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function p($){let I=$.target;I.removeEventListener("dispose",p),a.deleteBuffer(n[I.id]),delete n[I.id],delete r[I.id]}function D(){for(let $ in n)a.deleteBuffer(n[$]);n={},r={}}return{bind:d,update:s,dispose:D}}var nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),H0=null;function rb(){return H0===null&&(H0=new Ma(nb,16,16,ha,Fi),H0.name="DFG_LUT",H0.minFilter=xt,H0.magFilter=xt,H0.wrapS=P0,H0.wrapT=P0,H0.generateMipmaps=!1,H0.needsUpdate=!0),H0}var _s=class{constructor(e={}){let{canvas:t=Ol(),context:i=null,depth:n=!0,stencil:r=!1,alpha:d=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Di}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=d;let b=u,p=new Set([ls,hs,cs]),D=new Set([Di,Ci,Dn,Ua,ds,ss]),$=new Uint32Array(4),I=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,A=null,P=[],H=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=L0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,g=null,S=null,x=null,k=null;this._outputColorSpace=Ei;let O=0,N=0,_=null,Z=-1,W=null,pe=new It,me=new It,se=null,j=new et(0),oe=0,Ie=t.width,Fe=t.height,Ae=1,_e=null,vt=null,Xe=new It(0,0,Ie,Fe),ut=new It(0,0,Ie,Fe),Bt=!1,nt=new y0,Wt=new Xd,gt=!1,ki=!1,Rt=new Ge,zi=new Q,ei=new It,Ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ji=!1;function Vi(){return _===null?Ae:1}let X=i;function Zi(B,J){return t.getContext(B,J)}let Et,Ut,ce,Zt,Qe,Ze,U,T,y,ee,z,re,he,q,G,de,He,F,w,te,ne,ue,Pe;try{let B={alpha:!0,depth:n,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",be,!1),X===null){let J="webgl2";if(X=Zi(J,B),X===null)throw Zi(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(B){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ve("WebGLRenderer: "+B.message),B}function ye(){Et=new DD(X),Et.init(),ne=new zP(X,Et),Ut=new rD(X,Et,e,ne),ce=new qP(X,Et),Ut.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),S=X.createFramebuffer(),x=X.createFramebuffer(),k=X.createFramebuffer(),Zt=new $D(X),Qe=new XP,Ze=new GP(X,Et,ce,Qe,Ut,ne,Zt),U=new mD(E),T=new bp(X),ue=new aD(X,T),y=new PD(X,T,Zt,ue),ee=new LD(X,y,T,ue,Zt),F=new AD(X,Ut,Ze),G=new dD(Qe),z=new xP(E,U,Et,Ut,ue,G),re=new ib(E,Qe),he=new yP,q=new VP(Et),He=new iD(E,U,ce,ee,m,o),de=new OP(E,ee,Ut),Pe=new ab(X,Zt,Ut,ce),w=new nD(X,Et,Zt),te=new bD(X,Et,Zt),Zt.programs=z.programs,E.capabilities=Ut,E.extensions=Et,E.properties=Qe,E.renderLists=he,E.shadowMap=de,E.state=ce,E.info=Zt}b!==Di&&(R=new HD(b,t.width,t.height,s,n,r));let ie=new Wc(E,X);this.xr=ie,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let B=Et.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Et.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(B){B===void 0||B===Ae||(Ae=B,this.setSize(Ie,Fe,!1))},this.getSize=function(B){return B.set(Ie,Fe)},this.setSize=function(B,J,V=!0){if(ie.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=B,Fe=J,t.width=Math.floor(B*Ae),t.height=Math.floor(J*Ae),V===!0&&(t.style.width=B+"px",t.style.height=J+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(Ie*Ae,Fe*Ae).floor()},this.setDrawingBufferSize=function(B,J,V){Ie=B,Fe=J,Ae=V,t.width=Math.floor(B*V),t.height=Math.floor(J*V),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(b===Di){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(pe)},this.getViewport=function(B){return B.copy(Xe)},this.setViewport=function(B,J,V,v){B.isVector4?Xe.set(B.x,B.y,B.z,B.w):Xe.set(B,J,V,v),ce.viewport(pe.copy(Xe).multiplyScalar(Vi()).round())},this.getScissor=function(B){return B.copy(ut)},this.setScissor=function(B,J,V,v){B.isVector4?ut.set(B.x,B.y,B.z,B.w):ut.set(B,J,V,v),ce.scissor(me.copy(ut).multiplyScalar(Vi()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(B){ce.setScissorTest(Bt=B)},this.setOpaqueSort=function(B){_e=B},this.setTransparentSort=function(B){vt=B},this.getClearColor=function(B){return B.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,V=!0){let v=0;if(B){let Y=!1;if(_!==null){let le=_.texture.format;Y=p.has(le)}if(Y){let le=_.texture.type,Te=D.has(le),fe=He.getClearColor(),Le=He.getClearAlpha(),Je=fe.r,Ne=fe.g,rt=fe.b;Te?($[0]=Je,$[1]=Ne,$[2]=rt,$[3]=Le,X.clearBufferuiv(X.COLOR,0,$)):(I[0]=Je,I[1]=Ne,I[2]=rt,I[3]=Le,X.clearBufferiv(X.COLOR,0,I))}else v|=X.COLOR_BUFFER_BIT}J&&(v|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(v|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v!==0&&X.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),g=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",be,!1),R!==null&&R.dispose(),He.dispose(),he.dispose(),q.dispose(),Ze.dispose(),Qe.dispose(),U.dispose(),ee.dispose(),y.dispose(),ue.dispose(),Pe.dispose(),z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Th),ie.removeEventListener("sessionend",Bh),Da.stop()};function Oe(B){B.preventDefault(),Xc("WebGLRenderer: Context Lost."),C=!0}function Ce(){Xc("WebGLRenderer: Context Restored."),C=!1;let B=Zt.autoReset,J=de.enabled,V=de.autoUpdate,v=de.needsUpdate,Y=de.type;ye(),Zt.autoReset=B,de.enabled=J,de.autoUpdate=V,de.needsUpdate=v,de.type=Y}function be(B){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function qe(B){let J=B.target;J.removeEventListener("dispose",qe),Yt(J)}function Yt(B){Wi(B),Qe.remove(B)}function Wi(B){let J=Qe.get(B).programs;J!==void 0&&(J.forEach(function(V){z.releaseProgram(V)}),(B.isShaderMaterial||B.isNodeMaterial)&&z.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,V,v,Y,le){J===null&&(J=Ti);let Te=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,fe=Eu(B,J,V,v,Y);ce.setMaterial(v,Te);let Le=V.index,Je=1;if(v.wireframe===!0){if(Le=y.getWireframeAttribute(V),Le===void 0)return;Je=2}let Ne=V.drawRange,rt=V.attributes.position,Ee=Ne.start*Je,tt=(Ne.start+Ne.count)*Je;le!==null&&(Ee=Math.max(Ee,le.start*Je),tt=Math.min(tt,(le.start+le.count)*Je)),Le!==null?(Ee=Math.max(Ee,0),tt=Math.min(tt,Le.count)):rt!=null&&(Ee=Math.max(Ee,0),tt=Math.min(tt,rt.count));let Jt=tt-Ee;if(Jt<0||Jt===1/0)return;ue.setup(Y,v,fe,V,Le);let Pt,Dt=w;if(Le!==null&&(Pt=T.get(Le),Dt=te,Dt.setIndex(Pt)),Y.isMesh)v.wireframe===!0?(ce.setLineWidth(v.wireframeLinewidth*Vi()),Dt.setMode(X.LINES)):Dt.setMode(X.TRIANGLES);else if(Y.isLine){let ii=v.linewidth;ii===void 0&&(ii=1),ce.setLineWidth(ii*Vi()),Y.isLineSegments?Dt.setMode(X.LINES):Y.isLineLoop?Dt.setMode(X.LINE_LOOP):Dt.setMode(X.LINE_STRIP)}else Y.isPoints?Dt.setMode(X.POINTS):Y.isSprite&&Dt.setMode(X.TRIANGLES);if(Y.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ii=Y._multiDrawStarts,Be=Y._multiDrawCounts,ui=Y._multiDrawCount,lt=Le?T.get(Le).bytesPerElement:1,Pa=Qe.get(v).currentProgram.getUniforms();for(let ai=0;ai<ui;ai++)Pa.setValue(X,"_gl_DrawID",ai),Dt.render(ii[ai]/lt,Be[ai])}else if(Y.isInstancedMesh)Dt.renderInstances(Ee,Jt,Y.count);else if(V.isInstancedBufferGeometry){let ii=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Be=Math.min(V.instanceCount,ii);Dt.renderInstances(Ee,Jt,Be)}else Dt.render(Ee,Jt)};function Mh(B,J,V,v){g!==null&&B.isNodeMaterial&&g.setObject(v,B),gt===!0&&G.setState(B,V,!1),B.transparent===!0&&B.side===Ct&&B.forceSinglePass===!1?(B.side=ti,B.needsUpdate=!0,xn(B,J,v),B.side=oa,B.needsUpdate=!0,xn(B,J,v),B.side=Ct):xn(B,J,v)}this.compile=function(B,J,V=null){V===null&&(V=B),g!==null&&g.renderStart(B,J,V),A=q.get(V),A.init(J),H.push(A),V.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),B!==V&&B.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),g!==null&&g.updateLights(A.state.lightsArray),ki=this.localClippingEnabled,gt=G.init(this.clippingPlanes,ki),gt===!0&&G.setGlobalState(this.clippingPlanes,J),g!==null&&de.render(A.state.shadowsArray,V,J);let v=new Set;return B.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let le=Y.material;if(le)if(Array.isArray(le))for(let Te=0;Te<le.length;Te++){let fe=le[Te];Mh(fe,V,J,Y),v.add(fe)}else Mh(le,V,J,Y),v.add(le)}),A=H.pop(),g!==null&&g.renderEnd(),v},this.compileAsync=function(B,J,V=null){let v=this.compile(B,J,V);return new Promise(Y=>{function le(){if(v.forEach(function(Te){let Le=Qe.get(Te).currentProgram;(Le===void 0||Le.isReady())&&v.delete(Te)}),v.size===0){Y(B);return}setTimeout(le,10)}Et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Eo=null;function Bu(B){Eo&&Eo(B)}function Th(){Da.stop()}function Bh(){Da.start()}let Da=new Tf;Da.setAnimationLoop(Bu),typeof self<"u"&&Da.setContext(self),this.setAnimationLoop=function(B){Eo=B,ie.setAnimationLoop(B),B===null?Da.stop():Da.start()},ie.addEventListener("sessionstart",Th),ie.addEventListener("sessionend",Bh),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;g!==null&&g.renderStart(B,J);let V=ie.enabled===!0&&ie.isPresenting===!0,v=R!==null&&(_===null||V)&&R.begin(E,_);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(J),J=ie.getCamera()),B.isScene===!0&&B.onBeforeRender(E,B,J,_),A=q.get(B,H.length),A.init(J),A.state.textureUnits=Ze.getTextureUnits(),H.push(A),Rt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Wt.setFromArrayCamera(J):nt.setFromProjectionMatrix(Rt,wi,J.reversedDepth),ki=this.localClippingEnabled,gt=G.init(this.clippingPlanes,ki),M=he.get(B,P.length),M.init(),P.push(M),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&Uo(Te,J,-1/0,E.sortObjects)}Uo(B,J,0,E.sortObjects),M.finish(),g!==null&&g.updateLights(A.state.lightsArray),E.sortObjects===!0&&M.sort(_e,vt),ji=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ji&&He.addToRenderList(M,B),this.info.autoReset===!0&&this.info.reset(),gt===!0&&G.beginShadows();let Y=A.state.shadowsArray;if(de.render(Y,B,J),gt===!0&&G.endShadows(),(v&&R.hasRenderPass())===!1){let Te=M.opaque,fe=M.transmissive;if(A.setupLights(),J.isArrayCamera){let Le=J.cameras;if(fe.length>0)for(let Je=0,Ne=Le.length;Je<Ne;Je++){let rt=Le[Je];Eh(Te,fe,B,rt)}ji&&He.render(B);for(let Je=0,Ne=Le.length;Je<Ne;Je++){let rt=Le[Je];Rh(M,B,rt,rt.viewport)}}else fe.length>0&&Eh(Te,fe,B,J),ji&&He.render(B),Rh(M,B,J)}_!==null&&N===0&&(Ze.updateMultisampleRenderTarget(_),Ze.updateRenderTargetMipmap(_)),v&&R.end(E),B.isScene===!0&&B.onAfterRender(E,B,J),ue.resetDefaultState(),Z=-1,W=null,H.pop(),H.length>0?(A=H[H.length-1],Ze.setTextureUnits(A.state.textureUnits),gt===!0&&G.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,P.pop(),P.length>0?M=P[P.length-1]:M=null,g!==null&&g.renderEnd()};function Uo(B,J,V,v){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)V=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLight)A.pushLight(B),B.castShadow&&A.pushShadow(B);else if(B.isSprite){let Te=J.isArrayCamera?Wt:nt;if(!B.frustumCulled||B.intersectsFrustum(Te)){v&&ei.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Rt);let fe=ee.update(B),Le=B.material;Le.visible&&M.push(B,fe,Le,V,ei.z,null,J)}}else if(B.isMesh||B.isLine||B.isPoints){let Te=J.isArrayCamera?Wt:nt;if(!B.frustumCulled||B.intersectsFrustum(Te)){let fe=ee.update(B),Le=B.material;if(v&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ei.copy(B.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ei.copy(fe.boundingSphere.center)),ei.applyMatrix4(B.matrixWorld).applyMatrix4(Rt)),Array.isArray(Le)){let Je=fe.groups;for(let Ne=0,rt=Je.length;Ne<rt;Ne++){let Ee=Je[Ne],tt=Le[Ee.materialIndex];tt&&tt.visible&&M.push(B,fe,tt,V,ei.z,Ee,J)}}else Le.visible&&M.push(B,fe,Le,V,ei.z,null,J)}}}let le=B.children;for(let Te=0,fe=le.length;Te<fe;Te++)Uo(le[Te],J,V,v)}function Rh(B,J,V,v){let{opaque:Y,transmissive:le,transparent:Te}=B;A.setupLightsView(V),gt===!0&&G.setGlobalState(E.clippingPlanes,V),v&&ce.viewport(pe.copy(v)),Y.length>0&&kr(Y,J,V),le.length>0&&kr(le,J,V),Te.length>0&&kr(Te,J,V),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Eh(B,J,V,v){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[v.id]===void 0){let Ee=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[v.id]=new mi(1,1,{generateMipmaps:!0,type:Ee?Fi:Di,minFilter:Y0,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let le=A.state.transmissionRenderTarget[v.id],Te=v.viewport||pe;le.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let fe=E.getRenderTarget(),Le=E.getActiveCubeFace(),Je=E.getActiveMipmapLevel();E.setRenderTarget(le),E.getClearColor(j),oe=E.getClearAlpha(),oe<1&&E.setClearColor(16777215,.5),E.clear(),ji&&He.render(V);let Ne=E.toneMapping;E.toneMapping=L0;let rt=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),A.setupLightsView(v),gt===!0&&G.setGlobalState(E.clippingPlanes,v),kr(B,V,v),Ze.updateMultisampleRenderTarget(le),Ze.updateRenderTargetMipmap(le),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let tt=0,Jt=J.length;tt<Jt;tt++){let Pt=J[tt],{object:Dt,geometry:ii,material:Be,group:ui}=Pt;if(Be.side===Ct&&Dt.layers.test(v.layers)){let lt=Be.side;Be.side=ti,Be.needsUpdate=!0,Uh(Dt,V,v,ii,Be,ui),Be.side=lt,Be.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ze.updateMultisampleRenderTarget(le),Ze.updateRenderTargetMipmap(le))}E.setRenderTarget(fe,Le,Je),E.setClearColor(j,oe),rt!==void 0&&(v.viewport=rt),E.toneMapping=Ne}function kr(B,J,V){let v=J.isScene===!0?J.overrideMaterial:null;for(let Y=0,le=B.length;Y<le;Y++){let Te=B[Y],{object:fe,geometry:Le,group:Je}=Te,Ne=Te.material;Ne.allowOverride===!0&&v!==null&&(Ne=v),fe.layers.test(V.layers)&&Uh(fe,J,V,Le,Ne,Je)}}function Uh(B,J,V,v,Y,le){g!==null&&Y.isNodeMaterial&&g.setObject(B,Y),B.onBeforeRender(E,J,V,v,Y,le),B.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),Y.onBeforeRender(E,J,V,v,B,le),Y.transparent===!0&&Y.side===Ct&&Y.forceSinglePass===!1?(Y.side=ti,Y.needsUpdate=!0,E.renderBufferDirect(V,J,v,Y,B,le),Y.side=oa,Y.needsUpdate=!0,E.renderBufferDirect(V,J,v,Y,B,le),Y.side=Ct):E.renderBufferDirect(V,J,v,Y,B,le),B.onAfterRender(E,J,V,v,Y,le)}function Ch(B){let J=0;for(let V of B)V.texture!==null&&J++;return J}function xn(B,J,V){J.isScene!==!0&&(J=Ti);let v=Qe.get(B),Y=A.state.lights,le=A.state.shadowsArray,Te=Y.state.version,fe=z.getParameters(B,Y.state,le,J,V,A.state.lightProbeGridArray),Le=z.getProgramCacheKey(fe),Je=v.programs;v.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,v.fog=J.fog;let Ne=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;v.envMap=U.get(B.envMap||v.environment,Ne),v.envMapRotation=v.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Je===void 0&&(B.addEventListener("dispose",qe),Je=new Map,v.programs=Je,v.programVariants=new Map);let rt=Je.get(Le);if(rt!==void 0){if(v.currentProgram===rt&&v.lightsStateVersion===Te)return Fh(B,fe),rt}else fe.uniforms=z.getUniforms(B),g!==null&&B.isNodeMaterial&&g.build(B,V,fe),B.onBeforeCompile(fe,E),rt=z.acquireProgram(fe,Le),Je.set(Le,rt),v.uniforms=fe.uniforms;let Ee=v.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ee.clippingPlanes=G.uniform),Fh(B,fe),v.needsLights=Cu(B),v.lightsStateVersion=Te,v.needsLights&&(Ee.ambientLightColor.value=Y.state.ambient,Ee.sunLights.value=Y.state.sun,Ee.sunLightShadows.value=Y.state.sunShadow,Ee.directionalLights.value=Y.state.directional,Ee.directionalLightShadows.value=Y.state.directionalShadow,Ee.spotLights.value=Y.state.spot,Ee.spotLightShadows.value=Y.state.spotShadow,Ee.rectAreaLights.value=Y.state.rectArea,Ee.ltc_1.value=Y.state.rectAreaLTC1,Ee.ltc_2.value=Y.state.rectAreaLTC2,Ee.pointLights.value=Y.state.point,Ee.pointLightShadows.value=Y.state.pointShadow,Ee.hemisphereLights.value=Y.state.hemi,Ee.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ee.sunShadowCascade.value=Y.state.sunShadowCascade,Ee.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ee.spotLightMatrix.value=Y.state.spotLightMatrix,Ee.spotLightMap.value=Y.state.spotLightMap,Ee.pointShadowMatrix.value=Y.state.pointShadowMatrix),v.numLightProbeGrids=Ch(A.state.lightProbeGridArray),v.currentProgram=rt,v.uniformsList=null,rt}function Ru(B,J,V,v,Y){let le=Qe.get(B),Te=le.currentProgram.id+","+v+","+Y,fe=le.programVariants.get(Te);return fe===void 0?(fe=xn(B,J,V),le.programVariants.set(Te,fe)):(le.currentProgram=fe,le.uniformsList=null,le.outputColorSpace=v,le.toneMapping=Y),fe}function Sh(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=Pn.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function Fh(B,J){let V=Qe.get(B);V.outputColorSpace=J.outputColorSpace,V.batching=J.batching,V.batchingColor=J.batchingColor,V.instancing=J.instancing,V.instancingColor=J.instancingColor,V.instancingMorph=J.instancingMorph,V.skinning=J.skinning,V.morphTargets=J.morphTargets,V.morphNormals=J.morphNormals,V.morphColors=J.morphColors,V.morphTargetsCount=J.morphTargetsCount,V.numClippingPlanes=J.numClippingPlanes,V.numIntersection=J.numClipIntersection,V.vertexAlphas=J.vertexAlphas,V.vertexTangents=J.vertexTangents,V.toneMapping=J.toneMapping}function Eu(B,J,V,v,Y){J.isScene!==!0&&(J=Ti),Ze.resetTextureUnits();let le=J.fog,Te=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?J.environment:null,fe=_===null?E.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:dt.workingColorSpace,Le=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Je=U.get(v.envMap||Te,Le),Ne=v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,rt=!!V.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),Ee=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,Jt=!!V.morphAttributes.color,Pt=L0;v.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let Dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ii=Dt!==void 0?Dt.length:0,Be=Qe.get(v),ui=A.state.lights;if(gt===!0&&(ki===!0||B!==W)){let $t=B===W&&v.id===Z;G.setState(v,B,$t)}let lt=!1,Pa=!1;v.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==ui.state.version||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isBatchedMesh&&Be.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Be.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Be.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Be.instancingMorph===!1&&Y.morphTexture!==null||Be.envMap!==Je||v.fog===!0&&Be.fog!==le||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==G.numPlanes||Be.numIntersection!==G.numIntersection)||Be.vertexAlphas!==Ne||Be.vertexTangents!==rt||Be.morphTargets!==Ee||Be.morphNormals!==tt||Be.morphColors!==Jt||Be.morphTargetsCount!==ii||Be.numLightProbeGrids!==Ch(A.state.lightProbeGridArray)?lt=!0:(Be.outputColorSpace!==fe||Be.toneMapping!==Pt)&&(Pa=!0):(lt=!0,Be.__version=v.version);let ai=Be.currentProgram;(lt===!0||Pa===!0)&&(ai=Pa===!0?Ru(v,J,Y,fe,Pt):xn(v,J,Y),g&&v.isNodeMaterial&&g.onUpdateProgram(v,ai,Be));let jr=!1,z0=!1,ba=!1,ct=ai.getUniforms(),zt=Be.uniforms;if(ce.useProgram(ai.program)&&(jr=!0,z0=!0,ba=!0),v.id!==Z&&(Z=v.id,z0=!0),jr||W!==B){ce.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),ct.setValue(X,"projectionMatrix",B.projectionMatrix),ct.setValue(X,"viewMatrix",B.matrixWorldInverse);let Kt=ct.map.cameraPosition;Kt!==void 0&&Kt.setValue(X,zi.setFromMatrixPosition(B.matrixWorld)),Ut.logarithmicDepthBuffer&&ct.setValue(X,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&ct.setValue(X,"isOrthographic",B.isOrthographicCamera===!0),W!==B&&(W=B,z0=!0,ba=!0)}if(Be.needsLights&&(ui.state.sunShadowMap.length>0&&ct.setValue(X,"sunShadowMap",ui.state.sunShadowMap,Ze),ui.state.directionalShadowMap.length>0&&ct.setValue(X,"directionalShadowMap",ui.state.directionalShadowMap,Ze),ui.state.spotShadowMap.length>0&&ct.setValue(X,"spotShadowMap",ui.state.spotShadowMap,Ze),ui.state.pointShadowMap.length>0&&ct.setValue(X,"pointShadowMap",ui.state.pointShadowMap,Ze)),Y.isSkinnedMesh){ct.setOptional(X,Y,"bindMatrix"),ct.setOptional(X,Y,"bindMatrixInverse");let $t=Y.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),ct.setValue(X,"boneTexture",$t.boneTexture,Ze))}Y.isBatchedMesh&&(ct.setOptional(X,Y,"batchingTexture"),ct.setValue(X,"batchingTexture",Y._matricesTexture,Ze),ct.setOptional(X,Y,"batchingIdTexture"),ct.setValue(X,"batchingIdTexture",Y._indirectTexture,Ze),ct.setOptional(X,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ct.setValue(X,"batchingColorTexture",Y._colorsTexture,Ze));let e0=V.morphAttributes;if((e0.position!==void 0||e0.normal!==void 0||e0.color!==void 0)&&F.update(Y,V,ai),(z0||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,ct.setValue(X,"receiveShadow",Y.receiveShadow)),(v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial)&&v.envMap===null&&J.environment!==null&&(zt.envMapIntensity.value=J.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=rb()),z0){if(ct.setValue(X,"toneMappingExposure",E.toneMappingExposure),Be.needsLights&&Uu(zt,ba),le&&v.fog===!0&&re.refreshFogUniforms(zt,le),re.refreshMaterialUniforms(zt,v,Ae,Fe,A.state.transmissionRenderTarget[B.id]),Be.needsLights&&Be.numLightProbeGrids>0){let $t=L,Kt=0;for(let p0 of A.state.lightProbeGridArray)p0.texture!==null&&($t.textures[Kt]=p0.texture,$t.min[Kt]=p0.boundingBox.min,$t.max[Kt]=p0.boundingBox.max,$t.resolution[Kt]=p0.resolution,$t.intensity[Kt]=p0.intensity,Kt++);for(let p0 in $t)$t[p0].length=Kt;zt.probesSH.value=$t.textures,zt.probesMin.value=$t.min,zt.probesMax.value=$t.max,zt.probesResolution.value=$t.resolution,zt.probesIntensity.value=$t.intensity}Pn.upload(X,Sh(Be),zt,Ze)}if(v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(Pn.upload(X,Sh(Be),zt,Ze),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&ct.setValue(X,"center",Y.center),ct.setValue(X,"modelViewMatrix",Y.modelViewMatrix),ct.setValue(X,"normalMatrix",Y.normalMatrix),ct.setValue(X,"modelMatrix",Y.matrixWorld),v.uniformsGroups!==void 0){let $t=v.uniformsGroups;for(let Kt=0,p0=$t.length;Kt<p0;Kt++){let Jh=$t[Kt];Pe.update(Jh,ai),Pe.bind(Jh,ai)}}return ai}function Uu(B,J){B.ambientLightColor.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function Cu(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(B,J,V){let v=Qe.get(B);v.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,v.__autoAllocateDepthBuffer===!1&&(v.__useRenderToTexture=!1),Qe.get(B.texture).__webglTexture=J,Qe.get(B.depthTexture).__webglTexture=v.__autoAllocateDepthBuffer?void 0:V,v.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let V=Qe.get(B);V.__webglFramebuffer=J,V.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,V=0){_=B,O=J,N=V;let v=null,Y=!1,le=!1;if(B){let fe=Qe.get(B);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(X.FRAMEBUFFER,fe.__webglFramebuffer),pe.copy(B.viewport),me.copy(B.scissor),se=B.scissorTest,ce.viewport(pe),ce.scissor(me),ce.setScissorTest(se),Z=-1;return}else if(fe.__webglFramebuffer===void 0)Ze.setupRenderTarget(B);else if(fe.__hasExternalTextures)Ze.rebindTextures(B,Qe.get(B.texture).__webglTexture,Qe.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Ne=B.depthTexture;if(fe.__boundDepthTexture!==Ne){if(Ne!==null&&Qe.has(Ne)&&(B.width!==Ne.image.width||B.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(B)}}let Le=B.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(le=!0);let Je=Qe.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Je[J])?v=Je[J][V]:v=Je[J],Y=!0):B.samples>0&&Ze.useMultisampledRTT(B)===!1?v=Qe.get(B).__webglMultisampledFramebuffer:Array.isArray(Je)?v=Je[V]:v=Je,pe.copy(B.viewport),me.copy(B.scissor),se=B.scissorTest}else pe.copy(Xe).multiplyScalar(Ae).round(),me.copy(ut).multiplyScalar(Ae).round(),se=Bt;if(V!==0&&(v=S),ce.bindFramebuffer(X.FRAMEBUFFER,v)&&ce.drawBuffers(B,v),ce.viewport(pe),ce.scissor(me),ce.setScissorTest(se),Y){let fe=Qe.get(B.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe.__webglTexture,V)}else if(le){let fe=J;for(let Le=0;Le<B.textures.length;Le++){let Je=Qe.get(B.textures[Le]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Le,Je.__webglTexture,V,fe)}}else if(B!==null&&V!==0){let fe=Qe.get(B.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,fe.__webglTexture,V)}Z=-1};function gh(B){let J=Qe.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=Ut.textureFormatReadable(B.format),J.__typeReadable=Ut.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,V,v,Y,le,Te,fe=0){if(!(B&&B.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Qe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Array.isArray(Le)&&(Le=Le[0]),Le){let Je=ce.getBoundFramebuffer(X.READ_FRAMEBUFFER);ce.bindFramebuffer(X.READ_FRAMEBUFFER,Le);try{let Ne=B.textures[fe],rt=Ne.format,Ee=Ne.type;B.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+fe);let tt=gh(Ne);if(tt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-v&&V>=0&&V<=B.height-Y&&X.readPixels(J,V,v,Y,ne.convert(rt),ne.convert(Ee),le)}finally{ce.bindFramebuffer(X.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(B,J,V,v,Y,le,Te,fe=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Qe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Array.isArray(Le)&&(Le=Le[0]),Le)if(J>=0&&J<=B.width-v&&V>=0&&V<=B.height-Y){let Je=ce.getBoundFramebuffer(X.READ_FRAMEBUFFER);ce.bindFramebuffer(X.READ_FRAMEBUFFER,Le);let Ne=B.textures[fe],rt=Ne.format,Ee=Ne.type;B.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+fe);let tt=gh(Ne);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Jt),X.bufferData(X.PIXEL_PACK_BUFFER,le.byteLength,X.STREAM_READ),X.readPixels(J,V,v,Y,ne.convert(rt),ne.convert(Ee),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(X.READ_FRAMEBUFFER,Je);let Pt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Gl(X,Pt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Jt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,le),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Jt),X.deleteSync(Pt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,V=0){let v=Math.pow(2,-V),Y=Math.floor(B.image.width*v),le=Math.floor(B.image.height*v),Te=J!==null?J.x:0,fe=J!==null?J.y:0;Ze.setTexture2D(B,0),ce.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,V,0,0,Te,fe,Y,le),ce.unbindTexture()},this.copyTextureToTexture=function(B,J,V=null,v=null,Y=0,le=0){let Te,fe,Le,Je,Ne,rt,Ee,tt,Jt,Pt=B.isCompressedTexture?B.mipmaps[le]:B.image;if(V!==null)Te=V.max.x-V.min.x,fe=V.max.y-V.min.y,Le=V.isBox3?V.max.z-V.min.z:1,Je=V.min.x,Ne=V.min.y,rt=V.isBox3?V.min.z:0;else{let ct=Math.pow(2,-Y);Te=Math.floor(B.width*ct),fe=Math.floor(B.height*ct),B.isDataArrayTexture?Le=Pt.depth:B.isData3DTexture?Le=Math.floor(Pt.depth*ct):Le=1,Je=0,Ne=0,rt=0}v!==null?(Ee=v.x,tt=v.y,Jt=v.z):(Ee=0,tt=0,Jt=0);let Dt=ne.convert(J.format),ii=ne.convert(J.type),Be;J.isData3DTexture?(Ze.setTexture3D(J,0),Be=X.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ze.setTexture2DArray(J,0),Be=X.TEXTURE_2D_ARRAY):(Ze.setTexture2D(J,0),Be=X.TEXTURE_2D),ce.activeTexture(X.TEXTURE0),ce.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,J.flipY),ce.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ce.pixelStorei(X.UNPACK_ALIGNMENT,J.unpackAlignment);let ui=ce.getParameter(X.UNPACK_ROW_LENGTH),lt=ce.getParameter(X.UNPACK_IMAGE_HEIGHT),Pa=ce.getParameter(X.UNPACK_SKIP_PIXELS),ai=ce.getParameter(X.UNPACK_SKIP_ROWS),jr=ce.getParameter(X.UNPACK_SKIP_IMAGES);ce.pixelStorei(X.UNPACK_ROW_LENGTH,Pt.width),ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pt.height),ce.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),ce.pixelStorei(X.UNPACK_SKIP_ROWS,Ne),ce.pixelStorei(X.UNPACK_SKIP_IMAGES,rt);let z0=B.isDataArrayTexture||B.isData3DTexture,ba=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let ct=Qe.get(B),zt=Qe.get(J),e0=Qe.get(ct.__renderTarget),$t=Qe.get(zt.__renderTarget);ce.bindFramebuffer(X.READ_FRAMEBUFFER,e0.__webglFramebuffer),ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Kt=0;Kt<Le;Kt++)z0&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qe.get(B).__webglTexture,Y,rt+Kt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qe.get(J).__webglTexture,le,Jt+Kt)),X.blitFramebuffer(Je,Ne,Je+Te,Ne+fe,Ee,tt,Ee+Te,tt+fe,X.DEPTH_BUFFER_BIT,X.NEAREST);ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Y!==0||B.isRenderTargetTexture||Qe.has(B)){let ct=Qe.get(B),zt=Qe.get(J);ce.bindFramebuffer(X.READ_FRAMEBUFFER,x),ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,k);for(let e0=0;e0<Le;e0++)z0?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ct.__webglTexture,Y,rt+e0):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ct.__webglTexture,Y),ba?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zt.__webglTexture,le,Jt+e0):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,zt.__webglTexture,le),Y!==0?X.blitFramebuffer(Je,Ne,Je+Te,Ne+fe,Ee,tt,Ee+Te,tt+fe,X.COLOR_BUFFER_BIT,X.NEAREST):ba?X.copyTexSubImage3D(Be,le,Ee,tt,Jt+e0,Je,Ne,Te,fe):X.copyTexSubImage2D(Be,le,Ee,tt,Je,Ne,Te,fe);ce.bindFramebuffer(X.READ_FRAMEBUFFER,null),ce.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ba?B.isDataTexture||B.isData3DTexture?X.texSubImage3D(Be,le,Ee,tt,Jt,Te,fe,Le,Dt,ii,Pt.data):J.isCompressedArrayTexture?X.compressedTexSubImage3D(Be,le,Ee,tt,Jt,Pt.width,Pt.height,Le,Dt,Pt.data):X.texSubImage3D(Be,le,Ee,tt,Jt,Te,fe,Le,Dt,ii,Pt):B.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,le,Ee,tt,Te,fe,Dt,ii,Pt.data):B.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,le,Ee,tt,Pt.width,Pt.height,Dt,Pt.data):X.texSubImage2D(X.TEXTURE_2D,le,Ee,tt,Te,fe,Dt,ii,Pt);ce.pixelStorei(X.UNPACK_ROW_LENGTH,ui),ce.pixelStorei(X.UNPACK_IMAGE_HEIGHT,lt),ce.pixelStorei(X.UNPACK_SKIP_PIXELS,Pa),ce.pixelStorei(X.UNPACK_SKIP_ROWS,ai),ce.pixelStorei(X.UNPACK_SKIP_IMAGES,jr),le===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&X.generateMipmap(Be),ce.unbindTexture()},this.initRenderTarget=function(B){Qe.get(B).__webglFramebuffer===void 0&&Ze.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Ze.setTextureCube(B,0):B.isData3DTexture?Ze.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Ze.setTexture2DArray(B,0):Ze.setTexture2D(B,0),ce.unbindTexture()},this.resetState=function(){O=0,N=0,_=null,ce.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function db(a,e){if(a.y>9.9||e.max.y>9.9)return!1;let{min:t,max:i}=e,{x:n,z:r}=a;for(let d of[-16.8,16.8]){if(!(n<d&&t.x>d||n>d&&i.x<d))continue;let s=(d-n)/(t.x-n),o=(d-n)/(i.x-n),c=r+Math.min((t.z-r)*s,(t.z-r)*o),h=r+Math.max((i.z-r)*s,(i.z-r)*o);if(c>3.34&&h<25.66||c>-20.66&&h<-8.34)return!0}return!1}function Xf(a,e,t=!1){let i=e.geometry,n=i.getAttribute("position"),r=i.index,d=new Map,s=new Q;for(let c=0;c<r.count;c+=3){let h=r.getX(c);s.fromBufferAttribute(n,h);let l;if(t)l=Math.floor(s.x/86)*16+Math.floor(s.z/86);else{let u=s.x<-16.8?-1:s.x>16.8?1:0;l=s.y>9.8?32+u:u*12+(s.z<-24?-3:s.z<-8?-2:s.z<3?-1:s.z<14?0:s.z<26?1:2)}let f=d.get(l);f||(f={bounds:new bi,indices:[]},d.set(l,f));for(let u=0;u<3;u++){let m=r.getX(c+u);f.indices.push(m),f.bounds.expandByPoint(s.fromBufferAttribute(n,m))}}if(d.size<2){a.scene.add(e);return}let o=[];for(let{bounds:c,indices:h}of d.values()){let l=new ht;for(let[u,m]of Object.entries(i.attributes))l.setAttribute(u,m);l.setIndex(h),l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new Oi);let f=new st(l,e.material);o.push(f),a.scene.add(f)}e.children.length&&a.scene.add(...e.children),t||a.animations.push(()=>{for(let c of o)c.visible=!db(a.camera.position,c.geometry.boundingBox)})}var Se=Math.PI*2,ge=(a,e=0,t=1)=>Math.max(e,Math.min(t,a)),An=(a,e,t)=>a+(e-a)*t,qi=(a,e,t,i)=>An(a,e,1-Math.exp(-t*i)),Ve=(a=517)=>()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,Lr=a=>[(a>>16)/255,(a>>8&255)/255,(a&255)/255],Ji=(a,e)=>a[Math.floor(e*a.length)],xi=(a,e)=>Math.hypot(a[0]-e[0],a[1]-e[1]);function Qf(a){let n=new Uint8Array(22394880);for(let{p:[d,s,o],radius:c,rgb:h}of a.lights){let l=d*3+138,f=s*3,u=o*3+120,m=c*3;if(m!==0)for(let b=Math.max(0,Math.floor(u-m));b<Math.min(240,u+m);b++)for(let p=Math.max(0,Math.floor(f-m));p<Math.min(72,f+m);p++)for(let D=Math.max(0,Math.floor(l-m));D<Math.min(324,l+m);D++){let $=((D+.5-l)**2+(p+.5-f)**2+(b+.5-u)**2)/(m*m);if($>=1)continue;let I=(1-$)**2/(1+6*$)*87,L=(D+324*(p+72*b))*4;for(let M=0;M<3;M++)n[L+M]=Math.min(255,Math.round(n[L+M]+h[M]*I))}}let r=new sn(n,324,72,240);return r.format=gi,r.type=Di,r.minFilter=r.magFilter=xt,r.needsUpdate=!0,r}function yf(){let a=Ve(314),e=256,t=new Uint8Array(e*e*4);for(let n=0;n<t.length;n++)t[n]=a()*256;let i=new Ma(t,e,e);return i.wrapS=i.wrapT=an,i.minFilter=Y0,i.magFilter=xt,i.generateMipmaps=!0,i.needsUpdate=!0,i}function vf(a){let e=document.createElement("canvas");e.width=e.height=2048;let t=e.getContext("2d");t.scale(32,32),t.translate(32,32),t.fillStyle="#ff0000",t.fillRect(-32,-32,64,64);let i=(d,s,o,c,h="#ffc8ff")=>{t.fillStyle=h,t.fillRect(d-o/2,s-c/2,o,c)},n="#ffbf00";for(let d of[-1,1]){for(let[s,o]of[[-21,-7.4],[2,32]])i(d*3.25,(s+o)/2,.095,o-s),i(d*3.48,(s+o)/2,.055,o-s,n);for(let s=-7;s<=7;s++)i(.42*s,-7.5,.23,1.5),i(.42*s,2,.23,1.5),i(.42*s,-21,.23,1.34);for(let s=0;s<12;s++)i(d*8.3,-5.57+s*.55,1.8,.32);for(let s of[-5.9,.35])i(d*16,s,23,.11);for(let s=1;s<11;s++)i(d*s*2.6,-2.8,1.27,.08,n)}for(let d=-5;d<=8;d++)(d<-2||d>1)&&i(0,d*3,.08,1.3,n);for(let d of[7,25,-15])i(-1.45,d,.18,1.85),t.beginPath(),t.moveTo(-1.45,d-1.6),t.lineTo(-1.93,d-.48),t.lineTo(-.97,d-.48),t.fillStyle="#ff88ff",t.fill();for(let d of[-21,21])for(let s=-11;s<=13;s++)i(d,s*2,.075,1.1,"#ff6800");for(let[d,s,o,c]of a.shadows){let h=ge(Math.min(o-d,c-s)*.65,.12,1.45);for(let l=16;l>=0;l--){let f=l/16*h;t.fillStyle="rgba(0,0,0,"+(.018+.15*(1-l/16))+")",t.fillRect(d-f,s-f,o-d+2*f,c-s+2*f)}}let r=new o0(e);return r.flipY=!1,r.anisotropy=4,r}var k0={ramen:[.002197265625,.857666015625,.036865234375,.997802734375],onsen:[.041259765625,.857666015625,.075927734375,.997802734375],hotel:[.080322265625,.857666015625,.114990234375,.997802734375],books:[.119384765625,.857666015625,.154052734375,.997802734375],inn:[.158447265625,.857666015625,.193115234375,.997802734375],music:[.197509765625,.857666015625,.232177734375,.997802734375],sushi:[.236572265625,.857666015625,.271240234375,.997802734375],camera:[.275634765625,.857666015625,.310302734375,.997802734375],tea:[.314697265625,.857666015625,.349365234375,.997802734375],station:[.353759765625,.857666015625,.388427734375,.997802734375],radio:[.392822265625,.857666015625,.427490234375,.997802734375],clinic:[.431884765625,.857666015625,.466552734375,.997802734375],lift:[.470947265625,.857666015625,.505615234375,.997802734375],flower:[.510009765625,.857666015625,.544677734375,.997802734375],soup:[.549072265625,.970947265625,.673583984375,.997802734375],cafe:[.677978515625,.970947265625,.802490234375,.997802734375],record:[.806884765625,.970947265625,.931396484375,.997802734375],botanic:[.002197265625,.826416015625,.126708984375,.853271484375],photos:[.131103515625,.826416015625,.255615234375,.853271484375],repair:[.260009765625,.826416015625,.384521484375,.853271484375],grocery:[.388916015625,.826416015625,.513427734375,.853271484375],diner:[.517822265625,.826416015625,.642333984375,.853271484375],bath:[.646728515625,.826416015625,.771240234375,.853271484375],post:[.775634765625,.826416015625,.900146484375,.853271484375],estate:[.002197265625,.795166015625,.126708984375,.822021484375],quay:[.131103515625,.795166015625,.255615234375,.822021484375],sky:[.260009765625,.795166015625,.384521484375,.822021484375],laundry:[.388916015625,.795166015625,.513427734375,.822021484375],book:[.517822265625,.795166015625,.642333984375,.822021484375],north:[.646728515625,.796875,.729248046875,.822021484375],east:[.733642578125,.796875,.816162109375,.822021484375],west:[.820556640625,.796875,.903076171875,.822021484375],sun:[.002197265625,.646728515625,.095458984375,.790771484375],wave:[.099853515625,.646728515625,.193115234375,.790771484375],orbit:[.197509765625,.646728515625,.290771484375,.790771484375],vend:[.295166015625,.685791015625,.392333984375,.790771484375],menu:[.396728515625,.713134765625,.450927734375,.790771484375],stamp:[.455322265625,.744384765625,.501708984375,.790771484375],schedule:[.506103515625,.683837890625,.578857421875,.790771484375],warm:[.583251953125,.701416015625,.707763671875,.790771484375],cool:[.712158203125,.701416015625,.836669921875,.790771484375],dusk:[.841064453125,.701416015625,.965576171875,.790771484375],med:[.002197265625,.615478515625,.126708984375,.642333984375],washing:[.131103515625,.521728515625,.226318359375,.642333984375],film:[.230712890625,.518310546875,.335205078125,.642333984375],garden:[.339599609375,.508544921875,.441650390625,.642333984375],cafeGlass:[.446044921875,.510009765625,.547119140625,.642333984375],bathGlass:[.551513671875,.513916015625,.652587890625,.642333984375],vinyl:[.656982421875,.510986328125,.761962890625,.642333984375],mural:[.766357421875,.569580078125,.912353515625,.642333984375],stone:[.002197265625,.377685546875,.128662109375,.504150390625],ducts:[.133056640625,.377685546875,.259521484375,.504150390625],tags:[.263916015625,.377685546875,.390380859375,.504150390625],pantry:[.394775390625,.377685546875,.521240234375,.504150390625],mirai:[.002197265625,.082275390625,.098876953125,.373291015625],abyss:[.103271484375,.082275390625,.199951171875,.373291015625],kiba:[.204345703125,.082275390625,.301025390625,.373291015625],relay:[.305419921875,.278564453125,.389892578125,.373291015625],service:[.394287109375,.338623046875,.510986328125,.373291015625],alert:[.515380859375,.344482421875,.639404296875,.373291015625],hold:[.643798828125,.344482421875,.767822265625,.373291015625],cargo:[.772216796875,.335693359375,.884033203125,.373291015625],kissaten:[.305419921875,.142822265625,.434814453125,.272216796875],noren:[.439208984375,.142822265625,.568603515625,.272216796875],sticker:[.706787109375,.142822265625,.836181640625,.272216796875],apartment:[.572998046875,.009033203125,.702392578125,.138427734375],office:[.706787109375,.009033203125,.836181640625,.138427734375],proof:[.842529296875,.26171875,.989501953125,.279541015625]};var Ir={oak:[2.0013020833333335,.6259765625,2.2486979166666665,.8115234375],walnut:[2.2513020833333335,.6259765625,2.4986979166666665,.8115234375],azulejo:[2.5013020833333335,.6259765625,2.7486979166666665,.8115234375],road:[2.7513020833333335,.6259765625,2.9986979166666665,.8115234375],board0:[2.0009765625,.816650390625,2.0556640625,.999267578125],board1:[2.0595703125,.816650390625,2.1142578125,.999267578125],board2:[2.1181640625,.816650390625,2.1728515625,.999267578125],board3:[2.1767578125,.816650390625,2.2314453125,.999267578125],board4:[2.2353515625,.816650390625,2.2900390625,.999267578125],board5:[2.2939453125,.816650390625,2.3486328125,.999267578125],board6:[2.3525390625,.816650390625,2.4072265625,.999267578125],board7:[2.4111328125,.816650390625,2.4658203125,.999267578125],board8:[2.4697265625,.816650390625,2.5244140625,.999267578125],board9:[2.5283203125,.816650390625,2.5830078125,.999267578125],uzu0:[2.5869140625,.81591796875,2.6871744791666665,.999267578125],uzu1:[2.6904296875,.81591796875,2.7906901041666665,.999267578125],uzu2:[2.7939453125,.81591796875,2.8942057291666665,.999267578125],uzu3:[2.8974609375,.81591796875,2.9977213541666665,.999267578125],tideprint0:[2.0009765625,.439208984375,2.2477213541666665,.624267578125],tideprint1:[2.2509765625,.439208984375,2.4977213541666665,.624267578125],pack0:[2.0009765625,.344970703125,2.0810546875,.436279296875],yen0:[2.0009765625,.3203125,2.0807291666666665,.34228515625],sleeve0:[2.0009765625,.2568359375,2.0810546875,.3173828125],pack1:[2.0843098958333335,.344970703125,2.1643880208333335,.436279296875],yen1:[2.0843098958333335,.3203125,2.1640625,.34228515625],sleeve1:[2.0843098958333335,.2568359375,2.1643880208333335,.3173828125],pack2:[2.1676432291666665,.344970703125,2.2477213541666665,.436279296875],yen2:[2.1676432291666665,.3203125,2.2473958333333335,.34228515625],sleeve2:[2.1676432291666665,.2568359375,2.2477213541666665,.3173828125],pack3:[2.2509765625,.344970703125,2.3310546875,.436279296875],yen3:[2.2509765625,.3203125,2.3307291666666665,.34228515625],sleeve3:[2.2509765625,.2568359375,2.3310546875,.3173828125],pack4:[2.3343098958333335,.344970703125,2.4143880208333335,.436279296875],yen4:[2.3343098958333335,.3203125,2.4140625,.34228515625],sleeve4:[2.3343098958333335,.2568359375,2.4143880208333335,.3173828125],pack5:[2.4176432291666665,.344970703125,2.4977213541666665,.436279296875],yen5:[2.4176432291666665,.3203125,2.4973958333333335,.34228515625],sleeve5:[2.4176432291666665,.2568359375,2.4977213541666665,.3173828125],pack6:[2.5009765625,.344970703125,2.5810546875,.436279296875],yen6:[2.5009765625,.3203125,2.5807291666666665,.34228515625],sleeve6:[2.5009765625,.2568359375,2.5810546875,.3173828125],pack7:[2.5843098958333335,.344970703125,2.6643880208333335,.436279296875],yen7:[2.5843098958333335,.3203125,2.6640625,.34228515625],sleeve7:[2.5843098958333335,.2568359375,2.6643880208333335,.3173828125],pack8:[2.6676432291666665,.344970703125,2.7477213541666665,.436279296875],yen8:[2.6676432291666665,.3203125,2.7473958333333335,.34228515625],sleeve8:[2.6676432291666665,.2568359375,2.7477213541666665,.3173828125],pack9:[2.7509765625,.344970703125,2.8310546875,.436279296875],yen9:[2.7509765625,.3203125,2.8307291666666665,.34228515625],sleeve9:[2.7509765625,.2568359375,2.8310546875,.3173828125],pack10:[2.8343098958333335,.344970703125,2.9143880208333335,.436279296875],yen10:[2.8343098958333335,.3203125,2.9140625,.34228515625],sleeve10:[2.8343098958333335,.2568359375,2.9143880208333335,.3173828125],pack11:[2.9176432291666665,.344970703125,2.9977213541666665,.436279296875],yen11:[2.9176432291666665,.3203125,2.9973958333333335,.34228515625],sleeve11:[2.9176432291666665,.2568359375,2.9977213541666665,.3173828125],frontbelt:[2.0009765625,.203125,2.3854166666666665,.2490234375],frontjazz:[2.0009765625,.154541015625,2.3854166666666665,.200439453125],frontsushi:[2.3916015625,.194091796875,2.6910807291666665,.249267578125],frontcafe:[2.6949869791666665,.194091796875,2.9944661458333335,.249267578125],frontarcade:[2.3916015625,.1357421875,2.6910807291666665,.19091796875],frontshop:[2.6949869791666665,.1357421875,2.9944661458333335,.19091796875],fronttide:[2.3916015625,.077392578125,2.6910807291666665,.132568359375],frontlaundry:[2.6949869791666665,.077392578125,2.9944661458333335,.132568359375],open:[2.0009765625,.1240234375,2.1897786458333335,.151123046875],drift:[2.1936848958333335,.1240234375,2.3824869791666665,.151123046875],moon:[2.0009765625,.094482421875,2.1897786458333335,.12158203125],loop:[2.1936848958333335,.094482421875,2.3824869791666665,.12158203125],sale:[2.0009765625,.06494140625,2.1897786458333335,.092041015625],jazz:[2.1936848958333335,.06494140625,2.3824869791666665,.092041015625],can0:[2.0009765625,.001953125,2.1344401041666665,.061767578125],can1:[2.1376953125,.001953125,2.2711588541666665,.061767578125],can2:[2.2744140625,.001953125,2.4078776041666665,.061767578125],drape0:[2.4117838541666665,.001953125,2.4716796875,.061767578125],drape1:[2.4749348958333335,.001953125,2.5348307291666665,.061767578125],drape2:[2.5380859375,.001953125,2.5979817708333335,.061767578125],drape3:[2.6012369791666665,.001953125,2.6611328125,.061767578125],foam0:[2.6650390625,.002197265625,2.7444661458333335,.061767578125],foam1:[2.7477213541666665,.002197265625,2.8271484375,.061767578125],drum:[2.8310546875,.002197265625,2.9104817708333335,.061767578125],tag:[2.9143880208333335,.003173828125,2.9970703125,.061767578125],frontcinema:[2.5009765625,.585693359375,2.8323567708333335,.624267578125],fronttech:[2.5009765625,.541259765625,2.8323567708333335,.583251953125],feature0:[2.5009765625,.439697265625,2.6083984375,.538330078125],feature1:[2.6123046875,.439697265625,2.7197265625,.538330078125],feature2:[2.7236328125,.439697265625,2.8310546875,.538330078125],theater:[2.8356119791666665,.603515625,2.9560546875,.624267578125],cinemaExit:[2.8356119791666665,.580322265625,2.9560546875,.60107421875],pop:[2.8356119791666665,.55712890625,2.9560546875,.577880859375],project:[2.8356119791666665,.533935546875,2.9560546875,.5546875],testflight:[2.8356119791666665,.5107421875,2.9560546875,.531494140625],serviceBay:[2.8356119791666665,.487548828125,2.9560546875,.50830078125],dango:[2.8356119791666665,.46435546875,2.9560546875,.485107421875],soundwall:[2.8356119791666665,.441162109375,2.9560546875,.4619140625],lumenBlade:[2.9593098958333335,.510986328125,2.9977213541666665,.624267578125],kiteBlade:[2.9593098958333335,.440185546875,2.9977213541666665,.50830078125]};var ci={...k0,...Ir},ah=()=>({lights:[],walls:[],roofWalls:[],shadows:[],steam:[]}),{sin:eh,cos:th}=Math,cb=new we({transparent:!0,depthWrite:!1,side:Ct,vertexShader:`attribute vec4 paint; varying vec2 st; varying float a;
  void main(){ st=uv*2.-1.;a=paint.a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 st;varying float a;
  void main(){float d=dot(st,st);gl_FragColor=vec4(.009,.004,.01,a*(1.-smoothstep(.02,1.,d)));}`}),hi=class{constructor(e=ah()){this.env=e}env;occlusion;pos=[];col=[];uv=[];indices=[];at(e=0,t=0,i=0,n=0){return new ih(this,e,t,i,n)}vertex(e,t,i){let n=this.pos.length/3;return this.pos.push(e[0],e[1],e[2]),this.col.push(t[0],t[1],t[2],i),this.uv.push(-1,-1),n}face(e,t,i,n){this.indices.push(e,t,i,e,i,n)}quad(e,t,i,n,r,d=0,s){let o=this.pos.length/3,[c,h,l]=Lr(r);this.pos.push(...e,...t,...i,...n);for(let f=0;f<4;f++)this.col.push(c,h,l,d);if(s){let[f,u,m,b]=s;this.uv.push(f,u,m,u,m,b,f,b)}else this.uv.push(-1,-1,-1,-1,-1,-1,-1,-1);this.indices.push(o,o+1,o+2,o,o+2,o+3)}mesh(e){let t=new ht;t.setAttribute("position",new ze(this.pos,3)),t.setAttribute("paint","Float16Array"in globalThis?new Wn(this.col,4):new ze(this.col,4)),t.setAttribute("uv",new ze(this.uv,2)),t.setIndex(this.indices),t.computeBoundingSphere(),this.pos=[],this.uv=[],this.col=[],this.indices=[];let i=new st(t,e);return this.occlusion&&i.add(this.occlusion.mesh(cb)),i}},ih=class{constructor(e,t,i,n,r){this.b=e;this.x=t;this.y=i;this.z=n;this.a=r;this.c=th(r),this.s=eh(r)}b;x;y;z;a;c;s;point(e,t,i){return[this.x+this.c*e+this.s*i,this.y+t,this.z-this.s*e+this.c*i]}at(e,t,i,n=0){return this.b.at(...this.point(e,t,i),this.a+n)}shade(e,t,i,n,r,d=.56){let s=this.point.bind(this),o=e-n*.5,c=e+n*.5,h=i-r*.5,l=i+r*.5;(this.b.occlusion??=new hi(this.b.env)).quad(s(o,t,l),s(c,t,l),s(c,t,h),s(o,t,h),0,d,[0,0,1,1])}lamp(e,t,i,n,r,d,s=0){this.b.env.lights.push({p:this.point(e,t,i),rgb:Lr(n).map(o=>o*d),radius:r,halo:s})}bounds(e,t,i,n){let[r,,d]=this.point(e,0,t),s=(Math.abs(this.c*i)+Math.abs(this.s*n))*.5,o=(Math.abs(this.s*i)+Math.abs(this.c*n))*.5;return[r-s,d-o,r+s,d+o]}wall(e,t,i,n,r=!1){let d=this.bounds(e,t,i,n);r?this.b.env.roofWalls.push(d):(this.b.env.walls.push(d),this.b.env.shadows.push(d))}box(e,t,i,n,r,d,s,o=0){let c=e-n/2,h=e+n/2,l=t-r/2,f=t+r/2,u=i+d/2,m=i-d/2,b=Lr(s),p=this.b,D=p.vertex(this.point(c,l,u),b,o),$=p.vertex(this.point(h,l,u),b,o),I=p.vertex(this.point(h,f,u),b,o),L=p.vertex(this.point(c,f,u),b,o),M=p.vertex(this.point(c,l,m),b,o),A=p.vertex(this.point(h,l,m),b,o),P=p.vertex(this.point(h,f,m),b,o),H=p.vertex(this.point(c,f,m),b,o);p.face(D,$,I,L),p.face(A,M,H,P),p.face(M,D,L,H),p.face($,A,P,I),p.face(L,I,P,H),p.face(M,A,$,D)}panel(e,t,i,n,r,d,s=0,o){this.b.quad(this.point(e-n/2,t-r/2,i),this.point(e+n/2,t-r/2,i),this.point(e+n/2,t+r/2,i),this.point(e-n/2,t+r/2,i),d,s,o?ci[o]:void 0)}top(e,t,i,n,r,d,s=16777215,o=-.72){let c=e-n/2,h=e+n/2,l=i+r/2,f=i-r/2;this.b.quad(this.point(c,t,l),this.point(h,t,l),this.point(h,t,f),this.point(c,t,f),s,o,ci[d])}tower(e,t,i,n,r,d,s,o){this.b.quad(this.point(e-n/2,t,i),this.point(e+n/2,t,i),this.point(e+n/2,t+r,i),this.point(e-n/2,t+r,i),d,-2-s%101*.0098,[s,0,s+n/o,r/(o*1.4)])}floor(e,t,i,n,r,d,s=0){this.b.quad(this.point(e-n/2,t,i+r/2),this.point(e+n/2,t,i+r/2),this.point(e+n/2,t,i-r/2),this.point(e-n/2,t,i-r/2),d,s)}rod(e,t,i,n,r=0,d=i,s=6,o=!1){let c=t[0]-e[0],h=t[1]-e[1],l=t[2]-e[2],f=Math.hypot(c,h,l);if(f<1e-6)return;let u=Math.hypot(c,l)||1,m=c||l?l/u:1,b=-c/u,p=(R,E,C)=>{let g=th(C)*E,S=eh(C)*E/f;return this.point(R[0]+m*g+h*b*S,R[1]+(l*m-c*b)*S,R[2]+b*g-h*m*S)},D=Lr(n),$=this.b,I=$.vertex(p(e,i,0),D,r),L=$.vertex(p(t,d,0),D,r),M=o?$.vertex(this.point(...e),D,r):0,A=o?$.vertex(this.point(...t),D,r):0,P=I,H=L;for(let R=1;R<=s;R++){let E=R===s?I:$.vertex(p(e,i,Se*R/s),D,r),C=R===s?L:$.vertex(p(t,d,Se*R/s),D,r);$.face(P,E,C,H),o&&$.indices.push(E,P,M,H,C,A),P=E,H=C}}cyl(e,t,i,n,r,d,s=0,o=10,c=n){this.rod([e,t-r/2,i],[e,t+r/2,i],n,d,s,c,o,!0)}loop(e,t,i,n,r,d,s=0,o=20){let c=h=>[e+th(h*Se/o)*n,t+eh(h*Se/o)*n,i];for(let h=0;h<o;h++)this.rod(c(h),c(h+1),r,d,s,r,4)}cable(e,t,i,n=.025,r=1512487){let d=e;for(let s=1;s<=12;s++){let o=s/12,c=[e[0]*(1-o)+t[0]*o,e[1]*(1-o)+t[1]*o-i*o*(1-o)*4,e[2]*(1-o)+t[2]*o];this.rod(d,c,n,r,0,n,3),d=c}}};var T0=`
precision highp sampler3D;
uniform sampler3D lightField;
uniform sampler2D noiseTex;
uniform sampler2D localMap;
vec3 asphalt(vec2 coord){return texture2D(localMap,mix(vec2(${Ir.road.slice(0,2)})-vec2(2.,0.),vec2(${Ir.road.slice(2)})-vec2(2.,0.),fract(coord))).rgb;}
uniform float time;
uniform float snow;
bool sheltered(vec3 p){return (p.y<3. && ((abs(p.x)>28.76 && p.z>25.78)||(abs(p.x+8.7)<2.94 && p.z>.91 && p.z<3.))) || (p.y<8. && abs(p.x)>30.96) || (p.y<4. && abs(p.x)>5.53 && abs(p.x)<18. && ((p.z>3. && p.z<26.) || (p.z< -8. && p.z> -21.)));}
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
vec3 lamp(vec3 p){
  vec3 st=(p+vec3(46.,0.,40.))/vec3(108.,24.,80.);
  float fade=1.-smoothstep(.88,1.,max(max(abs(st.x-.5)*2.,abs(st.z-.5)*2.),st.y));
  return texture(lightField,st).rgb*2.93*fade;
}
float n(vec2 v){return texture2D(noiseTex,v/256.).r;}
float cloud(vec2 v){return .55*n(v)+.28*n(v*2.6)+.17*n(v*6.5);}
vec3 horizon(vec3 ray){
  float north=max(-ray.z,0.);
  float city=pow(north,8.);
  vec3 low=mix(vec3(.183,.21,.327),vec3(.035,.42,.51),city);
  low+=vec3(.20,.035,.05)*pow(max(0.,ray.x*.84-ray.z*.54),9.);
  low=mix(low,vec3(.43,.48,.65),snow*.58);
  return mix(low,vec3(.037,.084,.149),smoothstep(-.035,.82,ray.y));
}
vec3 mist(vec3 p,vec3 col){
  vec3 v=p-cameraPosition;
  float d=length(v);
  float low=exp(-max(p.y,0.)*.078);
  float f=1.-exp(-d*(.0092+.0072*low)*smoothstep(2.,24.,d));
  vec3 fog=horizon(normalize(v));
  float glow=exp(-abs(p.y-7.)*.09);
  fog*=.80+.33*glow;
  return mix(col,fog,f);
}
`,Yf=`
attribute vec4 paint;
varying vec3 P;
varying vec4 C;
varying vec2 U;
void main(){
  C=paint;U=uv;
  vec4 pos=vec4(position,1.);
  #ifdef USE_INSTANCING
    pos=instanceMatrix*pos;
  #endif
  pos=modelMatrix*pos;
  P=pos.xyz;
  gl_Position=projectionMatrix*viewMatrix*pos;
}`,Nf=T0+`
varying vec3 P;
varying vec4 C;
varying vec2 U;
uniform sampler2D atlas;
uniform vec3 train;
uniform vec3 projection;
void main(){
  vec3 normal=normalize(cross(dFdx(P),dFdy(P)));
  vec3 ray=normalize(P-cameraPosition);
  vec3 ink=C.rgb;
  vec3 color;
  float bright=C.a;
  if(bright< -1.5){
    vec2 uv=U;
    vec2 tile=floor(uv);
    float h=hash(tile),s=hash(floor(uv*vec2(.13,1.)));
    float style=fract(-bright);
    vec2 unit=abs(fract(uv)-.5);
    float panel=1.-smoothstep(.31,.39,unit.x);
    float pane=panel*(1.-smoothstep(.19,.235,unit.y));
    if(style>.67) pane=(1.-smoothstep(.44,.48,unit.x))*(1.-smoothstep(.115,.165,unit.y));
    if(style<.3) pane=(1.-smoothstep(.12,.18,unit.x))*(1.-smoothstep(.24,.27,unit.y));
    float light=smoothstep(.74,.90,h*.63+s*.5);
    vec3 hue=mix(vec3(.35,.81,1.),vec3(1.,.68,.43),step(.49,hash(floor(tile*.14)+43.)));
    hue=mix(hue,vec3(.7,.43,1.),step(.93,s));
    float flick=sin(time*.6+tile.y*3.)*.075;
    color=ink*(.12+normal.y*.04+normal.x*.04+pane*.08+s*.04)+pane*hue*(.05*h+light*(.41+.82*h+flick));
    vec2 unitUV=fract(uv*vec2(.068,.094));
    vec2 facade=style>.55 ? mix(vec2(${k0.office.slice(0,2)}),vec2(${k0.office.slice(2)}),unitUV) : mix(vec2(${k0.apartment.slice(0,2)}),vec2(${k0.apartment.slice(2)}),unitUV);
    vec3 room=texture2D(atlas,facade).rgb;
    color=mix(color,ink*.105+room*(.91+style*.55)*(.51+.76*s),.81);
    color*=.44+.56*smoothstep(1.,26.,P.y);
  }else{
    if(U.x>=0.){
      vec4 design=U.x>1.5 ?texture2D(localMap,U-vec2(2.,0.)):texture2D(atlas,U);
      ink*=design.rgb;
    }
    if(bright< -0.9){
      float scan=fract(time*.147+P.y*.09);
      float line=1.-smoothstep(.02,.06,scan);
      float led=1.-.18*max(0.,sin(P.y*149.))*(1.-smoothstep(.005,.045,fwidth(P.y)));
      color=ink*(1.46+.51*line+.14*sin(time*.92+P.z))*led;
    }else if(bright>0.){
      color=ink*bright;
      if(U.x>=0.)color*=.97+.03*sin(P.y*215.);
      else if(bright<1.){
        color*=.69+.27*normal.y+.15*normal.x+.12*normal.z;
        color+=lamp(P)*ink*.062;
        color+=ink*.18*pow(max(0.,dot(normal,normalize(vec3(.74,.44,.51)))),13.);
      }
    }else{
      vec3 L=lamp(P);
      if(P.x>39.8 && P.y<7.6 && abs(P.z-11.333)<6.94){
        // Low-frequency spill from the film on the velvet, faces and aisle.
        float weight=smoothstep(39.8,54.3,P.x)*(.76+.24*normal.x);
        L+=projection*weight;
      }
      float ao=smoothstep(0.,1.1,P.y)*.47+.53;
      vec2 st=vec2(P.x+.7*P.z,P.y+.42*P.z);
      float grain=.81+.24*n(st*18.)+.1*n(st*4.);
      float exposure=.85+normal.y*.45+normal.x*.13+normal.z*.06;
      vec3 ambient=vec3(.139,.19,.289)*exposure*ao;
      float fresnel=pow(1.-abs(dot(ray,normal)),4.);
      color=ink*grain*(ambient+L*(.47+.18*normal.y-.105*normal.x));
      if(bright<-.62){
         // Pigmented wood, printed surfaces and glazed stone, lit by the room.
         float sheen=pow(max(0.,dot(reflect(ray,normal),normalize(vec3(.2,.91,.1)))),7.);
         vec3 rim=lamp(P+reflect(ray,normal)*1.2);
         color=ink*(vec3(.18,.22,.3)+min(L,vec3(2.))*.52)*(.89+.21*normal.y+.09*normal.z);
         color+=rim*(.015+sheen*.07+fresnel*.074);
       }else if(bright<-.31){
        color=ink*(vec3(.62,.58,.58)+min(L,vec3(1.25))*.32)*(.84+.16*normal.y+.12*normal.x+.1*normal.z);
      }else{
        vec3 weights=abs(normal);
        vec2 wall=vec2(P.x+P.z,P.y);
        if(weights.y>.7)wall=P.xz;
        vec2 texel=fract(wall*.265);
        float stain=texture2D(atlas,mix(vec2(${k0.stone.slice(0,2)}),vec2(${k0.stone.slice(2)}),texel)).r;
        float micro=n(wall*197.);
        float scratch=n(wall*vec2(80.,.85));
        float grainConcrete=asphalt(wall*.45).r;
        color*=.49+.50*stain+.31*micro+.11*scratch+.53*grainConcrete;
        vec3 R=reflect(ray,normal);
        vec3 shine=lamp(P+R*(1.1+stain*.51));
        color+=shine*(.012+.13*fresnel)*(.36+micro*.6)*(.28+.72*ink);
        color+=pow(max(0.,dot(R,normalize(vec3(-.11,.86,-.19)))),8.)*vec3(.08,.14,.17)*(.35+.81*stain);
        if(bright<-.1)color+=ink*.24;
      }
      if(snow>.001&&normal.y>0.&&bright>-.31&&!sheltered(P)){
        float dust=smoothstep(.31,.82,cloud(st*1.26)+.07*grain)*snow*normal.y;
        color=mix(color,vec3(.41,.5,.68)+L*.18,dust);
      }
      color+=fresnel*(L*.13+vec3(.035,.048,.094));
      vec2 delta=abs(P.xz-train.xz);
      color+=vec3(.23,.51,.61)*ink*exp(-.45*max(delta.x-20.,0.)-.24*delta.y-.18*abs(P.y-7.));
    }
  }
  gl_FragColor=vec4(mist(P,color),1.);
}`,kf=`
varying vec3 dir;
void main(){
  dir=position;
  vec4 clip=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
  gl_Position=clip.xyww;
}`,jf=T0+`
varying vec3 dir;
void main(){
  vec3 v=normalize(dir);
  vec2 st=v.xz/(.16+max(0.,v.y))*.99+vec2(time*.007,13.);
  float wisps=cloud(st*1.9)*.57+cloud(st*4.1)*.43;
  vec3 sky=horizon(v)*(.80+.34*wisps);
  sky=mix(sky,vec3(.013,.029,.061)+vec3(.138,.205,.288)*wisps*.6,smoothstep(.27,.91,v.y));
  gl_FragColor=vec4(sky,1.);
}`,Vf=`
varying vec3 P;
varying vec4 clip;
uniform mat4 reflectedVP;
void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  // Project through the actual camera that took the reflection. Rotations
  // are exact. A waist-high virtual surface approximates sub-step parallax.
  vec3 eye=cameraPosition*vec3(1.,-1.,1.);
  clip=reflectedVP*vec4(P+(P-eye)*min(1.,1.65/max(cameraPosition.y,.2)),1.);
}`,Zf=T0+`
uniform sampler2D reflected;
uniform sampler2D street;
varying vec3 P;
varying vec4 clip;
vec2 ring(vec2 st,float t){
  float h=hash(floor(st));
  vec2 d=fract(st)-.25-.5*vec2(h,fract(29.*h));
  float len=length(d);
  float age=fract(t*.81+h*9.);
  float r=len-age*.29;
  return d/(len+.01)*sin(135.*r)*(1.-smoothstep(0.,.047,abs(r)))*(1.-age);
}
void main(){
  vec2 p=P.xz;
  bool water=p.y< -30.5;
  float dist=length(P-cameraPosition);
  vec2 uv=clip.xy/clip.w*.5+.5;
  float fres=1.-abs(normalize(P-cameraPosition).y);
  vec3 L=lamp(P);
  vec3 paint=texture2D(street,p/64.+.5).rgb;
  float puddle=smoothstep(.38,.61,cloud(p*.76)+.13*(n(p*8.)-.5));
  vec3 micro=texture2D(noiseTex,p*vec2(.17,.46)).rgb-.5;
  vec2 rough=(texture2D(noiseTex,p*vec2(.038,.16)).gb-.5)+micro.rg;
  vec2 drops=ring(p*1.63,time)+ring(p*2.36,time*1.18);
  drops*=1.-snow;
  vec2 off=rough*mix(.039,.005,puddle)+drops*.039;
  float nearFade=1.-smoothstep(3.,25.,dist);
  if(water){
    float w=n(p*vec2(2.,7.)+vec2(time*.48,time));
    off=vec2(.017*(w-.5),.067*(w-.5)+.026*(n(p*vec2(.35,3.)-time*.3)-.5));
  }
  off.x*=.37;
  vec2 pt=uv+off*(water?1.:.45+.55*nearFade);
  vec2 blur=vec2(.0006,.0016)*(1.-puddle);
  vec3 refl=texture2D(reflected,pt).rgb*.52+.24*(texture2D(reflected,pt+blur).rgb+texture2D(reflected,pt-blur).rgb);
  if(water){
    gl_FragColor=vec4(mist(P,vec3(.008,.045,.083)+refl*vec3(.38,.54,.61)),1.);
    return;
  }
  float lane=step(abs(p.x),3.55)+step(abs(p.y+2.8),3.53);
  float curb=step(.5,lane);
  vec2 tile=fract(p*vec2(1.14,1.6));
  vec2 seam=smoothstep(vec2(0),vec2(.023),min(tile,1.-tile));
  float joint=mix(.55+.45*seam.x*seam.y,1.,curb);
  vec3 base=mix(vec3(.101,.12,.163),vec3(.047,.05,.082),curb);
  vec3 line=mix(vec3(.84,.43,.072),vec3(.58,.67,.73),paint.b);
  float patina=clamp(.69+.6*micro.b+.28*n(p*7.),.28,1.);
  base=mix(base,line,paint.g*patina);
  vec3 color=base*(.46+1.1*L)*(.93+.32*micro.r);
  float grit=texture2D(noiseTex,p*.75).r;
  vec3 asphaltTop=asphalt(p*.32);
  color*=.47+1.45*asphaltTop;
  grit=mix(grit,asphaltTop.g,.37);
  float wet=(.16+.61*puddle+.29*fres)*(.72+micro.g*.71+grit*.38);
  color+=refl*wet*(.83+asphaltTop.r*.44)*(1.-paint.g*.58);
  color+=L*.057+length(drops)*nearFade*(L+.17)*.35;
  if(snow>.001){
    float snowbank=smoothstep(.31,.63,cloud(p*.85)+micro.g*.16)*snow*(1.-.68*curb);
    color=mix(color,vec3(.32,.41,.61)+L*.17+micro.g*.083,snowbank*.86);
  }
  gl_FragColor=vec4(mist(P,color*joint*(.1+.9*paint.r)),1.);
}`,Gs=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,Kf=`
varying vec2 v;
uniform sampler2D src;
uniform vec2 stepUV;
uniform float first;
void main(){
  vec2 d=stepUV*.64;
  vec3 s=(texture2D(src,v+d).rgb+texture2D(src,v-d).rgb+texture2D(src,v+vec2(d.x,-d.y)).rgb+texture2D(src,v+vec2(-d.x,d.y)).rgb)*.25;
  float lum=max(max(s.r,s.g),s.b);
  s*=mix(1.,smoothstep(.42,1.12,lum),first);
  gl_FragColor=vec4(s,1.);
}`,wf=`
varying vec2 v;
uniform sampler2D b1,b2,b3,b4,b5;
uniform vec2 stepUV;
vec3 tent(sampler2D t,float k){
  vec2 o=k*stepUV;
  return .25*(texture2D(t,v+o).rgb+texture2D(t,v-o).rgb+texture2D(t,v+vec2(o.x,-o.y)).rgb+texture2D(t,v+vec2(-o.x,o.y)).rgb);
}
void main(){
 gl_FragColor=vec4(tent(b1,2.5)*.17+tent(b2,5.)*.21+tent(b3,9.)*.25+tent(b4,18.)*.29+tent(b5,35.)*.34,1.);
}`,_f=`
varying vec2 v;
uniform sampler2D src,b0,wide;
uniform sampler2D depthMap;
uniform vec2 invProjection;
uniform vec2 stepUV;
uniform float time,flash,fade;
// Reconstruct view-space positions using the same near / far as CityView.
// Project nearby depths onto the tangent normal so a flat wet road stays
// luminous while crevices around the fixtures and people darken.
vec3 unpackView(vec2 uv){
  float z=.045/(1.-texture2D(depthMap,uv).x*(1.-.045/510.));
  return vec3((uv*2.-1.)*invProjection,-1.)*z;
}
float occlusion(){
  vec3 p=unpackView(v);
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 norm=normalize(cross(dx,dy));
  if(p.z< -46.)return 1.;
  float shade=0.;
  const mat2 spin=mat2(-.737,.676,-.676,-.737);
  float phi=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
  vec2 axis=vec2(cos(phi),sin(phi));
  vec2 size=clamp(.206/(-p.z*invProjection.y),.009,.138)*vec2(stepUV.x/stepUV.y,1.);
  for(int j=0;j<6;j++){
    axis=spin*axis;
    float t=(float(j)+1.4)/7.2;
    vec3 d=unpackView(v+size*axis*t*t)-p;
    float l=length(d);
    shade+=max(0.,dot(d,norm)/max(.0008,l)-.075)*(1.-smoothstep(.07,.64,l));
  }
  return 1.-min(.57,shade*.237)*(1.-smoothstep(18.,46.,-p.z));
}
void main(){
  vec2 delta=v-.5;
  float vignette=1.-.82*dot(delta,delta);
  vec3 c=texture2D(src,v).rgb;
  float ao=occlusion();
  c*=mix(ao,1.,smoothstep(.45,1.24,max(max(c.r,c.g),c.b)));
  vec3 bloom=texture2D(b0,v).rgb*.13+texture2D(wide,v).rgb;
  c+=bloom*.90;
  c*=.94+.13*vignette;
  c*=vec3(1.073,1.018,.98);
  c.g+=c.b*.051;
  c+=flash*vec3(.29,.155,.055);
  // Shoulder in display space keeps coloured neon and detailed blacks.
  c=1.-exp(-1.32*c);
  c=pow(max(c,vec3(.0)),vec3(1.21,1.16,1.17))*vignette;
  c+=vec3(.004,.008,.012);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy+fract(time)*33.,vec2(.06711056,.00583715))));
  gl_FragColor=vec4((c+(grain-.5)*.026)*(1.-fade),1.);
}`;function Of(a){let e=Ve(903),t=new Float32Array(9500*2*3);for(let l=0;l<t.length;l+=6){let f=e(),u=e(),m=e();t.set([f,u,m,f+2,u,m],l)}let i=new ht;i.setAttribute("position",new pi(t,3));let n=new Ta(i,new we({uniforms:a.uni,vertexShader:T0+`
    varying vec4 tint;
    void main(){
      float end=step(1.,position.x);
      vec3 seed=vec3(fract(position.x),position.yz);
      vec3 span=vec3(23.,17.,23.);
      vec3 p=seed*span+vec3(time*.82,-time*(9.+3.*seed.x),time*.21);
      vec3 diff=mod(p-cameraPosition+span*.5,span)-span*.5;
      p=diff+cameraPosition;
      float f=smoothstep(.6,2.,length(diff))*(1.-smoothstep(6.,11.,length(diff)));
      f*=smoothstep(0.,.2,p.y); if(sheltered(p))f=0.;
      tint=vec4((vec3(.26,.35,.56)+.76*lamp(p)),f*(1.-snow)*(.11+.26*seed.y)*(.13+.86*end));
      p+=vec3(-.021, .30,-.005)*end*(.4+seed.x);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint;}",transparent:!0,depthWrite:!1,blending:kt}));n.frustumCulled=!1,n.layers.set(1),a.scene.add(n);let r=new $i(new ht,new we({uniforms:{...a.uni,scale:{value:1}},vertexShader:T0+`
    uniform float scale;
    varying vec4 tint;
    void main(){
      vec3 span=vec3(19.,16.,19.);
      vec3 p=position*span+vec3(time*.3+.52*sin(time+position.y*75.),-time*(1.1+position.x),.61*cos(time*.78+position.z*48.));
      vec3 d=mod(p-cameraPosition+span*.5,span)-span*.5;
      p=d+cameraPosition;
      float f=smoothstep(.5,2.,length(d))*(1.-smoothstep(5.,9.,length(d)))*smoothstep(0.,.26,p.y);
      if(sheltered(p))f=0.;
      tint=vec4(vec3(.59,.67,.88)+.28*lamp(p),snow*f*.72);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      gl_PointSize=clamp(scale*(.009+.015*position.x)/max(.25,length(d)),1.,19.);
    }`,fragmentShader:`
    varying vec4 tint;
    void main(){
      float d=length(gl_PointCoord-.5)*2.;
      gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.0,1.,d)));
    }`,transparent:!0,depthWrite:!1,blending:kt}));r.geometry.setAttribute("position",new pi(Float32Array.from({length:3700*3},()=>e()),3)),r.frustumCulled=!1,r.layers.set(1),a.scene.add(r),a.animations.push(()=>{r.visible=a.uni.snow.value>.01,n.visible=a.uni.snow.value<.99,r.material.uniforms.scale.value=a.main.height});let d=[],s=[],o=[];for(let l of a.env.lights)l.halo&&(d.push(...l.p),s.push(...l.rgb,l.halo),o.push(0));for(let l of a.env.steam)for(let f=0;f<10;f++)d.push(...l),s.push(.45,.59,.75,l[1]<.4?2.16:1.45),o.push(f*.1+1);let c=new ht;c.setAttribute("position",new ze(d,3)),c.setAttribute("paint",new ze(s,4)),c.setAttribute("seed",new ze(o,1));let h=new $i(c,new we({uniforms:{...a.uni,height:{value:900}},transparent:!0,depthWrite:!1,blending:kt,vertexShader:T0+`
    attribute vec4 paint;
    attribute float seed;
    uniform float height;
    varying vec4 tint;
    varying float steam;
    void main(){
      vec3 p=position;
      steam=step(.5,seed);
      float life=fract(seed+time*.32+position.x);
      p+=steam*vec3(life*life*.8,sqrt(life)*mix(1.63,2.85,step(.4,position.y)),.28*sin(seed*43.+time));
      vec4 eye=viewMatrix*vec4(p,1.);
      vec3 rgb=mix(paint.rgb,(paint.rgb+lamp(p))*sin(life*3.14159)*mix(.064,.156,step(.4,position.y)),steam);
      tint=vec4(rgb,smoothstep(.45,1.7,-eye.z)*exp(-.012*length(eye.xyz)));
      gl_Position=projectionMatrix*eye;
      gl_PointSize=min(780.,paint.w*height*mix(1.,life+.62,steam)/max(.1,-eye.z));
    }`,fragmentShader:T0+`
    varying vec4 tint;
    varying float steam;
    void main(){
      vec2 uv=gl_PointCoord-.5;
      float d=length(uv)*2.;
      float alpha=pow(max(0.,1.-d),3.4)*.175;
      if(steam>.5)alpha=(1.-smoothstep(.0,1.,d))*cloud(uv*5.+vec2(-time*.32,time*.68));
      gl_FragColor=vec4(tint.rgb,alpha*tint.a);
    }`}));h.frustumCulled=!1,h.layers.set(1),a.animations.push(()=>{h.material.uniforms.height.value=a.main.height}),a.scene.add(h)}var qf="./assets/night-DWCPDVUG.webp";var Gf="./assets/signs-IAQRLNRF.webp";var zs=(a=!0,e=0)=>new mi(1,1,{type:Fi,depthBuffer:a,samples:e}),Ws=class{renderer;scene=new On;camera=new di(66,1,.045,510);mirror=new di;env=ah();uni={time:{value:0},flash:{value:0},projection:{value:new Q},fade:{value:0},snow:{value:0},train:{value:new Q(1e3,0,0)},localMap:{value:new fn().load(qf)},atlas:{value:new fn().load(Gf)},noiseTex:{value:yf()},lightField:{value:null},street:{value:null}};solid=new we({uniforms:this.uni,vertexShader:Yf,fragmentShader:Nf,side:Ct});reflection=zs();reflectedVP=new Ge;main=zs(!0);wide=zs(!1);depth=new c0(1,1,Ci);projectionScale=new Ke;chain=Array.from({length:6},()=>zs(!1));ground;quad=new st(new Ai(2,2),new we);flat=new Ba;blur=new we({vertexShader:Gs,fragmentShader:Kf,uniforms:{src:{value:null},stepUV:{value:new Ke},first:{value:0}},depthTest:!1,depthWrite:!1});glow=new we({vertexShader:Gs,fragmentShader:wf,uniforms:{stepUV:{value:new Ke},...Object.fromEntries(this.chain.slice(1).map((e,t)=>["b"+(t+1),{value:e.texture}]))},depthTest:!1,depthWrite:!1});composite=new we({vertexShader:Gs,fragmentShader:_f,uniforms:{...this.uni,stepUV:{value:new Ke},src:{value:this.main.texture},depthMap:{value:this.depth},invProjection:{value:this.projectionScale},b0:{value:this.chain[0].texture},wide:{value:this.wide.texture}},depthTest:!1,depthWrite:!1});railX=0;enclosed=!1;animations=[];constructor(e){this.renderer=new _s({canvas:e,alpha:!1,powerPreference:"high-performance",antialias:!1}),this.scene.matrixWorldAutoUpdate=!1,this.main.depthTexture=this.depth,this.renderer.info.autoReset=!1,this.uni.atlas.value.anisotropy=4,this.uni.localMap.value.anisotropy=6,this.camera.rotation.order="YXZ",this.quad.frustumCulled=!1;let t=new st(new na(40,40,40),new we({vertexShader:kf,fragmentShader:jf,uniforms:this.uni,side:ti,depthWrite:!1}));t.frustumCulled=!1,t.renderOrder=5,this.scene.add(t),this.ground=new st(new Ai(640,640),new we({vertexShader:Vf,fragmentShader:Zf,uniforms:{...this.uni,reflected:{value:this.reflection.texture},reflectedVP:{value:this.reflectedVP}}})),this.ground.rotation.x=-Math.PI*.5,this.ground.renderOrder=1,this.scene.add(this.ground),this.resize(),window.addEventListener("resize",()=>this.resize())}resized=!1;reflectedAt=-1/0;auto=!0;quality=1;resize(){this.resized=!0,this.reflectedAt=-1/0;let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,Math.sqrt((this.auto?198e4:236e4)/(e*t)),1.55)*this.quality,n=Math.max(2,2*Math.round(e*i*.5)),r=Math.max(2,2*Math.round(t*i*.5));this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(n,r,!1),this.main.setSize(n,r),this.reflection.setSize(Math.round(n*(this.quality<.95?.43:.55)),Math.round(r*(this.quality<.95?.43:.55))),this.chain.forEach((d,s)=>d.setSize(Math.ceil(n/2**(s+1)),Math.ceil(r/2**(s+1)))),this.wide.setSize(this.chain[1].width,this.chain[1].height),this.glow.uniforms.stepUV.value.set(1/n,1/r),this.composite.uniforms.stepUV.value.set(1/n,1/r)}batch(e){let t=new hi(this.env);e(t);let i=t.mesh(this.solid);return this.scene.add(i),i}scenery(e,t=!1){let i=new hi(this.env);e(i),Xf(this,i.mesh(this.solid),t)}bake(){this.uni.lightField.value=Qf(this.env),this.uni.street.value=vf(this.env),Of(this)}draw(e,t){this.uni.time.value=e,this.resized=!1;for(let o of this.animations)o(e,t);for(let o of this.scene.children)o.visible&&o.updateMatrixWorld();let i=this.renderer,n=this.mirror,r=this.camera;if(i.info.reset(),this.ground.visible=!1,this.enclosed)this.reflectedAt=-1/0;else{let o=(r.position.x-n.position.x)**2+(r.position.z-n.position.z)**2;if(e<this.reflectedAt||e-this.reflectedAt>=.032||o>.01||Math.abs(r.position.y+n.position.y)>.04||Math.abs(r.rotation.y-n.rotation.y)>.033||Math.abs(r.rotation.x+n.rotation.x)>.031||Math.abs(r.fov-n.fov)>.26){n.copy(r),n.rotation.set(-r.rotation.x,r.rotation.y,-r.rotation.z,"YXZ"),n.position.y*=-1,n.zoom*=.938,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.reflectedVP.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let c=this.reflection,h=.5+.5*Math.tan(r.rotation.x)*n.projectionMatrix.elements[5],l=Math.max(0,Math.min(c.height-1,Math.floor((h-.12-Math.abs(r.rotation.z)*r.aspect)*c.height)));c.scissorTest=!0,c.scissor.set(0,l,c.width,c.height-l),i.setRenderTarget(c),i.render(this.scene,n),this.reflectedAt=e}this.ground.visible=!0}r.layers.enable(1),i.setRenderTarget(this.main),i.render(this.scene,r),r.layers.disable(1);let d=this.main;this.quad.material=this.blur;for(let o of this.chain)this.blur.uniforms.src.value=d.texture,this.blur.uniforms.stepUV.value.set(1/d.width,1/d.height),this.blur.uniforms.first.value=d===this.main?1:0,i.setRenderTarget(o),i.render(this.quad,this.flat),d=o;this.quad.material=this.glow,i.setRenderTarget(this.wide),i.render(this.quad,this.flat);let s=r.projectionMatrix.elements;this.projectionScale.set(1/s[0],1/s[5]),this.quad.material=this.composite,i.setRenderTarget(null),i.render(this.quad,this.flat)}};var nh=658708,j0=4278099,Ln=2171951,zf=9344156;function Sa(a,e,t){let i=([n,r,d,s],o)=>{let c=Se*o/12;return a.point(d*Math.sin(c),r+s*Math.cos(c),n)};for(let n=1;n<e.length;n++){let r=e[n-1],d=e[n];for(let s=0;s<12;s++)a.b.quad(i(r,s),i(r,s+1),i(d,s+1),i(d,s),t)}}function ub(a,e){let t=(i,n)=>{let r=Se*i/28,d=Se*n/10,s=.288+.058*Math.cos(d);return a.point(s*Math.sin(r),s*Math.cos(r),.103*Math.sin(d))};for(let i=0;i<28;i++)for(let n=0;n<10;n++)a.b.quad(t(i,n),t(i+1,n),t(i+1,n+1),t(i,n+1),nh);a.rod([0,0,-.119],[0,0,.119],.119,j0,0,.119,24,!0);for(let i=0;i<10;i++){let n=Se*i/10;a.rod([.089*Math.cos(n),.089*Math.sin(n),0],[.24*Math.cos(n+.21),.24*Math.sin(n+.21),0],.026,Ln,0,.016,5)}for(let i of[-1,1])a.loop(0,0,i*.051,.226,.018,j0,0,24),a.loop(0,0,i*.07,.241,.006,e,1.47,28),a.loop(0,0,i*.088,.155,.022,zf,0,20),a.loop(0,0,i*.098,.117,.008,Ln,0,16)}function eo(a,e,t){a.wall(0,0,.58,2.24);for(let i of[-1,1])ub(a.at(0,.348,.78*i,Math.PI/2),t);Sa(a,[[-.61,.492,.018,.025],[-.33,.429,.169,.215],[.25,.418,.214,.218],[.46,.584,.18,.14],[.61,.771,.12,.062]],Ln),Sa(a,[[-.916,.934,0,0],[-.835,.874,.13,.054],[-.22,.68,.162,.084],[.09,.674,.161,.071],[.24,.724,.104,.027]],e),Sa(a,[[-.66,.832,0,0],[-.47,.808,.135,.051],[-.151,.771,.153,.068],[.12,.765,.088,.037]],nh),Sa(a,[[-.106,.754,.065,.026],[.058,.801,.171,.119],[.257,.856,.215,.107],[.42,.856,.124,.059]],e),Sa(a,[[.427,.922,.034,.042],[.548,.889,.235,.166],[.785,.826,.204,.113],[.9,.814,.15,.032],[.914,.815,0,0]],e),Sa(a,[[.303,1.166,.094,.011],[.406,1.127,.135,.036],[.657,.949,.169,.059],[.821,.889,.153,.012]],1058107),Sa(a,[[.491,.572,.108,.022],[.608,.659,.132,.035],[.749,.706,.144,.025],[.921,.687,.121,.033],[1.104,.597,.082,.006]],e),a.rod([-.303,1.028,.382],[.303,1.028,.382],.024,j0);for(let i of[-1,1]){let n=i*.131;a.rod([n,.344,.78],[n,.954,.541],.038,zf),a.rod([n,.346,.78],[n,.59,.682],.048,j0),a.rod([n,.347,-.78],[n,.461,-.14],.052,j0),a.rod([n,.347,-.68],[n,.715,-.382],.043,t,.61),a.rod([i*.296,1.028,.38],[i*.378,1.022,.248],.029,nh),a.rod([i*.238,1.022,.38],[i*.362,1.177,.45],.011,j0),a.rod([i*.325,1.178,.456],[i*.43,1.19,.47],.036,Ln,0,.049,8,!0),a.rod([i*.17,.372,-.37],[i*.174,.602,-.903],.057,j0,0,.073,12,!0),a.rod([i*.174,.56,-.806],[i*.175,.618,-.942],.078,Ln,0,.053,12,!0),a.box(i*.19,.414,-.085,.06,.32,.39,e);let r=a.at(i*.219,.473,.009,i*Math.PI/2);r.panel(0,0,.006,.312,.102,16777215,.72,"cargo");for(let d=0;d<4;d++)r.box(0,-.089-.028*d,.011,.28,.014,.016,Ln);a.rod([i*.19,.66,.18],[i*.19,.81,.545],.033,j0),a.rod([i*.168,.676,-.176],[i*.133,.867,-.87],.014,t,1.47),a.rod([i*.18,.832,.873],[i*.052,.801,.919],.023,11270911,2.83),a.box(i*.117,.78,.884,.124,.025,.062,7593983,2.09),a.box(i*.074,.882,-.873,.132,.05,.029,16721955,2.37)}a.rod([-.19,.304,0],[-.359,.018,.075],.016,j0),a.lamp(0,.75,1.1,10678015,3,1.48,1.31),a.lamp(0,.78,-1.02,16721177,2.88,1.39,1.51)}var Li=5265770,h0=2700353,la=922657,Mr=16777215,In=16721180,Hr=4517631;function Fa(a,e,t,i){let n=e*2.91;a.box(0,0,-.185,e+.19,n+.37,.34,h0),a.panel(0,0,.019,e,n,Mr,-1,t);for(let r of[-1,1])a.box(r*(e/2+.055),0,-.08,.08,n+.1,.46,la),a.box(r*(e/2+.063),0,.168,.026,n,.04,i,1.9),a.box(0,r*(n/2+.095),0,e+.25,.13,.55,la),a.box(.09,r*(n/2+.096),.297,e*.68,.031,.03,i,1.9),a.box(0,r*n*.39,-.52,e+.15,.22,.42,Li),a.rod([-e*.49,r*n*.39,-.55],[e*.48,0,-.55],.07,h0),a.box(r*e*.46,0,-.51,.14,n,.16,Li);a.panel(0,0,-.374,e,n,Mr,-.28,"ducts"),a.lamp(0,-n*.28,.85,i,e*3.1,2.8,1.56*e),a.lamp(0,n*.23,1,i,e*2.46,2.68,e*1.43)}function Wf(a,e){a.box(0,0,-.052,2.29*e,2.28*e,.14,Li),a.panel(0,0,.022,2.16*e,2.16*e,1382693),a.loop(0,0,.05,e,.055,h0,0,16),a.loop(0,0,.075,e*.84,.016,Li,0,16);for(let t=0;t<7;t++){let i=t*Se/7;a.rod([0,0,.09],[Math.sin(i)*e*.89,Math.cos(i)*e*.89,.09],.018,h0),a.box(0,e*(t-3)*.244,.14,e*1.86,.017,.03,Li)}a.rod([0,0,.021],[0,0,.104],e*.22,Li,0,e*.15,10,!0)}function rh(a,e,t,i){let n=t,r=e;a.box(0,n*.5,0,r,n,.27,la);for(let s=1;s<n;s+=2.18)a.panel(0,s,.148,r,2.16,Mr,-.18,"ducts"),a.box(0,s+.99,.17,r,.056,.08,Li);let d=i%2?In:Hr;for(let s=0;s<3;s++){let o=-r*.45+s*.135;a.cyl(o,n*.5,.256,.053,n,s===2?9523778:Li,0,8);for(let c=0;c<n;c+=2.18)a.cyl(o,c+.6,.26,.069,.073,la,0,8)}for(let s=0;s<3;s++){let o=s*1.32+2.87;if(o+.46>n)break;a.box(r*.28,o,.24,.077,1.17,.065,d,1.96)}a.cable([-.24,n,.4],[r*.5,n*.73,.4],.52,.045),a.cable([r*.11,n,.37],[r*.59,n*.74,.38],1.25),a.box(0,n,.13,r+.27,.18,.84,h0)}function dh(a,e,t,i){for(let r=0;r<3;r++)a.rod([-t/2,0,.13+r*.21],[t/2,0,.13+r*.21],.089,r===1?9588810:h0,0,.089,8);let n=Math.ceil(t/1.8);for(let r=0;r<=n;r++){let d=-t/2+r*(t/n);a.box(d,-.13,.35,.089,.09,.91,la),a.rod([d,-.78,-.02],[d,-.14,.72],.047,Li),r%2===1&&a.box(d-.64,-.114,.58,.86,.037,.042,i,1.24)}a.cable([-t/2,-.22,.58],[t/2,-.24,.58],e,.028)}function pb(a){let e=[[-9.1,4.27,1.72,Math.PI,4.31],[10.94,4.75,-7.72,0,5.62],[4.24,5.82,-12.5,-1.19,5.3],[-22.34,5.41,31.45,Math.PI,6.23],[22.85,5.13,31.28,Math.PI,6.12]];for(let[t,i,n,r,d]of e){let s=d*9/16;a.batch(o=>{let c=o.at(t,i,n,r);c.box(0,0,0,d+.16,s+.24,.29,la),c.panel(0,0,.161,d,s,Mr,.96,"mural"),c.box(0,-s*.5-.14,.07,d+.34,.11,.37,h0),c.box(0,-s*.5-.16,.286,d-.31,.034,.03,Hr,1.65),c.lamp(0,0,1,5873151,6,1.5,2.1);for(let h=0;h<3;h++)c.box((h-1)*d*.44,0,-.33,.16,s+.52,.79,Li)})}}function e1(a){a.scenery(e=>{let t=Ve(9128);eo(e.at(-3.52,0,20.85,.27),11872547,16728097),eo(e.at(22.65,0,19.1,2.49),2183271,3473407),eo(e.at(-19.32,0,-11.28,2.98),6372920,16750916);for(let[i,n]of[[3.07,10.55],[-3.11,15.97],[-16.16,-1.37],[20.9,-12.12],[-3.12,-11.79]]){e.env.steam.push([i,.08,n]),e.at().floor(i,.023,n,.39,.68,790555);for(let r=0;r<8;r++)e.at().box(i,.029,n-.31+r*.088,.39,.014,.024,Li)}Fa(e.at(-4.17,9.55,7.52,.26),3.01,"mirai",In),Fa(e.at(4.48,10.27,3.25,-.34),3.73,"abyss",Hr),Fa(e.at(-4.94,9.15,-19.91,2.74),3.17,"kiba",16750350),Fa(e.at(28.91,10.45,1.82,-1.61),3.74,"mirai",In),Fa(e.at(-28.28,10.7,12.54,.88),3.66,"abyss",4623103),Fa(e.at(-20.71,9.86,-13.81,.71),3.08,"kiba",16750114),Fa(e.at(9.87,12.95,30.8,3.03),4.35,"kiba",16741653);for(let i of[-1,1]){let n=-i*Math.PI/2;for(let[d,s]of[3.45,8.74,14.63,20.33,25.56,-8.51,-14.49,-20.63].entries()){let o=e.at(i*5.47,0,s,n);rh(o.at(0,4.14,.21),d%2?1.4:.94,6.83+t()*2.6,d),d%3===2&&Wf(o.at(.33,6.03,.68),.49);for(let c=0;c<3;c++)o.cyl(.16+c*.11,2.08,.385,.041,4.16,h0,0,6);o.box(.265,1.81,.388,.31,.53,.155,Li),o.panel(.26,1.93,.471,.252,.086,Mr,.68,"cargo");for(let c=0;c<4;c++)o.box(.264,1.67+c*.034,.476,.262,.011,.009,la)}for(let d of[-17.49,-11.39,5.81,11.55,17.41,23.1])dh(e.at(i*5.26,4.17,d,n),.12+t()*.24,5.62,i>0?In:Hr);for(let d of[-7,0,9,19]){let s=e.at(30.59*i,0,d,n);rh(s.at(0,4,.04),2.6,14.37,1),Wf(s.at(0,7,.62),.88),dh(s.at(0,5,.37),.33,8,Hr)}let r=18.58*i;for(let d of[-20.94,-14.56,-8.19,3.12,14.64,25.8])rh(e.at(r,3.98,d,-n),1.74,8.28,3)}for(let[i,n,r]of[[23.93,16.71,8.01],[-24.29,-8.55,12.1],[-23.8,23.1,10.76],[23.84,-17,7.28]]){let d=e.at(i,r,n);d.box(0,0,0,13.76,2.7,2.5,la);for(let s of[-1,1]){let o=d.at(0,0,s*1.28,s>0?0:Math.PI);for(let c=-6;c<=6;c++)o.panel(c,.2,.02,.94,1.55,16762001,c%4?.72:.29,"warm"),o.rod([c-.56,-1.2,.075],[c+.54,1.18,.075],.061,h0),o.box(c,-1.23,.09,.89,.061,.08,16734770,1.74);dh(o.at(0,-1.56,0),.73,13,In),o.lamp(0,-2,0,16740417,8,2.12,4.22)}}for(let i of[-1,1]){let n=e.at(31.1*i,0,1.6);for(let r=0;r<10;r++){let d=9.18+t()*7,s=i*(4+t()*9),o=8+t()*9,c=n.at(s,i>0&&o-r*6.3>-1?8.2:4.08,o-r*6.3);c.box(0,d,0,7,2*d,6.2,h0),c.at(0,0,0,-i*Math.PI/2).tower(0,0,3.53,6.1,2*d,Li,388+r,.87)}}for(let i=0;i<19;i++){let n=e.at(-63+t()*130,0,-105-t()*44),r=12+t()*31;n.tower(0,0,0,5+t()*6,r,h0,732+i,.57),n.box(0,r,0,.108,4,.11,Li),n.box(0,r+2,0,.235,.26,.26,In,2.2)}}),pb(a)}var Hn=1119005,t1=9342360,Mn=2106674;function Ue(a,e,t,i=0,n=14,r=0,d){let s=([o,c,h,l=0],f)=>{let u=Se*f/n,m=1+r*(.7*Math.sin(8*u+2*o)+.3*Math.cos(4*u-4*o));return a.point(Math.sin(u)*c*m,o,l+Math.cos(u)*h*m)};for(let o=1;o<e.length;o++)for(let c=0;c<n;c++)if(a.b.quad(s(e[o-1],c),s(e[o-1],c+1),s(e[o],c+1),s(e[o],c),t,i),d)for(let h=0;h<4;h++){let l=a.b.col.length-16+4*h,f=d[o-(h<2?1:0)];for(let u=0;u<3;u++)a.b.col[l+u]*=f}}var i1={dad:[13867380,4076342,6574154,1.03,1],aya:[14788225,6706025,9535371,.97,-1],ren:[14986380,2104107,3748423,.99,1],guest0:[15643274,4990243,7355179,1,-1],guest1:[12814181,2301479,3548981,1.01,1],guest2:[14984571,4469816,6309701,1.04,-1],keys:[12416342,2169633,3745331,.97,-1],bass:[14457191,2368815,4539992,1.02,1],brush:[15316619,7352098,9455920,1,-1]},Tr=a=>i1[a][0];function fa(a,e,t=!1,i=!1){let[n,r,d,s,o]=i1[e],c=e==="ren"||e==="guest0"||e==="brush",h=e==="aya"||e==="keys",l=e==="dad",f=l||e==="guest2"||e==="keys"||e==="guest0",u=2431781;Ue(a,[[1.38,.065,.064,-.007],[1.423,.055,.052,-.007],[1.487,.051,.05,-.003],[1.523,.067,.065]],n-2300692,-.42,16);let m=[[1.463,.008,.017,.037],[1.468,.034,.052,.036],[1.481,.058,.073,.024],[1.503,.079,.09,.014],[1.534,.095,.101,.008],[1.564,.102,.105,.006],[1.59,.103,.104,.005],[1.629,.103,.106,.002],[1.656,.097,.103,-.002],[1.69,.08,.089,-.006],[1.712,.048,.051,-.006],[1.722,0,0]];for(let $ of m)$[1]*=s;Ue(a,m,n,-.43,32,0,[.51,.68,.84,.943,1,1,.99,.907,.79,.73,.71,.71]);let b=($,I)=>{let L=m.findIndex(R=>R[0]>I),M=m[L-1],A=m[L],P=(I-M[0])/(A[0]-M[0]),H=R=>(M[R]??0)*(1-P)+(A[R]??0)*P;return H(3)+H(2)*Math.sqrt(Math.max(0,1-($/H(1))**2))};function p($,I,L,M,A,P,H,R=.0016){let E=(C,g)=>{let S=(C-5)/5,x=$+L*S,k=I+A*S*S+P*S+g*M*Math.sqrt(1-S*S);return a.point(x,k,b(x,k)+R)};for(let C=0;C<10;C++)a.b.quad(E(C,-1),E(C+1,-1),E(C+1,1),E(C,1),H,-.44)}Ue(a,[[1.544,.002,.004,.108],[1.549,.012,.01,.108],[1.555,.013,.013,.108],[1.561,.009,.009,.108],[1.573,.004,.004,.106]],n-264969,-.43,10),p(0,1.515,f?.022:.016,.0027,f?.006:.003,8e-4,7749174);for(let $ of[-1,1]){let I=$*.046*s;if(p(I,1.591,.017,.0039,f?-.005:.002,$*.001,u),!f){let M=b(I,1.586);Ue(a.at(I,1.586,M),[[-.009,.002,.002],[-.006,.0065,.004],[.002,.007,.0045],[.005,.005,.003]],u,-.43,10)}p(I,1.613,.021,l?.0056:.0043,-.004,-$*.001,l?d:r),p($*.062,1.56,.017,.0056,-7e-4,0,n-597270,.0014);let L=a.at(.102*s*$,1.558,0);c||Ue(L,[[-.032,.002,.004],[-.024,.012,.012],[.001,.018,.017],[.016,.016,.014],[.023,.006,.006],[.024,0,0]],n-790542,-.4,12),h&&L.cyl($*.008,-.025,.009,.006,.014,15707211,.89),(i||l||e==="bass")&&(a.loop($*.042,1.588,.113,.032,.0023,4600631,-.4,22),a.rod([$*.073,1.59,.113],[$*.11,1.577,0],.0024,6570298,-.4))}(i||l||e==="bass")&&a.rod([-.012,1.591,.114],[.012,1.591,.114],.0024,5455160,-.4);let D=($,I)=>{let L=Se*$/56,M=Math.cos(L),A=Math.sin(L),P=I/9,H=(t?1.704:1.749)+(e==="guest1"&&!t?.014:0),R=(c?1.459:h?1.502:1.53)+(c?.177:h?.156:.122)*Math.max(0,Math.min(1,(M-(c?.52:.12))/.42))-.017*Math.sin(L*4+.8)*o*Math.max(0,M)+.004*Math.sin(23*L),E=R+(H-R)*P,C=Math.sqrt(Math.max(0,1-Math.max(0,(E-1.627)/(H-1.627))**2)),g=.002*Math.sin(L*18+o*P*3)+.001*Math.cos(L*11-P*2),S=(I===0?.918:1)*C*((c?1.06:1)+(h?-.014:0));return a.point(A*(.112*s+g)*S,E,(.125+g)*M*S-.007)};for(let $=0;$<56;$++)for(let I=0;I<9;I++){let L=($+3)%13===2&&I>2&&I<6?d:$%4===1?r+328711:r;a.b.quad(D($,I),D($+1,I),D($+1,I+1),D($,I+1),L,-.5)}if(!t){for(let $=0;$<4;$++){let I=(L,M)=>{let A=L/10,P=o*(.042-.134*A+$*.011),H=1.708-.012*$-.06*A*A-.013*A+Math.sin(A*Math.PI)*.015,R=Math.sin(A*Math.PI)**.55,E=M*Math.PI/6,C=H+Math.cos(E)*.028*R,g=.132*Math.sqrt(Math.max(.015,1-(P/.121)**2-((C-1.623)/.137)**2))-.008+.008*Math.sin(E)*R;return a.point(P,C,g)};for(let L=0;L<10;L++)for(let M=0;M<6;M++)a.b.quad(I(L,M),I(L+1,M),I(L+1,M+1),I(L,M+1),M===1&&$===2?d:r+197379*($%3),-.45)}if(h&&Ue(a.at(0,1.689,-.097),[[-.067,0,0],[-.05,.046,.052],[-.01,.071,.064],[.023,.068,.06],[.054,.052,.045],[.067,.015,.016],[.069,0,0]],r,-.46,20,.05),e==="ren"||e==="brush")for(let $ of[0,.01])a.rod([.073,1.649+$,.092],[.1,1.663+$,.066],.003,16749110,.95)}}function B0(a,e,t,i,n=!1,r,d,s=!1){let o=i===void 0&&r!=="ren",c=r??(o?"dad":void 0),h=o?14898493:c==="ren"?16753943:c==="aya"?16736326:4451583,l=c==="ren"?11098133:2569028;if(c&&d){let u=d.batch(m=>fa(m.at(0,-1.424,0),c));u.position.set(a.x,a.y+1.424,a.z),u.rotation.set(0,a.a,0,"YXZ"),d.animations.push((m,b)=>{let p=d.camera.position,D=p.x-a.x,$=p.z-a.z,I=Math.hypot(D,$),L=Math.atan2(D,$)-a.a,M=Math.atan2(Math.sin(L),Math.cos(L)),A=Math.sin(m*.91+a.x)>.53&&I<3.2&&Math.abs(M)<1.57&&Math.abs(p.y-a.y)<2.3,P=A?M*.55+.047*Math.sin(m*1.19+a.x):.17*Math.sin(m*.74+a.x);u.rotation.y+=(a.a+P-u.rotation.y)*(1-Math.exp(-b*4)),u.rotation.x=.036*Math.sin(m*2.28+a.x)+(A?-.04:.145),u.rotation.z=.033*Math.cos(m*.93+a.x),u.position.y=a.y+1.424+.0027*Math.sin(m*2.4)})}else c?s||fa(a,c):(Ue(a,[[1.365,.124,.14],[1.575,.126,.153],[1.678,.106,.135],[1.722,.077,.094],[1.739,0,0]],e,0,14,.07),Ue(a.at(0,0,.099),[[1.47,.064,.054],[1.59,.106,.077],[1.659,.081,.064]],Hn,0,14),a.rod([-.063,1.573,.166],[.064,1.571,.166],.0036,h,1.34));if(Ue(a,[[.714,.211,.133],[.77,.211,.138],[.912,.189,.14],[1.04,.184,.127],[1.13,.178,.12],[1.255,.212,.144],[1.34,.211,.124],[1.371,.212,.116],[1.39,.174,.106],[1.425,.105,.083],[1.435,.054,.055]],e,0,20,.05),o&&Ue(a,[[1.345,.125,.118],[1.418,.09,.093],[1.436,.077,.086],[1.421,.062,.07]],Mn),o){a.b.quad(a.point(-.162,.81,.135),a.point(.162,.81,.135),a.point(.134,1.29,.138),a.point(-.134,1.29,.138),1515314);for(let f of[-1,1])a.rod([f*.106,1.27,.141],[f*.096,1.41,.068],.015,9337969,-.34);a.panel(-.06,1.235,.145,.068,.077,16777215,.8,"sun")}else{Ue(a,[[.666,.251,.177,-.008],[.703,.243,.167,-.008],[.811,.229,.15,-.012],[.855,.213,.137,-.01],[.924,.198,.12,-.01]],e,0,20,.045),c&&Ue(a,[[1.393,.095,.089],[1.424,.083,.077],[1.433,.086,.078],[1.448,.078,.074],[1.456,.068,.068],[1.453,.046,.045]],1447969,-.36,22,.032);let f=[[1.34,.161,.139],[1.413,.151,.144],[1.478,.141,.146],[1.489,.139,.143],[1.495,.132,.132],[1.478,.12,.123],[1.403,.081,.078]];for(let m of[-1,1]){let b=(p,D)=>{let[$,I,L]=f[D],M=.16+(Math.PI-.16)*p/22,A=(c?.124:.041)*Math.pow(Math.max(0,Math.cos(M)),3);return[m*I*Math.sin(M),$-A+.006*Math.sin(M*9+D*.89),L*Math.cos(M)-.023+.005*Math.sin(M*11)]};for(let p=0;p<22;p++){for(let D=0;D<f.length-1;D++){let $=D>=4?Hn:D===2?Mn:c==="ren"?12284437:2369335;a.b.quad(a.point(...b(p,D)),a.point(...b(p+1,D)),a.point(...b(p+1,D+1)),a.point(...b(p,D+1)),$,-.36)}a.rod(b(p,3),b(p+1,3),.0024,h,.57,.0024,5)}}let u=a.at(0,0,-.168);Ue(u,[[.87,.12,.04],[.915,.169,.079],[1.283,.167,.088],[1.331,.119,.071],[1.346,0,0]],Mn),u.box(0,1.173,-.088,.16,.013,.02,h,.91);for(let m=0;m<5;m++)u.box(.055-m*.024,1.05,-.082,.013,.1-m*.009,.018,Hn)}for(let f of[-1,1]){let u=f;if(!n){let A=a.at(u*.097,0,u*.024,u*.17);Ue(A,[[.079,.06,.08],[.19,.063,.065],[.23,.07,.072],[.263,.066,.067],[.4,.078,.081,.023],[.457,.071,.076,.024],[.54,.076,.083,.018],[.72,.09,.093],[.9,.097,.096]],Mn,0,12,.05),ga(A)}let m=[u*.194,1.299,0],b=[u*.269,1.046,.028],p=o?[u*.127,1.029,.26]:u===1&&i?[.158,1.23,.205]:[u*.187,.912,.116],D=[[-.254,.076,.076],[-.211,.083,.079],[-.196,.074,.083],[-.183,.082,.081],[-.16,.076,.079],[-.11,.087,.088],[-.067,.092,.086],[-.02,.091,.099],[.012,.088,.099],[.033,.081,.096],[.054,.065,.088],[.075,.043,.077],[.087,.023,.043],[.092,0,0]],$=(A,P)=>{let[H,R,E]=D[P],C=A*Se/20,g=1+.034*Math.sin(5*C+P*.6)+.016*Math.cos(8*C-P*.2),S=[m[0]+R*Math.sin(C)*g-u*H*(H>0?.48:.3),m[1]+H+.004*Math.sin(C*2+P*.57),m[2]+Math.cos(C)*E*g-H*.091];return a.point(...S)};for(let A=1;A<D.length;A++)for(let P=0;P<20;P++){let H=$(P,A-1),R=$(P+1,A-1),E=$(P+1,A),C=$(P,A);a.b.quad(H,R,E,C,e,c?-.39:0)}Ue(a.at(...b),[[-.074,.028,.035],[-.04,.068,.067],[.014,.076,.076],[.065,.061,.06]],e,0,14,.035),a.rod([u*.23,1.181,.013],[u*.235,1.157,.015],.093,l,0,.094,18,!0),a.rod([u*.235,1.157,.015],[u*.238,1.146,.016],.096,h,.71,.094,18,!0),a.rod(b,p,.078,e,0,.049,10,!0);let I=[(b[0]+p[0]*3)/4,(b[1]+p[1]*3)/4,(b[2]+p[2]*3)/4];a.rod(I,p,.061,Mn,0,.054,10,!0);let L=a.at(...p),M=o&&c?Tr(c):Hn;if(Ue(L,[[-.038,.024,.028],[0,.047,.056],[.029,.034,.033],[.035,0,0]],M,-.4,10),o){for(let A=-1;A<3;A++)L.rod([A*.017,0,.027],[A*.018-u*.011,-.019,.08-.007*Math.abs(A)],.01,M,-.4,.009,8,!0);L.rod([-u*.027,.008,.007],[-u*.052,-.011,.044],.013,M,-.4,.011)}o||a.rod([u*.074,.853,.13],[u*.176,.959,.109],.009,Mn)}if(i!==void 0){let f=a.at(.158,0,.195);f.cyl(0,1.628,0,.01,1.09,t1,0,7),f.cyl(0,1.21,0,.021,.25,Hn);let u=[[1.869,.753,.753],[2.021,.558,.558],[2.116,.338,.338],[2.164,.157,.157],[2.172,0,0]];Ue(f,u,i,0,24),Ue(f,[[1.864,.756,.756],[1.878,.746,.746]],h,.85,24);for(let m=0;m<12;m++){let b=m*Se/12;for(let p=1;p<u.length;p++){let D=$=>[u[$][1]*Math.cos(b),u[$][0]+.004,u[$][1]*Math.sin(b)];f.rod(D(p-1),D(p),.004,Hn,0,.004,4)}}}}function ga(a){Ue(a,[[.005,.069,.141,.047],[.032,.069,.143,.047],[.066,.062,.139,.048],[.094,.06,.103,.019],[.157,.066,.076,-.007],[.177,.061,.069]],1644582,0,12),Ue(a,[[.021,.07,.144,.047],[.028,.07,.145,.047]],t1,.33,12)}var li=4474211,pt=1843513;function a1(a){let e=Ve(8841);a.scenery(t=>{let i=(r,d,s,o)=>{let c=Ji([3882332,2175571,3752283,1907776,1978954],e()),h=.79+e()*.84,l=Math.floor(e()*700),f=Ji([5426175,16735102,8222719,16558436,2551774],e());r.box(0,s*.5-.2,0,d,s+.4,o,c);for(let b=0;b<4;b++){let p=b%2?o:d,D=b%2?d:o,$=r.at(0,0,0,b*Math.PI*.5);if(l%3===0&&b<2)for(let I=0;I<4;I++)$.box(-p*.43+p*.27*I,s*.5,D*.5+.14,.21,s,.32,923440);if(l%4===1)for(let I=6;I<s;I+=8.4)$.box(0,I,D*.5+.12,p,.39,.29,923440),I>s-29&&$.box(0,I+.28,D*.5+.17,p,.08,.25,f,.88);$.tower(0,.04,D*.5+.04,p,s,c,l+b*130,h),b<2&&e()<.6&&($.box(.42*p,s*.52,D*.5+.1,.33,s*.96,.37,pt),$.panel(.42*p,s*.81,D*.5+.33,.155,s*.31,f,1.65)),b===0&&e()<.42&&$.panel(0,s*.79,D*.5+.3,d*.35,d*.55,16777215,1.12,["sun","wave","orbit"][Math.floor(e()*3)])}let u=e();if(u<.45){for(let b=0;b<4;b++)r.box(0,s+b*1.2,0,d+.3-b*.56,.5,o+.2-b*.5,b==2?f:li,b==2?1.2:0);r.box(0,s+2,0,d-1.7,4,o-1.4,pt)}else u<.85&&r.box(d*.13,s+2,0,d*.57,6,o*.54,pt);let m=3+e()*14;r.cyl(0,s+m*.5,0,.18,m,li,0,4),r.box(0,s+m,0,.47,.45,.47,16724550,2.35)};for(let r=-12;r<=10;r++)for(let d=-11;d<=11;d++){let s=d*20+e()*6,o=r*20+e()*7;if(Math.abs(s)<49&&o<48&&o>-90||Math.hypot(s,o)>235||e()<.25||Math.abs(s)<28&&o<0&&o>-190||Math.abs(s)<66&&o<-27&&o>-80)continue;let c=12+e()**1.7*85+(Math.abs(s)+Math.abs(o))*.124;i(t.at(s,s>49&&s<68&&o>-9&&o<34?8:0,o),10+7*e(),c,9+9*e())}let n=t.at(1,0,-110);for(let r of[-1,1]){let d=n.at(r*9.1,0,0);d.tower(0,0,6.1,7,52,2180712,53+r,1.5),d.box(0,26,0,7,52,12,1586776),d.box(r*2.9,27,6.3,.24,53,.3,4062207,1.6);for(let s=0;s<9;s++)d.box(0,4+s*5,0,7.6,.4,12.7,1316142);d.cyl(0,55,0,.14,16,li),d.box(0,63,0,.43,.47,.47,16725025,3)}n.box(0,15,0,17,30,8,pt),n.loop(0,46,7.1,12,.82,2438731,0,76),n.loop(0,46,8,12,.32,16762505,2.85,96),n.loop(0,46,8,11.15,.09,16744797,2.35,96);for(let r=0;r<60;r++){let d=r*Se/60,s=r%5?10.42:9.8;n.rod([s*Math.sin(d),46+s*Math.cos(d),8],[10.8*Math.sin(d),46+10.8*Math.cos(d),8],.097,16761719,2.35,.097,4)}n.cyl(0,31.68,.6,1.5,1.94,li),n.box(0,1.5,-4,260,3,5,1778228);for(let r=-24;r<24;r++)n.box(r*4,4.4,-2,.42,.34,.45,r%4?16759135:8971775,2.5)},!0);for(let t=0;t<2;t++){let i=a.batch(n=>n.at().rod([0,0,0],[0,t?4.62:9.3,0],t?.27:.16,t?16750180:16770749,2.86));i.position.set(1,46,-101.8),a.animations.push(n=>i.rotation.z=-Se*(7800+n)/(t?43200:3600))}for(let t=0;t<5;t++){let i=a.batch(n=>{let r=n.at();r.box(0,0,0,1,.45,1,li),r.box(-.46,0,0,.36,.16,1.14,16716869,3),r.box(.55,0,0,.3,.16,1,10354431,2.1)});a.animations.push(n=>i.position.set(((n*(7+t)+41*t)%180-90)*(t%2?-1:1),14+t*2+.63*Math.sin(.7*n+t*4),-42-t*6))}}var Br=-2.85,n1=a=>((a+3)%32-6)*13;function r1(a){a.batch(i=>{let n=i.at(0,0,Br);for(let d of[-1,1]){n.box(0,7.46,d*1.38,320,.84,.32,li),n.box(0,7.22,d*1.55,320,.17,.09,2564149),n.box(0,7.78,d*1.56,320,.058,.09,4841450,.95),n.box(0,8,d*.81,320,.24,.15,pt);for(let s=-48;s<=48;s++)n.box(s*2,7.5,d*1.59,.11,.78,.08,pt)}n.box(0,7.56,0,320,.62,2.78,2567492);for(let d=-75;d<=75;d+=3)n.box(d,7.12,0,.23,.3,3.3,pt),n.box(d,6.96,0,.12,.02,2.38,8973055,1.05),Math.abs(d)<30&&n.lamp(d,6.55,0,4249599,7,1.05,2.3);for(let d of[-70,-50,-31,-15,-5.9,5.9,15,31,50,70]){let s=n.at(d,0,0);s.box(0,3.45,0,.95,6.9,1.5,6842232),s.wall(0,0,1.28,1.8);for(let o of[-1,1])s.rod([0,4.9,o*.48],[1.46*o,7,o*.48],.33,li,0,.43,5),s.box(o*.39,3.5,.77,.08,6.2,.15,pt),s.box(0,1.3,o*.78,.81,.12,.05,16751944,.6);s.box(0,.4,0,1.28,.8,1.8,3617101),s.box(0,6.81,0,3.6,.44,3.28,li),s.box(0,10.74,-1.42,.13,6,.14,pt),s.box(0,13.6,-.4,.14,.14,2.62,pt)}n.box(0,13.1,0,250,.044,.044,pt);let r=n.at(0,5.45,1.16);for(let d of[-3.1,3.1])r.box(d,.7,0,.07,1.85,.07,pt);r.box(0,0,0,8.15,.98,.16,pt);for(let d=0;d<3;d++)r.panel((d-1)*2.68,0,.09,2.58,.8,16777215,.94,["west","north","east"][d])}),a.batch(i=>{let n=i.at(-10,8.24,-.582);n.box(0,-.21,0,11.42,.34,1.45,li),n.box(0,-.47,0,11.42,.22,1.29,pt),n.box(0,-.28,.757,11.32,.092,.033,15354144,1.48),n.floor(0,-.033,-.49,11.41,.18,14981683,.84);for(let r=-5;r<=5;r++)n.box(r,-.18,.79,.099,.36,.09,pt),n.cyl(r,.481,.664,.031,.986,li),r%3===0&&n.box(r,.741,.64,.081,.092,.071,10086399,1.99);n.box(0,1,.674,10.1,.048,.059,li),n.box(.69,-.2,2.31,2.15,.33,3.49,li);for(let r=0;r<4;r++){n.box(.69,-.157,r*.721+1.13,2.23,.14,.15,16761227,.96);for(let d of[-1,1])n.cyl(.69+1.04*d,.46,r*.721+1.13,.035,1.04,li)}for(let r of[-1,1])n.box(.69+1.04*r,.978,2.2,.061,.073,2.86,li)});let e=a.batch(i=>{for(let n=-2;n<=2;n++){let r=i.at(n*11.9,8.12,0);r.box(0,1.38,0,11.52,2.62,2.34,5662594,.46),r.box(0,2.631,0,11.43,.106,2.55,2835293,.43);for(let d=-2;d<=2;d++)r.box(d*1.72,2.93,0,1.53,.2,1.49,li);r.box(0,.03,0,10,.42,1.91,pt),r.box(0,2.73,0,9,.31,1.8,li),r.box(-5.9,1.38,0,.38,2.35,1.92,pt);for(let d of[-1,1]){r.box(0,1.68,d*1.2,11.46,1.4,.11,pt),r.box(0,.61,d*1.2,11.52,.2,.07,16733226,1.16),r.box(0,.32,d*1.21,11.52,.046,.06,16761966,1.7);for(let s=-4;s<=4;s++){let o=s*1.21;r.box(o,1.68,d*1.27,1.11,1.02,.04,16767894,1.28),r.box(o,2.11,d*1.3,1.03,.06,.03,16773566,1.7);let c=r.at(o,0,d*1.303,d>0?0:Math.PI);if(c.box(0,1.32,.005,1.09,.26,.035,13734503,.71),c.box(.27,1.75,.014,.022,.87,.017,10841438,.82),c.box(0,1.135,.005,1.08,.066,.066,pt),c.box(0,.842,.012,1.11,.081,.032,2700869,.61),s===-2&&c.panel(0,2.425,.03,1.62,.41,16777215,1.75,"loop"),Math.abs(s)!==3&&n===0&&s!==0&&Math.abs(s)<4)for(let h=0;h<(Math.abs(s)===2?3:2);h++){let l=s===1&&h===0?.303:.534+Math.cos(s*2+h*9)*.176,f=c.at(Math.abs(s)===2?h*.335-.33:h*.48-.23,1.18+l,.033+h%2*.045);Ue(f,[[-l,.173,.032],[-.215,.193,.037],[-.164,.156,.044],[-.128,.094,.041],[-.103,.056,.029],[-.067,.062,.035],[-.039,.091,.046],[.063,.09,.038],[.107,.056,.02],[.12,0,0]],h?4995136:2567230,.72,10),s+h===0||s+h===-1?(Ue(f,[[.043,.109,.038],[.083,.096,.031],[.123,.053,.028],[.131,0,0]],pt,.59,12),f.rod([.089,.049,.023],[.147,-.163,.035],.048,pt,.54,.033)):h===1&&(f.rod([.082,-.195,.042],[.184,.259,.044],.032,2367541,.76,.021),f.rod([.184,.259,.044],[.169,.32,.041],.037,4272704,.76)),s===1&&h===0&&(f.rod([.093,-.174,.052],[.169,.049,.062],.027,pt,.74),f.rod([.169,.042,.062],[.186,.11,.062],.041,pt,.74))}else if(Math.abs(s)!==3&&n!==0&&(s+n)%3===0){c.box(0,1.711,.033,1.08,.943,.02,11704441,.79);for(let h=0;h<9;h++)c.box(0,2.093-h*.098,.046,1.07,.029,.013,pt,.59)}if(Math.abs(s)===3&&n===0&&d===1)c.panel(0,1.367,.071,1.132,2.426,16760169,.89),c.panel(0,1.32,.092,.984,2.15,3156276,.79),c.box(0,2.312,.103,.943,.146,.045,16768371,2.1),c.box(-.33,1.32,.133,.038,1.967,.04,16760668,1.3);else if(Math.abs(s)===3){c.box(0,1.36,.042,1.13,2.52,.075,2043970,.47),c.box(0,1.67,.102,1.01,1.19,.063,16759673,1.02),c.box(0,1.33,.15,.054,2.4,.06,pt,.59);for(let h of[-1,1])c.box(h*.523,1.35,.15,.025,2.24,.03,9229791,.87);c.panel(.27,.78,.144,.33,.115,16777215,.72,"cargo")}if(Math.abs(s)==3)for(let h of[-1,1])r.box(o+h*.57,1.32,d*1.32,.046,2.42,.04,2629942)}}if(n===2)for(let d of[-1,1])r.box(5.79,.78,d*.81,.14,.24,.48,11534335,3.5)}}),t=a.batch(i=>{let n=i.at(0,8.39,1.476);Ue(n,[[.92,.22,.086],[1.17,.197,.092],[1.32,.237,.11],[1.406,.135,.071],[1.45,.118,.074]],16759558,1.17,16,0),fa(n,"ren"),n.rod([0,.937,.105],[0,1.372,.098],.012,pt),n.rod([-.17,1.31,0],[-.284,1.107,.018],.082,16757265,1.34),n.rod([-.284,1.107,.018],[-.334,1.48,.021],.071,16756483,1.42,.049),n.rod([-.334,1.48,.021],[-.335,1.568,.022],.047,16758912,1.04);for(let r=-2;r<=2;r++)n.rod([-.334+r*.017,1.546,.016],[-.335+r*.029,1.662-.021*Math.abs(r),.016],.01,16302747,.99);n.rod([.17,1.32,0],[.27,.932,.078],.074,16755462,1.39),n.box(0,.92,.092,1.13,.096,.119,pt)});e.add(t),[-1,1].forEach(i=>{let n=a.batch(r=>{for(let d of[-1,1]){let s=r.at(d*3.63+i*.283,8.12,1.489);s.box(0,1.36,0,.551,2.496,.048,3756133,.58),s.box(0,1.687,.029,.394,1.049,.021,16767609,1.02),s.box(0,1.71,.047,.371,.042,.013,pt),s.box(-i*.224,1.34,.03,.027,2.392,.031,pt),s.box(i*.251,1.43,.03,.021,2.29,.034,14980675,.96),s.panel(0,1.01,.036,.326,.109,16777215,.73,"cargo"),s.box(0,.708,.034,.536,.114,.022,16733237,.93)}});e.add(n)}),a.batch(i=>{for(let n of[-1,1]){let r=i.at(-8,6.93,n*1.72+Br,n>0?0:Math.PI);r.box(0,0,0,10.5,.09,.13,2621387,2.45);for(let d of[-1,1])r.box(d*3.73,.45,.145,.19,.19,.165,4980674,3.14)}}),a.animations.push(i=>{t.position.y=.015*Math.cos(i*2.52),e.position.x=a.railX,e.position.z=Br,a.uni.train.value.copy(e.position)})}function Tn(a){return a<9?1.05*Math.max(0,(a-5)/4):Math.max(0,Math.min(1.05,(7-(a-11.45)/1.56)*.15))}var Bn=Array.from({length:7},(a,e)=>{let t=11.45+e*1.56,i=Tn(t);return{depth:t,y:i,seats:[-5.02,-4.14,-1.76,-.88,0,.88,1.76,4.14,5.02].map((n,r)=>({x:n,yaw:Math.atan2(n,23.6-t)*.8,tilt:Math.atan2(3.83-i-1.23,Math.hypot(23.6-t,n)),occupied:[9,12,13,25,32,38,39,49].includes(e*9+r)}))}});var Rr=Math.PI*.346,Ii=2*(4+Rr),Er=.216,Rn=18,En=1.365,io=["Salmon","Tuna","Tamago"],ao=[-2.46,-3.53,-4.6,-5.67],no=(a,e)=>a>0?e===2:e===1||e===3;function ro(a){let e=(a%Ii+Ii)%Ii;if(e<4)return{x:.346,z:-2.05-e,a:0};if(e<4+Rr){let i=(e-4)/.346;return{x:.346*Math.cos(i),z:-6.05-.346*Math.sin(i),a:i}}if(e<Ii-Rr)return{x:-.346,z:-6.05+e-4-Rr,a:Math.PI};let t=(e-Ii)/.346;return{x:.346*Math.cos(t),z:-2.05-.346*Math.sin(t),a:t}}var sh=(a,e)=>ro(a*Ii/Rn+e*Er),to=class{refill=new Float64Array(Rn);closest(e,t,i){let n;for(let r=0;r<Rn;r++){if(i<this.refill[r])continue;let d=sh(r,i),s=(t-d.z)*e;e*d.x<.346-.001||Math.abs(s)>.42||(!n||Math.abs(s)<Math.abs(n.offset))&&(n={slot:r,choice:r%3,offset:s})}return n}take(e,t){let i=(e*Ii/Rn+t*Er)%Ii;this.refill[e]=t+(4+Rr*.5-i+Ii)%Ii/Er}};var d1=[-.44,25.65],s1=[-8.77,-13.5],o1=[-8.7,-5.06],R0=62/9,Vt={cinema:{title:"Lumen Cinema",jp:"\u30EB\u30FC\u30E1\u30F3",sign:"CINEMA",side:1,z:1+1.5*R0,width:2*R0,door:2.34,depth:24.4,color:16756064,entry:31},tech:{title:"Kite Electric",jp:"\u30AB\u30A4\u30C8\u96FB\u6A5F",sign:"ELECTRIC",side:-1,z:1+2*R0,width:R0,door:0,depth:8.35,color:7202303,entry:31},belt:{title:"Uzu Sushi",jp:"\u56DE\u8EE2\u5BFF\u53F8 \u6E26",sign:"KAITEN SUSHI",side:1,z:5.875,width:5.75,door:.47,depth:8.35,color:16752215},jazz:{title:"Aoi Jazz",jp:"\u30A2\u30AA\u30A4",sign:"LIVE JAZZ",side:-1,z:5.875,width:5.75,door:0,depth:8.35,color:15238806},sushi:{title:"Sora Sushi",jp:"\u7A7A\u5BFF\u53F8",sign:"SUSHI",side:1,z:17.375,width:5.75,door:1.24,depth:8.35,color:16738608},cafe:{title:"Caf\xE9 Midori",jp:"\u73C8\u7432 \u30DF\u30C9\u30EA",sign:"COFFEE",side:-1,z:17.375,width:5.75,door:.16,depth:8.35,color:6619121},arcade:{title:"Orbit Arcade",jp:"\u30B2\u30FC\u30E0\u30BB\u30F3\u30BF\u30FC",sign:"ARCADE",side:-1,z:11.625,width:5.75,door:0,depth:8.35,color:16728954},shop:{title:"Hana Mart",jp:"\u30CF\u30CA\u30DE\u30FC\u30C8",sign:"OPEN 24 H",side:1,z:-11.25,width:6.5,door:0,depth:8.55,color:8321463},tide:{title:"Tide Room",jp:"\u6C34\u306E\u5EAD",sign:"AQUARIUM",side:-1,z:-17.75,width:6.5,door:.62,depth:8.55,color:4703999},laundry:{title:"Moon Laundry",jp:"\u30B3\u30A4\u30F3\u30E9\u30F3\u30C9\u30EA\u30FC",sign:"LAUNDRY",side:1,z:-17.75,width:6.5,door:0,depth:8.55,color:16760168}},Xi=Object.keys(Vt),l0=a=>{let e=Vt[a];return"entry"in e?e.entry:5.6};function so(a,e,t){let i=Vt[a];return[i.side*(l0(a)-t),i.z+i.side*e]}function qt([a,e]){return Xi.find(t=>{let i=Vt[t];return Math.abs(e-i.z)<i.width/2&&a*i.side>l0(t)-.02&&a*i.side<l0(t)+.05+i.depth})}function Ur(a,e){if(e)return"Roof garden";let t=qt(a);if(t)return Vt[t].title;let[i,n]=a;return n<-21.2?"Tokyo Pier":n>26.2?"South Gate":n>-7.8&&n<2.85?"Loop Line":i<-17.8?"Silver Street":i>17.8?"Glass Lane":n>0?"Nagi Market":"Tide Crossing"}var oh=[[-5.6,14.4],[5.6,23.8],[18,11.7],[-18,12.6],[30,-10],[-30,4]],oo=[[-23.4,4.84],[12.6,-28.56],[3.14,30.51],so("laundry",-1.46,-6.03),[-30.051,29.78]],Ja=[];function c1(a,e,t){let i=e?void 0:qt(a),n,r=100;for(let d of Ja){if(!!d.roof!==e||d.room!==i)continue;let s=xi(a,d.p);if(s>d.reach)continue;let o=((a[0]-d.p[0])*Math.sin(t)+(a[1]-d.p[1])*Math.cos(t))/Math.max(.01,s);if(d.kind==="listen"?o<0:o<-.43&&s>.82)continue;let c=s-.56*o-(d.kind==="cat"&&o>.83?.58:0);c<r&&(r=c,n=d)}return n}function yt(a,e,t,i,n,r,d,s=0,o=1.25,c=0){let h=so(a,i,n),l={p:h,room:a,kind:e,label:t,reach:r,index:c};return d!==void 0&&(l.seat=[h[0],o,h[1],d-Vt[a].side*Math.PI/2,s]),Ja.push(l),l}for(let a of[-1,1])for(let[e,t]of ao.entries())no(a,e)||yt("belt","belt","Sit by the conveyor",a*En,t,1.46,a*Math.PI/2,-.378,1.406,a);for(let a of[-1,1])yt("jazz","sit","Listen to the trio",a*1.39,-3.21,1.36,a*.39,.051,1.189);yt("jazz","sit","Listen to the trio",-.168,-3.84,1.285,-.048,.082,1.199);var OI=yt("cinema","popcorn","Get popcorn",2.06,-3.07,2.06);for(let{depth:a,y:e,seats:t}of Bn)for(let i of t)i.occupied||yt("cinema","sit","Watch the film",i.x,-a,1.27,i.yaw,i.tilt,1.245+e);var h1=[-2,-1,0,1,2].map(a=>yt("tech","listen","Try the headphones",2.61,-3.446+a*1.03,1.41)),qI=yt("tech","drone","Try the drone",0,-4.23,2.14),GI=yt("sushi","sushi","Sit at the sushi counter",.11,-3.65,1.73,Math.PI/2,-.364,1.372);yt("sushi","sushi","Sit at the sushi counter",.11,-2.76,1.61,Math.PI/2,-.364,1.372);yt("sushi","sushi","Sit at the sushi counter",.11,-6.32,1.62,Math.PI/2,-.364,1.372);var zI=yt("cafe","cafe","Take the window seat",-1.39,-1.26,1.55,Math.PI,-.32,1.24);for(let a of[-1,0,1])yt("cafe","cafe","Sit at the bar",.24,-4.76+a*1.57,1.33,-Math.PI/2,-.314,1.402,1);var WI=yt("cafe","music","Change the record",-1.57,-6.99,1.96),l1=Array.from({length:12},(a,e)=>{let t=e<6?-1:1,i=e%6,n=(t<0?1.65:1.31)+i*1.2,r=(i+1)%2,d=i===(t<0?3:4);return d||yt("arcade","game",r?"Play Moon Dive":"Play Night Drive",1.49*t,-n,1.72,-t*Math.PI/2,0,1.43,r),{side:t,d:n,game:r,occupied:d}}),eH=yt("shop","snack","Pick a snack",2.19,-4.72,1.87);yt("shop","drink","Choose a cold drink",-2.11,-2.06,1.67);yt("shop","snack","Pick a snack",.18,-2.92,1.35);var tH=yt("tide","sit","Sit by the glass",.14,-4.1,1.84,0,.025,1.14),iH=yt("laundry","dryer","Start a wash",-2.38,-1.01,1.75);for(let a=1;a<6;a++)yt("laundry","dryer","Start a wash",-2.22,-1.01-a*1.243,1.51);yt("laundry","sit","Take a seat",2.35,-3.36,1.68,1.67,-.09,1.18);var mb={kind:"ramen",label:"Sit for ramen",p:[8.7,-6.47],seat:[8.7,1.39,-6.42,0,-.5],reach:2.06},Db={kind:"dango",label:"Pick a skewer",p:[-8.69,1.46],reach:1.98};Ja.push(mb,Db,{kind:"lift",label:"Ride to the roof",p:[-8.7,-7.52],reach:2.32},{kind:"lift",label:"Ride to the street",p:[-8.7,-10.87],roof:!0,reach:2.3},{kind:"sit",label:"Rest in the garden",p:[-12.85,-19.12],seat:[-12.85,17.26,-19.04,-.11,.19],reach:2.21,roof:!0},{kind:"weather",label:"Switch weather",p:[-15.81,-17.86],reach:2,roof:!0});for(let[a,e]of oh)Ja.push({kind:"drink",label:"Get a drink",p:[a-Math.sign(a)*1.04,e],reach:1.85});for(let[a,e]of oo.entries())Ja.push({kind:"cat",label:"Pet the cat",room:qt(e),p:e,index:a,reach:1.7});for(let a of[-1,1])Ja.push({kind:"sit",label:"Shelter from the rain",p:[a*30.08,28.23],reach:1.55,seat:[a*30.08,1.185,28.23,a*1.133,.096]});for(let a of[-24,-18,-12,-6,6,12,18,24])Ja.push({kind:"sit",label:"Watch the bay",p:[a,-28.12],seat:[a-.29,1.16,-28.29,Math.atan2(a,44),.27],reach:1.95});var f1=()=>({roof:!1,snow:!1,vinyl:!0,wash:-100,pet:-1,catAt:-100}),co={dango:["Hanami dango","Mitarashi dango"],popcorn:["Sea salt","Caramel"],sushi:["Chef\u2019s selection","Salmon","Tuna"],cafe:["House blend","Matcha latte","Cream soda"],ramen:["Shoyu","Miso"],snack:["Tuna onigiri","Egg sandwich","Melon pan"],drink:["Peach soda","Milk coffee","Green tea"]},ch=a=>a.kind==="drink"||a.kind==="cafe";function ho(a){return a.spot.kind==="belt"?a.served===void 0?void 0:io[a.choice]:co[a.spot.kind]?.[a.choice]}var V0=a=>a.spot.kind==="dango"||a.spot.kind==="drink"||a.spot.kind==="snack"||a.spot.kind==="popcorn",Un=a=>a.spot.kind==="belt"||a.spot.kind==="snack"?2:3;function ua(a,e,t,i,n,r,d=!1,s=-.51,o=d?16:10){let[c,h,l,f]=ci[e],u=(m,b)=>{let p=b?i:t,D=(m/o-.5)*(d?Se:3.24);return a.point(Math.sin(D)*p,n+(b?r:0),Math.cos(D)*p)};for(let m=0;m<o;m++)a.b.quad(u(m,!1),u(m+1,!1),u(m+1,!0),u(m,!0),16777215,s,[c+(l-c)*m/o,h,c+(l-c)*(m+1)/o,f])}var lo=4867673,Z0=1644327,Pb=14564147;function Qi(a,e,t,i,n,r){a.cyl(e,t+n*1.9,i,.018,n*1.36,Z0,0,5),a.cyl(e,t,i,n,n*1.91,r,1.86,14);for(let d of[-1,1])a.cyl(e,t+d*1.12*n,i,n*(d>0?1:.67),n*.34,r,1.41,14,n*(d>0?.67:1)),a.cyl(e,t+d*1.36*n,i,n*.54,n*.16,Z0,0,10);for(let d=-3;d<=3;d++)a.cyl(e,t+d*n*.26,i,n*1.01,.015,9904434,.78,14);a.lamp(e,t,i,r,3.66,2.1,2.66)}function u1(a,e=Pb){a.box(0,1,.34,1.21,2,.7,e),a.wall(0,.434,1.21,.895),a.box(0,1.39,.71,1.13,1.16,.08,Z0),a.panel(0,1.39,.751,1.05,1.091,10204089,.64);for(let t=0;t<3;t++){let i=a.at(0,.956+.348*t,.812);i.box(0,-.052,0,1.081,.099,.148,Z0),i.box(0,-.005,0,1.079,.013,.151,14679295,1.52),i.box(0,.237,0,1.079,.013,.127,12774143,1.58);for(let n=0;n<8;n++){let r=i.at((n-3.5)*.131,0,0),d=(t+Math.floor(n/3))%3;ua(r,["can0","can1","can2"][d],.047,.047,.01,.201,!0,1.05),r.cyl(0,.208,0,.046,.012,12504281,-.54,10),r.rod([0,-.057,.072],[0,-.057,.09],.025,lo,-.65,.019,10,!0),r.box(0,-.056,.091,.027,.01,.01,t===2?16745790:4905215,1.92)}}for(let t of[-1,1])a.at(t*.609,1.21,.341,t*Math.PI/2).panel(0,0,0,.663,1.44,16777215,-.19,"sticker");a.box(0,.26,.73,.92,.27,.056,Z0),a.box(0,.31,.77,.8,.043,.085,lo),a.box(.29,.61,.71,.52,.29,.084,Z0),a.box(.23,.63,.76,.22,.035,.04,16738102,1.24),a.box(.46,.61,.77,.066,.17,.06,8454143,1.43),a.box(-.28,.66,.72,.43,.076,.063,16777181,.83),a.lamp(0,1.24,1.03,5234175,4.56,1.86,2.25)}function Gt(a,e=1){let t=Ve(1+Math.floor(a.x*97+a.z*831)),i=e;a.cyl(0,.21*i,0,.18*i,.42*i,10377030,0,24,.25*i),a.cyl(0,.4*i,0,.268*i,.054*i,9002056,0,24),a.cyl(0,.428*i,0,.232*i,.008*i,2693159,0,22);for(let n=0;n<32;n++){let r=a.at(0,0,0,2.4*n+.43*t()),d=(.28+t()*.71)*i,s=(.11+t()*.37)*i,o=Ji([5148762,4357214,7639600,5020522],t()),c=(h,l)=>{let f=h/6;return r.point(i*l*.068*Math.sin(f*Math.PI),.416*i+d*(f-.41*f**5*s/i)+.015*Math.abs(l),s*f*f+.09*i)};for(let h=0;h<6;h++)for(let l of[-1,1])a.b.quad(c(h,0),c(h,l),c(h+1,l),c(h+1,0),l===1?o:3766616,-.14)}e>.84&&a.wall(0,0,.42*i,.42*i)}function p1(a){for(let t of[-1,1]){let i=.59*t;a.loop(i,.344,0,.332,.026,Z0),a.loop(i,.344,0,.297,.012,11380394);for(let n=0;n<6;n++){let r=Math.cos(n*Se/12)*.31,d=Math.sin(n*Se/12)*.31;a.rod([i-r,.344-d,0],[i+r,.344+d,0],.005,lo)}}let e=(t,i,n,r,d=9804720)=>a.rod([t,i,0],[n,r,0],.026,d);e(.59,.34,.4,1.11),e(-.59,.34,-.07,.32),e(-.59,.34,-.26,.85),e(-.07,.32,-.31,1),e(-.07,.32,.46,.8),e(-.22,.8,.46,.8),a.box(-.31,1,0,.27,.07,.18,Z0),a.box(.4,1.11,0,.07,.04,.5,Z0),a.box(.66,.9,0,.32,.24,.31,lo),a.wall(0,0,1.56,.32)}var at=Math.PI,Ye=at/2,K=1118234,ae=11698501,bt=9982507,De=16777215,Me=5464171,ke=16770493;function Xt(a,e,t,i,n,r,d="oak",s=.063){a.box(e,t-s/2,i,n,s,r,d==="oak"?bt:K),a.top(e,t+.001,i,n,r,d),a.panel(e,t-s/2,i+r/2+.001,n,s,16176559,-.67,d)}function Qt(a,e,t,i,n,r,d=bt,s=Math.round(n/.083)){a.box(e,t,i,n,r,.046,K);for(let o=0;o<s;o++)a.box(e+n*((o+.5)/s-.5),t,i+.032,n/s*.64,r,.07,d)}function xa(a,e=.64,t=9974309){a.wall(0,0,.34,.34),a.shade(0,.037,0,.99,.99,.72),a.cyl(0,.028,0,.225,.036,K,0,28,.177),a.cyl(0,e*.46,0,.047,e*.84,Me,0,16),a.cyl(0,e*.35,0,.143,.026,ae,0,22),a.cyl(0,e-.078,0,.141,.065,K,0,24,.207),a.cyl(0,e-.031,0,.199,.055,t,0,32,.191),a.cyl(0,e-.007,0,.19,.019,t,0,32,.174)}function Xa(a,e,t=6498599){a.wall(0,0,e,.69),a.shade(0,.038,.11,e*1.31,1.21,.87),a.box(0,.2,0,e,.36,.66,K),a.box(0,.67,-.32,e,.79,.17,t);let i=Math.ceil(e/.65);for(let n=0;n<i;n++){let r=e*((n+.5)/i-.5);a.box(r,.42,.03,e/i-.016,.13,.63,t),a.box(r,.768,-.225,e/i-.014,.54,.096,t);for(let d=0;d<5;d++)a.cyl(r+(d-2)*e/i*.18,.765,-.18,.022,.511,t,0,8)}a.box(0,.98,-.19,e,.027,.07,ae)}function w0(a,e,t,i=2.14,n=16756056,r=.19){a.cyl(e,(i+3.57)/2,t,.009,3.57-i,K),a.cyl(e,i+.14,t,r*.53,.19,ae,0,22,.31*r),a.cyl(e,i+.07,t,r,.16,K,0,28,.44*r),a.cyl(e,i-.006,t,r*.89,.018,n,2.17,32),a.cyl(e,i-.044,t,r*.52,.071,ke,1.88,24,.65*r),a.lamp(e,i-.14,t,n,2.5,1.39,.98)}function m1(a,e,t,i,n,r,d,s=-.73){a.box(e,t,i-.044,n+.09,r+.09,.093,K),a.panel(e,t,i+.006,n,r,De,s,d);for(let o of[-1,1])a.box(e+n*o/2,t,i,.046,r+.05,.078,bt),a.box(e,t+r*o/2,i,n+.1,.048,.092,bt)}function K0(a,e,t,i,n=5601160){let r=new we({transparent:!0,depthWrite:!1,side:Ct,uniforms:{time:a.uni.time,snow:a.uni.snow,glassTint:{value:new et(n)},size:{value:new Ke(t,i)}},vertexShader:`varying vec2 st;varying vec3 pos;
   void main(){st=uv;vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 st;varying vec3 pos;
   uniform float time,snow;uniform vec3 glassTint;uniform vec2 size;
   vec2 random(vec2 p){
     vec3 a=fract(vec3(p.xyx)*vec3(.147,.116,.173));a+=dot(a,a.yzx+17.23);
     return fract((a.xx+a.yz)*a.zy);
   }
   vec2 beads(vec2 p, float phase, float dy){
     vec2 cell=floor(p),r=random(cell);
     vec2 q=fract(p)-.17-.66*r;
     q.y*=1.15;
     float d=length(q);
     float edge=max(.017, dy*.54);
     float drop=1.-smoothstep(.063-edge,.1+edge,d);
     float rim=smoothstep(.012,.065,d);
     return vec2(drop,drop*rim*(.45+.5*q.y/.1))*smoothstep(.31,.59,fract(r.y*15.+phase));
   }
   void main(){
     vec2 p=st*size;
     float distanceToCamera=length(pos-cameraPosition);
     // Evaluate derivatives outside the distance branch. Glazing still
     // catches the light at distance, but individual beads have faded out.
     float dy=fwidth(p.y);
     vec2 rain=vec2(0.);
     if(distanceToCamera<4. && snow<.999){
       float run=fract(sin(floor(p.x*21.))*4234.971);
       float u=time*.185+run*13.;
       rain=beads(p*vec2(34.,24.),.61,24.*dy)+beads(p*vec2(21.,8.)+vec2(0.,u+.25*sin(u*3.)),.5,8.*dy);
       rain*=(1.-smoothstep(1.,4.,distanceToCamera))*(1.-snow);
     }
     float edge=1.-smoothstep(.0,.095,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
     gl_FragColor=vec4(glassTint+.073+vec3(.39,.61,.69)*rain.y,.052+.083*edge+rain.x*.45);
   }`}),d=new st(new Ai(t,i),r);return d.position.set(e.x,e.y,e.z),d.rotation.y=e.a,a.scene.add(d),d}function D1(a,e,t){let i=Vt[e],{width:n,depth:r,color:d,door:s}=i,o=e==="sushi",c=o||e==="belt"||e==="jazz"||e==="cafe",h=e==="arcade",l=e==="laundry"||e==="shop"||e==="tech",f=e==="tide",u=c?5318429:l?3426646:1645356,m=c?"walnut":h?"road":"azulejo";for(let $=0;$<2;$++)for(let I=0;I<3;I++)t.top(($-.5)*n/2,.035,-(I+.5)*r/3,n/2+.004,r/3+.004,m,h?5392743:l?10468802:De);t.box(0,3.54,-r*.5,n,.14,r+.2,u),t.box(0,1.85,-r,n,3.7,.13,u),t.wall(0,-r,n,.14);for(let $ of[-1,1]){let I=t.at($*(n*.5-.06),0,-r*.5,-$*Ye);I.box(0,1.79,0,r,3.58,.103,u),I.wall(0,0,r,.102);for(let L=0;L<3;L++)I.panel((L-1)*r/3,1.75,.055,r/3,3.45,c?11443602:8945050,-.76,c?"walnut":l?"azulejo":"road");I.box(0,.168,.078,r,.26,.11,K),I.box(0,3.18,.114,r,.14,.21,K),I.box(0,3.096,.173,r,.022,.06,c?16751688:d,1.77);for(let L=0;L<4;L++)I.box((L-1.5)*r/4,1.74,.081,.062,3.5,.092,u)}for(let $=0;$<7;$++){let I=-r/7*($+.5);t.box(0,3.39,I,n,.18,.137,K),c||t.cyl(1.81,3.32,I,.037,.177,ae),(h||l||f)&&$%2===0&&(t.box(0,3.24,I,n-.48,.07,.22,Me),t.box(0,3.19,I,n-.66,.038,.14,h&&$%4?4378623:l?14351103:d,1.73),t.lamp(0,2.89,I,h&&$%4?4603134:l?15137023:d,4.22,l?2.2:1.24))}if(!c)for(let $=0;$<4;$++)t.rod([-1.62+$*.13,3.23,0],[-1.62+$*.13,3.23,-r],.045,Me,0,.045,9);t.box(0,3.25,0,n,1.56,.18,u),t.box(0,3.96,.12,n,.47,.59,Me),t.box(0,3.93,.56,n,.115,1.26,K),t.box(0,2.59,.41,n,.14,.93,u),t.box(0,2.485,.43,n-.3,.032,.07,d,1.81),t.box(0,3.27,.21,n-.34,1.125,.36,K),t.panel(0,3.27,.394,n-.49,1.108,De,1.45,`front${e}`),t.lamp(0,2.54,.72,d,5.86,1.65,2.32);let b=.95;for(let $ of[-1,1]){let I=s+$*b,L=Math.abs($*n/2-I),M=I+$*L/2;t.wall(M,0,L,.18),t.box(M,.26,0,L,.51,.18,u),t.box(M,.535,0,L,.047,.24,ae),t.box(M,2.24,0,L,.063,.16,u),L>.05&&K0(a,t.at(M,1.47,0),L,1.96);for(let A=0;A<=(e==="cafe"&&$<0?1:Math.ceil(L/1.56));A++)t.box(I+$*A*L/(e==="cafe"&&$<0?1:Math.ceil(L/1.56)),1.25,.025,.078,2.5,.175,u);if(t.box(I,1.27,.14,.034,2.45,.043,d,1.12),!o&&e!=="belt"){let A=a.batch(R=>{let E=R.at();for(let C of[-1,1])E.box(C*.456,1.23,0,.036,2.46,.055,K);for(let C of[.12,2.399])E.box(0,C,0,.923,.094,.065,u);E.box(0,.89,0,.934,.036,.026,d,.87),E.box(-$*.354,1.13,.045,.032,.397,.048,ae)}),P=K0(a,t.at(0,0,0),b,2.4);A.add(P),P.position.set(0,1.24,0),P.rotation.y=0,A.rotation.y=t.a;let H=.16;a.animations.push((R,E)=>{let C=a.camera.position,g=Math.hypot(C.x-t.x,C.z-t.z-i.side*s),S=ge((3.04-g)*.59)*ge((1.49-Math.abs(C.z-t.z-i.side*s))*2.1);H+=(S-H)*(1-Math.exp(-E*11)),A.position.set(...t.point(s+$*(.475+.94*H),0,-.14))})}(o||e==="belt")&&Qi(t,$*(n/2-.47),1.81,.59,.256,$<0?16751153:16740136),c&&Qt(t,$*(n/2-.15),1.3,.095,.3,2.46)}t.box(s,.046,.06,b*2,.047,.43,Me),t.top(s,.074,.356,1.87,.56,"road",6640989);let p=s>0?-1:1,D=t.at(s+p*1.32,2.09,.239);D.panel(0,0,0,.71,.21,De,1.57,"open");for(let $ of[-1,1])D.cyl($*.236,.217,0,.007,.25,Me);if(o){for(let $=-2;$<=2;$++){let I=s+$*.387;t.panel(I,2.272,.117,.374,.468,De,.97,Math.abs($)===2?"drape3":$===0?"drape1":$<0?"drape0":"drape2"),t.box(I,2.053,.115,.373,.017,.023,10103579)}t.rod([s-1.1,2.486,.12],[s+1.1,2.486,.12],.023,bt)}if(h||f)for(let $=0;$<3;$++){let I=t.at(0,0,-1-$*2.66);for(let L of[-1,1])I.box(L*(n*.5-.26),1.65,0,.053,3.19,.076,f?3316479:$%2?16720749:3433979,1.95)}}var hh=15196890,fo=1389638,$b=2559244;function f0(a){a.shade(0,.0015,0,.192,.158,.42),a.cyl(0,.054,0,.04,.108,5797765,-.37,32,.049);for(let e of[.02,.028,.036,.044,.052,.089,.101])a.cyl(0,e,0,.042+.084*e,.003,9744776,-.43,30);a.cyl(0,.109,0,.043,.003,7954458,-.37,32)}function pa(a,e=fo){a.shade(0,1e-4,0,.474,.406,.64),a.cyl(0,.009,0,.133,.012,e,-.38,44),a.cyl(0,.02,0,.134,.016,hh,-.42,44,.158),a.cyl(0,.029,0,.151,.002,e,-.44,44),a.cyl(0,.031,0,.147,.003,De,-.44,44)}var Cr=[14244132,2444664,11764268];function Cn(a,e){a.shade(0,2e-4,0,.195,.119,.45);let t=Ve(42+e),i=e===0,n=[16742204,14626869,16369205][e];Ue(a,[[0,.042,.022],[.011,.052,.026],[.026,.052,.024],[.036,.044,.022],[.039,.017,.009]],16775394,-.39,20,.052);for(let s=0;s<82;s++){let o=s*Se/82;a.cyl(Math.sin(o)*.049,.008+t()*.019,Math.cos(o)*.024,.0035,.006+s%3*.001,s%3?16775399:14670531,-.41,5)}let r=(s,o)=>.052-.018*(s/.068)**4-.007*(o/.029)**2+.001*Math.cos(170*s)+7e-4*Math.sin(o*88+s*74),d=(s,o)=>a.point(s,r(s,o),o);for(let s=0;s<18;s++)for(let o=0;o<8;o++){let c=s*.0075-.0675,h=o*.007-.028,l=c+.0075,f=h+.007;if(a.b.quad(d(c,h),d(l,h),d(l,f),d(c,f),n,-.58),o===0||o===7){let u=o===0?h:f;a.b.quad(a.point(c,r(c,u)-.013,u),a.point(l,r(l,u)-.013,u),d(l,u),d(c,u),i?15423013:n,-.5)}}for(let s of[-1,1])a.box(s*.067,.024,0,.001,.012,.055,n,-.4);if(e===2)a.box(0,.028,0,.019,.058,.058,1383704,-.46);else for(let s=-3;s<=3;s++)for(let o=-4;o<4;o++){let c=h=>{let l=h*.00685,f=s*.016+.37*l+.002*Math.cos(l*80+s);return[f,r(f,l)+7e-4,l]};a.rod(c(o),c(o+1),i?.00142:65e-5,i?16765075:16743538,.93,96e-5,5)}}function Ab(a,e){a.shade(0,.001,0,.425,.414,.77),a.cyl(0,.021,0,.079,.041,2101520,-.35,42),Ue(a,[[.022,.076,.076],[.035,.097,.097],[.068,.125,.125],[.114,.145,.145],[.122,.15,.15],[.127,.146,.146],[.12,.14,.14],[.09,.131,.131]],4003617,-.44,48),a.cyl(0,.126,0,.147,.004,12667685,-.43,46),a.cyl(0,.124,0,.143,.01,e?9647635:10245150,-.5,46);let t=Ve(73);for(let i=0;i<18;i++)for(let n=0;n<14;n++){let r=d=>[.1*Math.sin(d*.31+i*.73),.129+.002*Math.sin(i+d),.075*Math.cos(i*1.07+d*.63)];a.rod(r(n),r(n+1),.0025,16764008,-.51,.0027,6)}for(let i of[-1,1])a.cyl(.05*i,.14,-.054,.046,.01,16768954,-.41,25),a.cyl(.049*i,.147,-.054,.024,.006,16745221,.88,25),a.cyl(.077*i,.141,.032,.036,.011,13928033,-.41,27),a.cyl(.078*i,.147,.032,.03,.004,9521462,-.41,24);for(let i=0;i<34;i++)a.cyl(.055*t()-.03,.142+t()*.005,.046+t()*.027,.005,.009,i%2?5608249:9813073,-.42,8)}function Lb(a,e){if(e===2){a.cyl(0,.097,0,.047,.19,4638616,-.49,32,.059),a.cyl(0,.204,0,.055,.032,De,-.42,30,.042),a.cyl(0,.224,0,.042,.018,ke,-.39,28,.028),a.cyl(.015,.242,0,.013,.018,16003641,.88,18),a.rod([-.036,.17,-.015],[-.074,.295,-.019],.004,ke,-.39);return}a.cyl(0,.008,0,.046,.016,1456963,-.34,32),a.cyl(0,.063,0,.043,.106,hh,-.45,36,.068),a.cyl(0,.111,0,.069,.009,fo,-.39,36),a.cyl(0,.114,0,.065,.006,ke,.91,36),a.cyl(0,.117,0,.061,.002,e?7705931:11626033,-.42,32),a.loop(.08,.067,0,.036,.01,hh,-.46,20);let[t,i,n,r]=e?ci.foam1:ci.foam0;for(let d=0;d<42;d++){let s=(d+.5)*Se/42,o=h=>a.point(Math.cos(h)*.06,.118,Math.sin(h)*.06),c=a.b.uv.length;a.b.quad(a.point(0,.118,0),o(s-Se/84),o(s+Se/84),a.point(0,.118,0),De,.86);for(let[h,l]of[NaN,s-Se/84,s+Se/84,NaN].entries())a.b.uv[c+h*2]=.5*(n+t)+.5*(n-t)*(Math.cos(l)||0),a.b.uv[c+h*2+1]=.5*(i+r)-.5*(r-i)*(Math.sin(l)||0)}}function lh(a,e,t=!0){if(e===0){Ue(a,[[-.041,.059,.03],[-.038,.077,.034],[-.027,.083,.035],[.076,.021,.034],[.091,.011,.028],[.094,0,0]],16774875,-.38,28,.047);let i=Ve(14);for(let n=0;n<(t?320:0);n++){let r=i()*.106-.02,d=(i()-.5)*(.155-1.12*(r+.02)),s=.034*Math.sqrt(Math.max(0,1-(d/(.079-.56*(r+.02)))**2));a.cyl(d,r,s,.0038,.008*i()+.003,n%4?16050891:16776946,-.41,6)}a.box(0,-.008,0,.062,.069,.077,729115,-.45),a.panel(0,.017,.04,.043,.037,De,.84,"tag")}else if(e===1)for(let i=0;i<5;i++){let n=(i-2.5)*.018,r=(o,c,h)=>a.point(o,c,n+h),d=i%2?16758570:ke,s=[[-.085,-.052],[.085,-.052],[-.085,.091]];for(let o=0;o<3;o++){let[c,h]=s[o],[l,f]=s[(o+1)%3];a.b.quad(r(c,h,0),r(c,h,.018),r(l,f,.018),r(l,f,0),d,-.42)}for(let o of[0,.018])a.b.quad(r(-.085,-.052,o),r(.085,-.052,o),r(-.085,.091,o),r(-.085,.091,o),d,-.46)}else{Ue(a,[[-.038,.063,.065],[0,.092,.091],[.028,.081,.08],[.045,.061,.06],[.053,0,0]],14851917,-.43,28,.031);for(let i=-3;i<4;i++)for(let n=-3;n<4;n++)i*i+n*n<13&&a.cyl(i*.022,.047-.0027*(i*i+n*n),n*.022,.015,.014,15971689,-.48,7,.013)}}function Ib(a,e){let t=[16733807,11428647,6525780][e];a.cyl(0,.09,0,.043,.18,11122881,-.39,40),a.cyl(0,.09,0,.044,.166,t,-.51,40);for(let i of[.004,.176])a.cyl(0,i,0,.045,.006,12833753,-.48,32);a.cyl(.009,.182,0,.009,.004,K,0,16),ua(a,["can0","can1","can2"][e],.0442,.0442,.007,.166,!0,-.57,56),a.cyl(0,.179,0,.039,.003,Me,-.55,44),a.cyl(0,.182,.018,.011,.003,K,-.5,28),a.rod([0,.185,-.012],[0,.185,.006],.006,12829629,-.5,.009,10,!0)}function Hb(a){for(let e of[-1,1])a.rod([0,.038,.022*e],[.258,.143,.051*e+.069],.0026,16637105,-.53,.0054,9,!0),a.rod([.191,.116,.042*e+.051],[.289,.156,.056*e+.077],.0057,3545625,-.54,.006,9,!0)}function Mb(a){let r=(h,l,f,u,m=2368821)=>{a.rod(h,l,f,m,-.37,u,14,!0)},d=(h,l,f=2368821)=>{Ue(a.at(...h),Array.from({length:9},(u,m)=>{let b=(m/8-.5)*at,p=l*Math.cos(b);return[l*Math.sin(b),p,p]}),f,-.37,14)},s=[.084,.018,.014],o=[.062,.054,-.003];r([.27,-.193,.18],s,.091,.032,1582394);for(let h=0;h<8;h++){let l=f=>[.092+.004*f,.009-.004*f,.021+.0036*f];r(l(h),l(h+1),.042,.044,h===6?10768946:1184802)}r(s,o,.035,.032),d(s,.035),Ue(a.at(.061,.053,-.009),[[-.047,.014,.021],[-.035,.021,.032],[-.017,.023,.042],[.022,.02,.046],[.039,.015,.037],[.042,0,0]],2368821,-.4,18);for(let h=0;h<4;h++){let l=.085-h*.0215,f=.0105-h*46e-5,u=[[.06,l,-.012],[.032,l+.002,-.047],[0,l,-.056],[-.032+h*.004,l-.005,-.045],[-.052+h*.004,l-.012,-.021]];for(let m=1;m<u.length;m++)r(u[m-1],u[m],f,f,1184802),d(u[m],f,1184802)}let c=[[.066,.039,.016],[.047,.051,.038],[.021,.062,.052],[-.008,.067,.055]];for(let h=1;h<c.length;h++)r(c[h-1],c[h],.021-.002*h,.019-.002*h),d(c[h],.019-.002*h);r([.015,.074,.056],[.035,.068,.049],.0012,.0012,5394532),r([.016,.073,.057],[.009,.074,.058],.0013,.0013,5394532),r([.058,.053,.043],[.037,.056,.058],.001,.001,5394532),r([.06,.04,.048],[.039,.05,.058],82e-5,82e-5,5394532)}function fh(a,e,t=0,i=!0){a.cyl(0,-.021,0,.00279,.247,15643237,-.39,8);for(let n=0;n<3-t;n++){let r=a.at(0,-.027+.056*n,0,n*.55);Ue(r,[[-.029,.002,.002],[-.024,.021,.02],[-.01,.03,.029],[.008,.031,.031],[.024,.02,.021],[.029,.002,.003]],e?13989154:[9946206,16773594,16553885][n],-.49,i?15:8,.017),e&&i&&(r.cyl(0,.001,0,.031,.012,10172433,-.38,16,.0316),r.cyl(.01,.017,.022,.004,.009,ke,.9,8,.002))}}function Sr(a,e=!1,t=!0){let i=e?8335648:12329266,n=(r,d)=>a.point(Math.cos(r*Se/32)*(.057+.153*d),d,Math.sin(r*Se/32)*(.057+.153*d));for(let r=0;r<32;r++)a.b.quad(n(r,0),n(r+1,0),n(r+1,.146),n(r,.146),r%2?16770244:i,-.41);a.cyl(0,.146,0,.081,.005,ke,-.4,32),a.cyl(0,.003,0,.059,.006,ke,-.4,32),a.cyl(0,.079,0,.069,.043,i,-.39,32,.074),a.panel(0,.08,.074,.096,.029,De,1.04,"pop"),t&&P1(a,e)}function P1(a,e){let t=Ve(3490);for(let i=0;i<62;i++){let n=i*2.4,r=Math.sqrt((i+.1)/62),d=r*Math.sin(n)*.069,s=r*Math.cos(n)*.069,o=.177-r*r*.026+t()*.009,c=(e?[16295745,16762737,15303971]:[16774871,16767867,16772277])[i%3];a.cyl(d,o,s,.011,.014,c,-.42,5,.008),a.cyl(d+.005,o+.008,s-.003,.008,.009,c,-.41,5,.004)}}function b1(a,e){let t=new wt;a.scene.add(t);let i=M=>{let A=a.batch(P=>M(P.at()));return t.add(A),A},n=i(M=>{M.shade(0,.001,0,.85,.492,.7),M.box(0,.011,0,.505,.019,.316,K),M.top(0,.021,0,.501,.312,"oak");for(let A of[-1,1])M.box(A*.248,.021,0,.009,.008,.311,8863268);M.cyl(-.153,.032,-.079,.06,.017,fo,-.44,30,.064),M.cyl(-.153,.041,-.079,.055,.003,$b,-.41,28);for(let A=0;A<4;A++)M.cyl(.145+.009*A,.029+A*.003,-.077,.032,.007,A===0?8629830:16160376,-.45,14);M.cyl(.086,.032,-.08,.019,.025,9944149,-.4,12,.011),f0(M.at(-.337,.006,-.043))}),r=Cr.map(M=>i(A=>pa(A,M))),d=i(M=>pa(M)),s=i(Hb),o=i(M=>{M.box(-.088,.008,0,.026,.015,.071,fo,-.45);for(let A of[-1,1])M.rod([-.139,.023,A*.009],[.139,.006,A*.01],.0032,15320723,-.48,.0055,14,!0),M.rod([.064,.011,A*.01],[.14,.006,A*.01],.0058,4527894,-.53,.006,14,!0)}),c=Array.from({length:9},(M,A)=>i(P=>Cn(P,A%3))),h=[!1,!0].map(M=>i(A=>Ab(A,M))),l=i(M=>{for(let A=0;A<10;A++){let P=H=>[.013*Math.sin(A+2*H),.035-H*.019,.017*Math.cos(H+A)+.003*H];for(let H=0;H<6;H++)M.rod(P(H),P(H+1),.003,16764522,-.44,.0025)}}),f=new $i(new ht,new we({transparent:!0,depthWrite:!1,blending:kt,uniforms:{time:a.uni.time,size:{value:1}},vertexShader:`uniform float time; uniform float size; varying float alpha;
    void main(){
      vec3 p=position;
      float t=fract(p.z+time*.328);
      float w=sin(8.*t+1.3*time+p.x*84.);
      p.x+=w*t*.054;p.z=.016*cos(p.z*5.+t*8.);p.y=t*.24;
      alpha=.05*(1.-t)*smoothstep(0.,.18,t);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_PointSize=size*(.026+.066*t)/max(.21,-eye.z);gl_Position=projectionMatrix*eye;
    }`,fragmentShader:"varying float alpha;void main(){float a=1.-smoothstep(.0,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.94,.86,alpha*a*a);}"})),u=Array.from({length:75},(M,A)=>[(A%3-1)*.029,0,A/75]).flat();f.geometry.setAttribute("position",new ze(u,3)),f.frustumCulled=!1,t.add(f);let m=[0,1,2].map(M=>i(A=>Lb(A,M))),b=[0,1,2].map(M=>i(A=>Ib(A,M))),p=i(Mb),D=Array.from({length:8},(M,A)=>i(P=>fh(P,A>=4,A%4))),$=[!1,!0].map(M=>i(A=>Sr(A.at(0,-.087,0),M,!1))),I=[!1,!0].map(M=>i(A=>P1(A.at(0,-.087,0),M))),L=[0,1,2].map(M=>i(A=>lh(A,M)));a.animations.push(M=>{let A=e.visit;if(t.visible=!!A&&!!ho(A)&&e.input.active,!A||!t.visible)return;for(let se of t.children)se.visible=!1;let P=A.spot.kind,H=A.spot.seat,R=M-A.last,E=R<1.32,C=ge(R/.89),g=C*C*(3-2*C),S=ge((M-(A.served??A.start))/.47),x=Math.sin(ge(R/1.36)*at)**2;if(V0(A)){let se=P==="dango"?D[A.choice*4+A.bites-(E&&C<.82?1:0)]:(P==="popcorn"?$:P==="snack"?L:b)[A.choice];se.visible=!0,t.position.copy(a.camera.position),t.quaternion.copy(a.camera.quaternion),t.rotateZ(.026*e.energy*Math.sin(e.stride*at));let j=!A.served,oe=(j?0:Math.min(.213,a.camera.aspect*.105))*(1-.81*x);if(se.position.set(oe,-(j?.049:.176)+(P==="drink"?-.068:0)+.005*Math.sin(M*2)+x*.047,-(j?.39:.476)+(P==="popcorn"?.198:P==="dango"?.282:.323)*x),se.rotation.set((P==="drink"?-.976:.21)*x-.12,(j?.16*Math.sin(M):-.33+.037*Math.sin(M*1.64))-(P==="snack"&&A.choice===1?.81:0),-.09-.08*x),se.scale.setScalar(Math.min(1,a.camera.aspect*1.79)*(P==="snack"?1-.21*A.bites:1)),P==="popcorn"){let Ie=I[A.choice];Ie.visible=!0,Ie.position.copy(se.position),Ie.quaternion.copy(se.quaternion),Ie.scale.copy(se.scale),Ie.translateY(-.012*Math.max(0,A.bites-(E?1-g:0)))}if(!j){let Ie=P==="drink",Fe=Math.min(1,a.camera.aspect*1.79);p.visible=!0,p.position.copy(se.position),p.rotation.copy(se.rotation),p.scale.setScalar(Fe),Ie?p.rotateY(.14):(p.rotation.y=.13,p.translateX((A.choice===0?.009:.021)*Fe),p.translateY((P==="popcorn"?-.064:P==="dango"?-.134:-.083)*Fe))}return}if(!H)return;let[k,,O,N]=H,_=P==="belt",Z=_?(1-S)**2:0,W=_?.568+(En-.346-.568)*Z:(P==="ramen"?.64:P==="cafe"?A.spot.index?.635:.674:.603)+(A.served?.35*(1-S)**3:0);if(t.position.set(k-W*Math.sin(N),P==="ramen"?1.012:P==="cafe"?A.spot.index?.988:.833:.963+Z*.134+(_?.083*Math.sin(at*S):0),O-W*Math.cos(N)),t.rotation.set(0,N,0),_&&t.translateX((A.offset??0)*Z),t.updateMatrixWorld(),f.visible=!!A.served&&A.bites<3&&(P==="ramen"||P==="cafe"&&A.choice!==2&&!E),f.position.set(0,P==="ramen"?.132:.146,0),f.material.uniforms.size.value=a.main.height,P==="cafe"){d.visible=!0;let se=m[A.choice];if(se.visible=!0,se.position.set(0,.034,0),E){let j=new Q(.028,-.16,-.154).applyQuaternion(a.camera.quaternion).add(a.camera.position);se.position.lerp(t.worldToLocal(j),x),se.rotation.x=-.8*x,se.rotation.z=.12*x}else se.rotation.set(0,0,0);return}let pe=new Q(0,P==="sushi"?.023:.119,P==="sushi"?.051:0),me;if(P==="sushi"||_){if(_){let se=r[A.choice],j=A.bites===2?ge((R-1.034)/.425):0,oe=j*j*(3-2*j);se.visible=!0,se.position.set(.337*oe,.027*(A.stack?.length??0)*oe+.069*Math.sin(oe*at),.04*oe)}else n.visible=!0;for(let se=0;se<(_?2:3);se++){let j=c[se*3+(_?A.choice:A.choice===0?se:A.choice-1)];j.visible=se>=A.bites,_?j.position.set((se-.5)*.109,.033,0):j.position.set((se-1)*.145,.022,.052),j.rotation.y=_?1.18:.12,se===A.bites-1&&(pe.copy(j.position),me=j)}}else{let se=h[A.choice];se.visible=!0,se.scale.y=1-.095*Math.max(0,A.bites-(E?1:0)),me=l}if(E&&me){let se=new Q(.023,-.112,-.059).applyQuaternion(a.camera.quaternion).add(a.camera.position),j=pe.clone().lerp(t.worldToLocal(se),g);j.y+=.115*Math.sin(C*at),me.visible=C<.918,me.position.copy(j),s.visible=!0,s.position.copy(j),s.rotation.y=-.5*g,C>=1&&(s.position.x+=(R-.89)*1.66)}else o.visible=!0,o.position.set(0,P==="sushi"?.021:.001,P==="sushi"?.132:.202)})}function Ht(a,e,t,i,n="dine",r=0){let d=n==="movie",s=d||n==="dine"||n==="brew"||n==="read",o=i==="chef",c=n==="play",h=s?e.y+.045:.87,l={chef:12694958,sweater:8531746,denim:4216179,bomber:2171178}[i],f=1514283,u=Tr(t),m=e.x+1.2*e.z;e.wall(0,0,.48,.38),e.shade(0,.038+r-e.y,.055,.982,1.03,.67);let b=e.at(0,h-e.y,0);for(let I of[-1,1]){let L=[I*.118,s?-.047:-.41,s?.372:.03],M=[I*.119,r-h+.108+(s&&h-r>.58?.13:0),s?.3:I*.035];b.rod([I*.1,0,0],L,.103,f,0,.073,16,!0),b.rod(L,M,.076,f,0,.056,15,!0),ga(b.at(M[0],M[1]-.091,M[2],I*.145))}let p=a.batch(I=>{let L=I.at();if(Ue(L,[[-.106,.194,.141],[-.058,.211,.155],[.055,.177,.147],[.093,.172,.136],[.21,.162,.135],[.339,.179,.147],[.428,.21,.127],[.49,.179,.104],[.54,.098,.076],[.554,.056,.055]],l,-.39,28,.053),Ue(L,[[.497,.112,.106],[.54,.093,.082],[.563,.079,.068],[.562,.059,.061]],l,-.42,18,.047),d&&Sr(L.at(.052,.051,.28),m>0),o){Ue(L,[[-.12,.209,.157],[.022,.203,.166],[.13,.181,.147],[.148,.18,.146]],1846592,-.38,24,.031),Ue(L,[[.096,.19,.156],[.147,.188,.156]],3490913,-.39,24);for(let M of[-1,1]){let A=M<0?.377:.157,P=[M*.072,.54,.078],H=[M*.012,.424,.144],R=[M<0?.001:-.138,A,M<0?.152:.1],E=[-.068,.278,.151];for(let[C,g]of M<0?[[P,H],[H,R]]:[[P,H],[H,E],[E,R]])L.rod(C,g,.016,14799800,-.44,.016,10,!0),L.rod([C[0],C[1],C[2]+.016],[g[0],g[1],g[2]+.016],.0035,4083042,-.4)}}else if(n==="stand"&&i==="denim"||n==="cook"){let M=n==="stand",A=M?1733481:5255210;Ue(L,[[-.117,.205,.161],[-.01,.211,.167],[.107,.188,.154],[.147,.185,.148]],A,-.48,20,.028);let P=(H,R)=>{let[E,C,g]=[[.121,.158,.169],[.297,.131,.159],[.418,.119,.144]][R];return L.point(H*C,E,g-.034*H*H)};for(let H=0;H<2;H++)for(let R=-6;R<6;R++)L.b.quad(P(R/6,H),P((R+1)/6,H),P((R+1)/6,H+1),P(R/6,H+1),A,-.39);for(let H of[-1,1])L.rod([H*.096,.409,.125],[H*.084,.532,.06],.016,A,-.43),L.cyl(H*.093,.399,.134,.009,.015,ae,-.64,9);L.box(-.048,.348,.158,.078,.041,.007,ke,-.44),L.box(-.048,.351,.163,.064,.007,.002,A,-.48),L.rod([.022,.323,.163],[.093,.32,.149],.006,A+1447446,-.46)}else if(i!=="sweater"){for(let M=0;M<7;M++)L.cyl(0,.038+M*.07,M===6?.123:.154,.008,.015,ae,-.48);for(let M of[-1,1])L.rod([M*.017,.031,.154],[M*.017,.423,.144],.006,l-723723,-.49),L.rod([M*.029,.422,.136],[M*.098,.534,.072],.02,l+1447193,-.39,.025,7,!0),L.rod([M*.059,.357,.15],[M*.136,.349,.105],.009,l+1118485,-.39)}else Ue(L,[[.48,.124,.114],[.54,.093,.095],[.574,.073,.08],[.561,.057,.058]],10635058,-.43,22,.028);for(let M of[-1,1]){let A=[M*.18,.414,0],P=[M*.25,.127,.109];Ue(L.at(...A),[[-.134,.074,.082,.043],[-.049,.082,.1,.017],[.02,.08,.092],[.073,.047,.061],[.085,0,0]],l,-.38,14,.035),L.rod(A,P,.085,l,-.43,.064,16,!0),L.rod([M*.237,.191,.088],P,.072,l,-.38,.068,14,!0)}});p.position.set(e.x,h,e.z),p.rotation.order="YXZ",p.rotation.y=e.a;let D=a.batch(I=>{let L=I.at(0,-1.42,0);fa(L,t,o,n==="read"),o&&(L.cyl(0,1.687,-.012,.112,.055,16183267,-.41,36,.111),L.cyl(0,1.739,-.013,.112,.057,15261908,-.43,36,.101),L.cyl(0,1.674,-.012,.113,.012,2306639,-.36,32))});p.add(D),D.position.set(0,.544,0);let $=[-1,1].map(I=>{let L=a.batch(M=>{let A=M.at();A.rod([0,0,-.026],[-I*.09,0,.24],.067,l,-.41,.046,14,!0),A.rod([-I*.073,0,.195],[-I*.09,0,.236],.051,l,-.44,.05,14,!0),A.rod([-I*.09,0,.234],[-I*.111,0,.311],.036,u,-.42,.031,10,!0);for(let P=0;P<4;P++)A.rod([-I*.1+P*.012-.022,0,.292],[-I*.115+P*.014-.021,-.009,.345-.004*Math.abs(P-1)],.0085,u,-.43,.0075,7,!0);if(d&&I<0&&A.cyl(.115,0,.336,.013,.016,ke,-.4,6,.009),n==="dine"&&I<0)for(let P=0;P<2;P++)A.rod([-.031,.076,.291+P*.018],[.248,-.066,.362+P*.008],.004,13142599,-.4,.0025);n==="read"&&I===1&&(A.box(-.106,.039,.343,.087,.148,.016,K),A.box(-.106,.039,.333,.078,.13,.01,8969983,1.24))});return p.add(L),L.position.set(.25*I,.127,.109),L});a.animations.push((I,L)=>{let M=a.camera.position,A=M.x-e.x,P=M.z-e.z,H=Math.atan2(A,P)-e.a,R=Math.atan2(Math.sin(H),Math.cos(H)),E=(o||n==="cook"||n==="stand")&&Math.cos(.9*I+m)>.63&&Math.abs(R)<1.22&&Math.hypot(A,P)<3.2,C=Math.max(0,Math.cos(I*.93+m))**5,g=d?-.179+.22*C:n==="read"?.36:o?.15:s?.27:.04;D.rotation.order="YXZ",D.rotation.y+=((E?R*.56:.22*Math.sin(I*.74+m)+.067*Math.sin(I*1.19))-D.rotation.y)*ge(L*5),D.rotation.x+=((E?Math.atan2(h+.71-M.y,Math.max(1,Math.hypot(A,P))):g)+.048*Math.sin(I*1.55+m)-D.rotation.x)*ge(L*6),D.rotation.z=.039*Math.sin(I*.81+m),p.rotation.x=(s?.078:.025)+.012*Math.sin(I*1.27+m),p.rotation.z=.014*Math.cos(I*.92+m),$[0].rotation.x=c?.26+Math.sin(I*8)*.055:n==="dine"?-.33-.81*C:n==="stand"?.79:o?.083+.14*Math.sin(I*2):-.22,$[1].rotation.x=n==="read"?-.96:c?.27+.06*Math.cos(I*11):o?.02+.17*Math.cos(I*3.4):s?-.25:1.05,$[0].rotation.y=o?.26+.23*Math.sin(2*I):.16,$[1].rotation.y=-.12,d&&(p.rotation.x-=.107,$[0].rotation.x=-.23-1.12*C,$[0].rotation.y=.61-.09*C,$[1].rotation.y=-.39,$[1].rotation.x=-.079)})}var Fr=16746053,A1=4256511;function Tb(a,e){e.box(0,1.842,-.14,6.211,3.686,.322,4464937),Qt(e,0,1.793,.053,5.97,3.53,6502706),e.wall(0,.787,5.76,1.779),e.box(0,.493,1.226,5.67,.965,.699,4202792),Qt(e,0,.51,1.583,5.669,.799,bt,49),Xt(e,0,1.072,1.279,5.83,.872,"oak",.097),e.box(0,.94,1.666,5.611,.036,.024,Fr,1.296),e.box(0,2.758,.973,6.09,.223,2.121,2628389),e.box(0,2.61,1.994,6.093,.242,.162,10757927),e.box(0,2.713,2.104,6.051,.034,.036,Bb,1.682),e.panel(0,2.67,2.123,2.642,.54,De,1.473,"dango"),e.panel(0,1.831,.123,2.386,.516,De,1.161,"dango");for(let r of[-1,1]){e.box(2.783*r,1.37,1.493,.13,2.74,.13,4727851),e.box(2.782*r,1.372,.706,.122,2.742,1.3,6306614);for(let d=0;d<8;d++)e.box(2.693*r,1.333,.137+d*.174,.046,2.614,.067,bt);Qi(e,2.348*r,1.994,1.986,.246,r===1?16730439:16762244),Gt(e.at(r*2.836,0,2.047),.876),e.lamp(r*1.967,1.986,1.724,Fr,4.591,1.47,2.144);for(let d of[1.101,1.806]){let s=e.at(r*2.039,d,.293);s.box(0,0,0,1.473,.061,.363,bt);for(let o=0;o<5;o++){let c=(o-2)*.266,h=[4864313,14311477,4682849,9192251,14333299][o];s.cyl(c,.188,0,.088,.301,h,-.44,10),s.cyl(c,.338,0,.091,.032,ae),s.panel(c,.182,.093,.093,.142,De,.743,"tag")}}}e.box(0,2.589,1.045,4.016,.045,.091,ke,1.72),e.lamp(0,2.223,1.267,16760694,4.46,1.612,2.12),e.lamp(0,.356,1.738,Fr,3.01,1.171),Ht(a,e.at(-.722,0,.601,.174),"guest2","chef","cook");let t=e.at(0,1.081,1.377);for(let r of[-1,1]){let d=t.at(r*.524,0,.051);d.box(0,.031,0,.882,.061,.401,9774627),d.box(0,.067,0,.831,.021,.366,K);for(let s=-3;s<=3;s++){let o=s*.111;d.box(o,.082,0,.081,.012,.247,ke,-.41),d.cyl(o,.121,0,.009,.091,bt),fh(d.at(o,.23,0),r<0,0,!1)}d.shade(0,0,0,1.156,.803,.84)}let i=t.at(-1.597,0,0);i.box(0,.052,0,.908,.104,.498,K);for(let r=-7;r<=7;r++)i.box(r*.055,.115,0,.016,.018,.441,Me);i.cyl(.04,.269,.024,.169,.304,4671061,-.41,18),i.cyl(.04,.42,.024,.185,.029,ae,0,18),i.cyl(.04,.448,.024,.044,.059,K),e.b.env.steam.push(i.point(.038,.452,0));let n=t.at(1.73,0,.047);for(let r=0;r<4;r++)n.cyl(0,.082+.146*r,0,.203,.148,bt,-.4,24),n.cyl(0,.148+.146*r,0,.207,.022,14128721,-.44,24);n.cyl(0,.611,0,.183,.038,14193480,-.44,24,.112),e.box(1.561,.512,1.659,1.544,.018,.022,ae,-.4)}var Bb=16763758;function L1(a,e){a.box(0,0,0,.362,.035,.022,e,2.02);for(let t of[-1,1])a.rod([.047,.127*t,0],[.186,0,0],.021,e,1.912)}function $1(a,e,t,i){a.box(0,0,0,3.93,.676,.162,K),a.panel(-.255*i,0,.093,3.227,.543,De,1.64,e),L1(a.at(1.62*i,0,.108,i===1?0:at),t),a.box(0,-.334,.11,3.856,.023,.028,t,1.85);for(let n of[-1,1])a.cyl(n*1.495,.874,0,.033,1.129,Me);a.lamp(0,0,.427,t,5.77,1.722,2.396)}function Rb(a,e){let t=e>0?Fr:A1;for(let i of[-1,1]){let n=a.at(0,0,i*.495,i===1?0:at);n.box(0,2.364,.016,1.279,2.81,.127,K),n.panel(0,2.392,.087,1.101,2.29,De,1.077,Math.abs(a.x)<10?e===1?"feature0":"kiba":e===1?"feature1":"abyss");for(let r of[-1,1])n.box(r*.607,2.38,.099,.04,2.543,.031,t,1.535),n.box(0,2.383+r*1.285,.106,1.261,.056,.047,Me);n.lamp(0,2.26,.19,t,2.798,.978,.933),n.panel(.04,.583,.151,.569,.123,De,.751,"cargo");for(let r=-3;r<=3;r++)n.box(.151*r,.242,.15,.107,.236,.029,Me),n.box(.151*r,.187,.172,.056,.031,.013,r%2?t:K,r%2?1.13:0)}}function I1(a){a.batch(e=>Tb(a,e.at(-8.7,0,3,at)));for(let e of[-1,1])a.batch(t=>{Eb(a,t.at(31*e,0,1+4*R0,-e*Ye),e);let i=e===1,n=i?Fr:A1,r=i?"frontcinema":"fronttech";for(let o of[5.9,15])Rb(t.at(o*e,0,Br,e*Ye),e);let d=t.at(13.636*e,3.576,-.258,-e*Ye);$1(d,r,n,e);for(let o of[-1.579,1.525])d.box(o,2.256,0,.051,2.927,.048,Me);let s=t.at(18.43*e,3.564,28.953,-e*Ye);$1(s,r,n,-e);for(let o of[-1,1])s.box(o*1.516,1.377,0,.23,.153,1.33,K),s.box(o*1.517,1.39,0,.086,.066,4.088,Me);for(let o of[28.91,-.416]){let c=t.at(0,0,o),h=o>0,l=h?5.69:5.273,f=h?4.345:6.381,u=h?25.62:22.44;c.cable([f*e,l,0],[u*e,l,0],.88,.029);for(let m=1;m<13;m++){let b=m/13,p=c.at(e*(f+(u-f)*b),l-.88*4*b*(1-b)-.331,0),D=e===1?m%3?16623971:16728628:m%3?9890815:10006013;h?Qi(p,0,0,0,.136,D):(p.cyl(0,.25,0,.017,.75,K),p.cyl(0,0,0,.157,.273,K,0,12,.091),p.cyl(0,-.158,0,.137,.059,D,2.3,12)),m%3===0&&p.lamp(0,-.231,0,D,5.866,1.903,1.876)}}for(let[o,c,h]of[[e*18.446,-9.214,e*Ye],[e*17.04,26.43,0],[e*27.527,31.616,at],[e*16.518,-7.536,0]]){let l=t.at(o,0,c,h);l.panel(0,1.681,0,1.134,2.67,De,.49,"tags");for(let f=0;f<3;f++){l.cyl(.326+.127*f,2.1,.196,.049,4.21,5658471,0,7);for(let u of[.23,1.23,1.319,2.631])l.cyl(.326+.127*f,u,.196,.061,.038,ae)}l.box(.316,1.667,.32,.737,.596,.213,Me),l.panel(.317,1.745,.43,.556,.126,De,.676,"alert");for(let f=-1;f<2;f++)l.box(.29,1.521+f*.035,.442,.473,.017,.026,K);l.box(.197,3.439,.264,1.673,.08,.081,n,1.68),l.lamp(.16,3.146,.49,n,4.535,1.283,2.06),l.wall(.146,.189,1.138,.376)}})}function Eb(a,e,t){let i=t>0?16749670:7850751,n=5779495;e.wall(0,-.16,6.92,.53),e.box(0,1.953,0,6.93,3.95,.208,n),Qt(e,0,1.716,.128,6.849,3.412,t>0?bt:Me,64),e.box(0,3.377,.983,6.738,.246,2.48,K);for(let d=-4;d<=4;d++)e.box(0,3.242,.998+d*.26,6.65,.098,.094,n),d%2===0&&e.box(0,3.187,.998+d*.26,6.58,.018,.037,i,1.116);let r=e.at(0,2.941,2.102);r.box(0,0,0,6.79,.524,.157,K),r.box(0,-.241,.104,6.759,.034,.041,i,1.516),r.panel(.186*t,.011,.081,2.716,.449,De,1.415,t>0?"frontcinema":"fronttech"),L1(r.at(-1.529*t,0,.112,t===1?at:0),i);for(let d of[-1,1]){let s=e.at(d*2.97,0,1.824);s.cyl(0,1.646,0,.077,3.293,n),s.cyl(0,.245,0,.108,.49,ae),s.wall(0,0,.158,.158),s.lamp(0,2.478,0,i,4.218,1.89,1.48),Gt(e.at(d*2.36,0,1.256),1.39),Qi(e,2.191*d,2.335,1.728,.228,i),e.panel(1.986*d,1.584,.216,1.097,1.518,De,1.178,t===1?d===1?"feature2":"feature1":d===1?"wave":"orbit");for(let o of[-1,1])e.box(1.986*d+o*.563,1.584,.213,.033,1.584,.047,ae)}e.rod([0,1.839,.222],[0,1.839,.267],.92,K,0,.934,48,!0),e.loop(0,1.839,.298,.842,.021,i,2.014,56),e.rod([-.064,1.877,.266],[-.064,1.877,.31],.536,i,1.504,.536,48,!0);for(let d=0;d<6;d++){let s=1.41+d*.078;e.box(-.138+d*.042,s,.328,1.074+.345*Math.cos(d),.044,.016,n)}e.lamp(0,1.924,.541,i,3.896,2.193,1.966),e.wall(0,.839,3.46,.683),e.shade(0,.018,.968,4.21,1.883,.794);for(let d of[-1,1])e.box(d*1.473,.218,.888,.091,.475,.675,K),e.box(d*1.472,.647,.616,.071,.817,.085,K);for(let d=0;d<5;d++)e.box(0,.484,.61+d*.14,3.479,.08,.122,bt),e.box(0,.604+d*.124,.562,3.477,.096,.071,n);t===1&&Ht(a,e.at(1.015,.52,.854,-.35),"guest2","bomber","read")}var St=4341849,mt=1512999,H1=7162448,uh=16763526,uo=16721270,M1=2289663,T1=16741176,ph=9995519,B1={teahouse:"cafeGlass",bath:"bathGlass",photo:"film",wash:"washing",record:"vinyl",florist:"garden"},Ub={noodle:["soup","ramen",T1,"kitchen"],record:["record","music",uo,"glass"],inn:["estate","inn",uh,"home"],florist:["botanic","flower",16750973,"wood"],teahouse:["cafe","tea",M1,"wood"],repair:["repair","radio",ph,"shutter"],photo:["photos","camera",uo,"glass"],market:["grocery","hotel",M1,"glass"],books:["book","books",16737342,"wood"],grill:["diner","sushi",T1,"kitchen"],bath:["bath","onsen",uo,"wood"],clinic:["med","clinic",6160342,"door"],transit:["quay","station",6462463,"shutter"],tower:["sky","lift",uh,"door"],post:["post","inn",16749383,"door"],wash:["laundry","hotel",ph,"glass"],quiet:["estate","inn",uh,"shutter"]};function Cb(a,e,t,i,n,r=1){let d=a.at(e,t,1.1,Math.PI/2);for(let s of[-1,1])d.box(.48,s*1.51*r,0,1.54,.115,.115,mt),d.box(0,0,s*.14,.91*r,3.63*r,.09,n,.52),d.at(0,0,0,s<0?Math.PI:0).panel(0,0,.199,.87*r,3.55*r,16777215,1.57,i);d.box(0,0,0,.98*r,3.69*r,.28,mt),d.lamp(0,0,0,n,7.5,2.6,3.95*r)}function Sb(a,e,t,i,n){let[r,d,s,o]=Ub[t],c=e-.24,h=o==="shutter",l=o==="home",f=o==="door",u=o==="kitchen",m=u||o==="wood",b=m?H1:St;a.box(0,1.93,-.18,c+.22,3.86,.37,b),a.box(0,.23,.11,c,.46,.3,mt),a.box(0,3.96,.18,c+.2,.48,.55,St);for(let p of[-1,1])a.box(p*(c/2-.1),1.89,.14,.23,3.77,.5,mt),a.cyl(p*(c/2-.24),1.81,.29,.044,3.62,b,0,6);if(h){(i%3===0||t==="repair")&&a.panel(0,1.61,.221,c-.63,3.145,16777215,-.24,"tags"),a.box(0,1.62,.08,c-.65,3.19,.17,5789041);for(let p=0;p<24;p++)a.box(0,.19+p*.122,.19,c-.62,.032,.052,2368058);if(Math.floor(a.x+a.z)%3===0){a.panel(0,1.54,.235,4,2,16777215,.47,"mural");for(let p=0;p<16;p++)a.box(0,.636+p*.122,.243,4,.015,.006,2300731)}else if(i%3!==1)a.panel(-.49,1.52,.23,.7,1.08,15658751,.37,i%2?"wave":"sun"),a.panel(.35,1.65,.23,.73,1.12,15658751,.39,"orbit");else{a.box(-.83,.52,.58,1.87,1.04,.62,4801881),a.box(-.83,1.08,.58,1.94,.15,.67,St);for(let p=0;p<9;p++)a.box(-1.6+p*.188,.58,.89,.054,.64,.1,mt);a.wall(-.83,.58,1.88,.64)}a.box(.2,3.1,.29,1.94,.08,.13,10130175,.92),a.lamp(.2,2.76,.61,ph,4.2,1.26,1.2)}else if(l||f){a.box(0,1.47,.06,c-.62,2.92,.14,mt),a.box(0,1.37,.14,2.23,2.69,.24,3158089);for(let p of[-1,1])a.box(p*.51,1.33,.27,.99,2.53,.08,6315376),a.panel(p*.51,1.65,.32,.68,.86,s,.65),a.box(p*.14,1.16,.345,.045,.59,.06,St);a.box(0,2.73,.43,2.03,.07,.17,s,1.56),a.lamp(0,2.35,.64,s,5.6,1.48,2.3),a.box(0,2.97,.48,c,.18,1.3,mt),l||a.panel(0,3.44,.48,3.18,.68,16777215,1.34,r);for(let p=0;p<3;p++)for(let D=0;D<2;D++){let $=1.55+p*.26;$<c*.5-.32&&(a.box($,1.1+D*.28,.22,.24,.25,.19,St),a.box($,1.13+D*.28,.32,.16,.031,.04,mt))}}else{let p=Math.max(3,Math.round(c/1.68)),D=(c-.59)/p;for(let I=0;I<p;I++){let L=(I+.5-p/2)*D;if(a.panel(L,1.59,.041,D-.015,2.49,16777215,u?.19:m?.87:.83,B1[t]??(m?"warm":"cool")),a.box(L+D*.5,1.6,.13,.084,2.65,.19,mt),u){a.box(L,2.38,.73,D-.06,.61,.038,10954536,.46),a.panel(L,2.38,.754,D-.064,.598,16777215,.88,"noren"),a.cyl(L,.38,1.39,.058,.74,St),a.cyl(L,.74,1.39,.24,.08,12469825),a.cyl(L,.05,1.39,.19,.09,mt),a.cyl(L,1.067,.803,.077,.116,9405032,0,28,.147),a.cyl(L,1.126,.803,.149,.018,11941938,.69,12),a.cyl(L,1.137,.803,.142,.008,14716740,.73,12),a.cyl(L-.043,1.147,.793,.041,.012,16774342,.82,10),a.cyl(L-.043,1.156,.793,.023,.006,16752671,.78,10);for(let M=0;M<2;M++)a.rod([L+.03,1.15,.79+M*.025],[L+.184,1.44,.86+M*.042],.006,13671538,.6);a.cyl(L-.275,1.32,.63,.046,.028,1249313),a.cyl(L-.275,1.354,.63,.02,.062,15451529,.67);for(let M of[1.11,1.81]){a.box(L,M,.119,D,.066,.22,5123896);for(let A=0;A<4;A++){let P=L+D*(A/4-.36);if(A%2)for(let H=0;H<4;H++)a.cyl(P,M+.06+.044*H,.166,.068,.041,8484207,0,14,.107);else a.cyl(P,M+.129,.166,.073,.194,4531240,0,12),a.cyl(P,M+.229,.166,.075,.031,15774810,.55,8)}}a.cyl(L-.275,1.129,.63,.055,.238,3610915),a.cyl(L-.275,1.275,.63,.055,.069,3740450,0,12,.031);for(let M=0;M<11;M++){let A=Math.sin(M*6.75),P=Math.cos(M*6.75);a.rod([L+.08*A,1.149,.807+.074*P],[L+.117*A,1.15,.803+.107*P],.008,M%3?4087861:15249262,.65,.008,5)}a.wall(L,1.39,.4,.4)}else{if(a.box(L,2.2,.17,D,.064,.084,mt),a.box(L,.72,.17,D,.052,.084,mt),!B1[t]&&(I===0||I===p-1)&&a.panel(L,1.47,.23,D*.63,D*.87,16777215,.94,I?"sun":"wave"),t==="teahouse"&&I===p-1&&a.panel(L,1.48,.216,.57,.83,16777215,.89,"menu"),t==="bath"&&I!==1)for(let M=0;M<8;M++)a.box(L+(M-3.5)*D/8,1.51,.23,.055,2.41,.095,mt);if(t==="florist"&&Gt(a.at(L,0,.72),.77+.18*(I%2)),t==="record"&&a.panel(L,1.58,.091,D*.79,.136,uo,.59),t==="photo"){a.box(L,.71,.35,D,.132,.46,St);for(let M of[-1,1])a.panel(L+.32*M,.99,.315,.31,.41,16777215,.92,M>0?"sun":"orbit")}}}t==="teahouse"&&(a.panel(0,1.61,.058,c-.68,2.48,16777215,1.23,"kissaten"),a.lamp(-.54,1.54,.23,16356658,3.5,.9,.83)),a.box(0,2.96,.32,c,.2,.73,mt),a.box(0,2.83,.54,c-.21,.063,.14,s,1.65),a.lamp(0,1.96,1.1,s,6.8,u?1.65:1.21,2.76);for(let I of[-1,1])a.lamp(I*c*.31,1.2,.69,m?16747578:s,3.5,1.14);if(u){a.panel(0,1.72,.062,c-.68,1.98,16777215,.84,"pantry"),a.box(0,.49,.52,c-.35,.94,.99,H1),a.box(0,.96,.61,c-.18,.096,1.01,5254690,0),a.wall(0,.5,c-.26,1.11);for(let I=0;I<c*6-2;I++)a.box(-c/2+.24+I/6,.51,1.04,.08,.82,.045,mt);for(let I of[-1,1])Qi(a,I*(c/2-.66),2.01,1.18,.29,I===1?16733734:16751175),a.panel(I*(c/2-.76),1.53,.289,.7,.98,16777215,1,"menu");a.b.env.steam.push(a.point(.49,.86,.98)),t==="noodle"?B0(a.at(-.64,0,.414,.17),2503238,15839613,void 0,!1,"dad",n):(a.cyl(-.39,1.24,.53,.244,.47,St,0,22),a.cyl(-.39,1.484,.53,.266,.042,mt,0,22),a.b.env.steam.push(a.point(-.38,1.5,.55)))}if(m&&!u&&t!=="bath")for(let I=0;I<9;I++)a.box(-c*.47+.116*I,1.55,.28,.054,2.58,.083,mt);if(t==="teahouse"||t==="books"||t==="wash"||t==="record"){let I=a.at(c*.28,0,.91,-.36);I.box(0,.63,0,.68,1.04,.083,mt),I.panel(0,.63,.05,.57,.91,16777215,1.18,t==="teahouse"?"menu":t==="books"?"sun":t==="wash"?"wave":"orbit");for(let L of[-1,1])I.box(L*.33,.61,0,.052,1.22,.094,St),I.rod([L*.33,.94,0],[L*.33,.015,-.39],.034,St);I.wall(0,-.06,.7,.22)}let $=a.at(0,3.7,.2);for(let I=0;I<5;I++)$.box(0,-.065*I,I*.22,c+.09,.12,.28,m?5514807:2631491);$.box(0,-.43,1.04,c,.29,.1,mt),a.box(0,3.55,1.13,Math.min(4.6,c-.25),1.06,.17,mt),a.panel(0,3.55,1.23,Math.min(4.48,c-.37),.96,16777215,1.36,r)}!l&&t!=="quiet"&&Cb(a,(i%2?1:-1)*(c/2-.61),i%3===2?7.36:6.14,d,s,i%3===2?1.31:1)}function Fb(a,e,t,i,n){let d=Math.max(1,Math.round((t-4)/2.94)),s=Math.max(2,Math.floor(e/2.11)),o=(e-.45)/s,c=Ji([4802142,3750226,5849934,4675435],i());a.box(0,(t+4)/2,-.16,e,t-4,.32,c),a.box(0,t,.11,e,.24,.56,St);for(let h=0;h<d;h++){let l=5.7+h*2.94;if(l>t-.55)break;a.box(0,l-1.33,.1,e,.17,.32,mt);for(let f=0;f<s;f++){let u=o*(f+.5-s*.5),m=i()<(n?.54:.32),b=Ji([16750679,16764039,6662366,5271261,16418675],i());if(!m&&(h*3+f*7+Math.floor(a.x))%5===0&&a.panel(u,l,.218,o-.16,2,16777215,-.21,"ducts"),a.box(u,l,.053,o-.22,1.86,.15,mt),a.panel(u,l,.14,o-.38,1.64,m?b:2171718,m?.35+i()*.57:.48),m&&(f+h)%3!==0&&a.panel(u,l,.149,o-.375,1.63,16777215,.61+f%2*.18,(f+h)%2?"warm":"cool"),a.box(u+.08,l,.17,.054,1.7,.073,mt),a.box(u,l+.43,.17,o-.26,.056,.063,mt),a.box(u,l-.95,.17,o-.1,.095,.32,St),m&&i()>.46)for(let p=0;p<5;p++)a.box(u,l+.74-p*.108,.18,o-.36,.046,.026,mt)}if(n||h%3===1){a.box(0,l-1.32,.52,e,.23,1.08,c),a.box(0,l-.65,1.04,e,.55,.082,2565952),a.box(0,l-.24,1.04,e,.064,.09,St);for(let f=0;f<e;f++)a.box(-e/2+f,l-.82,1.04,.046,1.17,.09,St)}if(h<3&&i()>.32){let f=e*.29;a.box(f,l-.83,.45,1.34,.81,.72,7567244),a.rod([f+.2,l-.83,.8],[f+.2,l-.83,.85],.295,mt,0,.295,12,!0);for(let u=0;u<7;u++)a.box(f-.08,l-1.11+.09*u,.87,1.02,.025,.03,St)}}a.cyl(-e*.5+.18,t*.49,.48,.074,t*.98,St,0,6);for(let h=1;h<t;h+=3)a.cyl(-e*.5+.18,h,.48,.11,.084,mt,0,6)}var gr=16;function R1(a){let e=Ve(5521),t=(n,r,d,s,o=!1)=>{let c=r/d.length;d.forEach((h,l)=>{let f=-r/2+c*(l+.5),u=n.at(f,0,0),m=o?s+Math.floor(e()*5)*2.94:s;o&&u.box(0,(m+s)/2-.1,-2.55,c-.08,m-s+.2,5,St),Fb(u,c,m,e,h==="inn"||h==="quiet"||h==="clinic"),h.startsWith("@")||Sb(u,c,h,l,a)})};function i(n,r,d,s,o,c,h=!0){a.batch(l=>{let f=l.at(n,0,r);f.box(0,(o+3.65)/2,0,d-.54,o-3.65,s-.54,St);let u=c[n>0?3:1],m=s/u.length,b=Math.sign(n);u.forEach((p,D)=>{let $=p.startsWith("@")?8.76:0,I=b*(m*(D+.5)-s*.5);f.box(b*$*.5,1.81,I,d-.54-$,3.65,m,St),f.wall(b*$*.5,I,d+.38-$,m)}),c.forEach((p,D)=>{let $=f.at(0,0,0,D*Math.PI/2);t($.at(0,0,(D%2?d:s)*.5),D%2?s:d,p,o,h)}),h&&(f.box(0,o+3.7,0,d-2.3,7.6,s-2.1,mt),f.cyl(0,o+9,0,1.75,3.8,St),f.cyl(2,o+13,1,.107,13,St))})}i(-11.8,14.5,12.4,23,13.13,[["quiet","books"],["photo","@cafe","@arcade","@jazz"],["@dango","quiet"],["repair","books","record","photo"]]),i(11.8,14.5,12.4,23,10.15,[["market","wash"],["inn","florist","quiet","inn"],["quiet","clinic"],["@belt","bath","@sushi","inn"]]),i(-11.8,-14.5,12.4,13,gr,[["quiet","tower"],["transit","@tide"],["inn","teahouse"],["post","quiet"]],!1),i(11.8,-14.5,12.4,13,13.14,[["noodle","quiet"],["inn","clinic"],["florist","quiet"],["@laundry","@shop"]]),a.scenery(n=>{for(let d of[-1,1]){let s=n.at(d*31,0,1,-d*Math.PI/2),o=d<0?["@bench","transit","@tech","market","repair","quiet","grill","record","teahouse"]:["inn","books","photo","quiet","bath","@cinema","@cinema","florist","@bench"];s.box(0,10.84,-3,63,14.32,5.68,St),o.forEach((c,h)=>{if(c.startsWith("@"))return;let l=(h-4)*R0;s.box(l,1.84,-3,R0,3.69,5.68,St),s.wall(l,-2,R0,4.38)}),t(s,62,o,18,!0)}let r=n.at(0,0,32,Math.PI);r.box(0,9,-3,64,18,5.68,St),r.wall(0,-2,64,4.4),t(r,62,["inn","quiet","teahouse","quiet","post","quiet","florist","quiet","inn"],18,!0)})}function gb(){let a=Ve(233),e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");function i(r,d,s,o,c){t.strokeStyle="#8b6444",t.lineWidth=c,t.beginPath(),t.moveTo(r,d),t.lineTo(s,o),t.stroke()}for(let r=0;r<7;r++){let d=(r-3)*.397,s=r%2?171:142,o=260+s*Math.sin(d),c=262-s*Math.cos(d);i(255,491,o,c,3);for(let h=0;h<10;h++){let l=h*2.4,f=63*Math.sqrt(a()),u=o+Math.sin(l)*f,m=c+Math.cos(l)*f;i(o,c,u,m,1.2),t.save(),t.translate(u,m),t.rotate(l+d),t.fillStyle=Ji(["#a95236","#f87637","#e0441b","#ff9949","#f05227","#a42b1b","#ffb45b"],a());let b=31+a()*23;for(let p=-3;p<=3;p++){let D=b*(1-.135*Math.abs(p));t.save(),t.rotate(.519*p),t.beginPath(),t.moveTo(0,3),t.lineTo(-D*.18,-D*.47),t.lineTo(-D*.11,-D*.45),t.lineTo(-D*.146,-D*.66),t.lineTo(-D*.066,-D*.61),t.lineTo(0,-D),t.lineTo(.16*D,-.53*D),t.lineTo(.09*D,-.51*D),t.lineTo(.18*D,-.33*D),t.closePath(),t.fill(),t.restore()}t.restore()}}let n=new o0(e);return n.anisotropy=4,n}function mh(a,e,t){let i=Ve(1294+Math.floor(a.x*276+a.z*127));a.wall(0,0,1.54*e,1.54*e),a.cyl(0,.19,0,.81*e,.38,5325399,0,24,.87*e),a.cyl(0,.39,0,.9*e,.056,9861237,0,28),a.cyl(0,.418,0,.77*e,.029,3745077,0,26);for(let o=0;o<3;o++){let c=o*Se/3;a.cyl(.58*e*Math.sin(c),.429,.58*e*Math.cos(c),.074,.041,16755810,1.41,12)}let n=[0,.39,0],r=[.073*e,1.38*e,-.081*e],d=[-.082*e,2.24*e,.117*e];a.rod(n,r,.19*e,5452595,0,.134*e,13),a.rod(r,d,.135*e,4729137,0,.107*e,13);let s=Ji([16304557,12942458,14989729,16759976],i());for(let o=0;o<15;o++){let c=o*2.399+i()*.39,h=(2.57+o*.12+i()*.41)*e,l=(1.1+.53*i())*(1-.72*(o/15)**3)*e,f=[.49*l*Math.cos(c-.39),h-.63*e,.49*l*Math.sin(c-.39)],u=[Math.cos(c)*l,h,Math.sin(c)*l];a.rod(o<6?r:d,f,.072*e,5123636,0,.047*e,8),a.rod(f,u,.047*e,5123636,0,.019*e,7);for(let m=0;m<15;m++){let b=c+m*2.39,p=.84*i()*e,D=u[0]+Math.cos(b)*p,$=u[2]+Math.sin(b)*p,I=h+(.55*i()-.27)*e;m%3===0&&a.rod(u,[D,I,$],.017*e,5647652,0,.004*e,4);let L=t.at(a.x+D,I,a.z+$,b+i()),M=i()*2.71-.95,A=(.55+i()*.64)*e,P=(H,R)=>L.point(A*H,A*Math.sin(M)*R,A*Math.cos(M)*R);t.quad(P(-.5,-.35),P(.5,-.35),P(.5,.65),P(-.5,.65),s,.52+i()*.44,[0,0,1,1])}}a.lamp(.55,.64,.45,16750168,5.97,2.65,1.32)}function E1(a,e){let t=new we({side:Ct,uniforms:{...a.uni,leaf:{value:gb()}},vertexShader:`attribute vec4 paint;varying vec4 tint;varying vec3 P;varying vec2 st;uniform float time;
 void main(){tint=paint;st=uv;P=position;P.xz+=uv.y*vec2(.064,.025)*sin(.82*time+P.x*.88+1.62*P.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:T0+`varying vec4 tint;varying vec3 P;varying vec2 st;uniform sampler2D leaf;
 void main(){
  vec4 c=texture2D(leaf,st);if(c.a<.37)discard;
  vec3 lit=vec3(.21,.25,.37)+.29*lamp(P);
  gl_FragColor=vec4(mist(P,tint.rgb*c.rgb*lit*tint.a),1.);
 }`});a.scene.add(e.mesh(t))}var ma=5591914,po=1513259;function U1(a){let e=Ve(83);a.scenery(t=>{let i=t.at();for(let r of[-1,1])for(let[d,s]of[[-20.6,-8.55],[3.3,25.9]]){let o=Math.ceil((s-d)/1.35);for(let c=0;c<o;c++)i.box(r*3.68,.052,d+(c+.5)*(s-d)/o,.24,.105,(s-d)/o-.04,7894148);for(let c=0;c<4;c++){let h=d+(s-d)*(c+.2)/4;i.box(r*3.12,.01,h,.35,.023,.71,po);for(let l=0;l<7;l++)i.box(r*3.12,.026,h+(l-3)*.089,.33,.017,.037,ma)}}for(let[r,d]of[[-3.95,22],[3.97,9],[-3.92,3.89],[3.89,-17],[-3.97,-10],[-20,10],[20,23]]){let s=i.at(r,0,d);s.cyl(0,4.36,0,.108,8.72,ma,0,9,.08),s.wall(0,0,.21,.21);for(let c=0;c<3;c++)s.box(0,8.2-c*.53,0,.18,.12,1.4,ma),s.cyl(0,.55+c*.15,0,.126,.08,16751158,.66);s.box(.04,3.11,0,.31,.64,.44,po);let o=r<0?1:-1;s.rod([0,4.55,0],[o*1.39,4.95,0],.062,po),s.box(o*1.4,4.94,0,.47,.155,.63,ma),s.box(o*1.4,4.85,0,.37,.042,.53,16765081,2.36),s.lamp(o*1.4,4.76,0,16755050,7.1,2.71,4.8);for(let c=0;c<5;c++)s.cable([0,8.39-c*.22,(c%3-1)*.58],[o*10.5,7.86+e()*1.72,d==22?-6.7:3.6],.7+e()*1.38,c===0?.046:.019)}for(let r of[-1,1])for(let d=0;d<3;d++)i.cable([r*4,7.8-d*.22,24],[r*4,8-d*.39,4],1.24+d*.16,.027);for(let[r,d]of oh){let s=t.at(r,0,d,-Math.sign(r)*Math.PI/2);u1(s.at(0,0,.32)),Gt(s.at(.94,0,.82),.79)}for(let[r,d]of[[-4.69,19.84],[4.74,3.98],[-4.54,-12.2],[-19,10],[19,-14],[29.2,19.2]])p1(i.at(r,0,d,Math.PI*.5+.21));for(let[r,d]of[[5,14.2],[-4.9,7.68],[4.83,20.83],[-5,22],[4.92,-20.23],[-19,17],[19.1,15],[25,-10],[-18.9,-15]])Gt(i.at(r,0,d),1.13),Gt(i.at(r-.16,0,d+.65),.75);let n=new hi;for(let r=0;r<8;r++)mh(i.at(25.9+r%2*1.74,0,r===2?8.29:r===3?3.75:22-r*5.56),.97+e()*.36,n);for(let r=0;r<9;r++)mh(i.at(-26.5,0,24-r*6),.87+e()*.23,n);E1(a,n);for(let r=0;r<17;r++){let d=r*2+3;r<12&&Qi(i,20.27,3.75+.39*Math.cos(r*.9),d,.21,16750424)}i.cable([20.27,4.5,3],[20.27,4.5,25],.28);for(let r=0;r<220;r++)i.at(Ji([25,-25],e())+e()*5-2.5,.015,e()*44-20,e()*6).floor(0,0,0,.08,.15,12870454,.46);for(let r of[-1,1]){let d=i.at(r*30.5,0,-25);d.wall(0,0,.18,12);for(let s=0;s<11;s++)d.cyl(0,.58,s-5,.051,1.16,ma);d.box(0,1.18,0,.09,.09,11,ma)}i.wall(0,-30.5,63,.35);for(let r=-15;r<=15;r++){let d=i.at(r*2,0,-30.42);d.cyl(0,.6,0,.052,1.2,ma),r%4===0&&(d.cyl(0,1.3,0,.142,.27,7924479,1.38),d.lamp(0,1.32,0,5956351,4.5,1.13,1.8))}for(let r=0;r<4;r++)i.box(0,r*.3+.25,-30.42,61,r===3?.09:.035,.065,ma);for(let r of[-1,1])for(let d=0;d<4;d++){let s=i.at(r*(6+d*6),0,-28.4);for(let o=0;o<5;o++)s.box(0,.49,o*.14,2.15,.082,.112,9919305);for(let o=0;o<3;o++)s.box(0,.69+o*.14,.6,2.15,.095,.105,9919305);for(let o of[-1,1])s.box(o*.78,.32,.35,.081,.64,.5,po);s.wall(0,.32,2.19,.72)}B0(t.at(9,0,-29.2,3.28),3294050,12155749,16737086),B0(t.at(-22,0,14,1.58),2433852,12419939,5913701)})}function mo(a,e,t,i,n,r){let d=new dr(e.map(l=>new Q(l[0],0,l[1])),!0,"centripetal"),s=d.getLength(),o=a.batch(l=>B0(l.at(),i,11957079,n,!0)),{legs:c,shadow:h}=Jb(a,o);a.animations.push(l=>{let f=l*r+t,u=f*Se/1.27,m=f/s%1,b=d.getPointAt(m),p=d.getTangentAt(m);h.position.set(b.x,.016,b.z),o.position.copy(b),o.position.y=.028*Math.cos(u*2)+.013,o.rotation.set(0,Math.atan2(p.x,p.z),.025*Math.sin(u),"YXZ");for(let D=0;D<2;D++){let $=u+Math.PI*D;c[D].thigh.rotation.x=-.43*Math.cos($)-.17,c[D].shin.rotation.x=.12+.68*Math.max(0,-Math.sin($-.22))}})}function C1(a){mo(a,[[-2.47,16],[-2.49,7],[-2.45,-4],[-2.44,-20],[-2,-24],[3,-24],[2.52,-17],[2.22,-3],[2.36,8],[2.15,23],[1,28],[-2.23,27]],4.1,3289931,15615297,1.13),mo(a,[[19.72,-21],[20.04,-13],[19.91,-1],[19.87,11],[20.7,24],[23.6,26],[24.32,20],[24.32,13],[23.53,6],[23.27,-13],[23.01,-22],[21,-23]],11,4864598,3233649,.91),mo(a,[[-21,24],[-21,8],[-21,-6],[-20.58,-22],[-23.6,-24],[-24.02,-12],[-24.68,2],[-24.04,18],[-22.83,25]],52.7,6113614,4351852,.99),mo(a,[[-17.6,-24],[-6,-24.72],[12,-24.8],[20,-25.3],[21,-26.25],[12,-26.41],[-12,-26.23],[-19,-25.72]],6.8,3489867,15717018,1.27);let e=a.batch(t=>{let i=t.at();i.box(0,.48,0,17,1.09,4.18,2106167),i.box(0,.94,0,17.2,.17,4.26,16746824,.86),i.box(0,1.88,0,13.6,1.74,3.7,5068647,.35),i.box(0,2.84,0,14,.16,4.01,10596538,.6);for(let r=-6;r<7;r++)i.panel(r,1.99,1.87,.91,.86,16760165,1.54),i.panel(r,2.34,1.89,.89,.11,16776635,1.81),r%3===0&&i.panel(r-.17,1.73,1.92,.29,.32,4665921,.37);i.box(3.88,3.44,0,3.5,1,2.6,5794179,.48),i.panel(3.88,3.56,1.31,3.1,.48,7595775,1.38),i.cyl(.2,4.04,0,.05,2.73,6908789),i.box(.2,5.37,0,.19,.14,.23,16726295,3),i.box(-7,1.54,1.96,.21,.21,.19,16722738,2.71),i.box(8,1.34,1.96,.25,.21,.27,11202303,3);let n=Ve(102);for(let r=0;r<170;r++)i.floor(n()*19-11,.034,2.31+n()*.92,n()*1.31,.056,6864895,.28+n()*.37)});a.animations.push(t=>{e.position.set((t*2.71+51)%148-74,.091*Math.sin(t*.89),-58),e.rotation.z=Math.sin(t*1.44)*.017}),a.batch(t=>{let i=t.at(0,0,-81);for(let n=-64;n<=64;n+=5)i.cyl(n,1.2,0,.21,2.44,2108487,0,6),i.box(n,2.36,0,.19,.26,.23,n%20?4380671:16728883,2.4);i.box(0,.32,0,144,.73,.6,2240587);for(let n of[-1,1]){let r=t.at(31*n,9.61,-2.85,-n*Math.PI/2);r.box(0,0,1.6,5.92,5.92,.45,3683656),r.panel(0,0,1.84,4.58,4.61,592154,.13);for(let d of[-1,1])r.box(d*2.37,0,1.89,.075,4.8,.083,16749891,1.64);r.box(0,2.41,1.9,4.79,.088,.083,16749891,1.64)}})}function Jb(a,e){let t=[-1,1].map(n=>{let r=a.batch(s=>s.at().cyl(0,-.17,0,.067,.353,2236983,0,7,.084)),d=a.batch(s=>{let o=s.at();Ue(o,[[-.34,.056,.069],[-.234,.067,.074],[-.19,.061,.068],[-.15,.07,.075],[-.066,.074,.081],[.036,.073,.075]],1710894,0,10,.055),ga(o.at(0,-.395,0))});return e.add(r),r.add(d),r.position.set(.106*n,.727,0),d.position.y=-.343,{thigh:r,shin:d}}),i=new st(new nr(.43,14),new hn({color:526099,transparent:!0,opacity:.5,depthWrite:!1}));return i.rotation.x=-Math.PI*.5,i.layers.set(1),a.scene.add(i),{legs:t,shadow:i}}var S1=`
uniform float phase;
varying vec2 st;
varying float opacity;
vec3 swim(vec3 p){
  float a=p.x,f=p.y,w=abs(a);
  float flap=phase-2.55*w-1.26*f;
  float tip=pow(w,1.6);
  float leading=-4.72+6.55*pow(w,1.52);
  float chord=10.3*pow(max(0.,1.-w),.72);
  float x=leading+f*chord;
  float z=a*(10.45-1.5*tip*pow(sin(flap),2.));
  float camber=sin(3.141593*f);
  float y=.83*camber*(1.-w)+.36*w+tip*4.03*sin(flap)+.18*sin(flap);
  if(p.z<0.){
    y-=1.56*camber*pow(1.-w,3.);
  }
  if(p.z>1.5){
    x=5.12+11.8*f;
    z=1.85*f*f*sin(phase-6.*f);
    y=.19+sin(phase*.68-5.*f)*f*1.34;
  }
  if(p.z>2.5){
    x=-3.69-2.65*f;
    z=a*(1.49-.71*f*f);
    y=.1-.42*sin(f*3.4)+.29*f*sin(phase);
  }
  return vec3(x,y,z);
}`,xb=S1+`
void main(){
  st=position.xy;
  opacity=position.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(swim(position),1.);
}`,Xb=`
uniform float phase;
uniform float strength;
varying vec2 st;
varying float opacity;
void main(){
  float w=abs(st.x), f=st.y;
  float rim=pow(1.-min(1.,min(f,1.-f)*2.),9.);
  float striation=pow(abs(cos(w*63.+f*3.2+1.5*sin(w*5.-phase))),16.);
  float pulse=.5+.5*sin(14.*w+7.*f-2.*phase);
  vec3 blue=mix(vec3(.13,.33,.97),vec3(.15,.95,1.),w);
  vec3 col=mix(blue,vec3(.56,1.,1.),rim);
  gl_FragColor=vec4(col,strength*(.098+.43*rim+.155*striation*pulse+.12*w*w));
}`;function F1(a){let e=Ve(156),t=new ht,i=[],n=[],r=76,d=32;for(let l of[1,-1])for(let f=0;f<=r;f++)for(let u=0;u<=d;u++){let m=i.length/3;i.push(2*f/r-1,u/d,l),f>0&&u>0&&n.push(m-d-2,m-1,m,m,m-d-1,m-d-2)}t.setAttribute("position",new ze(i,3)),t.setIndex(n);let s=[];for(let l=0;l<12e3;l++){let f=e()*2-1;s.push(f,e(),e()>.26?1:-1)}for(let l=0;l<700;l++){let f=l/350-1;s.push(f,0,1,f,1,1),s.push(0,l/700,2),l%2===0&&s.push(1,l/700,3,-1,l/700,3)}let o=new ht;o.setAttribute("position",new ze(s,3));let c=0,h=Array.from({length:3},(l,f)=>{let u={phase:{value:0},strength:{value:0},height:{value:800}},m={transparent:!0,depthWrite:!1,blending:kt,uniforms:u},b=new st(t,new we({...m,side:Ct,vertexShader:xb,fragmentShader:Xb})),p=new $i(o,new we({...m,vertexShader:S1+`
    uniform float height;
    void main(){
      st=position.xy;
      vec4 eye=modelViewMatrix*vec4(swim(position),1.);
      float id=float(gl_VertexID);
      float glint=pow(.5+.5*sin(id*43.55+phase*1.86),12.);
      float scale=length(modelMatrix[0].xyz);
      opacity=.6*glint+.12;
      if(position.z>1.5)opacity=.39*(1.1-position.y*.88);
      float radius=position.z==3.?.13:.032+.034*glint;
      gl_PointSize=clamp(scale*height*radius/max(.1,-eye.z),.73,10.);
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`
    uniform float strength;
    varying vec2 st;
    varying float opacity;
    void main(){
      float p=max(0.,1.-length(gl_PointCoord*2.-1.));
      gl_FragColor=vec4(mix(vec3(.2,.74,1.46),vec3(.65,1.,1.25),p),strength*opacity*p);
    }`}));return b.frustumCulled=p.frustumCulled=!1,b.add(p),b.scale.setScalar([1,.43,.29][f]),a.scene.add(b),{body:b,uniforms:u}});a.animations.push((l,f)=>{c+=f;for(let u=0;u<h.length;u++){let{body:m,uniforms:b}=h[u],p=c-1.8*u,D=(p+3.5)%56/56;if(m.visible=p>0,!m.visible)continue;let $=Se*D,I=[1,.43,.29][u];m.position.set(-10+49*Math.cos($+.46),14+4*Math.sin($*2)+u*3.6,-60+13*Math.sin($)+u*1.4),m.rotation.order="YXZ",m.rotation.y=Math.atan2(13*Math.cos($),49*Math.sin($+.46)),m.rotation.x=.33*Math.sin($+.3)+.16,m.rotation.z=-.05+.115*Math.sin($*2),b.phase.value=l*(1.51+.22*u)+u*2.4,b.strength.value=ge(p/2.4)*(.9+I*.35),b.height.value=a.main.height}})}var Hi=4868193,yi=1446951,Jr=16760160,Qb=16768432;function g1(a){a.box(0,.48,0,.17,.94,.18,yi),a.box(0,.08,0,.48,.15,.4,Hi),a.box(0,1.12,0,.74,1.23,.4,Hi),a.panel(0,.74,.211,.72,.46,16777215,-.28,"ducts"),a.box(0,1.31,.22,.72,.74,.08,yi),a.panel(0,1.302,.27,.593,.662,16777215,1.24,"relay"),a.box(0,1.62,.056,.68,.09,.55,yi),a.box(0,1.46,.2,.45,.064,.023,yi),a.box(0,1.475,.22,.4,.027,.02,Qb,1.8),a.lamp(0,1.28,.33,Jr,2.67,1.09,1.15),a.wall(0,0,.58,.4)}function yb(a,e,t){let i=(n,r,d,s,o,c,h,l=-.4)=>{Ue(a.at(n,r,d),Array.from({length:11},(f,u)=>{let m=(u/10-.5)*Math.PI;return[Math.sin(m)*o,Math.cos(m)*s,Math.cos(m)*c]}),h,l,18)};a.shade(0,.004,0,.61,.48),i(0,.172,-.044,.139,.189,.146,e),i(0,.237,.032,.106,.141,.091,t),i(0,.414,.027,.15,.128,.136,e);for(let n of[-1,1]){i(n*.094,.101,-.05,.066,.104,.148,e),i(n*.05,.139,.083,.042,.115,.05,e),i(n*.056,.031,.134,.044,.028,.067,t),a.rod([n*.088,.479,.013],[n*.131,.614,.021],.063,e,-.4,.006,12,!0),a.rod([n*.089,.497,.045],[n*.129,.594,.034],.032,13400169,-.4,.004,10,!0),i(n*.033,.385,.153,.041,.034,.022,t),i(n*.061,.435,.15,.027,.029,.009,4334103),i(n*.061,.433,.155,.022,.022,.009,12175966,.83),i(n*.061,.435,.164,.013,.022,.006,461080),i(n*.064,.444,.169,.0048,.0048,.003,16777173,1.43);for(let r=0;r<3;r++)a.rod([n*.048,.383,.175],[n*.184,.356+r*.022,.192],.0015,t,.86,37e-5);a.rod([0,.399,.175],[.011*n,.394,.178],.006,9060665,.83,.007),a.rod([n*.097,.443,.131],[n*.146,.459,.072],.009,5584680,-.4,.003),a.rod([n*.113,.422,.124],[n*.146,.432,.054],.009,5584680,-.4,.003)}a.cyl(0,.313,.019,.119,.031,11802657,.85,25),i(0,.287,.137,.017,.02,.014,Jr,1.26)}function vb(a,e){a.box(0,-.011,0,12.38,.13,13,Hi);for(let d=-8;d<=8;d++)for(let s=-8;s<=8;s++)a.floor(d*.71,.061,s*.738,.695,.726,(d+s)%2?3817553:4014932);for(let d of[-1,1]){for(let s=0;s<3;s++)a.box(0,.2+.41*s,d*6.37,12.2,.052,.065,Hi),a.box(6.04*d,.2+.41*s,0,.06,.052,12.78,Hi);for(let s=-6;s<=6;s++)a.box(s,.56,d*6.37,.05,1.13,.054,Hi),a.box(d*6.04,.56,s,.053,1.13,.05,Hi)}let t=a.at(3.1,0,5.04,Math.PI);t.box(0,1.73,0,3.53,3.45,2.76,5984868),t.box(0,3.48,0,3.89,.24,3,yi),t.box(0,1.39,1.43,2.36,2.8,.23,yi),t.wall(0,0,3.53,3.08,!0);for(let d of[-1,1])t.box(.54*d,1.36,1.61,1.04,2.59,.15,Hi);t.box(0,2.88,1.53,2.04,.09,.21,Jr,1.35),t.panel(0,3.17,1.411,1.68,.36,16777215,1,"sky"),t.lamp(0,2.42,2,16746564,5.6,2.35,2.4);let i=a.at(-4.01,-.342,-4);i.box(0,.53,0,1.54,1.05,.7,6566721),i.wall(0,0,1.53,.7,!0),i.panel(0,.724,.359,1.51,.67,16777215,-.22,"ducts"),i.at(.779,.678,0,Math.PI/2).panel(0,0,0,.682,.718,16777215,-.23,"sticker");for(let d of[-1,1])i.cable([d*.35,1.52,.09],[d*.78,.55,.23],.8,.032),i.box(d*.578,1.488,.25,.041,.587,.067,yi);i.box(0,1.1,0,1.86,.14,.89,yi),i.box(0,1.46,0,1.19,.62,.49,Hi),i.panel(-.19,1.46,.26,.51,.48,16777215,1.29,"relay");for(let d=0;d<7;d++)i.box(.19+d*.05,1.56,.26,.022,.13,.027,d<4?16750638:16725291,1.16);for(let d=0;d<2;d++)i.rod([.23+d*.18,1.32,.22],[.23+d*.18,1.32,.35],.068,yi,0,.068,8,!0);i.lamp(0,1.75,.66,16746305,5,2.1,2.2);let n=a.at(-5.28,0,1.3);n.wall(0,0,.86,.82,!0);for(let d=0;d<4;d++){let s=n.at(0,0,0,d*Se/4);s.rod([.38,0,.38],[.09,8,.09],.065,Hi);for(let o=0;o<8;o++){let c=.38-.036*o,h=.38-.036*(o+1);s.rod([c,o,c],[-h,o+1,h],.027,Hi)}}n.cyl(0,9.65,0,.037,3.6,Hi),n.cyl(0,11.44,0,.12,.22,16718123,2.67),n.lamp(0,11.45,0,16720180,1.7,1.45,2.78),a.cable([-5.28,4,1.3],[3.1,3.69,4.58],.71);for(let d=0;d<8;d++){let s=(d+.5)/8;Qi(a,-5.28+8.38*s,3.72-.31*s-.71*4*s*(1-s),1.3+3.28*s,.14,16744518)}for(let d=0;d<6;d++){let o=d*1.22-4.4;Gt(a.at(5.23,0,o),.77),a.wall(5.23,o,.47,.47,!0)}let r=a.at(-.56,0,-4.68);r.box(0,.47,0,2.81,.15,.64,8930630);for(let d of[-1,1])r.box(d*1.05,.27,0,.085,.54,.54,Hi);for(let d=-3;d<=3;d++)r.box(0,.558,d*.092,2.774,.033,.081,9000011);for(let d of[-1,1])r.box(d*1.17,.404,.287,.16,.047,.04,16747574,1.45);r.wall(0,0,2.8,.69,!0),r.wall(1.04,-.63,.66,.61,!0),B0(r.at(1.04,.06,-.66,3.3),4806503,12420210,11741218,!1,"aya",e),r.lamp(.4,2.5,-.66,16750935,5,2.45,1.25),r.box(-1,.88,0,.44,.68,.33,yi),r.panel(-1,1.06,.168,.41,.29,16777215,-.28,"sticker"),r.panel(-1,.89,.171,.33,.33,16777215,1.41,"relay")}function J1(a,e,t){a.batch(d=>{g1(d.at(18.99,0,-17.6,Math.PI/2)),g1(d.at(-18.99,0,22.9,-Math.PI/2));let s=d.at(-10.8,0,-3.5);s.cyl(0,1.22,0,.062,2.44,Hi),s.box(0,1.6,0,1.04,1.51,.18,yi);for(let c of[0,Math.PI])s.at(0,0,0,c).panel(0,1.6,.106,.93,1.36,16777215,.88,"schedule");s.loop(0,2.46,0,.27,.072,16747593,1.95),s.lamp(0,2.32,.3,16750407,4.5,2.02,2.7),s.wall(0,0,1,.2);let o=d.at(23.45,0,9.5);for(let c of[-1,1])o.box(c*1.34,1.7,0,.16,3.42,.16,10171683),o.box(c*1.34,.19,0,.27,.38,.27,yi),o.wall(c*1.34,0,.24,.24),o.box(c*1.34,1.13,0,.18,.092,.18,16770683,.68),Qi(o,c*1.76,2.88,0,.225,16733505);o.box(0,3.55,0,4.38,.22,.59,yi),o.box(0,3.39,0,4.08,.14,.39,10826790),o.lamp(0,2.5,0,16757609,5,1.42,2.33),vb(d.at(-11.8,gr,-14.5),a)});for(let d=0;d<7;d++){let s=a.batch(o=>{let c=o.at(),h=-.39-.14*(d%3);c.cyl(0,h*.5,0,.009,-h,Jr,.68,4),c.cyl(0,h,0,.119,.148,11926271,.76,10,.055),c.cyl(0,h-.075,0,.13,.031,9101311,1.26),c.box(0,h-.264,0,.068,.32,.012,d%2?Jr:16736861,.97)});s.position.set(23.45+(d-3)*.32,3.32,9.5),a.animations.push(o=>{s.rotation.z=.26*Math.sin(o*2.53+d*1.15)*(.66+.33*Math.sin(o*1.8)),s.rotation.x=Math.sin(o*1.4+d)*.17})}oo.forEach((d,s)=>{qt(d)||Dh(a,s,e,t)});let i=a.batch(d=>{let s=d.at(18.99,0,-17.6,Math.PI/2);s.box(0,1.7,.25,.61,.065,.046,4521953,2.82);for(let o=0;o<3;o++)s.box(0,1.48-.13*o,.29,.49,.064,.041,2621359,1.67)});a.animations.push(d=>{i.visible=Math.sin(d*3.4)>-.85});let n=Ve(88),r=Array.from({length:8},()=>a.batch(s=>{let o=s.at();for(let c=0;c<17;c++){let h=n()*96-57,l=-n()*39-32,f=n()*29,u=[16741933,16756549,16734757,16763495][c%4],m=.115+n()*.23;o.cyl(h,f,l,m*.87,m*2.56,u,2.2,7,m),o.cyl(h,f-m*1.2,l,m*.71,m*.4,16768892,3,7)}}));a.animations.push(d=>{let s=46+d;r.forEach((o,c)=>{o.position.y=-12+(s*(1.56+c*.1)-c*1.1+84)%84,o.position.x=Math.sin(d*.18+c*1.23)*3.4})})}function Dh(a,e,t,i){let n=oo[e],[r,d]=n,s=e===1?.54:e===3?.513:e===4?.529:0,o=[15110229,14603719,4341851,13470545,12892858][e],c=a.batch(l=>{yb(l.at(),o,16766136),l.at().lamp(r,s+.56,d,16749146,2.9,.96)}),h=a.batch(l=>{l.at().rod([0,0,0],[.15,.04,-.15],.041,o,.4),l.at().rod([.15,.04,-.15],[.34,.12,-.12],.036,o,.4,.025)});c.add(h),h.position.set(0,.08,-.07),c.position.set(r,s,d),c.rotation.y=[1.8,.5,Math.PI,2.1,1.4][e],a.animations.push((l,f)=>{h.rotation.x=Math.sin(l*3)*.53,h.rotation.y=Math.sin(l*1.51)*.35;let u=t.pet===e?Math.max(0,1-(l-t.catAt)/1.55):0;c.rotation.x=-.165*u,c.rotation.z=.095*u*Math.sin(7*l),c.scale.y=1+.094*u+.018*Math.sin(l*2.8);let m=i();if(xi(m,n)<4){let b=Math.atan2(m[0]-r,m[1]-d)-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(b),Math.cos(b))*ge(f*4)}})}function x1(a){let e=new Set;try{let t=JSON.parse(a??"[]");if(Array.isArray(t))for(let i of Xi)t.includes(i)&&e.add(i)}catch{}return e}function X1(a,e,t){if(t||a.size===Xi.length)return!1;let i=qt(e);return!i||a.has(i)||e[0]*Vt[i].side<l0(i)+.16?!1:(a.add(i),!0)}function Ph(a,e){let t=document.createElement("a"),i=URL.createObjectURL(a);t.download=e,t.href=i,t.click(),setTimeout(()=>URL.revokeObjectURL(i),6e4)}function Yb(){if(!(typeof MediaRecorder>"u"||!HTMLCanvasElement.prototype.captureStream))return["video/mp4;codecs=avc1.420033,mp4a.40.2","video/webm;codecs=vp8,opus","video/mp4","video/webm"].find(a=>MediaRecorder.isTypeSupported(a))}var Do=class{recorder;mime=Yb();finish=0;busy=!1;status="";stop(){this.recorder?.state==="recording"&&this.recorder.stop()}start(e,t,i){if(!this.mime||this.busy)return;let n=e.captureStream(30),r=t.context.createMediaStreamDestination();t.connect(r);for(let s of r.stream.getAudioTracks())n.addTrack(s);let d=()=>{for(let s of n.getTracks())s.stop();t.disconnect(r),this.busy=!1};try{let s=this.recorder=new MediaRecorder(n,{mimeType:this.mime,videoBitsPerSecond:72e5,audioBitsPerSecond:16e4}),o=[];s.ondataavailable=h=>{h.data.size>0&&o.push(h.data)},s.onstop=()=>{if(clearTimeout(c),d(),!o.length){this.status="Recording unavailable";return}let h=s.mimeType.includes("mp4")?".mp4":".webm";Ph(new Blob(o,{type:s.mimeType}),i+h),this.status="Postcard captured"},s.onerror=()=>{this.status="Recording unavailable"},s.start(500),this.finish=performance.now()+8e3,this.status="",this.busy=!0;let c=setTimeout(()=>this.stop(),8e3)}catch{d(),this.status="Recording unavailable"}}};var Q1=new Map;function Re(a){let e=Q1.get(a);return e||(e=document.querySelector(a),Q1.set(a,e)),e}var Po=class{constructor(e){this.canvas=e;window.addEventListener("keydown",c=>{if(!(c.metaKey||c.altKey||c.ctrlKey||c.repeat)){if(c.code==="Escape"){if(c.preventDefault(),performance.now()-this.lostAt<75)return}else this.active&&!["KeyP","KeyM"].includes(c.code)&&this.lock();if(this.intercept(c.code)){c.preventDefault();return}if(this.mode==="menu"||this.mode==="paused"){c.code==="Enter"&&!(document.activeElement instanceof HTMLButtonElement)&&(c.preventDefault(),this.start()),this.mode==="paused"&&c.code==="Escape"&&this.start();return}this.active&&(this.keys.add(c.code),["Space","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Tab"].includes(c.code)&&c.preventDefault(),(c.code==="Escape"||c.code==="KeyP")&&this.pause(),c.code==="KeyR"&&this.mode==="photo"&&this.record(),c.code==="KeyF"&&this.mode==="photo"&&this.capture(),c.code==="KeyE"&&this.mode==="playing"&&this.action())}}),window.addEventListener("keyup",c=>this.keys.delete(c.code)),document.addEventListener("pointerlockchange",()=>{let c=document.pointerLockElement===e;if(c&&(this.requesting=!1,!this.active)){this.release();return}!c&&this.previousLock&&this.active&&(this.lostAt=performance.now(),this.pause()),this.previousLock=c}),document.addEventListener("pointerlockerror",()=>{this.requesting=!1}),window.addEventListener("blur",()=>{this.active&&this.pause()});let t=-1,i=[0,0],n=0;e.addEventListener("pointerdown",c=>{if(this.active&&(c.pointerType==="touch"&&(this.touch=!0),c.button===0)){if(!this.touch&&!document.pointerLockElement&&typeof this.canvas.requestPointerLock=="function"){this.lock();return}if(document.pointerLockElement)this.mode==="playing"?this.action():this.capture();else{if(t!==-1)return;i=[c.clientX,c.clientY],t=c.pointerId,n=0,e.setPointerCapture(t)}}});let r=c=>{t===c.pointerId&&(t=-1,this.active&&n<5&&c.type==="pointerup"&&this.mode==="playing"&&this.action())};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointermove",c=>{if(!document.pointerLockElement&&t===c.pointerId&&this.active){let h=c.clientX-i[0],l=c.clientY-i[1];n+=Math.abs(h)+Math.abs(l),i=[c.clientX,c.clientY],this.look(h,l,this.touch?.0055:.0036)}}),document.addEventListener("mousemove",c=>{this.active&&(document.pointerLockElement===e||!this.touch&&t<0&&c.target===e)&&this.look(c.movementX,c.movementY,.0023)}),e.addEventListener("wheel",c=>{this.mode==="photo"&&(this.zoom=ge(this.zoom+c.deltaY*.033,18,86))});let d=Re("#pad"),s=Re("#pad i"),o=c=>{if(!d.hasPointerCapture(c.pointerId))return;let h=d.getBoundingClientRect(),l=c.clientX-h.left-h.width/2,f=c.clientY-h.top-h.height/2,u=1/Math.max(42,Math.hypot(l,f));this.axis=[l*u,f*u],s.style.transform="translate("+l*u*38+"px,"+f*u*38+"px)"};d.onpointerdown=c=>{d.setPointerCapture(c.pointerId),o(c)},d.onpointermove=o,d.onlostpointercapture=()=>{this.axis=[0,0],s.style.transform=""},Re("#touchListen").onclick=()=>this.intercept("KeyM"),Re("#touchPause").onclick=()=>this.pause(),Re("#prompt").onpointerdown=()=>this.action(),Re("#sensitivity").oninput=c=>this.sensitivity=Number(c.target.value)}canvas;mode="boot";keys=new Set;yaw=0;pitch=.074;sensitivity=1;zoom=54;previousLock=!1;lostAt=-1/0;requesting=!1;touch=matchMedia("(pointer: coarse)").matches;axis=[0,0];action=()=>{};pause=()=>{};start=()=>{};capture=()=>{};record=()=>{};intercept=e=>!1;get active(){return this.mode==="playing"||this.mode==="photo"}set(e){this.mode=e,this.keys.clear(),this.axis=[0,0],document.body.className=e+(this.touch?" touch":""),Re("#title").inert=e!=="menu",Re("#pause").inert=e!=="paused",Re("#hud").inert=e!=="playing",this.active||this.release()}release(){this.previousLock=!1,this.requesting=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock()}lock(){if(!(!this.active||this.touch||document.pointerLockElement||this.requesting||!this.canvas.requestPointerLock)){this.requesting=!0;try{this.canvas.requestPointerLock()?.catch(()=>{this.requesting=!1})}catch{this.requesting=!1}}}look(e,t,i){let n=this.sensitivity*i*(this.mode==="photo"?this.zoom/66:1);this.yaw-=e*n,this.pitch=ge(this.pitch-t*n,-1.45,1.4)}held(e){return this.keys.has(e)}movement(e){let t=s=>Number(this.held(s));this.yaw+=(t("ArrowLeft")-t("ArrowRight"))*e*1.92,this.pitch=ge(this.pitch+(t("ArrowUp")-t("ArrowDown"))*e*1.21,-1.45,1.4);let i=t("KeyD")-t("KeyA")+this.axis[0],n=t("KeyS")-t("KeyW")+this.axis[1],r=t("ShiftLeft")||t("ShiftRight")||Math.hypot(...this.axis)>.93,d=(r?5.55:3.08)/Math.max(1,Math.hypot(i,n));return{dx:(i*Math.cos(this.yaw)+n*Math.sin(this.yaw))*d,dz:(-i*Math.sin(this.yaw)+n*Math.cos(this.yaw))*d,sprint:r}}};var _0=.29;function v1(a,e,t,i,n){let r=Math.max(1,Math.ceil(Math.hypot(e,t)/.13)),d=n?[-17.61,-20.62,-6,-8.42]:[-39.35,-30,55.4,31.43];for(let s=0;s<r;s++){a[0]+=e/r,a[1]+=t/r;for(let o=0;o<2;o++){for(let[c,h,l,f]of i){if(a[0]<c-_0||a[0]>l+_0||a[1]<h-_0||a[1]>f+_0)continue;let u=a[0]-ge(a[0],c,l),m=a[1]-ge(a[1],h,f),b=Math.hypot(u,m);b<_0&&b>1e-5&&(a[0]+=u*(_0/b-1),a[1]+=m*(_0/b-1))}a[0]=ge(a[0],d[0],d[2]),a[1]=ge(a[1],d[1],d[3])}}}var U0=5,O0=57*U0,E0=2*O0+1,y1=(a,e)=>Math.round(a*U0+O0)+Math.round(e*U0+O0)*E0,xr=a=>[(a%E0-O0)/U0,(Math.floor(a/E0)-O0)/U0],Xr=class{constructor(e,t=!1){this.walls=e;this.roof=t}walls;roof;cells;get grid(){if(this.cells)return this.cells;let{walls:e,roof:t}=this,i=this.cells=new Uint8Array(E0**2),n=_0+.064;for(let[r,d,s,o]of e){let c=Math.max(0,Math.ceil((r-n)*U0)+O0),h=Math.min(E0-1,Math.floor((s+n)*U0)+O0),l=Math.max(0,Math.ceil((d-n)*U0)+O0),f=Math.min(E0-1,Math.floor((o+n)*U0)+O0);if(!(h<c))for(let u=l;u<=f;u++)i.fill(1,u*E0+c,u*E0+h+1)}for(let r=0;r<i.length;r++){let[d,s]=xr(r);(t?d<-17.5||d>-6||s<-20.5||s>-8.5:Math.abs(d)>30.94&&!qt([d,s])||s<-29.75||s>31)&&(i[r]=1)}return i}recover(e){let[t,i]=e;return this.walls.some(([r,d,s,o])=>Math.hypot(t-ge(t,r,s),i-ge(i,d,o))<_0-.005)||Math.abs(t)>31&&!qt(e)?xr(this.nearest(e)):e}nearest(e){let t=y1(...e);if(!this.grid[t])return t;let i=1/0;for(let n=0;n<this.grid.length;n++)if(!this.grid[n]){let r=xi(xr(n),e);r<i&&(i=r,t=n)}return t}clear(e,t){let i=Math.ceil(xi(e,t)*U0*3);for(let n=1;n<i;n++)if(this.grid[y1(e[0]+(t[0]-e[0])*n/i,e[1]+(t[1]-e[1])*n/i)])return!1;return!0}path(e,t){let i=this.nearest(t),n=this.nearest(e),r=new Int32Array(this.grid.length),d=new Int32Array(r.length).fill(-1),s=0,o=1;for(r[0]=n,d[n]=n;s<o;){let f=r[s++];if(f===i)break;for(let u of[1,-1,E0,-E0])!this.grid[f+u]&&d[f+u]===-1&&(r[o++]=f+u,d[f+u]=f)}if(d[i]===-1)return[];let c=[];for(let f=i;f!==n;f=d[f])c.push(xr(f));c.push(xr(n));let h=[[...e]],l=c.length-1;for(;l>0;){let f=0;for(;f<l-1&&!this.clear(c[l],c[f]);)f++;h.push(c[f]),l=f}return h.push([...t]),h}};var Y1="./assets/bluehour-6WGECNNK.mp3";var N1="./assets/trio-7WDZBXR3.mp3";var k1="./assets/nocturne-MXSLWVTU.mp3";var j1="./assets/rain-MLW4EKUM.mp3";var V1="./assets/porcelain-HEQAKG2S.mp3";var Z1="./assets/glass-PIQFMH7E.mp3";var K1="./assets/rail-FFRWFGMJ.mp3";var w1="./assets/coffee-JJDIF4M7.mp3";var _1="./assets/diner-HLBGF6A6.mp3";var O1="./assets/gamehall-IE4FQEJN.mp3";var q1="./assets/bite-3YOPGWBV.mp3";var G1="./assets/cat-MO667NTY.mp3";var z1="./assets/steps-2ZRD3TE4.mp3";var W1={bluehour:Y1,nocturne:k1,trio:N1,rain:j1,porcelain:V1,glass:Z1,rail:K1,coffee:w1,diner:_1,gamehall:O1,bite:q1,cat:G1,steps:z1},eu=new WeakMap,Qr=(a,e,t,i=.15)=>{let n=eu.get(a);n===e||n!==void 0&&e!==0&&Math.abs(e-n)<5e-4||(eu.set(a,e),a.setTargetAtTime(e,t.currentTime,i))},bo=class{context;master;output;reverb;buffers={};loops={};music=!0;muted=!1;failed=!1;monitor;spectrum=new Float32Array(1024);trioStart=0;filmStart=0;get filmTime(){return this.context&&this.loops.bluehour?this.context.currentTime-this.filmStart:void 0}readStage(e){if(!this.monitor||!this.context)return{time:e,low:.35,mid:.27,high:.2};this.monitor.getFloatFrequencyData(this.spectrum);let t=(i,n,r)=>{let d=-1/0,s=this.context.sampleRate/this.monitor.fftSize;for(let o=Math.ceil(i/s);o<n/s;o++)d=Math.max(d,this.spectrum[o]);return ge((d-r)/29)};return{time:this.context.currentTime-this.trioStart,low:t(42,158,-57),mid:t(315,1290,-60),high:t(3700,9200,-83)}}rainFilter;lastStep=-1;trainFired=!1;prevRailX=-1/0;train;async start(){try{if(this.context){await this.context.resume();return}let e=this.context=new AudioContext;await e.resume();let t=this.master=e.createGain(),i=this.output=e.createDynamicsCompressor();t.connect(i),i.connect(e.destination),t.gain.value=this.muted?0:.92;let n=e.createBuffer(2,Math.floor(e.sampleRate*1.65),e.sampleRate);for(let c=0;c<2;c++){let h=n.getChannelData(c);for(let l=1600;l<h.length;l++)h[l]=(Math.random()*2-1)*(1-l/h.length)**3}let r=e.createConvolver();r.buffer=n,this.reverb=e.createGain(),this.reverb.gain.value=.32,this.reverb.connect(r),r.connect(t);let d=new Set(["rain","nocturne","steps"]),s=Object.keys(W1).sort((c,h)=>Number(d.has(h))-Number(d.has(c))),o=async()=>{for(let c=s.shift();c;c=s.shift()){let h=await fetch(W1[c]),l=this.buffers[c]=await e.decodeAudioData(await h.arrayBuffer());["rain","diner","gamehall"].includes(c)&&this.join(l,1.5),["nocturne","rain","porcelain","glass","coffee","trio","bluehour","diner","gamehall"].includes(c)&&(this.loops[c]=this.play(c,0,0,0,1,!0))}};await Promise.all([o(),o()])}catch(e){console.warn("Audio unavailable",e),this.failed=!0}}join(e,t){let i=Math.floor(e.sampleRate*t);for(let n=0;n<e.numberOfChannels;n++){let r=e.getChannelData(n);for(let d=0;d<i;d++){let s=r.length-i+d,o=d/i*Math.PI/2;r[s]=Math.cos(o)*r[s]+Math.sin(o)*r[d]}}}play(e,t,i=0,n=0,r=1,d=!1,s=0,o=0){let c=this.context,h=this.buffers[e];if(!c||!h||!this.master||!this.reverb)return;let l=c.createBufferSource(),f=c.createGain(),u=c.createStereoPanner();f.gain.value=t,u.pan.value=s,l.buffer=h,l.loop=d,l.playbackRate.value=r,d&&["rain","diner","gamehall"].includes(e)&&(l.loopStart=1.5),e==="trio"&&(this.monitor=c.createAnalyser(),this.monitor.fftSize=this.spectrum.length*2,this.monitor.smoothingTimeConstant=.43,this.trioStart=c.currentTime,l.connect(this.monitor)),l.connect(u),u.connect(f),e==="rain"?(this.rainFilter=c.createBiquadFilter(),this.rainFilter.frequency.value=16e3,f.connect(this.rainFilter).connect(this.master)):f.connect(this.master),e!=="trio"&&e!=="bluehour"&&e!=="coffee"&&e!=="nocturne"&&e!=="rain"&&f.connect(this.reverb);let m=c.currentTime+o;return n>0&&(f.gain.setValueAtTime(0,m),f.gain.linearRampToValueAtTime(t,m+.025),f.gain.setValueAtTime(t,m+n/r-.072),f.gain.linearRampToValueAtTime(0,m+n/r)),e==="bluehour"&&(this.filmStart=m),l.start(m,i,n||void 0),{source:l,gain:f,pan:u}}foot(){let e=[3.11,3.8,4.33,4.91,5.33,5.91];this.lastStep=(this.lastStep+1+Math.floor(Math.random()*4))%e.length,this.play("steps",.38,e[this.lastStep],.38,.9+Math.random()*.18,!1,this.lastStep%2?.18:-.18)}cabinet(e){let t=this.context;if(!t||!this.master||this.muted)return;let i=t.createOscillator(),n=t.createGain(),r=t.currentTime,[d,s,o]=e==="over"?[173,56,.34]:e==="swim"?[275,514,.092]:e==="start"?[140,571,.19]:[510,851,.128];i.type="triangle",i.frequency.value=d,i.frequency.exponentialRampToValueAtTime(s,r+o),n.gain.setValueAtTime(0,r),n.gain.linearRampToValueAtTime(.071,r+.009),n.gain.exponentialRampToValueAtTime(1e-4,r+o),i.connect(n).connect(this.master),i.start(r),i.stop(r+o+.01)}stamp(){this.play("porcelain",.58,1.35,.51,.79),this.play("glass",.4,.52,1.62,1.16,!1,0,.16)}update(e,t,i,n,r=0){let d=this.context;if(!d||!this.master)return;let s=this.muted||document.hidden?0:.92;Qr(this.master.gain,s,d,.06);let o=M=>ge(((M[0]-e[0])*Math.cos(t)-(M[1]-e[1])*Math.sin(t))/Math.max(.1,xi(M,e)),-.95,.95),c=(M,A,P)=>{M&&(Qr(M.gain.gain,A,d),P&&Qr(M.pan.pan,o(P),d,.08))},h=n.roof?void 0:qt(e),l=M=>n.roof?0:ge(1-xi(e,M)/6)**2,f=h==="cafe"?1:l([-5.9,17.25])*.49,u=h==="arcade"?1:l([-6,11.6])*.52,m=h==="sushi"||h==="belt"?1:Math.max(l([6,18.6]),l([6,6.3]))*.69,b=r===2||h==="jazz"?1:h?0:l([-5.85,5.875])*.69;c(this.loops.trio,this.music?b*.58:0),this.loops.trio&&Qr(this.loops.trio.pan.pan,r?0:o([-12.38,5.87])*(h==="jazz"?.22:.73),d);let p=Math.max(l([8.7,-6.72]),l([-8.69,1.46])*.68),D=r===3?1:h==="cinema"?ge((e[0]-31)/8):0;c(this.loops.bluehour,this.music?D*1.03:0);let $=r===1?1:n.vinyl?f:0;c(this.loops.nocturne,this.music?.25*(1-b)*(1-D)*(1-$)*(1-u*.55):0),c(this.loops.coffee,this.music?$*.36:0),c(this.loops.diner,(m+.43*f+.64*p)*.43),c(this.loops.gamehall,u*.61*(1-b)),c(this.loops.porcelain,.28*(m+p),h?void 0:e[1]<10?[5,6]:[5,17]),c(this.loops.glass,.6*l([23.4,9.55]),[23.4,9.55]),this.rainFilter&&Qr(this.rainFilter.frequency,h?1400:15900,d,.28);let I=h?.24:Math.abs(e[1]+2.85)<1.9?.55:.92;c(this.loops.rain,I*(r?.11:1-.87*D)*(n.snow?.13:1));let L=i-e[0];i<this.prevRailX-100&&(this.trainFired=!1),this.prevRailX=i,!this.trainFired&&L>-85&&L<73&&this.buffers.rail&&(this.train=this.play("rail",0,Math.max(0,6.67+L/13)),this.trainFired=!0),c(this.train,(.21+.68*ge(1-Math.abs(e[1]+2.85)/33))*(n.roof?.43:h?.22:1)*(1-D*.85),[i,-2.85])}};var vi=1360,Sn=928,Mt=a=>vi*.5+a*15.5,ot=a=>505+a*12.75,e$="#ffcf90",yr="#fff4db",bh="#101c2b",t$={jazz:"M9 18V5l12-3v13 M9 9l12-3 M9 18a3.5 2.8 0 1 0-7 0 3.5 2.8 0 1 0 7 0 M21 15a3.5 2.8 0 1 0-7 0 3.5 2.8 0 1 0 7 0",cafe:"M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z M17 10h2a3 3 0 0 1 0 6h-2 M2 22h17 M7 6c3-1-2-3 1-5 M12 6c3-1-2-3 1-5",sushi:"M2 13Q2 6 12 6T22 13H2 M4 13v3q0 3 4 3h8q4 0 4-3v-3 M11 6l-4 7 M16 7l-4 6 M20 9l-3 4",belt:"M2 12v4c0 7 20 7 20 0v-4 M2 11c1 5 19 5 20 0 M5 11V8c0-6 14-6 14 0v3 M11 4v9 M14 4v9",arcade:"M8 6h8q5-1 6 10c1 5-3 6-6 1H8c-3 5-7 4-6-1Q3 5 8 6z M6 12h5 M8.5 9.5v5 M16 13h.5 M18.5 10.5h.5",shop:"M3 13v8h18v-8 M3 3h18l2 6q-2 5-5.5 1-3 4-5.5 0-3 4-5.5 0Q3 14 1 9z M9 21v-6h6v6",tide:"M2 12Q9 2 17 10L22 7v10l-5-3Q9 22 2 12z M7 11h.5 M13 8q4 4 0 8 M3 4q2 1 4 0 M7 21q2-1 4 0",cinema:"M2 9h20v12H2z M2 9L1 5l19-4 1 4z M7 4l-2 4 M13 3l-2 4 M19 2l-2 4 M10 12l5 3-5 3z",tech:"M4 18a2 2 0 0 1-2-2v-4a10 10 0 0 1 20 0v4a2 2 0 0 1-2 2 M4 13a2 2 0 0 1 4 0v6a2 2 0 0 1-4 0z M16 13a2 2 0 0 1 4 0v6a2 2 0 0 1-4 0z",laundry:"M4 2h16v20H4z M4 7h16 M7 4.5h1 M11 4.5h.5 M17 14a5 5 0 1 0-10 0 5 5 0 1 0 10 0 M8 14q2-2 4 0t4 0",garden:"M6 17C0 2 15 7 21 2q0 19-13 16 M3 22l12-12",ramen:"M2 12h20q-1 9-10 9T2 12z M8 11l12-9 M12 11l10-6 M5 3v5 M9 2v4",dango:"M3 22l5-5 M12 15a3 3 0 1 0-6 0 3 3 0 1 0 6 0 M16.5 10.5a3 3 0 1 0-6 0 3 3 0 1 0 6 0 M21 6a3 3 0 1 0-6 0 3 3 0 1 0 6 0"},i$=Object.fromEntries(Object.entries(t$).map(([a,e])=>[a,new Path2D(e)])),$h={jazz:"#ff9eae",cafe:"#7ce1c6",sushi:"#ff9575",belt:"#ffc788",arcade:"#d3a5ff",shop:"#82ddbb",tide:"#71dfee",cinema:"#ffbb7c",tech:"#7eddfc",laundry:"#99bfff",garden:"#afd7a5",ramen:"#ffaf80",dango:"#ffaeac"};function tu(a,e,t,i,n){let r=a.getContext("2d",{alpha:!1}),d=a.parentElement,s=Math.min(2,Math.max(1,Math.ceil(a.clientWidth*devicePixelRatio/vi)));(a.width!==vi*s||a.height!==Sn*s)&&(a.width=vi*s,a.height=Sn*s),r.setTransform(s,0,0,s,0,0),r.lineJoin="round",r.lineCap="round";let o=Ve(7163),c=i?void 0:qt(e),h=c&&l0(c)>25?Math.sign(e[0])*(31+(Math.abs(e[0])-31)*11.2/Vt[c].depth):e[0],l=Mt(h),f=ot(e[1]);function u(H,R,E,C,g,S=0,x,k=1.3){r.beginPath(),r.roundRect(H,R,E,C,S),r.fillStyle=g,r.fill(),x&&(r.strokeStyle=x,r.lineWidth=k,r.stroke())}function m(H,R,E=1,C=!1){r.beginPath();for(let[g,S]of H)r.lineTo(g,S);C?(r.fillStyle=R,r.fill()):(r.strokeStyle=R,r.lineWidth=E,r.stroke())}function b(H,R,E,C){r.beginPath(),r.arc(H,R,E,0,Math.PI*2),r.fillStyle=C,r.fill()}function p(H,R,E,C,g,S=600,x=500,k=!1){r.fillStyle=g,r.font=k?C+"px Plex":S+" "+C+"px Manrope",r.textBaseline="middle",r.textAlign="center",r.fillText(H,R,E,x)}function D(H,R,E,C=28){r.save(),r.translate(R-C/2,E-C/2),r.scale(C/24,C/24),r.strokeStyle=$h[H],r.lineWidth=1.85,r.stroke(i$[H]),r.restore()}function $(H,R,E,C){r.save(),r.translate(H,R),r.rotate(E),p(C,0,0,17.5,"#89a7b8",500,256,!0),r.restore()}u(0,0,vi,Sn,"#101e2d");for(let H=0;H<Sn;H+=40)u(0,H,vi,1,"#a9c9ed08");for(let H=0;H<vi;H+=40)u(H,0,1,Sn,"#a9c9ed08");for(let H of[-1,1]){for(let R=0;R<10;R++){let E=ot(-30+R*6.2),C=Mt(H*37.6);u(C-99,E+2,198,75,"#1c2b3d",6,"#30415a");for(let g=0;g<4;g++){let S=C-91+46*g;u(S,E+8,41,63,"#182537",3),u(S+6,E+13,29,2,"#324457"),o()<.61&&u(S+9,E+23,22,19,"#213046",2)}}for(let[R,E]of[[-14.5,13],[14.5,23]]){let C=Mt(11.8*H),g=ot(R),S=E*12.75;if(u(C-113,g-S/2-14,226,S+28,"#1c3042",14,"#374a5b"),u(C-98,g-S/2,196,S,"#162537",9,"#384759"),R>0)for(let x=0;x<9;x++)u(C-90+x*21,ot(20.7),14,58,"#213345",2)}for(let R=0;R<7;R++){let E=ot(R*.703-5.045);u(Mt(14.59*H)-11,E,22,4.1,"#466072",1)}for(let R of[-22.89,27.41])for(let E=0;E<7;E++)u(Mt(H*21.73)+E*9-28,ot(R)-8,4.6,18,"#3d5264",1);for(let R=0;R<48;R++)u(Mt(H*29.92),ot(R*1.28-30),1.5,10,"#486074");for(let R=0;R<8;R++){let E=24-R*6.45;if(E<-3&&E>-8)continue;let C=Mt(H*(26.95+.57*Math.cos(R))),g=ot(E);u(C-11,g-21,22,42,"#182e40",10,"#30475a");let S=R%3===2?"#9f58615c":"#36928c64";for(let x=0;x<5;x++)b(C+9*Math.cos(x*1.257),g+10*Math.sin(x*1.257),10,S);b(C,g,10,R%3===2?"#bc7077":"#539290")}}let I=r.createLinearGradient(0,0,0,ot(-30));I.addColorStop(0,"#103548"),I.addColorStop(1,"#165065"),r.fillStyle=I,r.fillRect(0,0,vi,ot(-30));for(let H=0;H<215;H++)u(o()*vi,o()*ot(-30),7+o()*38,o()*2+.8,"#7cd0db27",2);for(let H of[192,326,1016,1158]){let R=29+26*o();u(H,ot(-30)-R,21,R,bh,2,"#487a8a");for(let E=0;E<4;E++)b(H+3+E%2*15,ot(-30)-R+5+13*Math.floor(E/2),1.6,"#efc891")}r.save(),r.translate(440,52),r.rotate(-.13);for(let H of[-1,1])m([[-110,20*H],[-52,7*H],[-26,4*H]],"#86dde45c",2);m([[-29,-9],[14,-9],[33,0],[14,9],[-29,9]],"#9cd6d3",0,!0),u(-19,-6,31,12,"#275468",2),r.restore();for(let H of[-24,-18,-12,-6,6,12,18,24])u(Mt(H)-16,ot(-28.33),32,5,"#567889",2),b(Mt(H)-22,ot(-29.1),2.6,"#ffce85"),b(Mt(H)+22,ot(-29.1),2.6,"#ffce85");u(0,ot(-30),vi,3,"#5d90a0"),p("T O K Y O   P I E R",680,61,24,"#d9f5fa",500,330,!0),r.save(),r.translate(1306,59),b(0,0,37,"#0e293ccf"),p("N",0,-18,16,"#fff4df",700),m([[-11,22],[0,-7],[0,15]],yr,0,!0),m([[11,22],[0,-7],[0,15]],"#75a7bb",0,!0),r.restore();let L=ot(-2.85);for(let H=0;H<vi;H+=13)u(H,L-6.5,3,13,"#48586a");for(let H of[-4.6,4.6])u(0,L+H,vi,1.6,"#8192a5");for(let H of[300,1060])u(H-72,L-18,144,36,"#1c2d40",18,"#627e94"),p("LOOP LINE",H,L,16.5,"#bfd0db",500,140,!0);$(Mt(-21.94),ot(14.6),-Math.PI/2,"S I L V E R   S T"),$(Mt(21.94),ot(14.6),-Math.PI/2,"G L A S S   L N"),$(Mt(0),ot(12.16),-Math.PI/2,"N A G I   M A R K E T"),p("T I D E   C R O S S I N G",680,ot(-24.5),16,"#84a5b7",500,344,!0),p("S O U T H   G A T E",680,ot(29.46),17,"#96acb9",500,300,!0),u(Mt(-31),ot(31.8),62*15.5,3,"#364a5a");for(let[H,R,E,C]of[["dango",-8.7,.86,"Dango"],["ramen",8.7,-6.15,"Ramen"]]){let g=Mt(R),S=ot(E);D(H,g-42,S,21),p(C,g+11,S,18,$h[H])}let M=Mt(-11.8),A=ot(-11.25);if(i){u(M-94,ot(-20.86),188,160,"#1b3738",9,"#649c82");for(let[H,R]of[[-16.6,-19.9],[-14.9,-19.9],[-6.94,-13.1],[-6.94,-14.8],[-16.63,-9.4]])b(Mt(H),ot(R),11,"#355951"),b(Mt(H),ot(R),7,"#588877");u(Mt(-12.82)-18,ot(-19.03),36,9,"#af9880",3),b(Mt(-11.47),ot(-18.19),12,"#be6261"),u(Mt(-10.3),ot(-10.9),47,23,"#36504c",4,yr),p("Lift \u2193",Mt(-13.3),ot(-9.8),18,"#e7f0c7")}else u(M-94,A-38,188,76,"#1a3838",7,"#457565"),D("garden",M-71,A,25),p("Roof garden",M+15,A,20,"#d0e6cb",600,133),u(Mt(-8.7)-15,ot(-8)-3,30,5,yr,2);for(let H of Xi){if(i&&H==="tide")continue;let R=Vt[H],E=l0(H),C=E>25,g=Mt((C?37.27:11.8)*R.side),S=ot(R.z),x=R.width*12.75-5,k=$h[H],O=n.has(H),N=c===H,_=188;u(g-_/2,S-x/2,_,x,"#152334",8),u(g-_/2,S-x/2,_,x,k+(N?"50":O?"32":"14"),8,k+(N?"ff":O?"b0":"72"),N?2.8:1.6);let[Z,W]=so(H,R.door,0);u(Mt(Z)-3,ot(W)-14,6,28,yr,2.5);let pe=N&&Math.abs(l-g)<_/2+25&&Math.abs(f-S)<33,me=S;if(pe&&x>130&&(me=S+(f<S?47:-47)),!pe||me!==S)D(H,g-70,me,27),p(R.title,g+15,me,21.4,"#f1f5f5",650,O?120:136);else{let se=g+(C?-1:1)*R.side*202;u(se-98,me-21,196,42,bh,18,k),D(H,se-73,me,24),p(R.title,se+14,me,20,yr,620,135)}if(O){let se=Math.abs(l-g-79)<26&&Math.abs(f-S+x/2-13)<27?g-79:g+79,j=S-x/2+13;b(se,j,10.2,e$),m([[se-4.5,j],[se-1,j+3.3],[se+5,j-3.6]],bh,2.6)}}r.save(),r.translate(l,f),r.rotate(-t);let P=r.createRadialGradient(0,0,10,0,0,64);P.addColorStop(0,"#ffd69496"),P.addColorStop(1,"#ffab5000"),r.beginPath(),r.moveTo(0,0),r.arc(0,0,64,-2.28,-.86),r.fillStyle=P,r.fill(),r.shadowColor="#ff814e",r.shadowBlur=18,b(0,0,15,"#fff6e9"),b(0,0,12,"#ff7744"),m([[-6,6],[0,-8],[6,6],[0,3]],"#fff7e9",0,!0),r.restore(),a.setAttribute("aria-label","City map. Explored "+n.size+" of "+Xi.length+". "+Xi.map(H=>Vt[H].title+(n.has(H)?" visited":"")).join(", ")+"."),d.scrollLeft=l/vi*a.clientWidth-d.clientWidth/2,d.scrollTop=f/Sn*a.clientHeight-d.clientHeight/2}function iu(a){let e=Re("#mapWindow"),t=Re("#magnify"),i=Re("#guide"),n=()=>{let d=e.classList.toggle("zoomed");t.setAttribute("aria-pressed",String(d)),a()};t.onclick=n,i.ondblclick=n;let r;i.onpointerdown=d=>{d.pointerType==="touch"||!e.classList.contains("zoomed")||(r=[d.clientX+e.scrollLeft,d.clientY+e.scrollTop],i.setPointerCapture(d.pointerId))},i.onpointermove=d=>{!r||!i.hasPointerCapture(d.pointerId)||(e.scrollLeft=r[0]-d.clientX,e.scrollTop=r[1]-d.clientY)},i.onlostpointercapture=()=>{r=void 0}}var vr=480,Ah=360;function $o(){let a=document.createElement("canvas");a.width=vr,a.height=Ah;let e=new o0(a);return e.magFilter=Lt,e.minFilter=xt,e.generateMipmaps=!1,{texture:e,ctx:a.getContext("2d")}}var Ao=class{constructor(e){this.sound=e;for(let t=0;t<2;t++){try{this.high[t]=Number(localStorage.getItem("mc.cabinet."+t))||0}catch{}this.paint(t),this.paint(t,!0)}}sound;screens=[$o(),$o()];spectate=[$o(),$o()];game=-1;time=0;age=0;x=0;y=160;v=0;score=0;over=!1;waiting=!0;frame=0;display=0;high=[0,0];lane=0;far=0;gate=0;enter(e){this.sound("start"),this.game=e,this.age=this.x=this.v=this.score=this.far=this.gate=0,this.y=152,this.lane=-1,this.over=!1,this.waiting=!0,this.paint(e)}leave(){this.game>=0&&(this.display=this.game),this.game=-1,this.frame=0}press(){this.over&&this.enter(this.game),this.waiting=!1,this.game===1&&(this.v=-192,this.sound("swim"))}end(){if(this.sound("over"),this.over=!0,this.score>this.high[this.game]){this.high[this.game]=this.score;try{localStorage.setItem("mc.cabinet."+this.game,String(this.score))}catch{}}}update(e,t,i=!0){this.time+=e;let n=this.game;if(n>=0&&!this.over){let r=+!!(t.held("KeyD")||t.held("ArrowRight"))-+!!(t.held("KeyA")||t.held("ArrowLeft"))+t.axis[0];!n&&(this.age>.95||Math.abs(r)>.02)&&(this.waiting=!1),this.age+=e,this.waiting||(n===0?(this.x=ge(this.x+e*r*1.78,-.9,.9),this.far+=e*Math.min(1.05,.51+.027*this.score),this.far>.89&&this.far<1.04&&Math.abs(this.x-this.lane*.66)<.27&&this.end(),this.far>=1.12&&(this.score++,this.sound("point"),this.far=0,this.lane=Math.floor(Math.random()*3)-1)):(this.v+=e*436,this.y+=this.v*e,this.far+=e*(109+Math.min(45,this.score*5)),(this.y<18||this.y>342)&&this.end(),Math.abs(this.far-376)<31&&Math.abs(this.y-this.gap())>58&&this.end(),!this.over&&this.far>498&&(this.far=82,this.score++,this.sound("point"))))}this.time>=this.frame&&(n<0?(this.frame=this.time+(i?1/61:1/29),this.paint(this.display%2,this.display>1),this.display=(this.display+1)%4):(this.frame=this.time+1/61,this.paint(n)))}gap(){return 177+68*Math.sin(this.score*8.25+.5)}paint(e,t=!1){let{ctx:i,texture:n}=(t?this.spectate:this.screens)[e],r=this.time,d=!t&&e===this.game,s=(f,u,m,b,p)=>{i.fillStyle=p,i.fillRect(f|0,u|0,m|0,b|0)},o=(f,u,m,b)=>{i.beginPath(),i.arc(f,u,m,0,Math.PI*2),i.fillStyle=b,i.fill()},c=(f,u,m,b,p)=>{i.font="bold "+b+"px monospace",i.textAlign="center",i.fillStyle=p,i.fillText(f,u,m)},h=i.createLinearGradient(0,0,0,e?360:148);if(h.addColorStop(0,e?"#207bc3":"#150539"),h.addColorStop(1,e?"#030633":"#f45476"),i.fillStyle=h,i.fillRect(0,0,vr,Ah),e){for(let b=0;b<79;b++)o((b*83.1+9400-r*17)%481,((b*43-r*13)%365+365)%365,1+b%4,"#71cde889");for(let b=0;b<47;b++)s(b*11,326+22*Math.sin(b*103),10,75,"#126282");let f=496-(d?this.far:r*116%498),u=d?this.gap():180;for(let b=0;b<9;b++){let p=f+(b-4)*4,D=22*Math.cos(b*.67);s(p,0,5,u-97+D,"#55f7db"),s(p,u+97-D,5,300,"#31bfc7")}let m=d?this.y:177+47*Math.cos(r*3);for(let b=-2;b<=2;b++)for(let p=0;p<9;p++)o(120+b*6+Math.cos(p+r*6)*2,m+2*p,1.9,"#fe81b4");o(120,m-3,16,"#fe679d"),o(125,m-6,9,"#ffb2c7"),o(132,m-5,2,"#160438")}else{let u=function(p,D,$,I){s(p-26*$,D-33*$,52*$,26*$,I),s(p-21*$,D-29*$,42*$,12*$,"#251236"),s(p-35*$,D-18*$,70*$,21*$,I),s(p-33*$,D-14*$,66*$,11*$,"#140b26");for(let L of[-1,1])s(p+L*23*$-8*$,D-12*$,16*$,6*$,"#ff2444"),s(p+L*26*$-6*$,D+2*$,12*$,7*$,"#07051a");s(p-9*$,D-8*$,17*$,7*$,"#fff3ad")};var l=u;o(238,92,71,"#ffb030");for(let p=0;p<9;p++)s(163,66+p*9,146,p*.7+1,"#e44775");for(let p=0;p<48;p++){let D=17+Math.abs(Math.sin(1.37*p)*Math.cos(.14*p))*91;s(p*11,146-D,11,D,"#251549");for(let $=1;$<D/6;$++)($+p)%3&&s(p*11+2,144-6*$,5,2,p%2?"#5a46dd":"#b74b99")}s(0,146,vr,220,"#290c45");let f=p=>20+p*257;for(let p=0;p<110;p++){let D=p/108,$=f(D),I=146+198*D;s(239-$,I,2*$+2,4,"#1a1237");for(let L of[-1,1])s(238+L*$,I,3+D*10,4,"#ff2896"),(1/(D+.087)+r*5)%1>.54&&s(238+L*$*.33,I,2+D*4,4,"#68edff")}for(let p=0;p<12;p++){let D=((p/12+r*.42)%1)**2;for(let $ of[-1,1]){let I=238+$*(f(D)+10);s(I,147+50*D,4,148*D,"#65c2fe"),s(I-9*D,140+50*D,25*D,11*D,"#fe9cf6")}}let m=d?this.far:r*.37%1,b=m**2;u(240+(d?this.lane:-1)*.66*f(b),149+194*b,b*.87+.14,"#cd39cd"),u(240+(d?this.x:Math.sin(r*2)*.48)*235,322,1.06,"#38e2fd")}!t&&(!d||this.over)?(s(0,106,vr,113,"#090927da"),c(d?"ROUND OVER":e?"MOON DIVE":"NIGHT DRIVE",240,162,50,"#ffe9aa"),c(d?"TRY AGAIN":"FREE PLAY",240,201,20,"#7ffff6")):!t&&this.waiting&&c(e?"TAP TO SWIM":"DODGE TRAFFIC",240,93,26,"#fff"),c("HI "+String(this.high[e]).padStart(3,"0"),405,30,21,"#ffe79b"),d&&c(String(this.score).padStart(3,"0"),46,30,24,"white");for(let f=0;f<Ah;f+=3)s(0,f,vr,1,"#0300102d");n.needsUpdate=!0}};var au="midnight-city.after-hours.1",Lo=["Auto","High","Low"];function C0(a){try{return localStorage.getItem(a)}catch{return null}}function q0(a,e){try{localStorage.setItem(a,e)}catch{}}var Io=class{constructor(e,t){this.view=e;let i=this.input=new Po(t);this.restore(),iu(()=>this.redrawMap()),window.addEventListener("resize",()=>this.redrawMap()),this.updateCount(),Re("#home").onclick=()=>this.title(),Re("#logButton").onclick=()=>this.openMap(!1),Re("#closeLog").onclick=()=>this.closeMap(),Re("#prev").onclick=()=>this.select(-1),Re("#next").onclick=()=>this.select(1),Re("#leave").onclick=()=>this.leave(),i.intercept=n=>i.mode==="paused"&&!Re("#journal").hidden?(["Escape","KeyM","Enter"].includes(n)&&this.closeMap(),!0):n==="KeyM"&&(i.mode==="paused"||i.mode==="playing")?(this.openMap(i.mode==="playing"),!0):i.mode!=="playing"||!this.visit?!1:n==="KeyQ"||n==="Backspace"?(this.leave(),!0):n==="Enter"?(this.use(),!0):this.ordering&&["ArrowLeft","KeyA","ArrowRight","KeyD"].includes(n)?(this.select(["KeyA","ArrowLeft"].includes(n)?-1:1),!0):!1,this.audio.muted=C0("mc.mute")==="1",this.audio.music=C0("mc.music")!=="0",this.bob=C0("mc.bob")!=="0"&&!(C0("mc.bob")===null&&matchMedia("(prefers-reduced-motion: reduce)").matches),this.quality=Math.max(0,Lo.indexOf(C0("mc.gfx")??"Auto")),i.sensitivity=ge(Number(C0("mc.speed"))||1,.3,2.4),Re("#sensitivity").setAttribute("value",i.sensitivity+""),this.settings(),Re("#begin").onclick=Re("#resume").onclick=i.start=()=>this.begin(),i.pause=()=>this.pause(),i.action=()=>this.use(),Re("#photoButton").onclick=()=>{this.begin(),this.postcard.stop(),this.postcard.status="",i.set("photo"),Re("#photo small").textContent=this.clock(),Re("#photo span").textContent=Ur(this.player,this.state.roof),i.zoom=this.zoom},i.capture=()=>this.photoRequested=!0,Re("#record").hidden=!this.postcard.mime,i.record=()=>{this.audio.output&&(this.postcard.busy?this.postcard.stop():this.postcard.start(t,this.audio.output,"City 2103 \u2014 "+this.here+" \u2014 "+Date.now()))},Re("#mute").onclick=Re("#soundOption").onclick=()=>{this.audio.muted=!this.audio.muted,this.settings()},Re("#musicOption").onclick=()=>{this.audio.music=!this.audio.music,this.settings()},Re("#motionOption").onclick=()=>{this.bob=!this.bob,this.settings()},Re("#powerOption").onclick=()=>{this.limit=!this.limit,this.settings()},Re("#graphicsOption").onclick=()=>{this.quality=(this.quality+1)%Lo.length,this.quality===0&&(this.view.quality=1),this.settings()},window.addEventListener("pagehide",()=>{this.started&&this.persist()}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.pause(),this.audio.context?.suspend()):i.active&&this.audio.context?.resume()})}view;state=f1();belt=new to;player=[...d1];input;audio=new bo;postcard=new Do;arcade=new Ao(e=>this.audio.cabinet(e));streets;skyWalk;t=0;vx=0;vz=0;stride=0;energy=0;explored=x1(C0("mc.explored"));zoom=72;lean=0;bob=!0;quality=0;limit=C0("mc.limit")==="30";flight=-100;headphones=0;started=!1;menu=!0;here="";hereUntil=0;tipUntil=0;hint="";shownHints=new Set;leftAt=0;photoRequested=!1;visit;before;seatedAt=-100;get seat(){return this.visit?.rest?.seat??this.visit?.spot.seat}sit(){this.seatedAt=this.t,this.before=[this.input.yaw,this.input.pitch],this.resetView(),this.input.keys.clear()}stopWithFood(e,t){return V0(e)&&!e.rest&&!this.ordering&&(t?.kind==="sit"||t?.kind==="lift")}job;message="";until=0;returnToMap=!1;get nearest(){return c1(this.player,this.state.roof,this.input.yaw)}restore(){this.input.pitch=.044,this.input.yaw=-.052;try{let[e,t,i,n,r,d,s]=JSON.parse(C0(au)??"[]");[e,t,i,n].every(Number.isFinite)&&e>=-39.35&&e<=55.4&&Math.abs(t)<32&&(this.player=[e,t],this.state.roof=!!r,this.state.snow=!!d,this.state.vinyl=!!s,this.input.yaw=i,this.input.pitch=n)}catch{}}updateCount(){let e=this.explored.size+"/"+Xi.length;Re("#explored strong").textContent=e,Re("#mapCount").textContent=e+" places explored",Re("#explored").classList.toggle("complete",this.explored.size===Xi.length)}visitPlace(){X1(this.explored,this.player,this.state.roof)&&(this.updateCount(),q0("mc.explored",JSON.stringify([...this.explored])))}persist(){let{roof:e,snow:t,vinyl:i}=this.state;q0(au,JSON.stringify([...this.player,...this.before??[this.input.yaw,this.input.pitch],e,t,i]))}clock(){let e=130+Math.floor(this.t/60);return[Math.floor(e/60)%24,e%60].map(t=>String(t).padStart(2,"0")).join(":")}ready(){this.streets=new Xr(this.view.env.walls),this.skyWalk=new Xr(this.view.env.roofWalls,!0),this.player=(this.state.roof?this.skyWalk:this.streets).recover(this.player),this.title()}title(){this.input.set("menu"),this.view.uni.fade.value=this.view.uni.flash.value=0,this.view.camera.fov=66,this.view.camera.updateProjectionMatrix(),this.menu=!0,this.leftAt=this.t,this.hideMap()}hintOnce(e,t,i=3.6){this.shownHints.has(e)||C0(e)||(this.shownHints.add(e),this.hint=t,this.tipUntil=this.t+i,q0(e,"1"))}begin(){this.input.active||(this.menu&&this.started&&(this.t=this.leftAt),this.menu=!1,this.hideMap(),this.input.set("playing"),this.input.lock(),this.audio.start(),q0("mc.speed",String(this.input.sensitivity)),this.started||(this.started=!0,this.input.touch||this.hintOnce("mc.runHint","Hold Shift to run",4.8)))}pause(){this.input.active&&(this.postcard.stop(),this.tipUntil=0,this.input.set("paused"),this.audio.context?.suspend(),this.persist(),Re("#photoButton").hidden=this.input.touch||!!this.job||this.ordering||this.visit?.spot.kind==="game",Re("#clock").textContent=this.clock(),Re("#location").textContent=Ur(this.player,this.state.roof))}openMap(e){this.returnToMap=e,this.pause(),Re("#journal").hidden=!1,Re("#pause section").hidden=!0,this.redrawMap()}redrawMap(){Re("#journal").hidden||(Re("#mapPlace").textContent=Ur(this.player,this.state.roof),tu(Re("#guide"),this.player,this.before?.[0]??this.input.yaw,this.state.roof,this.explored))}hideMap(){Re("#journal").hidden=!0,Re("#mapWindow").classList.remove("zoomed"),Re("#magnify").setAttribute("aria-pressed","false"),Re("#pause section").hidden=!1}closeMap(){this.hideMap(),this.returnToMap&&this.begin()}get ordering(){let e=this.visit;return!!e&&!!co[e.spot.kind]&&e.served===void 0}select(e){let t=this.visit;if(!t||!this.ordering)return;this.tipUntil=0;let i=co[t.spot.kind].length;t.choice=(t.choice+i+e)%i,this.audio.play("porcelain",.2,1.35,.28,1.3)}note(e){this.message=e,this.until=this.t+2.4}leave(){this.tipUntil=0,this.before&&([this.input.yaw,this.input.pitch]=this.before),this.before=void 0,this.visit?.rest?this.visit.rest=void 0:this.visit=void 0,this.arcade.leave(),this.until=0,this.input.keys.clear(),this.input.lock()}get passing(){let e=this.visit?.spot;if(e?.kind==="belt")return this.belt.closest(e.index,5.6-e.p[0],this.t)}use(){if(this.input.mode!=="playing"||this.job)return;let e=this.visit;if(e){if(this.tipUntil=0,e.spot.kind==="sit"){this.leave();return}if(e.spot.kind==="game"){this.arcade.press();return}if(e.spot.kind==="belt"&&e.served===void 0){let n=this.passing;if(!n||this.t-e.start<.31)return;this.belt.take(n.slot,this.t),e.choice=n.choice,e.offset=n.offset,this.resetView()}if(this.ordering||e.spot.kind==="belt"&&e.served===void 0){e.served=this.t,e.bites=0,e.last=-100,this.audio.play("porcelain",.46,1.35,.51,.85);return}if(this.t-e.last<1.36||this.t-(e.served??0)<.46)return;let i=this.nearest;if(e.bites>=Un(e)&&V0(e))return;if(i&&this.stopWithFood(e,i)){i.kind==="lift"?(this.job={stamp:this.t},this.audio.stamp()):(e.rest=i,this.sit());return}if(e.bites>=Un(e)){if(e.spot.kind==="belt")return;e.served=void 0,e.bites=0,e.start=this.t,this.input.keys.clear(),this.resetView();return}e.rest||this.resetView(),e.last=this.t,e.bites++,ch(e.spot)?this.audio.play("porcelain",.31,1.38,.44,.83,!1,.13,.92):this.audio.play("bite",.72,.12,1.28,1.16);return}let t=this.nearest;if(t){switch(this.tipUntil=0,t.kind){case"lift":this.job={stamp:this.t},this.audio.stamp();return;case"listen":this.headphones=(this.headphones+1)%4,this.audio.play("glass",.18,.32,.26,1.26),this.note(this.audio.music?["Headphones off","Window Seat","Aoi Trio","Blue Hour"][this.headphones]:"Music is off");return;case"drone":this.t-this.flight>=20&&(this.flight=this.t,this.audio.cabinet("start"));return;case"weather":this.state.snow=!this.state.snow,this.audio.play("glass",.45,.5,3),this.persist();return;case"cat":if(this.t-this.state.catAt<1.78)return;this.state.pet=t.index,this.state.catAt=this.t,this.input.pitch>-.34&&(this.input.pitch=-.44),this.audio.play("cat",.53,0,1.7);return;case"music":this.state.vinyl=!this.state.vinyl,this.note(this.audio.music?this.state.vinyl?"Side A   \xB7   Window Seat":"Side B   \xB7   Nocturne":"Music is off"),this.persist();return;case"dryer":if(this.t-this.state.wash<36)return;this.state.wash=this.t,this.audio.play("glass",.18,.33,.39,1.22);return}if(this.visit={spot:t,start:this.t,last:-100,bites:0,choice:0},this.input.keys.clear(),this.hereUntil=0,this.until=0,t.seat&&this.sit(),t.kind==="game"){this.arcade.enter(t.index);let i=this.input.touch,n=t.index?i?"Tap to swim":"E   Swim":i?"Steer with the left pad":"A / D   Steer";this.hintOnce("mc.cabinetHint."+t.index+(i?".touch":""),n)}else this.ordering&&!this.input.touch&&this.hintOnce("mc.chooseHint","A / D   Choose")}}resetView(){let e=this.seat;e&&(this.input.yaw=e[3],this.input.pitch=e[4])}advance(){let e=this.visit;e?.spot.kind==="belt"&&e.bites===Un(e)&&this.t-e.last>1.46&&((e.stack??=[]).push(e.choice),e.stack.length>6&&e.stack.shift(),e.served=void 0,e.bites=0,e.last=-100),e&&V0(e)&&e.bites===Un(e)&&this.t-e.last>1.52&&(e.rest?this.visit={spot:e.rest,start:this.t,last:-100,choice:0,bites:0}:this.leave());let t=this.job;if(this.view.uni.fade.value=0,!t)return;let i=this.t-t.stamp;this.view.uni.fade.value=ge(Math.min(i,2.16-i)*1.8),!t.lifted&&i>1.08&&(t.lifted=!0,this.state.roof=!this.state.roof,this.player=this.state.roof?[...s1]:[...o1],this.input.yaw=this.state.roof?.68:Math.PI,this.input.pitch=.08,this.vx=this.vz=0,this.persist()),i>2.16&&(this.job=void 0,this.audio.stamp())}settings(){let{muted:e,music:t}=this.audio,i=(d,s)=>Re(d+" span").textContent=s?"On":"Off";i("#soundOption",!e),i("#musicOption",t),i("#motionOption",this.bob),Re("#mute").classList.toggle("off",e),Re("#mute").setAttribute("aria-label",e?"Enable sound":"Mute sound"),Re("#powerOption span").textContent=this.limit?"30 fps":"Display",q0("mc.limit",this.limit?"30":"0"),Re("#graphicsOption span").textContent=Lo[this.quality],q0("mc.gfx",Lo[this.quality]),q0("mc.mute",e?"1":"0"),q0("mc.music",t?"1":"0"),q0("mc.bob",this.bob?"1":"0");let n=this.quality===2?.69:this.quality===1?1:this.view.quality,r=this.quality===0;(this.view.quality!==n||this.view.auto!==r)&&(this.view.auto=r,this.view.quality=n,this.view.resize())}hud(){let e=this.input,t=this.visit,i=t?.spot.kind,n=i==="game",r=this.nearest,d=Ur(this.player,this.state.roof);this.here!==d&&(this.here=d,this.hereUntil=this.t+2.3,Re("#place").textContent=d);let s=(p,D)=>Re(p).classList.toggle("show",D),o=(p,D)=>{let $=Re(p);$.textContent!==D&&($.textContent=D)},c=!this.job&&!t;s("#place",c&&this.t<this.hereUntil);let h=this.ordering,l=!!t&&this.t-t.last<1.38,f=r?.label??"",u=this.t<this.tipUntil?this.hint:"";if(r?.kind==="cat"&&this.state.pet===r.index&&this.t-this.state.catAt<1.78&&(f=""),r?.kind==="music"&&this.t<this.until&&(f=""),r?.kind==="listen"&&(f=this.t<this.until?"":this.headphones?"Switch track":r.label),r?.kind==="drone"&&this.t-this.flight<20&&(f=""),r?.kind==="sit"&&!r.room&&r.p[1]>26&&this.state.snow&&(f="Shelter from the snow"),r?.kind==="weather"&&(f=this.state.snow?"Bring back rain":"Let it snow"),r?.kind==="dryer"&&this.t-this.state.wash<36&&(f=""),document.body.classList.toggle("in-game",n),document.body.classList.toggle("seated",!!this.seat&&!n),document.body.classList.toggle("swim",n&&t?.spot.index===1),t)if(n)f=this.arcade.over?"Play again":"";else if(i==="sit")f="";else if(i==="belt"&&t.served===void 0){let p=this.passing;f=p?"Take "+io[p.choice].toLowerCase():""}else h?(f=V0(t)?"Take":"Order",o("#order span",ho(t)??"")):t.bites>=Un(t)?f=V0(t)||i==="belt"?"":"Order again":f=r&&this.stopWithFood(t,r)?r.label:ch(t.spot)?"Sip":"Eat";this.t<this.until&&!f&&(u=this.message);let m=t&&i==="sit",b=t&&t.served!==void 0&&!!this.seat&&this.t-Math.max(t.last,t.served,this.seatedAt)>6&&!e.touch;s("#prompt",!!f&&!b&&!l&&!this.job),o("#prompt b",f),s("#order",h),s("#extra",!!t&&!b&&(!m||e.touch||this.t-t.start<4.5)),o("#leave span",n?"Leave":t&&V0(t)&&!t.rest?h?"Cancel":"Put away":"Get up"),o("#tip",u),s("#tip",!!u&&!this.job),Re("#tip").classList.toggle("choosing",h)}walk(e){let{input:t,state:i,visit:n}=this,r=this.view.camera,d=this.seat,s=!!this.job||!!d||this.ordering,{dx:o,dz:c,sprint:h}=t.movement(e),l=s?0:t.mode==="photo"?.31:qt(this.player)&&!i.roof?.73:.89;this.vx=qi(this.vx,o*l,13,e),this.vz=qi(this.vz,c*l,13,e);let f=[...this.player];!s&&Math.abs(this.vx)+Math.abs(this.vz)>1e-5&&v1(this.player,this.vx*e,this.vz*e,i.roof?this.skyWalk.walls:this.streets.walls,i.roof);let u=xi(this.player,f),m=Math.floor(this.stride);this.stride+=u/(h?1.53:1.13),Math.floor(this.stride)>m&&this.audio.foot(),this.energy=qi(this.energy,ge(u/(e*3+1e-4),0,1.52),14,e);let b=this.bob&&t.mode!=="photo"?this.energy:0,p=.027*Math.sin(this.stride*Math.PI)*b,D=this.bob&&t.mode!=="photo"?.007*Math.sin(this.t*1.74):0;if(r.position.set(this.player[0]+p*Math.cos(t.yaw),(i.roof?gr+.06:qt(this.player)==="cinema"?Tn(this.player[0]-31):0)+1.635+D+b*.024*Math.sin(this.stride*Math.PI*2),this.player[1]-p*Math.sin(t.yaw)),this.lean=qi(this.lean,-.003*(this.vx*Math.cos(t.yaw)-this.vz*Math.sin(t.yaw)),6,e),r.rotation.set(t.pitch,t.yaw,this.bob&&t.mode!=="photo"?this.lean:0,"YXZ"),this.zoom=qi(this.zoom,t.mode==="photo"?t.zoom:72+(h?ge(this.energy)*4:0),6,e),n&&d){let[$,I,L,M]=d;this.ordering||!n.rest&&this.t-n.last<1.42||n.spot.kind==="game"?this.resetView():(t.pitch=ge(t.pitch,-1.28,1.14),t.yaw=M+ge(t.yaw-M,-1.95,1.95));let P=this.bob?ge((this.t-this.seatedAt)/.39):1,H=P*P*(3-2*P),R=this.before??[t.yaw,t.pitch],E=R[0]-t.yaw;if(r.position.set(An(r.position.x,$,H),An(r.position.y,I+D*.48,H),An(r.position.z,L,H)),r.rotation.set(An(R[1],t.pitch,H),t.yaw+(1-H)*Math.atan2(Math.sin(E),Math.cos(E)),0,"YXZ"),t.mode==="playing"){let C=n.spot.kind==="game"?Math.max(54,Math.atan(.59/r.aspect)*360/Math.PI):n.spot.kind==="sit"||n.rest?70:Math.max(n.spot.kind==="sushi"?72:n.spot.kind==="belt"?64:n.spot.kind==="cafe"?66:60,2*Math.atan(.54/r.aspect)*180/Math.PI);this.zoom=qi(this.zoom,C,14,e),(n.spot.kind==="game"||r.aspect<1)&&(this.zoom=C)}}r.fov=this.zoom,r.updateProjectionMatrix(),r.updateMatrixWorld()}tick(e){let{view:t,input:i}=this,n=i.mode==="paused";if(n||(this.t+=e),i.active?(this.advance(),this.walk(e),this.visitPlace(),this.hud()):this.menu&&(t.camera.position.set(-.18+.16*Math.sin(.145*this.t),1.53+.03*Math.sin(.21*this.t),24.94+.39*Math.cos(.12*this.t)),t.camera.rotation.set(.088+.006*Math.sin(this.t*.12),-.026+.011*Math.cos(this.t*.125),0,"YXZ")),t.uni.snow.value=qi(t.uni.snow.value,this.state.snow?1:0,.93,e),n||(t.railX=n1(this.t)),this.headphones&&!h1.some(r=>xi(this.player,r.p)<r.reach+.33)&&(this.headphones=0),i.active&&this.audio.update(this.player,i.yaw,t.railX,this.state,this.headphones),!n){if(t.draw(this.t,e),i.mode==="photo"){let r=Math.max(0,(this.postcard.finish-performance.now())*.001);Re("#recTime").textContent=this.postcard.busy?"\u25CF  "+r.toFixed(1)+" s":this.postcard.status}if(this.photoRequested){this.photoRequested=!1;let r="City 2103 \u2014 "+this.here+" \u2014 "+Date.now()+".png";t.renderer.domElement.toBlob(d=>{d&&Ph(d,r)})}}}};var fi=1056,G0=450,{sin:Mi,cos:Ho}=Math,Tt="#081026",Fn="#ffcb75";function a$(a,e){let t=e<14?0:e<26?1:e<37?2:e<51?3:4,i=e-[0,14,26,37,51][t],n=t===2||t===3,r=Ve(190);function d($,I,L,M,A){a.fillStyle=A,a.fillRect($,I,L,M)}function s($,I,L,M,A=1){a.fillStyle=M,a.beginPath(),a.ellipse($,I,L,L*A,0,0,Se),a.fill()}function o($,I,L,M,A,P){a.strokeStyle=P,a.lineWidth=A,a.beginPath(),a.moveTo($,I),a.lineTo(L,M),a.stroke()}let c=($,I,...L)=>{let M=a.createLinearGradient(0,$,0,I);L.forEach((A,P)=>M.addColorStop(P/(L.length-1),A)),a.fillStyle=M,a.fillRect(0,$,fi,I-$)},h=t===3?344:t===1?249:292,l=[724,622,380,765,461][t]-i*2,f=[173,169,139,169,225][t]+i*1.5;c(0,h,...n?["#040823","#1a336c","#277c98","#ffa589"]:["#111a4e","#424d91","#bf6393","#ff9366","#ffd784"]);for(let $=0;$<420;$++){let I=r()*fi,L=r()*h*.8,M=r();s(I,L,M*(1.1+.4*Ho(e*1.4+$)),$%6?"#ffecca95":"#9ae9ff")}let m=a.createRadialGradient(l,f,2,l,f,300);if(m.addColorStop(0,n?"#66fffda0":"#ffe57ba0"),m.addColorStop(1,"#ffc77800"),a.fillStyle=m,a.fillRect(0,0,fi,h),s(l,f,[80,52,108,139,90][t],n?"#bbf6ec":"#fff4b5"),n){for(let L=0;L<49;L++){let M=L*2.4,A=Math.sqrt(r())*90;s(l+Ho(M)*A,f+Mi(M)*A,2+r()*11,"#55bcb625",.4)}let $=877-i*68,I=-23+i*19;o($,I,$+124,I-34,1.5,"#cef9ff99"),s($,I,2.6,"#ffffff")}for(let $=0;$<54;$++){let I=(r()*1360+i*(6+$%5))%1360-160,L=24+r()*(h-49);s(I,L,r()*126+37,n?"#4986b13d":"#ffad8f42",.022),s(I-18,L-4,r()*49+28,n?"#1f437358":"#7548784d",.066)}let b=i*[4,33,8,3,9][t];for(let $=0;$<3;$++){a.fillStyle=(n?["#266388","#1c3f67","#112748"]:["#975170","#563661","#28254d"])[$],a.beginPath(),a.moveTo(0,h);for(let I=0;I<=fi+5;I+=4){let L=I+b*(.5+$*.42),M=Mi(L*.011+$*2.4)+Mi(L*.025)*.19+Ho(L*.056+$)*.09+Mi(L*.31)*.037;a.lineTo(I,h-28+$*16-(M+1)*22)}a.lineTo(fi,h),a.fill()}for(let $=0;$<184;$++){let I=($*167+1200-b*1.5)%1200-40,L=6+r()*21,M=6+r()*34+39*(.5+.5*Mi(I*.016+b*.019))**5,A=$%3?"#141c3b":"#20244b";d(I,h-M,L,M,A),$%4===0&&d(I+2,h-M-16,1,19,A);for(let P=0;P<6;P++)d(I+r()*(L-3),h-r()*(M-4),2,2,r()<.51?"#ff9958":"#a0dbef")}c(h,G0,n?"#58abc7":"#f59770",n?"#1a446b":"#704677","#0d1434");for(let $=0;$<810;$++){let I=r(),L=h+(G0-h)*I,M=($%4?r()*fi:l+(r()-.5)*(45+I*224))+Mi(2*e+I*34+$)*14,A=Math.abs(M-l)<32+I*92;d(M,L,3+r()*(6+I*32),.6+r()*1.6,A?n?"#9af8ffee":"#ffdf90bf":$%3?"#141b4669":"#93b3df69")}function p($,I,L,M=!0){if(M){for(let A=-1;A<9;A++){let P=A*146-b%146;d(P,$+8,14,282,Tt),o(P,$+76,P+64,$+8,8,Tt),o(P,$+76,P-64,$+8,8,Tt),o(P+7,$+8,P+7,$-90,3,Tt),d(P-3,$-84,31,3,Tt),a.beginPath(),a.moveTo(P+7,$-82),a.quadraticCurveTo(P+80,$-60,P+153,$-82),a.lineWidth=1.1,a.strokeStyle=Tt,a.stroke()}d(0,$,fi,11,Tt),d(0,$,fi,1,Fn)}a.save(),a.translate(I,$),a.scale(L,L);for(let A=0;A<5;A++){let P=-A*142;d(P-140,-42,139,39,Tt),d(P-137,-38,134,29,"#742940"),d(P-134,-47,65,5,Tt),d(P-138,-14,137,3,"#ff885a");for(let H=0;H<8;H++)d(P-133+16*H,-34,13,15,H%3?"#ffda80":"#f59c5d"),(H+A)%3===1&&s(P-126+16*H,-22,3.3,Tt,1.5);for(let H=0;H<2;H++)d(P-115+H*83,-6,18,6,Tt)}s(-3,-17,3.4,"#fffde9"),s(-3,-17,12,"#ffd3734c"),a.restore()}if((t===0||t===4)&&(p(t===0?266:308,t===0?102*i-59:636+i*126,t===0?1.07:.82),t===4&&(a.globalAlpha=ge((i-1)*.7)*ge((8.61-i)*.7),a.textAlign="center",a.font="54px Georgia",a.fillStyle="#fffbdc",a.fillText("B L U E   H O U R",fi/2,106),a.font="19px sans-serif",a.fillText("\u9752\u3000\u306E\u3000\u6642\u3000\u9593",fi/2,146),a.globalAlpha=1)),t===1){for(let $=0;$<4;$++){let I=($*432+3900-i*315)%1728;d(I,0,12,G0,Tt),d(I-8,108,29,84,Tt),o(I,67,I+144,0,5,Tt)}d(0,0,fi,28,Tt),d(0,0,83,G0,Tt),d(996,0,70,G0,Tt),d(0,360,fi,90,Tt),d(0,356,fi,5,Fn),d(0,374,fi,4,"#462645");for(let $ of[105,974])d($,26,4,330,"#ffcb9259");a.save(),a.translate(335,355),a.rotate(.016*Math.sin(2.7*e)),a.fillStyle=Tt,a.beginPath(),a.moveTo(-88,6),a.bezierCurveTo(-89,-72,-40,-75,-50,-144),a.lineTo(-58,-207),a.lineTo(-23,-182),a.lineTo(25,-178),a.lineTo(55,-201),a.lineTo(51,-152),a.lineTo(62,-134),a.quadraticCurveTo(62,-109,24,-109),a.bezierCurveTo(7,-77,61,-50,49,6),a.fill(),o(25,-178,55,-201,3,Fn),o(55,-201,51,-152,2,Fn);for(let $=0;$<3;$++)o(39,-125,95,-137+$*10,1,Tt);s(43,-143,3.5,Fn,1.39),a.strokeStyle=Tt,a.lineWidth=22,a.lineCap="round",a.beginPath(),a.moveTo(-70,-15),a.bezierCurveTo(-132,-5,-170,-62,-162+Mi(e)*28,-90+Mi(e*1.7)*18),a.stroke(),a.restore()}if(t===2||t===3){t===2&&p(327,1306-67*i,.48,!1);for(let $=0;$<3;$++){a.save();let I=t===3?-200+i*97-$*151:1096-i*89+$*167;a.translate(I,156+59*$+Mi(.55*i+$)*25);let L=(t===3?1.43:.72)/(1+$*.71);a.scale((t===3?1:-1)*L,L),a.rotate(.09*Ho(i*.7)-.17);let M=28*Mi(1.28*e+$);a.beginPath(),a.moveTo(-142,M),a.bezierCurveTo(-75,2+M*.72,2,-75,112,-39),a.quadraticCurveTo(167,-14,112,16),a.bezierCurveTo(12,69,-80,2+M*.62,-142,M+9),a.lineTo(-184,M+33),a.quadraticCurveTo(-182,M+10,-157,M),a.lineTo(-201,M-30),a.quadraticCurveTo(-164,M-31,-142,M),a.fillStyle=Tt,a.fill(),a.fillStyle="#39728c",a.beginPath(),a.moveTo(-70,9),a.quadraticCurveTo(80,36,134,-9),a.quadraticCurveTo(106,59,-70,9),a.fill(),a.beginPath(),a.moveTo(26,7),a.quadraticCurveTo(-11,40+M,-54,36+M),a.lineTo(13,4),a.fillStyle="#0b1833",a.fill(),s(78,-5,2,Fn);for(let A=0;A<24;A++)s(66-A*6,-24+Mi(A*.2)*7+r()*17,r()*1.45,"#91fbea");a.restore()}}for(let $=0;$<9;$++){let I=($*23+i*38+(t%2?450:68))%1200,L=70+$*7+Mi(i*.8+$)*12,M=Mi(e*4.2+$)*6;o(I-8,L+M,I,L,1.85,Tt),o(I,L,I+7,L+M-2,1.85,Tt)}if(t!==1)for(let $=0;$<38;$++){let I=($*47+1352-i*68)%1200;o(I,G0+2,I+8,G0-r()*68,2+r()*4,Tt)}let D=ge(Math.min(e,60-e)*1.6);D<1&&d(0,0,fi,G0,"rgba(3,7,16,"+(1-D)+")")}function nu(a,e,t){let i=document.createElement("canvas");i.width=fi,i.height=G0;let n=i.getContext("2d",{alpha:!1}),r=new o0(i);r.generateMipmaps=!1,r.minFilter=xt;let d=new st(new Ai(11.65,4.965),new we({uniforms:{film:{value:r},time:a.uni.time},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D film;uniform float time;varying vec2 st;
 void main(){vec2 uv=st-.5;vec3 c=texture2D(film,st).rgb;float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(time*24.),vec2(.06711,.005837))));
 gl_FragColor=vec4(.015+pow(c,vec3(1.23))*(1.39-dot(uv,uv)*.47)+grain*.017,1.);}`}));d.position.set(...e.point(0,3.85,-23.6)),d.rotation.y=e.a,a.scene.add(d);let s=-1;a.animations.push(()=>{if(a.camera.position.x<35)return;let o=Math.floor(t()%60*24);if(o===s)return;let c=o/24;a$(n,c),r.needsUpdate=!0,s=o;let h=a.uni.projection.value;c>=26&&c<51?h.set(.25,.67,1.13):h.set(1.03,.56,.35),h.multiplyScalar(ge(Math.min(c,60-c)*1.6)*(.84+.053*Mi(c*2.7)))})}function ru(a,e){let t=[],i=Ve(471),n=e.point(0,5.632,-9.382),r=l=>e.point(l===0||l===3?-5.8:5.8,l<2?1.39:6.32,-23.55);for(let l=0;l<4;l++)t.push(...n,...r(l),...r((l+1)%4));let d=new ht;d.setAttribute("position",new ze(t,3));let s=new we({transparent:!0,depthWrite:!1,side:Ct,blending:kt,uniforms:a.uni,vertexShader:"varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 projection;varying vec3 pos;
    void main(){
      vec3 eye=normalize(pos-cameraPosition);
      vec3 ray=normalize(pos-vec3(40.382,5.63,11.333));
      float weight=(1.-abs(dot(eye,ray)))*(1.-smoothstep(40.56,54.44,pos.x));
      gl_FragColor=vec4(.31+.54*projection,.037*weight);
    }`});s.forceSinglePass=!0,a.scene.add(new st(d,s));let o=new ht,c=[];for(let l=0;l<610;l++){let f=i();c.push(...e.point((i()-.5)*11.4*f,5.632+f*(.67-4.9*i()),-9.382-14.03*f))}o.setAttribute("position",new ze(c,3));let h=new $i(o,new we({uniforms:a.uni,transparent:!0,depthWrite:!1,blending:kt,vertexShader:`uniform float time;varying float a;void main(){
      float i=position.z*134.;
      vec3 pos=position+vec3(sin(time*.41+i),.6*cos(time*.6+i),cos(time*.46+i))*.16;
      vec4 eye=viewMatrix*vec4(pos,1.);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(12./max(1.,-eye.z),.6,2.);
      a=.21*smoothstep(.3,1.95,-eye.z)*(.55+.45*sin(time*.96+i));
   }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.75,.83,1.,a);}"}));a.scene.add(h)}var{width:Ft,door:Qa}=Vt.cinema,ya=8658996,gn=16744757,Yi=16721212,Ni=1051678,Gi=16761448,u0=5448995;function Mo(a,e,t=1.07){a.box(0,0,0,1.34,1.64,.106,K),a.panel(0,0,.061,1.26,1.553,De,t,e);for(let i of[-1,1])a.box(.654*i,0,.066,.026,1.62,.042,ae),a.box(0,.804*i,.066,1.312,.027,.04,ae);a.box(0,.974,.127,.96,.064,.279,K),a.box(0,.933,.201,.84,.027,.069,ke,1.7),a.lamp(0,.858,.258,Gi,1.72,.76)}function su(a,e){e.box(0,3.17,0,Ft,1.39,.38,u0),e.box(0,2.775,.92,Ft-.07,.31,2.19,K),e.box(0,3.259,1.862,Ft-.16,.942,.38,ya);for(let t of[2.66,2.78,3.74,3.87]){e.box(0,t,2.056,Ft-.05,.057,.09,t===2.78||t===3.74?Gi:Yi,2.24);for(let i of[-1,1])e.box(i*(Ft/2-.046),t,1,.054,.055,2.14,Yi,1.8)}e.panel(0,3.257,2.061,5.91,.944,De,1.74,"frontcinema");for(let t of[-1,1]){let i=e.at((Ft/2-.058)*t,3.27,1.009,t*Ye);i.box(0,0,0,2.06,.927,.123,u0);for(let r of[-.34,-.2,.2,.34])i.box(0,r,.073,2.01,.041,.051,gn,1.78);for(let r of[-.31,-.17,0,.17,.31])e.box(t*4.77,3.24+r,2.066,3.44,.036,.045,r===0?Yi:ae,r===0?2.01:0);let n=e.at(t*6.04,5.85,1.37,Ye);n.box(0,0,0,1.09,4.17,.312,u0);for(let r of[-1,1]){let d=n.at(0,0,r*.167,r===1?0:at);d.box(0,0,0,1.02,4.09,.025,8525354,.65);for(let s of[-1,1])d.box(s*.451,0,.023,.036,4,.046,Gi,2.22);d.loop(0,1.453,.04,.266,.034,Yi,2.44,24),d.at(0,-.467,.029).panel(0,0,0,.801,2.865,De,1.55,"lumenBlade"),d.lamp(0,0,.21,Yi,5,1.36,2.38)}}for(let t=-27;t<=27;t++){for(let i of[.65,1.23,1.809])e.cyl(t*.241,2.594,i,.043,.058,ke,2.45,7,.031);t%8===0&&e.lamp(t*.241,2.45,1.49,gn,4.3,1.72,1.48)}for(let t of[-1,1]){let i=Qa+t*1.09,n=t*Ft/2;e.wall((n+i)/2,0,Math.abs(n-i),.24);let r=t===1?5.06:-2.56;e.box((n+r)/2,1.27,0,Math.abs(n-r),2.68,.23,u0),Qt(e,(n+r)/2,1.29,.133,Math.abs(n-r),2.61,u0);let d=(r+i)/2,s=Math.abs(r-i);K0(a,e.at(d,1.39,0),s,2.34),e.box(d,.123,0,s,.24,.18,K);for(let l of[r,i,d])e.box(l,1.33,0,.089,2.66,.171,ae);e.box(d,.943,0,s,.043,.152,ae),e.box(i,1.35,.119,.046,2.47,.044,Gi,1.5);let o=K0(a,e.at(0,1.288,-.182),1.068,2.52,6895434),c=a.batch(l=>{let f=l.at();for(let u of[-1,1])f.box(u*.525,0,0,.044,2.54,.046,ae),f.box(0,1.24*u,0,1.071,.075,.048,ae);f.box(-t*.397,-.11,.06,.033,.59,.046,Gi,-.38)});c.rotation.y=e.a,c.add(o),o.rotation.y=0,o.position.set(0,0,0);let h=0;a.animations.push((l,f)=>{let{x:u,z:m}=a.camera.position,b=Math.hypot(u-e.x,m-e.z-Qa);h+=(ge((3.57-b)*.65)-h)*(1-Math.exp(-f*11)),c.position.set(...e.point(Qa+t*(.535+1.057*h),1.275,-.185))})}Mo(e.at(-5.71,1.33,.231),"feature1"),Mo(e.at(-3.78,1.33,.231),"feature0"),Mo(e.at(5.96,1.33,.231),"feature2"),e.top(Qa,.046,.26,2.23,1.39,"road",9908539),e.box(Qa,.054,0,2.32,.057,.27,ae);for(let t of[Qa-1.34,Qa+1.34,-6.54]){let i=e.at(t,0,1.52);i.cyl(0,.058,0,.156,.11,ae,0,18,.06),i.cyl(0,.472,0,.031,.84,ae),i.cyl(0,.899,0,.052,.157,Gi,1.6,16),i.cyl(0,.99,0,.064,.035,ae),i.wall(0,0,.21,.21)}e.panel(-.82,2.254,.119,2.87,.508,De,1.16,"project")}function n$(a,e){for(let d=-2;d<=2;d++)for(let s=0;s<2;s++)e.top(d*Ft/5,.035,-1.257-s*2.497,Ft/5+.004,2.52,"azulejo",11175299);e.box(0,.014,-2.52,Ft,.035,5.04,K),e.box(0,3.55,-2.56,Ft,.16,5.51,Ni);let t=e.at(1.585,0,-4.97);t.box(0,1.79,0,10.64,3.6,.23,u0),t.wall(0,0,10.64,.23),Qt(t,0,1.77,.14,10.58,3.3,u0),t.panel(.89,2.41,.212,4.56,.701,De,1.5,"frontcinema");for(let d=-3;d<=3;d++)t.box(d*1.382,1.696,.18,.035,3.35,.029,ae);for(let d=-5;d<=5;d++)e.box(d*1.227,3.39,-2.5,.127,.16,4.92,bt),e.box(d*1.227,3.297,-2.5,.046,.018,4.59,gn,1.48);e.box(0,3.225,-1.43,Ft-.12,.13,.136,ae);for(let d of[-5.07,-2.47,.31,2.54,4.77])w0(e,d,-1.43,2.53,16755293,.235);for(let d of[-1,1]){let s=e.at((Ft/2-.04)*d,0,-2.5,-d*Ye);s.box(0,1.85,0,5.06,3.7,.11,Ni),Qt(s,0,1.45,.09,5.05,2.86,u0);for(let o of[-1,1])Mo(s.at(1.09*o,1.45,.189),d===1?o===1?"feature1":"feature0":o===1?"feature2":"feature0");s.box(0,2.99,.13,4.95,.035,.14,gn,1.6)}let i=e.at(1.47,0,-3.349);i.wall(0,-.518,6.58,1.98),i.box(0,.538,0,6.52,.981,.781,ya),Qt(i,0,.512,.399,6.47,.813,u0),Xt(i,0,1.053,0,6.71,.982,"walnut",.106);for(let d of[.13,.926])i.box(0,d,.479,6.53,.036,.039,Gi,1.43);for(let d of[-1,1])i.box(d*3.213,.49,-.816,.104,.93,1.69,u0),i.box(d*3.209,.991,-.841,.137,.093,1.69,ae);for(let d of[-2.68,-1.97,-1.24,1.45,2.05])Sr(i.at(d,1.056,.16),d>0);Ht(a,e.at(1.156,0,-4.122,-.24),"ren","denim","cook"),i.box(.28,1.11,-.077,.312,.113,.273,K),i.box(.296,1.282,-.052,.359,.252,.069,K),i.panel(.29,1.283,-.012,.293,.123,De,1.45,"pop");for(let d=0;d<5;d++)i.box(-.424+d*.011,1.064+.015*d,.19,.259,.015,.137,d===4?16750934:ke,-.44);let n=i.at(2.734,1.058,-.085);n.box(0,.092,0,.841,.184,.583,ya),n.box(0,.882,0,.886,.186,.603,ya),n.panel(0,.891,.307,.774,.144,De,1.78,"pop");for(let d of[-1,1]){for(let s of[-1,1])n.box(.392*d,.484,.271*s,.044,.672,.044,ae);K0(a,n.at(d*.39,.499,0,d*Ye),.51,.609,16755768)}K0(a,n.at(0,.499,.27),.772,.609,16759644),n.box(0,.778,0,.71,.029,.46,ke,2.19),n.cyl(0,.695,0,.048,.129,K),n.cyl(0,.581,0,.147,.116,ae,-.4,24,.177),n.lamp(0,.429,.161,Gi,2.69,1.74,.47),n.box(0,.226,0,.732,.102,.49,16758349,-.4);let r=Ve();for(let d=0;d<304;d++){let s=(r()-.5)*.68,o=(r()-.5)*.45;n.cyl(s,.289+r()*.046+.063*Math.cos(s*6),o,.029,.051,d%3?ke:Gi,-.37,6,.042)}for(let d of[-1.32,1.51,3.81])e.lamp(d,2.236,-3.08,Gi,4.22,2.18,1.27),e.lamp(d,.224,-2.7,Yi,2.13,1.3);Gt(e.at(-2.77,0,-4.215),1.72),Gt(e.at(5.732,0,-4.018),1.57),e.box(-5.064,.048,-3.1,2.47,.023,3.82,ya);for(let d of[-1,1])e.box(-5.064+d*1.081,.061,-3.101,.029,.005,3.824,ae);e.box(-5.098,3.032,-4.893,3.539,.926,.295,Ni),e.panel(-5.098,2.969,-4.732,2.952,.527,De,1.82,"theater"),e.lamp(-5.147,2.45,-4.6,Yi,3.96,1.59,1.38)}function r$(a){a.box(-.584,1.855,-6.171,6.318,3.713,2.439,Ni),a.wall(-.584,-6.167,6.318,2.426),a.box(-4.55,4.015,-7.04,4.65,.32,4.14,Ni),a.box(-5.62,2.113,-8.899,2.451,4.27,.166,Ni),a.wall(-5.62,-8.899,2.451,.166),a.box(-3.13,.537,-8.167,1.666,.61,1.528,2626346);for(let t=0;t<14;t++){let i=5+(t+.5)*4/14,n=.035+Tn(i+2/14);a.box(-4.578,n-.62,-i,4.544,1.24,.293,5837094);for(let r of[-1,1])a.box(-5.14+r*1.134,n+.003,-i,.036,.013,.276,ae),t%2===0&&a.box(-5.14+r*1.298,n+.007,-i,.084,.018,.217,Gi,1.26)}for(let t of[-1,1]){let i=t===1?2.39:3.84,n=a.at(t===1?-3.782:-6.748,0,-5-i/2,-t*Ye);for(let d=0;d<17;d++)n.box(i*((d+.5)/17-.5),2.1,0,i/17-.017,3.83,.127,u0);for(let d of[-.27,.27]){let s=d*i;n.box(s,2.238,.116,.288,.687,.207,ae),n.cyl(s,2.244,.191,.096,.524,ke,1.63,12),n.lamp(s,2.222,.341,gn,2.87,1.4,1.07)}let r=t===1?-3.981:-6.55;a.rod([r,.93,-5],[r,.93+Tn(5+i),-5-i],.036,ae,-.39)}a.panel(-5.57,2.589,-8.793,1.901,.373,De,1.716,"theater"),a.lamp(-5.376,2.79,-8.223,Yi,2.73,1.5),a.box(-3.18,3.215,-8.942,2.599,.604,.176,Ni),a.panel(-3.18,3.222,-8.841,1.52,.283,De,1.41,"project"),a.at(-3.18,3.222,-9.044,at).panel(0,0,0,1.534,.285,De,1.46,"cinemaExit")}function d$(a){a.box(0,.214,0,.531,.341,.487,K),Ue(a,[[.29,.31,.24],[.344,.339,.296],[.445,.345,.303],[.481,.281,.247],[.492,.001,.001]],9509936,0,18),Ue(a,[[.284,.315,.1,.191],[.541,.351,.099,.247],[.757,.348,.093,.299],[1.043,.327,.089,.343],[1.131,.281,.082,.358],[1.158,.181,.071,.367],[1.159,.001,.001,.365]],9509936,0,24),Ue(a,[[.864,.213,.072,.247],[.913,.263,.097,.261],[1.056,.24,.096,.292],[1.128,.106,.063,.327],[1.131,.001,.001,.329]],11679287,0,16);for(let i of[-1,1]){let n=i*.377;a.box(n,.339,0,.096,.492,.496,K),a.box(n,.631,0,.113,.092,.52,5578801),a.cyl(n,.671,-.206,.069,.028,ae,0,12),a.cyl(n,.685,-.206,.055,.014,K,0,12),a.rod([i*.319,.517,.227],[i*.304,1.04,.332],.008,11679287,-.39)}}function s$(a,e,t){e.box(2.302,3.8,-8.902,9.076,7.6,.189,Ni),e.wall(2.302,-8.91,9.076,.182),e.box(-3.23,5.614,-8.902,2.37,3.85,.193,Ni),e.box(-5.604,5.61,-8.902,2.49,3.89,.218,Ni),e.box(-1.906,2.38,-8.176,.396,2.78,1.48,Ni),e.wall(-1.906,-8.176,.396,1.48),e.box(0,7.531,-16.58,Ft,.26,15.68,Ni),e.box(0,3.73,-24.339,Ft,7.52,.206,K),e.box(0,.555,-9.872,Ft,1.061,1.801,3739690),e.box(0,.034,-22.929,Ft,.065,3.031,3281965),e.wall(0,-23.119,Ft,2.476),e.box(0,.34,-23.299,Ft,.68,2.37,K),e.box(0,.568,-22.095,Ft,.028,.028,16728865,1.046);for(let c=0;c<9;c++){e.box(0,7.31,-9.7-c*1.691,Ft,.316,.27,2367537);for(let h of[-1,1])e.box(h*5.072,7.1,-9.7-c*1.691,.798,.035,.068,Yi,.83)}for(let c of[-1,1]){let h=e.at(c*6.761,0,-16.573,-c*Ye);for(let l=0;l<15;l++){let f=(l-7)*1.029;if(h.box(f,3.65,.024,1.006,7.292,.152,l%2===1?3416122:2563642),h.box(f,3.48,.117,.033,6.842,.037,6763062),l%3===1){h.box(f,4.15,.19,.31,1.38,.296,K),h.box(f,4.15,.352,.076,1.059,.051,Yi,1.84),h.lamp(f,4.152,.433,Yi,4.331,1.35,1.536),h.box(f+.586,5.433,.317,.58,.923,.419,K);for(let u of[5.249,5.629])h.rod([f+.586,u,.52],[f+.586,u,.54],.173,2368568,0,.166,16,!0)}}for(let l=0;l<9;l++){let f=c*(5.953+l*.109);e.cyl(f,3.737,-23.253+Math.cos(l*2)*.08,.12,7.454,l%2?ya:7409959,0,11,.147)}e.lamp(c*4.81,4.444,-22.79,9619455,8,3.04,1.15),e.lamp(c*5.963,1.009,-22.656,Yi,4.15,1.66,1.047)}e.box(0,3.85,-23.6-.099,12,5.32,.183,394769),e.lamp(0,3.5,-22.42,11134207,9.71,3.27),e.lamp(0,4.7,-16.798,7773439,10.3,1.33),e.lamp(0,3.8,-11.41,9716939,8.02,.87);let i=new hi;d$(i.at());let n=new s0(i.mesh(a.solid).geometry,a.solid,Bn.length*Bn[0].seats.length),r=new Ge,d=0,s=0;for(let{depth:c,y:h,seats:l}of Bn){e.box(0,(h+.035)*.5,-c,Ft,h+.035,1.56+.002,4395814);for(let f of[-5.892,-3.17,3.17,5.892]){e.box(f,h+.043,-c-.74,.61,.016,.027,Gi,1.166);for(let u of[-1,1])e.box(f+u*.363,h+.039,-c,.029,.006,1.56-.017,ae);e.lamp(f,h+.123,-c-.584,gn,1.767,1.031,.488)}for(let f of l){let{x:u,occupied:m}=f,b=e.at(u,h+.038,-c);r.makeRotationY(b.a),r.setPosition(b.x,b.y,b.z),n.setMatrixAt(d++,r),b.wall(0,.033,.812,.634),b.shade(0,.002,0,1.29,1.468,.91),m&&(Ht(a,b.at(0,.458,0,at+f.yaw*.32),["guest1","aya","dad","guest0","guest2","ren","brush","bass"][s],["sweater","bomber","denim"][s%3],"movie",h+.038),s++,b.cyl(-.375,.787,-.206,.043,.193,ya,-.41,12,.059),b.cyl(-.375,.89,-.206,.061,.017,De,-.48,16),b.cyl(-.375,.947,-.206,.004,.119,Yi,0,8))}}a.scene.add(n);let o=e.at(0,5.632,-9.08,at);o.box(0,0,0,1.189,.648,.239,K),o.rod([0,0,.126],[0,0,.28],.197,4810650,0,.218,24,!0),o.rod([0,0,.282],[0,0,.296],.143,12312319,3.4,.138,28,!0),o.lamp(0,0,.37,9415423,4.5,1.81,4.471),ru(a,e),nu(a,e,()=>t.audio.filmTime??t.t)}function ou(a,e,t){n$(a,e),r$(e);for(let s of[-1,1])e.box(s*Ft/2,3.766,-12.2,.138,7.54,24.4,Ni),e.wall(s*Ft/2,-12.2,.138,24.4);let i=a.scene.children.length,n=a.animations.length;a.batch(s=>s$(a,s.at(e.x,e.y,e.z,e.a),t));let r=new wt;r.add(...a.scene.children.slice(i)),a.scene.add(r);let d=a.animations.splice(n);a.animations.push((s,o)=>{if(r.visible=a.camera.position.x>33.6,r.visible)for(let c of d)c(s,o)})}var Pi=4318975,To=16737319;function Ih(a,e=16433520){Ue(a,[[-.122,.028,.03],[-.088,.112,.091],[-.036,.138,.152],[.036,.152,.137],[.092,.116,.111],[.127,.068,.069],[.131,.001,.001]],e,-.39,20),a.rod([0,.013,.109],[0,.013,.177],.102,K,0,.091,22,!0),a.rod([0,.013,.16],[0,.013,.181],.073,1389668,-.39,.059,24,!0),a.loop(0,.013,.187,.064,.007,Pi,1.92,20),a.rod([.019,.04,.182],[.019,.04,.187],.011,De,1.51,.011,9,!0);for(let t of[-1,1]){a.rod([.068*t,-.043,0],[t*.128,-.144,0],.016,K,0,.012),a.rod([.13*t,-.14,-.067],[t*.13,-.14,.06],.015,K,0,.015,8,!0),a.rod([t*.091,.051,0],[t*.239,.051,0],.031,Me);let i=a.at(.238*t,.064,0);i.cyl(0,0,0,.035,.066,K);for(let n=0;n<20;n++){let r=i.at(0,0,0,n*Se/20);r.box(0,0,.122,.041,.043,.013,e,-.43),r.box(0,.012,.13,.041,.006,.004,t===1?Pi:To,1.72)}for(let n=0;n<4;n++)i.at(0,0,0,n*Ye).box(0,0,.064,.017,.009,.096,K)}}function cu(a,e,t){c$(a,e);let i=e.at(0,0,-4.23);i.wall(0,0,1.57,1.57),i.shade(0,.036,0,3.12,3.12,.91),i.cyl(0,.468,0,.698,.895,1450810,0,36,.628),i.cyl(0,.144,0,.699,.039,Pi,1.79,36),i.cyl(0,.926,0,.928,.11,10861506,-.71,48),i.cyl(0,.987,0,.592,.012,K,0,36),i.cyl(0,1.001,0,.375,.039,Pi,1.68,48),i.cyl(0,1.023,0,.354,.026,K,0,48),i.panel(0,.737,.729,1.012,.218,De,1.67,"testflight"),i.lamp(0,1.17,.34,Pi,2.28,1.34,.72);let n=a.batch(r=>Ih(r.at()));a.animations.push(r=>{let d=ge((r-t.flight)/20),s=Se*d,c=Math.sin(Math.PI*d)**.45;n.position.set(...i.point(1.69*Math.sin(s*2)*c,1.19+c*(.964+.294*Math.cos(s*3)),1.81*Math.sin(s)*c)),n.rotation.set(.179*Math.sin(s*4),e.a+.481*Math.sin(1.7*r)+s*2,.24*Math.cos(s*2)*c,"YXZ")})}function o$(a,e){a.cyl(0,.017,0,.119,.032,2303035,-.39,19),a.cyl(0,.186,-.041,.013,.331,ae,-.44,9),a.box(0,.348,0,.153,.018,.131,K);for(let t=0;t<17;t++){let i=t*Math.PI/17,n=(t+1)*Math.PI/17;a.rod([Math.cos(i)*.134,.236+Math.sin(i)*.134,0],[Math.cos(n)*.134,.236+Math.sin(n)*.134,0],.019,e,-.44,.019,8)}for(let t of[-1,1])a.box(t*.134,.213,0,.016,.071,.03,Me),a.rod([t*.103,.167,0],[t*.139,.174,0],.082,e,-.41,.078,16,!0),a.rod([t*.079,.165,0],[t*.106,.169,0],.071,K,-.44,.082,16,!0),a.rod([t*.138,.174,0],[t*.147,.176,0],.053,ae,-.39,.045,16,!0),a.rod([t*.147,.176,0],[t*.151,.177,0],.032,Pi,1.29,.032,16,!0)}function c$(a,e){let s=[14868436,16739115,2501452,3774353,11946836,15059081];for(let m of[-1,1]){let b=e.at(m*3.192,0,-3.446,-m*Ye);b.wall(0,.269,5.86,.824),b.box(0,1.541,0,5.91,3.124,.135,1319225);for(let p=-18;p<=18;p++)b.box(p*.157,1.7,.07,.014,2.516,.082,Me);b.box(0,.548,.268,5.797,.974,.659,1319225);for(let p=-3;p<=3;p++){let D=b.at(p*.822,0,.612);D.box(0,.533,0,.803,.879,.041,Me),D.box(0,.861,.023,.207,.023,.032,K)}for(let p of[.947,1.641,2.251]){let D=p<1?.839:.452;b.box(0,p,D*.5,5.85,.063,D,K),b.box(0,p,D+.014,5.816,.018,.016,Pi,1.754)}b.panel(0,2.953,.233,2.33,.396,De,1.411,m===1?"soundwall":"serviceBay");for(let p=-2;p<=2;p++)b.box(p*1.159,2.398,.133,.865,.027,.058,10217471,1.61),b.lamp(p*1.159,1.925,.741,Pi,1.94,1.35,.61);for(let p=0;p<11;p++){let D=.515*(p-5),$=b.at(D,.979,.462,-.13+.16*Math.cos(p));if(m>0)o$($,s[p%6]);else{let I=$.at(0,.045,0,.126);I.box(0,.01,0,.336,.078,.249,K),I.box(0,.174,0,.265,.178,.089,s[p%6],-.38),I.box(0,.178,.042,.294,.096,.062,K),I.cyl(-.052,.277,0,.03,.036,Me),I.rod([.032,.167,.053],[.032,.167,.112],.084,Me,0,.082,16,!0),I.rod([.032,.167,.109],[.032,.167,.166],.068,K,-.44,.059,16,!0),I.loop(.032,.167,.171,.042,.006,Pi,1.31,14),I.box(-.106,.188,.079,.024,.012,.01,16718644,1.59)}for(let I=0;I<2;I++){let L=b.at(D,1.847+I*.61,.214);L.box(0,0,0,.396,.35,.244,(p+I)%3?2504532:11972524,-.39),L.box(-.117,0,.129,.018,.33,.017,s[p%6],-.41),L.panel(.031,-.109,.129,.217,.051,De,.85,"cargo"),L.rod([.025,.024,.126],[.025,.024,.138],.083,K,0,.086,14,!0),L.loop(.025,.024,.144,.06,.006,s[p%6],1.15,12)}}for(let p of[1.2,2.8])b.lamp(2.06,p,.73,8748287,2.3,.8)}let o=e.at(.47,0,-6.863);o.wall(-.47,-.657,6.8,2.029),o.box(-.47,.491,0,6.71,.928,.649,1319225),Qt(o,-.47,.481,.344,6.575,.792,4805222,79),o.box(-.47,.992,0,6.704,.094,.92,8952233,-.73),o.box(-.47,.928,.441,6.687,.033,.047,To,1.8),o.panel(1.42,.568,.418,1.946,.385,De,1.248,"serviceBay"),o.box(.368,1.139,-.138,.067,.245,.079,K),o.box(.368,1.342,-.129,.501,.299,.047,K),o.panel(.368,1.351,-.101,.425,.132,De,1.345,"fronttech"),Ht(a,e.at(.12,0,-7.597,0),"guest1","bomber","cook"),e.panel(0,2.555,-8.239,3.429,.603,De,1.36,"fronttech");for(let m of[-1,1]){let b=e.at(m*2.217,0,-8.088);b.box(0,1.788,0,1.68,2.63,.251,K);for(let D=0;D<4;D++){let $=b.at(0,.893+D*.524,.158);$.box(0,0,0,1.768,.051,.482,Me),$.box(0,-.041,.21,1.62,.012,.036,16756032,1.75);for(let I=-2;I<=2;I++){let L=$.at(I*.314,0,0);if(D%2){L.cyl(0,.233,0,.108,.356,s[I+2],-.42,12);for(let M of[.063,.406])L.cyl(0,M,0,.14,.052,Me,0,12)}else L.box(0,.196,0,.299,.326,.391,4015450),L.panel(0,.216,.197,.216,.056,De,.945,"cargo")}}e.lamp(2.12*m,2.08,-7.362,To,3.798,1.62,1.561);let p=o.at(-.47+1.989*m,1.047,.047,-m*.223);p.box(0,.027,0,1.069,.042,.521,3229794),Ih(p.at(0,.188,0),m===1?16249052:13522990);for(let D=0;D<4;D++)p.box(m*.416,.058,-.111+D*.061,.157,.021,.026,D%2?ae:To,-.37)}e.lamp(0,2.077,-7.213,16763255,3.94,2.21,.674);for(let m=0;m<3;m++){let p=e.at(0,2.988,-4.23).at(0,m*.071,0);for(let D=0;D<40;D++){let $=1.053+m*.217;p.at(0,0,0,Se*D/40).box(0,0,$,$*.153,.052,.035,m===1?Me:Pi,m===1?0:1.72)}}let c=new hi;c.at().box(0,.5,0,.074,1,.018,Pi,1.423);let h=new s0(c.mesh(a.solid).geometry,a.solid,21),l=new Ge,f=Array.from({length:21},(m,b)=>e.point((b-10)*.112,1.503,-8.205));a.scene.add(h),a.animations.push(m=>{for(let b=0;b<f.length;b++)l.makeRotationY(e.a),l.elements[5]=.12+.533*Math.abs(Math.cos(m*2.09+b*.373)*Math.sin(b*.522+m*1.363)),l.setPosition(...f[b]),h.setMatrixAt(b,l);h.instanceMatrix.needsUpdate=!0});for(let m of[-1,1]){let b=e.at(1.822*m,0,-.506);b.wall(0,0,.836,.84),b.cyl(0,.49,0,.349,.893,1319225,0,20,.401),b.cyl(0,.964,0,.413,.047,Pi,1.549,24),Ih(b.at(0,1.167,0,m*.337),m>0?15093809:6142359),b.lamp(0,1.39,.18,Pi,1.93,1.018,.89)}let u=e.at(-2.91,4.41,.936,Ye);u.box(0,0,0,.961,2.154,.248,K);for(let m of[-1,1])u.at(0,0,m*.132,m===1?0:at).panel(0,0,0,.798,2.03,De,1.627,"kiteBlade"),u.box(.45*m,0,0,.031,2.09,.271,Pi,1.89);u.lamp(0,0,0,Pi,5.11,1.73,1.81)}var Yr=2168870,hu=15182424;function lu(a){a.box(0,.631,-.153,1.596,1.257,.423,Yr,-.69),a.panel(0,.826,.062,1.437,.764,11965321,-.69,"walnut"),Xt(a,0,1.295,-.143,1.667,.507,"walnut");for(let e of[-1,1])a.box(.787*e,.637,-.063,.066,1.259,.54,4399646,-.71),a.box(.764*e,.744,.212,.092,.17,.451,Yr,-.69),a.cyl(.753*e,.359,.32,.044,.669,3612964,-.68,12,.057),a.cyl(.753*e,.068,.32,.059,.061,ae,-.71),a.cyl(.753*e,.612,.32,.059,.051,ae,-.71),a.box(e*.656,1.056,.081,.014,.305,.027,ae,-.71);for(let e of[.252,.925,1.186,1.253])a.box(0,e,.073,1.52,.012,.025,ae,-.71);a.box(0,.723,.197,1.56,.102,.456,Yr,-.69);for(let e=0;e<52;e++){let t=(e-25.5)*.027;a.box(t,.795,.287,.0257,.041,.246,16770511,-.44),![1,4].includes(e%7)&&e<51&&a.box(t+.0135,.828,.248,.0154,.025,.147,K,-.67)}for(let e=-1;e<=1;e++)a.rod([e*.085,.066,.02],[e*.092,.051,.248],.014,ae,-.66,.022,12,!0);a.box(0,.844,.152,1.41,.012,.053,10040105,-.49),a.box(0,1.009,.128,.61,.301,.021,Yr),a.box(0,.866,.133,.659,.022,.147,ae);for(let e of[-1,1]){let t=a.at(.122*e,1.016,.169,-e*.097);t.box(0,0,0,.24,.277,.009,ke,-.53);for(let i=-2;i<=2;i++)for(let n=-2;n<=2;n++)t.box(0,.047*i+.005*n,.006,.209,.001,.002,Me,-.51);t.box(e*.084,-.116,.016,.015,.049,.017,ae)}}function fu(a){let n=[[.19,.075],[.206,.177],[.245,.241],[.308,.294],[.387,.321],[.512,.327],[.601,.31],[.648,.269],[.679,.232],[.699,.258],[.72,.195],[.776,.168],[.835,.171],[.88,.207],[.904,.24],[.923,.209],[.974,.232],[1.042,.225],[1.118,.183],[1.16,.123],[1.197,.06],[1.231,.026]];a.cyl(0,.162,0,.012,.316,Me),a.cyl(0,.017,0,.027,.033,K);let r=(d,s)=>{let[o,c]=n[d],h=s/10;return a.point(h*c,o,.096+.048*(1-h*h)*Math.min(1,4*c))};for(let d=1;d<n.length;d++){for(let o=-10;o<10;o++)a.b.quad(r(d-1,o),r(d-1,o+1),r(d,o+1),r(d,o),Math.abs(o)<7?9978406:7812648,-.68);for(let o of[-1,1]){let c=(h,l)=>[o*n[h][1],n[h][0],l];a.b.quad(a.point(...c(d-1,-.099)),a.point(...c(d,-.099)),r(d,10*o),r(d-1,10*o),5447970,-.67),a.rod(c(d-1,.097),c(d,.097),.006,12938539,-.48)}let s=(o,c)=>a.point(n[o][1]*c,n[o][0],-.099);a.b.quad(s(d,1),s(d,-1),s(d-1,-1),s(d-1,1),9978406,-.68)}a.cyl(0,1.497,.075,.037,.669,5447970,-.66,14,.031),a.rod([0,.846,.156],[0,1.819,.115],.052,K,-.61,.031,9,!0),a.cyl(0,1.862,.064,.049,.171,9978406,-.65,16),a.rod([-.043,1.982,.09],[.043,1.982,.09],.064,9978406,-.69,.064,18,!0),a.box(0,.63,.167,.143,.044,.098,15518851,-.61),a.rod([0,.229,.133],[0,.505,.177],.024,K,-.62,.068,9,!0);for(let d of[-1,1]){for(let o of[1.821,1.909])a.rod([0,o,.082],[d*.082,o,.082],.011,ae,-.56,.023,8,!0);a.box(.049*d,.594,.169,.019,.061,.091,16367736,-.6);let s=o=>[d*(.126+.018*Math.sin(o*.531)),.569+.022*o,.137];for(let o=0;o<9;o++)a.rod(s(o),s(o+1),.0085,K,-.39);for(let o of[0,9]){let[c,h,l]=s(o);a.rod([c,h,l-.007],[c,h,l+.007],.016,K,-.42,.016,10,!0)}}for(let d=-1.5;d<=1.5;d++)a.rod([d*.019,.483,.201],[d*.023,.65,.218],.0018,ke,-.51),a.rod([d*.023,.65,.218],[d*.013,1.809,.151],.0018,ke,-.48)}function uu(a){let e=a.at(0,.285,.82);for(let t of[-1,1])e.rod([t*.211,0,-.037],[t*.329,-.26,.154],.014,Me),e.rod([0,0,-.236*t],[0,0,-.246*t],.287,ae,-.69,.287,36,!0);e.rod([0,0,-.23],[0,0,.23],.282,10504740,-.66,.282,36,!0),e.rod([0,0,.24],[0,0,.254],.269,Yr,-.47,.269,36,!0),e.loop(0,.046,.259,.093,.006,hu,-.47,31);for(let t=0;t<10;t++){let i=.281*Math.sin(t*Se/10),n=.281*Math.cos(t*Se/10);e.rod([i,n,-.239],[i,n,.24],.011,Me,-.62)}for(let[t,i,n,r]of[[-.144,.706,.347,.167],[.437,.597,.387,.21],[.071,.872,.701,.152]]){let d=a.at(t,i,n);d.cyl(0,-i/2,0,.017,i,Me),d.cyl(0,-.096,0,r,.191,9189665,-.64,24);for(let s of[-.188,0])d.cyl(0,s,0,r+.005,.023,9934997,-.69,24);d.cyl(0,.012,0,r-.006,.005,14142138,-.48,26);for(let s=0;s<8;s++)d.cyl(Math.sin(s*Se/8)*r,-.096,Math.cos(s*Se/8)*r,.008,.179,Me)}for(let[t,i,n,r]of[[-.533,1.036,.436,.201],[.516,1.102,.623,.245]]){let d=a.at(t,0,n);d.cyl(0,i/2+.038,0,.012,i+.075,12501165,-.69);for(let s=0;s<3;s++)d.at(0,0,0,s*Se/3).rod([0,.271,0],[0,.02,.226],.011,Me);Ue(d,[[i-.007,r,r],[i+.004,r,r],[i+.019,r*.31,r*.31],[i+.045,.038,.038],[i+.053,0,0]],hu,-.69,36),d.cyl(0,i+.046,0,.019,.049,K)}}var h$=new Q(0,1,0);function Bo(a,e,t){let i=t==="keys",n=t==="bass",r=t==="brush",d=Tr(t),s=i?9253186:n?2435131:2122335,o=n?.87:.574,c=new wt;c.position.set(e.x,e.y,e.z),c.rotation.y=e.a,a.scene.add(c);let h=b=>{let p=a.batch(D=>b(D.at()));return c.add(p),p},l=h(b=>{if(Ue(b,[[-.139,.197,.128],[-.026,.204,.155],[.127,.161,.12],[.278,.177,.147],[.415,.211,.128],[.497,.153,.092],[.559,.072,.061]],s,-.42,18,.055),Ue(b,[[.507,.109,.103],[.535,.098,.089],[.565,.076,.076],[.552,.058,.064]],n?ke:s,-.39,18),i)for(let p=-6;p<=6;p++)b.cyl(.016*p,.398+.0026*p*p,.138-Math.abs(p)*.007,.007,.014,ke,-.5,8);else{for(let p=0;p<5;p++)b.cyl(0,.062+p*.078,.138,.008,.019,ae,-.41,7);for(let p of[-1,1])b.rod([0,.412,.133],[p*.072,.52,.082],.019,n?ke:K,-.4,.026);n&&b.rod([0,.495,.107],[0,.25,.151],.026,11487285,-.49,.043)}for(let p of[-1,1])Ue(b.at(.184*p,.418,0),[[-.083,.059,.087],[0,.081,.092],[.052,.06,.068],[.079,0,0]],s,-.43,14)});l.position.y=o;let f=h(b=>{fa(b.at(0,-1.42,0),t),n&&(Ue(b,[[.254,.108,.122],[.272,.123,.133],[.332,.123,.124],[.373,.104,.103],[.391,.026,.032]],K,-.48,24,.046),b.cyl(0,.255,0,.153,.012,2367797,-.56,28),b.cyl(0,.28,0,.129,.024,7938594,-.46,26))});l.add(f),f.position.y=.551,e.shade(0,.004,.054,.931,.945,.77);for(let b of[-1,1]){let p=[b*.138,n?.478:.506,n?.049:.326],D=[b*.147,.12,n?b*.143:.279];e.rod([b*.098,o,0],p,.105,K,-.46,.082,14,!0),e.rod(p,D,.079,K,-.41,.056,14,!0),ga(e.at(D[0],.014,D[2],.196*b))}n||(e.cyl(0,.484,0,.222,.071,3544864,-.66,24),e.cyl(0,.244,0,.039,.431,Me),e.cyl(0,.024,0,.213,.035,K));let u=[-1,1].map(b=>{let p=h(R=>Ue(R,[[0,.071,.077],[.262,.082,.079],[.683,.069,.071],[.874,.072,.073],[1.048,.059,.059]],s,-.47,12,.041)),D=h(R=>{Ue(R,[[-.1,.031,.036],[.035,.064,.062],[.233,.058,.059],[.763,.046,.049],[.894,.043,.046],[1,.029,.031]],s,-.45,12,.036),R.cyl(0,.896,0,.045,.093,i?K:ke,-.5)}),$=h(R=>{Ue(R,[[-.027,.009,.012,.016],[-.016,.039,.052,.021],[.013,.041,.049,.028],[.026,.031,.038,.019],[.031,0,0]],d,-.43,10);for(let E=0;E<4;E++){let C=(E-1.5)*.017;R.rod([C,0,.045],[C,-.012,.096-.009*Math.abs(E-1)],.01,d,-.43,.007,7,!0)}R.rod([-b*.027,.006,.016],[-b*.053,-.001,.069],.011,d,-.44,.009,7,!0)}),I=r?h(R=>{R.rod([0,0,-.036],[0,0,.148],.007,15386262,-.47);for(let E=-5;E<=5;E++)R.rod([6e-4*E,0,.144],[E*.009,.002,.242],.0017,14539726,-.44,.001,4)}):void 0,L=new Q,M=(R,E,C)=>{L.subVectors(C,E),R.position.copy(E),R.scale.y=L.length(),R.quaternion.setFromUnitVectors(h$,L.normalize())},A=new Q,P=new Q,H=new Q;return(R,E)=>{if(A.set(b*.19,.41,0).applyQuaternion(l.quaternion).add(l.position),i)H.set(b*(.15+.084*Math.sin(R*1.37+b)+.042*E),.897-.047*E+.012*Math.sin(7*R+b),.375+.023*Math.cos(R*2+b)),$.rotation.x=.263-.114*E,P.set(b*.251,.729+.036*E,.156);else if(n)b===1?(H.set(.262,1.48+.075*Math.sin(R*1.35)+E*.061,.442),$.rotation.y=-1.46,P.set(.385,1.301,.188)):(H.set(.086,1.015+.023*Math.sin(R*3),.486-.037*E),$.rotation.y=1.39,P.set(-.194,1.048,.203));else{let C=R*3.18+b*at/2,g=.072*(1-E)+.019*Math.cos(2*C+b);H.set(b*.198+.043*Math.cos(C),.813+g,.242+.043*Math.sin(C)),P.set(b*.277,.688,.052);let S=b>0;S&&(H.x=.345+.027*Math.sin(C),H.y=1.185+g,H.z=.424,P.y=.893),I.position.copy(H),I.position.z+=.036,I.rotation.set(.418+g*3.45,S?.59:.08,0,"YXZ")}M(p,A,P),M(D,P,H),$.position.copy(H)}}),m=0;return(b,p)=>{let D=b.time,$=D*3.18+(i?1:n?2.8:0);m=qi(m,n?b.low:i?b.mid:b.high,17,p),l.rotation.x=(i?.127:.041)+.036*Math.sin($*.5)+.064*m,l.rotation.z=.053*Math.sin($*.71),f.rotation.set((i?.214:n?.156:.058)+.035*Math.sin($)+.071*m,.22*Math.sin($*.24)+(n?.36:i?.318:0),.046*Math.sin($*.3),"YXZ");for(let I of u)I(D,m)}}var mu=6430517,l$=1258058;function Du(a,e,t,i){let n=Math.floor(e*54);function r(d,s){let o=d*e/n,c=o*28+.3*Math.sin(o*4)-.07*s;return a.point(o-e/2,s*t/6+.013*Math.sin(c),(.069+.006*(6-s))*Math.sin(c)+.018*Math.sin(c*2))}for(let d=0;d<n;d++)for(let s=0;s<6;s++){let o=Math.sin(28*(d+.5)*e/n);a.b.quad(r(d,s),r(d+1,s),r(d+1,s+1),r(d,s+1),i+(o>.51?2164750:o<-.43?-1115670:0),-.72)}}function f$(a,e,t){e.cyl(0,0,0,.112,.282,K,-.61,18,.094),e.cyl(0,-.092,0,.119,.023,ae,-.61,20),e.cyl(0,-.144,0,.099,.009,t,2.71,22),e.lamp(0,-.28,0,t,3.21,1.66,1.24),e.lamp(0,-1.61,.142,t,2.19,1.31);let i=new st(new rr(.086,.74,2.817,24,1,!0),new we({transparent:!0,depthWrite:!1,blending:kt,uniforms:{t:a.uni.time,c:{value:new et(t)}},vertexShader:"varying vec3 p;varying float fade;void main(){p=position;fade=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;varying float fade;uniform vec3 c;uniform float t;
      void main(){float mist=.96+.09*sin(11.*p.x+6.*p.z+3.*p.y+t*.61);
        gl_FragColor=vec4(c, .095*mist*fade*fade*(.63+.37*sin(3.*p.x+6.*p.z+t)));}`}));i.position.set(...e.point(0,-1.547,0)),a.scene.add(i)}function u$(a,e,t){e.wall(0,-6.847,5.71,2.93),e.box(0,.137,-6.889,5.562,.266,2.915,K),Xt(e,0,.306,-6.889,5.56,2.94,"walnut"),e.box(0,.204,-5.417,5.536,.021,.021,ae),e.box(0,.107,-5.417,5.536,.015,.027,16741958,1.47),Du(e.at(0,.297,-8.062),5.573,3.13,mu);let i=e.at(0,2.503,-7.885);for(let[o,c,h,l,f]of[[0,0,.527,.4503,1.834],[.19,.091,.443,.5785,1.7059]]){let u=m=>[o+h*Math.cos(at*(l+(f-l)*m/34)),c+h*Math.sin(at*(l+(f-l)*m/34)),0];for(let m=0;m<34;m++)i.rod(u(m),u(m+1),.019,16762245,2.14,.019,8)}for(let[o,c,h]of[[.31,.29,.13],[.523,.133,.056],[.266,.069,.046]])i.box(o,c,0,.016,h*2,.016,16761992,2.03),i.box(o,c,0,1.58*h,.014,.015,16765593,1.96);for(let o of[-1,1]){for(let c=-2;c<=2;c++)i.box(o*1.616,c*.068,0,1.858-.088*Math.abs(c),.011,.022,16751442,c===0?1.27:.83);for(let c=0;c<6;c++){let h=i.at((.814+c*.273)*o,-.069+c%3*.069,.02);h.rod([0,0,-.012],[0,0,.012],.038,ae,-.42,.038,12,!0),h.box(.031,.103,0,.012,.199,.014,ae)}for(let c=0;c<5;c++)e.cyl(o*(2.44+.051*c),1.794,-7.767,.017,2.932-.16*c,ae,-.57,10)}i.lamp(0,.027,.102,16741436,1.647,1.986,.995),e.rod([-2.63,3.27,-6.342],[2.63,3.27,-6.342],.037,ae);for(let[o,c,h]of[[-1.387,-6.489,16756066],[0,-7.058,8495103],[1.49,-6.341,16757865]])f$(a,e.at(o,3.158,c),h);let n=e.at(-1.985,.31,-6.522,Ye-.204);lu(n);let r=e.at(.095,.31,-7.341,-.166);uu(r);let d=e.at(1.414,.31,-6.706,-.186);fu(d.at(.157,0,.274,.13));let s=[Bo(a,n.at(0,0,.755,at),"keys"),Bo(a,d,"bass"),Bo(a,r,"brush")];a.animations.push((o,c)=>{let h=a.camera.position;if(h.y>5||h.x>8||Math.abs(h.z-e.z)>14)return;let l=t.audio.readStage(o);for(let f of s)f(l,c)});for(let o of[-1,1]){let c=e.at(o*2.375,.31,-5.792,-.16*o);c.box(0,.303,0,.418,.6,.371,K,-.67);for(let h=0;h<2;h++){let l=h?.469:.199,f=h?.071:.132;c.rod([0,l,.181],[0,l,.202],f,4665655,-.48,f-.016,22,!0),c.rod([0,l,.199],[0,l,.209],f*.61,K,-.58,f*.39,18,!0),c.loop(0,l,.201,f,.005,ae,-.46,20)}c.box(.154,.534,.188,.017,.017,.023,16742955,1.42)}}function p$(a){a.cyl(0,.018,0,.085,.027,ae,-.7,22,.062),a.cyl(0,.124,0,.014,.188,ae,-.67,14),a.cyl(0,.235,0,.12,.131,16746820,1.15,22,.071),a.cyl(0,.175,0,.117,.016,ke,1.57,22),a.cyl(0,.3,0,.075,.017,ae,-.56,20),a.lamp(0,.164,0,16747837,1.719,1.71,.61)}function pu(a){a.wall(0,0,.584,.547),a.shade(0,.039,0,1.277,1.06,.77),a.cyl(0,.073,0,.251,.061,K,-.69,20,.174),a.cyl(0,.38,0,.042,.616,ae,-.69,18),a.cyl(0,.697,0,.374,.068,5646372,-.68,30),a.cyl(0,.706,0,.377,.014,ae,-.67,30),a.cyl(0,.733,0,.36,.008,3743268,-.72,30),p$(a.at(.192,.74,-.071)),f0(a.at(-.144,.74,.094)),f0(a.at(-.067,.74,-.168))}function Pu(a,e,t){u$(a,e,t);for(let i of[-1,1]){let n=e.at(2.601*i,0,-2.696,-Ye*i);Qt(n,0,.609,0,5.306,1.166,5122335),Du(n.at(0,1.111,.028),5.183,2.224,l$),n.box(0,1.135,.147,5.25,.043,.049,ae),n.box(0,1.11,.124,5.205,.019,.071,16220729,1.273);for(let s of[-1.624,.016,1.624]){let o=n.at(s,1.95,.171);o.cyl(0,0,0,.073,.531,16757359,1.376,16);for(let c of[-.292,.292])o.cyl(0,c,0,.089,.085,ae,-.69);o.lamp(0,.018,.104,16741704,2.071,1.472,.484)}let r=e.at(2.166*i,0,-1.955,-Ye*i);Xa(r,2.656,7152691),Ht(a,r.at(.383*i,.485,0,.54*i),i>0?"guest0":"dad",i>0?"bomber":"denim","brew"),pu(e.at(1.473*i,0,-2.008,.525*i));let d=e.at(1.39*i,0,-3.21,i*.39);xa(d,.48,8926778);for(let s of[-1,1])d.rod([.189*s,.451,.072],[.208*s,.828,.201],.014,ae);d.box(0,.841,.199,.47,.184,.073,mu,-.64),Gt(e.at(i*2.144,0,-4.764),1.342),e.wall(i*2.144,-4.764,.501,.521);for(let s of[1.51,2.191])e.cyl(i*s,1.422,.046,.014,1.734,ae)}xa(e.at(-.168,0,-3.84),.503,8926778),pu(e.at(.648,0,-4.092,-.835)),e.lamp(0,2.58,-2.41,7689188,3.12,.704),e.lamp(0,1.05,-5.238,14632997,2.569,.86)}function Nr(a,e,t=0,i=.225){let n=i*e,r=i*3.89;a.box(0,r*.534,-.006,n+.09,.071,.085,6501154),a.box(0,r*.54,.031,n+.09,.011,.028,ae);for(let d=0;d<e;d++){let s=a.at((d-(e-1)/2)*i,Math.sin(d*53)*.014,.08,.05*Math.cos(d*9)),o=(t+d)%10;s.box(0,0,0,i*.89,r,.046,9983525),s.panel(0,0,.024,i*.88,r-.004,De,-.68,"board"+o),s.rod([0,r*.463,.027],[0,r*.55,-.031],.006,K),s.cyl(0,r*.456,.026,.012,.026,ae)}}function Hh(a,e,t){let i=[3171466,9187617,1916739,15259036][e%4],n=e%3?.111:.088;a.shade(0,.002,0,.35,.31,.63),a.cyl(0,.012,0,n*.53,.024,i,-.67,14);for(let r=0;r<t;r++){let d=.021+r*.035;a.cyl(0,d+.041,0,n*.51,.082,e%2?i:15391683,-.68,18,n),a.cyl(0,d+.08,0,n+.001,.009,e%2?ke:i,-.51,18),r===t-1&&a.cyl(0,d+.085,0,n*.939,.002,e%2?6829101:11639682,-.71,18)}}function bu(a){let e=Ve(1353);a.box(0,1.836,.036,7.86,1.86,.084,3678235);for(let i of[-1,1]){let n=a.at(i*2.725,0,.091);n.panel(0,1.84,.002,2.37,1.86,De,-.7,"walnut");for(let r of[-1,0,1])n.box(r*1.196,1.84,.116,.049,1.86,.32,6565655);for(let r=0;r<4;r++){let d=.981+r*.43;Xt(n,0,d,.146,2.41,.313),n.box(0,d-.052,.257,2.296,.014,.017,16761214,1.32);for(let s=0;s<8;s++){let o=n.at((s-3.5)*.289,d+.002,.161+e()*.017);if(r===0||r===2&&s<4){if(s===2)continue;let c=.21+e()*.101,h=[12095320,8136482,2570043,1515563][(s+r)%4];o.cyl(0,c*.39,0,.074,c*.78,h,-.74,16),o.cyl(0,c*.58,0,.075,c*.28,ke,-.67,16),o.cyl(0,c*.84,0,.074,.121*c,h,-.74,16,.035),o.cyl(0,c*.93,0,.03,c*.16,K,0,10),o.cyl(0,c,0,.033,.025,s%2?11677729:ae,-.48,12)}else Hh(o,s+r,2+Math.floor(5*e()))}}n.lamp(0,2.17,.57,16764042,2.4,.99)}let t=a.at(0,0,.094);for(let i=-5;i<=5;i++)for(let n=0;n<8;n++)t.box(i*.271,1.031+.23*n,0,.267,.225,.041,9080713,-.66);t.rod([-1.44,2.406,.121],[1.44,2.406,.121],.019,Me);for(let i=-3;i<=3;i++){let n=t.at(.389*i,0,.13);n.loop(0,2.374,.003,.043,.007,ae,0,10);let r=1.995+i%3*.055;n.rod([0,r,.033],[0,2.334,.003],.024,3876900,-.41),i%2===0||i===1?(n.rod([0,r,-.022],[0,r,.067],.132,i===1?9390632:2566194,-.71,.174,26,!0),n.loop(0,r,.065,.17,.009,ae,-.43,26),n.rod([0,r,.068],[0,r,.072],.136,1644834,-.53,.129,26,!0)):(n.rod([0,r,.052],[0,r+.212,.009],.013,13681063,-.68),n.rod([0,r,.037],[0,r,.098],.035,Me,-.7,.094,18,!0))}for(let i of[-1,1]){let n=t.at(.76*i,.946,.198);n.cyl(0,.016,0,.221,.048,K),n.cyl(0,.197,0,.174,.332,Me,-.71,32,.186),n.cyl(0,.358,0,.199,.03,12892848,-.69,32),n.cyl(0,.382,0,.181,.035,Me,-.67,32,.085),n.cyl(0,.415,0,.052,.047,K);for(let r of[-1,1])n.rod([i*r*.154,.276,0],[i*r*.254,.3,0],.022,K)}a.lamp(.118,1.852,.51,16764562,2.94,1.44)}function Jn(a,e,t,i=0){a.box(0,0,-.103,e+.039,t*.39,.053,2168608);for(let d of[-1,1])a.box(d*e/2,0,0,.032,t*.39,.228,5843490);let n=Math.floor(e/.328),r=Ve(6923+i);for(let d=0;d<t;d++){let s=a.at(0,(d+.5-t/2)*.39,0);Xt(s,0,-.178,0,e,.231,"walnut",.025),s.rod([-e/2,-.082,.107],[e/2,-.082,.107],.005,ae);for(let o=0;o<n;o++){let c=s.at(e*((o+.5)/n-.5),-.011,.018+r()*.04);for(let h=1;h<5;h++)c.box(.007*h,.002*h,-.023*h,.314,.316,.02,h%2?5457483:10257268,-.65);c.box(0,0,0,.313,.314,.014,ke),c.panel(0,0,.008,.314,.315,De,-.68,"sleeve"+(d*5+o+i)%12)}}}function $u(a){for(let e=0;e<3;e++){let t=a.at(0,e*.231,0);t.box(0,0,0,1.18,.224,.275,K),t.box(0,0,.131,1.133,.199,.025,e===1?3222057:10853253,-.66);for(let i=0;i<2;i++){let n=t.at(-.243+i*.242,0,.145);n.box(0,0,0,.221,.136,.036,K),n.panel(0,0,.02,.208,.111,e===1?15573830:4667695,e===1?1.45:.52);for(let r=-4;r<=4;r++)n.box(r*.021,.027,.023,.003,.017,.003,K);n.rod([0,-.051,.024],[.06*Math.cos(i+e*5),.045,.024],.003,K)}for(let i=0;i<4;i++){let n=.17+i*.097,r=i===3?.076:.035;t.rod([n,0,.144],[n,0,.211],r,Me,-.71,r,18,!0),t.box(n,.017,.212,.003,.023,.004,De,.77)}t.cyl(-.484,.011,.151,.012,.022,16742195,1.86)}}function Au(a,e){let t=Vt.belt.door,i=e.at(t,2.418,.217);i.rod([-1.21,0,0],[1.21,0,0],.028,ae);for(let n=0;n<4;n++){let r=(n-1.5)*.496,d=Math.sign(r);for(let b=-2;b<=2;b++)i.box(r+.097*b,-.025,.009,.038,.121,.056,1324105,-.49);let[s,o,c,h]=[ci.uzu0,ci.uzu1,ci.uzu2,ci.uzu3][n],l=a.batch(b=>{for(let p=0;p<22;p++)for(let D=0;D<10;D++){let $=(p/22-.5)*.489,I=D*.12;b.quad([$,I,0],[$+.489/22,I,0],[$+.489/22,I+.12,0],[$,I+.12,0],De,-.54,[s+(c-s)*p/22,o+(h-o)*D/10,s+(c-s)*(p+1)/22,o+(h-o)*(D+1)/10])}});l.position.set(...i.point(r,-1.254,0)),l.rotation.y=e.a;let f=l.geometry.getAttribute("position"),u=f.array.slice();l.frustumCulled=!1;let m=0;a.animations.push((b,p)=>{let D=a.camera.position,$=Math.hypot(D.x-i.x,D.z-i.z);if(!($>20)){m=qi(m,ge((1.84-$)*1.27),8,p);for(let I=0;I<f.count;I++){let L=u[I*3],M=u[I*3+1],A=1-M/1.2,P=Math.cos(b*2.5+n*.49+L*3+A*1.7),H=m*Math.sin(A*Ye),R=Math.sin(L*51+n+1.6*A*P),E=(d*.954-r)*H-.71*H*L;f.setXYZ(I,L+E,M+(.016*R+.014*P+Math.abs(E)*.408)*A,.028*R+.036*P*A+H*(.156+.063*R))}f.needsUpdate=!0}})}}var P$=1.097;function b$(a,e,t){let n=(f,u,m)=>{let{x:b,z:p,a:D}=ro(f*Ii/144);return t.point(b+m*Math.cos(D),u,p-m*Math.sin(D))};for(let f=0;f<144;f++){let u=(m,b,p,D,$,I)=>t.b.quad(n(f,m,b),n(f+1,m,b),n(f+1,p,D),n(f,p,D),$,I);u(.949,.237,1.098,.237,3224375,-.66),u(1.017,.238,1.032,.238,16757817,1.33),u(1.098,.237,1.103,.204,ae,-.7),u(1.103,.204,1.073,.204,Me,-.68),u(1.074,.204,1.074,-.205,K,-.54),u(1.073,-.204,1.102,-.204,Me,-.74),u(1.102,-.204,1.103,-.237,ae,-.69)}let r=new hi;r.at().box(0,0,0,.393,.013,Ii/144-.003,5398628,-.74),r.at().box(0,.006,0,.388,.004,.003,7698306,-.58);let d=new s0(r.mesh(a.solid).geometry,a.solid,144);d.frustumCulled=!1,a.scene.add(d);let s=new Ge,o=Cr.map((f,u)=>a.batch(m=>{let b=m.at();pa(b,f);for(let p of[-1,1])Cn(b.at(p*.0545,.033,0,1.18),u)})),c=Array.from({length:Rn},(f,u)=>{let m=o[u%3];if(u<3)return m;let b=m.clone();return a.scene.add(b),b}),h=Array.from({length:6},(f,u)=>a.batch(m=>pa(m.at(),Cr[u%3]))),l=h.slice(0,3).map(f=>f.geometry);a.animations.push(f=>{if(!d.parent?.visible)return;for(let m=0;m<144;m++){let{x:b,z:p,a:D}=ro(f*Er+m*Ii/144);s.makeRotationY(D+t.a),s.setPosition(...t.point(b,1.087,p)),d.setMatrixAt(m,s)}d.instanceMatrix.needsUpdate=!0;for(let[m,b]of c.entries()){let p=a.camera.position;b.visible=f>=e.belt.refill[m]&&Math.abs(p.z-t.z)<10.5;let{x:D,z:$,a:I}=sh(m,f);b.position.set(...t.point(D,P$,$)),b.rotation.y=t.a+I+Ye}let u=e.visit;for(let[m,b]of h.entries())if(b.visible=u?.spot.kind==="belt"&&m<(u.stack?.length??0),u&&b.visible){b.geometry=l[u.stack[m]];let p=u.spot.index;b.position.set(...t.point(.837*p,.963+.027*m,5.6-u.spot.p[0]-.337*p))}})}function $$(a){a.wall(0,-4.049,2.08,4.046),a.box(0,.462,-4.05,1.896,.888,4,4399394),Xt(a,0,.961,-4.05,2.12,4.01,"oak",.087),a.box(0,1.024,-4.05,.314,.166,4.104,1254192);for(let e of[-1,1]){let t=e===1?-2.05:-6.05;a.wall(0,t+.31*e,1.827,.651),a.wall(0,t+.788*e,1.285,.536),a.cyl(0,.46,t,.941,.882,5646618,0,40),a.cyl(0,.922,t,1.059,.076,12285771,-.66,46),a.cyl(0,.96,t,1.044,.002,13865302,-.69,46),a.cyl(0,.853,t,.982,.015,16744744,1.41,46),a.cyl(0,1.023,t,.161,.152,K,-.69,18);let i=a.at(e*.952,0,-4.05,e*Ye);Qt(i,0,.45,0,4.012,.83,6631962),i.box(0,.844,.048,4.003,.022,.026,16760403,1.24),i.rod([-2,.342,.069],[2,.342,.069],.024,ae);for(let n=0;n<32;n++){let r=at*(n+.5)/32;a.cyl(Math.cos(r)*.95,.462,t+e*Math.sin(r)*.95,.031,.811,7289640,-.68,6)}}}function Lu(a,e,t){$$(e),b$(a,t,e);let i=Ve(505);for(let r of[-1,1]){let d=e.at(2.568*r,0,-4.17,-r*Ye);Qt(d,0,1.536,0,8.122,3.07,6368802);for(let s of[-1,1]){let o=d.at(s*1.856,0,.068);if(o.box(0,1.926,0,3.461,1.468,.068,2112066),o.panel(0,1.926,.036,3.445,1.443,De,-.78,"walnut"),r*s>0)Nr(o.at(0,1.885,.039),10,0,.289);else{o.panel(0,1.925,.047,1.408,1.408,De,.93,r>0?"tideprint0":"tideprint1"),o.loop(0,1.926,.068,.691,.024,ae,-.68,50);for(let c of[-1,1])for(let h=0;h<9;h++)o.box(c*(.736+h*.113),1.926,.068,.051,1.421,.069,bt)}o.box(0,2.719,.146,3.59,.088,.377,bt),o.box(0,2.669,.247,3.43,.016,.035,16759139,1.41),o.lamp(0,2.119,.552,16754006,2.83,1.34)}for(let[s,o]of ao.entries()){let c=e.at(En*r,0,o,r*Ye);A$(c);let h=e.at(.806*r,.963,o,r*Ye);f0(h.at(-.278,0,-.093));let l=h.at(-.42,0,-.106);l.cyl(0,.064,0,.049,.124,2564130,-.67,14,.032),l.cyl(0,.132,0,.039,.021,12463143,-.54),no(r,s)&&(Ht(a,c.at(0,.657,0,at),r===1?"guest1":s===1?"ren":"brush",s===1?"denim":s===2?"bomber":"sweater","dine"),pa(h,Cr[s%3]),Cn(h.at(.007,.033,.012,.48),s%3))}}for(let r=0;r<5;r++){let d=-1.695-1.114*r;if(w0(e,0,d,2.243,16755526,.209),r===1||r===3){let s=e.at(0,1.112,d);s.cyl(0,.056,0,.093,.146,1198160,-.69,24,.073);for(let o=0;o<11;o++)s.rod([0,.093,0],[i()*.187-.091,.145+.213*i(),i()*.185-.089],.009,4424269,-.49,.001,6)}}let n=e.at(0,0,-7.435);n.wall(0,-.31,5.76,1.316),Qt(n,0,.497,.098,5.46,.962),Xt(n,0,1.021,0,5.46,.499,"walnut"),n.panel(0,2.271,-.8,3.923,.805,De,1.13,"frontbelt"),n.box(0,1.667,-.741,5.311,.061,.222,bt);for(let r=-8;r<=8;r++)r===0||r===1||Hh(n.at(.279*r,1.023,.011),r+9,Math.floor(i()*4)+1);n.lamp(0,2.174,-.241,16763266,4.13,2.109),Ht(a,n.at(.176,0,-.399),"guest2","chef","cook"),e.lamp(0,2.091,-.977,8975593,2.53,1.06)}function A$(a){a.wall(0,0,.428,.406),a.shade(0,.039,0,.954,.871),a.cyl(0,.058,0,.228,.043,K,0,20,.16),a.cyl(0,.355,0,.048,.611,ae),a.cyl(0,.595,0,.195,.067,K,0,22),a.cyl(0,.636,0,.209,.069,2647146,-.67,28,.198),a.cyl(0,.656,0,.203,.006,14531704,-.48,24);for(let e of[-1,1])a.rod([e*.157,.589,.091],[e*.151,.97,.19],.014,ae);for(let e=-3;e<=3;e++)a.box(.05*e,.941,.186-.004*e*e,.051,.117,.067,1393484,-.69)}var L$=[2652858,1937773,13772095,16750896,16117466,16758450,16439876,5386023,14173230,4944720,9746496,7354445];function I$(a,e,t){let[i,n,r,d]=ci[e];for(let s of[-1,1]){let o=(c,h)=>{let l=c/4-1,f=h/6,u=Math.max(0,Math.sin(Math.PI*f))**.6*Math.sqrt(1-l*l);return a.point(l*(.094-.009*Math.sin(f*Math.PI)),.01+f*.248+.003*Math.cos(c*7)*f,s*(.002+.057*u)-.031*f+.0045*Math.sin(c*2+h*.81))};for(let c=0;c<8;c++)for(let h=0;h<6;h++)a.b.quad(o(c,h),o(c+1,h),o(c+1,h+1),o(c,h+1),s>0?De:t,-.51,s>0?[i+c*(r-i)/8,n+h*(d-n)/6,i+(c+1)*(r-i)/8,n+(h+1)*(d-n)/6]:void 0)}for(let s of[.008,.262])a.box(0,s,-s*.12,.185,.017,.007,t,-.68)}function H$(a,e,t){a.box(0,.099,0,.108,.197,.104,t,-.49),a.panel(0,.099,.0526,.108,.196,De,-.49,e);for(let i of[-1,1])a.b.quad(a.point(-.054,.197,.052*i),a.point(.054,.197,.052*i),a.point(.054,.235,0),a.point(-.054,.235,0),i===1?De:t,-.48),a.b.quad(a.point(.054*i,.197,-.052),a.point(.054*i,.197,.052),a.point(.054*i,.235,0),a.point(.054*i,.235,0),t,-.47),a.at(.0546*i,.096,0,i*Ye).panel(0,0,0,.081,.137,12435129,-.46,e);a.box(0,.243,0,.109,.018,.008,t,-.48)}function M$(a,e){a.box(0,.031,0,.249,.06,.166,2824480,-.62),a.box(0,.056,0,.26,.013,.182,12930872,-.72),a.box(0,.069,0,.247,.014,.169,K,-.55),a.box(-.062,.082,0,.106,.022,.14,15721677,-.45),a.cyl(-.062,.099,0,.016,.014,10758690,-.44,10);for(let t=0;t<3;t++)a.box(.054,.084,-.05+.047*t,.098,.028,.037,e===1?15768905:13067569,-.5),a.box(.04,.101,-.05+.047*t,.013,.008,.034,8885837,-.48);for(let t of[-1,1])a.box(0,.091,.084*t,.254,.038,.004,13358809,-.67),a.box(.126*t,.091,0,.004,.038,.164,13358809,-.67);a.box(-.067,.111,0,.03,.003,.189,2109241,-.52),a.box(-.067,.071,.094,.03,.087,.004,2109241,-.52),a.top(.071,.111,.034,.065,.068,"tag"),a.panel(.036,.044,.093,.107,.039,De,-.52,e?"yen7":"yen11")}function T$(a,e){let t=L$[e],i="pack"+e;if(e<4)I$(a,i,t);else if(e<8)H$(a,i,t);else if(e<10)a.cyl(0,.072,0,.066,.144,t,-.42,14,.086),ua(a,i,.067,.087,0,.145),a.cyl(0,.151,0,.089,.014,ke,-.46,16),a.cyl(0,.16,0,.077,.004,t,-.44,16);else if(e<12)a.box(0,.117,0,.141,.233,.068,t,-.51),a.panel(0,.117,.035,.141,.233,De,-.44,i),a.box(0,.213,0,.145,.013,.07,ke,-.5);else if(e<15){a.cyl(0,.092,0,.044,.182,Me,-.66,16),ua(a,"can"+(e-12),.045,.045,.008,.165,!0);for(let n of[.006,.179])a.cyl(0,n,0,.045,.008,12699338,-.72,16);a.box(.003,.184,-.004,.014,.003,.034,Me,-.69)}else if(e<17){let n=e===15?10331212:7616034;a.cyl(0,.104,0,.054,.209,n,-.7,12),a.cyl(0,.231,0,.054,.046,n,-.72,12,.023),a.cyl(0,.261,0,.023,.021,n,-.66,12),a.cyl(0,.28,0,.025,.029,e===15?11064899:De,-.51,12),ua(a,e===15?"can2":"can1",.055,.055,.051,.131,!0)}else e<19?(lh(a.at(0,e===17?.043:.055,0),e-17,!1),e===18&&a.box(-.036,.048,0,.026,.091,.118,15254898,-.5)):M$(a,e-19)}function Iu(a,e){let t=Ve(9329),i=Array.from({length:21},()=>[]);function n(s,o){let c=new Ge().makeRotationY(o.a);c.scale(new Q(1,.972+.05*t(),1)),c.setPosition(o.x,o.y,o.z),i[s].push(c);let h=s>18?.33:s<4?.247:.181;o.shade(0,.001,0,h,h*.81,.77)}function r(s,o,c,h){let l=c.length*.346+.22;s.box(0,l*.5,-.151,o,l,.049,h?7636361:2311495,-.68),s.box(0,.12,.033,o,.22,.421,9870244,-.7);for(let f of[-1,1])s.box(f*(o/2-.012),l*.5,.029,.024,l,.416,11977674,-.68);if(h){s.box(0,l+.073,.044,o,.146,.448,12700103),s.box(0,l-.009,.203,o-.08,.021,.054,14679807,1.65),s.box(0,l+.07,.272,o-.02,.058,.009,1227406,.98),s.lamp(0,1.36,.59,13235199,1.94,.91);for(let f=0;f<28;f++)s.box(-o*.456+o*.034*f,.153,.249,.024,.062,.014,Me)}for(let[f,u]of c.entries()){let m=f*.346+.24;s.box(0,m-.025,.041,o,.05,.414,12501699,-.66),s.box(0,m-.029,.251,o,.05,.026,2441287,-.43),h&&s.box(0,m-.052,.188,o-.1,.012,.026,14744319,1.19),s.rod([-o/2,m+.048,.215],[o/2,m+.048,.215],.005,Me,-.68);let b=(o-.064)/u.length;for(let[p,D]of u.entries()){let $=b*(p+.5-u.length/2),I=D>=19?.272:D>=17?.198:D>=15?.12:D>=12?.104:D>=10?.155:D>=8?.19:D>=4?.124:.199,L=Math.floor(b/I)||1;for(let M=0;M<L;M++){let A=D<17&&t()<.55,P=!A||t()>.21;if(t()<.041&&L>1)continue;let H=s.at($+(M+.5-L/2)*b/L,m+.001,.118-t()*.027,t()*.156-.078);P&&n(D,H),A&&n(D,H.at(0,0,-.142,t()*.184-.092)),D>=19&&t()>.54&&n(D,H.at(.001,.115,.009,.038))}s.panel($,m-.024,.265,.115,.043,De,-.45,"yen"+D%12)}}h||s.box(0,l-.032,.039,o,.038,.421,ke,-.6)}for(let s of[-1,1]){let o=e.at(s*2.904,0,-3.405,-s*Ye);o.wall(0,.013,6.06,.558);for(let c=0;c<3;c++){let f=s<0?[[16,15,16],[13,12,14],[4,5,6],[15,16,15],[14,12,13],[6,7,5]]:c===1?[[19,20,19],[18,17,17],[20,19,20],[17,18,17],[8,9,8],[4,6,7]]:[[8,9,8],[3,2,0],[10,11,10],[0,1,3],[19,20,19],[5,6,4]];r(o.at((c-1)*2.016,0,0),2.012,f.map((u,m)=>c===2||c===0&&m%2?u.reverse():u),!0)}}let d=e.at(-.55,0,-3.43);d.wall(0,0,1.038,4.02);for(let s of[-1,1]){let o=d.at(s*.225,0,0,s*Ye);for(let h of[-1,1])r(o.at(h*.803,0,0),1.602,[[8,9],[10,11],h*s>0?[17,18]:[5,4],h>0?[1,3]:[0,2]],!1);let c=d.at(0,0,s*1.762,s>0?0:at);r(c,.944,[[19],[17],[17],[18]],!1),c.box(0,1.717,.09,.923,.174,.047,2311734),c.panel(0,1.718,.116,.904,.148,De,.88,"sale")}for(let s=0;s<9;s++)for(let o of[-1,1])n(8+(s<5?0:1),d.at(o*.21,1.592,(s-4)*.295,o*Ye+t()*.32));for(let[s,o]of i.entries()){if(!o.length)continue;let c=new hi;T$(c.at(),s);let h=new s0(c.mesh(a.solid).geometry,a.solid,o.length);o.forEach((l,f)=>h.setMatrixAt(f,l)),h.computeBoundingSphere(),a.scene.add(h)}}function Hu(a){let e=a.at(-.433,1.004,-6.92);e.box(0,.019,0,.538,.034,.374,K),e.cyl(0,.109,-.061,.062,.182,Me),e.box(0,.292,0,.51,.313,.096,K),e.panel(0,.293,.049,.454,.261,600104,.68),e.panel(0,.328,.051,.422,.109,De,1.12,"frontshop"),e.box(0,.213,.053,.419,.006,.004,5370820,1.24);let t=e.at(.435,0,.133,-.35);t.box(0,.045,0,.211,.09,.292,Me),t.box(0,.087,0,.18,.018,.254,K);for(let i=-1;i<=1;i++)for(let n=0;n<3;n++)t.box(i*.042,.101,n*.034,.032,.014,.021,i===1&&n===2?4508842:ke,-.51);t.box(0,.098,-.066,.158,.004,.079,4628142,.91);for(let i=0;i<2;i++){let n=e.at(1.537,.084*i,.041,i*.085);n.box(0,.018,0,.469,.035,.35,1323323);for(let r of[-1,1]){for(let d of[.036,.107,.174,.206])n.box(0,d,r*.18,.475,.026,.018,2323302,-.5),n.box(r*.229,d,0,.018,.026,.347,2323302,-.5);for(let d=-5;d<=5;d++)n.box(d*.044,.11,r*.18,.014,.191,.014,2579290,-.47),n.box(r*.229,.11,d*.034,.014,.191,.014,2579290,-.47)}}}function Mu(a,e){let t=Ve(417);e.wall(0,-7.21,6.51,2.52),e.box(0,1.641,-8.412,6.33,3.39,.11,203059,-.37),e.box(0,.166,-7.14,6.4,.328,2.52,1058616),e.box(0,.346,-5.865,6.39,.032,.023,2487039,2.11),e.box(0,3.16,-5.875,6.39,.43,.19,K),e.box(0,2.956,-5.859,6.39,.021,.083,4784121,2);let i=K0(a,e.at(0,1.667,-5.866),6.34,2.673,2655167);i.material.opacity=.138,Xa(e.at(0,0,-4.153,at),3.33,1585729),Ht(a,e.at(-1.18,.474,-4.21,at-.25),"ren","bomber","brew"),e.panel(0,3.174,-5.772,1.57,.39,De,1.23,"fronttide");for(let l=-1;l<2;l++)e.lamp(1.91*l,2.18,-5.7,1342975,4.4,1.87,2.1);for(let l=0;l<130;l++){let f=6*t()-3,u=-8+1.72*t(),m=.036+.15*t();if(e.cyl(f,.365,u,m*1.11,.045+m,1130075,-.38,7,m*.55),l%4===0)for(let b=0;b<7;b++)e.rod([f,.45,u],[f+t()*.2-.1,.54+t()*.55,u+.14*t()],.034,b===0?2264482:1402224,.57,.002,6)}let n=[],r=[];for(let l=0;l<=18;l++)for(let f=0;f<=42;f++){let u=f*Se/42,m=l/18*1.89,b=Math.sin(m)*(.93+.039*Math.sin(u*12)*l/18),p=n.length/3;n.push(b*Math.sin(u),Math.cos(m)*.72,b*Math.cos(u)),f*l&&r.push(p-44,p-43,p,p-44,p,p-1)}let d=new ht;d.setAttribute("position",new ze(n,3)),d.setIndex(r),d.computeVertexNormals();let s=new wt;s.position.set(e.x,e.y,e.z),s.rotation.y=e.a,a.scene.add(s);let o=Array.from({length:12},(l,f)=>{let u={time:{value:0},hue:{value:new Q(...f%3?[.24,.91,1]:[1,.37,.74])}},m=new we({uniforms:u,transparent:!0,blending:kt,depthWrite:!1,side:Ct,vertexShader:`varying vec3 P;varying float edge;uniform float time;
    void main(){P=position;vec3 p=P;p.xz*=.93+.13*sin(time-P.y*2.);p.y+=.07*sin(time)*P.y;
    vec4 eye=modelViewMatrix*vec4(p,1.);edge=1.-abs(dot(normalize(normalMatrix*normal),normalize(eye.xyz)));
    gl_Position=projectionMatrix*eye;}`,fragmentShader:`varying vec3 P;varying float edge;uniform vec3 hue;void main(){float a=atan(P.z,P.x);
    float rib=pow(.5+.5*cos(12.*a-P.y),8.);
    float alpha=.04+edge*edge*.51+rib*.078+.31*smoothstep(.135,.24,-P.y);
    gl_FragColor=vec4(mix(hue,vec3(1.),.5*edge),alpha);}`}),b=new st(d,m);s.add(b);let p=[];for(let $=0;$<21;$++){let I=.78*Math.sin($*2.4),L=.78*Math.cos($*2.4),M=.64+t()*1.84;for(let A=0;A<14;A++)for(let P=0;P<2;P++)p.push(I,-.14-(A+P)*M/14,L)}let D=new ht;return D.setAttribute("position",new ze(p,3)),b.add(new Ta(D,new we({uniforms:u,transparent:!0,blending:kt,depthWrite:!1,vertexShader:"uniform float time;varying float a;void main(){vec3 p=position;a=.5*exp(p.y*.71);p.xz*=.64+.3*exp(p.y*.75)+.095*sin(time-p.y*2.);p.x-=.105*p.y*sin(p.y*4.+time+p.z*2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"uniform vec3 hue;varying float a;void main(){gl_FragColor=vec4(hue,a);}"}))),b.scale.setScalar(.12+t()*.214),{bell:b,uni:u}}),c=new ht;c.setAttribute("position",new ze(Array.from({length:4200},()=>t()),3));let h=new $i(c,new we({uniforms:{time:a.uni.time},vertexShader:"uniform float time;void main(){vec3 p=position;p.y=fract(p.y+time*(.018+.041*p.x));p.x+=.008*sin(time+p.y*18.);gl_Position=projectionMatrix*modelViewMatrix*vec4((p.x-.5)*5.85,.36+p.y*2.59,-6.17-1.9*p.z,1.);gl_PointSize=1.+1.31*p.z;}",fragmentShader:"void main(){gl_FragColor=vec4(.4,.8,1.,.3);}",transparent:!0,depthWrite:!1,blending:kt}));h.frustumCulled=!1,s.add(h),a.animations.push(l=>{s.visible=a.camera.position.distanceToSquared(s.position)<480,s.visible&&o.forEach(({bell:f,uni:u},m)=>{let b=l*(1.83+m*.047)+m*2.17;u.time.value=b,f.position.set(-2.34+m%4*1.555+.37*Math.cos(l*.29+m*2.8),.948+Math.floor(m/4)*.716+.25*Math.sin(l*.36+m*3.3)+.065*Math.sin(b),-6.95+.613*Math.sin(l*.22+m*2.37)),f.rotation.set(.08,.3*l,.22*Math.sin(.52*l+m))})})}function Ro(a,e,t=bt){a.box(0,.504,0,e,.844,.061,t);for(let i=0;i<Math.floor(e/.079);i++)a.box(-e/2+.036+.079*i,.49,.04,.05,.76,.042,t);a.box(0,.92,0,e+.01,.062,.113,3678241);for(let i of[.23,.82])a.cyl(-e/2+.036,i,.063,.019,.12,ae);a.box(e/2-.104,.793,.079,.145,.041,.046,ae)}function B$(a,e){let t=e.at(-2.71,0,-4.12,Ye);bu(t),Nr(t.at(0,2.699,.594),10,0,.206),t.box(0,.46,.243,7.8,.91,.42,Me);for(let d=-6;d<=6;d++){let s=d*.57;if(t.box(s,.46,.464,.528,.8,.052,5395806),t.box(s,.74,.499,.31,.014,.048,K),d%2)for(let o=0;o<6;o++)t.cyl(s,.933+.03*o,.307,.072,.035,ke,-.34,20,.11)}t.box(0,2.77,.27,7.9,.045,.38,K),t.box(0,2.738,.39,7.86,.017,.031,16767112,2);let i=e.at(-.72,0,-4.19,Ye);e.wall(-1.59,-4.175,2.67,8.35),Ro(i.at(-3.672,0,.19),.93),Ro(i.at(3.68,0,.19),.94),Qt(i,0,.46,.315,6.43,.91,5452318),i.box(0,.456,0,6.42,.91,.64,bt);for(let d=-1;d<=1;d++)Xt(i,d*2.15,.96,0,2.146,.93);i.box(0,.87,.383,6.42,.031,.028,16752940,1.65),i.box(0,1.064,-.299,6.13,.227,.082,2824980),i.panel(0,1.056,-.254,6.07,.19,De,-.7,"oak"),i.box(0,1.189,-.287,6.28,.057,.196,bt),i.box(0,1.16,-.176,6.02,.009,.014,16761218,1.69);let n=Ve(224);for(let d=0;d<6;d++){let s=-2.32+.89*d,o=i.at(s,0,.81);if(xa(o,.67,10696227),(d===0||d===3||d===4)&&(pa(i.at(s,.962,.21)),Cn(i.at(s,.994,.215,.19),d===0?0:d===3?1:2),f0(i.at(s-.223,.964,.149))),(d===0||d===3||d===4)&&Ht(a,o.at(0,.661,0,at),d===0?"guest0":d===3?"guest1":"aya",d===0?"sweater":d===3?"denim":"bomber","dine"),d%2===0){let c=i.at(s+.361,.962,.015);c.cyl(0,.051,0,.044,.105,2364436,0,22,.034),c.cyl(0,.121,0,.025,.037,9967913,0,14),c.cyl(.114,.067,0,.051,.132,1847871,-.42,26);for(let h=0;h<12;h++)c.rod([.107,.08,0],[.071+.081*n(),.261+n()*.025,.079*n()-.04],.004,14994071,-.44);w0(i,s+.241,0,2.28,16756825,.23)}}Ht(a,i.at(-.84,0,-.87,.05),"guest2","chef","cook"),Ht(a,i.at(1.76,0,-.918,2.83),"guest1","chef","cook");for(let d of[-2,-5.4])e.lamp(-1.45,2.27,d,16760708,4.35,1.57);let r=e.at(2.61,0,-4,-Ye);Qt(r,0,1.57,0,7.9,3.11,7289126);for(let d=-1;d<=1;d++)d===0?Nr(r.at(0,1.793,.126),9,1,.245):m1(r,2.34*d,1.63,.13,1.53,1.51,d>0?"wave":"sun",.79),r.lamp(2.34*d,2.4,.66,16750650,2.8,1.1);e.panel(0,1.88,-8.22,3.45,.875,De,1.14,"frontsushi");for(let d of[-7.62,-.45])Gt(e.at(2.29,0,d),1.2);e.b.env.steam.push(e.point(-2,1.24,-4.8))}function R$(a,e,t){let n=e.at(2.62,0,-4.76,-Ye);Jn(n.at(0,1.935,.042),2.044,4,3),Jn(n.at(2.051,1.935,.042),1.96,4,7),Jn(n.at(-2.044,2.337,.042),1.96,2,1),n.box(0,.48,1.54,5.14,.94,.65,K),Qt(n,0,.47,1.88,5.13,.94),n.wall(0,.867,5.24,2.27);for(let l of[-1,1])Ro(n.at(l*2.535,0,.53,l*Ye),1.38);Xt(n,0,.984,1.57,5.25,.83),Ht(a,n.at(.15,0,.831,-.24),"guest1","bomber","cook");for(let l of[-1,0,1])n.lamp(l*1.68,1.95,.71,16757362,2.85,1.08),w0(n,l*1.63,1.64,2.15,14515243,.217),f0(n.at(l*1.57+.413,.988,1.71)),xa(n.at(l*1.57,0,2.38),.664,4399130);let r=e.at(-1.37,0,-.52,at);r.box(0,.409,0,1.81,.805,.31,K),Xt(r,0,.825,0,2,.74),r.wall(0,0,2,.71),xa(r.at(0,0,.72),.513,2315349),r.cyl(-.79,1.04,.03,.086,.43,3164984,0,23,.044),w0(r,0,.036,2.09,16757622);let d=e.at(-2.19,0,-4.23,Ye);Xa(d,3.24,6566706);let s=d.at(.01,0,.741);s.wall(0,0,2.01,.58),s.cyl(0,.41,0,.116,.701,K),Xt(s,0,.78,0,2.18,.72,"walnut");for(let l of[-1,1])Ht(a,d.at(l*.64,.48,.066,-l*.34),l===1?"ren":"dad",l===1?"denim":"sweater",l===1?"brew":"read"),f0(s.at(l*.59,.785,0)),w0(s,l*.68,0,2,14515243),Jn(d.at(l*.81,2.117,-.31),1.46,3,l>0?0:6);let o=n.at(-1.55,0,.49);o.box(0,.445,0,1.58,.876,.61,bt),o.box(0,.94,0,1.43,.115,.614,K),o.box(0,1.295,-.18,1.306,.641,.287,Me),o.box(0,1.494,0,1.31,.276,.537,7612202),o.box(0,1.645,0,1.35,.024,.53,ae);for(let l=-1;l<=1;l++){let f=l*.351;o.cyl(f,1.29,.143,.085,.132,Me),o.rod([f,1.245,.174],[f+.062,1.217,.362],.024,K),o.box(f,1.468,.28,.143,.063,.04,K);for(let u=0;u<3;u++)o.box(f-.053+.051*u,1.46,.305,.027,.041,.013,u===0?16734208:ke,1.25);f0(o.at(f,1.003,.16));for(let u of[-1,1])o.cyl(f+u*.072,1.704,0,.054,.096,15065296,-.4,18,.067)}let c=e.at(-1.51,0,-7.51);c.box(0,.45,0,2.05,.9,.86,bt),c.wall(0,0,2.04,.86),Jn(c.at(0,.47,.54),1.94,2,4),Xt(c,0,.946,0,2.145,.92,"walnut"),c.box(0,1.013,.16,.76,.096,.464,K),c.cyl(-.073,1.069,.17,.205,.029,Me,0,48),c.cyl(-.073,1.094,.17,.196,.021,1051667,-.41,64);for(let l=0;l<9;l++)c.cyl(-.073,1.105-3e-4*l,.071+.099,.083+l*.012,.002,l%2?2433068:K,-.37,48);let h=a.batch(l=>{l.at().cyl(0,.003,0,.061,.004,12861486,-.51,32),l.at().box(0,.006,.033,.057,.002,.01,ke,.9)});h.position.set(...c.point(-.073,1.108,.17)),a.animations.push(l=>{h.rotation.y=-l*(t.state.vinyl?3.47:4.71)}),c.rod([.251,1.145,.021],[.082,1.132,.241],.009,ke,.67),c.box(.083,1.12,.241,.04,.028,.022,K),$u(c.at(0,1.341,-.37)),c.panel(0,2.418,-.428,1.55,.33,De,1.23,"jazz");for(let l of[-1,1]){c.box(l*.783,1.436,.038,.311,1.04,.394,K);for(let f=0;f<3;f++)c.rod([l*.783,1.18+f*.293,.211],[l*.783,1.18+f*.293,.253],.136,Me,0,.121,24,!0),c.loop(l*.783,1.18+f*.293,.255,.109,.014,K,0,24)}c.lamp(0,2,.51,16747064,3,1.7,1.2)}function E$(a,e,t,i,n){let r=i?2411007:16720218,d=i?16553711:16762689;t.wall(0,-.051,1.053,1.26),t.shade(0,.039,.296,1.85,1.36,.85),t.box(0,.532,-.14,1.022,1.013,.871,1775670),t.box(0,1.536,-.24,1.02,1.15,.63,K),t.box(0,2.063,-.101,1.042,.251,.53,3217991),t.panel(0,2.076,.173,.962,.193,De,1.38,i?"moon":"drift");for(let o of[-1,1])t.box(.504*o,1.136,-.156,.072,2.181,.823,2235702),t.box(.538*o,1.13,.235,.025,2.102,.023,r,1.81),t.box(.502*o,1.13,.265,.032,2.12,.043,r,1.22),t.box(.327*o,.697,.312,.092,.23,.023,Me),t.box(.327*o,.746,.333,.046,.041,.012,d,1.93);t.panel(0,.449,.306,.475,.68,De,-.88,i?"abyss":"mirai"),t.box(0,.952,.273,1.05,.121,.59,Me),t.box(0,1.01,.28,1.038,.023,.559,K),t.box(0,.951,.573,1,.019,.015,r,1.86);for(let o=0;o<6;o++)t.cyl(.106+o%3*.105,1.04,.296+Math.floor(o/3)*.097,.037,.04,o%2?d:r,1.09,18);t.cyl(-.255,1.109,.321,.018,.17,Me),t.cyl(-.255,1.185,.321,.063,.086,r,.75,18,.049),t.box(0,1.43,.128,.949,.74,.131,1644324);let s=new st(new Ai(.866,.6495),new we({uniforms:{screen:{value:(n?e.arcade.spectate:e.arcade.screens)[i].texture}},vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D screen;void main(){vec2 n=st-.5;gl_FragColor=vec4(texture2D(screen,st).rgb*(1.32-.42*dot(n,n)),1.);}"}));s.position.set(...t.point(0,1.43,.201)),s.rotation.y=t.a,a.scene.add(s),t.lamp(0,1.34,.571,r,1.97,1.35,.64)}function U$(a,e,t){for(let{side:i,d:n,game:r,occupied:d}of l1)E$(a,t,e.at(i*2.48,0,-n,-i*Ye),r,d),d&&Ht(a,e.at(i*1.29,0,-n,i*Ye),i<0?"guest1":"guest0",i<0?"bomber":"sweater","play");for(let i of[-1,1])e.box(i*.65,.047,-4.21,.025,.019,7.43,i<0?16728178:4504319,1.58);e.panel(0,1.502,-8.21,3.47,2.3,De,-1,"mural"),e.loop(0,1.702,-8.144,1.224,.03,16729723,2.48,72),e.panel(0,2.863,-8.085,2.58,.591,De,1.32,"frontarcade"),e.lamp(0,1.67,-7.9,15668807,3.04,1.4,1.72)}function C$(a,e){Iu(a,e),e.box(-.7,.476,-6.9,4.7,.952,.76,12825239),e.wall(0,-7.56,6.5,2.19),Ro(e.at(2.18,0,-6.77),1.08,11581880),e.box(-.7,.583,-6.487,4.7,.171,.05,4583059,1.05),e.box(-.7,.42,-6.487,4.7,.113,.05,3640802,1),Xt(e,-.7,1,-6.9,4.81,.832),Hu(e),e.panel(0,2.185,-8.377,3,.79,De,1.21,"frontshop"),Ht(a,e.at(.38,0,-7.689),"guest0","denim","stand"),Ht(a,e.at(-1.91,0,-4.77,-Ye),"aya","sweater","stand")}function S$(a,e,t){let i=e.at(-2.77,0,0,Ye);i.wall(4.11,.01,7.68,.91);for(let n=0;n<6;n++){let r=i.at(1.01+1.243*n,0,.43);r.box(0,1.295,-.32,1.194,2.512,.72,10267822);for(let d=0;d<2;d++){let s=.69+d*1.22;r.box(0,s,.06,1.122,1.129,.09,14077887),r.loop(0,s-.06,.177,.406,.048,Me,0,30),r.rod([0,s-.06,.125],[0,s-.06,.164],.391,K,0,.391,38,!0),r.loop(0,s-.06,.202,.359,.018,9280927,0,28),r.box(.248,s+.449,.128,.428,.156,.059,K);for(let c=0;c<4;c++)r.box(.124+.082*c,s+.45,.168,.048,.07,.023,c===2?15093811:7525614,1.31);let o=a.batch(c=>{let h=c.at(),[l,f,u,m]=ci.drum;for(let b=0;b<36;b++){let p=Se*b/36,D=Se*(b+1)/36,$=M=>h.point(.348*Math.sin(M),.348*Math.cos(M),0),I=h.b.uv.length,L=h.point(0,0,0);h.b.quad($(p),$(D),L,L,De,.84);for(let[M,A]of[p,D,NaN,NaN].entries())h.b.uv[I+2*M]=.5*(l+u)+.5*(u-l)*(Math.sin(A)||0),h.b.uv[I+2*M+1]=.5*(f+m)+.5*(m-f)*(Math.cos(A)||0)}});o.rotation.z=n*1.34+d;for(let c=0;c<12;c++){let h=c*.12-.18,l=h+.12;r.rod([.316*Math.cos(h),s-.06+.316*Math.sin(h),.212],[.316*Math.cos(l),s-.06+.316*Math.sin(l),.212],.0027,12110286,.76,.0029,5)}r.box(-.41,s-.067,.22,.078,.25,.061,Me),r.box(-.243,s+.435,.13,.348,.065,.063,9012353),r.box(-.243,s+.435,.165,.261,.024,.011,K),d||r.shade(0,.038,.13,1.65,1.38),o.rotation.order="YXZ",o.rotation.y=r.a,o.position.set(...r.point(0,s-.06,.194)),a.animations.push((c,h)=>{((n+d)%3===0||c-t.state.wash<36)&&(o.rotation.z+=h*(1.88+.75*Math.sin(c*.56+n)))})}}Xa(e.at(2.46,0,-3.56,-Ye),4.21,2184798),e.box(-.64,.24,-6.02,2.37,.46,1.01,bt),e.wall(-.64,-6.02,2.37,1.01),Xt(e,-.64,.51,-6.02,2.4,1.08);for(let n=0;n<5;n++)e.box(-.48,.57+n*.088,-6.02,.58,.084,.451,n%2?11382707:13139554);e.panel(.05,1.836,-8.425,3.06,.78,De,1.34,"frontlaundry");for(let n of[-1,1])Gt(e.at(2.46,0,-4.13+3.38*n),1.39);Ht(a,e.at(2.37,.475,-4.982,-Ye),"guest2","denim","read")}function Tu(a,e){let t=new wt;t.add(...a.scene.children.filter(o=>o!==a.ground)),a.scene.add(t);let i=new y0,n=new Ge,r={},d,s=a.animations.splice(0);a.animations.push((o,c)=>{let h=a.camera,{x:l,y:f,z:u}=h.position;if(d=f<4?qt([l,u]):void 0,a.enclosed=!1,d!=="cinema"&&a.uni.projection.value.setScalar(0),h.updateMatrixWorld(),i.setFromProjectionMatrix(n.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse)),d&&Math.abs(l)>l0(d)+.45&&(a.enclosed=d==="cinema"&&l>40||!i.intersectsBox(r[d])),t.visible=!a.enclosed,t.visible)for(let m of s)m(o,c)});for(let o of Xi){let c=Vt[o],h=l0(o),l=h*c.side;r[o]=new bi(new Q(l-.14,0,c.z-c.width*.5),new Q(l+.14,2.75,c.z+c.width*.5));let f=r[o],u=f.clone().expandByVector(new Q(o==="cinema"?3.6:1.34,1.62,1.34));u.min.y=-u.max.y;let m=a.animations.length,b=a.scene.children.length;a.batch(H=>{let R=H.at(l,0,c.z,-c.side*Ye);o==="cinema"?su(a,R):D1(a,o,R),o==="belt"&&Au(a,R)});let p=a.animations.splice(m),D=new wt;D.add(...a.scene.children.slice(b)),a.scene.add(D);let $=a.scene.children.length,I=a.animations.length;a.batch(H=>{let R=H.at(l,0,c.z,-c.side*Ye);switch(o){case"cinema":ou(a,R,e);break;case"tech":cu(a,R,e);break;case"cafe":R$(a,R,e);break;case"jazz":Pu(a,R,e);break;case"belt":Lu(a,R,e);break;case"sushi":B$(a,R);break;case"arcade":U$(a,R,e);break;case"shop":C$(a,R);break;case"laundry":S$(a,R,e),Dh(a,3,e.state,()=>e.player);break;case"tide":Mu(a,R);break}});let L=new wt;L.add(...a.scene.children.slice($)),a.scene.add(L);let M=a.animations.splice(I),A=[];L.traverse(H=>{H instanceof st&&H.layers.isEnabled(0)&&A.push(H)});let P=!0;a.animations.push((H,R)=>{let{x:E,y:C,z:g}=a.camera.position,S=h-E*c.side,x=Math.abs(g-c.z)-c.width/2,k=h>25,O=d===o||!a.enclosed&&(k?S<16:S<24)&&S>-1.7,N=S<5.65&&x<3.55;if(D.visible=O&&(d===o||N||i.intersectsBox(u)),D.visible)for(let Z of p)Z(H,R);if(L.visible=d===o||D.visible&&C<6&&(N||i.intersectsBox(f))&&S>=0&&x<1.33+S*3.25&&x<19&&S<15,!L.visible)return;o==="arcade"&&e.input.active&&e.arcade.update(R,e.input,d===o);let _=N&&d!==o;if(P!==_){P=_;for(let Z of A)Z.layers.set(P?0:1)}for(let Z of M)Z(H,R)})}b1(a,e)}async function F$(){let a=Re("#city"),e=new Ws(a),t=new Io(e,a);window.addEventListener("resize",()=>t.postcard.stop(),{capture:!0}),a1(e),r1(e),R1(e),U1(e),I1(e),J1(e,t.state,()=>t.player),F1(e),C1(e),e1(e),Tu(e,t),e.bake(),new URLSearchParams(location.search).has("debug")&&Object.assign(window,{view:e,game:t,look(c,h,l,f,u){t.started=!0,t.menu=!1,t.player=[c,l],t.state.roof=h>12,t.input.yaw=f,t.input.pitch=u,e.camera.position.set(c,h,l),e.camera.rotation.set(u,f,0,"YXZ")}}),await document.fonts.ready;let i=performance.now(),n=i,r=i,d=new Vr,s=t.input.mode;function o(c){requestAnimationFrame(o);let h=t.input,l=c-i,f=h.mode!==s;if(s=h.mode,document.hidden||h.mode==="paused"){!document.hidden&&e.resized&&e.draw(t.t,0),i=c,r=performance.now(),d.reset();return}let u=h.mode==="menu"&&t.menu;if(!f&&(u&&l<(c-n>1e4?81:32)||h.active&&t.limit&&l<32))return;f&&u&&(n=c),i=c;let m=performance.now(),b=m-r;if(r=m,h.mode==="playing"&&!f&&t.quality===0&&!t.postcard.busy){let p=d.sample(t.limit?l*.5:l,e.quality,!e.enclosed,t.limit?b*.5:b);p!==e.quality&&(e.quality=p,e.resize())}else d.reset();t.tick(Math.min(.085,Math.max(0,l*.001))),t.input.mode==="boot"&&e.uni.atlas.value.image&&e.uni.localMap.value.image&&t.ready()}o(performance.now())}F$().catch(a=>{console.error(a),Re("#loading").textContent="City 2103 needs WebGL 2. Try a browser with hardware acceleration enabled."});})();
