"use strict";var Viewer=(()=>{var vM=Object.create;var Hc=Object.defineProperty;var yM=Object.getOwnPropertyDescriptor;var _M=Object.getOwnPropertyNames;var xM=Object.getPrototypeOf,SM=Object.prototype.hasOwnProperty;var Mr=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},wM=(s,e)=>{for(var t in e)Hc(s,t,{get:e[t],enumerable:!0})},dy=(s,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of _M(e))!SM.call(s,o)&&o!==t&&Hc(s,o,{get:()=>e[o],enumerable:!(i=yM(e,o))||i.enumerable});return s};var Tr=(s,e,t)=>(t=s!=null?vM(xM(s)):{},dy(e||!s||!s.__esModule?Hc(t,"default",{value:s,enumerable:!0}):t,s)),MM=s=>dy(Hc({},"__esModule",{value:!0}),s);var Ty=Mr(it=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op=Symbol.for("react.transitional.element"),TM=Symbol.for("react.portal"),EM=Symbol.for("react.fragment"),AM=Symbol.for("react.strict_mode"),CM=Symbol.for("react.profiler"),RM=Symbol.for("react.consumer"),IM=Symbol.for("react.context"),PM=Symbol.for("react.forward_ref"),kM=Symbol.for("react.suspense"),NM=Symbol.for("react.memo"),by=Symbol.for("react.lazy"),LM=Symbol.for("react.activity"),DM=Symbol.for("react.view_transition"),hy=Symbol.iterator;function FM(s){return s===null||typeof s!="object"?null:(s=hy&&s[hy]||s["@@iterator"],typeof s=="function"?s:null)}var vy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yy=Object.assign,_y={};function ba(s,e,t){this.props=s,this.context=e,this.refs=_y,this.updater=t||vy}ba.prototype.isReactComponent={};ba.prototype.setState=function(s,e){if(typeof s!="object"&&typeof s!="function"&&s!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,s,e,"setState")};ba.prototype.forceUpdate=function(s){this.updater.enqueueForceUpdate(this,s,"forceUpdate")};function xy(){}xy.prototype=ba.prototype;function Up(s,e,t){this.props=s,this.context=e,this.refs=_y,this.updater=t||vy}var Bp=Up.prototype=new xy;Bp.constructor=Up;yy(Bp,ba.prototype);Bp.isPureReactComponent=!0;var py=Array.isArray;function zp(){}var $t={H:null,A:null,T:null,S:null},Sy=Object.prototype.hasOwnProperty;function Hp(s,e,t){var i=t.ref;return{$$typeof:Op,type:s,key:e,ref:i!==void 0?i:null,props:t}}function zM(s,e){return Hp(s.type,e,s.props)}function Vp(s){return typeof s=="object"&&s!==null&&s.$$typeof===Op}function OM(s){var e={"=":"=0",":":"=2"};return"$"+s.replace(/[=:]/g,function(t){return e[t]})}var my=/\/+/g;function Fp(s,e){return typeof s=="object"&&s!==null&&s.key!=null?OM(""+s.key):e.toString(36)}function UM(s){switch(s.status){case"fulfilled":return s.value;case"rejected":throw s.reason;default:switch(typeof s.status=="string"?s.then(zp,zp):(s.status="pending",s.then(function(e){s.status==="pending"&&(s.status="fulfilled",s.value=e)},function(e){s.status==="pending"&&(s.status="rejected",s.reason=e)})),s.status){case"fulfilled":return s.value;case"rejected":throw s.reason}}throw s}function ga(s,e,t,i,o){var a=typeof s;(a==="undefined"||a==="boolean")&&(s=null);var u=!1;if(s===null)u=!0;else switch(a){case"bigint":case"string":case"number":u=!0;break;case"object":switch(s.$$typeof){case Op:case TM:u=!0;break;case by:return u=s._init,ga(u(s._payload),e,t,i,o)}}if(u)return o=o(s),u=i===""?"."+Fp(s,0):i,py(o)?(t="",u!=null&&(t=u.replace(my,"$&/")+"/"),ga(o,e,t,"",function(h){return h})):o!=null&&(Vp(o)&&(o=zM(o,t+(o.key==null||s&&s.key===o.key?"":(""+o.key).replace(my,"$&/")+"/")+u)),e.push(o)),1;u=0;var f=i===""?".":i+":";if(py(s))for(var d=0;d<s.length;d++)i=s[d],a=f+Fp(i,d),u+=ga(i,e,t,a,o);else if(d=FM(s),typeof d=="function")for(s=d.call(s),d=0;!(i=s.next()).done;)i=i.value,a=f+Fp(i,d++),u+=ga(i,e,t,a,o);else if(a==="object"){if(typeof s.then=="function")return ga(UM(s),e,t,i,o);throw e=String(s),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function Vc(s,e,t){if(s==null)return s;var i=[],o=0;return ga(s,i,"","",function(a){return e.call(t,a,o++)}),i}function BM(s){if(s._status===-1){var e=s._result,t=e();t.then(function(i){(s._status===0||s._status===-1)&&(s._status=1,s._result=i,t.status===void 0&&(t.status="fulfilled",t.value=i))},function(i){(s._status===0||s._status===-1)&&(s._status=2,s._result=i,t.status===void 0&&(t.status="rejected",t.reason=i))}),s._status===-1&&(s._status=0,s._result=t)}if(s._status===1)return s._result.default;throw s._result}var gy=typeof reportError=="function"?reportError:function(s){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof s=="object"&&s!==null&&typeof s.message=="string"?String(s.message):String(s),error:s});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",s);return}console.error(s)};function wy(s){var e=$t.T,t={};t.types=e!==null?e.types:null,$t.T=t;try{var i=s(),o=$t.S;o!==null&&o(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(zp,gy)}catch(a){gy(a)}finally{e!==null&&t.types!==null&&(e.types=t.types),$t.T=e}}function My(s){var e=$t.T;if(e!==null){var t=e.types;t===null?e.types=[s]:t.indexOf(s)===-1&&t.push(s)}else wy(My.bind(null,s))}var HM={map:Vc,forEach:function(s,e,t){Vc(s,function(){e.apply(this,arguments)},t)},count:function(s){var e=0;return Vc(s,function(){e++}),e},toArray:function(s){return Vc(s,function(e){return e})||[]},only:function(s){if(!Vp(s))throw Error("React.Children.only expected to receive a single React element child.");return s}};it.Activity=LM;it.Children=HM;it.Component=ba;it.Fragment=EM;it.Profiler=CM;it.PureComponent=Up;it.StrictMode=AM;it.Suspense=kM;it.ViewTransition=DM;it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$t;it.__COMPILER_RUNTIME={__proto__:null,c:function(s){return $t.H.useMemoCache(s)}};it.addTransitionType=My;it.cache=function(s){return function(){return s.apply(null,arguments)}};it.cacheSignal=function(){return null};it.cloneElement=function(s,e,t){if(s==null)throw Error("The argument must be a React element, but you passed "+s+".");var i=yy({},s.props),o=s.key;if(e!=null)for(a in e.key!==void 0&&(o=""+e.key),e)!Sy.call(e,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&e.ref===void 0||(i[a]=e[a]);var a=arguments.length-2;if(a===1)i.children=t;else if(1<a){for(var u=Array(a),f=0;f<a;f++)u[f]=arguments[f+2];i.children=u}return Hp(s.type,o,i)};it.createContext=function(s){return s={$$typeof:IM,_currentValue:s,_currentValue2:s,_threadCount:0,Provider:null,Consumer:null},s.Provider=s,s.Consumer={$$typeof:RM,_context:s},s};it.createElement=function(s,e,t){var i,o={},a=null;if(e!=null)for(i in e.key!==void 0&&(a=""+e.key),e)Sy.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(o[i]=e[i]);var u=arguments.length-2;if(u===1)o.children=t;else if(1<u){for(var f=Array(u),d=0;d<u;d++)f[d]=arguments[d+2];o.children=f}if(s&&s.defaultProps)for(i in u=s.defaultProps,u)o[i]===void 0&&(o[i]=u[i]);return Hp(s,a,o)};it.createRef=function(){return{current:null}};it.forwardRef=function(s){return{$$typeof:PM,render:s}};it.isValidElement=Vp;it.lazy=function(s){return{$$typeof:by,_payload:{_status:-1,_result:s},_init:BM}};it.memo=function(s,e){return{$$typeof:NM,type:s,compare:e===void 0?null:e}};it.startTransition=wy;it.unstable_useCacheRefresh=function(){return $t.H.useCacheRefresh()};it.use=function(s){return $t.H.use(s)};it.useActionState=function(s,e,t){return $t.H.useActionState(s,e,t)};it.useCallback=function(s,e){return $t.H.useCallback(s,e)};it.useContext=function(s){return $t.H.useContext(s)};it.useDebugValue=function(){};it.useDeferredValue=function(s,e){return $t.H.useDeferredValue(s,e)};it.useEffect=function(s,e){return $t.H.useEffect(s,e)};it.useEffectEvent=function(s){return $t.H.useEffectEvent(s)};it.useId=function(){return $t.H.useId()};it.useImperativeHandle=function(s,e,t){return $t.H.useImperativeHandle(s,e,t)};it.useInsertionEffect=function(s,e){return $t.H.useInsertionEffect(s,e)};it.useLayoutEffect=function(s,e){return $t.H.useLayoutEffect(s,e)};it.useMemo=function(s,e){return $t.H.useMemo(s,e)};it.useOptimistic=function(s,e){return $t.H.useOptimistic(s,e)};it.useReducer=function(s,e,t){return $t.H.useReducer(s,e,t)};it.useRef=function(s){return $t.H.useRef(s)};it.useState=function(s){return $t.H.useState(s)};it.useSyncExternalStore=function(s,e,t){return $t.H.useSyncExternalStore(s,e,t)};it.useTransition=function(){return $t.H.useTransition()};it.version="19.3.1"});var Cs=Mr((yI,Ey)=>{"use strict";Ey.exports=Ty()});var Sx=Mr(zd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var IR=Symbol.for("react.transitional.element"),PR=Symbol.for("react.fragment");function xx(s,e,t){var i=null;if(t!==void 0&&(i=""+t),e.key!==void 0&&(i=""+e.key),"key"in e){t={};for(var o in e)o!=="key"&&(t[o]=e[o])}else t=e;return e=t.ref,{$$typeof:IR,type:s,key:i,ref:e!==void 0?e:null,props:t}}zd.Fragment=PR;zd.jsx=xx;zd.jsxs=xx});var gg=Mr((MN,wx)=>{"use strict";wx.exports=Sx()});var Tx=Mr(Mx=>{"use strict";/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rl=Cs();function kR(s,e){return s===e&&(s!==0||1/s===1/e)||s!==s&&e!==e}var NR=typeof Object.is=="function"?Object.is:kR,LR=rl.useState,DR=rl.useEffect,FR=rl.useLayoutEffect,zR=rl.useDebugValue;function OR(s,e){var t=e(),i=LR({inst:{value:t,getSnapshot:e}}),o=i[0].inst,a=i[1];return FR(function(){o.value=t,o.getSnapshot=e,bg(o)&&a({inst:o})},[s,t,e]),DR(function(){return bg(o)&&a({inst:o}),s(function(){bg(o)&&a({inst:o})})},[s]),zR(t),t}function bg(s){var e=s.getSnapshot;s=s.value;try{var t=e();return!NR(s,t)}catch{return!0}}function UR(s,e){return e()}var BR=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?UR:OR;Mx.useSyncExternalStore=rl.useSyncExternalStore!==void 0?rl.useSyncExternalStore:BR});var Ax=Mr((EN,Ex)=>{"use strict";Ex.exports=Tx()});var Rx=Mr(Cx=>{"use strict";/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Od=Cs(),HR=Ax();function VR(s,e){return s===e&&(s!==0||1/s===1/e)||s!==s&&e!==e}var GR=typeof Object.is=="function"?Object.is:VR,WR=HR.useSyncExternalStore,jR=Od.useRef,qR=Od.useEffect,XR=Od.useMemo,YR=Od.useDebugValue;Cx.useSyncExternalStoreWithSelector=function(s,e,t,i,o){var a=jR(null);if(a.current===null){var u={hasValue:!1,value:null};a.current=u}else u=a.current;a=XR(function(){function d(_){if(!h){if(h=!0,b=_,_=i(_),o!==void 0&&u.hasValue){var S=u.value;if(o(S,_))return g=S}return g=_}if(S=g,GR(b,_))return S;var T=i(_);return o!==void 0&&o(S,T)?(b=_,S):(b=_,g=T)}var h=!1,b,g,v=t===void 0?null:t;return[function(){return d(e())},v===null?void 0:function(){return d(v())}]},[e,t,i,o]);var f=WR(s,a[0],a[1]);return qR(function(){u.hasValue=!0,u.value=f},[f]),YR(f),f}});var Px=Mr((CN,Ix)=>{"use strict";Ix.exports=Rx()});var Qx=Mr(en=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function xg(s,e){var t=s.length;s.push(e);e:for(;0<t;){var i=t-1>>>1,o=s[i];if(0<Ud(o,e))s[i]=e,s[t]=o,t=i;else break e}}function Or(s){return s.length===0?null:s[0]}function Hd(s){if(s.length===0)return null;var e=s[0],t=s.pop();if(t!==e){s[0]=t;e:for(var i=0,o=s.length,a=o>>>1;i<a;){var u=2*(i+1)-1,f=s[u],d=u+1,h=s[d];if(0>Ud(f,t))d<o&&0>Ud(h,f)?(s[i]=h,s[d]=t,i=d):(s[i]=f,s[u]=t,i=u);else if(d<o&&0>Ud(h,t))s[i]=h,s[d]=t,i=d;else break e}}return e}function Ud(s,e){var t=s.sortIndex-e.sortIndex;return t!==0?t:s.id-e.id}en.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Gx=performance,en.unstable_now=function(){return Gx.now()}):(vg=Date,Wx=vg.now(),en.unstable_now=function(){return vg.now()-Wx});var Gx,vg,Wx,cs=[],js=[],ZR=1,qi=null,Zn=3,Sg=!1,Lu=!1,Du=!1,wg=!1,Xx=typeof setTimeout=="function"?setTimeout:null,Yx=typeof clearTimeout=="function"?clearTimeout:null,jx=typeof setImmediate<"u"?setImmediate:null;function Bd(s){for(var e=Or(js);e!==null;){if(e.callback===null)Hd(js);else if(e.startTime<=s)Hd(js),e.sortIndex=e.expirationTime,xg(cs,e);else break;e=Or(js)}}function Mg(s){if(Du=!1,Bd(s),!Lu)if(Or(cs)!==null)Lu=!0,ol||(ol=!0,sl());else{var e=Or(js);e!==null&&Tg(Mg,e.startTime-s)}}var ol=!1,Fu=-1,Kx=5,$x=-1;function Jx(){return wg?!0:!(en.unstable_now()-$x<Kx)}function yg(){if(wg=!1,ol){var s=en.unstable_now();$x=s;var e=!0;try{e:{Lu=!1,Du&&(Du=!1,Yx(Fu),Fu=-1),Sg=!0;var t=Zn;try{t:{for(Bd(s),qi=Or(cs);qi!==null&&!(qi.expirationTime>s&&Jx());){var i=qi.callback;if(typeof i=="function"){qi.callback=null,Zn=qi.priorityLevel;var o=i(qi.expirationTime<=s);if(s=en.unstable_now(),typeof o=="function"){qi.callback=o,Bd(s),e=!0;break t}qi===Or(cs)&&Hd(cs),Bd(s)}else Hd(cs);qi=Or(cs)}if(qi!==null)e=!0;else{var a=Or(js);a!==null&&Tg(Mg,a.startTime-s),e=!1}}break e}finally{qi=null,Zn=t,Sg=!1}e=void 0}}finally{e?sl():ol=!1}}}var sl;typeof jx=="function"?sl=function(){jx(yg)}:typeof MessageChannel<"u"?(_g=new MessageChannel,qx=_g.port2,_g.port1.onmessage=yg,sl=function(){qx.postMessage(null)}):sl=function(){Xx(yg,0)};var _g,qx;function Tg(s,e){Fu=Xx(function(){s(en.unstable_now())},e)}en.unstable_IdlePriority=5;en.unstable_ImmediatePriority=1;en.unstable_LowPriority=4;en.unstable_NormalPriority=3;en.unstable_Profiling=null;en.unstable_UserBlockingPriority=2;en.unstable_cancelCallback=function(s){s.callback=null};en.unstable_forceFrameRate=function(s){0>s||125<s?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kx=0<s?Math.floor(1e3/s):5};en.unstable_getCurrentPriorityLevel=function(){return Zn};en.unstable_next=function(s){switch(Zn){case 1:case 2:case 3:var e=3;break;default:e=Zn}var t=Zn;Zn=e;try{return s()}finally{Zn=t}};en.unstable_requestPaint=function(){wg=!0};en.unstable_runWithPriority=function(s,e){switch(s){case 1:case 2:case 3:case 4:case 5:break;default:s=3}var t=Zn;Zn=s;try{return e()}finally{Zn=t}};en.unstable_scheduleCallback=function(s,e,t){var i=en.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?i+t:i):t=i,s){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,s={id:ZR++,callback:e,priorityLevel:s,startTime:t,expirationTime:o,sortIndex:-1},t>i?(s.sortIndex=t,xg(js,s),Or(cs)===null&&s===Or(js)&&(Du?(Yx(Fu),Fu=-1):Du=!0,Tg(Mg,t-i))):(s.sortIndex=o,xg(cs,s),Lu||Sg||(Lu=!0,ol||(ol=!0,sl()))),s};en.unstable_shouldYield=Jx;en.unstable_wrapCallback=function(s){var e=Zn;return function(){var t=Zn;Zn=e;try{return s.apply(this,arguments)}finally{Zn=t}}}});var Eg=Mr((LN,Zx)=>{"use strict";Zx.exports=Qx()});var gI={};wM(gI,{start:()=>mI});var tn=Tr(Cs()),dS=Tr(Cs());/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var c_=0,Am=1,f_=2;var Cm=0,Ro=1,Ka=2,Hs=3,sr=0,si=1,ji=2,Lr=0,xo=1,Rm=2,Im=3,Pm=4,d_=5,Fs=100,h_=101,p_=102,m_=103,g_=104,b_=200,v_=201,y_=202,__=203,mf=204,gf=205,x_=206,S_=207,w_=208,M_=209,T_=210,E_=211,A_=212,C_=213,R_=214,Df=0,Ff=1,zf=2,So=3,Of=4,Uf=5,Bf=6,Hf=7,km=0,I_=1,P_=2,Ni=0,Nm=1,Lm=2,Dm=3,Mu=4,Fm=5,zm=6,Om=7,mm="attached",k_="detached",Um=300,Vs=301,Io=302,Vf=303,Gf=304,Tu=306,zs=1e3,Gi=1001,Na=1002,hn=1003,Wf=1004;var Po=1005;var pn=1006,$a=1007;var lr=1008;var $n=1009,Bm=1010,Hm=1011,Ja=1012,jf=1013,ur=1014,Li=1015,Dr=1016,qf=1017,Xf=1018,Qa=1020,Vm=35902,Gm=35899,Wm=1021,jm=1022,oi=1023,Cr=1026,Gs=1027,Yf=1028,Kf=1029,ko=1030,$f=1031;var Jf=1033,Eu=33776,Au=33777,Cu=33778,Ru=33779,Qf=35840,Zf=35841,ed=35842,td=35843,nd=36196,id=37492,rd=37496,sd=37488,od=37489,ad=37490,ld=37491,ud=37808,cd=37809,fd=37810,dd=37811,hd=37812,pd=37813,md=37814,gd=37815,bd=37816,vd=37817,yd=37818,_d=37819,xd=37820,Sd=37821,wd=36492,Md=36494,Td=36495,Ed=36283,Ad=36284,Cd=36285,Rd=36286;var wo=2300,Mo=2301,pf=2302,gm=2400,bm=2401,vm=2402,N_=2500;var qm=0,Iu=1,Za=2,L_=3200;var Xm=0,D_=1,us="",cn="srgb",Tn="srgb-linear",$l="linear",Vt="srgb";var _o=7680;var ym=519,F_=512,z_=513,O_=514,Id=515,U_=516,B_=517,Pd=518,H_=519,bf=35044;var Ym="300 es",ir=2e3,Jl=2001;function Km(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function VM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function La(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function V_(){let s=La("canvas");return s.style.display="block",s}var Ay={},Da=null;function Ql(...s){let e="THREE."+s.shift();Da?Da("log",e,...s):console.log(e,...s)}function Ge(...s){let e="THREE."+s.shift();Da?Da("warn",e,...s):console.warn(e,...s)}function Ke(...s){let e="THREE."+s.shift();Da?Da("error",e,...s):console.error(e,...s)}function Fa(...s){let e=s.join(" ");e in Ay||(Ay[e]=!0,Ge(...s))}function G_(s,e,t){return new Promise(function(i,o){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let o=i[e];if(o!==void 0){let a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let o=i.slice(0);for(let a=0,u=o.length;a<u;a++)o[a].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cy=1234567,Yl=Math.PI/180,To=180/Math.PI;function rr(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function $m(s,e){return(s%e+e)%e}function GM(s,e,t,i,o){return i+(s-e)*(o-i)/(t-e)}function WM(s,e,t){return s!==e?(t-s)/(e-s):0}function Kl(s,e,t){return(1-t)*s+t*e}function jM(s,e,t,i){return Kl(s,e,1-Math.exp(-t*i))}function qM(s,e=1){return e-Math.abs($m(s,e*2)-e)}function XM(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function YM(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function KM(s,e){return s+Math.floor(Math.random()*(e-s+1))}function $M(s,e){return s+Math.random()*(e-s)}function JM(s){return s*(.5-Math.random())}function QM(s){s!==void 0&&(Cy=s);let e=Cy+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ZM(s){return s*Yl}function eT(s){return s*To}function tT(s){return(s&s-1)===0&&s!==0}function nT(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function iT(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rT(s,e,t,i,o){let a=Math.cos,u=Math.sin,f=a(t/2),d=u(t/2),h=a((e+i)/2),b=u((e+i)/2),g=a((e-i)/2),v=u((e-i)/2),_=a((i-e)/2),S=u((i-e)/2);switch(o){case"XYX":s.set(f*b,d*g,d*v,f*h);break;case"YZY":s.set(d*v,f*b,d*g,f*h);break;case"ZXZ":s.set(d*g,d*v,f*b,f*h);break;case"XZX":s.set(f*b,d*S,d*_,f*h);break;case"YXY":s.set(d*_,f*b,d*S,f*h);break;case"ZYZ":s.set(d*S,d*_,f*b,f*h);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function nr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Wt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Jn={DEG2RAD:Yl,RAD2DEG:To,generateUUID:rr,clamp:wt,euclideanModulo:$m,mapLinear:GM,inverseLerp:WM,lerp:Kl,damp:jM,pingpong:qM,smoothstep:XM,smootherstep:YM,randInt:KM,randFloat:$M,randFloatSpread:JM,seededRandom:QM,degToRad:ZM,radToDeg:eT,isPowerOfTwo:tT,ceilPowerOfTwo:nT,floorPowerOfTwo:iT,setQuaternionFromProperEuler:rT,normalize:Wt,denormalize:nr},vt=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),o=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*i-u*o+e.x,this.y=a*o+u*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wi=class{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,a,u,f){let d=i[o+0],h=i[o+1],b=i[o+2],g=i[o+3],v=a[u+0],_=a[u+1],S=a[u+2],T=a[u+3];if(f<=0){e[t+0]=d,e[t+1]=h,e[t+2]=b,e[t+3]=g;return}if(f>=1){e[t+0]=v,e[t+1]=_,e[t+2]=S,e[t+3]=T;return}if(g!==T||d!==v||h!==_||b!==S){let x=d*v+h*_+b*S+g*T;x<0&&(v=-v,_=-_,S=-S,T=-T,x=-x);let y=1-f;if(x<.9995){let E=Math.acos(x),C=Math.sin(E);y=Math.sin(y*E)/C,f=Math.sin(f*E)/C,d=d*y+v*f,h=h*y+_*f,b=b*y+S*f,g=g*y+T*f}else{d=d*y+v*f,h=h*y+_*f,b=b*y+S*f,g=g*y+T*f;let E=1/Math.sqrt(d*d+h*h+b*b+g*g);d*=E,h*=E,b*=E,g*=E}}e[t]=d,e[t+1]=h,e[t+2]=b,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,o,a,u){let f=i[o],d=i[o+1],h=i[o+2],b=i[o+3],g=a[u],v=a[u+1],_=a[u+2],S=a[u+3];return e[t]=f*S+b*g+d*_-h*v,e[t+1]=d*S+b*v+h*g-f*_,e[t+2]=h*S+b*_+f*v-d*g,e[t+3]=b*S-f*g-d*v-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,o=e._y,a=e._z,u=e._order,f=Math.cos,d=Math.sin,h=f(i/2),b=f(o/2),g=f(a/2),v=d(i/2),_=d(o/2),S=d(a/2);switch(u){case"XYZ":this._x=v*b*g+h*_*S,this._y=h*_*g-v*b*S,this._z=h*b*S+v*_*g,this._w=h*b*g-v*_*S;break;case"YXZ":this._x=v*b*g+h*_*S,this._y=h*_*g-v*b*S,this._z=h*b*S-v*_*g,this._w=h*b*g+v*_*S;break;case"ZXY":this._x=v*b*g-h*_*S,this._y=h*_*g+v*b*S,this._z=h*b*S+v*_*g,this._w=h*b*g-v*_*S;break;case"ZYX":this._x=v*b*g-h*_*S,this._y=h*_*g+v*b*S,this._z=h*b*S-v*_*g,this._w=h*b*g+v*_*S;break;case"YZX":this._x=v*b*g+h*_*S,this._y=h*_*g+v*b*S,this._z=h*b*S-v*_*g,this._w=h*b*g-v*_*S;break;case"XZY":this._x=v*b*g-h*_*S,this._y=h*_*g-v*b*S,this._z=h*b*S+v*_*g,this._w=h*b*g+v*_*S;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],o=t[4],a=t[8],u=t[1],f=t[5],d=t[9],h=t[2],b=t[6],g=t[10],v=i+f+g;if(v>0){let _=.5/Math.sqrt(v+1);this._w=.25/_,this._x=(b-d)*_,this._y=(a-h)*_,this._z=(u-o)*_}else if(i>f&&i>g){let _=2*Math.sqrt(1+i-f-g);this._w=(b-d)/_,this._x=.25*_,this._y=(o+u)/_,this._z=(a+h)/_}else if(f>g){let _=2*Math.sqrt(1+f-i-g);this._w=(a-h)/_,this._x=(o+u)/_,this._y=.25*_,this._z=(d+b)/_}else{let _=2*Math.sqrt(1+g-i-f);this._w=(u-o)/_,this._x=(a+h)/_,this._y=(d+b)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,o=e._y,a=e._z,u=e._w,f=t._x,d=t._y,h=t._z,b=t._w;return this._x=i*b+u*f+o*h-a*d,this._y=o*b+u*d+a*f-i*h,this._z=a*b+u*h+i*d-o*f,this._w=u*b-i*f-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,o=e._y,a=e._z,u=e._w,f=this.dot(e);f<0&&(i=-i,o=-o,a=-a,u=-u,f=-f);let d=1-t;if(f<.9995){let h=Math.acos(f),b=Math.sin(h);d=Math.sin(d*h)/b,t=Math.sin(t*h)/b,this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+o*t,this._z=this._z*d+a*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ry.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ry.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*o,this.y=a[1]*t+a[4]*i+a[7]*o,this.z=a[2]*t+a[5]*i+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,a=e.elements,u=1/(a[3]*t+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*o+a[12])*u,this.y=(a[1]*t+a[5]*i+a[9]*o+a[13])*u,this.z=(a[2]*t+a[6]*i+a[10]*o+a[14])*u,this}applyQuaternion(e){let t=this.x,i=this.y,o=this.z,a=e.x,u=e.y,f=e.z,d=e.w,h=2*(u*o-f*i),b=2*(f*t-a*o),g=2*(a*i-u*t);return this.x=t+d*h+u*g-f*b,this.y=i+d*b+f*h-a*g,this.z=o+d*g+a*b-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*o,this.y=a[1]*t+a[5]*i+a[9]*o,this.z=a[2]*t+a[6]*i+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,o=e.y,a=e.z,u=t.x,f=t.y,d=t.z;return this.x=o*d-a*f,this.y=a*u-i*d,this.z=i*f-o*u,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gp.copy(this).projectOnVector(e),this.sub(Gp)}reflect(e){return this.sub(Gp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gp=new V,Ry=new Wi,ut=class s{constructor(e,t,i,o,a,u,f,d,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,u,f,d,h)}set(e,t,i,o,a,u,f,d,h){let b=this.elements;return b[0]=e,b[1]=o,b[2]=f,b[3]=t,b[4]=a,b[5]=d,b[6]=i,b[7]=u,b[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,a=this.elements,u=i[0],f=i[3],d=i[6],h=i[1],b=i[4],g=i[7],v=i[2],_=i[5],S=i[8],T=o[0],x=o[3],y=o[6],E=o[1],C=o[4],I=o[7],k=o[2],L=o[5],F=o[8];return a[0]=u*T+f*E+d*k,a[3]=u*x+f*C+d*L,a[6]=u*y+f*I+d*F,a[1]=h*T+b*E+g*k,a[4]=h*x+b*C+g*L,a[7]=h*y+b*I+g*F,a[2]=v*T+_*E+S*k,a[5]=v*x+_*C+S*L,a[8]=v*y+_*I+S*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],b=e[8];return t*u*b-t*f*h-i*a*b+i*f*d+o*a*h-o*u*d}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],b=e[8],g=b*u-f*h,v=f*d-b*a,_=h*a-u*d,S=t*g+i*v+o*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=g*T,e[1]=(o*h-b*i)*T,e[2]=(f*i-o*u)*T,e[3]=v*T,e[4]=(b*t-o*d)*T,e[5]=(o*a-f*t)*T,e[6]=_*T,e[7]=(i*d-h*t)*T,e[8]=(u*t-i*a)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,a,u,f){let d=Math.cos(a),h=Math.sin(a);return this.set(i*d,i*h,-i*(d*u+h*f)+u+e,-o*h,o*d,-o*(-h*u+d*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(Wp.makeScale(e,t)),this}rotate(e){return this.premultiply(Wp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wp=new ut,Iy=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Py=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sT(){let s={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(o,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===Vt&&(o.r=ns(o.r),o.g=ns(o.g),o.b=ns(o.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Vt&&(o.r=ka(o.r),o.g=ka(o.g),o.b=ka(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===us?$l:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,u){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,a){return Fa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,a)},toWorkingColorSpace:function(o,a){return Fa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Tn]:{primaries:e,whitePoint:i,transfer:$l,toXYZ:Iy,fromXYZ:Py,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Iy,fromXYZ:Py,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}var mt=sT();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ka(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var va,vf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=La("canvas")),va.width=e.width,va.height=e.height;let o=va.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let o=i.getImageData(0,0,e.width,e.height),a=o.data;for(let u=0;u<a.length;u++)a[u]=ns(a[u]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oT=0,za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?a.push(jp(o[u].image)):a.push(jp(o[u]))}else a=jp(o);i.url=a}return t||(e.images[this.uuid]=i),i}};function jp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var aT=0,qp=new V,En=class s extends is{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Gi,o=Gi,a=pn,u=lr,f=oi,d=$n,h=s.DEFAULT_ANISOTROPY,b=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=rr(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=a,this.minFilter=u,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=b,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qp).x}get height(){return this.source.getSize(qp).y}get depth(){return this.source.getSize(qp).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Um)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Um;En.DEFAULT_ANISOTROPY=1;var Jt=class s{constructor(e=0,t=0,i=0,o=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*i+u[8]*o+u[12]*a,this.y=u[1]*t+u[5]*i+u[9]*o+u[13]*a,this.z=u[2]*t+u[6]*i+u[10]*o+u[14]*a,this.w=u[3]*t+u[7]*i+u[11]*o+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,a,d=e.elements,h=d[0],b=d[4],g=d[8],v=d[1],_=d[5],S=d[9],T=d[2],x=d[6],y=d[10];if(Math.abs(b-v)<.01&&Math.abs(g-T)<.01&&Math.abs(S-x)<.01){if(Math.abs(b+v)<.1&&Math.abs(g+T)<.1&&Math.abs(S+x)<.1&&Math.abs(h+_+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(h+1)/2,I=(_+1)/2,k=(y+1)/2,L=(b+v)/4,F=(g+T)/4,j=(S+x)/4;return C>I&&C>k?C<.01?(i=0,o=.707106781,a=.707106781):(i=Math.sqrt(C),o=L/i,a=F/i):I>k?I<.01?(i=.707106781,o=0,a=.707106781):(o=Math.sqrt(I),i=L/o,a=j/o):k<.01?(i=.707106781,o=.707106781,a=0):(a=Math.sqrt(k),i=F/a,o=j/a),this.set(i,o,a,t),this}let E=Math.sqrt((x-S)*(x-S)+(g-T)*(g-T)+(v-b)*(v-b));return Math.abs(E)<.001&&(E=1),this.x=(x-S)/E,this.y=(g-T)/E,this.z=(v-b)/E,this.w=Math.acos((h+_+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yf=class extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let o={width:e,height:t,depth:i.depth},a=new En(o);this.textures=[];let u=i.count;for(let f=0;f<u;f++)this.textures[f]=a.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let o=Object.assign({},e.textures[t].image);this.textures[t].source=new za(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends yf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zl=class extends En{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _f=class extends En{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=a.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Zi):Zi.fromBufferAttribute(a,u),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gc.copy(i.boundingBox)),Gc.applyMatrix4(e.matrixWorld),this.union(Gc)}let o=e.children;for(let a=0,u=o.length;a<u;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hl),Wc.subVectors(this.max,Hl),ya.subVectors(e.a,Hl),_a.subVectors(e.b,Hl),xa.subVectors(e.c,Hl),Rs.subVectors(_a,ya),Is.subVectors(xa,_a),go.subVectors(ya,xa);let t=[0,-Rs.z,Rs.y,0,-Is.z,Is.y,0,-go.z,go.y,Rs.z,0,-Rs.x,Is.z,0,-Is.x,go.z,0,-go.x,-Rs.y,Rs.x,0,-Is.y,Is.x,0,-go.y,go.x,0];return!Xp(t,ya,_a,xa,Wc)||(t=[1,0,0,0,1,0,0,0,1],!Xp(t,ya,_a,xa,Wc))?!1:(jc.crossVectors(Rs,Is),t=[jc.x,jc.y,jc.z],Xp(t,ya,_a,xa,Wc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$r=[new V,new V,new V,new V,new V,new V,new V,new V],Zi=new V,Gc=new ki,ya=new V,_a=new V,xa=new V,Rs=new V,Is=new V,go=new V,Hl=new V,Wc=new V,jc=new V,bo=new V;function Xp(s,e,t,i,o){for(let a=0,u=s.length-3;a<=u;a+=3){bo.fromArray(s,a);let f=o.x*Math.abs(bo.x)+o.y*Math.abs(bo.y)+o.z*Math.abs(bo.z),d=e.dot(bo),h=t.dot(bo),b=i.dot(bo);if(Math.max(-Math.max(d,h,b),Math.min(d,h,b))>f)return!1}return!0}var lT=new ki,Vl=new V,Yp=new V,mi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lT.setFromPoints(e).getCenter(i);let o=0;for(let a=0,u=e.length;a<u;a++)o=Math.max(o,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vl.subVectors(e,this.center);let t=Vl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(Vl,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vl.copy(e.center).add(Yp)),this.expandByPoint(Vl.copy(e.center).sub(Yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jr=new V,Kp=new V,qc=new V,Ps=new V,$p=new V,Xc=new V,Jp=new V,Os=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jr.copy(this.origin).addScaledVector(this.direction,t),Jr.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Kp.copy(e).add(t).multiplyScalar(.5),qc.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Kp);let a=e.distanceTo(t)*.5,u=-this.direction.dot(qc),f=Ps.dot(this.direction),d=-Ps.dot(qc),h=Ps.lengthSq(),b=Math.abs(1-u*u),g,v,_,S;if(b>0)if(g=u*d-f,v=u*f-d,S=a*b,g>=0)if(v>=-S)if(v<=S){let T=1/b;g*=T,v*=T,_=g*(g+u*v+2*f)+v*(u*g+v+2*d)+h}else v=a,g=Math.max(0,-(u*v+f)),_=-g*g+v*(v+2*d)+h;else v=-a,g=Math.max(0,-(u*v+f)),_=-g*g+v*(v+2*d)+h;else v<=-S?(g=Math.max(0,-(-u*a+f)),v=g>0?-a:Math.min(Math.max(-a,-d),a),_=-g*g+v*(v+2*d)+h):v<=S?(g=0,v=Math.min(Math.max(-a,-d),a),_=v*(v+2*d)+h):(g=Math.max(0,-(u*a+f)),v=g>0?a:Math.min(Math.max(-a,-d),a),_=-g*g+v*(v+2*d)+h);else v=u>0?-a:a,g=Math.max(0,-(u*v+f)),_=-g*g+v*(v+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Kp).addScaledVector(qc,v),_}intersectSphere(e,t){Jr.subVectors(e.center,this.origin);let i=Jr.dot(this.direction),o=Jr.dot(Jr)-i*i,a=e.radius*e.radius;if(o>a)return null;let u=Math.sqrt(a-o),f=i-u,d=i+u;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,a,u,f,d,h=1/this.direction.x,b=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(i=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(i=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),b>=0?(a=(e.min.y-v.y)*b,u=(e.max.y-v.y)*b):(a=(e.max.y-v.y)*b,u=(e.min.y-v.y)*b),i>u||a>o||((a>i||isNaN(i))&&(i=a),(u<o||isNaN(o))&&(o=u),g>=0?(f=(e.min.z-v.z)*g,d=(e.max.z-v.z)*g):(f=(e.max.z-v.z)*g,d=(e.min.z-v.z)*g),i>d||f>o)||((f>i||i!==i)&&(i=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Jr)!==null}intersectTriangle(e,t,i,o,a){$p.subVectors(t,e),Xc.subVectors(i,e),Jp.crossVectors($p,Xc);let u=this.direction.dot(Jp),f;if(u>0){if(o)return null;f=1}else if(u<0)f=-1,u=-u;else return null;Ps.subVectors(this.origin,e);let d=f*this.direction.dot(Xc.crossVectors(Ps,Xc));if(d<0)return null;let h=f*this.direction.dot($p.cross(Ps));if(h<0||d+h>u)return null;let b=-f*Ps.dot(Jp);return b<0?null:this.at(b/u,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class s{constructor(e,t,i,o,a,u,f,d,h,b,g,v,_,S,T,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,a,u,f,d,h,b,g,v,_,S,T,x)}set(e,t,i,o,a,u,f,d,h,b,g,v,_,S,T,x){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=o,y[1]=a,y[5]=u,y[9]=f,y[13]=d,y[2]=h,y[6]=b,y[10]=g,y[14]=v,y[3]=_,y[7]=S,y[11]=T,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,o=1/Sa.setFromMatrixColumn(e,0).length(),a=1/Sa.setFromMatrixColumn(e,1).length(),u=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*u,t[9]=i[9]*u,t[10]=i[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,o=e.y,a=e.z,u=Math.cos(i),f=Math.sin(i),d=Math.cos(o),h=Math.sin(o),b=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){let v=u*b,_=u*g,S=f*b,T=f*g;t[0]=d*b,t[4]=-d*g,t[8]=h,t[1]=_+S*h,t[5]=v-T*h,t[9]=-f*d,t[2]=T-v*h,t[6]=S+_*h,t[10]=u*d}else if(e.order==="YXZ"){let v=d*b,_=d*g,S=h*b,T=h*g;t[0]=v+T*f,t[4]=S*f-_,t[8]=u*h,t[1]=u*g,t[5]=u*b,t[9]=-f,t[2]=_*f-S,t[6]=T+v*f,t[10]=u*d}else if(e.order==="ZXY"){let v=d*b,_=d*g,S=h*b,T=h*g;t[0]=v-T*f,t[4]=-u*g,t[8]=S+_*f,t[1]=_+S*f,t[5]=u*b,t[9]=T-v*f,t[2]=-u*h,t[6]=f,t[10]=u*d}else if(e.order==="ZYX"){let v=u*b,_=u*g,S=f*b,T=f*g;t[0]=d*b,t[4]=S*h-_,t[8]=v*h+T,t[1]=d*g,t[5]=T*h+v,t[9]=_*h-S,t[2]=-h,t[6]=f*d,t[10]=u*d}else if(e.order==="YZX"){let v=u*d,_=u*h,S=f*d,T=f*h;t[0]=d*b,t[4]=T-v*g,t[8]=S*g+_,t[1]=g,t[5]=u*b,t[9]=-f*b,t[2]=-h*b,t[6]=_*g+S,t[10]=v-T*g}else if(e.order==="XZY"){let v=u*d,_=u*h,S=f*d,T=f*h;t[0]=d*b,t[4]=-g,t[8]=h*b,t[1]=v*g+T,t[5]=u*b,t[9]=_*g-S,t[2]=S*g-_,t[6]=f*b,t[10]=T*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uT,e,cT)}lookAt(e,t,i){let o=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),ks.crossVectors(i,Ri),ks.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),ks.crossVectors(i,Ri)),ks.normalize(),Yc.crossVectors(Ri,ks),o[0]=ks.x,o[4]=Yc.x,o[8]=Ri.x,o[1]=ks.y,o[5]=Yc.y,o[9]=Ri.y,o[2]=ks.z,o[6]=Yc.z,o[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,a=this.elements,u=i[0],f=i[4],d=i[8],h=i[12],b=i[1],g=i[5],v=i[9],_=i[13],S=i[2],T=i[6],x=i[10],y=i[14],E=i[3],C=i[7],I=i[11],k=i[15],L=o[0],F=o[4],j=o[8],A=o[12],P=o[1],z=o[5],Q=o[9],q=o[13],re=o[2],ne=o[6],ie=o[10],te=o[14],ce=o[3],be=o[7],ve=o[11],Ce=o[15];return a[0]=u*L+f*P+d*re+h*ce,a[4]=u*F+f*z+d*ne+h*be,a[8]=u*j+f*Q+d*ie+h*ve,a[12]=u*A+f*q+d*te+h*Ce,a[1]=b*L+g*P+v*re+_*ce,a[5]=b*F+g*z+v*ne+_*be,a[9]=b*j+g*Q+v*ie+_*ve,a[13]=b*A+g*q+v*te+_*Ce,a[2]=S*L+T*P+x*re+y*ce,a[6]=S*F+T*z+x*ne+y*be,a[10]=S*j+T*Q+x*ie+y*ve,a[14]=S*A+T*q+x*te+y*Ce,a[3]=E*L+C*P+I*re+k*ce,a[7]=E*F+C*z+I*ne+k*be,a[11]=E*j+C*Q+I*ie+k*ve,a[15]=E*A+C*q+I*te+k*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],o=e[8],a=e[12],u=e[1],f=e[5],d=e[9],h=e[13],b=e[2],g=e[6],v=e[10],_=e[14],S=e[3],T=e[7],x=e[11],y=e[15],E=d*_-h*v,C=f*_-h*g,I=f*v-d*g,k=u*_-h*b,L=u*v-d*b,F=u*g-f*b;return t*(T*E-x*C+y*I)-i*(S*E-x*k+y*L)+o*(S*C-T*k+y*F)-a*(S*I-T*L+x*F)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],a=e[3],u=e[4],f=e[5],d=e[6],h=e[7],b=e[8],g=e[9],v=e[10],_=e[11],S=e[12],T=e[13],x=e[14],y=e[15],E=g*x*h-T*v*h+T*d*_-f*x*_-g*d*y+f*v*y,C=S*v*h-b*x*h-S*d*_+u*x*_+b*d*y-u*v*y,I=b*T*h-S*g*h+S*f*_-u*T*_-b*f*y+u*g*y,k=S*g*d-b*T*d-S*f*v+u*T*v+b*f*x-u*g*x,L=t*E+i*C+o*I+a*k;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=E*F,e[1]=(T*v*a-g*x*a-T*o*_+i*x*_+g*o*y-i*v*y)*F,e[2]=(f*x*a-T*d*a+T*o*h-i*x*h-f*o*y+i*d*y)*F,e[3]=(g*d*a-f*v*a-g*o*h+i*v*h+f*o*_-i*d*_)*F,e[4]=C*F,e[5]=(b*x*a-S*v*a+S*o*_-t*x*_-b*o*y+t*v*y)*F,e[6]=(S*d*a-u*x*a-S*o*h+t*x*h+u*o*y-t*d*y)*F,e[7]=(u*v*a-b*d*a+b*o*h-t*v*h-u*o*_+t*d*_)*F,e[8]=I*F,e[9]=(S*g*a-b*T*a-S*i*_+t*T*_+b*i*y-t*g*y)*F,e[10]=(u*T*a-S*f*a+S*i*h-t*T*h-u*i*y+t*f*y)*F,e[11]=(b*f*a-u*g*a-b*i*h+t*g*h+u*i*_-t*f*_)*F,e[12]=k*F,e[13]=(b*T*o-S*g*o+S*i*v-t*T*v-b*i*x+t*g*x)*F,e[14]=(S*f*o-u*T*o-S*i*d+t*T*d+u*i*x-t*f*x)*F,e[15]=(u*g*o-b*f*o+b*i*d-t*g*d-u*i*v+t*f*v)*F,this}scale(e){let t=this.elements,i=e.x,o=e.y,a=e.z;return t[0]*=i,t[4]*=o,t[8]*=a,t[1]*=i,t[5]*=o,t[9]*=a,t[2]*=i,t[6]*=o,t[10]*=a,t[3]*=i,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),o=Math.sin(t),a=1-i,u=e.x,f=e.y,d=e.z,h=a*u,b=a*f;return this.set(h*u+i,h*f-o*d,h*d+o*f,0,h*f+o*d,b*f+i,b*d-o*u,0,h*d-o*f,b*d+o*u,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,a,u){return this.set(1,i,a,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){let o=this.elements,a=t._x,u=t._y,f=t._z,d=t._w,h=a+a,b=u+u,g=f+f,v=a*h,_=a*b,S=a*g,T=u*b,x=u*g,y=f*g,E=d*h,C=d*b,I=d*g,k=i.x,L=i.y,F=i.z;return o[0]=(1-(T+y))*k,o[1]=(_+I)*k,o[2]=(S-C)*k,o[3]=0,o[4]=(_-I)*L,o[5]=(1-(v+y))*L,o[6]=(x+E)*L,o[7]=0,o[8]=(S+C)*F,o[9]=(x-E)*F,o[10]=(1-(v+T))*F,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){let o=this.elements;if(e.x=o[12],e.y=o[13],e.z=o[14],this.determinant()===0)return i.set(1,1,1),t.identity(),this;let a=Sa.set(o[0],o[1],o[2]).length(),u=Sa.set(o[4],o[5],o[6]).length(),f=Sa.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),er.copy(this);let h=1/a,b=1/u,g=1/f;return er.elements[0]*=h,er.elements[1]*=h,er.elements[2]*=h,er.elements[4]*=b,er.elements[5]*=b,er.elements[6]*=b,er.elements[8]*=g,er.elements[9]*=g,er.elements[10]*=g,t.setFromRotationMatrix(er),i.x=a,i.y=u,i.z=f,this}makePerspective(e,t,i,o,a,u,f=ir,d=!1){let h=this.elements,b=2*a/(t-e),g=2*a/(i-o),v=(t+e)/(t-e),_=(i+o)/(i-o),S,T;if(d)S=a/(u-a),T=u*a/(u-a);else if(f===ir)S=-(u+a)/(u-a),T=-2*u*a/(u-a);else if(f===Jl)S=-u/(u-a),T=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=b,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=g,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,o,a,u,f=ir,d=!1){let h=this.elements,b=2/(t-e),g=2/(i-o),v=-(t+e)/(t-e),_=-(i+o)/(i-o),S,T;if(d)S=1/(u-a),T=u/(u-a);else if(f===ir)S=-2/(u-a),T=-(u+a)/(u-a);else if(f===Jl)S=-1/(u-a),T=-a/(u-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=b,h[4]=0,h[8]=0,h[12]=v,h[1]=0,h[5]=g,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=S,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Sa=new V,er=new lt,uT=new V(0,0,0),cT=new V(1,1,1),ks=new V,Yc=new V,Ri=new V,ky=new lt,Ny=new Wi,or=class s{constructor(e=0,t=0,i=0,o=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let o=e.elements,a=o[0],u=o[4],f=o[8],d=o[1],h=o[5],b=o[9],g=o[2],v=o[6],_=o[10];switch(t){case"XYZ":this._y=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-b,_),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(f,_),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(wt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-wt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,_),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-b,h),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(f,_));break;case"XZY":this._z=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(f,a)):(this._x=Math.atan2(-b,_),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ky.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ky,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ny.setFromEuler(this),this.setFromQuaternion(Ny,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};or.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fT=0,Ly=new V,wa=new Wi,Qr=new lt,Kc=new V,Gl=new V,dT=new V,hT=new Wi,Dy=new V(1,0,0),Fy=new V(0,1,0),zy=new V(0,0,1),Oy={type:"added"},pT={type:"removed"},Ma={type:"childadded",child:null},Qp={type:"childremoved",child:null},ln=class s extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new or,i=new Wi,o=new V(1,1,1);function a(){i.setFromEuler(t,!1)}function u(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new lt},normalMatrix:{value:new ut}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Dy,e)}rotateY(e){return this.rotateOnAxis(Fy,e)}rotateZ(e){return this.rotateOnAxis(zy,e)}translateOnAxis(e,t){return Ly.copy(e).applyQuaternion(this.quaternion),this.position.add(Ly.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dy,e)}translateY(e){return this.translateOnAxis(Fy,e)}translateZ(e){return this.translateOnAxis(zy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kc.copy(e):Kc.set(e,t,i);let o=this.parent;this.updateWorldMatrix(!0,!1),Gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qr.lookAt(Gl,Kc,this.up):Qr.lookAt(Kc,Gl,this.up),this.quaternion.setFromRotationMatrix(Qr),o&&(Qr.extractRotation(o.matrixWorld),wa.setFromRotationMatrix(Qr),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oy),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pT),Qp.child=e,this.dispatchEvent(Qp),Qp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oy),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){let u=this.children[i].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,e,dT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,hT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let d=f.shapes;if(Array.isArray(d))for(let h=0,b=d.length;h<b;h++){let g=d[h];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(a(e.materials,this.material[d]));o.material=f}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){let d=this.animations[f];o.animations.push(a(e.animations,d))}}if(t){let f=u(e.geometries),d=u(e.materials),h=u(e.textures),b=u(e.images),g=u(e.shapes),v=u(e.skeletons),_=u(e.animations),S=u(e.nodes);f.length>0&&(i.geometries=f),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),b.length>0&&(i.images=b),g.length>0&&(i.shapes=g),v.length>0&&(i.skeletons=v),_.length>0&&(i.animations=_),S.length>0&&(i.nodes=S)}return i.object=o,i;function u(f){let d=[];for(let h in f){let b=f[h];delete b.metadata,d.push(b)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let o=e.children[i];this.add(o.clone())}return this}};ln.DEFAULT_UP=new V(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tr=new V,Zr=new V,Zp=new V,es=new V,Ta=new V,Ea=new V,Uy=new V,em=new V,tm=new V,nm=new V,im=new Jt,rm=new Jt,sm=new Jt,Ds=class s{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),tr.subVectors(e,t),o.cross(tr);let a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,i,o,a){tr.subVectors(o,t),Zr.subVectors(i,t),Zp.subVectors(e,t);let u=tr.dot(tr),f=tr.dot(Zr),d=tr.dot(Zp),h=Zr.dot(Zr),b=Zr.dot(Zp),g=u*h-f*f;if(g===0)return a.set(0,0,0),null;let v=1/g,_=(h*d-f*b)*v,S=(u*b-f*d)*v;return a.set(1-_-S,S,_)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,i,o,a,u,f,d){return this.getBarycoord(e,t,i,o,es)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,es.x),d.addScaledVector(u,es.y),d.addScaledVector(f,es.z),d)}static getInterpolatedAttribute(e,t,i,o,a,u){return im.setScalar(0),rm.setScalar(0),sm.setScalar(0),im.fromBufferAttribute(e,t),rm.fromBufferAttribute(e,i),sm.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(im,a.x),u.addScaledVector(rm,a.y),u.addScaledVector(sm,a.z),u}static isFrontFacing(e,t,i,o){return tr.subVectors(i,t),Zr.subVectors(e,t),tr.cross(Zr).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),tr.cross(Zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,a){return s.getInterpolation(e,this.a,this.b,this.c,t,i,o,a)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,o=this.b,a=this.c,u,f;Ta.subVectors(o,i),Ea.subVectors(a,i),em.subVectors(e,i);let d=Ta.dot(em),h=Ea.dot(em);if(d<=0&&h<=0)return t.copy(i);tm.subVectors(e,o);let b=Ta.dot(tm),g=Ea.dot(tm);if(b>=0&&g<=b)return t.copy(o);let v=d*g-b*h;if(v<=0&&d>=0&&b<=0)return u=d/(d-b),t.copy(i).addScaledVector(Ta,u);nm.subVectors(e,a);let _=Ta.dot(nm),S=Ea.dot(nm);if(S>=0&&_<=S)return t.copy(a);let T=_*h-d*S;if(T<=0&&h>=0&&S<=0)return f=h/(h-S),t.copy(i).addScaledVector(Ea,f);let x=b*S-_*g;if(x<=0&&g-b>=0&&_-S>=0)return Uy.subVectors(a,o),f=(g-b)/(g-b+(_-S)),t.copy(o).addScaledVector(Uy,f);let y=1/(x+T+v);return u=T*y,f=v*y,t.copy(i).addScaledVector(Ta,u).addScaledVector(Ea,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},W_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},$c={h:0,s:0,l:0};function om(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,o=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,o),this}setHSL(e,t,i,o=mt.workingColorSpace){if(e=$m(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,u=2*i-a;this.r=om(u,a,e+1/3),this.g=om(u,a,e),this.b=om(u,a,e-1/3)}return mt.colorSpaceToWorking(this,o),this}setStyle(e,t=cn){function i(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=o[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let i=W_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return mt.workingToColorSpace(Kn.copy(this),e),Math.round(wt(Kn.r*255,0,255))*65536+Math.round(wt(Kn.g*255,0,255))*256+Math.round(wt(Kn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Kn.copy(this),t);let i=Kn.r,o=Kn.g,a=Kn.b,u=Math.max(i,o,a),f=Math.min(i,o,a),d,h,b=(f+u)/2;if(f===u)d=0,h=0;else{let g=u-f;switch(h=b<=.5?g/(u+f):g/(2-u-f),u){case i:d=(o-a)/g+(o<a?6:0);break;case o:d=(a-i)/g+2;break;case a:d=(i-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=b,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=cn){mt.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,o=Kn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL($c);let i=Kl(Ns.h,$c.h,t),o=Kl(Ns.s,$c.s,t),a=Kl(Ns.l,$c.l,t);return this.setHSL(i,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*o,this.g=a[1]*t+a[4]*i+a[7]*o,this.b=a[2]*t+a[5]*i+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new $e;$e.NAMES=W_;var mT=0,gi=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=xo,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mf,this.blendDst=gf,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(i.blending=this.blending),this.side!==sr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mf&&(i.blendSrc=this.blendSrc),this.blendDst!==gf&&(i.blendDst=this.blendDst),this.blendEquation!==Fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ym&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_o&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_o&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_o&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(a){let u=[];for(let f in a){let d=a[f];delete d.metadata,u.push(d)}return u}if(t){let a=o(e.textures),u=o(e.images);a.length>0&&(i.textures=a),u.length>0&&(i.images=u)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let o=t.length;i=new Array(o);for(let a=0;a!==o;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ar=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=km,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _n=new V,Jc=new vt,gT=0,xn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bf,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jc.fromBufferAttribute(this,t),Jc.applyMatrix3(e),this.setXY(t,Jc.x,Jc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),o=Wt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,a){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),o=Wt(o,this.array),a=Wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bf&&(e.usage=this.usage),e}};var eu=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var tu=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ii=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},bT=0,Vi=new lt,am=new ln,Aa=new V,Ii=new ki,Wl=new ki,Nn=new V,ri=class s extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bT++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Km(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ut().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return am.lookAt(e),am.updateMatrix(),this.applyMatrix4(am.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let o=0,a=e.length;o<a;o++){let u=e[o];i.push(u.x,u.y,u.z||0)}this.setAttribute("position",new ii(i,3))}else{let i=Math.min(e.length,t.count);for(let o=0;o<i;o++){let a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){let a=t[i];Ii.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){let f=t[a];Wl.setFromBufferAttribute(f),this.morphTargetsRelative?(Nn.addVectors(Ii.min,Wl.min),Ii.expandByPoint(Nn),Nn.addVectors(Ii.max,Wl.max),Ii.expandByPoint(Nn)):(Ii.expandByPoint(Wl.min),Ii.expandByPoint(Wl.max))}Ii.getCenter(i);let o=0;for(let a=0,u=e.count;a<u;a++)Nn.fromBufferAttribute(e,a),o=Math.max(o,i.distanceToSquared(Nn));if(t)for(let a=0,u=t.length;a<u;a++){let f=t[a],d=this.morphTargetsRelative;for(let h=0,b=f.count;h<b;h++)Nn.fromBufferAttribute(f,h),d&&(Aa.fromBufferAttribute(e,h),Nn.add(Aa)),o=Math.max(o,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,o=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let u=this.getAttribute("tangent"),f=[],d=[];for(let j=0;j<i.count;j++)f[j]=new V,d[j]=new V;let h=new V,b=new V,g=new V,v=new vt,_=new vt,S=new vt,T=new V,x=new V;function y(j,A,P){h.fromBufferAttribute(i,j),b.fromBufferAttribute(i,A),g.fromBufferAttribute(i,P),v.fromBufferAttribute(a,j),_.fromBufferAttribute(a,A),S.fromBufferAttribute(a,P),b.sub(h),g.sub(h),_.sub(v),S.sub(v);let z=1/(_.x*S.y-S.x*_.y);isFinite(z)&&(T.copy(b).multiplyScalar(S.y).addScaledVector(g,-_.y).multiplyScalar(z),x.copy(g).multiplyScalar(_.x).addScaledVector(b,-S.x).multiplyScalar(z),f[j].add(T),f[A].add(T),f[P].add(T),d[j].add(x),d[A].add(x),d[P].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let j=0,A=E.length;j<A;++j){let P=E[j],z=P.start,Q=P.count;for(let q=z,re=z+Q;q<re;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let C=new V,I=new V,k=new V,L=new V;function F(j){k.fromBufferAttribute(o,j),L.copy(k);let A=f[j];C.copy(A),C.sub(k.multiplyScalar(k.dot(A))).normalize(),I.crossVectors(L,A);let z=I.dot(d[j])<0?-1:1;u.setXYZW(j,C.x,C.y,C.z,z)}for(let j=0,A=E.length;j<A;++j){let P=E[j],z=P.start,Q=P.count;for(let q=z,re=z+Q;q<re;q+=3)F(e.getX(q+0)),F(e.getX(q+1)),F(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let v=0,_=i.count;v<_;v++)i.setXYZ(v,0,0,0);let o=new V,a=new V,u=new V,f=new V,d=new V,h=new V,b=new V,g=new V;if(e)for(let v=0,_=e.count;v<_;v+=3){let S=e.getX(v+0),T=e.getX(v+1),x=e.getX(v+2);o.fromBufferAttribute(t,S),a.fromBufferAttribute(t,T),u.fromBufferAttribute(t,x),b.subVectors(u,a),g.subVectors(o,a),b.cross(g),f.fromBufferAttribute(i,S),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,x),f.add(b),d.add(b),h.add(b),i.setXYZ(S,f.x,f.y,f.z),i.setXYZ(T,d.x,d.y,d.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let v=0,_=t.count;v<_;v+=3)o.fromBufferAttribute(t,v+0),a.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),b.subVectors(u,a),g.subVectors(o,a),b.cross(g),i.setXYZ(v+0,b.x,b.y,b.z),i.setXYZ(v+1,b.x,b.y,b.z),i.setXYZ(v+2,b.x,b.y,b.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(f,d){let h=f.array,b=f.itemSize,g=f.normalized,v=new h.constructor(d.length*b),_=0,S=0;for(let T=0,x=d.length;T<x;T++){f.isInterleavedBufferAttribute?_=d[T]*f.data.stride+f.offset:_=d[T]*b;for(let y=0;y<b;y++)v[S++]=h[_++]}return new xn(v,b,g)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,o=this.attributes;for(let f in o){let d=o[f],h=e(d,i);t.setAttribute(f,h)}let a=this.morphAttributes;for(let f in a){let d=[],h=a[f];for(let b=0,g=h.length;b<g;b++){let v=h[b],_=e(v,i);d.push(_)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let f=0,d=u.length;f<d;f++){let h=u[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let d in i){let h=i[d];e.data.attributes[d]=h.toJSON(e.data)}let o={},a=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],b=[];for(let g=0,v=h.length;g<v;g++){let _=h[g];b.push(_.toJSON(e.data))}b.length>0&&(o[d]=b,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let o=e.attributes;for(let h in o){let b=o[h];this.setAttribute(h,b.clone(t))}let a=e.morphAttributes;for(let h in a){let b=[],g=a[h];for(let v=0,_=g.length;v<_;v++)b.push(g[v].clone(t));this.morphAttributes[h]=b}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let h=0,b=u.length;h<b;h++){let g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},By=new lt,vo=new Os,Qc=new mi,Hy=new V,Zc=new V,ef=new V,tf=new V,lm=new V,nf=new V,Vy=new V,rf=new V,Sn=class extends ln{constructor(e=new ri,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}getVertexPosition(e,t){let i=this.geometry,o=i.attributes.position,a=i.morphAttributes.position,u=i.morphTargetsRelative;t.fromBufferAttribute(o,e);let f=this.morphTargetInfluences;if(a&&f){nf.set(0,0,0);for(let d=0,h=a.length;d<h;d++){let b=f[d],g=a[d];b!==0&&(lm.fromBufferAttribute(g,e),u?nf.addScaledVector(lm,b):nf.addScaledVector(lm.sub(t),b))}t.add(nf)}return t}raycast(e,t){let i=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(a),vo.copy(e.ray).recast(e.near),!(Qc.containsPoint(vo.origin)===!1&&(vo.intersectSphere(Qc,Hy)===null||vo.origin.distanceToSquared(Hy)>(e.far-e.near)**2))&&(By.copy(a).invert(),vo.copy(e.ray).applyMatrix4(By),!(i.boundingBox!==null&&vo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vo)))}_computeIntersections(e,t,i){let o,a=this.geometry,u=this.material,f=a.index,d=a.attributes.position,h=a.attributes.uv,b=a.attributes.uv1,g=a.attributes.normal,v=a.groups,_=a.drawRange;if(f!==null)if(Array.isArray(u))for(let S=0,T=v.length;S<T;S++){let x=v[S],y=u[x.materialIndex],E=Math.max(x.start,_.start),C=Math.min(f.count,Math.min(x.start+x.count,_.start+_.count));for(let I=E,k=C;I<k;I+=3){let L=f.getX(I),F=f.getX(I+1),j=f.getX(I+2);o=sf(this,y,e,i,h,b,g,L,F,j),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let S=Math.max(0,_.start),T=Math.min(f.count,_.start+_.count);for(let x=S,y=T;x<y;x+=3){let E=f.getX(x),C=f.getX(x+1),I=f.getX(x+2);o=sf(this,u,e,i,h,b,g,E,C,I),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let S=0,T=v.length;S<T;S++){let x=v[S],y=u[x.materialIndex],E=Math.max(x.start,_.start),C=Math.min(d.count,Math.min(x.start+x.count,_.start+_.count));for(let I=E,k=C;I<k;I+=3){let L=I,F=I+1,j=I+2;o=sf(this,y,e,i,h,b,g,L,F,j),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let S=Math.max(0,_.start),T=Math.min(d.count,_.start+_.count);for(let x=S,y=T;x<y;x+=3){let E=x,C=x+1,I=x+2;o=sf(this,u,e,i,h,b,g,E,C,I),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}};function vT(s,e,t,i,o,a,u,f){let d;if(e.side===si?d=i.intersectTriangle(u,a,o,!0,f):d=i.intersectTriangle(o,a,u,e.side===sr,f),d===null)return null;rf.copy(f),rf.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(rf);return h<t.near||h>t.far?null:{distance:h,point:rf.clone(),object:s}}function sf(s,e,t,i,o,a,u,f,d,h){s.getVertexPosition(f,Zc),s.getVertexPosition(d,ef),s.getVertexPosition(h,tf);let b=vT(s,e,t,i,Zc,ef,tf,Vy);if(b){let g=new V;Ds.getBarycoord(Vy,Zc,ef,tf,g),o&&(b.uv=Ds.getInterpolatedAttribute(o,f,d,h,g,new vt)),a&&(b.uv1=Ds.getInterpolatedAttribute(a,f,d,h,g,new vt)),u&&(b.normal=Ds.getInterpolatedAttribute(u,f,d,h,g,new V),b.normal.dot(i.direction)>0&&b.normal.multiplyScalar(-1));let v={a:f,b:d,c:h,normal:new V,materialIndex:0};Ds.getNormal(Zc,ef,tf,v.normal),b.face=v,b.barycoord=g}return b}var Oa=class s extends ri{constructor(e=1,t=1,i=1,o=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:a,depthSegments:u};let f=this;o=Math.floor(o),a=Math.floor(a),u=Math.floor(u);let d=[],h=[],b=[],g=[],v=0,_=0;S("z","y","x",-1,-1,i,t,e,u,a,0),S("z","y","x",1,-1,i,t,-e,u,a,1),S("x","z","y",1,1,e,i,t,o,u,2),S("x","z","y",1,-1,e,i,-t,o,u,3),S("x","y","z",1,-1,e,t,i,o,a,4),S("x","y","z",-1,-1,e,t,-i,o,a,5),this.setIndex(d),this.setAttribute("position",new ii(h,3)),this.setAttribute("normal",new ii(b,3)),this.setAttribute("uv",new ii(g,2));function S(T,x,y,E,C,I,k,L,F,j,A){let P=I/F,z=k/j,Q=I/2,q=k/2,re=L/2,ne=F+1,ie=j+1,te=0,ce=0,be=new V;for(let ve=0;ve<ie;ve++){let Ce=ve*z-q;for(let Ze=0;Ze<ne;Ze++){let He=Ze*P-Q;be[T]=He*E,be[x]=Ce*C,be[y]=re,h.push(be.x,be.y,be.z),be[T]=0,be[x]=0,be[y]=L>0?1:-1,b.push(be.x,be.y,be.z),g.push(Ze/F),g.push(1-ve/j),te+=1}}for(let ve=0;ve<j;ve++)for(let Ce=0;Ce<F;Ce++){let Ze=v+Ce+ne*ve,He=v+Ce+ne*(ve+1),yt=v+(Ce+1)+ne*(ve+1),kt=v+(Ce+1)+ne*ve;d.push(Ze,He,kt),d.push(He,yt,kt),ce+=6}f.addGroup(_,ce,A),_+=ce,v+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function No(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let o=s[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function Qn(s){let e={};for(let t=0;t<s.length;t++){let i=No(s[t]);for(let o in i)e[o]=i[o]}return e}function yT(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var j_={clone:No,merge:Qn},_T=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_T,this.fragmentShader=xT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=yT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},nu=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ir,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new V,Gy=new vt,Wy=new vt,fn=class extends nu{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,Gy,Wy),t.subVectors(Wy,Gy)}setViewOffset(e,t,i,o,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,a=-.5*o,u=this.view;if(this.view!==null&&this.view.enabled){let d=u.fullWidth,h=u.fullHeight;a+=u.offsetX*o/d,t-=u.offsetY*i/h,o*=u.width/d,i*=u.height/h}let f=this.filmOffset;f!==0&&(a+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ca=-90,Ra=1,xf=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new fn(Ca,Ra,e,t);o.layers=this.layers,this.add(o);let a=new fn(Ca,Ra,e,t);a.layers=this.layers,this.add(a);let u=new fn(Ca,Ra,e,t);u.layers=this.layers,this.add(u);let f=new fn(Ca,Ra,e,t);f.layers=this.layers,this.add(f);let d=new fn(Ca,Ra,e,t);d.layers=this.layers,this.add(d);let h=new fn(Ca,Ra,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,o,a,u,f,d]=t;for(let h of t)this.remove(h);if(e===ir)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Jl)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,u,f,d,h,b]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,a),e.setRenderTarget(i,1,o),e.render(t,u),e.setRenderTarget(i,2,o),e.render(t,f),e.setRenderTarget(i,3,o),e.render(t,d),e.setRenderTarget(i,4,o),e.render(t,h),i.texture.generateMipmaps=T,e.setRenderTarget(i,5,o),e.render(t,b),e.setRenderTarget(g,v,_),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}},iu=class extends En{constructor(e=[],t=Vs,i,o,a,u,f,d,h,b){super(e,t,i,o,a,u,f,d,h,b),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new iu(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Oa(5,5,5),a=new Gn({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Lr});a.uniforms.tEquirect.value=t;let u=new Sn(o,a),f=t.minFilter;return t.minFilter===lr&&(t.minFilter=pn),new xf(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){let a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,i,o);e.setRenderTarget(a)}},pi=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},ST={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,a=null,u=null,f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,i),y=this._getHandJoint(h,T);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let b=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=b.position.distanceTo(g.position),_=.02,S=.005;h.inputState.pinching&&v>_+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=_-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));f!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(ST)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Eo=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new or,this.environmentIntensity=1,this.environmentRotation=new or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bf,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let o=0,a=this.stride;o<a;o++)this.array[e+o]=t.array[i+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ni=new V,Ha=class s{constructor(e,t,i,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nr(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),o=Wt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this}setXYZW(e,t,i,o,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),o=Wt(o,this.array),a=Wt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ql("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let o=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[o+a])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ql("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let o=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jy=new V,qy=new Jt,Xy=new Jt,wT=new V,Yy=new lt,of=new V,um=new mi,Ky=new lt,cm=new Os,su=class extends Sn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mm,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ki),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,of),this.boundingBox.expandByPoint(of)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,of),this.boundingSphere.expandByPoint(of)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,o=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),um.copy(this.boundingSphere),um.applyMatrix4(o),e.ray.intersectsSphere(um)!==!1&&(Ky.copy(o).invert(),cm.copy(e.ray).applyMatrix4(Ky),!(this.boundingBox!==null&&cm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cm)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Jt,t=this.geometry.attributes.skinWeight;for(let i=0,o=t.count;i<o;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,o=this.geometry;qy.fromBufferAttribute(o.attributes.skinIndex,e),Xy.fromBufferAttribute(o.attributes.skinWeight,e),jy.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let u=Xy.getComponent(a);if(u!==0){let f=qy.getComponent(a);Yy.multiplyMatrices(i.bones[f].matrixWorld,i.boneInverses[f]),t.addScaledVector(wT.copy(jy).applyMatrix4(Yy),u)}}return t.applyMatrix4(this.bindMatrixInverse)}},Va=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ga=class extends En{constructor(e=null,t=1,i=1,o,a,u,f,d,h=hn,b=hn,g,v){super(null,u,f,d,h,b,o,a,g,v),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$y=new lt,MT=new lt,ou=class s{constructor(e=[],t=[]){this.uuid=rr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,o=this.bones.length;i<o;i++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new lt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,o=this.boneTexture;for(let a=0,u=e.length;a<u;a++){let f=e[a]?e[a].matrixWorld:MT;$y.multiplyMatrices(f,t[a]),$y.toArray(i,a*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ga(t,e,e,oi,Li);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,o=e.bones.length;i<o;i++){let a=e.bones[i],u=t[a];u===void 0&&(Ge("Skeleton: No bone found with UUID:",a),u=new Va),this.bones.push(u),this.boneInverses.push(new lt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let o=0,a=t.length;o<a;o++){let u=t[o];e.bones.push(u.uuid);let f=i[o];e.boneInverses.push(f.toArray())}return e}},Us=class extends xn{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ia=new lt,Jy=new lt,af=[],Qy=new ki,TT=new lt,jl=new Sn,ql=new mi,au=class extends Sn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,TT)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ia),Qy.copy(e.boundingBox).applyMatrix4(Ia),this.boundingBox.union(Qy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ia),ql.copy(e.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(ql)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,a=i.length+1,u=e*a+1;for(let f=0;f<i.length;f++)i[f]=o[u+f]}raycast(e,t){let i=this.matrixWorld,o=this.count;if(jl.geometry=this.geometry,jl.material=this.material,jl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ql.copy(this.boundingSphere),ql.applyMatrix4(i),e.ray.intersectsSphere(ql)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,Ia),Jy.multiplyMatrices(i,Ia),jl.matrixWorld=Jy,jl.raycast(e,af);for(let u=0,f=af.length;u<f;u++){let d=af[u];d.instanceId=a,d.object=this,t.push(d)}af.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(o*this.count),o,this.count,Yf,Li));let a=this.morphTexture.source.data.data,u=0;for(let h=0;h<i.length;h++)u+=i[h];let f=this.geometry.morphTargetsRelative?1:1-u,d=o*e;a[d]=f,a.set(i,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fm=new V,ET=new V,AT=new ut,Er=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let o=fm.subVectors(i,t).cross(ET.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fm),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||AT.getNormalMatrix(e),o=this.coplanarPoint(fm).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yo=new mi,CT=new vt(.5,.5),lf=new V,Wa=class{constructor(e=new Er,t=new Er,i=new Er,o=new Er,a=new Er,u=new Er){this.planes=[e,t,i,o,a,u]}set(e,t,i,o,a,u){let f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(i),f[3].copy(o),f[4].copy(a),f[5].copy(u),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ir,i=!1){let o=this.planes,a=e.elements,u=a[0],f=a[1],d=a[2],h=a[3],b=a[4],g=a[5],v=a[6],_=a[7],S=a[8],T=a[9],x=a[10],y=a[11],E=a[12],C=a[13],I=a[14],k=a[15];if(o[0].setComponents(h-u,_-b,y-S,k-E).normalize(),o[1].setComponents(h+u,_+b,y+S,k+E).normalize(),o[2].setComponents(h+f,_+g,y+T,k+C).normalize(),o[3].setComponents(h-f,_-g,y-T,k-C).normalize(),i)o[4].setComponents(d,v,x,I).normalize(),o[5].setComponents(h-d,_-v,y-x,k-I).normalize();else if(o[4].setComponents(h-d,_-v,y-x,k-I).normalize(),t===ir)o[5].setComponents(h+d,_+v,y+x,k+I).normalize();else if(t===Jl)o[5].setComponents(d,v,x,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(e){yo.center.set(0,0,0);let t=CT.distanceTo(e.center);return yo.radius=.7071067811865476+t,yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(e){let t=this.planes,i=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let o=t[i];if(lf.x=o.normal.x>0?e.max.x:e.min.x,lf.y=o.normal.y>0?e.max.y:e.min.y,lf.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(lf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ja=class extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sf=new V,wf=new V,Zy=new lt,Xl=new Os,uf=new mi,dm=new V,e_=new V,Ao=class extends ln{constructor(e=new ri,t=new ja){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let o=1,a=t.count;o<a;o++)Sf.fromBufferAttribute(t,o-1),wf.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Sf.distanceTo(wf);e.setAttribute("lineDistance",new ii(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,o=this.matrixWorld,a=e.params.Line.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uf.copy(i.boundingSphere),uf.applyMatrix4(o),uf.radius+=a,e.ray.intersectsSphere(uf)===!1)return;Zy.copy(o).invert(),Xl.copy(e.ray).applyMatrix4(Zy);let f=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=this.isLineSegments?2:1,b=i.index,v=i.attributes.position;if(b!==null){let _=Math.max(0,u.start),S=Math.min(b.count,u.start+u.count);for(let T=_,x=S-1;T<x;T+=h){let y=b.getX(T),E=b.getX(T+1),C=cf(this,e,Xl,d,y,E,T);C&&t.push(C)}if(this.isLineLoop){let T=b.getX(S-1),x=b.getX(_),y=cf(this,e,Xl,d,T,x,S-1);y&&t.push(y)}}else{let _=Math.max(0,u.start),S=Math.min(v.count,u.start+u.count);for(let T=_,x=S-1;T<x;T+=h){let y=cf(this,e,Xl,d,T,T+1,T);y&&t.push(y)}if(this.isLineLoop){let T=cf(this,e,Xl,d,S-1,_,S-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}};function cf(s,e,t,i,o,a,u){let f=s.geometry.attributes.position;if(Sf.fromBufferAttribute(f,o),wf.fromBufferAttribute(f,a),t.distanceSqToSegment(Sf,wf,dm,e_)>i)return;dm.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(dm);if(!(h<e.near||h>e.far))return{distance:h,point:e_.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}var t_=new V,n_=new V,lu=class extends Ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let o=0,a=t.count;o<a;o+=2)t_.fromBufferAttribute(t,o),n_.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+t_.distanceTo(n_);e.setAttribute("lineDistance",new ii(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uu=class extends Ao{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qa=class extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},i_=new lt,_m=new Os,ff=new mi,df=new V,cu=class extends ln{constructor(e=new ri,t=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,o=this.matrixWorld,a=e.params.Points.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ff.copy(i.boundingSphere),ff.applyMatrix4(o),ff.radius+=a,e.ray.intersectsSphere(ff)===!1)return;i_.copy(o).invert(),_m.copy(e.ray).applyMatrix4(i_);let f=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=i.index,g=i.attributes.position;if(h!==null){let v=Math.max(0,u.start),_=Math.min(h.count,u.start+u.count);for(let S=v,T=_;S<T;S++){let x=h.getX(S);df.fromBufferAttribute(g,x),r_(df,x,d,o,e,t,this)}}else{let v=Math.max(0,u.start),_=Math.min(g.count,u.start+u.count);for(let S=v,T=_;S<T;S++)df.fromBufferAttribute(g,S),r_(df,S,d,o,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){let f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}};function r_(s,e,t,i,o,a,u){let f=_m.distanceSqToPoint(s);if(f<t){let d=new V;_m.closestPointToPoint(s,d),d.applyMatrix4(i);let h=o.ray.origin.distanceTo(d);if(h<o.near||h>o.far)return;a.push({distance:h,distanceToRay:Math.sqrt(f),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}var fu=class extends En{constructor(e,t,i,o,a,u,f,d,h){super(e,t,i,o,a,u,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends En{constructor(e,t,i=ur,o,a,u,f=hn,d=hn,h,b=Cr,g=1){if(b!==Cr&&b!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let v={width:e,height:t,depth:g};super(v,o,a,u,f,d,b,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mf=class extends Bs{constructor(e,t=ur,i=Vs,o,a,u=hn,f=hn,d,h=Cr){let b={width:e,height:e,depth:1},g=[b,b,b,b,b,b];super(e,e,t,i,o,a,u,f,d,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},du=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var hu=class s extends ri{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};let a=e/2,u=t/2,f=Math.floor(i),d=Math.floor(o),h=f+1,b=d+1,g=e/f,v=t/d,_=[],S=[],T=[],x=[];for(let y=0;y<b;y++){let E=y*v-u;for(let C=0;C<h;C++){let I=C*g-a;S.push(I,-E,0),T.push(0,0,1),x.push(C/f),x.push(1-y/d)}}for(let y=0;y<d;y++)for(let E=0;E<f;E++){let C=E+h*y,I=E+h*(y+1),k=E+1+h*(y+1),L=E+1+h*y;_.push(C,I,L),_.push(I,k,L)}this.setIndex(_),this.setAttribute("position",new ii(S,3)),this.setAttribute("normal",new ii(T,3)),this.setAttribute("uv",new ii(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Tf=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Co=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xm,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bi=class extends Co{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ef=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Af=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hf(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function RT(s){function e(o,a){return s[o]-s[a]}let t=s.length,i=new Array(t);for(let o=0;o!==t;++o)i[o]=o;return i.sort(e),i}function s_(s,e,t){let i=s.length,o=new s.constructor(i);for(let a=0,u=0;u!==i;++a){let f=t[a]*e;for(let d=0;d!==e;++d)o[u++]=s[f+d]}return o}function q_(s,e,t,i){let o=1,a=s[0];for(;a!==void 0&&a[i]===void 0;)a=s[o++];if(a===void 0)return;let u=a[i];if(u!==void 0)if(Array.isArray(u))do u=a[i],u!==void 0&&(e.push(a.time),t.push(...u)),a=s[o++];while(a!==void 0);else if(u.toArray!==void 0)do u=a[i],u!==void 0&&(e.push(a.time),u.toArray(t,t.length)),a=s[o++];while(a!==void 0);else do u=a[i],u!==void 0&&(e.push(a.time),t.push(u)),a=s[o++];while(a!==void 0)}var ss=class{constructor(e,t,i,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,o=t[i],a=t[i-1];e:{t:{let u;n:{i:if(!(e<o)){for(let f=i+2;;){if(o===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===f)break;if(a=o,o=t[++i],e<o)break t}u=t.length;break n}if(!(e>=a)){let f=t[1];e<f&&(i=2,a=f);for(let d=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(o=a,a=t[--i-1],e>=a)break t}u=i,i=0;break n}break e}for(;i<u;){let f=i+u>>>1;e<t[f]?u=f:i=f+1}if(o=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,o)}return this.interpolate_(i,a,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,o=this.valueSize,a=e*o;for(let u=0;u!==o;++u)t[u]=i[a+u];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cf=class extends ss{constructor(e,t,i,o){super(e,t,i,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gm,endingEnd:gm}}intervalChanged_(e,t,i){let o=this.parameterPositions,a=e-2,u=e+1,f=o[a],d=o[u];if(f===void 0)switch(this.getSettings_().endingStart){case bm:a=e,f=2*t-i;break;case vm:a=o.length-2,f=t+o[a]-o[a+1];break;default:a=e,f=i}if(d===void 0)switch(this.getSettings_().endingEnd){case bm:u=e,d=2*i-t;break;case vm:u=1,d=i+o[1]-o[0];break;default:u=e-1,d=t}let h=(i-t)*.5,b=this.valueSize;this._weightPrev=h/(t-f),this._weightNext=h/(d-i),this._offsetPrev=a*b,this._offsetNext=u*b}interpolate_(e,t,i,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,b=this._offsetPrev,g=this._offsetNext,v=this._weightPrev,_=this._weightNext,S=(i-t)/(o-t),T=S*S,x=T*S,y=-v*x+2*v*T-v*S,E=(1+v)*x+(-1.5-2*v)*T+(-.5+v)*S+1,C=(-1-_)*x+(1.5+_)*T+.5*S,I=_*x-_*T;for(let k=0;k!==f;++k)a[k]=y*u[b+k]+E*u[h+k]+C*u[d+k]+I*u[g+k];return a}},Rf=class extends ss{constructor(e,t,i,o){super(e,t,i,o)}interpolate_(e,t,i,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=e*f,h=d-f,b=(i-t)/(o-t),g=1-b;for(let v=0;v!==f;++v)a[v]=u[h+v]*g+u[d+v]*b;return a}},If=class extends ss{constructor(e,t,i,o){super(e,t,i,o)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,i,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hf(t,this.TimeBufferType),this.values=hf(i,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hf(e.times,Array),values:hf(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(i.interpolation=o)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new If(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case pf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return pf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,o=t.length;i!==o;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,o=t.length;i!==o;++i)t[i]*=e}return this}trim(e,t){let i=this.times,o=i.length,a=0,u=o-1;for(;a!==o&&i[a]<e;)++a;for(;u!==-1&&i[u]>t;)--u;if(++u,a!==0||u!==o){a>=u&&(u=Math.max(u,1),a=u-1);let f=this.getValueSize();this.times=i.slice(a,u),this.values=this.values.slice(a*f,u*f)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,o=this.values,a=i.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let f=0;f!==a;f++){let d=i[f];if(typeof d=="number"&&isNaN(d)){Ke("KeyframeTrack: Time is not a valid number.",this,f,d),e=!1;break}if(u!==null&&u>d){Ke("KeyframeTrack: Out of order keys.",this,f,d,u),e=!1;break}u=d}if(o!==void 0&&VM(o))for(let f=0,d=o.length;f!==d;++f){let h=o[f];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,f,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),o=this.getInterpolation()===pf,a=e.length-1,u=1;for(let f=1;f<a;++f){let d=!1,h=e[f],b=e[f+1];if(h!==b&&(f!==1||h!==e[0]))if(o)d=!0;else{let g=f*i,v=g-i,_=g+i;for(let S=0;S!==i;++S){let T=t[g+S];if(T!==t[v+S]||T!==t[_+S]){d=!0;break}}}if(d){if(f!==u){e[u]=e[f];let g=f*i,v=u*i;for(let _=0;_!==i;++_)t[v+_]=t[g+_]}++u}}if(a>0){e[u]=e[a];for(let f=a*i,d=u*i,h=0;h!==i;++h)t[d+h]=t[f+h];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=t.slice(0,u*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,o=new i(this.name,e,t);return o.createInterpolant=this.createInterpolant,o}};vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Mo;var os=class extends vi{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=wo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var pu=class extends vi{constructor(e,t,i,o){super(e,t,i,o)}};pu.prototype.ValueTypeName="color";var Rr=class extends vi{constructor(e,t,i,o){super(e,t,i,o)}};Rr.prototype.ValueTypeName="number";var Pf=class extends ss{constructor(e,t,i,o){super(e,t,i,o)}interpolate_(e,t,i,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=(i-t)/(o-t),h=e*f;for(let b=h+f;h!==b;h+=4)Wi.slerpFlat(a,0,u,h-f,u,h,d);return a}},Ir=class extends vi{constructor(e,t,i,o){super(e,t,i,o)}InterpolantFactoryMethodLinear(e){return new Pf(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends vi{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=wo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends vi{constructor(e,t,i,o){super(e,t,i,o)}};Pr.prototype.ValueTypeName="vector";var mu=class{constructor(e="",t=-1,i=[],o=N_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=o,this.uuid=rr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,o=1/(e.fps||1);for(let u=0,f=i.length;u!==f;++u)t.push(PT(i[u]).scale(o));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,o={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,u=i.length;a!==u;++a)t.push(vi.toJSON(i[a]));return o}static CreateFromMorphTargetSequence(e,t,i,o){let a=t.length,u=[];for(let f=0;f<a;f++){let d=[],h=[];d.push((f+a-1)%a,f,(f+1)%a),h.push(0,1,0);let b=RT(d);d=s_(d,1,b),h=s_(h,1,b),!o&&d[0]===0&&(d.push(a),h.push(h[0])),u.push(new Rr(".morphTargetInfluences["+t[f].name+"]",d,h).scale(1/i))}return new this(e,-1,u)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let o=e;i=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<i.length;o++)if(i[o].name===t)return i[o];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let o={},a=/^([\w-]*?)([\d]+)$/;for(let f=0,d=e.length;f<d;f++){let h=e[f],b=h.name.match(a);if(b&&b.length>1){let g=b[1],v=o[g];v||(o[g]=v=[]),v.push(h)}}let u=[];for(let f in o)u.push(this.CreateFromMorphTargetSequence(f,o[f],t,i));return u}static parseAnimation(e,t){if(Ge("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ke("AnimationClip: No animation in JSONLoader data."),null;let i=function(g,v,_,S,T){if(_.length!==0){let x=[],y=[];q_(_,x,y,S),x.length!==0&&T.push(new g(v,x,y))}},o=[],a=e.name||"default",u=e.fps||30,f=e.blendMode,d=e.length||-1,h=e.hierarchy||[];for(let g=0;g<h.length;g++){let v=h[g].keys;if(!(!v||v.length===0))if(v[0].morphTargets){let _={},S;for(S=0;S<v.length;S++)if(v[S].morphTargets)for(let T=0;T<v[S].morphTargets.length;T++)_[v[S].morphTargets[T]]=-1;for(let T in _){let x=[],y=[];for(let E=0;E!==v[S].morphTargets.length;++E){let C=v[S];x.push(C.time),y.push(C.morphTarget===T?1:0)}o.push(new Rr(".morphTargetInfluence["+T+"]",x,y))}d=_.length*u}else{let _=".bones["+t[g].name+"]";i(Pr,_+".position",v,"pos",o),i(Ir,_+".quaternion",v,"rot",o),i(Pr,_+".scale",v,"scl",o)}}return o.length===0?null:new this(a,d,o,f)}resetDuration(){let e=this.tracks,t=0;for(let i=0,o=e.length;i!==o;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function IT(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rr;case"vector":case"vector2":case"vector3":case"vector4":return Pr;case"color":return pu;case"quaternion":return Ir;case"bool":case"boolean":return os;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function PT(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=IT(s.type);if(s.times===void 0){let t=[],i=[];q_(s.keys,t,i,"value"),s.times=t,s.values=i}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ar={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},kf=class{constructor(e,t,i){let o=this,a=!1,u=0,f=0,d,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(b){f++,a===!1&&o.onStart!==void 0&&o.onStart(b,u,f),a=!0},this.itemEnd=function(b){u++,o.onProgress!==void 0&&o.onProgress(b,u,f),u===f&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(b){o.onError!==void 0&&o.onError(b)},this.resolveURL=function(b){return d?d(b):b},this.setURLModifier=function(b){return d=b,this},this.addHandler=function(b,g){return h.push(b,g),this},this.removeHandler=function(b){let g=h.indexOf(b);return g!==-1&&h.splice(g,2),this},this.getHandler=function(b){for(let g=0,v=h.length;g<v;g+=2){let _=h[g],S=h[g+1];if(_.global&&(_.lastIndex=0),_.test(b))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},X_=new kf,kr=class{constructor(e){this.manager=e!==void 0?e:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(o,a){i.load(e,o,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},xm=class extends Error{constructor(e,t){super(e),this.response=t}},Xa=class extends kr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ar.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:i,onError:o});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:i,onError:o});let u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),f=this.mimeType,d=this.responseType;fetch(u).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let b=ts[e],g=h.body.getReader(),v=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),_=v?parseInt(v):0,S=_!==0,T=0,x=new ReadableStream({start(y){E();function E(){g.read().then(({done:C,value:I})=>{if(C)y.close();else{T+=I.byteLength;let k=new ProgressEvent("progress",{lengthComputable:S,loaded:T,total:_});for(let L=0,F=b.length;L<F;L++){let j=b[L];j.onProgress&&j.onProgress(k)}y.enqueue(I),E()}},C=>{y.error(C)})}}});return new Response(x)}else throw new xm(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(d){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(b=>new DOMParser().parseFromString(b,f));case"json":return h.json();default:if(f==="")return h.text();{let g=/charset="?([^;"\s]*)"?/i.exec(f),v=g&&g[1]?g[1].toLowerCase():void 0,_=new TextDecoder(v);return h.arrayBuffer().then(S=>_.decode(S))}}}).then(h=>{Ar.add(`file:${e}`,h);let b=ts[e];delete ts[e];for(let g=0,v=b.length;g<v;g++){let _=b[g];_.onLoad&&_.onLoad(h)}}).catch(h=>{let b=ts[e];if(b===void 0)throw this.manager.itemError(e),h;delete ts[e];for(let g=0,v=b.length;g<v;g++){let _=b[g];_.onError&&_.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pa=new WeakMap,Nf=class extends kr{constructor(e){super(e)}load(e,t,i,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,u=Ar.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(u),a.manager.itemEnd(e)},0);else{let g=Pa.get(u);g===void 0&&(g=[],Pa.set(u,g)),g.push({onLoad:t,onError:o})}return u}let f=La("img");function d(){b(),t&&t(this);let g=Pa.get(this)||[];for(let v=0;v<g.length;v++){let _=g[v];_.onLoad&&_.onLoad(this)}Pa.delete(this),a.manager.itemEnd(e)}function h(g){b(),o&&o(g),Ar.remove(`image:${e}`);let v=Pa.get(this)||[];for(let _=0;_<v.length;_++){let S=v[_];S.onError&&S.onError(g)}Pa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function b(){f.removeEventListener("load",d,!1),f.removeEventListener("error",h,!1)}return f.addEventListener("load",d,!1),f.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),Ar.add(`image:${e}`,f),a.manager.itemStart(e),f.src=e,f}};var gu=class extends kr{constructor(e){super(e)}load(e,t,i,o){let a=new En,u=new Nf(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(f){a.image=f,a.needsUpdate=!0,t!==void 0&&t(a)},i,o),a}},Ya=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var hm=new lt,o_=new V,a_=new V,bu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;o_.setFromMatrixPosition(e.matrixWorld),t.position.copy(o_),a_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(a_),t.updateMatrixWorld(),hm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hm,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sm=class extends bu{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=To*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||o!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=o,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vu=class extends Ya{constructor(e,t,i=0,o=Math.PI/3,a=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=o,this.penumbra=a,this.decay=u,this.map=null,this.shadow=new Sm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wm=class extends bu{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},yu=class extends Ya{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new wm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nr=class extends nu{constructor(e=-1,t=1,i=1,o=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=i-e,u=i+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,b=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,u=a+h*this.view.width,f-=b*this.view.offsetY,d=f-b*this.view.height}this.projectionMatrix.makeOrthographic(a,u,f,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mm=class extends bu{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_u=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Mm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var pm=new WeakMap,xu=class extends kr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,u=Ar.get(`image-bitmap:${e}`);if(u!==void 0){if(a.manager.itemStart(e),u.then){u.then(h=>{if(pm.has(u)===!0)o&&o(pm.get(u)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(h),a.manager.itemEnd(e),h});return}return setTimeout(function(){t&&t(u),a.manager.itemEnd(e)},0),u}let f={};f.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",f.headers=this.requestHeader,f.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let d=fetch(e,f).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(h){return Ar.add(`image-bitmap:${e}`,h),t&&t(h),a.manager.itemEnd(e),h}).catch(function(h){o&&o(h),pm.set(d,h),Ar.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ar.add(`image-bitmap:${e}`,d),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lf=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Su=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Qm="\\[\\]\\.:\\/",kT=new RegExp("["+Qm+"]","g"),Zm="[^"+Qm+"]",NT="[^"+Qm.replace("\\.","")+"]",LT=/((?:WC+[\/:])*)/.source.replace("WC",Zm),DT=/(WCOD+)?/.source.replace("WCOD",NT),FT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zm),zT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zm),OT=new RegExp("^"+LT+DT+FT+zT+"$"),UT=["material","materials","bones","map"],Tm=class{constructor(e,t,i){let o=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,o=this._bindings[i];o!==void 0&&o.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=i.length;o!==a;++o)i[o].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kT,"")}static parseTrackName(e){let t=OT.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=i.nodeName&&i.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=i.nodeName.substring(o+1);UT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,o),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let u=0;u<a.length;u++){let f=a[u];if(f.name===t||f.uuid===t)return f;let d=i(f.children);if(d)return d}return null},o=i(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let o=0,a=i.length;o!==a;++o)e[t++]=i[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let o=0,a=i.length;o!==a;++o)i[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let o=0,a=i.length;o!==a;++o)i[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let o=0,a=i.length;o!==a;++o)i[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,o=t.propertyName,a=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let b=0;b<e.length;b++)if(e[b].name===h){h=b;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let u=e[o];if(u===void 0){let h=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+o+" but it wasn't found.",e);return}let f=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?f=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(f=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=a}else u.fromArray!==void 0&&u.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(d=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=o;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][f]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Tm;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _I=new Float32Array(1);var l_=new lt,wu=class{constructor(e,t,i=0,o=1/0){this.ray=new Os(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l_),this}intersectObject(e,t=!0,i=[]){return Em(e,this,i,t),i.sort(u_),i}intersectObjects(e,t=!0,i=[]){for(let o=0,a=e.length;o<a;o++)Em(e[o],this,i,t);return i.sort(u_),i}};function u_(s,e){return s.distance-e.distance}function Em(s,e,t,i){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){let a=s.children;for(let u=0,f=a.length;u<f;u++)Em(a[u],e,t,!0)}}function eg(s,e,t,i){let o=BT(i);switch(t){case Wm:return s*e;case Yf:return s*e/o.components*o.byteLength;case Kf:return s*e/o.components*o.byteLength;case ko:return s*e*2/o.components*o.byteLength;case $f:return s*e*2/o.components*o.byteLength;case jm:return s*e*3/o.components*o.byteLength;case oi:return s*e*4/o.components*o.byteLength;case Jf:return s*e*4/o.components*o.byteLength;case Eu:case Au:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cu:case Ru:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zf:case td:return Math.max(s,16)*Math.max(e,8)/4;case Qf:case ed:return Math.max(s,8)*Math.max(e,8)/2;case nd:case id:case sd:case od:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case rd:case ad:case ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case dd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case pd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case md:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case gd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case vd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _d:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case wd:case Md:case Td:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ed:case Ad:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cd:case Rd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function BT(s){switch(s){case $n:case Bm:return{byteLength:1,components:1};case Ja:case Hm:case Dr:return{byteLength:2,components:1};case qf:case Xf:return{byteLength:2,components:4};case ur:case jf:case Li:return{byteLength:4,components:1};case Vm:case Gm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gx(){let s=null,e=!1,t=null,i=null;function o(a,u){t(a,u),i=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function VT(s){let e=new WeakMap;function t(f,d){let h=f.array,b=f.usage,g=h.byteLength,v=s.createBuffer();s.bindBuffer(d,v),s.bufferData(d,h,b),f.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=s.HALF_FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?_=s.HALF_FLOAT:_=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:g}}function i(f,d,h){let b=d.array,g=d.updateRanges;if(s.bindBuffer(h,f),g.length===0)s.bufferSubData(h,0,b);else{g.sort((_,S)=>_.start-S.start);let v=0;for(let _=1;_<g.length;_++){let S=g[v],T=g[_];T.start<=S.start+S.count+1?S.count=Math.max(S.count,T.start+T.count-S.start):(++v,g[v]=T)}g.length=v+1;for(let _=0,S=g.length;_<S;_++){let T=g[_];s.bufferSubData(h,T.start*b.BYTES_PER_ELEMENT,b,T.start,T.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);let d=e.get(f);d&&(s.deleteBuffer(d.buffer),e.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let b=e.get(f);(!b||b.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,f,d),h.version=f.version}}return{get:o,remove:a,update:u}}var GT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WT=`#ifdef USE_ALPHAHASH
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
#endif`,jT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KT=`#ifdef USE_AOMAP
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
#endif`,$T=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,JT=`#ifdef USE_BATCHING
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
#endif`,QT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nE=`#ifdef USE_IRIDESCENCE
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
#endif`,iE=`#ifdef USE_BUMPMAP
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
#endif`,rE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dE=`#define PI 3.141592653589793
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
} // validated`,hE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pE=`vec3 transformedNormal = objectNormal;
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
#endif`,mE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yE="gl_FragColor = linearToOutputTexel( gl_FragColor );",_E=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xE=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wE=`#ifdef USE_ENVMAP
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
#endif`,ME=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TE=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,AE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IE=`#ifdef USE_GRADIENTMAP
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
}`,PE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LE=`uniform bool receiveShadow;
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
#endif`,DE=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,FE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,HE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,VE=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,GE=`#if defined( RE_IndirectDiffuse )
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
#endif`,WE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$E=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,QE=`#if defined( USE_POINTS_UV )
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
#endif`,ZE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rA=`#ifdef USE_MORPHTARGETS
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
#endif`,sA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fA=`#ifdef USE_NORMALMAP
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
#endif`,dA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_A=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,MA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,TA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AA=`float getShadowMask() {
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
}`,CA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RA=`#ifdef USE_SKINNING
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
#endif`,IA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PA=`#ifdef USE_SKINNING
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
#endif`,kA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FA=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zA=`#ifdef USE_TRANSMISSION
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
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,VA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GA=`uniform sampler2D t2D;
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`#include <common>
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
}`,KA=`#if DEPTH_PACKING == 3200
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
}`,$A=`#define DISTANCE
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
}`,JA=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 diffuse;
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
}`,r2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
}`,o2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,l2=`#define NORMAL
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
}`,u2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,f2=`#define PHONG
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
}`,d2=`#define STANDARD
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
}`,h2=`#define STANDARD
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
}`,p2=`#define TOON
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
}`,m2=`#define TOON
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
}`,g2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,v2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,_2=`uniform float rotation;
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
}`,x2=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:GT,alphahash_pars_fragment:WT,alphamap_fragment:jT,alphamap_pars_fragment:qT,alphatest_fragment:XT,alphatest_pars_fragment:YT,aomap_fragment:KT,aomap_pars_fragment:$T,batching_pars_vertex:JT,batching_vertex:QT,begin_vertex:ZT,beginnormal_vertex:eE,bsdfs:tE,iridescence_fragment:nE,bumpmap_pars_fragment:iE,clipping_planes_fragment:rE,clipping_planes_pars_fragment:sE,clipping_planes_pars_vertex:oE,clipping_planes_vertex:aE,color_fragment:lE,color_pars_fragment:uE,color_pars_vertex:cE,color_vertex:fE,common:dE,cube_uv_reflection_fragment:hE,defaultnormal_vertex:pE,displacementmap_pars_vertex:mE,displacementmap_vertex:gE,emissivemap_fragment:bE,emissivemap_pars_fragment:vE,colorspace_fragment:yE,colorspace_pars_fragment:_E,envmap_fragment:xE,envmap_common_pars_fragment:SE,envmap_pars_fragment:wE,envmap_pars_vertex:ME,envmap_physical_pars_fragment:DE,envmap_vertex:TE,fog_vertex:EE,fog_pars_vertex:AE,fog_fragment:CE,fog_pars_fragment:RE,gradientmap_pars_fragment:IE,lightmap_pars_fragment:PE,lights_lambert_fragment:kE,lights_lambert_pars_fragment:NE,lights_pars_begin:LE,lights_toon_fragment:FE,lights_toon_pars_fragment:zE,lights_phong_fragment:OE,lights_phong_pars_fragment:UE,lights_physical_fragment:BE,lights_physical_pars_fragment:HE,lights_fragment_begin:VE,lights_fragment_maps:GE,lights_fragment_end:WE,logdepthbuf_fragment:jE,logdepthbuf_pars_fragment:qE,logdepthbuf_pars_vertex:XE,logdepthbuf_vertex:YE,map_fragment:KE,map_pars_fragment:$E,map_particle_fragment:JE,map_particle_pars_fragment:QE,metalnessmap_fragment:ZE,metalnessmap_pars_fragment:eA,morphinstance_vertex:tA,morphcolor_vertex:nA,morphnormal_vertex:iA,morphtarget_pars_vertex:rA,morphtarget_vertex:sA,normal_fragment_begin:oA,normal_fragment_maps:aA,normal_pars_fragment:lA,normal_pars_vertex:uA,normal_vertex:cA,normalmap_pars_fragment:fA,clearcoat_normal_fragment_begin:dA,clearcoat_normal_fragment_maps:hA,clearcoat_pars_fragment:pA,iridescence_pars_fragment:mA,opaque_fragment:gA,packing:bA,premultiplied_alpha_fragment:vA,project_vertex:yA,dithering_fragment:_A,dithering_pars_fragment:xA,roughnessmap_fragment:SA,roughnessmap_pars_fragment:wA,shadowmap_pars_fragment:MA,shadowmap_pars_vertex:TA,shadowmap_vertex:EA,shadowmask_pars_fragment:AA,skinbase_vertex:CA,skinning_pars_vertex:RA,skinning_vertex:IA,skinnormal_vertex:PA,specularmap_fragment:kA,specularmap_pars_fragment:NA,tonemapping_fragment:LA,tonemapping_pars_fragment:DA,transmission_fragment:FA,transmission_pars_fragment:zA,uv_pars_fragment:OA,uv_pars_vertex:UA,uv_vertex:BA,worldpos_vertex:HA,background_vert:VA,background_frag:GA,backgroundCube_vert:WA,backgroundCube_frag:jA,cube_vert:qA,cube_frag:XA,depth_vert:YA,depth_frag:KA,distance_vert:$A,distance_frag:JA,equirect_vert:QA,equirect_frag:ZA,linedashed_vert:e2,linedashed_frag:t2,meshbasic_vert:n2,meshbasic_frag:i2,meshlambert_vert:r2,meshlambert_frag:s2,meshmatcap_vert:o2,meshmatcap_frag:a2,meshnormal_vert:l2,meshnormal_frag:u2,meshphong_vert:c2,meshphong_frag:f2,meshphysical_vert:d2,meshphysical_frag:h2,meshtoon_vert:p2,meshtoon_frag:m2,points_vert:g2,points_frag:b2,shadow_vert:v2,shadow_frag:y2,sprite_vert:_2,sprite_frag:x2},Ae={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},zr={basic:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Qn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Qn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Qn([Ae.points,Ae.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Qn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Qn([Ae.common,Ae.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Qn([Ae.sprite,Ae.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Qn([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Qn([Ae.lights,Ae.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};zr.physical={uniforms:Qn([zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var kd={r:0,b:0,g:0},Lo=new or,S2=new lt;function w2(s,e,t,i,o,a,u){let f=new $e(0),d=a===!0?0:1,h,b,g=null,v=0,_=null;function S(C){let I=C.isScene===!0?C.background:null;return I&&I.isTexture&&(I=(C.backgroundBlurriness>0?t:e).get(I)),I}function T(C){let I=!1,k=S(C);k===null?y(f,d):k&&k.isColor&&(y(k,1),I=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,u):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(s.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(C,I){let k=S(I);k&&(k.isCubeTexture||k.mapping===Tu)?(b===void 0&&(b=new Sn(new Oa(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:No(zr.backgroundCube.uniforms),vertexShader:zr.backgroundCube.vertexShader,fragmentShader:zr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(L,F,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(b)),Lo.copy(I.backgroundRotation),Lo.x*=-1,Lo.y*=-1,Lo.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Lo.y*=-1,Lo.z*=-1),b.material.uniforms.envMap.value=k,b.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,b.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(S2.makeRotationFromEuler(Lo)),b.material.toneMapped=mt.getTransfer(k.colorSpace)!==Vt,(g!==k||v!==k.version||_!==s.toneMapping)&&(b.material.needsUpdate=!0,g=k,v=k.version,_=s.toneMapping),b.layers.enableAll(),C.unshift(b,b.geometry,b.material,0,0,null)):k&&k.isTexture&&(h===void 0&&(h=new Sn(new hu(2,2),new Gn({name:"BackgroundMaterial",uniforms:No(zr.background.uniforms),vertexShader:zr.background.vertexShader,fragmentShader:zr.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=k,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.toneMapped=mt.getTransfer(k.colorSpace)!==Vt,k.matrixAutoUpdate===!0&&k.updateMatrix(),h.material.uniforms.uvTransform.value.copy(k.matrix),(g!==k||v!==k.version||_!==s.toneMapping)&&(h.material.needsUpdate=!0,g=k,v=k.version,_=s.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function y(C,I){C.getRGB(kd,Jm(s)),i.buffers.color.setClear(kd.r,kd.g,kd.b,I,u)}function E(){b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return f},setClearColor:function(C,I=1){f.set(C),d=I,y(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,y(f,d)},render:T,addToRenderList:x,dispose:E}}function M2(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=v(null),a=o,u=!1;function f(P,z,Q,q,re){let ne=!1,ie=g(q,Q,z);a!==ie&&(a=ie,h(a.object)),ne=_(P,q,Q,re),ne&&S(P,q,Q,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(ne||u)&&(u=!1,I(P,z,Q,q),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function d(){return s.createVertexArray()}function h(P){return s.bindVertexArray(P)}function b(P){return s.deleteVertexArray(P)}function g(P,z,Q){let q=Q.wireframe===!0,re=i[P.id];re===void 0&&(re={},i[P.id]=re);let ne=re[z.id];ne===void 0&&(ne={},re[z.id]=ne);let ie=ne[q];return ie===void 0&&(ie=v(d()),ne[q]=ie),ie}function v(P){let z=[],Q=[],q=[];for(let re=0;re<t;re++)z[re]=0,Q[re]=0,q[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Q,attributeDivisors:q,object:P,attributes:{},index:null}}function _(P,z,Q,q){let re=a.attributes,ne=z.attributes,ie=0,te=Q.getAttributes();for(let ce in te)if(te[ce].location>=0){let ve=re[ce],Ce=ne[ce];if(Ce===void 0&&(ce==="instanceMatrix"&&P.instanceMatrix&&(Ce=P.instanceMatrix),ce==="instanceColor"&&P.instanceColor&&(Ce=P.instanceColor)),ve===void 0||ve.attribute!==Ce||Ce&&ve.data!==Ce.data)return!0;ie++}return a.attributesNum!==ie||a.index!==q}function S(P,z,Q,q){let re={},ne=z.attributes,ie=0,te=Q.getAttributes();for(let ce in te)if(te[ce].location>=0){let ve=ne[ce];ve===void 0&&(ce==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),ce==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor));let Ce={};Ce.attribute=ve,ve&&ve.data&&(Ce.data=ve.data),re[ce]=Ce,ie++}a.attributes=re,a.attributesNum=ie,a.index=q}function T(){let P=a.newAttributes;for(let z=0,Q=P.length;z<Q;z++)P[z]=0}function x(P){y(P,0)}function y(P,z){let Q=a.newAttributes,q=a.enabledAttributes,re=a.attributeDivisors;Q[P]=1,q[P]===0&&(s.enableVertexAttribArray(P),q[P]=1),re[P]!==z&&(s.vertexAttribDivisor(P,z),re[P]=z)}function E(){let P=a.newAttributes,z=a.enabledAttributes;for(let Q=0,q=z.length;Q<q;Q++)z[Q]!==P[Q]&&(s.disableVertexAttribArray(Q),z[Q]=0)}function C(P,z,Q,q,re,ne,ie){ie===!0?s.vertexAttribIPointer(P,z,Q,re,ne):s.vertexAttribPointer(P,z,Q,q,re,ne)}function I(P,z,Q,q){T();let re=q.attributes,ne=Q.getAttributes(),ie=z.defaultAttributeValues;for(let te in ne){let ce=ne[te];if(ce.location>=0){let be=re[te];if(be===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),be!==void 0){let ve=be.normalized,Ce=be.itemSize,Ze=e.get(be);if(Ze===void 0)continue;let He=Ze.buffer,yt=Ze.type,kt=Ze.bytesPerElement,oe=yt===s.INT||yt===s.UNSIGNED_INT||be.gpuType===jf;if(be.isInterleavedBufferAttribute){let ue=be.data,Re=ue.stride,qe=be.offset;if(ue.isInstancedInterleavedBuffer){for(let Pe=0;Pe<ce.locationSize;Pe++)y(ce.location+Pe,ue.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Pe=0;Pe<ce.locationSize;Pe++)x(ce.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,He);for(let Pe=0;Pe<ce.locationSize;Pe++)C(ce.location+Pe,Ce/ce.locationSize,yt,ve,Re*kt,(qe+Ce/ce.locationSize*Pe)*kt,oe)}else{if(be.isInstancedBufferAttribute){for(let ue=0;ue<ce.locationSize;ue++)y(ce.location+ue,be.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ue=0;ue<ce.locationSize;ue++)x(ce.location+ue);s.bindBuffer(s.ARRAY_BUFFER,He);for(let ue=0;ue<ce.locationSize;ue++)C(ce.location+ue,Ce/ce.locationSize,yt,ve,Ce*kt,Ce/ce.locationSize*ue*kt,oe)}}else if(ie!==void 0){let ve=ie[te];if(ve!==void 0)switch(ve.length){case 2:s.vertexAttrib2fv(ce.location,ve);break;case 3:s.vertexAttrib3fv(ce.location,ve);break;case 4:s.vertexAttrib4fv(ce.location,ve);break;default:s.vertexAttrib1fv(ce.location,ve)}}}}E()}function k(){j();for(let P in i){let z=i[P];for(let Q in z){let q=z[Q];for(let re in q)b(q[re].object),delete q[re];delete z[Q]}delete i[P]}}function L(P){if(i[P.id]===void 0)return;let z=i[P.id];for(let Q in z){let q=z[Q];for(let re in q)b(q[re].object),delete q[re];delete z[Q]}delete i[P.id]}function F(P){for(let z in i){let Q=i[z];if(Q[P.id]===void 0)continue;let q=Q[P.id];for(let re in q)b(q[re].object),delete q[re];delete Q[P.id]}}function j(){A(),u=!0,a!==o&&(a=o,h(a.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:j,resetDefaultState:A,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfProgram:F,initAttributes:T,enableAttribute:x,disableUnusedAttributes:E}}function T2(s,e,t){let i;function o(h){i=h}function a(h,b){s.drawArrays(i,h,b),t.update(b,i,1)}function u(h,b,g){g!==0&&(s.drawArraysInstanced(i,h,b,g),t.update(b,i,g))}function f(h,b,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,b,0,g);let _=0;for(let S=0;S<g;S++)_+=b[S];t.update(_,i,1)}function d(h,b,g,v){if(g===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let S=0;S<h.length;S++)u(h[S],b[S],v[S]);else{_.multiDrawArraysInstancedWEBGL(i,h,0,b,0,v,0,g);let S=0;for(let T=0;T<g;T++)S+=b[T]*v[T];t.update(S,i,1)}}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function E2(s,e,t,i){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(F){return!(F!==oi&&i.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(F){let j=F===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==$n&&i.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Li&&!j)}function d(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",b=d(h);b!==h&&(Ge("WebGLRenderer:",h,"not supported, using",b,"instead."),h=b);let g=t.logarithmicDepthBuffer===!0,v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),I=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:S,maxTextureSize:T,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:I,maxSamples:k,samples:L}}function A2(s){let e=this,t=null,i=0,o=!1,a=!1,u=new Er,f=new ut,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){let _=g.length!==0||v||i!==0||o;return o=v,i=g.length,_},this.beginShadows=function(){a=!0,b(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,v){t=b(g,v,0)},this.setState=function(g,v,_){let S=g.clippingPlanes,T=g.clipIntersection,x=g.clipShadows,y=s.get(g);if(!o||S===null||S.length===0||a&&!x)a?b(null):h();else{let E=a?0:i,C=E*4,I=y.clippingState||null;d.value=I,I=b(S,v,C,_);for(let k=0;k!==C;++k)I[k]=t[k];y.clippingState=I,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function b(g,v,_,S){let T=g!==null?g.length:0,x=null;if(T!==0){if(x=d.value,S!==!0||x===null){let y=_+T*4,E=v.matrixWorldInverse;f.getNormalMatrix(E),(x===null||x.length<y)&&(x=new Float32Array(y));for(let C=0,I=_;C!==T;++C,I+=4)u.copy(g[C]).applyMatrix4(E,f),u.normal.toArray(x,I),x[I+3]=u.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}function C2(s){let e=new WeakMap;function t(u,f){return f===Vf?u.mapping=Vs:f===Gf&&(u.mapping=Io),u}function i(u){if(u&&u.isTexture){let f=u.mapping;if(f===Vf||f===Gf)if(e.has(u)){let d=e.get(u).texture;return t(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let h=new ru(d.height);return h.fromEquirectangularTexture(s,u),e.set(u,h),u.addEventListener("dispose",o),t(h.texture,u.mapping)}else return null}}return u}function o(u){let f=u.target;f.removeEventListener("dispose",o);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var Ws=4,Y_=[.125,.215,.35,.446,.526,.582],Fo=20,R2=256,Pu=new Nr,K_=new $e,tg=null,ng=0,ig=0,rg=!1,I2=new V,Ld=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,o=100,a={}){let{size:u=256,position:f=I2}=a;tg=this._renderer.getRenderTarget(),ng=this._renderer.getActiveCubeFace(),ig=this._renderer.getActiveMipmapLevel(),rg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,i,o,d,f),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tg,ng,ig),this._renderer.xr.enabled=rg,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tg=this._renderer.getRenderTarget(),ng=this._renderer.getActiveCubeFace(),ig=this._renderer.getActiveMipmapLevel(),rg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Dr,format:oi,colorSpace:Tn,depthBuffer:!1},o=$_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(e,t,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=P2(a)),this._blurMaterial=N2(a,e,t),this._ggxMaterial=k2(a,e,t)}return o}_compileMaterial(e){let t=new Sn(new ri,e);this._renderer.compile(t,Pu)}_sceneToCubeUV(e,t,i,o,a){let d=new fn(90,1,t,i),h=[1,-1,1,1,1,1],b=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,_=g.toneMapping;g.getClearColor(K_),g.toneMapping=Ni,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(o),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Sn(new Oa,new ar({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1})));let T=this._backgroundBox,x=T.material,y=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,y=!0):(x.color.copy(K_),y=!0);for(let C=0;C<6;C++){let I=C%3;I===0?(d.up.set(0,h[C],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+b[C],a.y,a.z)):I===1?(d.up.set(0,0,h[C]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+b[C],a.z)):(d.up.set(0,h[C],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+b[C]));let k=this._cubeSize;el(o,I*k,C>2?k:0,k,k),g.setRenderTarget(o),y&&g.render(T,d),g.render(e,d)}g.toneMapping=_,g.autoClear=v,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,o=e.mapping===Vs||e.mapping===Io;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J_());let a=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=a;let f=a.uniforms;f.envMap.value=e;let d=this._cubeSize;el(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(u,Pu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let o=this._lodMeshes.length;for(let a=1;a<o;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){let o=this._renderer,a=this._pingPongRenderTarget,u=this._ggxMaterial,f=this._lodMeshes[i];f.material=u;let d=u.uniforms,h=i/(this._lodMeshes.length-1),b=t/(this._lodMeshes.length-1),g=Math.sqrt(h*h-b*b),v=0+h*1.25,_=g*v,{_lodMax:S}=this,T=this._sizeLods[i],x=3*T*(i>S-Ws?i-S+Ws:0),y=4*(this._cubeSize-T);d.envMap.value=e.texture,d.roughness.value=_,d.mipInt.value=S-t,el(a,x,y,3*T,2*T),o.setRenderTarget(a),o.render(f,Pu),d.envMap.value=a.texture,d.roughness.value=0,d.mipInt.value=S-i,el(e,x,y,3*T,2*T),o.setRenderTarget(e),o.render(f,Pu)}_blur(e,t,i,o,a){let u=this._pingPongRenderTarget;this._halfBlur(e,u,t,i,o,"latitudinal",a),this._halfBlur(u,e,i,i,o,"longitudinal",a)}_halfBlur(e,t,i,o,a,u,f){let d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let b=3,g=this._lodMeshes[o];g.material=h;let v=h.uniforms,_=this._sizeLods[i]-1,S=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*Fo-1),T=a/S,x=isFinite(a)?1+Math.floor(b*T):Fo;x>Fo&&Ge(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Fo}`);let y=[],E=0;for(let F=0;F<Fo;++F){let j=F/T,A=Math.exp(-j*j/2);y.push(A),F===0?E+=A:F<x&&(E+=2*A)}for(let F=0;F<y.length;F++)y[F]=y[F]/E;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=y,v.latitudinal.value=u==="latitudinal",f&&(v.poleAxis.value=f);let{_lodMax:C}=this;v.dTheta.value=S,v.mipInt.value=C-i;let I=this._sizeLods[o],k=3*I*(o>C-Ws?o-C+Ws:0),L=4*(this._cubeSize-I);el(t,k,L,3*I,2*I),d.setRenderTarget(t),d.render(g,Pu)}};function P2(s){let e=[],t=[],i=[],o=s,a=s-Ws+1+Y_.length;for(let u=0;u<a;u++){let f=Math.pow(2,o);e.push(f);let d=1/f;u>s-Ws?d=Y_[u-s+Ws-1]:u===0&&(d=0),t.push(d);let h=1/(f-2),b=-h,g=1+h,v=[b,b,g,b,g,g,b,b,g,g,b,g],_=6,S=6,T=3,x=2,y=1,E=new Float32Array(T*S*_),C=new Float32Array(x*S*_),I=new Float32Array(y*S*_);for(let L=0;L<_;L++){let F=L%3*2/3-1,j=L>2?0:-1,A=[F,j,0,F+2/3,j,0,F+2/3,j+1,0,F,j,0,F+2/3,j+1,0,F,j+1,0];E.set(A,T*S*L),C.set(v,x*S*L);let P=[L,L,L,L,L,L];I.set(P,y*S*L)}let k=new ri;k.setAttribute("position",new xn(E,T)),k.setAttribute("uv",new xn(C,x)),k.setAttribute("faceIndex",new xn(I,y)),i.push(new Sn(k,null)),o>Ws&&o--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function $_(s,e,t){let i=new Pi(s,e,t);return i.texture.mapping=Tu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function el(s,e,t,i,o){s.viewport.set(e,t,i,o),s.scissor.set(e,t,i,o)}function k2(s,e,t){return new Gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dd(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function N2(s,e,t){let i=new Float32Array(Fo),o=new V(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Fo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function J_(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Q_(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function L2(s){let e=new WeakMap,t=null;function i(f){if(f&&f.isTexture){let d=f.mapping,h=d===Vf||d===Gf,b=d===Vs||d===Io;if(h||b){let g=e.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return t===null&&(t=new Ld(s)),g=h?t.fromEquirectangular(f,g):t.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return h&&_&&_.height>0||b&&_&&o(_)?(t===null&&(t=new Ld(s)),g=h?t.fromEquirectangular(f):t.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",a),g.texture):null}}}return f}function o(f){let d=0,h=6;for(let b=0;b<h;b++)f[b]!==void 0&&d++;return d===h}function a(f){let d=f.target;d.removeEventListener("dispose",a);let h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function D2(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let o=s.getExtension(i);return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let o=t(i);return o===null&&Fa("WebGLRenderer: "+i+" extension not supported."),o}}}function F2(s,e,t,i){let o={},a=new WeakMap;function u(g){let v=g.target;v.index!==null&&e.remove(v.index);for(let S in v.attributes)e.remove(v.attributes[S]);v.removeEventListener("dispose",u),delete o[v.id];let _=a.get(v);_&&(e.remove(_),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function f(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function d(g){let v=g.attributes;for(let _ in v)e.update(v[_],s.ARRAY_BUFFER)}function h(g){let v=[],_=g.index,S=g.attributes.position,T=0;if(_!==null){let E=_.array;T=_.version;for(let C=0,I=E.length;C<I;C+=3){let k=E[C+0],L=E[C+1],F=E[C+2];v.push(k,L,L,F,F,k)}}else if(S!==void 0){let E=S.array;T=S.version;for(let C=0,I=E.length/3-1;C<I;C+=3){let k=C+0,L=C+1,F=C+2;v.push(k,L,L,F,F,k)}}else return;let x=new(Km(v)?tu:eu)(v,1);x.version=T;let y=a.get(g);y&&e.remove(y),a.set(g,x)}function b(g){let v=a.get(g);if(v){let _=g.index;_!==null&&v.version<_.version&&h(g)}else h(g);return a.get(g)}return{get:f,update:d,getWireframeAttribute:b}}function z2(s,e,t){let i;function o(v){i=v}let a,u;function f(v){a=v.type,u=v.bytesPerElement}function d(v,_){s.drawElements(i,_,a,v*u),t.update(_,i,1)}function h(v,_,S){S!==0&&(s.drawElementsInstanced(i,_,a,v*u,S),t.update(_,i,S))}function b(v,_,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,v,0,S);let x=0;for(let y=0;y<S;y++)x+=_[y];t.update(x,i,1)}function g(v,_,S,T){if(S===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<v.length;y++)h(v[y]/u,_[y],T[y]);else{x.multiDrawElementsInstancedWEBGL(i,_,0,a,v,0,T,0,S);let y=0;for(let E=0;E<S;E++)y+=_[E]*T[E];t.update(y,i,1)}}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=b,this.renderMultiDrawInstances=g}function O2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(a/3);break;case s.LINES:t.lines+=f*(a/2);break;case s.LINE_STRIP:t.lines+=f*(a-1);break;case s.LINE_LOOP:t.lines+=f*a;break;case s.POINTS:t.points+=f*a;break;default:Ke("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function U2(s,e,t){let i=new WeakMap,o=new Jt;function a(u,f,d){let h=u.morphTargetInfluences,b=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=b!==void 0?b.length:0,v=i.get(f);if(v===void 0||v.count!==g){let A=function(){F.dispose(),i.delete(f),f.removeEventListener("dispose",A)};v!==void 0&&v.texture.dispose();let _=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,T=f.morphAttributes.color!==void 0,x=f.morphAttributes.position||[],y=f.morphAttributes.normal||[],E=f.morphAttributes.color||[],C=0;_===!0&&(C=1),S===!0&&(C=2),T===!0&&(C=3);let I=f.attributes.position.count*C,k=1;I>e.maxTextureSize&&(k=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let L=new Float32Array(I*k*4*g),F=new Zl(L,I,k,g);F.type=Li,F.needsUpdate=!0;let j=C*4;for(let P=0;P<g;P++){let z=x[P],Q=y[P],q=E[P],re=I*k*4*P;for(let ne=0;ne<z.count;ne++){let ie=ne*j;_===!0&&(o.fromBufferAttribute(z,ne),L[re+ie+0]=o.x,L[re+ie+1]=o.y,L[re+ie+2]=o.z,L[re+ie+3]=0),S===!0&&(o.fromBufferAttribute(Q,ne),L[re+ie+4]=o.x,L[re+ie+5]=o.y,L[re+ie+6]=o.z,L[re+ie+7]=0),T===!0&&(o.fromBufferAttribute(q,ne),L[re+ie+8]=o.x,L[re+ie+9]=o.y,L[re+ie+10]=o.z,L[re+ie+11]=q.itemSize===4?o.w:1)}}v={count:g,texture:F,size:new vt(I,k)},i.set(f,v),f.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let _=0;for(let T=0;T<h.length;T++)_+=h[T];let S=f.morphTargetsRelative?1:1-_;d.getUniforms().setValue(s,"morphTargetBaseInfluence",S),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:a}}function B2(s,e,t,i){let o=new WeakMap;function a(d){let h=i.render.frame,b=d.geometry,g=e.get(d,b);if(o.get(g)!==h&&(e.update(g),o.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),o.get(d)!==h&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){let v=d.skeleton;o.get(v)!==h&&(v.update(),o.set(v,h))}return g}function u(){o=new WeakMap}function f(d){let h=d.target;h.removeEventListener("dispose",f),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:u}}var H2={[Nm]:"LINEAR_TONE_MAPPING",[Lm]:"REINHARD_TONE_MAPPING",[Dm]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[zm]:"AGX_TONE_MAPPING",[Om]:"NEUTRAL_TONE_MAPPING",[Fm]:"CUSTOM_TONE_MAPPING"};function V2(s,e,t,i,o){let a=new Pi(e,t,{type:s,depthBuffer:i,stencilBuffer:o}),u=new Pi(e,t,{type:Dr,depthBuffer:!1,stencilBuffer:!1}),f=new ri;f.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ii([0,2,0,0,2,0],2));let d=new Tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Sn(f,d),b=new Nr(-1,1,1,-1,0,1),g=null,v=null,_=!1,S,T=null,x=[],y=!1;this.setSize=function(E,C){a.setSize(E,C),u.setSize(E,C);for(let I=0;I<x.length;I++){let k=x[I];k.setSize&&k.setSize(E,C)}},this.setEffects=function(E){x=E,y=x.length>0&&x[0].isRenderPass===!0;let C=a.width,I=a.height;for(let k=0;k<x.length;k++){let L=x[k];L.setSize&&L.setSize(C,I)}},this.begin=function(E,C){if(_||E.toneMapping===Ni&&x.length===0)return!1;if(T=C,C!==null){let I=C.width,k=C.height;(a.width!==I||a.height!==k)&&this.setSize(I,k)}return y===!1&&E.setRenderTarget(a),S=E.toneMapping,E.toneMapping=Ni,!0},this.hasRenderPass=function(){return y},this.end=function(E,C){E.toneMapping=S,_=!0;let I=a,k=u;for(let L=0;L<x.length;L++){let F=x[L];if(F.enabled!==!1&&(F.render(E,k,I,C),F.needsSwap!==!1)){let j=I;I=k,k=j}}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,d.defines={},mt.getTransfer(g)===Vt&&(d.defines.SRGB_TRANSFER="");let L=H2[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(T),E.render(h,b),T=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),u.dispose(),f.dispose(),d.dispose()}}var bx=new En,ag=new Bs(1,1),vx=new Zl,yx=new _f,_x=new iu,Z_=[],ex=[],tx=new Float32Array(16),nx=new Float32Array(9),ix=new Float32Array(4);function il(s,e,t){let i=s[0];if(i<=0||i>0)return s;let o=e*t,a=Z_[o];if(a===void 0&&(a=new Float32Array(o),Z_[o]=a),e!==0){i.toArray(a,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(a,f)}return a}function An(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Cn(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Fd(s,e){let t=ex[e];t===void 0&&(t=new Int32Array(e),ex[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function G2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function W2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;s.uniform2fv(this.addr,e),Cn(t,e)}}function j2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;s.uniform3fv(this.addr,e),Cn(t,e)}}function q2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;s.uniform4fv(this.addr,e),Cn(t,e)}}function X2(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;ix.set(i),s.uniformMatrix2fv(this.addr,!1,ix),Cn(t,i)}}function Y2(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;nx.set(i),s.uniformMatrix3fv(this.addr,!1,nx),Cn(t,i)}}function K2(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;tx.set(i),s.uniformMatrix4fv(this.addr,!1,tx),Cn(t,i)}}function $2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function J2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;s.uniform2iv(this.addr,e),Cn(t,e)}}function Q2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;s.uniform3iv(this.addr,e),Cn(t,e)}}function Z2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;s.uniform4iv(this.addr,e),Cn(t,e)}}function eC(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function tC(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;s.uniform2uiv(this.addr,e),Cn(t,e)}}function nC(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;s.uniform3uiv(this.addr,e),Cn(t,e)}}function iC(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;s.uniform4uiv(this.addr,e),Cn(t,e)}}function rC(s,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_2D_SHADOW?(ag.compareFunction=t.isReversedDepthBuffer()?Pd:Id,a=ag):a=bx,t.setTexture2D(e||a,o)}function sC(s,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||yx,o)}function oC(s,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||_x,o)}function aC(s,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||vx,o)}function lC(s){switch(s){case 5126:return G2;case 35664:return W2;case 35665:return j2;case 35666:return q2;case 35674:return X2;case 35675:return Y2;case 35676:return K2;case 5124:case 35670:return $2;case 35667:case 35671:return J2;case 35668:case 35672:return Q2;case 35669:case 35673:return Z2;case 5125:return eC;case 36294:return tC;case 36295:return nC;case 36296:return iC;case 35678:case 36198:case 36298:case 36306:case 35682:return rC;case 35679:case 36299:case 36307:return sC;case 35680:case 36300:case 36308:case 36293:return oC;case 36289:case 36303:case 36311:case 36292:return aC}}function uC(s,e){s.uniform1fv(this.addr,e)}function cC(s,e){let t=il(e,this.size,2);s.uniform2fv(this.addr,t)}function fC(s,e){let t=il(e,this.size,3);s.uniform3fv(this.addr,t)}function dC(s,e){let t=il(e,this.size,4);s.uniform4fv(this.addr,t)}function hC(s,e){let t=il(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function pC(s,e){let t=il(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function mC(s,e){let t=il(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function gC(s,e){s.uniform1iv(this.addr,e)}function bC(s,e){s.uniform2iv(this.addr,e)}function vC(s,e){s.uniform3iv(this.addr,e)}function yC(s,e){s.uniform4iv(this.addr,e)}function _C(s,e){s.uniform1uiv(this.addr,e)}function xC(s,e){s.uniform2uiv(this.addr,e)}function SC(s,e){s.uniform3uiv(this.addr,e)}function wC(s,e){s.uniform4uiv(this.addr,e)}function MC(s,e,t){let i=this.cache,o=e.length,a=Fd(t,o);An(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));let u;this.type===s.SAMPLER_2D_SHADOW?u=ag:u=bx;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,a[f])}function TC(s,e,t){let i=this.cache,o=e.length,a=Fd(t,o);An(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||yx,a[u])}function EC(s,e,t){let i=this.cache,o=e.length,a=Fd(t,o);An(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||_x,a[u])}function AC(s,e,t){let i=this.cache,o=e.length,a=Fd(t,o);An(i,a)||(s.uniform1iv(this.addr,a),Cn(i,a));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||vx,a[u])}function CC(s){switch(s){case 5126:return uC;case 35664:return cC;case 35665:return fC;case 35666:return dC;case 35674:return hC;case 35675:return pC;case 35676:return mC;case 5124:case 35670:return gC;case 35667:case 35671:return bC;case 35668:case 35672:return vC;case 35669:case 35673:return yC;case 5125:return _C;case 36294:return xC;case 36295:return SC;case 36296:return wC;case 35678:case 36198:case 36298:case 36306:case 35682:return MC;case 35679:case 36299:case 36307:return TC;case 35680:case 36300:case 36308:case 36293:return EC;case 36289:case 36303:case 36311:case 36292:return AC}}var lg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lC(t.type)}},ug=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CC(t.type)}},cg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let o=this.seq;for(let a=0,u=o.length;a!==u;++a){let f=o[a];f.setValue(e,t[f.id],i)}}},sg=/(\w+)(\])?(\[|\.)?/g;function rx(s,e){s.seq.push(e),s.map[e.id]=e}function RC(s,e,t){let i=s.name,o=i.length;for(sg.lastIndex=0;;){let a=sg.exec(i),u=sg.lastIndex,f=a[1],d=a[2]==="]",h=a[3];if(d&&(f=f|0),h===void 0||h==="["&&u+2===o){rx(t,h===void 0?new lg(f,s,e):new ug(f,s,e));break}else{let g=t.map[f];g===void 0&&(g=new cg(f),rx(t,g)),t=g}}}var tl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){let f=e.getActiveUniform(t,u),d=e.getUniformLocation(t,f.name);RC(f,d,this)}let o=[],a=[];for(let u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):a.push(u);o.length>0&&(this.seq=o.concat(a))}setValue(e,t,i,o){let a=this.map[t];a!==void 0&&a.setValue(e,i,o)}setOptional(e,t,i){let o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let a=0,u=t.length;a!==u;++a){let f=t[a],d=i[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){let i=[];for(let o=0,a=e.length;o!==a;++o){let u=e[o];u.id in t&&i.push(u)}return i}};function sx(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var IC=37297,PC=0;function kC(s,e){let t=s.split(`
`),i=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=o;u<a;u++){let f=u+1;i.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return i.join(`
`)}var ox=new ut;function NC(s){mt._getMatrix(ox,mt.workingColorSpace,s);let e=`mat3( ${ox.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case $l:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ax(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let u=/ERROR: 0:(\d+)/.exec(a);if(u){let f=parseInt(u[1]);return t.toUpperCase()+`

`+a+`

`+kC(s.getShaderSource(e),f)}else return a}function LC(s,e){let t=NC(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var DC={[Nm]:"Linear",[Lm]:"Reinhard",[Dm]:"Cineon",[Mu]:"ACESFilmic",[zm]:"AgX",[Om]:"Neutral",[Fm]:"Custom"};function FC(s,e){let t=DC[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nd=new V;function zC(){mt.getLuminanceCoefficients(Nd);let s=Nd.x.toFixed(4),e=Nd.y.toFixed(4),t=Nd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OC(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nu).join(`
`)}function UC(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BC(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){let a=s.getActiveAttrib(e,o),u=a.name,f=1;a.type===s.FLOAT_MAT2&&(f=2),a.type===s.FLOAT_MAT3&&(f=3),a.type===s.FLOAT_MAT4&&(f=4),t[u]={type:a.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function Nu(s){return s!==""}function lx(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ux(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HC=/^[ \t]*#include +<([\w\d./]+)>/gm;function fg(s){return s.replace(HC,GC)}var VC=new Map;function GC(s,e){let t=dt[e];if(t===void 0){let i=VC.get(e);if(i!==void 0)t=dt[i],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fg(t)}var WC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cx(s){return s.replace(WC,jC)}function jC(s,e,t,i){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function fx(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qC={[Ro]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function XC(s){return qC[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YC={[Vs]:"ENVMAP_TYPE_CUBE",[Io]:"ENVMAP_TYPE_CUBE",[Tu]:"ENVMAP_TYPE_CUBE_UV"};function KC(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":YC[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var $C={[Io]:"ENVMAP_MODE_REFRACTION"};function JC(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$C[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QC={[km]:"ENVMAP_BLENDING_MULTIPLY",[I_]:"ENVMAP_BLENDING_MIX",[P_]:"ENVMAP_BLENDING_ADD"};function ZC(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":QC[s.combine]||"ENVMAP_BLENDING_NONE"}function eR(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function tR(s,e,t,i){let o=s.getContext(),a=t.defines,u=t.vertexShader,f=t.fragmentShader,d=XC(t),h=KC(t),b=JC(t),g=ZC(t),v=eR(t),_=OC(t),S=UC(a),T=o.createProgram(),x,y,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Nu).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Nu).join(`
`),y.length>0&&(y+=`
`)):(x=[fx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nu).join(`
`),y=[fx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+b:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?FC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,LC("linearToOutputTexel",t.outputColorSpace),zC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nu).join(`
`)),u=fg(u),u=lx(u,t),u=ux(u,t),f=fg(f),f=lx(f,t),f=ux(f,t),u=cx(u),f=cx(f),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,x=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===Ym?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ym?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let C=E+x+u,I=E+y+f,k=sx(o,o.VERTEX_SHADER,C),L=sx(o,o.FRAGMENT_SHADER,I);o.attachShader(T,k),o.attachShader(T,L),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function F(z){if(s.debug.checkShaderErrors){let Q=o.getProgramInfoLog(T)||"",q=o.getShaderInfoLog(k)||"",re=o.getShaderInfoLog(L)||"",ne=Q.trim(),ie=q.trim(),te=re.trim(),ce=!0,be=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(ce=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,k,L);else{let ve=ax(o,k,"vertex"),Ce=ax(o,L,"fragment");Ke("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ne+`
`+ve+`
`+Ce)}else ne!==""?Ge("WebGLProgram: Program Info Log:",ne):(ie===""||te==="")&&(be=!1);be&&(z.diagnostics={runnable:ce,programLog:ne,vertexShader:{log:ie,prefix:x},fragmentShader:{log:te,prefix:y}})}o.deleteShader(k),o.deleteShader(L),j=new tl(o,T),A=BC(o,T)}let j;this.getUniforms=function(){return j===void 0&&F(this),j};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=o.getProgramParameter(T,IC)),P},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PC++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=k,this.fragmentShader=L,this}var nR=0,dg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(i),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hg(e),t.set(e,i)),i}},hg=class{constructor(e){this.id=nR++,this.code=e,this.usedTimes=0}};function iR(s,e,t,i,o,a,u){let f=new rs,d=new dg,h=new Set,b=[],g=new Map,v=o.logarithmicDepthBuffer,_=o.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(A){return h.add(A),A===0?"uv":`uv${A}`}function x(A,P,z,Q,q){let re=Q.fog,ne=q.geometry,ie=A.isMeshStandardMaterial?Q.environment:null,te=(A.isMeshStandardMaterial?t:e).get(A.envMap||ie),ce=te&&te.mapping===Tu?te.image.height:null,be=S[A.type];A.precision!==null&&(_=o.getMaxPrecision(A.precision),_!==A.precision&&Ge("WebGLProgram.getParameters:",A.precision,"not supported, using",_,"instead."));let ve=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ce=ve!==void 0?ve.length:0,Ze=0;ne.morphAttributes.position!==void 0&&(Ze=1),ne.morphAttributes.normal!==void 0&&(Ze=2),ne.morphAttributes.color!==void 0&&(Ze=3);let He,yt,kt,oe;if(be){let It=zr[be];He=It.vertexShader,yt=It.fragmentShader}else He=A.vertexShader,yt=A.fragmentShader,d.update(A),kt=d.getVertexShaderID(A),oe=d.getFragmentShaderID(A);let ue=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),qe=q.isInstancedMesh===!0,Pe=q.isBatchedMesh===!0,ct=!!A.map,Qt=!!A.matcap,tt=!!te,Tt=!!A.aoMap,gt=!!A.lightMap,Je=!!A.bumpMap,Ot=!!A.normalMap,O=!!A.displacementMap,Ct=!!A.emissiveMap,ft=!!A.metalnessMap,ht=!!A.roughnessMap,De=A.anisotropy>0,N=A.clearcoat>0,w=A.dispersion>0,B=A.iridescence>0,se=A.sheen>0,W=A.transmission>0,K=De&&!!A.anisotropyMap,Fe=N&&!!A.clearcoatMap,ge=N&&!!A.clearcoatNormalMap,ze=N&&!!A.clearcoatRoughnessMap,je=B&&!!A.iridescenceMap,de=B&&!!A.iridescenceThicknessMap,ye=se&&!!A.sheenColorMap,Ee=se&&!!A.sheenRoughnessMap,Ne=!!A.specularMap,_e=!!A.specularColorMap,rt=!!A.specularIntensityMap,U=W&&!!A.transmissionMap,Te=W&&!!A.thicknessMap,pe=!!A.gradientMap,Ie=!!A.alphaMap,fe=A.alphaTest>0,le=!!A.alphaHash,xe=!!A.extensions,et=Ni;A.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(et=s.toneMapping);let Bt={shaderID:be,shaderType:A.type,shaderName:A.name,vertexShader:He,fragmentShader:yt,defines:A.defines,customVertexShaderID:kt,customFragmentShaderID:oe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:_,batching:Pe,batchingColor:Pe&&q._colorsTexture!==null,instancing:qe,instancingColor:qe&&q.instanceColor!==null,instancingMorph:qe&&q.morphTexture!==null,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Tn,alphaToCoverage:!!A.alphaToCoverage,map:ct,matcap:Qt,envMap:tt,envMapMode:tt&&te.mapping,envMapCubeUVHeight:ce,aoMap:Tt,lightMap:gt,bumpMap:Je,normalMap:Ot,displacementMap:O,emissiveMap:Ct,normalMapObjectSpace:Ot&&A.normalMapType===D_,normalMapTangentSpace:Ot&&A.normalMapType===Xm,metalnessMap:ft,roughnessMap:ht,anisotropy:De,anisotropyMap:K,clearcoat:N,clearcoatMap:Fe,clearcoatNormalMap:ge,clearcoatRoughnessMap:ze,dispersion:w,iridescence:B,iridescenceMap:je,iridescenceThicknessMap:de,sheen:se,sheenColorMap:ye,sheenRoughnessMap:Ee,specularMap:Ne,specularColorMap:_e,specularIntensityMap:rt,transmission:W,transmissionMap:U,thicknessMap:Te,gradientMap:pe,opaque:A.transparent===!1&&A.blending===xo&&A.alphaToCoverage===!1,alphaMap:Ie,alphaTest:fe,alphaHash:le,combine:A.combine,mapUv:ct&&T(A.map.channel),aoMapUv:Tt&&T(A.aoMap.channel),lightMapUv:gt&&T(A.lightMap.channel),bumpMapUv:Je&&T(A.bumpMap.channel),normalMapUv:Ot&&T(A.normalMap.channel),displacementMapUv:O&&T(A.displacementMap.channel),emissiveMapUv:Ct&&T(A.emissiveMap.channel),metalnessMapUv:ft&&T(A.metalnessMap.channel),roughnessMapUv:ht&&T(A.roughnessMap.channel),anisotropyMapUv:K&&T(A.anisotropyMap.channel),clearcoatMapUv:Fe&&T(A.clearcoatMap.channel),clearcoatNormalMapUv:ge&&T(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&T(A.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&T(A.iridescenceMap.channel),iridescenceThicknessMapUv:de&&T(A.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&T(A.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&T(A.sheenRoughnessMap.channel),specularMapUv:Ne&&T(A.specularMap.channel),specularColorMapUv:_e&&T(A.specularColorMap.channel),specularIntensityMapUv:rt&&T(A.specularIntensityMap.channel),transmissionMapUv:U&&T(A.transmissionMap.channel),thicknessMapUv:Te&&T(A.thicknessMap.channel),alphaMapUv:Ie&&T(A.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Ot||De),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ne.attributes.uv&&(ct||Ie),fog:!!re,useFog:A.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Re,skinning:q.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Ze,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:ct&&A.map.isVideoTexture===!0&&mt.getTransfer(A.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ct&&A.emissiveMap.isVideoTexture===!0&&mt.getTransfer(A.emissiveMap.colorSpace)===Vt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ji,flipSided:A.side===si,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:xe&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&A.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Bt.vertexUv1s=h.has(1),Bt.vertexUv2s=h.has(2),Bt.vertexUv3s=h.has(3),h.clear(),Bt}function y(A){let P=[];if(A.shaderID?P.push(A.shaderID):(P.push(A.customVertexShaderID),P.push(A.customFragmentShaderID)),A.defines!==void 0)for(let z in A.defines)P.push(z),P.push(A.defines[z]);return A.isRawShaderMaterial===!1&&(E(P,A),C(P,A),P.push(s.outputColorSpace)),P.push(A.customProgramCacheKey),P.join()}function E(A,P){A.push(P.precision),A.push(P.outputColorSpace),A.push(P.envMapMode),A.push(P.envMapCubeUVHeight),A.push(P.mapUv),A.push(P.alphaMapUv),A.push(P.lightMapUv),A.push(P.aoMapUv),A.push(P.bumpMapUv),A.push(P.normalMapUv),A.push(P.displacementMapUv),A.push(P.emissiveMapUv),A.push(P.metalnessMapUv),A.push(P.roughnessMapUv),A.push(P.anisotropyMapUv),A.push(P.clearcoatMapUv),A.push(P.clearcoatNormalMapUv),A.push(P.clearcoatRoughnessMapUv),A.push(P.iridescenceMapUv),A.push(P.iridescenceThicknessMapUv),A.push(P.sheenColorMapUv),A.push(P.sheenRoughnessMapUv),A.push(P.specularMapUv),A.push(P.specularColorMapUv),A.push(P.specularIntensityMapUv),A.push(P.transmissionMapUv),A.push(P.thicknessMapUv),A.push(P.combine),A.push(P.fogExp2),A.push(P.sizeAttenuation),A.push(P.morphTargetsCount),A.push(P.morphAttributeCount),A.push(P.numDirLights),A.push(P.numPointLights),A.push(P.numSpotLights),A.push(P.numSpotLightMaps),A.push(P.numHemiLights),A.push(P.numRectAreaLights),A.push(P.numDirLightShadows),A.push(P.numPointLightShadows),A.push(P.numSpotLightShadows),A.push(P.numSpotLightShadowsWithMaps),A.push(P.numLightProbes),A.push(P.shadowMapType),A.push(P.toneMapping),A.push(P.numClippingPlanes),A.push(P.numClipIntersection),A.push(P.depthPacking)}function C(A,P){f.disableAll(),P.instancing&&f.enable(0),P.instancingColor&&f.enable(1),P.instancingMorph&&f.enable(2),P.matcap&&f.enable(3),P.envMap&&f.enable(4),P.normalMapObjectSpace&&f.enable(5),P.normalMapTangentSpace&&f.enable(6),P.clearcoat&&f.enable(7),P.iridescence&&f.enable(8),P.alphaTest&&f.enable(9),P.vertexColors&&f.enable(10),P.vertexAlphas&&f.enable(11),P.vertexUv1s&&f.enable(12),P.vertexUv2s&&f.enable(13),P.vertexUv3s&&f.enable(14),P.vertexTangents&&f.enable(15),P.anisotropy&&f.enable(16),P.alphaHash&&f.enable(17),P.batching&&f.enable(18),P.dispersion&&f.enable(19),P.batchingColor&&f.enable(20),P.gradientMap&&f.enable(21),A.push(f.mask),f.disableAll(),P.fog&&f.enable(0),P.useFog&&f.enable(1),P.flatShading&&f.enable(2),P.logarithmicDepthBuffer&&f.enable(3),P.reversedDepthBuffer&&f.enable(4),P.skinning&&f.enable(5),P.morphTargets&&f.enable(6),P.morphNormals&&f.enable(7),P.morphColors&&f.enable(8),P.premultipliedAlpha&&f.enable(9),P.shadowMapEnabled&&f.enable(10),P.doubleSided&&f.enable(11),P.flipSided&&f.enable(12),P.useDepthPacking&&f.enable(13),P.dithering&&f.enable(14),P.transmission&&f.enable(15),P.sheen&&f.enable(16),P.opaque&&f.enable(17),P.pointsUvs&&f.enable(18),P.decodeVideoTexture&&f.enable(19),P.decodeVideoTextureEmissive&&f.enable(20),P.alphaToCoverage&&f.enable(21),A.push(f.mask)}function I(A){let P=S[A.type],z;if(P){let Q=zr[P];z=j_.clone(Q.uniforms)}else z=A.uniforms;return z}function k(A,P){let z=g.get(P);return z!==void 0?++z.usedTimes:(z=new tR(s,P,A,a),b.push(z),g.set(P,z)),z}function L(A){if(--A.usedTimes===0){let P=b.indexOf(A);b[P]=b[b.length-1],b.pop(),g.delete(A.cacheKey),A.destroy()}}function F(A){d.remove(A)}function j(){d.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:I,acquireProgram:k,releaseProgram:L,releaseShaderCache:F,programs:b,dispose:j}}function rR(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function i(u){s.delete(u)}function o(u,f,d){s.get(u)[f]=d}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:a}}function sR(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function dx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function hx(){let s=[],e=0,t=[],i=[],o=[];function a(){e=0,t.length=0,i.length=0,o.length=0}function u(g,v,_,S,T,x){let y=s[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:_,groupOrder:S,renderOrder:g.renderOrder,z:T,group:x},s[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=_,y.groupOrder=S,y.renderOrder=g.renderOrder,y.z=T,y.group=x),e++,y}function f(g,v,_,S,T,x){let y=u(g,v,_,S,T,x);_.transmission>0?i.push(y):_.transparent===!0?o.push(y):t.push(y)}function d(g,v,_,S,T,x){let y=u(g,v,_,S,T,x);_.transmission>0?i.unshift(y):_.transparent===!0?o.unshift(y):t.unshift(y)}function h(g,v){t.length>1&&t.sort(g||sR),i.length>1&&i.sort(v||dx),o.length>1&&o.sort(v||dx)}function b(){for(let g=e,v=s.length;g<v;g++){let _=s[g];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:o,init:a,push:f,unshift:d,finish:b,sort:h}}function oR(){let s=new WeakMap;function e(i,o){let a=s.get(i),u;return a===void 0?(u=new hx,s.set(i,[u])):o>=a.length?(u=new hx,a.push(u)):u=a[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function aR(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new $e};break;case"SpotLight":t={position:new V,direction:new V,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function lR(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var uR=0;function cR(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fR(s){let e=new aR,t=lR(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new V);let o=new V,a=new lt,u=new lt;function f(h){let b=0,g=0,v=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let _=0,S=0,T=0,x=0,y=0,E=0,C=0,I=0,k=0,L=0,F=0;h.sort(cR);for(let A=0,P=h.length;A<P;A++){let z=h[A],Q=z.color,q=z.intensity,re=z.distance,ne=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ko?ne=z.shadow.map.texture:ne=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)b+=Q.r*q,g+=Q.g*q,v+=Q.b*q;else if(z.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(z.sh.coefficients[ie],q);F++}else if(z.isDirectionalLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let te=z.shadow,ce=t.get(z);ce.shadowIntensity=te.intensity,ce.shadowBias=te.bias,ce.shadowNormalBias=te.normalBias,ce.shadowRadius=te.radius,ce.shadowMapSize=te.mapSize,i.directionalShadow[_]=ce,i.directionalShadowMap[_]=ne,i.directionalShadowMatrix[_]=z.shadow.matrix,E++}i.directional[_]=ie,_++}else if(z.isSpotLight){let ie=e.get(z);ie.position.setFromMatrixPosition(z.matrixWorld),ie.color.copy(Q).multiplyScalar(q),ie.distance=re,ie.coneCos=Math.cos(z.angle),ie.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ie.decay=z.decay,i.spot[T]=ie;let te=z.shadow;if(z.map&&(i.spotLightMap[k]=z.map,k++,te.updateMatrices(z),z.castShadow&&L++),i.spotLightMatrix[T]=te.matrix,z.castShadow){let ce=t.get(z);ce.shadowIntensity=te.intensity,ce.shadowBias=te.bias,ce.shadowNormalBias=te.normalBias,ce.shadowRadius=te.radius,ce.shadowMapSize=te.mapSize,i.spotShadow[T]=ce,i.spotShadowMap[T]=ne,I++}T++}else if(z.isRectAreaLight){let ie=e.get(z);ie.color.copy(Q).multiplyScalar(q),ie.halfWidth.set(z.width*.5,0,0),ie.halfHeight.set(0,z.height*.5,0),i.rectArea[x]=ie,x++}else if(z.isPointLight){let ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),ie.distance=z.distance,ie.decay=z.decay,z.castShadow){let te=z.shadow,ce=t.get(z);ce.shadowIntensity=te.intensity,ce.shadowBias=te.bias,ce.shadowNormalBias=te.normalBias,ce.shadowRadius=te.radius,ce.shadowMapSize=te.mapSize,ce.shadowCameraNear=te.camera.near,ce.shadowCameraFar=te.camera.far,i.pointShadow[S]=ce,i.pointShadowMap[S]=ne,i.pointShadowMatrix[S]=z.shadow.matrix,C++}i.point[S]=ie,S++}else if(z.isHemisphereLight){let ie=e.get(z);ie.skyColor.copy(z.color).multiplyScalar(q),ie.groundColor.copy(z.groundColor).multiplyScalar(q),i.hemi[y]=ie,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=b,i.ambient[1]=g,i.ambient[2]=v;let j=i.hash;(j.directionalLength!==_||j.pointLength!==S||j.spotLength!==T||j.rectAreaLength!==x||j.hemiLength!==y||j.numDirectionalShadows!==E||j.numPointShadows!==C||j.numSpotShadows!==I||j.numSpotMaps!==k||j.numLightProbes!==F)&&(i.directional.length=_,i.spot.length=T,i.rectArea.length=x,i.point.length=S,i.hemi.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=I,i.spotShadowMap.length=I,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=I+k-L,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=F,j.directionalLength=_,j.pointLength=S,j.spotLength=T,j.rectAreaLength=x,j.hemiLength=y,j.numDirectionalShadows=E,j.numPointShadows=C,j.numSpotShadows=I,j.numSpotMaps=k,j.numLightProbes=F,i.version=uR++)}function d(h,b){let g=0,v=0,_=0,S=0,T=0,x=b.matrixWorldInverse;for(let y=0,E=h.length;y<E;y++){let C=h[y];if(C.isDirectionalLight){let I=i.directional[g];I.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(x),g++}else if(C.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(x),_++}else if(C.isRectAreaLight){let I=i.rectArea[S];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(x),u.identity(),a.copy(C.matrixWorld),a.premultiply(x),u.extractRotation(a),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(u),I.halfHeight.applyMatrix4(u),S++}else if(C.isPointLight){let I=i.point[v];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(x),v++}else if(C.isHemisphereLight){let I=i.hemi[T];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(x),T++}}}return{setup:f,setupView:d,state:i}}function px(s){let e=new fR(s),t=[],i=[];function o(b){h.camera=b,t.length=0,i.length=0}function a(b){t.push(b)}function u(b){i.push(b)}function f(){e.setup(t)}function d(b){e.setupView(t,b)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:f,setupLightsView:d,pushLight:a,pushShadow:u}}function dR(s){let e=new WeakMap;function t(o,a=0){let u=e.get(o),f;return u===void 0?(f=new px(s),e.set(o,[f])):a>=u.length?(f=new px(s),u.push(f)):f=u[a],f}function i(){e=new WeakMap}return{get:t,dispose:i}}var hR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pR=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mR=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],gR=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],mx=new lt,ku=new V,og=new V;function bR(s,e,t){let i=new Wa,o=new vt,a=new vt,u=new Jt,f=new Ef,d=new Af,h={},b=t.maxTextureSize,g={[sr]:si,[si]:sr,[ji]:ji},v=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:hR,fragmentShader:pR}),_=v.clone();_.defines.HORIZONTAL_PASS=1;let S=new ri;S.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Sn(S,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let y=this.type;this.render=function(L,F,j){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;L.type===Ka&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),L.type=Ro);let A=s.getRenderTarget(),P=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Lr),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let q=y!==this.type;q&&F.traverse(function(re){re.material&&(Array.isArray(re.material)?re.material.forEach(ne=>ne.needsUpdate=!0):re.material.needsUpdate=!0)});for(let re=0,ne=L.length;re<ne;re++){let ie=L[re],te=ie.shadow;if(te===void 0){Ge("WebGLShadowMap:",ie,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;o.copy(te.mapSize);let ce=te.getFrameExtents();if(o.multiply(ce),a.copy(te.mapSize),(o.x>b||o.y>b)&&(o.x>b&&(a.x=Math.floor(b/ce.x),o.x=a.x*ce.x,te.mapSize.x=a.x),o.y>b&&(a.y=Math.floor(b/ce.y),o.y=a.y*ce.y,te.mapSize.y=a.y)),te.map===null||q===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===Hs){if(ie.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new Pi(o.x,o.y,{format:ko,type:Dr,minFilter:pn,magFilter:pn,generateMipmaps:!1}),te.map.texture.name=ie.name+".shadowMap",te.map.depthTexture=new Bs(o.x,o.y,Li),te.map.depthTexture.name=ie.name+".shadowMapDepth",te.map.depthTexture.format=Cr,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=hn,te.map.depthTexture.magFilter=hn}else{ie.isPointLight?(te.map=new ru(o.x),te.map.depthTexture=new Mf(o.x,ur)):(te.map=new Pi(o.x,o.y),te.map.depthTexture=new Bs(o.x,o.y,ur)),te.map.depthTexture.name=ie.name+".shadowMap",te.map.depthTexture.format=Cr;let ve=s.state.buffers.depth.getReversed();this.type===Ro?(te.map.depthTexture.compareFunction=ve?Pd:Id,te.map.depthTexture.minFilter=pn,te.map.depthTexture.magFilter=pn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=hn,te.map.depthTexture.magFilter=hn)}te.camera.updateProjectionMatrix()}let be=te.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<be;ve++){if(te.map.isWebGLCubeRenderTarget)s.setRenderTarget(te.map,ve),s.clear();else{ve===0&&(s.setRenderTarget(te.map),s.clear());let Ce=te.getViewport(ve);u.set(a.x*Ce.x,a.y*Ce.y,a.x*Ce.z,a.y*Ce.w),Q.viewport(u)}if(ie.isPointLight){let Ce=te.camera,Ze=te.matrix,He=ie.distance||Ce.far;He!==Ce.far&&(Ce.far=He,Ce.updateProjectionMatrix()),ku.setFromMatrixPosition(ie.matrixWorld),Ce.position.copy(ku),og.copy(Ce.position),og.add(mR[ve]),Ce.up.copy(gR[ve]),Ce.lookAt(og),Ce.updateMatrixWorld(),Ze.makeTranslation(-ku.x,-ku.y,-ku.z),mx.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),te._frustum.setFromProjectionMatrix(mx,Ce.coordinateSystem,Ce.reversedDepth)}else te.updateMatrices(ie);i=te.getFrustum(),I(F,j,te.camera,ie,this.type)}te.isPointLightShadow!==!0&&this.type===Hs&&E(te,j),te.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(A,P,z)};function E(L,F){let j=e.update(T);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,_.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,_.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Pi(o.x,o.y,{format:ko,type:Dr})),v.uniforms.shadow_pass.value=L.map.depthTexture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(F,null,j,v,T,null),_.uniforms.shadow_pass.value=L.mapPass.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(F,null,j,_,T,null)}function C(L,F,j,A){let P=null,z=j.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(z!==void 0)P=z;else if(P=j.isPointLight===!0?d:f,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let Q=P.uuid,q=F.uuid,re=h[Q];re===void 0&&(re={},h[Q]=re);let ne=re[q];ne===void 0&&(ne=P.clone(),re[q]=ne,F.addEventListener("dispose",k)),P=ne}if(P.visible=F.visible,P.wireframe=F.wireframe,A===Hs?P.side=F.shadowSide!==null?F.shadowSide:F.side:P.side=F.shadowSide!==null?F.shadowSide:g[F.side],P.alphaMap=F.alphaMap,P.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,P.map=F.map,P.clipShadows=F.clipShadows,P.clippingPlanes=F.clippingPlanes,P.clipIntersection=F.clipIntersection,P.displacementMap=F.displacementMap,P.displacementScale=F.displacementScale,P.displacementBias=F.displacementBias,P.wireframeLinewidth=F.wireframeLinewidth,P.linewidth=F.linewidth,j.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Q=s.properties.get(P);Q.light=j}return P}function I(L,F,j,A,P){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&P===Hs)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld);let q=e.update(L),re=L.material;if(Array.isArray(re)){let ne=q.groups;for(let ie=0,te=ne.length;ie<te;ie++){let ce=ne[ie],be=re[ce.materialIndex];if(be&&be.visible){let ve=C(L,be,A,P);L.onBeforeShadow(s,L,F,j,q,ve,ce),s.renderBufferDirect(j,null,q,ve,L,ce),L.onAfterShadow(s,L,F,j,q,ve,ce)}}}else if(re.visible){let ne=C(L,re,A,P);L.onBeforeShadow(s,L,F,j,q,ne,null),s.renderBufferDirect(j,null,q,ne,L,null),L.onAfterShadow(s,L,F,j,q,ne,null)}}let Q=L.children;for(let q=0,re=Q.length;q<re;q++)I(Q[q],F,j,A,P)}function k(L){L.target.removeEventListener("dispose",k);for(let j in h){let A=h[j],P=L.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}var vR={[Df]:Ff,[zf]:Bf,[Of]:Hf,[So]:Uf,[Ff]:Df,[Bf]:zf,[Hf]:Of,[Uf]:So};function yR(s,e){function t(){let U=!1,Te=new Jt,pe=null,Ie=new Jt(0,0,0,0);return{setMask:function(fe){pe!==fe&&!U&&(s.colorMask(fe,fe,fe,fe),pe=fe)},setLocked:function(fe){U=fe},setClear:function(fe,le,xe,et,Bt){Bt===!0&&(fe*=et,le*=et,xe*=et),Te.set(fe,le,xe,et),Ie.equals(Te)===!1&&(s.clearColor(fe,le,xe,et),Ie.copy(Te))},reset:function(){U=!1,pe=null,Ie.set(-1,0,0,0)}}}function i(){let U=!1,Te=!1,pe=null,Ie=null,fe=null;return{setReversed:function(le){if(Te!==le){let xe=e.get("EXT_clip_control");le?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),Te=le;let et=fe;fe=null,this.setClear(et)}},getReversed:function(){return Te},setTest:function(le){le?ue(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(le){pe!==le&&!U&&(s.depthMask(le),pe=le)},setFunc:function(le){if(Te&&(le=vR[le]),Ie!==le){switch(le){case Df:s.depthFunc(s.NEVER);break;case Ff:s.depthFunc(s.ALWAYS);break;case zf:s.depthFunc(s.LESS);break;case So:s.depthFunc(s.LEQUAL);break;case Of:s.depthFunc(s.EQUAL);break;case Uf:s.depthFunc(s.GEQUAL);break;case Bf:s.depthFunc(s.GREATER);break;case Hf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ie=le}},setLocked:function(le){U=le},setClear:function(le){fe!==le&&(Te&&(le=1-le),s.clearDepth(le),fe=le)},reset:function(){U=!1,pe=null,Ie=null,fe=null,Te=!1}}}function o(){let U=!1,Te=null,pe=null,Ie=null,fe=null,le=null,xe=null,et=null,Bt=null;return{setTest:function(It){U||(It?ue(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(It){Te!==It&&!U&&(s.stencilMask(It),Te=It)},setFunc:function(It,yi,li){(pe!==It||Ie!==yi||fe!==li)&&(s.stencilFunc(It,yi,li),pe=It,Ie=yi,fe=li)},setOp:function(It,yi,li){(le!==It||xe!==yi||et!==li)&&(s.stencilOp(It,yi,li),le=It,xe=yi,et=li)},setLocked:function(It){U=It},setClear:function(It){Bt!==It&&(s.clearStencil(It),Bt=It)},reset:function(){U=!1,Te=null,pe=null,Ie=null,fe=null,le=null,xe=null,et=null,Bt=null}}}let a=new t,u=new i,f=new o,d=new WeakMap,h=new WeakMap,b={},g={},v=new WeakMap,_=[],S=null,T=!1,x=null,y=null,E=null,C=null,I=null,k=null,L=null,F=new $e(0,0,0),j=0,A=!1,P=null,z=null,Q=null,q=null,re=null,ne=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,te=0,ce=s.getParameter(s.VERSION);ce.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ce)[1]),ie=te>=1):ce.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),ie=te>=2);let be=null,ve={},Ce=s.getParameter(s.SCISSOR_BOX),Ze=s.getParameter(s.VIEWPORT),He=new Jt().fromArray(Ce),yt=new Jt().fromArray(Ze);function kt(U,Te,pe,Ie){let fe=new Uint8Array(4),le=s.createTexture();s.bindTexture(U,le),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let xe=0;xe<pe;xe++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Te,0,s.RGBA,1,1,Ie,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(Te+xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return le}let oe={};oe[s.TEXTURE_2D]=kt(s.TEXTURE_2D,s.TEXTURE_2D,1),oe[s.TEXTURE_CUBE_MAP]=kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[s.TEXTURE_2D_ARRAY]=kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),oe[s.TEXTURE_3D]=kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),f.setClear(0),ue(s.DEPTH_TEST),u.setFunc(So),Je(!1),Ot(Am),ue(s.CULL_FACE),Tt(Lr);function ue(U){b[U]!==!0&&(s.enable(U),b[U]=!0)}function Re(U){b[U]!==!1&&(s.disable(U),b[U]=!1)}function qe(U,Te){return g[U]!==Te?(s.bindFramebuffer(U,Te),g[U]=Te,U===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Te),U===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Te),!0):!1}function Pe(U,Te){let pe=_,Ie=!1;if(U){pe=v.get(Te),pe===void 0&&(pe=[],v.set(Te,pe));let fe=U.textures;if(pe.length!==fe.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let le=0,xe=fe.length;le<xe;le++)pe[le]=s.COLOR_ATTACHMENT0+le;pe.length=fe.length,Ie=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Ie=!0);Ie&&s.drawBuffers(pe)}function ct(U){return S!==U?(s.useProgram(U),S=U,!0):!1}let Qt={[Fs]:s.FUNC_ADD,[h_]:s.FUNC_SUBTRACT,[p_]:s.FUNC_REVERSE_SUBTRACT};Qt[m_]=s.MIN,Qt[g_]=s.MAX;let tt={[b_]:s.ZERO,[v_]:s.ONE,[y_]:s.SRC_COLOR,[mf]:s.SRC_ALPHA,[T_]:s.SRC_ALPHA_SATURATE,[w_]:s.DST_COLOR,[x_]:s.DST_ALPHA,[__]:s.ONE_MINUS_SRC_COLOR,[gf]:s.ONE_MINUS_SRC_ALPHA,[M_]:s.ONE_MINUS_DST_COLOR,[S_]:s.ONE_MINUS_DST_ALPHA,[E_]:s.CONSTANT_COLOR,[A_]:s.ONE_MINUS_CONSTANT_COLOR,[C_]:s.CONSTANT_ALPHA,[R_]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(U,Te,pe,Ie,fe,le,xe,et,Bt,It){if(U===Lr){T===!0&&(Re(s.BLEND),T=!1);return}if(T===!1&&(ue(s.BLEND),T=!0),U!==d_){if(U!==x||It!==A){if((y!==Fs||I!==Fs)&&(s.blendEquation(s.FUNC_ADD),y=Fs,I=Fs),It)switch(U){case xo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rm:s.blendFunc(s.ONE,s.ONE);break;case Im:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ke("WebGLState: Invalid blending: ",U);break}else switch(U){case xo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Im:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pm:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",U);break}E=null,C=null,k=null,L=null,F.set(0,0,0),j=0,x=U,A=It}return}fe=fe||Te,le=le||pe,xe=xe||Ie,(Te!==y||fe!==I)&&(s.blendEquationSeparate(Qt[Te],Qt[fe]),y=Te,I=fe),(pe!==E||Ie!==C||le!==k||xe!==L)&&(s.blendFuncSeparate(tt[pe],tt[Ie],tt[le],tt[xe]),E=pe,C=Ie,k=le,L=xe),(et.equals(F)===!1||Bt!==j)&&(s.blendColor(et.r,et.g,et.b,Bt),F.copy(et),j=Bt),x=U,A=!1}function gt(U,Te){U.side===ji?Re(s.CULL_FACE):ue(s.CULL_FACE);let pe=U.side===si;Te&&(pe=!pe),Je(pe),U.blending===xo&&U.transparent===!1?Tt(Lr):Tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),u.setFunc(U.depthFunc),u.setTest(U.depthTest),u.setMask(U.depthWrite),a.setMask(U.colorWrite);let Ie=U.stencilWrite;f.setTest(Ie),Ie&&(f.setMask(U.stencilWriteMask),f.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),f.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Je(U){P!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),P=U)}function Ot(U){U!==c_?(ue(s.CULL_FACE),U!==z&&(U===Am?s.cullFace(s.BACK):U===f_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),z=U}function O(U){U!==Q&&(ie&&s.lineWidth(U),Q=U)}function Ct(U,Te,pe){U?(ue(s.POLYGON_OFFSET_FILL),(q!==Te||re!==pe)&&(s.polygonOffset(Te,pe),q=Te,re=pe)):Re(s.POLYGON_OFFSET_FILL)}function ft(U){U?ue(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function ht(U){U===void 0&&(U=s.TEXTURE0+ne-1),be!==U&&(s.activeTexture(U),be=U)}function De(U,Te,pe){pe===void 0&&(be===null?pe=s.TEXTURE0+ne-1:pe=be);let Ie=ve[pe];Ie===void 0&&(Ie={type:void 0,texture:void 0},ve[pe]=Ie),(Ie.type!==U||Ie.texture!==Te)&&(be!==pe&&(s.activeTexture(pe),be=pe),s.bindTexture(U,Te||oe[U]),Ie.type=U,Ie.texture=Te)}function N(){let U=ve[be];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function se(){try{s.texSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function W(){try{s.texSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ge(){try{s.texStorage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ze(){try{s.texStorage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function je(){try{s.texImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function de(){try{s.texImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ye(U){He.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),He.copy(U))}function Ee(U){yt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),yt.copy(U))}function Ne(U,Te){let pe=h.get(Te);pe===void 0&&(pe=new WeakMap,h.set(Te,pe));let Ie=pe.get(U);Ie===void 0&&(Ie=s.getUniformBlockIndex(Te,U.name),pe.set(U,Ie))}function _e(U,Te){let Ie=h.get(Te).get(U);d.get(Te)!==Ie&&(s.uniformBlockBinding(Te,Ie,U.__bindingPointIndex),d.set(Te,Ie))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),b={},be=null,ve={},g={},v=new WeakMap,_=[],S=null,T=!1,x=null,y=null,E=null,C=null,I=null,k=null,L=null,F=new $e(0,0,0),j=0,A=!1,P=null,z=null,Q=null,q=null,re=null,He.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),u.reset(),f.reset()}return{buffers:{color:a,depth:u,stencil:f},enable:ue,disable:Re,bindFramebuffer:qe,drawBuffers:Pe,useProgram:ct,setBlending:Tt,setMaterial:gt,setFlipSided:Je,setCullFace:Ot,setLineWidth:O,setPolygonOffset:Ct,setScissorTest:ft,activeTexture:ht,bindTexture:De,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:je,texImage3D:de,updateUBOMapping:Ne,uniformBlockBinding:_e,texStorage2D:ge,texStorage3D:ze,texSubImage2D:se,texSubImage3D:W,compressedTexSubImage2D:K,compressedTexSubImage3D:Fe,scissor:ye,viewport:Ee,reset:rt}}function _R(s,e,t,i,o,a,u){let f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new vt,b=new WeakMap,g,v=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(N,w){return _?new OffscreenCanvas(N,w):La("canvas")}function T(N,w,B){let se=1,W=De(N);if((W.width>B||W.height>B)&&(se=B/Math.max(W.width,W.height)),se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let K=Math.floor(se*W.width),Fe=Math.floor(se*W.height);g===void 0&&(g=S(K,Fe));let ge=w?S(K,Fe):g;return ge.width=K,ge.height=Fe,ge.getContext("2d").drawImage(N,0,0,K,Fe),Ge("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+K+"x"+Fe+")."),ge}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),N;return N}function x(N){return N.generateMipmaps}function y(N){s.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(N,w,B,se,W=!1){if(N!==null){if(s[N]!==void 0)return s[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K=w;if(w===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8)),w===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),w===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8)),w===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let Fe=W?$l:mt.getTransfer(se);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=Fe===Vt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function I(N,w){let B;return N?w===null||w===ur||w===Qa?B=s.DEPTH24_STENCIL8:w===Li?B=s.DEPTH32F_STENCIL8:w===Ja&&(B=s.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ur||w===Qa?B=s.DEPTH_COMPONENT24:w===Li?B=s.DEPTH_COMPONENT32F:w===Ja&&(B=s.DEPTH_COMPONENT16),B}function k(N,w){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==hn&&N.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function L(N){let w=N.target;w.removeEventListener("dispose",L),j(w),w.isVideoTexture&&b.delete(w)}function F(N){let w=N.target;w.removeEventListener("dispose",F),P(w)}function j(N){let w=i.get(N);if(w.__webglInit===void 0)return;let B=N.source,se=v.get(B);if(se){let W=se[w.__cacheKey];W.usedTimes--,W.usedTimes===0&&A(N),Object.keys(se).length===0&&v.delete(B)}i.remove(N)}function A(N){let w=i.get(N);s.deleteTexture(w.__webglTexture);let B=N.source,se=v.get(B);delete se[w.__cacheKey],u.memory.textures--}function P(N){let w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let W=0;W<w.__webglFramebuffer[se].length;W++)s.deleteFramebuffer(w.__webglFramebuffer[se][W]);else s.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)s.deleteFramebuffer(w.__webglFramebuffer[se]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=N.textures;for(let se=0,W=B.length;se<W;se++){let K=i.get(B[se]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),u.memory.textures--),i.remove(B[se])}i.remove(N)}let z=0;function Q(){z=0}function q(){let N=z;return N>=o.maxTextures&&Ge("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),z+=1,N}function re(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ne(N,w){let B=i.get(N);if(N.isVideoTexture&&ft(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&B.__version!==N.version){let se=N.image;if(se===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(B,N,w);return}}else N.isExternalTexture&&(B.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+w)}function ie(N,w){let B=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&B.__version!==N.version){oe(B,N,w);return}else N.isExternalTexture&&(B.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+w)}function te(N,w){let B=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&B.__version!==N.version){oe(B,N,w);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+w)}function ce(N,w){let B=i.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&B.__version!==N.version){ue(B,N,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+w)}let be={[zs]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[Na]:s.MIRRORED_REPEAT},ve={[hn]:s.NEAREST,[Wf]:s.NEAREST_MIPMAP_NEAREST,[Po]:s.NEAREST_MIPMAP_LINEAR,[pn]:s.LINEAR,[$a]:s.LINEAR_MIPMAP_NEAREST,[lr]:s.LINEAR_MIPMAP_LINEAR},Ce={[F_]:s.NEVER,[H_]:s.ALWAYS,[z_]:s.LESS,[Id]:s.LEQUAL,[O_]:s.EQUAL,[Pd]:s.GEQUAL,[U_]:s.GREATER,[B_]:s.NOTEQUAL};function Ze(N,w){if(w.type===Li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===pn||w.magFilter===$a||w.magFilter===Po||w.magFilter===lr||w.minFilter===pn||w.minFilter===$a||w.minFilter===Po||w.minFilter===lr)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,be[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,be[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,be[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,ve[w.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,ve[w.minFilter]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==Po&&w.minFilter!==lr||w.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function He(N,w){let B=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",L));let se=w.source,W=v.get(se);W===void 0&&(W={},v.set(se,W));let K=re(w);if(K!==N.__cacheKey){W[K]===void 0&&(W[K]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,B=!0),W[K].usedTimes++;let Fe=W[N.__cacheKey];Fe!==void 0&&(W[N.__cacheKey].usedTimes--,Fe.usedTimes===0&&A(w)),N.__cacheKey=K,N.__webglTexture=W[K].texture}return B}function yt(N,w,B){return Math.floor(Math.floor(N/B)/w)}function kt(N,w,B,se){let K=N.updateRanges;if(K.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,B,se,w.data);else{K.sort((de,ye)=>de.start-ye.start);let Fe=0;for(let de=1;de<K.length;de++){let ye=K[Fe],Ee=K[de],Ne=ye.start+ye.count,_e=yt(Ee.start,w.width,4),rt=yt(ye.start,w.width,4);Ee.start<=Ne+1&&_e===rt&&yt(Ee.start+Ee.count-1,w.width,4)===_e?ye.count=Math.max(ye.count,Ee.start+Ee.count-ye.start):(++Fe,K[Fe]=Ee)}K.length=Fe+1;let ge=s.getParameter(s.UNPACK_ROW_LENGTH),ze=s.getParameter(s.UNPACK_SKIP_PIXELS),je=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let de=0,ye=K.length;de<ye;de++){let Ee=K[de],Ne=Math.floor(Ee.start/4),_e=Math.ceil(Ee.count/4),rt=Ne%w.width,U=Math.floor(Ne/w.width),Te=_e,pe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,rt,U,Te,pe,B,se,w.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ge),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,je)}}function oe(N,w,B){let se=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=s.TEXTURE_3D);let W=He(N,w),K=w.source;t.bindTexture(se,N.__webglTexture,s.TEXTURE0+B);let Fe=i.get(K);if(K.version!==Fe.__version||W===!0){t.activeTexture(s.TEXTURE0+B);let ge=mt.getPrimaries(mt.workingColorSpace),ze=w.colorSpace===us?null:mt.getPrimaries(w.colorSpace),je=w.colorSpace===us||ge===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let de=T(w.image,!1,o.maxTextureSize);de=ht(w,de);let ye=a.convert(w.format,w.colorSpace),Ee=a.convert(w.type),Ne=C(w.internalFormat,ye,Ee,w.colorSpace,w.isVideoTexture);Ze(se,w);let _e,rt=w.mipmaps,U=w.isVideoTexture!==!0,Te=Fe.__version===void 0||W===!0,pe=K.dataReady,Ie=k(w,de);if(w.isDepthTexture)Ne=I(w.format===Gs,w.type),Te&&(U?t.texStorage2D(s.TEXTURE_2D,1,Ne,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,Ne,de.width,de.height,0,ye,Ee,null));else if(w.isDataTexture)if(rt.length>0){U&&Te&&t.texStorage2D(s.TEXTURE_2D,Ie,Ne,rt[0].width,rt[0].height);for(let fe=0,le=rt.length;fe<le;fe++)_e=rt[fe],U?pe&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,_e.width,_e.height,ye,Ee,_e.data):t.texImage2D(s.TEXTURE_2D,fe,Ne,_e.width,_e.height,0,ye,Ee,_e.data);w.generateMipmaps=!1}else U?(Te&&t.texStorage2D(s.TEXTURE_2D,Ie,Ne,de.width,de.height),pe&&kt(w,de,ye,Ee)):t.texImage2D(s.TEXTURE_2D,0,Ne,de.width,de.height,0,ye,Ee,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,Ne,rt[0].width,rt[0].height,de.depth);for(let fe=0,le=rt.length;fe<le;fe++)if(_e=rt[fe],w.format!==oi)if(ye!==null)if(U){if(pe)if(w.layerUpdates.size>0){let xe=eg(_e.width,_e.height,w.format,w.type);for(let et of w.layerUpdates){let Bt=_e.data.subarray(et*xe/_e.data.BYTES_PER_ELEMENT,(et+1)*xe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,et,_e.width,_e.height,1,ye,Bt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,de.depth,ye,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Ne,_e.width,_e.height,de.depth,0,_e.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,de.depth,ye,Ee,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Ne,_e.width,_e.height,de.depth,0,ye,Ee,_e.data)}else{U&&Te&&t.texStorage2D(s.TEXTURE_2D,Ie,Ne,rt[0].width,rt[0].height);for(let fe=0,le=rt.length;fe<le;fe++)_e=rt[fe],w.format!==oi?ye!==null?U?pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Ne,_e.width,_e.height,0,_e.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pe&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,_e.width,_e.height,ye,Ee,_e.data):t.texImage2D(s.TEXTURE_2D,fe,Ne,_e.width,_e.height,0,ye,Ee,_e.data)}else if(w.isDataArrayTexture)if(U){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,Ne,de.width,de.height,de.depth),pe)if(w.layerUpdates.size>0){let fe=eg(de.width,de.height,w.format,w.type);for(let le of w.layerUpdates){let xe=de.data.subarray(le*fe/de.data.BYTES_PER_ELEMENT,(le+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,de.width,de.height,1,ye,Ee,xe)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ye,Ee,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,ye,Ee,de.data);else if(w.isData3DTexture)U?(Te&&t.texStorage3D(s.TEXTURE_3D,Ie,Ne,de.width,de.height,de.depth),pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ye,Ee,de.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,ye,Ee,de.data);else if(w.isFramebufferTexture){if(Te)if(U)t.texStorage2D(s.TEXTURE_2D,Ie,Ne,de.width,de.height);else{let fe=de.width,le=de.height;for(let xe=0;xe<Ie;xe++)t.texImage2D(s.TEXTURE_2D,xe,Ne,fe,le,0,ye,Ee,null),fe>>=1,le>>=1}}else if(rt.length>0){if(U&&Te){let fe=De(rt[0]);t.texStorage2D(s.TEXTURE_2D,Ie,Ne,fe.width,fe.height)}for(let fe=0,le=rt.length;fe<le;fe++)_e=rt[fe],U?pe&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,ye,Ee,_e):t.texImage2D(s.TEXTURE_2D,fe,Ne,ye,Ee,_e);w.generateMipmaps=!1}else if(U){if(Te){let fe=De(de);t.texStorage2D(s.TEXTURE_2D,Ie,Ne,fe.width,fe.height)}pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Ee,de)}else t.texImage2D(s.TEXTURE_2D,0,Ne,ye,Ee,de);x(w)&&y(se),Fe.__version=K.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ue(N,w,B){if(w.image.length!==6)return;let se=He(N,w),W=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+B);let K=i.get(W);if(W.version!==K.__version||se===!0){t.activeTexture(s.TEXTURE0+B);let Fe=mt.getPrimaries(mt.workingColorSpace),ge=w.colorSpace===us?null:mt.getPrimaries(w.colorSpace),ze=w.colorSpace===us||Fe===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let je=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let le=0;le<6;le++)!je&&!de?ye[le]=T(w.image[le],!0,o.maxCubemapSize):ye[le]=de?w.image[le].image:w.image[le],ye[le]=ht(w,ye[le]);let Ee=ye[0],Ne=a.convert(w.format,w.colorSpace),_e=a.convert(w.type),rt=C(w.internalFormat,Ne,_e,w.colorSpace),U=w.isVideoTexture!==!0,Te=K.__version===void 0||se===!0,pe=W.dataReady,Ie=k(w,Ee);Ze(s.TEXTURE_CUBE_MAP,w);let fe;if(je){U&&Te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,rt,Ee.width,Ee.height);for(let le=0;le<6;le++){fe=ye[le].mipmaps;for(let xe=0;xe<fe.length;xe++){let et=fe[xe];w.format!==oi?Ne!==null?U?pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe,0,0,et.width,et.height,Ne,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe,rt,et.width,et.height,0,et.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe,0,0,et.width,et.height,Ne,_e,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe,rt,et.width,et.height,0,Ne,_e,et.data)}}}else{if(fe=w.mipmaps,U&&Te){fe.length>0&&Ie++;let le=De(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,rt,le.width,le.height)}for(let le=0;le<6;le++)if(de){U?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ye[le].width,ye[le].height,Ne,_e,ye[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,rt,ye[le].width,ye[le].height,0,Ne,_e,ye[le].data);for(let xe=0;xe<fe.length;xe++){let Bt=fe[xe].image[le].image;U?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe+1,0,0,Bt.width,Bt.height,Ne,_e,Bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe+1,rt,Bt.width,Bt.height,0,Ne,_e,Bt.data)}}else{U?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ne,_e,ye[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,rt,Ne,_e,ye[le]);for(let xe=0;xe<fe.length;xe++){let et=fe[xe];U?pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe+1,0,0,Ne,_e,et.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,xe+1,rt,Ne,_e,et.image[le])}}}x(w)&&y(s.TEXTURE_CUBE_MAP),K.__version=W.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Re(N,w,B,se,W,K){let Fe=a.convert(B.format,B.colorSpace),ge=a.convert(B.type),ze=C(B.internalFormat,Fe,ge,B.colorSpace),je=i.get(w),de=i.get(B);if(de.__renderTarget=w,!je.__hasExternalTextures){let ye=Math.max(1,w.width>>K),Ee=Math.max(1,w.height>>K);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?t.texImage3D(W,K,ze,ye,Ee,w.depth,0,Fe,ge,null):t.texImage2D(W,K,ze,ye,Ee,0,Fe,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Ct(w)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,W,de.__webglTexture,0,O(w)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,W,de.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(N,w,B){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){let se=w.depthTexture,W=se&&se.isDepthTexture?se.type:null,K=I(w.stencilBuffer,W),Fe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ct(w)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,O(w),K,w.width,w.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,O(w),K,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,K,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,N)}else{let se=w.textures;for(let W=0;W<se.length;W++){let K=se[W],Fe=a.convert(K.format,K.colorSpace),ge=a.convert(K.type),ze=C(K.internalFormat,Fe,ge,K.colorSpace);Ct(w)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,O(w),ze,w.width,w.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,O(w),ze,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ze,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(N,w,B){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(w.depthTexture);if(W.__renderTarget=w,(!W.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),se){if(W.__webglInit===void 0&&(W.__webglInit=!0,w.depthTexture.addEventListener("dispose",L)),W.__webglTexture===void 0){W.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,w.depthTexture);let je=a.convert(w.depthTexture.format),de=a.convert(w.depthTexture.type),ye;w.depthTexture.format===Cr?ye=s.DEPTH_COMPONENT24:w.depthTexture.format===Gs&&(ye=s.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ye,w.width,w.height,0,je,de,null)}}else ne(w.depthTexture,0);let K=W.__webglTexture,Fe=O(w),ge=se?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ze=w.depthTexture.format===Gs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cr)Ct(w)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ze,ge,K,0,Fe):s.framebufferTexture2D(s.FRAMEBUFFER,ze,ge,K,0);else if(w.depthTexture.format===Gs)Ct(w)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ze,ge,K,0,Fe):s.framebufferTexture2D(s.FRAMEBUFFER,ze,ge,K,0);else throw new Error("Unknown depthTexture format")}function ct(N){let w=i.get(N),B=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let se=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let W=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",W)};se.addEventListener("dispose",W),w.__depthDisposeCallback=W}w.__boundDepthTexture=se}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)Pe(w.__webglFramebuffer[se],N,se);else{let se=N.texture.mipmaps;se&&se.length>0?Pe(w.__webglFramebuffer[0],N,0):Pe(w.__webglFramebuffer,N,0)}else if(B){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=s.createRenderbuffer(),qe(w.__webglDepthbuffer[se],N,!1);else{let W=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,K)}}else{let se=N.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),qe(w.__webglDepthbuffer,N,!1);else{let W=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,K)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(N,w,B){let se=i.get(N);w!==void 0&&Re(se.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ct(N)}function tt(N){let w=N.texture,B=i.get(N),se=i.get(w);N.addEventListener("dispose",F);let W=N.textures,K=N.isWebGLCubeRenderTarget===!0,Fe=W.length>1;if(Fe||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=w.version,u.memory.textures++),K){B.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[ge]=[];for(let ze=0;ze<w.mipmaps.length;ze++)B.__webglFramebuffer[ge][ze]=s.createFramebuffer()}else B.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)B.__webglFramebuffer[ge]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let ge=0,ze=W.length;ge<ze;ge++){let je=i.get(W[ge]);je.__webglTexture===void 0&&(je.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&Ct(N)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<W.length;ge++){let ze=W[ge];B.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);let je=a.convert(ze.format,ze.colorSpace),de=a.convert(ze.type),ye=C(ze.internalFormat,je,de,ze.colorSpace,N.isXRRenderTarget===!0),Ee=O(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,ye,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),qe(B.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let ze=0;ze<w.mipmaps.length;ze++)Re(B.__webglFramebuffer[ge][ze],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ze);else Re(B.__webglFramebuffer[ge],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);x(w)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ge=0,ze=W.length;ge<ze;ge++){let je=W[ge],de=i.get(je),ye=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ye=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,de.__webglTexture),Ze(ye,je),Re(B.__webglFramebuffer,N,je,s.COLOR_ATTACHMENT0+ge,ye,0),x(je)&&y(ye)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),Ze(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let ze=0;ze<w.mipmaps.length;ze++)Re(B.__webglFramebuffer[ze],N,w,s.COLOR_ATTACHMENT0,ge,ze);else Re(B.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,ge,0);x(w)&&y(ge),t.unbindTexture()}N.depthBuffer&&ct(N)}function Tt(N){let w=N.textures;for(let B=0,se=w.length;B<se;B++){let W=w[B];if(x(W)){let K=E(N),Fe=i.get(W).__webglTexture;t.bindTexture(K,Fe),y(K),t.unbindTexture()}}}let gt=[],Je=[];function Ot(N){if(N.samples>0){if(Ct(N)===!1){let w=N.textures,B=N.width,se=N.height,W=s.COLOR_BUFFER_BIT,K=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=i.get(N),ge=w.length>1;if(ge)for(let je=0;je<w.length;je++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let ze=N.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let je=0;je<w.length;je++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[je]);let de=i.get(w[je]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,B,se,0,0,B,se,W,s.NEAREST),d===!0&&(gt.length=0,Je.length=0,gt.push(s.COLOR_ATTACHMENT0+je),N.depthBuffer&&N.resolveDepthBuffer===!1&&(gt.push(K),Je.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Je)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let je=0;je<w.length;je++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[je]);let de=i.get(w[je]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){let w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function O(N){return Math.min(o.maxSamples,N.samples)}function Ct(N){let w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ft(N){let w=u.render.frame;b.get(N)!==w&&(b.set(N,w),N.update())}function ht(N,w){let B=N.colorSpace,se=N.format,W=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||B!==Tn&&B!==us&&(mt.getTransfer(B)===Vt?(se!==oi||W!==$n)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",B)),w}function De(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=Q,this.setTexture2D=ne,this.setTexture2DArray=ie,this.setTexture3D=te,this.setTextureCube=ce,this.rebindTextures=Qt,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ct,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function xR(s,e){function t(i,o=us){let a,u=mt.getTransfer(o);if(i===$n)return s.UNSIGNED_BYTE;if(i===qf)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xf)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Vm)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Gm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bm)return s.BYTE;if(i===Hm)return s.SHORT;if(i===Ja)return s.UNSIGNED_SHORT;if(i===jf)return s.INT;if(i===ur)return s.UNSIGNED_INT;if(i===Li)return s.FLOAT;if(i===Dr)return s.HALF_FLOAT;if(i===Wm)return s.ALPHA;if(i===jm)return s.RGB;if(i===oi)return s.RGBA;if(i===Cr)return s.DEPTH_COMPONENT;if(i===Gs)return s.DEPTH_STENCIL;if(i===Yf)return s.RED;if(i===Kf)return s.RED_INTEGER;if(i===ko)return s.RG;if(i===$f)return s.RG_INTEGER;if(i===Jf)return s.RGBA_INTEGER;if(i===Eu||i===Au||i===Cu||i===Ru)if(u===Vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Eu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Au)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ru)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Eu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Au)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ru)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qf||i===Zf||i===ed||i===td)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Qf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ed)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===td)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===nd||i===id)return u===Vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===rd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===sd)return a.COMPRESSED_R11_EAC;if(i===od)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ad)return a.COMPRESSED_RG11_EAC;if(i===ld)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ud||i===cd||i===fd||i===dd||i===hd||i===pd||i===md||i===gd||i===bd||i===vd||i===yd||i===_d||i===xd||i===Sd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ud)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===md)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_d)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sd)return u===Vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wd||i===Md||i===Td)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===wd)return u===Vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Md)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Td)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ed||i===Ad||i===Cd||i===Rd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ed)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ad)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qa?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var SR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wR=`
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

}`,pg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gn({vertexShader:SR,fragmentShader:wR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new hu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mg=class extends is{constructor(e,t){super();let i=this,o=null,a=1,u=null,f="local-floor",d=1,h=null,b=null,g=null,v=null,_=null,S=null,T=typeof XRWebGLBinding<"u",x=new pg,y={},E=t.getContextAttributes(),C=null,I=null,k=[],L=[],F=new vt,j=null,A=new fn;A.viewport=new Jt;let P=new fn;P.viewport=new Jt;let z=[A,P],Q=new Lf,q=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ue=k[oe];return ue===void 0&&(ue=new Ua,k[oe]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(oe){let ue=k[oe];return ue===void 0&&(ue=new Ua,k[oe]=ue),ue.getGripSpace()},this.getHand=function(oe){let ue=k[oe];return ue===void 0&&(ue=new Ua,k[oe]=ue),ue.getHandSpace()};function ne(oe){let ue=L.indexOf(oe.inputSource);if(ue===-1)return;let Re=k[ue];Re!==void 0&&(Re.update(oe.inputSource,oe.frame,h||u),Re.dispatchEvent({type:oe.type,data:oe.inputSource}))}function ie(){o.removeEventListener("select",ne),o.removeEventListener("selectstart",ne),o.removeEventListener("selectend",ne),o.removeEventListener("squeeze",ne),o.removeEventListener("squeezestart",ne),o.removeEventListener("squeezeend",ne),o.removeEventListener("end",ie),o.removeEventListener("inputsourceschange",te);for(let oe=0;oe<k.length;oe++){let ue=L[oe];ue!==null&&(L[oe]=null,k[oe].disconnect(ue))}q=null,re=null,x.reset();for(let oe in y)delete y[oe];e.setRenderTarget(C),_=null,v=null,g=null,o=null,I=null,kt.stop(),i.isPresenting=!1,e.setPixelRatio(j),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){a=oe,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){f=oe,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(oe){h=oe},this.getBaseLayer=function(){return v!==null?v:_},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(o,t)),g},this.getFrame=function(){return S},this.getSession=function(){return o},this.setSession=async function(oe){if(o=oe,o!==null){if(C=e.getRenderTarget(),o.addEventListener("select",ne),o.addEventListener("selectstart",ne),o.addEventListener("selectend",ne),o.addEventListener("squeeze",ne),o.addEventListener("squeezestart",ne),o.addEventListener("squeezeend",ne),o.addEventListener("end",ie),o.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(F),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,qe=null,Pe=null;E.depth&&(Pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=E.stencil?Gs:Cr,qe=E.stencil?Qa:ur);let ct={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:a};g=this.getBinding(),v=g.createProjectionLayer(ct),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),I=new Pi(v.textureWidth,v.textureHeight,{format:oi,type:$n,depthTexture:new Bs(v.textureWidth,v.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(o,t,Re),o.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),I=new Pi(_.framebufferWidth,_.framebufferHeight,{format:oi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(f),kt.setContext(o),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function te(oe){for(let ue=0;ue<oe.removed.length;ue++){let Re=oe.removed[ue],qe=L.indexOf(Re);qe>=0&&(L[qe]=null,k[qe].disconnect(Re))}for(let ue=0;ue<oe.added.length;ue++){let Re=oe.added[ue],qe=L.indexOf(Re);if(qe===-1){for(let ct=0;ct<k.length;ct++)if(ct>=L.length){L.push(Re),qe=ct;break}else if(L[ct]===null){L[ct]=Re,qe=ct;break}if(qe===-1)break}let Pe=k[qe];Pe&&Pe.connect(Re)}}let ce=new V,be=new V;function ve(oe,ue,Re){ce.setFromMatrixPosition(ue.matrixWorld),be.setFromMatrixPosition(Re.matrixWorld);let qe=ce.distanceTo(be),Pe=ue.projectionMatrix.elements,ct=Re.projectionMatrix.elements,Qt=Pe[14]/(Pe[10]-1),tt=Pe[14]/(Pe[10]+1),Tt=(Pe[9]+1)/Pe[5],gt=(Pe[9]-1)/Pe[5],Je=(Pe[8]-1)/Pe[0],Ot=(ct[8]+1)/ct[0],O=Qt*Je,Ct=Qt*Ot,ft=qe/(-Je+Ot),ht=ft*-Je;if(ue.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(ht),oe.translateZ(ft),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Pe[10]===-1)oe.projectionMatrix.copy(ue.projectionMatrix),oe.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let De=Qt+ft,N=tt+ft,w=O-ht,B=Ct+(qe-ht),se=Tt*tt/N*De,W=gt*tt/N*De;oe.projectionMatrix.makePerspective(w,B,se,W,De,N),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function Ce(oe,ue){ue===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ue.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(o===null)return;let ue=oe.near,Re=oe.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),Q.near=P.near=A.near=ue,Q.far=P.far=A.far=Re,(q!==Q.near||re!==Q.far)&&(o.updateRenderState({depthNear:Q.near,depthFar:Q.far}),q=Q.near,re=Q.far),Q.layers.mask=oe.layers.mask|6,A.layers.mask=Q.layers.mask&3,P.layers.mask=Q.layers.mask&5;let qe=oe.parent,Pe=Q.cameras;Ce(Q,qe);for(let ct=0;ct<Pe.length;ct++)Ce(Pe[ct],qe);Pe.length===2?ve(Q,A,P):Q.projectionMatrix.copy(A.projectionMatrix),Ze(oe,Q,qe)};function Ze(oe,ue,Re){Re===null?oe.matrix.copy(ue.matrixWorld):(oe.matrix.copy(Re.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ue.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ue.projectionMatrix),oe.projectionMatrixInverse.copy(ue.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=To*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(v===null&&_===null))return d},this.setFoveation=function(oe){d=oe,v!==null&&(v.fixedFoveation=oe),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(oe){return y[oe]};let He=null;function yt(oe,ue){if(b=ue.getViewerPose(h||u),S=ue,b!==null){let Re=b.views;_!==null&&(e.setRenderTargetFramebuffer(I,_.framebuffer),e.setRenderTarget(I));let qe=!1;Re.length!==Q.cameras.length&&(Q.cameras.length=0,qe=!0);for(let tt=0;tt<Re.length;tt++){let Tt=Re[tt],gt=null;if(_!==null)gt=_.getViewport(Tt);else{let Ot=g.getViewSubImage(v,Tt);gt=Ot.viewport,tt===0&&(e.setRenderTargetTextures(I,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(I))}let Je=z[tt];Je===void 0&&(Je=new fn,Je.layers.enable(tt),Je.viewport=new Jt,z[tt]=Je),Je.matrix.fromArray(Tt.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Tt.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(gt.x,gt.y,gt.width,gt.height),tt===0&&(Q.matrix.copy(Je.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),qe===!0&&Q.cameras.push(Je)}let Pe=o.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){g=i.getBinding();let tt=g.getDepthInformation(Re[0]);tt&&tt.isValid&&tt.texture&&x.init(tt,o.renderState)}if(Pe&&Pe.includes("camera-access")&&T){e.state.unbindTexture(),g=i.getBinding();for(let tt=0;tt<Re.length;tt++){let Tt=Re[tt].camera;if(Tt){let gt=y[Tt];gt||(gt=new du,y[Tt]=gt);let Je=g.getCameraImage(Tt);gt.sourceTexture=Je}}}}for(let Re=0;Re<k.length;Re++){let qe=L[Re],Pe=k[Re];qe!==null&&Pe!==void 0&&Pe.update(qe,ue,h||u)}He&&He(oe,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),S=null}let kt=new gx;kt.setAnimationLoop(yt),this.setAnimationLoop=function(oe){He=oe},this.dispose=function(){}}},Do=new or,MR=new lt;function TR(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function i(x,y){y.color.getRGB(x.fogColor.value,Jm(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,E,C,I){y.isMeshBasicMaterial||y.isMeshLambertMaterial?a(x,y):y.isMeshToonMaterial?(a(x,y),g(x,y)):y.isMeshPhongMaterial?(a(x,y),b(x,y)):y.isMeshStandardMaterial?(a(x,y),v(x,y),y.isMeshPhysicalMaterial&&_(x,y,I)):y.isMeshMatcapMaterial?(a(x,y),S(x,y)):y.isMeshDepthMaterial?a(x,y):y.isMeshDistanceMaterial?(a(x,y),T(x,y)):y.isMeshNormalMaterial?a(x,y):y.isLineBasicMaterial?(u(x,y),y.isLineDashedMaterial&&f(x,y)):y.isPointsMaterial?d(x,y,E,C):y.isSpriteMaterial?h(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===si&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===si&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let E=e.get(y),C=E.envMap,I=E.envMapRotation;C&&(x.envMap.value=C,Do.copy(I),Do.x*=-1,Do.y*=-1,Do.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Do.y*=-1,Do.z*=-1),x.envMapRotation.value.setFromMatrix4(MR.makeRotationFromEuler(Do)),x.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function f(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function d(x,y,E,C){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*E,x.scale.value=C*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function b(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function g(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function v(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function _(x,y,E){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===si&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=E.texture,x.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,y){y.matcap&&(x.matcap.value=y.matcap)}function T(x,y){let E=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(E.matrixWorld),x.nearDistance.value=E.shadow.camera.near,x.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function ER(s,e,t,i){let o={},a={},u=[],f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function d(E,C){let I=C.program;i.uniformBlockBinding(E,I)}function h(E,C){let I=o[E.id];I===void 0&&(S(E),I=b(E),o[E.id]=I,E.addEventListener("dispose",x));let k=C.program;i.updateUBOMapping(E,k);let L=e.render.frame;a[E.id]!==L&&(v(E),a[E.id]=L)}function b(E){let C=g();E.__bindingPointIndex=C;let I=s.createBuffer(),k=E.__size,L=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,k,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,C,I),I}function g(){for(let E=0;E<f;E++)if(u.indexOf(E)===-1)return u.push(E),E;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(E){let C=o[E.id],I=E.uniforms,k=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let L=0,F=I.length;L<F;L++){let j=Array.isArray(I[L])?I[L]:[I[L]];for(let A=0,P=j.length;A<P;A++){let z=j[A];if(_(z,L,A,k)===!0){let Q=z.__offset,q=Array.isArray(z.value)?z.value:[z.value],re=0;for(let ne=0;ne<q.length;ne++){let ie=q[ne],te=T(ie);typeof ie=="number"||typeof ie=="boolean"?(z.__data[0]=ie,s.bufferSubData(s.UNIFORM_BUFFER,Q+re,z.__data)):ie.isMatrix3?(z.__data[0]=ie.elements[0],z.__data[1]=ie.elements[1],z.__data[2]=ie.elements[2],z.__data[3]=0,z.__data[4]=ie.elements[3],z.__data[5]=ie.elements[4],z.__data[6]=ie.elements[5],z.__data[7]=0,z.__data[8]=ie.elements[6],z.__data[9]=ie.elements[7],z.__data[10]=ie.elements[8],z.__data[11]=0):(ie.toArray(z.__data,re),re+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(E,C,I,k){let L=E.value,F=C+"_"+I;if(k[F]===void 0)return typeof L=="number"||typeof L=="boolean"?k[F]=L:k[F]=L.clone(),!0;{let j=k[F];if(typeof L=="number"||typeof L=="boolean"){if(j!==L)return k[F]=L,!0}else if(j.equals(L)===!1)return j.copy(L),!0}return!1}function S(E){let C=E.uniforms,I=0,k=16;for(let F=0,j=C.length;F<j;F++){let A=Array.isArray(C[F])?C[F]:[C[F]];for(let P=0,z=A.length;P<z;P++){let Q=A[P],q=Array.isArray(Q.value)?Q.value:[Q.value];for(let re=0,ne=q.length;re<ne;re++){let ie=q[re],te=T(ie),ce=I%k,be=ce%te.boundary,ve=ce+be;I+=be,ve!==0&&k-ve<te.storage&&(I+=k-ve),Q.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=I,I+=te.storage}}}let L=I%k;return L>0&&(I+=k-L),E.__size=I,E.__cache={},this}function T(E){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=48,C.storage=48):E.isMatrix4?(C.boundary=64,C.storage=64):E.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ge("WebGLRenderer: Unsupported uniform value type.",E),C}function x(E){let C=E.target;C.removeEventListener("dispose",x);let I=u.indexOf(C.__bindingPointIndex);u.splice(I,1),s.deleteBuffer(o[C.id]),delete o[C.id],delete a[C.id]}function y(){for(let E in o)s.deleteBuffer(o[E]);u=[],o={},a={}}return{bind:d,update:h,dispose:y}}var AR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fr=null;function CR(){return Fr===null&&(Fr=new Ga(AR,16,16,ko,Dr),Fr.name="DFG_LUT",Fr.minFilter=pn,Fr.magFilter=pn,Fr.wrapS=Gi,Fr.wrapT=Gi,Fr.generateMipmaps=!1,Fr.needsUpdate=!0),Fr}var nl=class{constructor(e={}){let{canvas:t=V_(),context:i=null,depth:o=!0,stencil:a=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:b="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:_=$n}=e;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=u;let T=_,x=new Set([Jf,$f,Kf]),y=new Set([$n,ur,Ja,Qa,qf,Xf]),E=new Uint32Array(4),C=new Int32Array(4),I=null,k=null,L=[],F=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1;this._outputColorSpace=cn;let z=0,Q=0,q=null,re=-1,ne=null,ie=new Jt,te=new Jt,ce=null,be=new $e(0),ve=0,Ce=t.width,Ze=t.height,He=1,yt=null,kt=null,oe=new Jt(0,0,Ce,Ze),ue=new Jt(0,0,Ce,Ze),Re=!1,qe=new Wa,Pe=!1,ct=!1,Qt=new lt,tt=new V,Tt=new Jt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ot(){return q===null?He:1}let O=i;function Ct(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:b,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"182"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Bt,!1),t.addEventListener("webglcontextcreationerror",It,!1),O===null){let H="webgl2";if(O=Ct(H,R),O===null)throw Ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Ke("WebGLRenderer: "+R.message),R}let ft,ht,De,N,w,B,se,W,K,Fe,ge,ze,je,de,ye,Ee,Ne,_e,rt,U,Te,pe,Ie,fe;function le(){ft=new D2(O),ft.init(),pe=new xR(O,ft),ht=new E2(O,ft,e,pe),De=new yR(O,ft),ht.reversedDepthBuffer&&v&&De.buffers.depth.setReversed(!0),N=new O2(O),w=new rR,B=new _R(O,ft,De,w,ht,pe,N),se=new C2(A),W=new L2(A),K=new VT(O),Ie=new M2(O,K),Fe=new F2(O,K,N,Ie),ge=new B2(O,Fe,K,N),rt=new U2(O,ht,B),Ee=new A2(w),ze=new iR(A,se,W,ft,ht,Ie,Ee),je=new TR(A,w),de=new oR,ye=new dR(ft),_e=new w2(A,se,W,De,ge,S,d),Ne=new bR(A,ge,ht),fe=new ER(O,N,ht,De),U=new T2(O,ft,N),Te=new z2(O,ft,N),N.programs=ze.programs,A.capabilities=ht,A.extensions=ft,A.properties=w,A.renderLists=de,A.shadowMap=Ne,A.state=De,A.info=N}le(),T!==$n&&(j=new V2(T,t.width,t.height,o,a));let xe=new mg(A,O);this.xr=xe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return He},this.setPixelRatio=function(R){R!==void 0&&(He=R,this.setSize(Ce,Ze,!1))},this.getSize=function(R){return R.set(Ce,Ze)},this.setSize=function(R,H,ee=!0){if(xe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=R,Ze=H,t.width=Math.floor(R*He),t.height=Math.floor(H*He),ee===!0&&(t.style.width=R+"px",t.style.height=H+"px"),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(Ce*He,Ze*He).floor()},this.setDrawingBufferSize=function(R,H,ee){Ce=R,Ze=H,He=ee,t.width=Math.floor(R*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(T===$n){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ie)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,H,ee,J){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,H,ee,J),De.viewport(ie.copy(oe).multiplyScalar(He).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,H,ee,J){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,H,ee,J),De.scissor(te.copy(ue).multiplyScalar(He).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){De.setScissorTest(Re=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){kt=R},this.getClearColor=function(R){return R.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,ee=!0){let J=0;if(R){let X=!1;if(q!==null){let Me=q.texture.format;X=x.has(Me)}if(X){let Me=q.texture.type,ke=y.has(Me),Se=_e.getClearColor(),Oe=_e.getClearAlpha(),Be=Se.r,Ve=Se.g,Ue=Se.b;ke?(E[0]=Be,E[1]=Ve,E[2]=Ue,E[3]=Oe,O.clearBufferuiv(O.COLOR,0,E)):(C[0]=Be,C[1]=Ve,C[2]=Ue,C[3]=Oe,O.clearBufferiv(O.COLOR,0,C))}else J|=O.COLOR_BUFFER_BIT}H&&(J|=O.DEPTH_BUFFER_BIT),ee&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Bt,!1),t.removeEventListener("webglcontextcreationerror",It,!1),_e.dispose(),de.dispose(),ye.dispose(),w.dispose(),se.dispose(),W.dispose(),ge.dispose(),Ie.dispose(),fe.dispose(),ze.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",fl),xe.removeEventListener("sessionend",$s),jn.stop()};function et(R){R.preventDefault(),Ql("WebGLRenderer: Context Lost."),P=!0}function Bt(){Ql("WebGLRenderer: Context Restored."),P=!1;let R=N.autoReset,H=Ne.enabled,ee=Ne.autoUpdate,J=Ne.needsUpdate,X=Ne.type;le(),N.autoReset=R,Ne.enabled=H,Ne.autoUpdate=ee,Ne.needsUpdate=J,Ne.type=X}function It(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yi(R){let H=R.target;H.removeEventListener("dispose",yi),li(H)}function li(R){Wu(R),w.remove(R)}function Wu(R){let H=w.get(R).programs;H!==void 0&&(H.forEach(function(ee){ze.releaseProgram(ee)}),R.isShaderMaterial&&ze.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,ee,J,X,Me){H===null&&(H=gt);let ke=X.isMesh&&X.matrixWorld.determinant()<0,Se=pl(R,H,ee,J,X);De.setMaterial(J,ke);let Oe=ee.index,Be=1;if(J.wireframe===!0){if(Oe=Fe.getWireframeAttribute(ee),Oe===void 0)return;Be=2}let Ve=ee.drawRange,Ue=ee.attributes.position,st=Ve.start*Be,Lt=(Ve.start+Ve.count)*Be;Me!==null&&(st=Math.max(st,Me.start*Be),Lt=Math.min(Lt,(Me.start+Me.count)*Be)),Oe!==null?(st=Math.max(st,0),Lt=Math.min(Lt,Oe.count)):Ue!=null&&(st=Math.max(st,0),Lt=Math.min(Lt,Ue.count));let qt=Lt-st;if(qt<0||qt===1/0)return;Ie.setup(X,J,Se,ee,Oe);let nt,Ut=U;if(Oe!==null&&(nt=K.get(Oe),Ut=Te,Ut.setIndex(nt)),X.isMesh)J.wireframe===!0?(De.setLineWidth(J.wireframeLinewidth*Ot()),Ut.setMode(O.LINES)):Ut.setMode(O.TRIANGLES);else if(X.isLine){let We=J.linewidth;We===void 0&&(We=1),De.setLineWidth(We*Ot()),X.isLineSegments?Ut.setMode(O.LINES):X.isLineLoop?Ut.setMode(O.LINE_LOOP):Ut.setMode(O.LINE_STRIP)}else X.isPoints?Ut.setMode(O.POINTS):X.isSprite&&Ut.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Fa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Dt=X._multiDrawCounts,Rt=X._multiDrawCount,ei=Oe?K.get(Oe).bytesPerElement:1,dr=w.get(J).currentProgram.getUniforms();for(let Ln=0;Ln<Rt;Ln++)dr.setValue(O,"_gl_DrawID",Ln),Ut.render(We[Ln]/ei,Dt[Ln])}else if(X.isInstancedMesh)Ut.renderInstances(st,qt,X.count);else if(ee.isInstancedBufferGeometry){let We=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Dt=Math.min(ee.instanceCount,We);Ut.renderInstances(st,qt,Dt)}else Ut.render(st,qt)};function cl(R,H,ee){R.transparent===!0&&R.side===ji&&R.forceSinglePass===!1?(R.side=si,R.needsUpdate=!0,Di(R,H,ee),R.side=sr,R.needsUpdate=!0,Di(R,H,ee),R.side=ji):Di(R,H,ee)}this.compile=function(R,H,ee=null){ee===null&&(ee=R),k=ye.get(ee),k.init(H),F.push(k),ee.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(k.pushLight(X),X.castShadow&&k.pushShadow(X))}),R!==ee&&R.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(k.pushLight(X),X.castShadow&&k.pushShadow(X))}),k.setupLights();let J=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let ke=0;ke<Me.length;ke++){let Se=Me[ke];cl(Se,ee,X),J.add(Se)}else cl(Me,ee,X),J.add(Me)}),k=F.pop(),J},this.compileAsync=function(R,H,ee=null){let J=this.compile(R,H,ee);return new Promise(X=>{function Me(){if(J.forEach(function(ke){w.get(ke).currentProgram.isReady()&&J.delete(ke)}),J.size===0){X(R);return}setTimeout(Me,10)}ft.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Yi=null;function ju(R){Yi&&Yi(R)}function fl(){jn.stop()}function $s(){jn.start()}let jn=new gx;jn.setAnimationLoop(ju),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(R){Yi=R,xe.setAnimationLoop(R),R===null?jn.stop():jn.start()},xe.addEventListener("sessionstart",fl),xe.addEventListener("sessionend",$s),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;let ee=xe.enabled===!0&&xe.isPresenting===!0,J=j!==null&&(q===null||ee)&&j.begin(A,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(H),H=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,H,q),k=ye.get(R,F.length),k.init(H),F.push(k),Qt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),qe.setFromProjectionMatrix(Qt,ir,H.reversedDepth),ct=this.localClippingEnabled,Pe=Ee.init(this.clippingPlanes,ct),I=de.get(R,L.length),I.init(),L.push(I),xe.enabled===!0&&xe.isPresenting===!0){let ke=A.xr.getDepthSensingMesh();ke!==null&&ds(ke,H,-1/0,A.sortObjects)}ds(R,H,0,A.sortObjects),I.finish(),A.sortObjects===!0&&I.sort(yt,kt),Je=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Je&&_e.addToRenderList(I,R),this.info.render.frame++,Pe===!0&&Ee.beginShadows();let X=k.state.shadowsArray;if(Ne.render(X,R,H),Pe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(J&&j.hasRenderPass())===!1){let ke=I.opaque,Se=I.transmissive;if(k.setupLights(),H.isArrayCamera){let Oe=H.cameras;if(Se.length>0)for(let Be=0,Ve=Oe.length;Be<Ve;Be++){let Ue=Oe[Be];Js(ke,Se,R,Ue)}Je&&_e.render(R);for(let Be=0,Ve=Oe.length;Be<Ve;Be++){let Ue=Oe[Be];dl(I,R,Ue,Ue.viewport)}}else Se.length>0&&Js(ke,Se,R,H),Je&&_e.render(R),dl(I,R,H)}q!==null&&Q===0&&(B.updateMultisampleRenderTarget(q),B.updateRenderTargetMipmap(q)),J&&j.end(A),R.isScene===!0&&R.onAfterRender(A,R,H),Ie.resetDefaultState(),re=-1,ne=null,F.pop(),F.length>0?(k=F[F.length-1],Pe===!0&&Ee.setGlobalState(A.clippingPlanes,k.state.camera)):k=null,L.pop(),L.length>0?I=L[L.length-1]:I=null};function ds(R,H,ee,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)k.pushLight(R),R.castShadow&&k.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||qe.intersectsSprite(R)){J&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Qt);let ke=ge.update(R),Se=R.material;Se.visible&&I.push(R,ke,Se,ee,Tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||qe.intersectsObject(R))){let ke=ge.update(R),Se=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Tt.copy(ke.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(Qt)),Array.isArray(Se)){let Oe=ke.groups;for(let Be=0,Ve=Oe.length;Be<Ve;Be++){let Ue=Oe[Be],st=Se[Ue.materialIndex];st&&st.visible&&I.push(R,ke,st,ee,Tt.z,Ue)}}else Se.visible&&I.push(R,ke,Se,ee,Tt.z,null)}}let Me=R.children;for(let ke=0,Se=Me.length;ke<Se;ke++)ds(Me[ke],H,ee,J)}function dl(R,H,ee,J){let{opaque:X,transmissive:Me,transparent:ke}=R;k.setupLightsView(ee),Pe===!0&&Ee.setGlobalState(A.clippingPlanes,ee),J&&De.viewport(ie.copy(J)),X.length>0&&Br(X,H,ee),Me.length>0&&Br(Me,H,ee),ke.length>0&&Br(ke,H,ee),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Js(R,H,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[J.id]===void 0){let st=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[J.id]=new Pi(1,1,{generateMipmaps:!0,type:st?Dr:$n,minFilter:lr,samples:ht.samples,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Me=k.state.transmissionRenderTarget[J.id],ke=J.viewport||ie;Me.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Oe=A.getActiveCubeFace(),Be=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(be),ve=A.getClearAlpha(),ve<1&&A.setClearColor(16777215,.5),A.clear(),Je&&_e.render(ee);let Ve=A.toneMapping;A.toneMapping=Ni;let Ue=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),k.setupLightsView(J),Pe===!0&&Ee.setGlobalState(A.clippingPlanes,J),Br(R,ee,J),B.updateMultisampleRenderTarget(Me),B.updateRenderTargetMipmap(Me),ft.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Lt=0,qt=H.length;Lt<qt;Lt++){let nt=H[Lt],{object:Ut,geometry:We,material:Dt,group:Rt}=nt;if(Dt.side===ji&&Ut.layers.test(J.layers)){let ei=Dt.side;Dt.side=si,Dt.needsUpdate=!0,Bo(Ut,ee,J,We,Dt,Rt),Dt.side=ei,Dt.needsUpdate=!0,st=!0}}st===!0&&(B.updateMultisampleRenderTarget(Me),B.updateRenderTargetMipmap(Me))}A.setRenderTarget(Se,Oe,Be),A.setClearColor(be,ve),Ue!==void 0&&(J.viewport=Ue),A.toneMapping=Ve}function Br(R,H,ee){let J=H.isScene===!0?H.overrideMaterial:null;for(let X=0,Me=R.length;X<Me;X++){let ke=R[X],{object:Se,geometry:Oe,group:Be}=ke,Ve=ke.material;Ve.allowOverride===!0&&J!==null&&(Ve=J),Se.layers.test(ee.layers)&&Bo(Se,H,ee,Oe,Ve,Be)}}function Bo(R,H,ee,J,X,Me){R.onBeforeRender(A,H,ee,J,X,Me),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(A,H,ee,J,R,Me),X.transparent===!0&&X.side===ji&&X.forceSinglePass===!1?(X.side=si,X.needsUpdate=!0,A.renderBufferDirect(ee,H,J,X,R,Me),X.side=sr,X.needsUpdate=!0,A.renderBufferDirect(ee,H,J,X,R,Me),X.side=ji):A.renderBufferDirect(ee,H,J,X,R,Me),R.onAfterRender(A,H,ee,J,X,Me)}function Di(R,H,ee){H.isScene!==!0&&(H=gt);let J=w.get(R),X=k.state.lights,Me=k.state.shadowsArray,ke=X.state.version,Se=ze.getParameters(R,X.state,Me,H,ee),Oe=ze.getProgramCacheKey(Se),Be=J.programs;J.environment=R.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(R.isMeshStandardMaterial?W:se).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",yi),Be=new Map,J.programs=Be);let Ve=Be.get(Oe);if(Ve!==void 0){if(J.currentProgram===Ve&&J.lightsStateVersion===ke)return Qs(R,Se),Ve}else Se.uniforms=ze.getUniforms(R),R.onBeforeCompile(Se,A),Ve=ze.acquireProgram(Se,Oe),Be.set(Oe,Ve),J.uniforms=Se.uniforms;let Ue=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=Ee.uniform),Qs(R,Se),J.needsLights=cr(R),J.lightsStateVersion=ke,J.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Ve,J.uniformsList=null,Ve}function hl(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=tl.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Qs(R,H){let ee=w.get(R);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function pl(R,H,ee,J,X){H.isScene!==!0&&(H=gt),B.resetTextureUnits();let Me=H.fog,ke=J.isMeshStandardMaterial?H.environment:null,Se=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Tn,Oe=(J.isMeshStandardMaterial?W:se).get(J.envMap||ke),Be=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ve=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ue=!!ee.morphAttributes.position,st=!!ee.morphAttributes.normal,Lt=!!ee.morphAttributes.color,qt=Ni;J.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(qt=A.toneMapping);let nt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ut=nt!==void 0?nt.length:0,We=w.get(J),Dt=k.state.lights;if(Pe===!0&&(ct===!0||R!==ne)){let dn=R===ne&&J.id===re;Ee.setState(J,R,dn)}let Rt=!1;J.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Dt.state.version||We.outputColorSpace!==Se||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Oe||J.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ee.numPlanes||We.numIntersection!==Ee.numIntersection)||We.vertexAlphas!==Be||We.vertexTangents!==Ve||We.morphTargets!==Ue||We.morphNormals!==st||We.morphColors!==Lt||We.toneMapping!==qt||We.morphTargetsCount!==Ut)&&(Rt=!0):(Rt=!0,We.__version=J.version);let ei=We.currentProgram;Rt===!0&&(ei=Di(J,H,X));let dr=!1,Ln=!1,Hr=!1,ot=ei.getUniforms(),Et=We.uniforms;if(De.useProgram(ei.program)&&(dr=!0,Ln=!0,Hr=!0),J.id!==re&&(re=J.id,Ln=!0),dr||ne!==R){De.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",R.projectionMatrix),ot.setValue(O,"viewMatrix",R.matrixWorldInverse);let wn=ot.map.cameraPosition;wn!==void 0&&wn.setValue(O,tt.setFromMatrixPosition(R.matrixWorld)),ht.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ot.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),ne!==R&&(ne=R,Ln=!0,Hr=!0)}if(We.needsLights&&(Dt.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Dt.state.directionalShadowMap,B),Dt.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Dt.state.spotShadowMap,B),Dt.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Dt.state.pointShadowMap,B)),X.isSkinnedMesh){ot.setOptional(O,X,"bindMatrix"),ot.setOptional(O,X,"bindMatrixInverse");let dn=X.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ot.setValue(O,"boneTexture",dn.boneTexture,B))}X.isBatchedMesh&&(ot.setOptional(O,X,"batchingTexture"),ot.setValue(O,"batchingTexture",X._matricesTexture,B),ot.setOptional(O,X,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",X._indirectTexture,B),ot.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",X._colorsTexture,B));let Dn=ee.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&rt.update(X,ee,ei),(Ln||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,ot.setValue(O,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Et.envMap.value=Oe,Et.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Et.envMapIntensity.value=H.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=CR()),Ln&&(ot.setValue(O,"toneMappingExposure",A.toneMappingExposure),We.needsLights&&ml(Et,Hr),Me&&J.fog===!0&&je.refreshFogUniforms(Et,Me),je.refreshMaterialUniforms(Et,J,He,Ze,k.state.transmissionRenderTarget[R.id]),tl.upload(O,hl(We),Et,B)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(tl.upload(O,hl(We),Et,B),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ot.setValue(O,"center",X.center),ot.setValue(O,"modelViewMatrix",X.modelViewMatrix),ot.setValue(O,"normalMatrix",X.normalMatrix),ot.setValue(O,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let dn=J.uniformsGroups;for(let wn=0,eo=dn.length;wn<eo;wn++){let Fn=dn[wn];fe.update(Fn,ei),fe.bind(Fn,ei)}}return ei}function ml(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function cr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,H,ee){let J=w.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),w.get(R.texture).__webglTexture=H,w.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let ee=w.get(R);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0};let fr=O.createFramebuffer();this.setRenderTarget=function(R,H=0,ee=0){q=R,z=H,Q=ee;let J=null,X=!1,Me=!1;if(R){let Se=w.get(R);if(Se.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),ie.copy(R.viewport),te.copy(R.scissor),ce=R.scissorTest,De.viewport(ie),De.scissor(te),De.setScissorTest(ce),re=-1;return}else if(Se.__webglFramebuffer===void 0)B.setupRenderTarget(R);else if(Se.__hasExternalTextures)B.rebindTextures(R,w.get(R.texture).__webglTexture,w.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ve=R.depthTexture;if(Se.__boundDepthTexture!==Ve){if(Ve!==null&&w.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(R)}}let Oe=R.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Me=!0);let Be=w.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?J=Be[H][ee]:J=Be[H],X=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?J=w.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?J=Be[ee]:J=Be,ie.copy(R.viewport),te.copy(R.scissor),ce=R.scissorTest}else ie.copy(oe).multiplyScalar(He).floor(),te.copy(ue).multiplyScalar(He).floor(),ce=Re;if(ee!==0&&(J=fr),De.bindFramebuffer(O.FRAMEBUFFER,J)&&De.drawBuffers(R,J),De.viewport(ie),De.scissor(te),De.setScissorTest(ce),X){let Se=w.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Se.__webglTexture,ee)}else if(Me){let Se=H;for(let Oe=0;Oe<R.textures.length;Oe++){let Be=w.get(R.textures[Oe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Oe,Be.__webglTexture,ee,Se)}}else if(R!==null&&ee!==0){let Se=w.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,ee)}re=-1},this.readRenderTargetPixels=function(R,H,ee,J,X,Me,ke,Se=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke]),Oe){De.bindFramebuffer(O.FRAMEBUFFER,Oe);try{let Be=R.textures[Se],Ve=Be.format,Ue=Be.type;if(!ht.textureFormatReadable(Ve)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Ue)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&ee>=0&&ee<=R.height-X&&(R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se),O.readPixels(H,ee,J,X,pe.convert(Ve),pe.convert(Ue),Me))}finally{let Be=q!==null?w.get(q).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,H,ee,J,X,Me,ke,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Oe=Oe[ke]),Oe)if(H>=0&&H<=R.width-J&&ee>=0&&ee<=R.height-X){De.bindFramebuffer(O.FRAMEBUFFER,Oe);let Be=R.textures[Se],Ve=Be.format,Ue=Be.type;if(!ht.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se),O.readPixels(H,ee,J,X,pe.convert(Ve),pe.convert(Ue),0);let Lt=q!==null?w.get(q).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Lt);let qt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await G_(O,qt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.deleteBuffer(st),O.deleteSync(qt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,ee=0){let J=Math.pow(2,-ee),X=Math.floor(R.image.width*J),Me=Math.floor(R.image.height*J),ke=H!==null?H.x:0,Se=H!==null?H.y:0;B.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,ee,0,0,ke,Se,X,Me),De.unbindTexture()};let Zs=O.createFramebuffer(),gl=O.createFramebuffer();this.copyTextureToTexture=function(R,H,ee=null,J=null,X=0,Me=null){Me===null&&(X!==0?(Fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=X,X=0):Me=0);let ke,Se,Oe,Be,Ve,Ue,st,Lt,qt,nt=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(ee!==null)ke=ee.max.x-ee.min.x,Se=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,Be=ee.min.x,Ve=ee.min.y,Ue=ee.isBox3?ee.min.z:0;else{let Dn=Math.pow(2,-X);ke=Math.floor(nt.width*Dn),Se=Math.floor(nt.height*Dn),R.isDataArrayTexture?Oe=nt.depth:R.isData3DTexture?Oe=Math.floor(nt.depth*Dn):Oe=1,Be=0,Ve=0,Ue=0}J!==null?(st=J.x,Lt=J.y,qt=J.z):(st=0,Lt=0,qt=0);let Ut=pe.convert(H.format),We=pe.convert(H.type),Dt;H.isData3DTexture?(B.setTexture3D(H,0),Dt=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(B.setTexture2DArray(H,0),Dt=O.TEXTURE_2D_ARRAY):(B.setTexture2D(H,0),Dt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Rt=O.getParameter(O.UNPACK_ROW_LENGTH),ei=O.getParameter(O.UNPACK_IMAGE_HEIGHT),dr=O.getParameter(O.UNPACK_SKIP_PIXELS),Ln=O.getParameter(O.UNPACK_SKIP_ROWS),Hr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,nt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,nt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ue);let ot=R.isDataArrayTexture||R.isData3DTexture,Et=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Dn=w.get(R),dn=w.get(H),wn=w.get(Dn.__renderTarget),eo=w.get(dn.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,wn.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,eo.__webglFramebuffer);for(let Fn=0;Fn<Oe;Fn++)ot&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,w.get(R).__webglTexture,X,Ue+Fn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,w.get(H).__webglTexture,Me,qt+Fn)),O.blitFramebuffer(Be,Ve,ke,Se,st,Lt,ke,Se,O.DEPTH_BUFFER_BIT,O.NEAREST);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||w.has(R)){let Dn=w.get(R),dn=w.get(H);De.bindFramebuffer(O.READ_FRAMEBUFFER,Zs),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,gl);for(let wn=0;wn<Oe;wn++)ot?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dn.__webglTexture,X,Ue+wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dn.__webglTexture,X),Et?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,Me,qt+wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,Me),X!==0?O.blitFramebuffer(Be,Ve,ke,Se,st,Lt,ke,Se,O.COLOR_BUFFER_BIT,O.NEAREST):Et?O.copyTexSubImage3D(Dt,Me,st,Lt,qt+wn,Be,Ve,ke,Se):O.copyTexSubImage2D(Dt,Me,st,Lt,Be,Ve,ke,Se);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Et?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Dt,Me,st,Lt,qt,ke,Se,Oe,Ut,We,nt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,Me,st,Lt,qt,ke,Se,Oe,Ut,nt.data):O.texSubImage3D(Dt,Me,st,Lt,qt,ke,Se,Oe,Ut,We,nt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,st,Lt,ke,Se,Ut,We,nt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,st,Lt,nt.width,nt.height,Ut,nt.data):O.texSubImage2D(O.TEXTURE_2D,Me,st,Lt,ke,Se,Ut,We,nt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Rt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ei),O.pixelStorei(O.UNPACK_SKIP_PIXELS,dr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ln),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Hr),Me===0&&H.generateMipmaps&&O.generateMipmap(Dt),De.unbindTexture()},this.initRenderTarget=function(R){w.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),De.unbindTexture()},this.resetState=function(){z=0,Q=0,q=null,De.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Kd=Tr(gg());var Dx=Tr(Cs(),1),Fx=Tr(Px(),1);var kx=s=>{let e,t=new Set,i=(h,b)=>{let g=typeof h=="function"?h(e):h;if(!Object.is(g,e)){let v=e;e=b??(typeof g!="object"||g===null)?g:Object.assign({},e,g),t.forEach(_=>_(e,v))}},o=()=>e,f={setState:i,getState:o,getInitialState:()=>d,subscribe:h=>(t.add(h),()=>t.delete(h))},d=e=s(i,o,f);return f},Nx=(s=>s?kx(s):kx);var{useSyncExternalStoreWithSelector:KR}=Fx.default,$R=s=>s;function JR(s,e=$R,t){let i=KR(s.subscribe,s.getState,s.getInitialState,e,t);return Dx.default.useDebugValue(i),i}var Lx=(s,e)=>{let t=Nx(s),i=(o,a=e)=>JR(t,o,a);return Object.assign(i,t),i},zx=((s,e)=>s?Lx(s,e):Lx);var QR=s=>typeof s=="object"&&typeof s.then=="function",zo=[];function Ox(s,e,t=(i,o)=>i===o){if(s===e)return!0;if(!s||!e)return!1;let i=s.length;if(e.length!==i)return!1;for(let o=0;o<i;o++)if(!t(s[o],e[o]))return!1;return!0}function Ux(s,e=null,t=!1,i={}){e===null&&(e=[s]);for(let a of zo)if(Ox(e,a.keys,a.equal)){if(t)return;if(Object.prototype.hasOwnProperty.call(a,"error"))throw a.error;if(Object.prototype.hasOwnProperty.call(a,"response"))return i.lifespan&&i.lifespan>0&&(a.timeout&&clearTimeout(a.timeout),a.timeout=setTimeout(a.remove,i.lifespan)),a.response;if(!t)throw a.promise}let o={keys:e,equal:i.equal,remove:()=>{let a=zo.indexOf(o);a!==-1&&zo.splice(a,1)},promise:(QR(s)?s:s(...e)).then(a=>{o.response=a,i.lifespan&&i.lifespan>0&&(o.timeout=setTimeout(o.remove,i.lifespan))}).catch(a=>o.error=a)};if(zo.push(o),!t)throw o.promise}var Bx=(s,e,t)=>Ux(s,e,!1,t),Hx=(s,e,t)=>{Ux(s,e,!0,t)};var Vx=s=>{if(s===void 0||s.length===0)zo.splice(0,zo.length);else{let e=zo.find(t=>Ox(s,t.keys,t.equal));e&&e.remove()}};var Wn=Tr(Eg());var Ug=((s,e)=>typeof window<"u"&&(((s=window.document)==null?void 0:s.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?tn.useLayoutEffect:tn.useEffect;function e3(s){let e=tn.useRef(s);return Ug(()=>{e.current=s},[s]),e}function Bg(s){let e=s.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}var hS=s=>s&&s.isOrthographicCamera;var t3=s=>s!=null&&(typeof s=="string"||typeof s=="number"||s.isColor),eS=()=>{};function Hg(s){var e;let t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(s)?Math.min(Math.max(s[0],t),s[1]):s}function n3(s){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e,t=()=>{try{var a,u;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((a=e)==null?void 0:a.addEventListener)=="function"?e.addEventListener("change",o):(u=e)==null||u.addListener==null||u.addListener(o)}catch{e=void 0}},i=()=>{var a,u;typeof((a=e)==null?void 0:a.removeEventListener)=="function"?e.removeEventListener("change",o):(u=e)==null||u.removeListener==null||u.removeListener(o),e=void 0},o=()=>{i(),t(),s()};return t(),i}var mn={obj:s=>s===Object(s)&&!mn.arr(s)&&typeof s!="function",fun:s=>typeof s=="function",str:s=>typeof s=="string",num:s=>typeof s=="number",boo:s=>typeof s=="boolean",und:s=>s===void 0,nul:s=>s===null,arr:s=>Array.isArray(s),equ(s,e,{arrays:t="shallow",objects:i="reference",strict:o=!0}={}){if(typeof s!=typeof e||!!s!=!!e)return!1;if(mn.str(s)||mn.num(s)||mn.boo(s))return s===e;let a=mn.obj(s);if(a&&i==="reference")return s===e;let u=mn.arr(s);if(u&&t==="reference")return s===e;if((u||a)&&s===e)return!0;let f;for(f in s)if(!(f in e))return!1;if(a&&t==="shallow"&&i==="shallow"){for(f in o?e:s)if(!mn.equ(s[f],e[f],{strict:o,objects:"reference"}))return!1}else for(f in o?e:s)if(s[f]!==e[f])return!1;if(mn.und(f)){if(u&&s.length===0&&e.length===0||a&&Object.keys(s).length===0&&Object.keys(e).length===0)return!0;if(s!==e)return!1}return!0}};function pS(s){let e={nodes:{},materials:{},meshes:{}};return s&&s.traverse(t=>{t.name&&(e.nodes[t.name]=t),t.material&&!e.materials[t.material.name]&&(e.materials[t.material.name]=t.material),t.isMesh&&!e.meshes[t.name]&&(e.meshes[t.name]=t)}),e}function mS(s){s.type!=="Scene"&&(s.dispose==null||s.dispose());for(let e in s){let t=s[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}var gS=["children","key","ref"];function Ng(s){let e={};for(let t in s)gS.includes(t)||(e[t]=s[t]);return e}function Wd(s,e,t,i){let o=s,a=o?.__r3f;return a||(a={root:e,type:t,parent:null,children:[],props:Ng(i),object:o,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},o&&(o.__r3f=a)),a}function Uu(s,e){if(!e.includes("-"))return{root:s,key:e,target:s[e]};if(e in s)return{root:s,key:e,target:s[e]};let t=s,i=e.split("-");for(let o of i){if(typeof t!="object"||t===null){if(t!==void 0){let a=i.slice(i.indexOf(o)).join("-");return{root:t,key:a,target:void 0}}return{root:s,key:e,target:void 0}}e=o,s=t,t=t[e]}return{root:s,key:e,target:t}}var tS=/-\d+$/;function jd(s,e){if(mn.str(e.props.attach)){if(tS.test(e.props.attach)){let o=e.props.attach.replace(tS,""),{root:a,key:u}=Uu(s.object,o);Array.isArray(a[u])||(a[u]=[])}let{root:t,key:i}=Uu(s.object,e.props.attach);e.previousAttach=t[i],t[i]=e.object}else mn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(s.object,e.object))}function qd(s,e){if(mn.str(e.props.attach)){let{root:t,key:i}=Uu(s.object,e.props.attach),o=e.previousAttach;o===void 0?delete t[i]:t[i]=o}else e.previousAttach==null||e.previousAttach(s.object,e.object);delete e.previousAttach}var Lg=[...gS,"args","dispose","attach","object","onUpdate","dispose"],nS=new Map;function i3(s){let e=nS.get(s.constructor);try{e||(e=new s.constructor,nS.set(s.constructor,e))}catch{}return e}function r3(s,e){let t={};for(let i in e)if(!Lg.includes(i)&&!mn.equ(e[i],s.props[i])){t[i]=e[i];for(let o in e)o.startsWith(`${i}-`)&&(t[o]=e[o])}for(let i in s.props){if(Lg.includes(i)||e.hasOwnProperty(i))continue;let{root:o,key:a}=Uu(s.object,i);if(o.constructor&&o.constructor.length===0){let u=i3(o);mn.und(u)||(t[i]=u[a])}else t[i]=0}return t}var s3=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],o3=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function qs(s,e){var t;let i=s.__r3f,o=i&&Bg(i).getState(),a=i?.eventCount;for(let f in e){let d=e[f];if(Lg.includes(f))continue;if(i&&o3.test(f)){typeof d=="function"?i.handlers[f]=d:delete i.handlers[f],i.eventCount=Object.keys(i.handlers).length;continue}if(d===void 0)continue;if(f==="visible"&&i!=null&&i.isHidden&&i.previousVisible!==void 0){i.previousVisible=d;continue}let{root:h,key:b,target:g}=Uu(s,f);if(g===void 0&&(typeof h!="object"||h===null))throw Error(`R3F: Cannot set "${f}". Ensure it is an object before setting "${b}".`);if(g instanceof rs&&d instanceof rs)g.mask=d.mask;else if(g instanceof $e&&t3(d))g.set(d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&typeof g.copy=="function"&&d!=null&&d.constructor&&g.constructor===d.constructor)g.copy(d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&Array.isArray(d))typeof g.fromArray=="function"?g.fromArray(d):g.set(...d);else if(g!==null&&typeof g=="object"&&typeof g.set=="function"&&typeof d=="number")typeof g.setScalar=="function"?g.setScalar(d):g.set(d);else if(h instanceof Gn&&b==="uniforms"&&mn.obj(d)){mn.obj(h.uniforms)||(h.uniforms={});let v=h.uniforms,_=d;for(let S in _){let T=_[S],x=v[S];x?Object.assign(x,T):v[S]={...T}}}else{var u;h[b]=d,o&&!o.linear&&s3.includes(b)&&(u=h[b])!=null&&u.isTexture&&h[b].format===oi&&h[b].type===$n&&(h[b].colorSpace=cn)}}if(i!=null&&i.parent&&o!=null&&o.internal&&(t=i.object)!=null&&t.isObject3D&&a!==i.eventCount){let f=i.object,d=o.internal.interaction.indexOf(f);d>-1&&o.internal.interaction.splice(d,1),i.eventCount&&f.raycast!==null&&o.internal.interaction.push(f)}return i&&i.props.attach===void 0&&(i.object.isBufferGeometry?i.props.attach="geometry":i.object.isMaterial&&(i.props.attach="material")),i&&Hu(i),s}function Hu(s){var e;if(!s.parent)return;s.props.onUpdate==null||s.props.onUpdate(s.object);let t=(e=s.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function a3(s,e){s.manual||(hS(s)?(s.left=e.width/-2,s.right=e.width/2,s.top=e.height/2,s.bottom=e.height/-2):s.aspect=e.width/e.height,s.updateProjectionMatrix())}var ai=s=>s?.isObject3D;function l3(s){return(s.eventObject||s.object).uuid+"/"+s.index+s.instanceId}function u3(s,e,t,i){let o=t.get(e);o&&(t.delete(e),t.size===0&&(s.delete(i),o.target.releasePointerCapture(i)))}function c3(s,e,t){let{internal:i}=s.getState();for(let o=0;o<i.interaction.length;o++)i.interaction[o]===e&&(i.interaction[o]=t);for(let o=0;o<i.initialHits.length;o++)i.initialHits[o]===e&&(i.initialHits[o]=t);i.hovered.forEach((o,a)=>{if(o.eventObject===e||o.object===e){i.hovered.delete(a);let u={...o,eventObject:o.eventObject===e?t:o.eventObject,object:o.object===e?t:o.object};i.hovered.set(l3(u),u)}}),i.capturedMap.forEach(o=>{for(let[a,u]of Array.from(o)){let{intersection:f}=u;a!==e&&f.object!==e&&f.eventObject!==e||(a===e&&o.delete(a),o.set(a===e?t:a,{...u,intersection:{...f,object:f.object===e?t:f.object,eventObject:f.eventObject===e?t:f.eventObject}}))}})}function f3(s,e){let{internal:t}=s.getState();t.interaction=t.interaction.filter(i=>i!==e),t.initialHits=t.initialHits.filter(i=>i!==e),t.hovered.forEach((i,o)=>{(i.eventObject===e||i.object===e)&&t.hovered.delete(o)}),t.capturedMap.forEach((i,o)=>{u3(t.capturedMap,e,i,o)})}var Vg=s=>typeof s?.then=="function",d3=s=>Object.assign(Promise.resolve(s),{status:"fulfilled",value:s}),h3=s=>{let e=Promise.reject(s);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:s})},p3=()=>{let s,e,t=new Promise((i,o)=>{s=a=>{Object.assign(t,{status:"fulfilled",value:a}),i(a)},e=a=>{Object.assign(t,{status:"rejected",reason:a}),o(a)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:s,reject:e}},Gg=s=>!!(s!=null&&s.render);function m3(s,e){let t={canvas:s,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):Gg(e)?e:new nl({...t,...e})}function g3(s){if((s.hasInitialized==null?void 0:s.hasInitialized())===!1)return;let e=Ou(()=>{var t;return s.dispose?s.dispose():(t=s.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(Vg(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>Ou(()=>s.forceContextLoss==null?void 0:s.forceContextLoss()));Ou(()=>s.forceContextLoss==null?void 0:s.forceContextLoss())}function b3(s,e){if(s){if(e)return g3(s);Ou(()=>{var t;return(t=s.renderLists)==null||t.dispose==null?void 0:t.dispose()}),Ou(()=>s.forceContextLoss==null?void 0:s.forceContextLoss())}}function Ou(s){try{return s()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}var Wg=tn.createContext(null),v3=(s,e)=>{let t=zx((f,d)=>{let h=new V,b=new V,g=new V;function v(y=d().camera,E=b,C=d().size){let{width:I,height:k,top:L,left:F}=C,j=I/k;E.isVector3?g.copy(E):g.set(...E);let A=y.getWorldPosition(h).distanceTo(g);if(hS(y))return{width:I/y.zoom,height:k/y.zoom,top:L,left:F,factor:1,distance:A,aspect:j};{let P=y.fov*Math.PI/180,z=2*Math.tan(P/2)*A,Q=z*(I/k);return{width:Q,height:z,top:L,left:F,factor:I/Q,distance:A,aspect:j}}}let _,S=y=>f(E=>({performance:{...E.performance,current:y}})),T=new vt;return{set:f,get:d,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(y=1)=>s(d(),y),advance:(y,E)=>e(y,E,d()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Su,pointer:T,mouse:T,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let y=d();_&&clearTimeout(_),y.performance.current!==y.performance.min&&S(y.performance.min),_=setTimeout(()=>S(d().performance.max),y.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:v},setEvents:y=>f(E=>({...E,events:{...E.events,...y}})),setSize:(y,E,C=0,I=0)=>{let k=d().camera,L={width:y,height:E,top:C,left:I};f(F=>({size:L,viewport:{...F.viewport,...v(k,b,L)}}))},setDpr:y=>f(E=>{let C=Hg(y);return{viewport:{...E.viewport,dpr:C,initialDpr:E.viewport.initialDpr||C}}}),setFrameloop:(y="always")=>{let E=d().clock;E.stop(),E.elapsedTime=0,y!=="never"&&(E.start(),E.elapsedTime=0),f(()=>({frameloop:y}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:tn.createRef(),active:!1,frames:0,priority:0,subscribe:(y,E,C)=>{let I=d().internal;return I.priority=I.priority+(E>0?1:0),I.subscribers.push({ref:y,priority:E,store:C}),I.subscribers=I.subscribers.sort((k,L)=>k.priority-L.priority),()=>{let k=d().internal;k!=null&&k.subscribers&&(k.priority=k.priority-(E>0?1:0),k.subscribers=k.subscribers.filter(L=>L.ref!==y))}}}}}),i=t.getState(),o=i.size,a=i.viewport.dpr,u=i.camera;return t.subscribe(()=>{let{camera:f,size:d,viewport:h,gl:b,set:g}=t.getState();if(d.width!==o.width||d.height!==o.height||h.dpr!==a){o=d,a=h.dpr,a3(f,d),h.dpr>0&&b.setPixelRatio(h.dpr);let v=typeof HTMLCanvasElement<"u"&&b.domElement instanceof HTMLCanvasElement;b.setSize(d.width,d.height,v)}f!==u&&(u=f,g(v=>({viewport:{...v.viewport,...v.viewport.getCurrentViewport(f)}})))}),t.subscribe(f=>s(f)),t};function bS(){let s=tn.useContext(Wg);if(!s)throw new Error("R3F: Hooks can only be used within the Canvas component!");return s}function jg(s,e=0){let t=bS(),i=t.getState().internal.subscribe,o=e3(s);return Ug(()=>i(o,e,t),[e,i,t]),null}var iS=new WeakMap,y3=s=>{var e;return typeof s=="function"&&(s==null||(e=s.prototype)==null?void 0:e.constructor)===s};function vS(s,e){return function(t,...i){let o;return y3(t)?(o=iS.get(t),o||(o=new t,iS.set(t,o))):o=t,s&&s(o),Promise.all(i.map(a=>new Promise((u,f)=>o.load(a,d=>{ai(d?.scene)&&Object.assign(d,pS(d.scene)),u(d)},e,d=>f(new Error(`Could not load ${a}: ${d?.message}`))))))}}function qg(s,e,t,i){let o=Array.isArray(e)?e:[e],a=Bx(vS(t,i),[s,...o],{equal:mn.equ});return Array.isArray(e)?a:a[0]}qg.preload=function(s,e,t){let i=Array.isArray(e)?e:[e];return Hx(vS(t),[s,...i])};qg.clear=function(s,e){let t=Array.isArray(e)?e:[e];return Vx([s,...t])};/**
 * @license React
 * react-reconciler-constants.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _3=1,rS=8,Gd=32,sS=2,x3=268435456,S3={objects:"shallow"};function w3(s,e){if(!e&&typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement&&s.parentElement){let{width:t,height:i,top:o,left:a}=s.parentElement.getBoundingClientRect();return{width:t,height:i,top:o,left:a}}else if(!e&&typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas)return{width:s.width,height:s.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function M3({store:s,configuration:e},t,i){let{gl:o,scene:a,camera:u,shadows:f=!1,linear:d=!1,flat:h=!1,legacy:b=!1,frameloop:g="always",dpr:v=[1,2],performance:_,onPointerMissed:S}=i,T=w3(t,i.size),x={...i,shadows:f,linear:d,flat:h,legacy:b,frameloop:g,size:T},y=s.getState(),E=y.gl,C=e.previous,I=P=>!C||!mn.equ(x[P],C[P],S3);e.previous=void 0;let k=y.raycaster;if(k||y.set({raycaster:k=new wu}),I("raycaster")){var L;let{params:P,...z}=(L=i.raycaster)!=null?L:{};qs(k,{...z,params:{...k.params,...P}})}if(!y.camera||y.camera===e.camera&&I("camera")){e.camera=u;let P=u?.isCamera,z=P?u:i.orthographic?new Nr(0,0,0,0,.1,1e3):new fn(75,0,.1,1e3);P||(z.position.z=5,u&&(qs(z,u),z.manual||("aspect"in u||"left"in u||"right"in u||"bottom"in u||"top"in u)&&(z.manual=!0,z.updateProjectionMatrix())),!y.camera&&!(u!=null&&u.rotation)&&z.lookAt(0,0,0)),y.set({camera:z}),k.camera=z}if(!y.scene){let P;a!=null&&a.isScene?(P=a,Wd(P,s,"",{})):(P=new Eo,Wd(P,s,"",{}),a&&qs(P,a)),y.set({scene:P})}if(i.events&&!y.events.handlers&&y.set({events:i.events(s)}),I("size")&&y.setSize(T.width,T.height,T.top,T.left),y.viewport.dpr!==Hg(v)&&y.setDpr(v),I("frameloop")&&y.setFrameloop(g),I("onPointerMissed")&&y.set({onPointerMissed:S}),_&&I("performance")&&y.set(P=>({performance:{...P.performance,..._}})),!y.xr){var F;let P=(q,re)=>{let ne=s.getState();ne.frameloop!=="never"&&$g(q,!0,ne,re)},z=()=>{let q=s.getState();q.gl.xr.enabled=q.gl.xr.isPresenting,q.gl.xr.setAnimationLoop(q.gl.xr.isPresenting?P:null),q.gl.xr.isPresenting||Jd(q)},Q={connect(){let q=s.getState().gl;q.xr.addEventListener("sessionstart",z),q.xr.addEventListener("sessionend",z)},disconnect(){let q=s.getState().gl;q.xr.removeEventListener("sessionstart",z),q.xr.removeEventListener("sessionend",z)}};typeof((F=E.xr)==null?void 0:F.addEventListener)=="function"&&Q.connect(),y.set({xr:Q})}if(E.shadowMap&&I("shadows")){let P=E.shadowMap.enabled,z=E.shadowMap.type;if(E.shadowMap.enabled=!!f,mn.boo(f))E.shadowMap.type=Ka;else if(mn.str(f)){var j;let Q={basic:Cm,percentage:Ro,soft:Ka,variance:Hs};E.shadowMap.type=(j=Q[f])!=null?j:Ka}else mn.obj(f)&&Object.assign(E.shadowMap,f);(P!==E.shadowMap.enabled||z!==E.shadowMap.type)&&(E.shadowMap.needsUpdate=!0)}let A=o&&!mn.fun(o)&&!Gg(o)?o:void 0;I("legacy")&&(mt.enabled=!b,y.set({legacy:b})),I("linear")&&(A?.outputColorSpace===void 0&&(E.outputColorSpace=d?Tn:cn),y.set({linear:d})),I("flat")&&(A?.toneMapping===void 0&&(E.toneMapping=h?Ni:Mu),y.set({flat:h})),A&&I("gl")&&qs(E,A),e.previous=x}function T3(s){let e=()=>{var o;return(o=s.store.getState().gl)==null?void 0:o.xr},t=()=>{var o,a,u,f;let d=s.store.getState();if((o=e())!=null&&o.isPresenting||(a=e())!=null&&a.getSession!=null&&a.getSession()){e().addEventListener("sessionend",t);return}(u=e())==null||u.removeEventListener==null||u.removeEventListener("sessionend",t);let h=s.configuration.previous;if(!h)return;let b=(f=h.dpr)!=null?f:[1,2];d.viewport.dpr!==Hg(b)&&d.setDpr(b)},i=n3(t);return()=>{var o;i(),(o=e())==null||o.removeEventListener==null||o.removeEventListener("sessionend",t)}}var E3={name:"@react-three/fiber",version:"9.8.2",description:"A React renderer for Threejs",keywords:["react","renderer","fiber","three","threejs"],author:"Paul Henschel (https://github.com/drcmda)",license:"MIT",maintainers:["Josh Ellis (https://github.com/joshuaellis)","Cody Bennett (https://github.com/codyjasonbennett)","Kris Baumgarter (https://github.com/krispya)"],bugs:{url:"https://github.com/pmndrs/react-three-fiber/issues"},homepage:"https://github.com/pmndrs/react-three-fiber#readme",repository:{type:"git",url:"git+https://github.com/pmndrs/react-three-fiber.git"},collective:{type:"opencollective",url:"https://opencollective.com/react-three-fiber"},main:"dist/react-three-fiber.cjs.js",module:"dist/react-three-fiber.esm.js",types:"dist/react-three-fiber.cjs.d.ts","react-native":"native/dist/react-three-fiber-native.cjs.js",files:["dist","native","react-reconciler","CHANGELOG.md"],sideEffects:!1,preconstruct:{entrypoints:["index.tsx","native.tsx"]},scripts:{prebuild:"cp ../../readme.md readme.md"},devDependencies:{"@types/react-reconciler":"^0.33.0","react-reconciler":"^0.34.0"},dependencies:{"@babel/runtime":"^7.17.8","@types/webxr":"*","base64-js":"^1.5.1",buffer:"^6.0.3","its-fine":"^2.1.1","react-use-measure":"^2.1.7",scheduler:"^0.28.0","suspend-react":"^0.1.3","use-sync-external-store":"^1.4.0",zustand:"^5.0.3"},peerDependencies:{expo:">=43.0","expo-asset":">=8.4","expo-file-system":">=11.0","expo-gl":">=11.0",react:">=19 <19.4","react-dom":">=19 <19.4","react-native":">=0.78",three:">=0.156"},peerDependenciesMeta:{"react-dom":{optional:!0},"react-native":{optional:!0},expo:{optional:!0},"expo-asset":{optional:!0},"expo-file-system":{optional:!0},"expo-gl":{optional:!0}}};function A3(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var oS={exports:{}},Dg={exports:{}};/**
* @license React
* react-reconciler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/Dg.exports;var aS;function C3(){return aS||(aS=1,(function(s){s.exports=function(e){function t(n,r,l,c){return new o1(n,r,l,c)}function i(){}function o(n){var r="https://react.dev/errors/"+n;if(1<arguments.length){r+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(n){for(var r=n,l=r;l&&!l.alternate;)r=l,(r.flags&4098)!==0&&(n=r.return),l=r.return;for(;r.return;)r=r.return;return r.tag===3?n:null}function u(n){if(a(n)!==n)throw Error(o(188))}function f(n){var r=n.alternate;if(!r){if(r=a(n),r===null)throw Error(o(188));return r!==n?null:n}for(var l=n,c=r;;){var p=l.return;if(p===null)break;var m=p.alternate;if(m===null){if(c=p.return,c!==null){l=c;continue}break}if(p.child===m.child){for(m=p.child;m;){if(m===l)return u(p),n;if(m===c)return u(p),r;m=m.sibling}throw Error(o(188))}if(l.return!==c.return)l=p,c=m;else{for(var M=!1,D=p.child;D;){if(D===l){M=!0,l=p,c=m;break}if(D===c){M=!0,c=p,l=m;break}D=D.sibling}if(!M){for(D=m.child;D;){if(D===l){M=!0,l=m,c=p;break}if(D===c){M=!0,c=m,l=p;break}D=D.sibling}if(!M)throw Error(o(189))}}if(l.alternate!==c)throw Error(o(190))}if(l.tag!==3)throw Error(o(188));return l.stateNode.current===l?n:r}function d(n){var r=n.tag;if(r===5||r===26||r===27||r===6)return n;for(n=n.child;n!==null;){if(r=d(n),r!==null)return r;n=n.sibling}return null}function h(n){var r=n.tag;if(r===5||r===26||r===27||r===6)return n;for(n=n.child;n!==null;){if(n.tag!==4&&(r=h(n),r!==null))return r;n=n.sibling}return null}function b(n){return n===null||typeof n!="object"?null:(n=Cv&&n[Cv]||n["@@iterator"],typeof n=="function"?n:null)}function g(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===h1?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case $o:return"Fragment";case ep:return"Profiler";case Ev:return"StrictMode";case np:return"Suspense";case ip:return"SuspenseList";case sp:return"Activity";case op:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Ko:return"Portal";case Wr:return n.displayName||"Context";case Av:return(n._context.displayName||"Context")+".Consumer";case tp:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case rp:return r=n.displayName||null,r!==null?r:g(n.type)||"Memo";case bs:r=n._payload,n=n._init;try{return g(n(r))}catch{}}return null}function v(n){return{current:n}}function _(n){0>Zo||(n.current=pp[Zo],pp[Zo]=null,Zo--)}function S(n,r){Zo++,pp[Zo]=n.current,n.current=r}function T(n){return n>>>=0,n===0?32:31-(eM(n)/tM|0)|0}function x(n){var r=n&42;if(r!==0)return r;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function y(n,r,l){var c=n.pendingLanes;if(c===0)return 0;var p=0,m=n.suspendedLanes,M=n.pingedLanes;n=n.warmLanes;var D=c&134217727;return D!==0?(c=D&~m,c!==0?p=x(c):(M&=D,M!==0?p=x(M):l||(l=D&~n,l!==0&&(p=x(l))))):(D=c&~m,D!==0?p=x(D):M!==0?p=x(M):l||(l=c&~n,l!==0&&(p=x(l)))),p===0?0:r!==0&&r!==p&&(r&m)===0&&(m=p&-p,l=r&-r,m>=l||m===32&&(l&4194048)!==0)?r:p}function E(n,r){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&r)===0}function C(n,r){(r&8)!==0&&(r|=r&32);var l=n.entangledLanes;if(l!==0)for(n=n.entanglements,l&=r;0<l;){var c=31-wi(l),p=1<<c;r|=n[c],l&=~p}return r}function I(n,r){switch(n){case 1:case 2:case 4:case 8:case 64:return r+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function k(){var n=yc;return yc<<=1,(yc&62914560)===0&&(yc=4194304),n}function L(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function F(n,r){n.pendingLanes|=r,r!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function j(n,r,l,c,p,m){var M=n.pendingLanes;n.pendingLanes=l,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=l,n.entangledLanes&=l,n.errorRecoveryDisabledLanes&=l,n.shellSuspendCounter=0;var D=n.entanglements,$=n.expirationTimes,ae=n.hiddenUpdates;for(l=M&~l;0<l;){var he=31-wi(l),we=1<<he;D[he]=0,$[he]=-1;var Le=ae[he];if(Le!==null)for(ae[he]=null,he=0;he<Le.length;he++){var bt=Le[he];bt!==null&&(bt.lane&=-536870913)}l&=~we}c!==0&&A(n,c,0),m!==0&&p===0&&n.tag!==0&&(n.suspendedLanes|=m&~(M&~r))}function A(n,r,l){n.pendingLanes|=r,n.suspendedLanes&=~r;var c=31-wi(r);n.entangledLanes|=r,n.entanglements[c]=n.entanglements[c]|1073741824|l&261930}function P(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var c=31-wi(l),p=1<<c;p&r|n[c]&r&&(n[c]|=r),l&=~p}}function z(n,r){var l=r&-r;return l=(l&42)!==0?1:Q(l),(l&(n.suspendedLanes|r))!==0?0:l}function Q(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function q(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function re(n){if(typeof oM=="function"&&aM(n),Mi&&typeof Mi.setStrictMode=="function")try{Mi.setStrictMode(Rl,n)}catch{}}function ne(n,r){if(n.name!=null&&n.name!=="auto")return n.name;if(r.autoName!==null)return r.autoName;n=Qi.identifierPrefix;var l=lM++;return n="_"+n+"t_"+l.toString(32)+"_",r.autoName=n}function ie(n){var r;if(n==null||typeof n=="string")return n;var l=null,c=ma;if(c!==null)for(var p=0;p<c.length;p++){var m=n[c[p]];if(m!=null){if(m==="none")return"none";l=l==null?m:l+(" "+m)}}return(r=l)!=null?r:n.default}function te(n,r){return n=ie(n),r=ie(r),r==null?n==="auto"?null:n:r==="auto"?null:r}function ce(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}function be(n){if(bp===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);bp=r&&r[1]||"",iy=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bp+n+iy}function ve(n,r){if(!n||vp)return"";vp=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(r){var we=function(){throw Error()};if(Object.defineProperty(we.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(we,[])}catch(Nt){var Le=Nt}Reflect.construct(n,[],we)}else{try{we.call()}catch(Nt){Le=Nt}we=!1;try{var bt=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),we=!0,new n}finally{we&&(bt!==void 0?Object.defineProperty(n.prototype,"props",bt):delete n.prototype.props)}}}else{try{throw Error()}catch(Nt){Le=Nt}(we=n())&&typeof we.catch=="function"&&we.catch(function(){})}}catch(Nt){if(Nt&&Le&&typeof Nt.stack=="string")return[Nt.stack,Le.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=c.DetermineComponentFrameRoot(),M=m[0],D=m[1];if(M&&D){var $=M.split(`
`),ae=D.split(`
`);for(p=c=0;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;for(;p<ae.length&&!ae[p].includes("DetermineComponentFrameRoot");)p++;if(c===$.length||p===ae.length)for(c=$.length-1,p=ae.length-1;1<=c&&0<=p&&$[c]!==ae[p];)p--;for(;1<=c&&0<=p;c--,p--)if($[c]!==ae[p]){if(c!==1||p!==1)do if(c--,p--,0>p||$[c]!==ae[p]){var he=`
`+$[c].replace(" at new "," at ");return n.displayName&&he.includes("<anonymous>")&&(he=he.replace("<anonymous>",n.displayName)),he}while(1<=c&&0<=p);break}}}finally{vp=!1,Error.prepareStackTrace=l}return(l=n?n.displayName||n.name:"")?be(l):""}function Ce(n,r){switch(n.tag){case 26:case 27:case 5:return be(n.type);case 16:return be("Lazy");case 13:return n.child!==r&&r!==null?be("Suspense Fallback"):be("Suspense");case 19:return be("SuspenseList");case 0:case 15:return ve(n.type,!1);case 11:return ve(n.type.render,!1);case 1:return ve(n.type,!0);case 31:return be("Activity");case 30:return be("ViewTransition");default:return""}}function Ze(n){try{var r="",l=null;do r+=Ce(n,l),l=n,n=n.return;while(n);return r}catch(c){return`
Error generating stack: `+c.message+`
`+c.stack}}function He(n,r){if(typeof n=="object"&&n!==null){var l=ry.get(n);return l!==void 0?l:(r={value:n,source:r,stack:Ze(r)},ry.set(n,r),r)}return{value:n,source:r,stack:Ze(r)}}function yt(n,r){ta[na++]=Il,ta[na++]=xc,xc=n,Il=r}function kt(n,r,l){Oi[Ui++]=vr,Oi[Ui++]=yr,Oi[Ui++]=vs,vs=n;var c=vr;n=yr;var p=32-wi(c)-1;c&=~(1<<p),l+=1;var m=32-wi(r)+p;if(30<m){var M=p-p%5;m=(c&(1<<M)-1).toString(32),c>>=M,p-=M,vr=1<<32-wi(r)+p|l<<p|c,yr=m+n}else vr=1<<m|l<<p|c,yr=n}function oe(n){n.return!==null&&(yt(n,1),kt(n,1,0))}function ue(n){for(;n===xc;)xc=ta[--na],ta[na]=null,Il=ta[--na],ta[na]=null;for(;n===vs;)vs=Oi[--Ui],Oi[Ui]=null,yr=Oi[--Ui],Oi[Ui]=null,vr=Oi[--Ui],Oi[Ui]=null}function Re(n,r){Oi[Ui++]=vr,Oi[Ui++]=yr,Oi[Ui++]=vs,vr=r.id,yr=r.overflow,vs=n}function qe(n,r){S(ys,r),S(Pl,n),S(Bn,null),n=g1(r),_(Bn),S(Bn,n)}function Pe(){_(Bn),_(Pl),_(ys)}function ct(n){var r=n.memoizedState;r!==null&&(r=r.memoizedState,gr?qr._currentValue=r:qr._currentValue2=r,S(Sc,n)),r=Bn.current;var l=b1(r,n.type);r!==l&&(S(Pl,n),S(Bn,l))}function Qt(n){Pl.current===n&&(_(Bn),_(Pl)),Sc.current===n&&(_(Sc),gr?qr._currentValue=Jo:qr._currentValue2=Jo)}function tt(n){var r=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ct(He(r,n)),yp}function Tt(n,r){if(!Un)throw Error(o(175));Pw(n.stateNode,n.type,n.memoizedProps,r,n)||tt(n,!0)}function gt(n){for(In=n.return;In;)switch(In.tag){case 5:case 31:case 13:Bi=!1;return;case 27:case 3:Bi=!0;return;default:In=In.return}}function Je(n){if(!Un||n!==In)return!1;if(!pt)return gt(n),pt=!0,!1;var r=n.tag;if(rn?r!==3&&r!==27&&(r!==5||jv(n.type)&&!pc(n.type,n.memoizedProps))&&Zt&&tt(n):r!==3&&(r!==5||jv(n.type)&&!pc(n.type,n.memoizedProps))&&Zt&&tt(n),gt(n),r===13){if(!Un)throw Error(o(316));if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));Zt=Fw(n)}else if(r===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));Zt=Dw(n)}else Zt=rn&&r===27?xw(n.type,Zt):In?Wv(n.stateNode):null;return!0}function Ot(){Un&&(Zt=In=null,pt=!1)}function O(){var n=_s;return n!==null&&(hi===null?hi=n:hi.push.apply(hi,n),_s=null),n}function Ct(n){_s===null?_s=[n]:_s.push(n)}function ft(n,r,l){gr?(S(wc,r._currentValue),r._currentValue=l):(S(wc,r._currentValue2),r._currentValue2=l)}function ht(n){var r=wc.current;gr?n._currentValue=r:n._currentValue2=r,_(wc)}function De(n,r,l){for(;n!==null;){var c=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,c!==null&&(c.childLanes|=r)):c!==null&&(c.childLanes&r)!==r&&(c.childLanes|=r),n===l)break;n=n.return}}function N(n,r,l,c){var p=n.child;for(p!==null&&(p.return=n);p!==null;){var m=p.dependencies;if(m!==null){var M=p.child;m=m.firstContext;e:for(;m!==null;){var D=m;m=p;for(var $=0;$<r.length;$++)if(D.context===r[$]){m.lanes|=l,D=m.alternate,D!==null&&(D.lanes|=l),De(m.return,l,n),c||(M=null);break e}m=D.next}}else if(p.tag===18){if(M=p.return,M===null)throw Error(o(341));M.lanes|=l,m=M.alternate,m!==null&&(m.lanes|=l),De(M,l,n),M=null}else p.tag===13&&p.memoizedState!==null&&p.memoizedState.dehydrated===null?(p.lanes|=l,M=p.alternate,M!==null&&(M.lanes|=l),De(p.return,l,n),M=p.child,M=M!==null?M.sibling:null):M=p.child;if(M!==null)M.return=p;else for(M=p;M!==null;){if(M===n){M=null;break}if(p=M.sibling,p!==null){p.return=M.return,M=p;break}M=M.return}p=M}}function w(n,r,l,c){n=null;for(var p=r,m=!1;p!==null;){if(!m){if((p.flags&524288)!==0)m=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var M=p.alternate;if(M===null)throw Error(o(387));if(M=M.memoizedProps,M!==null){var D=p.type;Ti(p.pendingProps.value,M.value)||(n!==null?n.push(D):n=[D])}}else if(p===Sc.current){if(M=p.alternate,M===null)throw Error(o(387));M.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(n!==null?n.push(qr):n=[qr])}p=p.return}return n!==null&&N(r,n,l,c),r.flags|=262144,n!==null}function B(n){for(n=n.firstContext;n!==null;){var r=n.context;if(!Ti(gr?r._currentValue:r._currentValue2,n.memoizedValue))return!0;n=n.next}return!1}function se(n){ro=n,Xr=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function W(n){return Fe(ro,n)}function K(n,r){return ro===null&&se(n),Fe(n,r)}function Fe(n,r){var l=gr?r._currentValue:r._currentValue2;if(r={context:r,memoizedValue:l,next:null},Xr===null){if(n===null)throw Error(o(308));Xr=r,n.dependencies={lanes:0,firstContext:r},n.flags|=524288}else Xr=Xr.next=r;return l}function ge(){return{controller:new cM,data:new Map,refCount:0}}function ze(n){n.refCount--,n.refCount===0&&fM(dM,function(){n.controller.abort()})}function je(n,r){if((n.pendingLanes&4194048)!==0){var l=n.transitionTypes;for(l===null&&(l=n.transitionTypes=[]),n=0;n<r.length;n++){var c=r[n];l.indexOf(c)===-1&&l.push(c)}}}function de(n){var r=n.transitionTypes;return n.transitionTypes=null,r}function ye(){}function Ee(n){n!==ra&&n.next===null&&(ra===null?ia=ra=n:ra=ra.next=n),Mc=!0,_p||(_p=!0,Ie())}function Ne(n,r){if(!xp&&Mc){xp=!0;do for(var l=!1,c=ia;c!==null;){if(!r)if(n!==0){var p=c.pendingLanes;if(p===0)var m=0;else{var M=c.suspendedLanes,D=c.pingedLanes;m=(1<<31-wi(42|n)+1)-1,m&=p&~(M&~D),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(l=!0,pe(c,m))}else m=At,m=y(c,c===Xt?m:0,c.cancelPendingCommit!==null||c.timeoutHandle!==io),(m&3)===0||E(c,m)||(l=!0,pe(c,m));c=c.next}while(l);xp=!1}}function _e(){rt()}function rt(){Mc=_p=!1;var n=0;so!==0&&E1()&&(n=so);for(var r=ci(),l=null,c=ia;c!==null;){var p=c.next,m=U(c,r);m===0?(c.next=null,l===null?ia=p:l.next=p,p===null&&(ra=l)):(l=c,(n!==0||(m&3)!==0)&&(Mc=!0)),c=p}on!==0&&on!==5||Ne(n,!1),so!==0&&(so=0)}function U(n,r){for(var l=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,m=n.pendingLanes&-62914561;0<m;){var M=31-wi(m),D=1<<M,$=p[M];$===-1?((D&l)===0||(D&c)!==0)&&(p[M]=I(D,r)):$<=r&&(n.expiredLanes|=D),m&=~D}if(r=Xt,l=At,l=y(n,n===r?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==io),c=n.callbackNode,l===0||n===r&&(Gt===2||Gt===9)||n.cancelPendingCommit!==null)return c!==null&&c!==null&&mp(c),n.callbackNode=null,n.callbackPriority=0;if((l&3)===0||E(n,l)){if(r=l&-l,r===n.callbackPriority)return r;switch(c!==null&&mp(c),q(l)){case 2:case 8:l=rM;break;case 32:l=gp;break;case 268435456:l=sM;break;default:l=gp}return c=Te.bind(null,n),l=_c(l,c),n.callbackPriority=r,n.callbackNode=l,r}return c!==null&&c!==null&&mp(c),n.callbackPriority=2,n.callbackNode=null,2}function Te(n,r){if(on!==0&&on!==5)return n.callbackNode=null,n.callbackPriority=0,null;var l=n.callbackNode;if(Tl()&&n.callbackNode!==l)return null;var c=At;return c=y(n,n===Xt?c:0,n.cancelPendingCommit!==null||n.timeoutHandle!==io),c===0?null:(sv(n,c,r),U(n,ci()),n.callbackNode!=null&&n.callbackNode===l?Te.bind(null,n):null)}function pe(n,r){if(Tl())return null;sv(n,r,!0)}function Ie(){L1?D1(function(){(xt&6)!==0?_c(ty,_e):rt()}):_c(ty,_e)}function fe(){if(so===0){var n=oo;n===0&&(n=bc,bc<<=1,(bc&261888)===0&&(bc=256)),so=n}return so}function le(n,r){if(Nl===null){var l=Nl=[];Sp=0,oo=fe(),sa={status:"pending",value:void 0,then:function(c){l.push(c)}}}return Sp++,r.then(xe,xe),r}function xe(){if(--Sp===0&&(kl=null,Nl!==null)){sa!==null&&(sa.status="fulfilled");var n=Nl;Nl=null,oo=0,sa=null;for(var r=0;r<n.length;r++)(0,n[r])()}}function et(n,r){var l=[],c={status:"pending",value:null,reason:null,then:function(p){l.push(p)}};return n.then(function(){c.status="fulfilled",c.value=r;for(var p=0;p<l.length;p++)(0,l[p])(r)},function(p){for(c.status="rejected",c.reason=p,p=0;p<l.length;p++)(0,l[p])(void 0)}),c}function Bt(){var n=ao.current;return n!==null?n:Xt.pooledCache}function It(n,r){r===null?S(ao,ao.current):S(ao,r.pool)}function yi(){var n=Bt();return n===null?null:{parent:gr?sn._currentValue:sn._currentValue2,pool:n}}function li(n,r){if(Ti(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),c=Object.keys(r);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var p=l[c];if(!uM.call(r,p)||!Ti(n[p],r[p]))return!1}return!0}function Wu(n){return n=n.status,n==="fulfilled"||n==="rejected"}function cl(n,r,l){switch(l=n[l],l===void 0?n.push(r):l!==r&&(r.then(ye,ye),r=l),r.status){case"fulfilled":return r.value;case"rejected":throw n=r.reason,fl(n),n===void 0&&!("reason"in r)?Error(o(600)):n;default:if(typeof r.status=="string")r.then(ye,ye);else{if(n=Xt,n!==null&&100<n.shellSuspendCounter)throw Error(o(482));n=r,n.status="pending",n.then(function(c){if(r.status==="pending"){var p=r;p.status="fulfilled",p.value=c}},function(c){if(r.status==="pending"){var p=r;p.status="rejected",p.reason=c}})}switch(r.status){case"fulfilled":return r.value;case"rejected":throw n=r.reason,fl(n),n}throw lo=r,oa}}function Yi(n){try{var r=n._init;return r(n._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(lo=l,oa):l}}function ju(){if(lo===null)throw Error(o(459));var n=lo;return lo=null,n}function fl(n){if(n===oa||n===Tc)throw Error(o(483))}function $s(n){var r=Ll;return Ll+=1,aa===null&&(aa=[]),cl(aa,n,r)}function jn(n,r){r=r.props.ref,n.ref=r!==void 0?r:null}function ds(n,r){throw r.$$typeof===u1?Error(o(525)):(n=Object.prototype.toString.call(r),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n)))}function dl(n){function r(Y,G){if(n){var Z=Y.deletions;Z===null?(Y.deletions=[G],Y.flags|=16):Z.push(G)}}function l(Y,G){if(!n)return null;for(;G!==null;)r(Y,G),G=G.sibling;return null}function c(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function p(Y,G){return Y=Gr(Y,G),Y.index=0,Y.sibling=null,Y}function m(Y,G,Z){return Y.index=Z,n?(Z=Y.alternate,Z!==null?(Z=Z.index,Z<G?(Y.flags|=2,G):Z):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function M(Y){return n&&Y.alternate===null&&(Y.flags|=134217730),Y}function D(Y,G,Z,me){return G===null||G.tag!==6?(G=$h(Z,Y.mode,me),G.return=Y,G):(G=p(G,Z),G.return=Y,G)}function $(Y,G,Z,me){var Ye=Z.type;return Ye===$o?(Y=he(Y,G,Z.props.children,me,Z.key),jn(Y,Z),Y):G!==null&&(G.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===bs&&Yi(Ye)===G.type)?(G=p(G,Z.props),jn(G,Z),G.return=Y,G):(G=fc(Z.type,Z.key,Z.props,null,Y.mode,me),jn(G,Z),G.return=Y,G)}function ae(Y,G,Z,me){return G===null||G.tag!==4||G.stateNode.containerInfo!==Z.containerInfo||G.stateNode.implementation!==Z.implementation?(G=Jh(Z,Y.mode,me),G.return=Y,G):(G=p(G,Z.children||[]),G.return=Y,G)}function he(Y,G,Z,me,Ye){return G===null||G.tag!==7?(G=no(Z,Y.mode,me,Ye),G.return=Y,G):(G=p(G,Z),G.return=Y,G)}function we(Y,G,Z){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=$h(""+G,Y.mode,Z),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case dc:return Z=fc(G.type,G.key,G.props,null,Y.mode,Z),jn(Z,G),Z.return=Y,Z;case Ko:return G=Jh(G,Y.mode,Z),G.return=Y,G;case bs:return G=Yi(G),we(Y,G,Z)}if(hc(G)||b(G))return G=no(G,Y.mode,Z,null),G.return=Y,G;if(typeof G.then=="function")return we(Y,$s(G),Z);if(G.$$typeof===Wr)return we(Y,K(Y,G),Z);ds(Y,G)}return null}function Le(Y,G,Z,me){var Ye=G!==null?G.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return Ye!==null?null:D(Y,G,""+Z,me);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case dc:return Z.key===Ye?$(Y,G,Z,me):null;case Ko:return Z.key===Ye?ae(Y,G,Z,me):null;case bs:return Z=Yi(Z),Le(Y,G,Z,me)}if(hc(Z)||b(Z))return Ye!==null?null:he(Y,G,Z,me,null);if(typeof Z.then=="function")return Le(Y,G,$s(Z),me);if(Z.$$typeof===Wr)return Le(Y,G,K(Y,Z),me);ds(Y,Z)}return null}function bt(Y,G,Z,me,Ye){if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return Y=Y.get(Z)||null,D(G,Y,""+me,Ye);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case dc:return Y=Y.get(me.key===null?Z:me.key)||null,$(G,Y,me,Ye);case Ko:return Y=Y.get(me.key===null?Z:me.key)||null,ae(G,Y,me,Ye);case bs:return me=Yi(me),bt(Y,G,Z,me,Ye)}if(hc(me)||b(me))return Y=Y.get(Z)||null,he(G,Y,me,Ye,null);if(typeof me.then=="function")return bt(Y,G,Z,$s(me),Ye);if(me.$$typeof===Wr)return bt(Y,G,Z,K(G,me),Ye);ds(G,me)}return null}function Nt(Y,G,Z,me){for(var Ye=null,an=null,Qe=G,zt=G=0,yn=null;Qe!==null&&zt<Z.length;zt++){Qe.index>zt?(yn=Qe,Qe=null):yn=Qe.sibling;var Pt=Le(Y,Qe,Z[zt],me);if(Pt===null){Qe===null&&(Qe=yn);break}n&&Qe&&Pt.alternate===null&&r(Y,Qe),G=m(Pt,G,zt),an===null?Ye=Pt:an.sibling=Pt,an=Pt,Qe=yn}if(zt===Z.length)return l(Y,Qe),pt&&yt(Y,zt),Ye;if(Qe===null){for(;zt<Z.length;zt++)Qe=we(Y,Z[zt],me),Qe!==null&&(G=m(Qe,G,zt),an===null?Ye=Qe:an.sibling=Qe,an=Qe);return pt&&yt(Y,zt),Ye}for(Qe=c(Qe);zt<Z.length;zt++)yn=bt(Qe,Y,zt,Z[zt],me),yn!==null&&(n&&(Pt=yn.alternate,Pt!==null&&Qe.delete(Pt.key===null?zt:Pt.key)),G=m(yn,G,zt),an===null?Ye=yn:an.sibling=yn,an=yn);return n&&Qe.forEach(function(As){return r(Y,As)}),pt&&yt(Y,zt),Ye}function Es(Y,G,Z,me){if(Z==null)throw Error(o(151));for(var Ye=null,an=null,Qe=G,zt=G=0,yn=null,Pt=Z.next();Qe!==null&&!Pt.done;zt++,Pt=Z.next()){Qe.index>zt?(yn=Qe,Qe=null):yn=Qe.sibling;var As=Le(Y,Qe,Pt.value,me);if(As===null){Qe===null&&(Qe=yn);break}n&&Qe&&As.alternate===null&&r(Y,Qe),G=m(As,G,zt),an===null?Ye=As:an.sibling=As,an=As,Qe=yn}if(Pt.done)return l(Y,Qe),pt&&yt(Y,zt),Ye;if(Qe===null){for(;!Pt.done;zt++,Pt=Z.next())Pt=we(Y,Pt.value,me),Pt!==null&&(G=m(Pt,G,zt),an===null?Ye=Pt:an.sibling=Pt,an=Pt);return pt&&yt(Y,zt),Ye}for(Qe=c(Qe);!Pt.done;zt++,Pt=Z.next())Pt=bt(Qe,Y,zt,Pt.value,me),Pt!==null&&(n&&(yn=Pt.alternate,yn!==null&&Qe.delete(yn.key===null?zt:yn.key)),G=m(Pt,G,zt),an===null?Ye=Pt:an.sibling=Pt,an=Pt);return n&&Qe.forEach(function(bM){return r(Y,bM)}),pt&&yt(Y,zt),Ye}function mo(Y,G,Z,me){if(typeof Z=="object"&&Z!==null&&Z.type===$o&&Z.key===null&&Z.props.ref===void 0&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case dc:e:{for(var Ye=Z.key;G!==null;){if(G.key===Ye){if(Ye=Z.type,Ye===$o){if(G.tag===7){l(Y,G.sibling),me=p(G,Z.props.children),jn(me,Z),me.return=Y,Y=me;break e}}else if(G.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===bs&&Yi(Ye)===G.type){l(Y,G.sibling),me=p(G,Z.props),jn(me,Z),me.return=Y,Y=me;break e}l(Y,G);break}else r(Y,G);G=G.sibling}Z.type===$o?(me=no(Z.props.children,Y.mode,me,Z.key),jn(me,Z),me.return=Y,Y=me):(me=fc(Z.type,Z.key,Z.props,null,Y.mode,me),jn(me,Z),me.return=Y,Y=me)}return M(Y);case Ko:e:{for(Ye=Z.key;G!==null;){if(G.key===Ye)if(G.tag===4&&G.stateNode.containerInfo===Z.containerInfo&&G.stateNode.implementation===Z.implementation){l(Y,G.sibling),me=p(G,Z.children||[]),me.return=Y,Y=me;break e}else{l(Y,G);break}else r(Y,G);G=G.sibling}me=Jh(Z,Y.mode,me),me.return=Y,Y=me}return M(Y);case bs:return Z=Yi(Z),mo(Y,G,Z,me)}if(hc(Z))return Nt(Y,G,Z,me);if(b(Z)){if(Ye=b(Z),typeof Ye!="function")throw Error(o(150));return Z=Ye.call(Z),Es(Y,G,Z,me)}if(typeof Z.then=="function")return mo(Y,G,$s(Z),me);if(Z.$$typeof===Wr)return mo(Y,G,K(Y,Z),me);ds(Y,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint"?(Z=""+Z,G!==null&&G.tag===6?(l(Y,G.sibling),me=p(G,Z),me.return=Y,Y=me):(l(Y,G),me=$h(Z,Y.mode,me),me.return=Y,Y=me),M(Y)):l(Y,G)}return function(Y,G,Z,me){try{Ll=0;var Ye=mo(Y,G,Z,me);return aa=null,Ye}catch(Qe){if(Qe===oa||Qe===Tc)throw Qe;var an=t(29,Qe,null,Y.mode);return an.lanes=me,an.return=Y,an}}}function Js(){for(var n=la,r=Mp=la=0;r<n;){var l=Hi[r];Hi[r++]=null;var c=Hi[r];Hi[r++]=null;var p=Hi[r];Hi[r++]=null;var m=Hi[r];if(Hi[r++]=null,c!==null&&p!==null){var M=c.pending;M===null?p.next=p:(p.next=M.next,M.next=p),c.pending=p}m!==0&&hl(l,p,m)}}function Br(n,r,l,c){Hi[la++]=n,Hi[la++]=r,Hi[la++]=l,Hi[la++]=c,Mp|=c,n.lanes|=c,n=n.alternate,n!==null&&(n.lanes|=c)}function Bo(n,r,l,c){return Br(n,r,l,c),Qs(n)}function Di(n,r){return Br(n,null,null,r),Qs(n)}function hl(n,r,l){n.lanes|=l;var c=n.alternate;c!==null&&(c.lanes|=l);for(var p=!1,m=n.return;m!==null;)m.childLanes|=l,c=m.alternate,c!==null&&(c.childLanes|=l),m.tag===22&&(n=m.stateNode,n===null||n._visibility&1||(p=!0)),n=m,m=m.return;return n.tag===3?(m=n.stateNode,p&&r!==null&&(p=31-wi(l),n=m.hiddenUpdates,c=n[p],c===null?n[p]=[r]:c.push(r),r.lane=l|536870912),m):null}function Qs(n){if(50<Bl)throw Bl=0,Bc=null,Error(o(185));for(var r=n.return;r!==null;)n=r,r=n.return;return n.tag===3?n.stateNode:null}function pl(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ml(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function cr(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function fr(n,r,l){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(xt&2)!==0){var p=c.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),c.pending=r,r=Qs(n),hl(n,null,l),r}return Br(n,c,r,l),Qs(n)}function Zs(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194048)!==0)){var c=r.lanes;c&=n.pendingLanes,l|=c,r.lanes=l,P(n,l)}}function gl(n,r){var l=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var p=null,m=null;if(l=l.firstBaseUpdate,l!==null){do{var M={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};m===null?p=m=M:m=m.next=M,l=l.next}while(l!==null);m===null?p=m=r:m=m.next=r}else p=m=r;l={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:m,shared:c.shared,callbacks:c.callbacks},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function R(){if(Tp){var n=sa;if(n!==null)throw n}}function H(n,r,l,c){Tp=!1;var p=n.updateQueue;xs=!1;var m=p.firstBaseUpdate,M=p.lastBaseUpdate,D=p.shared.pending;if(D!==null){p.shared.pending=null;var $=D,ae=$.next;$.next=null,M===null?m=ae:M.next=ae,M=$;var he=n.alternate;he!==null&&(he=he.updateQueue,D=he.lastBaseUpdate,D!==M&&(D===null?he.firstBaseUpdate=ae:D.next=ae,he.lastBaseUpdate=$))}if(m!==null){var we=p.baseState;M=0,he=ae=$=null,D=m;do{var Le=D.lane&-536870913,bt=Le!==D.lane;if(bt?(At&Le)===Le:(c&Le)===Le){Le!==0&&Le===oo&&(Tp=!0),he!==null&&(he=he.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var Nt=n,Es=D;Le=r;var mo=l;switch(Es.tag){case 1:if(Nt=Es.payload,typeof Nt=="function"){we=Nt.call(mo,we,Le);break e}we=Nt;break e;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Es.payload,Le=typeof Nt=="function"?Nt.call(mo,we,Le):Nt,Le==null)break e;we=Zh({},we,Le);break e;case 2:xs=!0}}Le=D.callback,Le!==null&&(n.flags|=64,bt&&(n.flags|=8192),bt=p.callbacks,bt===null?p.callbacks=[Le]:bt.push(Le))}else bt={lane:Le,tag:D.tag,payload:D.payload,callback:D.callback,next:null},he===null?(ae=he=bt,$=we):he=he.next=bt,M|=Le;if(D=D.next,D===null){if(D=p.shared.pending,D===null)break;bt=D,D=bt.next,bt.next=null,p.lastBaseUpdate=bt,p.shared.pending=null}}while(!0);he===null&&($=we),p.baseState=$,p.firstBaseUpdate=ae,p.lastBaseUpdate=he,m===null&&(p.shared.lanes=0),Ms|=M,n.lanes=M,n.memoizedState=we}}function ee(n,r){if(typeof n!="function")throw Error(o(191,n));n.call(r)}function J(n,r){var l=n.callbacks;if(l!==null)for(n.callbacks=null,n=0;n<l.length;n++)ee(l[n],r)}function X(n,r){n=Kr,S(Ac,n),S(Ss,r),Kr=n|r.baseLanes}function Me(){S(Ac,Kr),S(Ss,Ss.current)}function ke(){Kr=Ac.current,_(Ss),_(Ac)}function Se(n){var r=n.alternate;S(Vn,Vn.current&1),S(Hn,n),ti===null&&(r===null||Ss.current!==null||r.memoizedState!==null)&&(ti=n)}function Oe(n){S(Vn,Vn.current),S(Hn,n),ti===null&&(ti=n)}function Be(n){n.tag===22?(S(Vn,Vn.current),S(Hn,n),ti===null&&(ti=n)):Ve()}function Ve(){S(Vn,Vn.current),S(Hn,Hn.current)}function Ue(n){_(Hn),ti===n&&(ti=null),_(Vn)}function st(n,r){S(Hn,Hn.current),S(Vn,r)}function Lt(n){_(Vn),_(Hn),ti===n&&(ti=null)}function qt(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||cp(l)||fp(l)))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!=="independent"){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}function nt(){throw Error(o(321))}function Ut(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Ti(n[l],r[l]))return!1;return!0}function We(n,r,l,c,p,m){return Yr=m,at=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Xe.H=n===null||n.memoizedState===null?ay:ly,co=!1,m=l(c,p),co=!1,ua&&(m=Rt(r,l,c,p)),Dt(n),m}function Dt(n){Xe.H=Ic;var r=jt!==null&&jt.next!==null;if(Yr=0,gn=jt=at=null,Cc=!1,Dl=0,ca=null,r)throw Error(o(300));n===null||bn||(n=n.dependencies,n!==null&&B(n)&&(bn=!0))}function Rt(n,r,l,c){at=n;var p=0;do{if(ua&&(ca=null),Dl=0,ua=!1,25<=p)throw Error(o(301));if(p+=1,gn=jt=null,n.updateQueue!=null){var m=n.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}Xe.H=pM,m=r(l,c)}while(ua);return m}function ei(){var n=Xe.H,r=n.useState()[0];return r=typeof r.then=="function"?dn(r):r,n=n.useState()[0],(jt!==null?jt.memoizedState:null)!==n&&(at.flags|=1024),r}function dr(){var n=Rc!==0;return Rc=0,n}function Ln(n,r,l){r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~l}function Hr(n){if(Cc){for(n=n.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}Cc=!1}Yr=0,gn=jt=at=null,ua=!1,Dl=Rc=0,ca=null}function ot(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?at.memoizedState=gn=n:gn=gn.next=n,gn}function Et(){if(jt===null){var n=at.alternate;n=n!==null?n.memoizedState:null}else n=jt.next;var r=gn===null?at.memoizedState:gn.next;if(r!==null)gn=r,jt=n;else{if(n===null)throw at.alternate===null?Error(o(467)):Error(o(310));jt=n,n={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},gn===null?at.memoizedState=gn=n:gn=gn.next=n}return gn}function Dn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function dn(n){var r=Dl;return Dl+=1,ca===null&&(ca=[]),n=cl(ca,n,r),r=at,(gn===null?r.memoizedState:gn.next)===null&&(r=r.alternate,Xe.H=r===null||r.memoizedState===null?ay:ly),n}function wn(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return dn(n);if(n.$$typeof===d1)return;if(n.$$typeof===Wr)return W(n)}throw Error(o(438,String(n)))}function eo(n){var r=null,l=at.updateQueue;if(l!==null&&(r=l.memoCache),r==null){var c=at.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(r={data:c.data.map(function(p){return p.slice()}),index:0})))}if(r==null&&(r={data:[],index:0}),l===null&&(l=Dn(),at.updateQueue=l),l.memoCache=r,l=r.data[r.index],l===void 0)for(l=r.data[r.index]=Array(n),c=0;c<n;c++)l[c]=f1;return r.index++,l}function Fn(n,r){return typeof r=="function"?r(n):r}function qu(n){var r=Et();return eh(r,jt,n)}function eh(n,r,l){var c=n.queue;if(c===null)throw Error(o(311));c.lastRenderedReducer=l;var p=n.baseQueue,m=c.pending;if(m!==null){if(p!==null){var M=p.next;p.next=m.next,m.next=M}r.baseQueue=p=m,c.pending=null}if(m=n.baseState,p===null)n.memoizedState=m;else{r=p.next;var D=M=null,$=null,ae=r,he=!1;do{var we=ae.lane&-536870913;if(we!==ae.lane?(At&we)===we:(Yr&we)===we){var Le=ae.revertLane;if(Le===0)$!==null&&($=$.next={lane:0,revertLane:0,gesture:null,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),we===oo&&(he=!0);else if((Yr&Le)===Le){ae=ae.next,Le===oo&&(he=!0);continue}else we={lane:0,revertLane:ae.revertLane,gesture:null,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null},$===null?(D=$=we,M=m):$=$.next=we,at.lanes|=Le,Ms|=Le;we=ae.action,co&&l(m,we),m=ae.hasEagerState?ae.eagerState:l(m,we)}else Le={lane:we,revertLane:ae.revertLane,gesture:ae.gesture,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null},$===null?(D=$=Le,M=m):$=$.next=Le,at.lanes|=we,Ms|=we;ae=ae.next}while(ae!==null&&ae!==r);if($===null?M=m:$.next=D,!Ti(m,n.memoizedState)&&(bn=!0,he&&(l=sa,l!==null)))throw l;n.memoizedState=m,n.baseState=M,n.baseQueue=$,c.lastRenderedState=m}return p===null&&(c.lanes=0),[n.memoizedState,c.dispatch]}function th(n){var r=Et(),l=r.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=n;var c=l.dispatch,p=l.pending,m=r.memoizedState;if(p!==null){l.pending=null;var M=p=p.next;do m=n(m,M.action),M=M.next;while(M!==p);Ti(m,r.memoizedState)||(bn=!0),r.memoizedState=m,r.baseQueue===null&&(r.baseState=m),l.lastRenderedState=m}return[m,c]}function Cb(n,r,l){var c=at,p=Et(),m=pt;if(m){if(l===void 0)throw Error(o(407));l=l()}else l=r();var M=!Ti((jt||p).memoizedState,l);if(M&&(p.memoizedState=l,bn=!0),p=p.queue,rh(Pb.bind(null,c,p,n),[n]),n=p.getSnapshot!==r||M||gn!==null&&(gn.memoizedState.tag&1)!==0,Ho(n?9:8,{destroy:void 0},Ib.bind(null,c,p,l,r),null),n){if(c.flags|=2048,Xt===null)throw Error(o(349));m||(Yr&127)!==0||Rb(c,r,l)}return l}function Rb(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=at.updateQueue,r===null?(r=Dn(),at.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Ib(n,r,l,c){r.value=l,r.getSnapshot=c,kb(r)&&Nb(n)}function Pb(n,r,l){return l(function(){kb(r)&&Nb(n)})}function kb(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Ti(n,l)}catch{return!0}}function Nb(n){var r=Di(n,2);r!==null&&ui(r,n,2)}function nh(n){var r=ot();if(typeof n=="function"){var l=n;if(n=l(),co){re(!0);try{l()}finally{re(!1)}}}return r.memoizedState=r.baseState=n,r.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:n},r}function Lb(n,r,l,c){return n.baseState=l,eh(n,jt,typeof c=="function"?c:Fn)}function FS(n,r,l,c,p){if(Ku(n))throw Error(o(485));if(n=r.action,n!==null){var m={payload:p,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){m.listeners.push(M)}};Xe.T!==null?l(!0):m.isTransition=!1,c(m),l=r.pending,l===null?(m.next=r.pending=m,Db(r,m)):(m.next=l.next,r.pending=l.next=m)}}function Db(n,r){var l=r.action,c=r.payload,p=n.state;if(r.isTransition){var m=Xe.T,M={};M.types=m!==null?m.types:null,Xe.T=M;try{var D=l(p,c),$=Xe.S;$!==null&&$(M,D),Fb(n,r,D)}catch(ae){ih(n,r,ae)}finally{m!==null&&M.types!==null&&(m.types=M.types),Xe.T=m}}else try{m=l(p,c),Fb(n,r,m)}catch(ae){ih(n,r,ae)}}function Fb(n,r,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){zb(n,r,c)},function(c){return ih(n,r,c)}):zb(n,r,l)}function zb(n,r,l){r.status="fulfilled",r.value=l,Ob(r),n.state=l,r=n.pending,r!==null&&(l=r.next,l===r?n.pending=null:(l=l.next,r.next=l,Db(n,l)))}function ih(n,r,l){var c=n.pending;if(n.pending=null,c!==null){c=c.next;do r.status="rejected",r.reason=l,Ob(r),r=r.next;while(r!==c)}n.action=null}function Ob(n){n=n.listeners;for(var r=0;r<n.length;r++)(0,n[r])()}function Ub(n,r){return r}function Bb(n,r){if(pt){var l=Xt.formState;if(l!==null){e:{var c=at;if(pt){if(Zt){var p=yw(Zt,Bi);if(p){Zt=Wv(p),c=_w(p);break e}}tt(c)}c=!1}c&&(r=l[0])}}l=ot(),l.memoizedState=l.baseState=r,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ub,lastRenderedState:r},l.queue=c,l=r0.bind(null,at,c),c.dispatch=l,c=nh(!1);var m=lh.bind(null,at,!1,c.queue);return c=ot(),p={state:r,dispatch:null,action:n,pending:null},c.queue=p,l=FS.bind(null,at,p,m,l),p.dispatch=l,c.memoizedState=n,[r,l,!1]}function Hb(n){var r=Et();return Vb(r,jt,n)}function Vb(n,r,l){if(r=eh(n,r,Ub)[0],n=qu(Fn)[0],typeof r=="object"&&r!==null&&typeof r.then=="function")try{var c=dn(r)}catch(M){throw M===oa?Tc:M}else c=r;r=Et();var p=r.queue,m=p.dispatch;return l!==r.memoizedState&&(at.flags|=2048,Ho(9,{destroy:void 0},zS.bind(null,p,l),null)),[c,m,n]}function zS(n,r){n.action=r}function Gb(n){var r=Et(),l=jt;if(l!==null)return Vb(r,l,n);Et(),r=r.memoizedState,l=Et();var c=l.queue.dispatch;return l.memoizedState=n,[r,c,!1]}function Ho(n,r,l,c){return n={tag:n,create:l,deps:c,inst:r,next:null},r=at.updateQueue,r===null&&(r=Dn(),at.updateQueue=r),l=r.lastEffect,l===null?r.lastEffect=n.next=n:(c=l.next,l.next=n,n.next=c,r.lastEffect=n),n}function Wb(){return Et().memoizedState}function Xu(n,r,l,c){var p=ot();at.flags|=n,p.memoizedState=Ho(1|r,{destroy:void 0},l,c===void 0?null:c)}function Yu(n,r,l,c){var p=Et();c=c===void 0?null:c;var m=p.memoizedState.inst;jt!==null&&c!==null&&Ut(c,jt.memoizedState.deps)?p.memoizedState=Ho(r,m,l,c):(at.flags|=n,p.memoizedState=Ho(1|r,m,l,c))}function jb(n,r){Xu(8390656,8,n,r)}function rh(n,r){Yu(2048,8,n,r)}function OS(n){at.flags|=4;var r=at.updateQueue;if(r===null)r=Dn(),at.updateQueue=r,r.events=[n];else{var l=r.events;l===null?r.events=[n]:l.push(n)}}function qb(n){var r=Et().memoizedState;return OS({ref:r,nextImpl:n}),function(){if((xt&2)!==0)throw Error(o(440));return r.impl.apply(void 0,arguments)}}function Xb(n,r){return Yu(4,2,n,r)}function Yb(n,r){return Yu(4,4,n,r)}function Kb(n,r){if(typeof r=="function"){n=n();var l=r(n);return function(){typeof l=="function"?l():r(null)}}if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function $b(n,r,l){l=l!=null?l.concat([n]):null,Yu(4,4,Kb.bind(null,r,n),l)}function sh(){}function Jb(n,r){var l=Et();r=r===void 0?null:r;var c=l.memoizedState;return r!==null&&Ut(r,c[1])?c[0]:(l.memoizedState=[n,r],n)}function Qb(n,r){var l=Et();r=r===void 0?null:r;var c=l.memoizedState;if(r!==null&&Ut(r,c[1]))return c[0];if(c=n(),co){re(!0);try{n()}finally{re(!1)}}return l.memoizedState=[c,r],c}function oh(n,r,l){return l===void 0||(Yr&1073741824)!==0&&(At&261930)===0?n.memoizedState=r:(n.memoizedState=l,n=rv(),at.lanes|=n,Ms|=n,l)}function Zb(n,r,l,c){return Ti(l,r)?l:Ss.current!==null?(n=oh(n,l,c),Ti(n,r)||(bn=!0),n):(Yr&106)===0||(Yr&1073741824)!==0&&(At&261930)===0?(bn=!0,n.memoizedState=l):(n=rv(),at.lanes|=n,Ms|=n,r)}function e0(n,r,l,c,p){var m=jr();Rn(m!==0&&8>m?m:8);var M=Xe.T,D={};D.types=M!==null?M.types:null,Xe.T=D,lh(n,!1,r,l);try{var $=p(),ae=Xe.S;if(ae!==null&&ae(D,$),$!==null&&typeof $=="object"&&typeof $.then=="function"){var he=et($,c);bl(n,r,he,xi(n))}else bl(n,r,c,xi(n))}catch(we){bl(n,r,{then:function(){},status:"rejected",reason:we},xi())}finally{Rn(m),M!==null&&D.types!==null&&(M.types=D.types),Xe.T=M}}function t0(n){var r=n.memoizedState;if(r!==null)return r;r={memoizedState:Jo,baseState:Jo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:Jo},next:null};var l={};return r.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fn,lastRenderedState:l},next:null},n.memoizedState=r,n=n.alternate,n!==null&&(n.memoizedState=r),r}function ah(){return W(qr)}function n0(){return Et().memoizedState}function i0(){return Et().memoizedState}function US(n){for(var r=n.return;r!==null;){switch(r.tag){case 24:case 3:var l=xi();n=cr(l);var c=fr(r,n,l);c!==null&&(ui(c,r,l),Zs(c,r,l)),r={cache:ge()},n.payload=r;return}r=r.return}}function BS(n,r,l){var c=xi();l={lane:c,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ku(n)?s0(r,l):(l=Bo(n,r,l,c),l!==null&&(ui(l,n,c),o0(l,r,c)))}function r0(n,r,l){var c=xi();bl(n,r,l,c)}function bl(n,r,l,c){var p={lane:c,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Ku(n))s0(r,p);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=r.lastRenderedReducer,m!==null))try{var M=r.lastRenderedState,D=m(M,l);if(p.hasEagerState=!0,p.eagerState=D,Ti(D,M))return Br(n,r,p,0),Xt===null&&Js(),!1}catch{}if(l=Bo(n,r,p,c),l!==null)return ui(l,n,c),o0(l,r,c),!0}return!1}function lh(n,r,l,c){if(c={lane:2,revertLane:fe(),gesture:null,action:c,hasEagerState:!1,eagerState:null,next:null},Ku(n)){if(r)throw Error(o(479))}else r=Bo(n,l,c,2),r!==null&&ui(r,n,2)}function Ku(n){var r=n.alternate;return n===at||r!==null&&r===at}function s0(n,r){ua=Cc=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function o0(n,r,l){if((l&4194048)!==0){var c=r.lanes;c&=n.pendingLanes,l|=c,r.lanes=l,P(n,l)}}function uh(n,r,l,c){r=n.memoizedState,l=l(c,r),l=l==null?r:Zh({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}function a0(n,r,l,c,p,m,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,M):r.prototype&&r.prototype.isPureReactComponent?!li(l,c)||!li(p,m):!0}function l0(n,r,l,c){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,c),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,c),r.state!==n&&Ep.enqueueReplaceState(r,r.state,null)}function to(n,r){var l=r;if("ref"in r){l={};for(var c in r)c!=="ref"&&(l[c]=r[c])}if(n=n.defaultProps){l===r&&(l=Zh({},l));for(var p in n)l[p]===void 0&&(l[p]=n[p])}return l}function $u(n,r){try{var l=n.onUncaughtError;l(r.value,{componentStack:r.stack})}catch(c){setTimeout(function(){throw c})}}function u0(n,r,l){try{var c=n.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:r.tag===1?r.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function ch(n,r,l){return l=cr(l),l.tag=3,l.payload={element:null},l.callback=function(){$u(n,r)},l}function c0(n){return n=cr(n),n.tag=3,n}function f0(n,r,l,c){var p=l.type.getDerivedStateFromError;if(typeof p=="function"){var m=c.value;n.payload=function(){return p(m)},n.callback=function(){u0(r,l,c)}}var M=l.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(n.callback=function(){u0(r,l,c),typeof p!="function"&&(Ts===null?Ts=new Set([this]):Ts.add(this));var D=c.stack;this.componentDidCatch(c.value,{componentStack:D!==null?D:""})})}function HS(n,r,l,c,p){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(r=l.alternate,r!==null&&w(r,l,p,!0),l=Hn.current,l!==null){switch(l.tag){case 31:case 13:case 19:return ti===null?uc():l.alternate===null&&un===0&&(un=3),l.flags&=-257,l.flags|=65536,l.lanes=p,c===Ec?l.flags|=16384:(r=l.updateQueue,r===null?l.updateQueue=new Set([c]):r.add(c),Yh(n,c,p)),!1;case 22:return l.flags|=65536,c===Ec?l.flags|=16384:(r=l.updateQueue,r===null?(r={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=r):(l=r.retryQueue,l===null?r.retryQueue=new Set([c]):l.add(c)),Yh(n,c,p)),!1}throw Error(o(435,l.tag))}return Yh(n,c,p),uc(),!1}if(pt)return r=Hn.current,r!==null?((r.flags&65536)===0&&(r.flags|=256),r.flags|=65536,r.lanes=p,c!==yp&&(n=Error(o(422),{cause:c}),Ct(He(n,l)))):(c!==yp&&(r=Error(o(423),{cause:c}),Ct(He(r,l))),n=n.current.alternate,n.flags|=65536,p&=-p,n.lanes|=p,c=He(c,l),p=ch(n.stateNode,c,p),gl(n,p),un!==4&&(un=2)),!1;var m=Error(o(520),{cause:c});if(m=He(m,l),Ol===null?Ol=[m]:Ol.push(m),un!==4&&(un=2),r===null)return!0;c=He(c,l),l=r;do{switch(l.tag){case 3:return l.flags|=65536,n=p&-p,l.lanes|=n,n=ch(l.stateNode,c,n),gl(l,n),!1;case 1:if(r=l.type,m=l.stateNode,(l.flags&128)===0&&(typeof r.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Ts===null||!Ts.has(m))))return l.flags|=65536,p&=-p,l.lanes|=p,p=c0(p),f0(p,n,l,c),gl(l,p),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}function Mn(n,r,l,c){r.child=n===null?oy(r,null,l,c):uo(r,n.child,l,c)}function d0(n,r,l,c,p){l=l.render;var m=r.ref;if("ref"in c){var M={};for(var D in c)D!=="ref"&&(M[D]=c[D])}else M=c;return se(r),c=We(n,r,l,M,m,p),D=dr(),n!==null&&!bn?(Ln(n,r,p),Vr(n,r,p)):(pt&&D&&oe(r),r.flags|=1,Mn(n,r,c,p),r.child)}function h0(n,r,l,c,p){if(n===null){var m=l.type;return typeof m=="function"&&!Kh(m)&&m.defaultProps===void 0&&l.compare===null?(r.tag=15,r.type=m,p0(n,r,m,c,p)):(n=fc(l.type,null,c,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(m=n.child,!bh(n,p)){var M=m.memoizedProps;if(l=l.compare,l=l!==null?l:li,l(M,c)&&n.ref===r.ref)return Vr(n,r,p)}return r.flags|=1,n=Gr(m,c),n.ref=r.ref,n.return=r,r.child=n}function p0(n,r,l,c,p){if(n!==null){var m=n.memoizedProps;if(li(m,c)&&n.ref===r.ref)if(bn=!1,r.pendingProps=c=m,bh(n,p))(n.flags&131072)!==0&&(bn=!0);else return r.lanes=n.lanes,Vr(n,r,p)}return fh(n,r,l,c,p)}function m0(n,r,l,c){var p=c.children,m=n!==null?n.memoizedState:null;if(n===null&&r.stateNode===null&&(r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),c.mode==="hidden"){if((r.flags&128)!==0){if(m=m!==null?m.baseLanes|l:l,n!==null){for(c=r.child=n.child,p=0;c!==null;)p=p|c.lanes|c.childLanes,c=c.sibling;c=p&~m}else c=0,r.child=null;return g0(n,r,m,l,c)}if((l&536870912)!==0)r.memoizedState={baseLanes:0,cachePool:null},n!==null&&It(r,m!==null?m.cachePool:null),m!==null?X(r,m):Me(),Be(r);else return c=r.lanes=536870912,g0(n,r,m!==null?m.baseLanes|l:l,l,c)}else m!==null?(It(r,m.cachePool),X(r,m),Ve(),r.memoizedState=null):(n!==null&&It(r,null),Me(),Ve());return Mn(n,r,p,l),r.child}function vl(n,r){return n!==null&&n.tag===22||r.stateNode!==null||(r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.sibling}function g0(n,r,l,c,p){var m=Bt();return m=m===null?null:{parent:gr?sn._currentValue:sn._currentValue2,pool:m},r.memoizedState={baseLanes:l,cachePool:m},n!==null&&It(r,null),Me(),Be(r),n!==null&&w(n,r,c,!0),r.childLanes=p,null}function Ju(n,r){return r=Qu({mode:r.mode,children:r.children},n.mode),r.ref=n.ref,n.child=r,r.return=n,r}function b0(n,r,l){return uo(r,n.child,null,l),n=Ju(r,r.pendingProps),n.flags|=2,Ue(r),r.memoizedState=null,n}function VS(n,r,l){var c=r.pendingProps,p=(r.flags&128)!==0;if(r.flags&=-129,n===null){if(pt){if(c.mode==="hidden")return n=Ju(r,c),r.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},vl(null,n);if(Oe(r),(n=Zt)?(n=Rw(n,Bi),n!==null&&(r.memoizedState={dehydrated:n,treeContext:vs!==null?{id:vr,overflow:yr}:null,retryLane:536870912,hydrationErrors:null},l=_v(n),l.return=r,r.child=l,In=r,Zt=null)):n=null,n===null)throw tt(r);return r.lanes=536870912,null}return Ju(r,c)}var m=n.memoizedState;if(m!==null){var M=m.dehydrated;if(Oe(r),p)if(r.flags&256)r.flags&=-257,r=b0(n,r,l);else if(r.memoizedState!==null)r.child=n.child,r.flags|=128,r=null;else throw Error(o(558));else if(bn||w(n,r,l,!1),p=(l&n.childLanes)!==0,bn||p){if(Ss.current===null){if(c=Xt,c!==null&&(M=z(c,l),M!==0&&M!==m.retryLane))throw m.retryLane=M,Di(n,M),ui(c,n,M),Ap;uc()}r=b0(n,r,l)}else n=m.treeContext,Un&&(Zt=Mw(M),In=r,pt=!0,_s=null,Bi=!1,n!==null&&Re(r,n)),r=Ju(r,c),r.flags|=134221824;return r}return n=Gr(n.child,{mode:c.mode,children:c.children}),n.ref=r.ref,r.child=n,n.return=r,n}function Vo(n,r){var l=r.ref;if(l===null)n!==null&&n.ref!==null&&(r.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(o(284));(n===null||n.ref!==l)&&(r.flags|=4194816)}}function fh(n,r,l,c,p){return se(r),l=We(n,r,l,c,void 0,p),c=dr(),n!==null&&!bn?(Ln(n,r,p),Vr(n,r,p)):(pt&&c&&oe(r),r.flags|=1,Mn(n,r,l,p),r.child)}function v0(n,r,l,c,p,m){return se(r),r.updateQueue=null,l=Rt(r,c,l,p),Dt(n),c=dr(),n!==null&&!bn?(Ln(n,r,m),Vr(n,r,m)):(pt&&c&&oe(r),r.flags|=1,Mn(n,r,l,m),r.child)}function y0(n,r,l,c,p){if(se(r),r.stateNode===null){var m=ea,M=l.contextType;typeof M=="object"&&M!==null&&(m=W(M)),m=new l(c,m),r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Ep,r.stateNode=m,m._reactInternals=r,m=r.stateNode,m.props=c,m.state=r.memoizedState,m.refs={},pl(r),M=l.contextType,m.context=typeof M=="object"&&M!==null?W(M):ea,m.state=r.memoizedState,M=l.getDerivedStateFromProps,typeof M=="function"&&(uh(r,l,M,c),m.state=r.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(M=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),M!==m.state&&Ep.enqueueReplaceState(m,m.state,null),H(r,c,m,p),R(),m.state=r.memoizedState),typeof m.componentDidMount=="function"&&(r.flags|=4194308),c=!0}else if(n===null){m=r.stateNode;var D=r.memoizedProps,$=to(l,D);m.props=$;var ae=m.context,he=l.contextType;M=ea,typeof he=="object"&&he!==null&&(M=W(he));var we=l.getDerivedStateFromProps;he=typeof we=="function"||typeof m.getSnapshotBeforeUpdate=="function",D=r.pendingProps!==D,he||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(D||ae!==M)&&l0(r,m,c,M),xs=!1;var Le=r.memoizedState;m.state=Le,H(r,c,m,p),R(),ae=r.memoizedState,D||Le!==ae||xs?(typeof we=="function"&&(uh(r,l,we,c),ae=r.memoizedState),($=xs||a0(r,l,$,c,Le,ae,M))?(he||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(r.flags|=4194308)):(typeof m.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=c,r.memoizedState=ae),m.props=c,m.state=ae,m.context=M,c=$):(typeof m.componentDidMount=="function"&&(r.flags|=4194308),c=!1)}else{m=r.stateNode,ml(n,r),M=r.memoizedProps,he=to(l,M),m.props=he,we=r.pendingProps,Le=m.context,ae=l.contextType,$=ea,typeof ae=="object"&&ae!==null&&($=W(ae)),D=l.getDerivedStateFromProps,(ae=typeof D=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(M!==we||Le!==$)&&l0(r,m,c,$),xs=!1,Le=r.memoizedState,m.state=Le,H(r,c,m,p),R();var bt=r.memoizedState;M!==we||Le!==bt||xs||n!==null&&n.dependencies!==null&&B(n.dependencies)?(typeof D=="function"&&(uh(r,l,D,c),bt=r.memoizedState),(he=xs||a0(r,l,he,c,Le,bt,$)||n!==null&&n.dependencies!==null&&B(n.dependencies))?(ae||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(c,bt,$),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(c,bt,$)),typeof m.componentDidUpdate=="function"&&(r.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof m.componentDidUpdate!="function"||M===n.memoizedProps&&Le===n.memoizedState||(r.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===n.memoizedProps&&Le===n.memoizedState||(r.flags|=1024),r.memoizedProps=c,r.memoizedState=bt),m.props=c,m.state=bt,m.context=$,c=he):(typeof m.componentDidUpdate!="function"||M===n.memoizedProps&&Le===n.memoizedState||(r.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===n.memoizedProps&&Le===n.memoizedState||(r.flags|=1024),c=!1)}return m=c,Vo(n,r),c=(r.flags&128)!==0,m||c?(m=r.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:m.render(),r.flags|=1,n!==null&&c?(r.child=uo(r,n.child,null,p),r.child=uo(r,null,l,p)):Mn(n,r,l,p),r.memoizedState=m.state,n=r.child):n=Vr(n,r,p),n}function _0(n,r,l,c){return Ot(),r.flags|=256,Mn(n,r,l,c),r.child}function dh(n){return{baseLanes:n,cachePool:yi()}}function hh(n,r,l){return n=n!==null?n.childLanes&~l:0,r&&(n|=Ci),n}function x0(n,r,l){var c=r.pendingProps,p=!1,m=(r.flags&128)!==0,M;if((M=m)||(M=n!==null&&n.memoizedState===null?!1:(Vn.current&2)!==0),M&&(p=!0,r.flags&=-129),M=(r.flags&32)!==0,r.flags&=-33,n===null){if(pt){if(p?Se(r):Ve(),(n=Zt)?(n=Iw(n,Bi),n!==null&&(r.memoizedState={dehydrated:n,treeContext:vs!==null?{id:vr,overflow:yr}:null,retryLane:536870912,hydrationErrors:null},l=_v(n),l.return=r,r.child=l,In=r,Zt=null)):n=null,n===null)throw tt(r);return fp(n)?r.lanes=32:r.lanes=536870912,null}return m=c.children,c=c.fallback,p?(Ve(),p=r.mode,m=Qu({mode:"hidden",children:m},p),c=no(c,p,l,null),m.return=r,c.return=r,m.sibling=c,r.child=m,c=r.child,c.memoizedState=dh(l),c.childLanes=hh(n,M,l),r.memoizedState=Cp,vl(null,c)):(Se(r),ph(r,m))}var D=n.memoizedState;if(D!==null){var $=D.dehydrated;if($!==null)return GS(n,r,m,M,c,$,D,l)}return p?(Ve(),p=c.fallback,m=r.mode,D=n.child,$=D.sibling,c=Gr(D,{mode:"hidden",children:c.children}),c.subtreeFlags=D.subtreeFlags&1206910976,$!==null?p=Gr($,p):(p=no(p,m,l,null),p.flags|=2),p.return=r,c.return=r,c.sibling=p,r.child=c,vl(null,c),c=r.child,p=n.child.memoizedState,p===null?p=dh(l):(m=p.cachePool,m!==null?(D=gr?sn._currentValue:sn._currentValue2,m=m.parent!==D?{parent:D,pool:D}:m):m=yi(),p={baseLanes:p.baseLanes|l,cachePool:m}),c.memoizedState=p,c.childLanes=hh(n,M,l),r.memoizedState=Cp,vl(n.child,c)):(Se(r),l=n.child,n=l.sibling,l=Gr(l,{mode:"visible",children:c.children}),l.return=r,l.sibling=null,n!==null&&(M=r.deletions,M===null?(r.deletions=[n],r.flags|=16):M.push(n)),r.child=l,r.memoizedState=null,l)}function ph(n,r){return r=Qu({mode:"visible",children:r},n.mode),r.return=n,n.child=r}function Qu(n,r){return n=t(22,n,null,r),n.lanes=0,n}function Zu(n,r,l){return uo(r,n.child,null,l),n=ph(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function GS(n,r,l,c,p,m,M,D){if(l)return r.flags&256?(Se(r),r.flags&=-257,Zu(n,r,D)):r.memoizedState!==null?(Ve(),r.child=n.child,r.flags|=128,null):(Ve(),m=p.fallback,M=r.mode,p=Qu({mode:"visible",children:p.children},M),m=no(m,M,D,null),m.flags|=2,p.return=r,m.return=r,p.sibling=m,r.child=p,uo(r,n.child,null,D),p=r.child,p.memoizedState=dh(D),p.childLanes=hh(n,c,D),r.memoizedState=Cp,vl(null,p));if(Se(r),fp(m))return c=bw(m).digest,c!==""&&(p=Error(o(419)),p.stack="",p.digest=c,Ct({value:p,source:null,stack:null})),Zu(n,r,D);if(bn||w(n,r,D,!1),c=(D&n.childLanes)!==0,bn||c){if(Ss.current!==null)return Zu(n,r,D);if(c=Xt,c!==null&&(p=z(c,D),p!==0&&p!==M.retryLane))throw M.retryLane=p,Di(n,p),ui(c,n,p),Ap;return cp(m)||uc(),Zu(n,r,D)}return cp(m)?(r.flags|=192,r.child=n.child,null):(n=M.treeContext,Un&&(Zt=Tw(m),In=r,pt=!0,_s=null,Bi=!1,n!==null&&Re(r,n)),r=ph(r,p.children),r.flags|=134221824,r)}function S0(n,r,l){n.lanes|=r;var c=n.alternate;c!==null&&(c.lanes|=r),De(n.return,r,l)}function w0(n){for(var r=null;n!==null;){var l=n.alternate;l!==null&&qt(l)===null&&(r=n),n=n.sibling}return r}function ec(n,r,l,c,p,m){var M=n.memoizedState;M===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:p,treeForkCount:m}:(M.isBackwards=r,M.rendering=null,M.renderingStartTime=0,M.last=c,M.tail=l,M.tailMode=p,M.treeForkCount=m)}function mh(n){var r=n.child;for(n.child=null;r!==null;){var l=r.sibling;r.sibling=n.child,n.child=r,r=l}}function gh(n,r,l){var c=r.pendingProps,p=c.revealOrder,m=c.tail;c=c.children;var M=Vn.current;if(r.flags&128)return st(r,M),null;var D=(M&2)!==0;if(D?(M=M&1|2,r.flags|=128):M&=1,st(r,M),p==="backwards"&&n!==null?(mh(n),Mn(n,r,c,l),mh(n)):Mn(n,r,c,l),c=pt?Il:0,!D&&n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&S0(n,l,r);else if(n.tag===19)S0(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(p){case"backwards":l=w0(r.child),l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null,mh(r)),ec(r,!0,p,null,m,c);break;case"unstable_legacy-backwards":for(l=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&qt(n)===null){r.child=p;break}n=p.sibling,p.sibling=l,l=p,p=n}ec(r,!0,l,null,m,c);break;case"together":ec(r,!1,null,null,void 0,c);break;case"independent":r.memoizedState=null;break;default:l=w0(r.child),l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null),ec(r,!1,p,l,m,c)}return r.child}function M0(n,r,l){var c=r.pendingProps;return ft(r,r.type,c.value),Mn(n,r,c.children,l),r.child}function Vr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),Ms|=r.lanes,(l&r.childLanes)===0)if(n!==null){if(w(n,r,l,!1),(l&r.childLanes)===0)return null}else return null;if(n!==null&&r.child!==n.child)throw Error(o(153));if(r.child!==null){for(n=r.child,l=Gr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=Gr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function bh(n,r){return(n.lanes&r)!==0?!0:(n=n.dependencies,!!(n!==null&&B(n)))}function WS(n,r,l){switch(r.tag){case 3:qe(r,r.stateNode.containerInfo),ft(r,sn,n.memoizedState.cache),Ot();break;case 27:case 5:ct(r);break;case 4:qe(r,r.stateNode.containerInfo);break;case 10:ft(r,r.type,r.memoizedProps.value);break;case 31:if(r.memoizedState!==null)return r.flags|=128,Oe(r),null;break;case 13:var c=r.memoizedState;if(c!==null){if(c.dehydrated!==null)return Se(r),r.flags|=128,null;c=w(n,r,l,!1);var p=r.child.childLanes;return c||(l&p)!==0?x0(n,r,l):(Se(r),n=Vr(n,r,l),n!==null?n.sibling:null)}Se(r);break;case 19:if(r.flags&128)return gh(n,r,l);if(p=(n.flags&128)!==0,c=(l&r.childLanes)!==0,c||(w(n,r,l,!1),c=(l&r.childLanes)!==0),p){if(c)return gh(n,r,l);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),st(r,Vn.current),c)break;return null;case 22:return r.lanes=0,m0(n,r,l,r.pendingProps);case 24:ft(r,sn,n.memoizedState.cache)}return Vr(n,r,l)}function T0(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps)bn=!0;else{if(!bh(n,l)&&(r.flags&128)===0)return bn=!1,WS(n,r,l);bn=(n.flags&131072)!==0}else bn=!1,pt&&(r.flags&1048576)!==0&&kt(r,Il,r.index);switch(r.lanes=0,r.tag){case 16:e:{var c=r.pendingProps;if(n=Yi(r.elementType),r.type=n,typeof n=="function")Kh(n)?(c=to(n,c),r.tag=1,r=y0(null,r,n,c,l)):(r.tag=0,r=fh(null,r,n,c,l));else{if(n!=null){var p=n.$$typeof;if(p===tp){r.tag=11,r=d0(null,r,n,c,l);break e}else if(p===rp){r.tag=14,r=h0(null,r,n,c,l);break e}else if(p===Wr){r.tag=10,r.type=n,r=M0(null,r,l);break e}}throw r=g(n)||n,Error(o(306,r,""))}}return r;case 0:return fh(n,r,r.type,r.pendingProps,l);case 1:return c=r.type,p=to(c,r.pendingProps),y0(n,r,c,p,l);case 3:e:{if(qe(r,r.stateNode.containerInfo),n===null)throw Error(o(387));var m=r.pendingProps;p=r.memoizedState,c=p.element,ml(n,r),H(r,m,null,l);var M=r.memoizedState;if(m=M.cache,ft(r,sn,m),m!==p.cache&&N(r,[sn],l,!0),R(),m=M.element,Un&&p.isDehydrated)if(p={element:m,isDehydrated:!1,cache:M.cache},r.updateQueue.baseState=p,r.memoizedState=p,r.flags&256){r=_0(n,r,m,l);break e}else if(m!==c){c=He(Error(o(424)),r),Ct(c),r=_0(n,r,m,l);break e}else for(Un&&(Zt=ww(r.stateNode.containerInfo),In=r,pt=!0,_s=null,Bi=!0),l=oy(r,null,m,l),r.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(Ot(),m===c){r=Vr(n,r,l);break e}Mn(n,r,m,l)}r=r.child}return r;case 26:if(zi)return Vo(n,r),n===null?(l=Xv(r.type,null,r.pendingProps,null))?r.memoizedState=l:pt||(r.stateNode=$v(r.type,r.pendingProps,ys.current,r)):r.memoizedState=Xv(r.type,n.memoizedProps,r.pendingProps,n.memoizedState),null;case 27:if(rn)return ct(r),n===null&&rn&&pt&&(c=r.stateNode=Qv(r.type,r.pendingProps,ys.current,Bn.current,!1),In=r,Bi=!0,Zt=Ew(r.type,c,Zt)),Mn(n,r,r.pendingProps.children,l),Vo(n,r),n===null&&(r.flags|=4194304),r.child;case 5:return n===null&&pt&&(Xw(r.type,r.pendingProps,Bn.current),(p=c=Zt)&&(c=Aw(c,r.type,r.pendingProps,Bi),c!==null?(r.stateNode=c,In=r,Zt=Sw(c),Bi=!1,p=!0):p=!1),p||tt(r)),ct(r),p=r.type,m=r.pendingProps,M=n!==null?n.memoizedProps:null,c=m.children,pc(p,m)?c=null:M!==null&&pc(p,M)&&(r.flags|=32),r.memoizedState!==null&&(p=We(n,r,ei,null,null,l),gr?qr._currentValue=p:qr._currentValue2=p),Vo(n,r),Mn(n,r,c,l),r.child;case 6:return n===null&&pt&&(Yw(r.pendingProps,Bn.current),(n=l=Zt)&&(l=Cw(l,r.pendingProps,Bi),l!==null?(r.stateNode=l,In=r,Zt=null,n=!0):n=!1),n||tt(r)),null;case 13:return x0(n,r,l);case 4:return qe(r,r.stateNode.containerInfo),c=r.pendingProps,n===null?r.child=uo(r,null,c,l):Mn(n,r,c,l),r.child;case 11:return d0(n,r,r.type,r.pendingProps,l);case 7:return c=r.pendingProps,Vo(n,r),Mn(n,r,c,l),r.child;case 8:return Mn(n,r,r.pendingProps.children,l),r.child;case 12:return Mn(n,r,r.pendingProps.children,l),r.child;case 10:return M0(n,r,l);case 9:return p=r.type._context,c=r.pendingProps.children,se(r),p=W(p),c=c(p),r.flags|=1,Mn(n,r,c,l),r.child;case 14:return h0(n,r,r.type,r.pendingProps,l);case 15:return p0(n,r,r.type,r.pendingProps,l);case 19:return gh(n,r,l);case 31:return VS(n,r,l);case 22:return m0(n,r,l,r.pendingProps);case 24:return se(r),c=W(sn),n===null?(p=Bt(),p===null&&(p=Xt,m=ge(),p.pooledCache=m,m.refCount++,m!==null&&(p.pooledCacheLanes|=l),p=m),r.memoizedState={parent:c,cache:p},pl(r),ft(r,sn,p)):((n.lanes&l)!==0&&(ml(n,r),H(r,null,null,l),R()),p=n.memoizedState,m=r.memoizedState,p.parent!==c?(p={parent:c,cache:c},r.memoizedState=p,r.lanes===0&&(r.memoizedState=r.updateQueue.baseState=p),ft(r,sn,c)):(c=m.cache,ft(r,sn,c),c!==p.cache&&N(r,[sn],l,!0))),Mn(n,r,r.pendingProps.children,l),r.child;case 30:return r.stateNode===null&&(r.stateNode={autoName:null,paired:null,clones:null,ref:null}),c=r.pendingProps,c.name!=null&&c.name!=="auto"?r.flags|=n===null?18882560:18874368:pt&&oe(r),n!==null&&n.memoizedProps.name!==c.name?r.flags|=4194816:Vo(n,r),Mn(n,r,c.children,l),r.child;case 29:throw r.pendingProps}throw Error(o(156,r.tag))}function Ki(n){n.flags|=4}function tc(n){br&&(n.flags|=8)}function E0(n,r){if(n!==null&&n.child===r.child)return!1;if((r.flags&16)!==0)return!0;for(n=r.child;n!==null;){if((n.flags&8218)!==0||(n.subtreeFlags&8218)!==0)return!0;n=n.sibling}return!1}function vh(n,r,l,c){if(nn)for(l=r.child;l!==null;){if(l.tag===5||l.tag===6)ap(n,l.stateNode);else if(!(l.tag===4||rn&&l.tag===27)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}else if(br)for(var p=r.child;p!==null;){if(p.tag===5){var m=p.stateNode;l&&c&&(m=Vv(m,p.type,p.memoizedProps)),ap(n,m)}else if(p.tag===6)m=p.stateNode,l&&c&&(m=Gv(m,p.memoizedProps)),ap(n,m);else if(p.tag!==4){if(p.tag===22&&p.memoizedState!==null)m=p.child,m!==null&&(m.return=p),vh(n,p,!0,!0);else if(p.child!==null){p.child.return=p,p=p.child;continue}}if(p===r)break;for(;p.sibling===null;){if(p.return===null||p.return===r)return;p=p.return}p.sibling.return=p.return,p=p.sibling}}function A0(n,r,l,c){var p=!1;if(br)for(var m=r.child;m!==null;){if(m.tag===5){var M=m.stateNode;l&&c&&(M=Vv(M,m.type,m.memoizedProps)),Bv(n,M)}else if(m.tag===6)M=m.stateNode,l&&c&&(M=Gv(M,m.memoizedProps)),Bv(n,M);else if(m.tag!==4){if(m.tag===22&&m.memoizedState!==null)p=m.child,p!==null&&(p.return=m),A0(n,m,!0,!0),p=!0;else if(m.child!==null){m.child.return=m,m=m.child;continue}}if(m===r)break;for(;m.sibling===null;){if(m.return===null||m.return===r)return p;m=m.return}m.sibling.return=m.return,m=m.sibling}return p}function C0(n,r){if(br&&E0(n,r)){n=r.stateNode;var l=n.containerInfo,c=Uv();A0(c,r,!1,!1),n.pendingChildren=c,Ki(r),gw(l,c)}}function yh(n,r,l,c){if(nn)n.memoizedProps!==c&&Ki(r);else if(br){var p=n.stateNode,m=n.memoizedProps;if((n=E0(n,r))||m!==c){var M=Bn.current;m=mw(p,l,m,c,!n,null),m===p?r.stateNode=p:(tc(r),Pv(m,l,c,M)&&Ki(r),r.stateNode=m,n&&vh(m,r,!1,!1))}else r.stateNode=p}}function _h(n,r,l,c,p){if((n.mode&32)!==0&&(l===null?C1(r,c):R1(r,l,c))){if(n.flags|=16777216,(p&335544128)===p||lp(r,c))if(Nv(n.stateNode,r,c))n.flags|=8192;else if(uv())n.flags|=8192;else throw lo=Ec,wp}else n.flags&=-16777217}function R0(n,r){if(Jw(r)){if(n.flags|=16777216,!Jv(r))if(uv())n.flags|=8192;else throw lo=Ec,wp}else n.flags&=-16777217}function nc(n,r){r!==null&&(n.flags|=4),n.flags&16384&&(r=n.tag!==22?k():536870912,n.lanes|=r,da|=r)}function yl(n,r){if(!pt)switch(n.tailMode){case"visible":break;case"collapsed":for(var l=n.tail,c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null;break;default:for(r=n.tail,l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null}}function Kt(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,c=0;if(r)for(var p=n.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags&1206910976,c|=p.flags&1206910976,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=l,r}function jS(n,r,l){var c=r.pendingProps;switch(ue(r),r.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(r),null;case 1:return Kt(r),null;case 3:return l=r.stateNode,c=null,n!==null&&(c=n.memoizedState.cache),r.memoizedState.cache!==c&&(r.flags|=2048),ht(sn),Pe(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(Je(r)?Ki(r):n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,O())),C0(n,r),Kt(r),null;case 26:if(zi){var p=r.type,m=r.memoizedState;return n===null?(Ki(r),m!==null?(Kt(r),R0(r,m)):(Kt(r),_h(r,p,null,c,l))):m?m!==n.memoizedState?(Ki(r),Kt(r),R0(r,m)):(Kt(r),r.flags&=-16777217):(m=n.memoizedProps,nn?m!==c&&Ki(r):yh(n,r,p,c),Kt(r),_h(r,p,m,c,l)),null}case 27:if(rn){if(Qt(r),l=ys.current,p=r.type,n!==null&&r.stateNode!=null)nn?n.memoizedProps!==c&&Ki(r):yh(n,r,p,c);else{if(!c){if(r.stateNode===null)throw Error(o(166));return Kt(r),r.subtreeFlags&=-33554433,null}n=Bn.current,Je(r)?Tt(r,n):(n=Qv(p,c,l,n,!0),r.stateNode=n,Ki(r))}return Kt(r),r.subtreeFlags&=-33554433,null}case 5:if(Qt(r),p=r.type,n!==null&&r.stateNode!=null)yh(n,r,p,c);else{if(!c){if(r.stateNode===null)throw Error(o(166));return Kt(r),r.subtreeFlags&=-33554433,null}if(m=Bn.current,Je(r))Tt(r,m),Hw(r.stateNode,p,c,m)&&(r.flags|=64);else{var M=_1(p,c,ys.current,m,r);tc(r),vh(M,r,!1,!1),r.stateNode=M,Pv(M,p,c,m)&&Ki(r)}}return Kt(r),r.subtreeFlags&=-33554433,_h(r,r.type,n===null?null:n.memoizedProps,r.pendingProps,l),null;case 6:if(n&&r.stateNode!=null)l=n.memoizedProps,nn?l!==c&&Ki(r):br&&(l!==c?(n=ys.current,l=Bn.current,tc(r),r.stateNode=kv(c,n,l,r)):r.stateNode=n.stateNode);else{if(typeof c!="string"&&r.stateNode===null)throw Error(o(166));if(n=ys.current,l=Bn.current,Je(r)){if(!Un)throw Error(o(176));if(n=r.stateNode,l=r.memoizedProps,c=null,p=In,p!==null)switch(p.tag){case 27:case 5:c=p.memoizedProps}kw(n,l,r,c)||tt(r,!0)}else tc(r),r.stateNode=kv(c,n,l,r)}return Kt(r),null;case 31:if(l=r.memoizedState,n===null||n.memoizedState!==null){if(c=Je(r),l!==null){if(n===null){if(!c)throw Error(o(318));if(!Un)throw Error(o(556));if(n=r.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(557));Nw(n,r)}else Ot(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Kt(r),n=!1}else l=O(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=l),n=!0;if(!n)return r.flags&256?(Ue(r),r):(Ue(r),null);if((r.flags&128)!==0)throw Error(o(558))}return Kt(r),null;case 13:if(c=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(p=Je(r),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(o(318));if(!Un)throw Error(o(344));if(p=r.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(o(317));Lw(p,r)}else Ot(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Kt(r),p=!1}else p=O(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=p),p=!0;if(!p)return r.flags&256?(Ue(r),r):(Ue(r),null)}return Ue(r),(r.flags&128)!==0?(r.lanes=l,r):(l=c!==null,n=n!==null&&n.memoizedState!==null,l&&(c=r.child,p=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(p=c.alternate.memoizedState.cachePool.pool),m=null,c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(m=c.memoizedState.cachePool.pool),m!==p&&(c.flags|=2048)),l!==n&&l&&(r.child.flags|=8192),nc(r,r.updateQueue),Kt(r),null);case 4:return Pe(),C0(n,r),n===null&&M1(r.stateNode.containerInfo),r.flags|=67108864,Kt(r),null;case 10:return ht(r.type),Kt(r),null;case 19:if(Lt(r),c=r.memoizedState,c===null)return Kt(r),null;if(p=(r.flags&128)!==0,m=c.rendering,m===null)if(p)yl(c,!1);else{if(un!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(m=qt(n),m!==null){for(r.flags|=128,yl(c,!1),n=m.updateQueue,r.updateQueue=n,nc(r,n),r.subtreeFlags=0,n=l,l=r.child;l!==null;)yv(l,n),l=l.sibling;return st(r,Vn.current&1|2),pt&&yt(r,c.treeForkCount),r.child}n=n.sibling}c.tail!==null&&ci()>Ul&&(r.flags|=128,p=!0,yl(c,!1),r.lanes=4194304)}else{if(!p)if(n=qt(m),n!==null){if(r.flags|=128,p=!0,n=n.updateQueue,r.updateQueue=n,nc(r,n),yl(c,!0),c.tail===null&&c.tailMode!=="collapsed"&&c.tailMode!=="visible"&&!m.alternate&&!pt)return Kt(r),null}else 2*ci()-c.renderingStartTime>Ul&&l!==536870912&&(r.flags|=128,p=!0,yl(c,!1),r.lanes=4194304);c.isBackwards?(m.sibling=r.child,r.child=m):(n=c.last,n!==null?n.sibling=m:r.child=m,c.last=m)}if(c.tail!==null){n=c.tail;e:{for(l=n;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return c.rendering=n,c.tail=n.sibling,c.renderingStartTime=ci(),n.sibling=null,m=Vn.current,m=p?m&1|2:m&1,c.tailMode==="visible"||c.tailMode==="collapsed"||!l||pt?st(r,m):(l=m,S(Hn,r),S(Vn,l),ti===null&&(ti=r)),pt&&yt(r,c.treeForkCount),n}return Kt(r),null;case 22:case 23:return Ue(r),ke(),c=r.memoizedState!==null,n!==null?n.memoizedState!==null!==c&&(r.flags|=8192):c&&(r.flags|=8192),c?(l&536870912)!==0&&(r.flags&128)===0&&(Kt(r),r.subtreeFlags&6&&(r.flags|=8192)):Kt(r),l=r.updateQueue,l!==null&&nc(r,l.retryQueue),l=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048),n!==null&&_(ao),null;case 24:return l=null,n!==null&&(l=n.memoizedState.cache),r.memoizedState.cache!==l&&(r.flags|=2048),ht(sn),Kt(r),null;case 25:return null;case 30:return r.flags|=33554432,Kt(r),null}throw Error(o(156,r.tag))}function qS(n,r){switch(ue(r),r.tag){case 1:return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return ht(sn),Pe(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 26:case 27:case 5:return Qt(r),null;case 31:if(r.memoizedState!==null){if(Ue(r),r.alternate===null)throw Error(o(340));Ot()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 13:if(Ue(r),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(o(340));Ot()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Lt(r),n=r.flags,n&65536?(r.flags=n&-65537|128,n=r.memoizedState,n!==null&&(n.rendering=null,n.tail=null),r.flags|=4,r):null;case 4:return Pe(),null;case 10:return ht(r.type),null;case 22:case 23:return Ue(r),ke(),n!==null&&_(ao),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 24:return ht(sn),null;case 25:return null;default:return null}}function I0(n,r){switch(ue(r),r.tag){case 3:ht(sn),Pe();break;case 26:case 27:case 5:Qt(r);break;case 4:Pe();break;case 31:r.memoizedState!==null&&Ue(r);break;case 13:Ue(r);break;case 19:Lt(r);break;case 10:ht(r.type);break;case 22:case 23:Ue(r),ke(),n!==null&&_(ao);break;case 24:ht(sn)}}function _l(n,r){try{var l=r.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var p=c.next;l=p;do{if((l.tag&n)===n){c=void 0;var m=l.create,M=l.inst;c=m(),M.destroy=c}l=l.next}while(l!==p)}}catch(D){Ft(r,r.return,D)}}function hs(n,r,l){try{var c=r.updateQueue,p=c!==null?c.lastEffect:null;if(p!==null){var m=p.next;c=m;do{if((c.tag&n)===n){var M=c.inst,D=M.destroy;if(D!==void 0){M.destroy=void 0,p=r;var $=l,ae=D;try{ae()}catch(he){Ft(p,$,he)}}}c=c.next}while(c!==m)}}catch(he){Ft(r,r.return,he)}}function P0(n){var r=n.updateQueue;if(r!==null){var l=n.stateNode;try{J(r,l)}catch(c){Ft(n,n.return,c)}}}function k0(n,r,l){l.props=to(n.type,n.memoizedProps),l.state=n.memoizedState;try{l.componentWillUnmount()}catch(c){Ft(n,r,c)}}function hr(n,r){try{var l=n.ref;if(l!==null){switch(n.tag){case 26:case 27:case 5:var c=El(n.stateNode);break;case 30:var p=n.stateNode,m=ne(n.memoizedProps,p);(p.ref===null||p.ref.name!==m)&&(p.ref=zv(m)),c=p.ref;break;case 7:n.stateNode===null&&(n.stateNode=dw(n)),c=n.stateNode;break;default:c=n.stateNode}typeof l=="function"?n.refCleanup=l(c):l.current=c}}catch(M){Ft(n,r,M)}}function zn(n,r){var l=n.ref,c=n.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(p){Ft(n,r,p)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(p){Ft(n,r,p)}else l.current=null}function N0(){var n=Xn;return Xn=!1,n}function xl(n,r){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&r!==null)for(var l=0;l<r.length;l++)Ov(n.stateNode,r[l])}function L0(n){for(var r=n.return;r!==null&&(Sh(r)&&Ov(n.stateNode,r.stateNode),!xh(r));)r=r.return}function Sl(n){for(var r=n.return;r!==null&&(Sh(r)&&pw(n.stateNode,r.stateNode),!xh(r));)r=r.return}function xh(n){return n.tag===5||n.tag===3||(rn?n.tag===27:!1)}function Sh(n){return n&&n.tag===7&&n.stateNode!==null}function wh(n){var r=n.type,l=n.memoizedProps,c=n.stateNode;try{j1(c,r,l,n)}catch(p){Ft(n,n.return,p)}}function Mh(n,r,l){try{q1(n.stateNode,n.type,l,r,n)}catch(c){Ft(n,n.return,c)}}function D0(n){return n.tag===5||n.tag===3||(zi?n.tag===26:!1)||(rn?n.tag===27&&Qo(n.type):!1)||n.tag===4}function Th(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||D0(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(rn&&n.tag===27&&Qo(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Eh(n,r,l,c){var p=n.tag;if(p===5||p===6)p=n.stateNode,r?Y1(l,p,r):G1(l,p),xl(n,c),Xn=!0;else if(p!==4&&(rn&&p===27&&(xl(n,c),c=null,Qo(n.type)&&(l=n.stateNode,r=null)),n=n.child,n!==null))for(Eh(n,r,l,c),n=n.sibling;n!==null;)Eh(n,r,l,c),n=n.sibling}function ic(n,r,l,c){var p=n.tag;if(p===5||p===6)p=n.stateNode,r?X1(l,p,r):V1(l,p),xl(n,c),Xn=!0;else if(p!==4&&(rn&&p===27&&(xl(n,c),c=null,Qo(n.type)&&(l=n.stateNode)),n=n.child,n!==null))for(ic(n,r,l,c),n=n.sibling;n!==null;)ic(n,r,l,c),n=n.sibling}function Ah(n,r){if(n.tag===5||rn&&n.tag===27)xl(n,r);else if(n.tag!==4&&(n=n.child,n!==null))for(Ah(n,r),n=n.sibling;n!==null;)Ah(n,r),n=n.sibling}function F0(n,r,l){n=n.containerInfo;try{Hv(n,l)}catch(c){Ft(r,r.return,c)}}function z0(n){var r=n.stateNode,l=n.memoizedProps;try{Zw(n.type,l,r,n)}catch(c){Ft(n,n.return,c)}}function O0(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(Pc=!0)}function U0(){var n=_r;return _r=null,n}function Go(n,r,l,c,p){return fi=0,B0(n.child,r,l,c,p)}function B0(n,r,l,c,p){if(!nn)return!1;for(var m=!1;n!==null;){if(n.tag===5){var M=n.stateNode;if(c!==null){var D=up(M);c.push(D),mc(D)&&(m=!0)}else m||mc(up(M))&&(m=!0);Pc=!0,Fv(M,fi===0?r:r+"_"+fi,l),fi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p||B0(n.child,r,l,c,p)&&(m=!0));n=n.sibling}return m}function pr(n,r){if(nn)for(;n!==null;)n.tag===5?tw(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&r||pr(n.child,r)),n=n.sibling}function rc(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(rc(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var r=n.memoizedProps;if(r.name==null||r.name==="auto")throw Error(o(544));var l=r.name;r=te(r.default,r.share),r!=="none"&&(Go(n,l,r,null,!1)||pr(n.child,!1))}n=n.sibling}}function Ch(n,r){if(n.tag===30){var l=n.stateNode,c=n.memoizedProps,p=ne(c,l),m=te(c.default,l.paired?c.share:c.enter);m!=="none"?Go(n,p,m,null,!1)?(rc(n),l.paired||r||qo(n,c.onEnter)):pr(n.child,!1):rc(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Ch(n,r),n=n.sibling;else rc(n)}function Rh(n){if(Ei!==null&&Ei.size!==0){var r=Ei;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var l=n.memoizedProps,c=l.name;if(c!=null&&c!=="auto"){var p=r.get(c);if(p!==void 0){var m=te(l.default,l.share);if(m!=="none"&&(Go(n,c,m,null,!1)?(m=n.stateNode,p.paired=m,m.paired=p,qo(n,l.onShare)):pr(n.child,!1)),r.delete(c),r.size===0)break}}}Rh(n)}n=n.sibling}}}function Ih(n){if(n.tag===30){var r=n.memoizedProps,l=ne(r,n.stateNode),c=Ei!==null?Ei.get(l):void 0,p=te(r.default,c!==void 0?r.share:r.exit);p!=="none"&&(Go(n,l,p,null,!1)?c!==void 0?(p=n.stateNode,c.paired=p,p.paired=c,Ei.delete(l),qo(n,r.onShare)):qo(n,r.onExit):pr(n.child,!1)),Ei!==null&&Rh(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Ih(n),n=n.sibling;else Ei!==null&&Rh(n)}function H0(n){for(n=n.child;n!==null;){if(n.tag===30){var r=n.memoizedProps,l=ne(r,n.stateNode);r=te(r.default,r.update),n.flags&=-5,r!=="none"&&Go(n,l,r,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&H0(n);n=n.sibling}}function Ph(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var r=n.stateNode;r.paired!==null&&(r.paired=null,pr(n.child,!1))}Ph(n)}n=n.sibling}}function sc(n){if(n.tag===30)n.stateNode.paired=null,pr(n.child,!1),Ph(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)sc(n),n=n.sibling;else Ph(n)}function V0(n){for(n=n.child;n!==null;)n.tag===30?pr(n.child,!1):(n.subtreeFlags&33554432)!==0&&V0(n),n=n.sibling}function kh(n,r,l,c,p,m,M){if(!nn)return!1;for(var D=!1;r!==null;){if(r.tag===5){var $=r.stateNode;if(m!==null&&fi<m.length){var ae=m[fi],he=up($);(mc(ae)||mc(he))&&(D=!0),(n.flags&4)===0&&ow(ae,he)&&(n.flags|=4),aw(ae,he)&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&Fv($,fi===0?l:l+"_"+fi,p),D&&(n.flags&4)!==0||(_r===null&&(_r=[]),_r.push($,fi===0?c:c+"_"+fi,r.memoizedProps)),fi++}else(r.tag!==22||r.memoizedState===null)&&(r.tag===30&&M?n.flags|=r.flags&32:kh(n,r.child,l,c,p,m,M)&&(D=!0));r=r.sibling}return D}function G0(n,r){for(n=n.child;n!==null;){if(n.tag===30){var l=n.memoizedProps,c=n.stateNode,p=ne(l,c),m=te(l.default,l.update);if(r){c=c.clones;var M=c===null?null:c.map(sw)}else M=n.memoizedState,n.memoizedState=null;c=n;var D=n.child;fi=0,p=kh(c,D,p,p,m,M,!1),(n.flags&4)!==0&&p&&(r||qo(n,l.onUpdate))}else(n.subtreeFlags&33554432)!==0&&G0(n,r);n=n.sibling}}function XS(n,r,l){for(v1(n.containerInfo),n=(l&335544064)===l,kn=r,r=n?9270:1024;kn!==null;){if(l=kn,n){var c=l.deletions;if(c!==null)for(var p=0;p<c.length;p++)n&&Ih(c[p])}if(l.alternate===null&&(l.flags&2)!==0)n&&O0(l),oc(n);else{if(l.tag===22){if(c=l.alternate,l.memoizedState!==null){c!==null&&c.memoizedState===null&&n&&Ih(c),oc(n);continue}else if(c!==null&&c.memoizedState!==null){n&&O0(l),oc(n);continue}}c=l.child,(l.subtreeFlags&r)!==0&&c!==null?(c.return=l,kn=c):(n&&H0(l),oc(n))}}Ei=null}function oc(n){for(;kn!==null;){var r=kn,l=n,c=r.alternate,p=r.flags;switch(r.tag){case 0:case 11:case 15:break;case 1:if((p&1024)!==0&&c!==null){l=void 0,p=c.memoizedProps,c=c.memoizedState;var m=r.stateNode;try{var M=to(r.type,p);l=m.getSnapshotBeforeUpdate(M,c),m.__reactInternalSnapshotBeforeUpdate=l}catch(D){Ft(r,r.return,D)}}break;case 3:(p&1024)!==0&&nn&&fw(r.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&c!==null&&(l=ne(c.memoizedProps,c.stateNode),p=r.memoizedProps,p=te(p.default,p.update),p!=="none"&&Go(c,l,p,c.memoizedState=[],!0));break;default:if((p&1024)!==0)throw Error(o(163))}if(c=r.sibling,c!==null){c.return=r.return,kn=c;break}kn=r.return}}function W0(n,r,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:mr(n,l),c&4&&_l(5,l);break;case 1:if(mr(n,l),c&4)if(n=l.stateNode,r===null)try{n.componentDidMount()}catch(M){Ft(l,l.return,M)}else{var p=to(l.type,r.memoizedProps);r=r.memoizedState;try{n.componentDidUpdate(p,r,n.__reactInternalSnapshotBeforeUpdate)}catch(M){Ft(l,l.return,M)}}c&64&&P0(l),c&512&&hr(l,l.return);break;case 3:if(mr(n,l),c&64&&(c=l.updateQueue,c!==null)){if(n=null,l.child!==null)switch(l.child.tag){case 27:case 5:n=El(l.child.stateNode);break;case 1:n=l.child.stateNode}try{J(c,n)}catch(M){Ft(l,l.return,M)}}break;case 27:rn&&r===null&&c&4&&z0(l);case 26:case 5:if(mr(n,l),r===null){if(c&4)wh(l);else if(c&64){n=l.type,r=l.memoizedProps,p=l.stateNode;try{zw(p,n,r,l)}catch(M){Ft(l,l.return,M)}}}c&512&&hr(l,l.return);break;case 12:mr(n,l);break;case 31:mr(n,l),c&4&&X0(n,l);break;case 13:mr(n,l),c&4&&Y0(n,l),c&64&&(c=l.memoizedState,c!==null&&(c=c.dehydrated,c!==null&&(l=i1.bind(null,l),vw(c,l))));break;case 22:if(c=l.memoizedState!==null||Pn,!c){var m=r!==null&&r.memoizedState!==null||Ht;r=Pn,p=Ht,Pn=c,(Ht=m)&&!p?(c=rn?2:0,(l.subtreeFlags&8772)!==0&&(c|=1),$i(n,l,c)):mr(n,l),Pn=r,Ht=p}break;case 30:mr(n,l),c&512&&hr(l,l.return);break;case 7:c&512&&hr(l,l.return);default:mr(n,l)}}function Nh(n,r){if(nn)for(n=n.child;n!==null;)j0(n,r),n=n.sibling}function j0(n,r){if(nn)switch(n.tag){case 5:case 26:try{var l=n.stateNode;r?J1(l):Z1(n.stateNode,n.memoizedProps)}catch(m){Ft(n,n.return,m)}Lh(n,r);break;case 6:try{var c=n.stateNode;r?Q1(c):ew(c,n.memoizedProps),Xn=!0}catch(m){Ft(n,n.return,m)}break;case 18:try{var p=n.stateNode;r?jw(p):qw(n.stateNode)}catch(m){Ft(n,n.return,m)}break;case 22:case 23:n.memoizedState===null&&Nh(n,r);break;default:Nh(n,r)}}function Lh(n,r){if(nn&&n.subtreeFlags&67108864)for(n=n.child;n!==null;){var l=n,c=r;if(nn)switch(l.tag){case 4:j0(l,c);break;case 22:l.memoizedState===null&&Lh(l,c);break;default:Lh(l,c)}n=n.sibling}}function q0(n){var r=n.alternate;r!==null&&(n.alternate=null,q0(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&A1(r)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function _i(n,r,l){for(l=l.child;l!==null;)Dh(n,r,l),l=l.sibling}function Dh(n,r,l){if(Mi&&typeof Mi.onCommitFiberUnmount=="function")try{Mi.onCommitFiberUnmount(Rl,l)}catch{}switch(l.tag){case 26:if(zi){Ht||zn(l,r),_i(n,r,l),l.memoizedState?Kv(l.memoizedState):l.stateNode&&(Ht||hp(l.stateNode));break}case 27:if(rn){Ht||zn(l,r),Sl(l);var c=vn,p=di;Qo(l.type)&&(vn=l.stateNode,di=!1),_i(n,r,l),Zv(l.stateNode,l.type,l.memoizedProps),vn=c,di=p;break}case 5:Ht||zn(l,r),Sl(l);case 6:if(l.tag===6&&Sl(l),nn){if(c=vn,p=di,vn=null,_i(n,r,l),vn=c,di=p,vn!==null)if(di)try{$1(vn,l.stateNode),Xn=!0}catch(m){Ft(l,r,m)}else try{K1(vn,l.stateNode),Xn=!0}catch(m){Ft(l,r,m)}}else _i(n,r,l);break;case 18:nn&&vn!==null&&(di?Ww(vn,l.stateNode):Gw(vn,l.stateNode));break;case 4:nn?(c=vn,p=di,vn=l.stateNode.containerInfo,di=!0,_i(n,r,l),vn=c,di=p):(br&&F0(l.stateNode,l,Uv()),_i(n,r,l));break;case 0:case 11:case 14:case 15:hs(2,l,r),Ht||hs(4,l,r),_i(n,r,l);break;case 1:Ht||(zn(l,r),c=l.stateNode,typeof c.componentWillUnmount=="function"&&k0(l,r,c)),_i(n,r,l);break;case 21:_i(n,r,l);break;case 22:Ht=(c=Ht)||l.memoizedState!==null,_i(n,r,l),Ht=c;break;case 30:zn(l,r),_i(n,r,l);break;case 7:Ht||zn(l,r),_i(n,r,l);break;default:_i(n,r,l)}}function X0(n,r){if(Un&&r.memoizedState===null&&(n=r.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Uw(n)}catch(l){Ft(r,r.return,l)}}}function Y0(n,r){if(Un&&r.memoizedState===null&&(n=r.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Bw(n)}catch(l){Ft(r,r.return,l)}}function YS(n){switch(n.tag){case 31:case 13:case 19:var r=n.stateNode;return r===null&&(r=n.stateNode=new uy),r;case 22:return n=n.stateNode,r=n._retryCache,r===null&&(r=n._retryCache=new uy),r;default:throw Error(o(435,n.tag))}}function ac(n,r){var l=YS(n);r.forEach(function(c){if(!l.has(c)){l.add(c);var p=r1.bind(null,n,c);c.then(p,p)}})}function On(n,r,l){var c=r.deletions;if(c!==null)for(var p=0;p<c.length;p++){var m=c[p],M=n,D=r;if(nn){var $=D;e:for(;$!==null;){switch($.tag){case 27:if(rn){if(Qo($.type)){vn=$.stateNode,di=!1;break e}break}case 5:vn=$.stateNode,di=!1;break e;case 3:case 4:vn=$.stateNode.containerInfo,di=!0;break e}$=$.return}if(vn===null)throw Error(o(160));Dh(M,D,m),vn=null,di=!1}else Dh(M,D,m);M=m.alternate,M!==null&&(M.return=null),m.return=null}if(r.subtreeFlags&13886)for(r=r.child;r!==null;)K0(r,n,l),r=r.sibling}function K0(n,r,l){var c=n.alternate,p=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(p&4&&(c=n.updateQueue,c=c!==null?c.events:null,c!==null))for(var m=0;m<c.length;m++){var M=c[m];M.ref.impl=M.nextImpl}On(r,n,l),qn(n),p&4&&(hs(3,n,n.return),_l(3,n),hs(5,n,n.return));break;case 1:On(r,n,l),qn(n),p&512&&(Ht||c===null||zn(c,c.return)),p&64&&Pn&&(n=n.updateQueue,n!==null&&(r=n.callbacks,r!==null&&(p=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=p===null?r:p.concat(r))));break;case 26:if(zi){m=Ji,On(r,n,l),qn(n),p&512&&(Ht||c===null||zn(c,c.return)),p&4&&(l=c!==null?c.memoizedState:null,p=n.memoizedState,c===null?p===null?n.stateNode===null?n.stateNode=Pn?$v(n.type,n.memoizedProps,r.containerInfo,n):Kw(m,n.type,n.memoizedProps,n):Pn||dp(m,n.type,n.stateNode):n.stateNode=Yv(m,p,n.memoizedProps):l!==p?(l===null?(r=c.stateNode,r===null||Ht||hp(r)):Kv(l),p===null?Pn||dp(m,n.type,n.stateNode):Yv(m,p,n.memoizedProps)):p===null&&n.stateNode!==null&&Mh(n,n.memoizedProps,c.memoizedProps));break}case 27:if(rn){On(r,n,l),qn(n),p&512&&(Ht||c===null||zn(c,c.return)),c!==null&&p&4&&Mh(n,n.memoizedProps,c.memoizedProps);break}case 5:if(m=xr,xr=!1,On(r,n,l),xr=m,qn(n),p&512&&(Ht||c===null||zn(c,c.return)),nn){if(n.flags&32){r=n.stateNode;try{Dv(r),Xn=!0}catch(he){Ft(n,n.return,he)}}p&4&&n.stateNode!=null&&(r=n.memoizedProps,Mh(n,r,c!==null?c.memoizedProps:r)),p&1024&&(Rp=!0)}else br&&n.alternate!==null&&(n.alternate.stateNode=n.stateNode);break;case 6:if(On(r,n,l),qn(n),p&4&&nn){if(n.stateNode===null)throw Error(o(162));r=n.memoizedProps,p=c!==null?c.memoizedProps:r,l=n.stateNode;try{W1(l,p,r),Xn=!0}catch(he){Ft(n,n.return,he)}}break;case 3:if(Xn=!1,zi?($w(),m=Ji,Ji=gc(r.containerInfo),On(r,n,l),Ji=m):On(r,n,l),qn(n),p&4){if(nn&&Un&&c!==null&&c.memoizedState.isDehydrated)try{Ow(r.containerInfo)}catch(he){Ft(n,n.return,he)}if(br){p=r.containerInfo,r=r.pendingChildren;try{Hv(p,r),Xn=!0}catch(he){Ft(n,n.return,he)}}}Rp&&(Rp=!1,$0(n)),Xn=!1;break;case 4:c=xr,xr=Pn,m=N0(),zi?(M=Ji,Ji=gc(n.stateNode.containerInfo),On(r,n,l),qn(n),Ji=M):(On(r,n,l),qn(n)),Xn&&Fl&&(kc=!0),Xn=m,xr=c,p&4&&br&&F0(n.stateNode,n,n.stateNode.pendingChildren);break;case 12:On(r,n,l),qn(n);break;case 31:On(r,n,l),qn(n),p&4&&(r=n.updateQueue,r!==null&&(n.updateQueue=null,ac(n,r)));break;case 13:On(r,n,l),qn(n),n.child.flags&8192&&n.memoizedState!==null!=(c!==null&&c.memoizedState!==null)&&(Oc=ci()),p&4&&(r=n.updateQueue,r!==null&&(n.updateQueue=null,ac(n,r)));break;case 22:m=n.memoizedState!==null,M=c!==null&&c.memoizedState!==null;var D=Pn,$=Ht,ae=xr;Pn=D||m,xr=ae||m,Ht=$||M,On(r,n,l),Ht=$,xr=ae,Pn=D,qn(n),p&8192&&(r=n.stateNode,r._visibility=m?r._visibility&-2:r._visibility|1,!m||c===null||M||Pn||Ht||(r=rn?2:0,l=M||Ht,c=Pn,M=Ht,Pn=m||Pn,Ht=l,ps(n,r),Pn=c,Ht=M),nn&&(m||!xr)&&Nh(n,m)),p&4&&(r=n.updateQueue,r!==null&&(p=r.retryQueue,p!==null&&(r.retryQueue=null,ac(n,p))));break;case 19:On(r,n,l),qn(n),p&4&&(r=n.updateQueue,r!==null&&(n.updateQueue=null,ac(n,r)));break;case 30:p&512&&(Ht||c===null||zn(c,c.return)),p=N0(),m=Fl,M=(l&335544064)===l,D=n.memoizedProps,Fl=M&&te(D.default,D.update)!=="none",On(r,n,l),qn(n),M&&c!==null&&Xn&&(n.flags|=4),Fl=m,Xn=p;break;case 21:break;case 7:p&512&&(Ht||c===null||zn(c,c.return)),c&&c.stateNode!==null&&hw(n,c.stateNode);default:On(r,n,l),qn(n)}}function qn(n){var r=n.flags;if(r&2){try{for(var l,c=n.return;c!==null;){if(D0(c)){l=c;break}c=c.return}c=null;for(var p=n.return;p!==null;){if(Sh(p)){var m=p.stateNode;c===null?c=[m]:c.push(m)}if(xh(p))break;p=p.return}var M=c;if(nn){if(l==null)throw Error(o(160));switch(l.tag){case 27:if(rn){var D=l.stateNode,$=Th(n);ic(n,$,D,M);break}case 5:var ae=l.stateNode;l.flags&32&&(Dv(ae),l.flags&=-33);var he=Th(n);ic(n,he,ae,M);break;case 3:case 4:var we=l.stateNode.containerInfo,Le=Th(n);Eh(n,Le,we,M);break;default:throw Error(o(161))}}else Ah(n,M)}catch(bt){Ft(n,n.return,bt)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function $0(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var r=n;$0(r),r.tag===5&&r.flags&1024&&N1(r.stateNode),n=n.sibling}}function Wo(n,r){if(r.subtreeFlags&9270)for(r=r.child;r!==null;)J0(r,n),r=r.sibling;else G0(r,!1)}function J0(n,r){var l=n.alternate;if(l===null)Ch(n,!1);else switch(n.tag){case 3:if(Ip=Sr=!1,U0(),Wo(r,n),!Sr&&!kc){if(n=_r,n!==null)for(var c=0;c<n.length;c+=3)nw(n[c],n[c+1],n[c+2]);iw(r.containerInfo),Ip=!0}_r=null;break;case 5:Wo(r,n);break;case 4:c=Sr,Sr=!1,Wo(r,n),Sr&&(kc=!0),Sr=c;break;case 22:n.memoizedState===null&&(l.memoizedState!==null?Ch(n,!1):Wo(r,n));break;case 30:c=Sr;var p=U0();Sr=!1,Wo(r,n),Sr&&(n.flags|=4);var m=n.memoizedProps,M=n.stateNode;r=ne(m,M),M=ne(l.memoizedProps,M);var D=te(m.default,m.update);D==="none"?l=!1:(m=l.memoizedState,l.memoizedState=null,l=n.child,fi=0,l=kh(n,l,r,M,D,m,!0),fi!==(m===null?0:m.length)&&(n.flags|=32)),(n.flags&4)!==0&&l?(qo(n,n.memoizedProps.onUpdate),_r=p):p!==null&&(p.push.apply(p,_r),_r=p),Sr=(n.flags&32)!==0?!0:c;break;default:Wo(r,n)}}function mr(n,r){if(r.subtreeFlags&8772)for(r=r.child;r!==null;)W0(n,r.alternate,r),r=r.sibling}function ps(n,r){for(n=n.child;n!==null;){var l=n,c=r;switch(l.tag){case 0:case 11:case 14:case 15:hs(4,l,l.return),ps(l,c);break;case 1:zn(l,l.return);var p=l.stateNode;typeof p.componentWillUnmount=="function"&&k0(l,l.return,p),ps(l,c);break;case 27:rn&&(c&2)!==0&&Zv(l.stateNode,l.type,l.memoizedProps);case 5:zn(l,l.return),l.tag!==5&&l.tag!==27||Sl(l),ps(l,c);break;case 6:Sl(l);break;case 26:zn(l,l.return),zi&&(p=l.stateNode,l.memoizedState!==null||p===null||Ht||hp(p)),ps(l,c);break;case 22:l.memoizedState===null&&ps(l,c);break;case 30:zn(l,l.return),ps(l,c);break;case 7:zn(l,l.return);default:ps(l,c)}n=n.sibling}}function $i(n,r,l){for(l=(r.subtreeFlags&8772)!==0?l:l&-2,r=r.child;r!==null;){var c=r.alternate,p=n,m=r,M=m.flags,D=(l&1)!==0;switch(m.tag){case 0:case 11:case 15:$i(p,m,l),_l(4,m);break;case 1:if($i(p,m,l),c=m,p=c.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(he){Ft(c,c.return,he)}if(c=m,p=c.updateQueue,p!==null){var $=c.stateNode;try{var ae=p.shared.hiddenCallbacks;if(ae!==null)for(p.shared.hiddenCallbacks=null,p=0;p<ae.length;p++)ee(ae[p],$)}catch(he){Ft(c,c.return,he)}}D&&M&64&&P0(m),hr(m,m.return);break;case 27:rn&&(l&2)!==0&&z0(m);case 5:m.tag!==5&&m.tag!==27||L0(m),$i(p,m,l),D&&c===null&&M&4&&wh(m),hr(m,m.return);break;case 6:L0(m);break;case 26:zi&&($=m.stateNode,m.memoizedState!==null||$===null||Pn||dp(gc($.ownerDocument),m.type,$)),$i(p,m,l),D&&c===null&&M&4&&wh(m),hr(m,m.return);break;case 12:$i(p,m,l);break;case 31:$i(p,m,l),D&&M&4&&X0(p,m);break;case 13:$i(p,m,l),D&&M&4&&Y0(p,m);break;case 22:m.memoizedState===null&&$i(p,m,l),hr(m,m.return);break;case 30:$i(p,m,l),hr(m,m.return);break;case 7:hr(m,m.return);default:$i(p,m,l)}r=r.sibling}}function Fh(n,r){var l=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),n=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(n=r.memoizedState.cachePool.pool),n!==l&&(n!=null&&n.refCount++,l!=null&&ze(l))}function zh(n,r){n=null,r.alternate!==null&&(n=r.alternate.memoizedState.cache),r=r.memoizedState.cache,r!==n&&(r.refCount++,n!=null&&ze(n))}function Fi(n,r,l,c){var p=(l&335544064)===l;if(r.subtreeFlags&(p?10262:10256))for(r=r.child;r!==null;)Q0(n,r,l,c),r=r.sibling;else p&&V0(r)}function Q0(n,r,l,c){var p=(l&335544064)===l;p&&r.alternate===null&&r.return!==null&&r.return.alternate!==null&&sc(r);var m=r.flags;switch(r.tag){case 0:case 11:case 15:Fi(n,r,l,c),m&2048&&_l(9,r);break;case 1:Fi(n,r,l,c);break;case 3:Fi(n,r,l,c),p&&nn&&Ip&&rw(n.containerInfo),m&2048&&(n=null,r.alternate!==null&&(n=r.alternate.memoizedState.cache),r=r.memoizedState.cache,r!==n&&(r.refCount++,n!=null&&ze(n)));break;case 12:if(m&2048){Fi(n,r,l,c),n=r.stateNode;try{var M=r.memoizedProps,D=M.id,$=M.onPostCommit;typeof $=="function"&&$(D,r.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(ae){Ft(r,r.return,ae)}}else Fi(n,r,l,c);break;case 31:Fi(n,r,l,c);break;case 13:Fi(n,r,l,c);break;case 23:break;case 22:M=r.stateNode,D=r.alternate,r.memoizedState!==null?(p&&D!==null&&D.memoizedState===null&&sc(D),M._visibility&2?Fi(n,r,l,c):wl(n,r)):(p&&D!==null&&D.memoizedState!==null&&sc(r),M._visibility&2?Fi(n,r,l,c):(M._visibility|=2,jo(n,r,l,c,(r.subtreeFlags&10256)!==0||!1))),m&2048&&Fh(D,r);break;case 24:Fi(n,r,l,c),m&2048&&zh(r.alternate,r);break;case 30:p&&(p=r.alternate,p!==null&&(pr(p.child,!0),pr(r.child,!0))),Fi(n,r,l,c);break;default:Fi(n,r,l,c)}}function jo(n,r,l,c,p){for(p=p&&((r.subtreeFlags&10256)!==0||!1),r=r.child;r!==null;){var m=n,M=r,D=l,$=c,ae=M.flags;switch(M.tag){case 0:case 11:case 15:jo(m,M,D,$,p),_l(8,M);break;case 23:break;case 22:var he=M.stateNode;M.memoizedState!==null?he._visibility&2?jo(m,M,D,$,p):wl(m,M):(he._visibility|=2,jo(m,M,D,$,p)),p&&ae&2048&&Fh(M.alternate,M);break;case 24:jo(m,M,D,$,p),p&&ae&2048&&zh(M.alternate,M);break;default:jo(m,M,D,$,p)}r=r.sibling}}function wl(n,r){if(r.subtreeFlags&10256)for(r=r.child;r!==null;){var l=n,c=r,p=c.flags;switch(c.tag){case 22:wl(l,c),p&2048&&Fh(c.alternate,c);break;case 24:wl(l,c),p&2048&&zh(c.alternate,c);break;default:wl(l,c)}r=r.sibling}}function ms(n,r,l){if(n.subtreeFlags&fo)for(n=n.child;n!==null;)Z0(n,r,l),n=n.sibling}function Z0(n,r,l){switch(n.tag){case 26:if(ms(n,r,l),n.flags&fo)if(n.memoizedState!==null)Qw(l,Ji,n.memoizedState,n.memoizedProps);else{var c=n.stateNode,p=n.type;n=n.memoizedProps,((r&335544128)===r||lp(p,n))&&Lv(l,c,p,n)}break;case 5:ms(n,r,l),n.flags&fo&&(c=n.stateNode,p=n.type,n=n.memoizedProps,((r&335544128)===r||lp(p,n))&&Lv(l,c,p,n));break;case 3:case 4:zi?(c=Ji,Ji=gc(n.stateNode.containerInfo),ms(n,r,l),Ji=c):ms(n,r,l);break;case 22:n.memoizedState===null&&(c=n.alternate,c!==null&&c.memoizedState!==null?(c=fo,fo=16777216,ms(n,r,l),fo=c):ms(n,r,l));break;case 30:(n.flags&fo)!==0&&(c=n.memoizedProps.name,c!=null&&c!=="auto"&&(p=n.stateNode,p.paired=null,Ei===null&&(Ei=new Map),Ei.set(c,p))),ms(n,r,l);break;default:ms(n,r,l)}}function ev(n){var r=n.alternate;if(r!==null&&(n=r.child,n!==null)){r.child=null;do r=n.sibling,n.sibling=null,n=r;while(n!==null)}}function Ml(n){var r=n.deletions;if((n.flags&16)!==0){if(r!==null)for(var l=0;l<r.length;l++){var c=r[l];kn=c,nv(c,n)}ev(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)tv(n),n=n.sibling}function tv(n){switch(n.tag){case 0:case 11:case 15:Ml(n),n.flags&2048&&hs(9,n,n.return);break;case 3:Ml(n);break;case 12:Ml(n);break;case 22:var r=n.stateNode;n.memoizedState!==null&&r._visibility&2&&(n.return===null||n.return.tag!==13)?(r._visibility&=-3,lc(n)):Ml(n);break;default:Ml(n)}}function lc(n){var r=n.deletions;if((n.flags&16)!==0){if(r!==null)for(var l=0;l<r.length;l++){var c=r[l];kn=c,nv(c,n)}ev(n)}for(n=n.child;n!==null;){switch(r=n,r.tag){case 0:case 11:case 15:hs(8,r,r.return),lc(r);break;case 22:l=r.stateNode,l._visibility&2&&(l._visibility&=-3,lc(r));break;default:lc(r)}n=n.sibling}}function nv(n,r){for(;kn!==null;){var l=kn;switch(l.tag){case 0:case 11:case 15:hs(8,l,r);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:ze(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,kn=c;else e:for(l=n;kn!==null;){c=kn;var p=c.sibling,m=c.return;if(q0(c),c===l){kn=null;break e}if(p!==null){p.return=m,kn=p;break e}kn=m}}}function Oh(n){var r=w1(n);if(r!=null){if(typeof r.memoizedProps["data-testname"]!="string")throw Error(o(364));return r}if(n=F1(n),n===null)throw Error(o(362));return n.stateNode.current}function Uh(n,r){var l=n.tag;switch(r.$$typeof){case Nc:if(n.type===r.value)return!0;break;case Lc:e:{for(r=r.value,n=[n,0],l=0;l<n.length;){var c=n[l++],p=c.tag,m=n[l++],M=r[m];if(p!==5&&p!==26&&p!==27||!Cl(c)){for(;M!=null&&Uh(c,M);)m++,M=r[m];if(m===r.length){r=!0;break e}else for(c=c.child;c!==null;)n.push(c,m),c=c.sibling}}r=!1}return r;case Dc:if((l===5||l===26||l===27)&&U1(n.stateNode,r.value))return!0;break;case zc:if((l===5||l===6||l===26||l===27)&&(n=O1(n),n!==null&&0<=n.indexOf(r.value)))return!0;break;case Fc:if((l===5||l===26||l===27)&&(n=n.memoizedProps["data-testname"],typeof n=="string"&&n.toLowerCase()===r.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function Bh(n){switch(n.$$typeof){case Nc:return"<"+(g(n.value)||"Unknown")+">";case Lc:return":has("+(Bh(n)||"")+")";case Dc:return'[role="'+n.value+'"]';case zc:return'"'+n.value+'"';case Fc:return'[data-testname="'+n.value+'"]';default:throw Error(o(365))}}function iv(n,r){var l=[];n=[n,0];for(var c=0;c<n.length;){var p=n[c++],m=p.tag,M=n[c++],D=r[M];if(m!==5&&m!==26&&m!==27||!Cl(p)){for(;D!=null&&Uh(p,D);)M++,D=r[M];if(M===r.length)l.push(p);else for(p=p.child;p!==null;)n.push(p,M),p=p.sibling}}return l}function Hh(n,r){if(!Al)throw Error(o(363));n=Oh(n),n=iv(n,r),r=[],n=Array.from(n);for(var l=0;l<n.length;){var c=n[l++],p=c.tag;if(p===5||p===26||p===27)Cl(c)||r.push(c.stateNode);else for(c=c.child;c!==null;)n.push(c),c=c.sibling}return r}function xi(){return(xt&2)!==0&&At!==0?At&-At:Xe.T!==null?fe():T1()}function rv(){if(Ci===0)if((At&536870912)===0||pt){var n=vc;vc<<=1,(vc&3932160)===0&&(vc=262144),Ci=n}else Ci=536870912;return n=Hn.current,n!==null&&(n.flags|=32),Ci}function qo(n,r){if(r!=null){var l=n.stateNode,c=l.ref;c===null&&(c=l.ref=zv(ne(n.memoizedProps,l))),pa===null&&(pa=[]),pa.push(r.bind(null,c))}}function ui(n,r,l){(n===Xt&&(Gt===2||Gt===9)||n.cancelPendingCommit!==null)&&(Xo(n,0),gs(n,At,Ci,!1)),F(n,l),((xt&2)===0||n!==Xt)&&(n===Xt&&((xt&2)===0&&(ho|=l),un===4&&gs(n,At,Ci,!1)),Ee(n))}function sv(n,r,l){if((xt&6)!==0)throw Error(o(327));var c=!l&&(r&127)===0&&(r&n.expiredLanes)===0||E(n,r),p=c?JS(n,r):Gh(n,r,!0),m=c;do{if(p===0){fa&&!c&&gs(n,r,0,!1);break}else{if(l=n.current.alternate,m&&!KS(l)){p=Gh(n,r,!1),m=!1;continue}if(p===2){if(m=r,n.errorRecoveryDisabledLanes&m)var M=0;else M=n.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){r=M;e:{var D=n;p=Ol;var $=Un&&D.current.memoizedState.isDehydrated;if($&&(Xo(D,M).flags|=256),M=Gh(D,M,!1),M!==2&&M!==6){if(Pp&&!$){D.errorRecoveryDisabledLanes|=m,ho|=m,p=4;break e}m=hi,hi=p,m!==null&&(hi===null?hi=m:hi.push.apply(hi,m))}p=M}if(m=!1,p!==2)continue}}if(p===1){Xo(n,0),gs(n,r,0,!0);break}e:{switch(c=n,m=p,m){case 0:case 1:throw Error(o(345));case 4:if((r&4194048)!==r&&(r&62914560)!==r)break;case 6:gs(c,r,Ci,!ws);break e;case 2:hi=null;break;case 3:case 5:break;default:throw Error(o(329))}if((r&62914560)===r&&(p=Oc+300-ci(),10<p)){if(gs(c,r,Ci,!ws),y(c,0,!0)!==0)break e;wr=r,c.timeoutHandle=x1(ov.bind(null,c,l,hi,Uc,Np,r,Ci,ho,da,ws,m,"Throttled",-0,0),p);break e}ov(c,l,hi,Uc,Np,r,Ci,ho,da,ws,m,null,-0,0)}}break}while(!0);Ee(n)}function ov(n,r,l,c,p,m,M,D,$,ae,he,we,Le,bt){n.timeoutHandle=io;var Nt=r.subtreeFlags,Es=(m&335544064)===m;if(we=null,(Es||Nt&8192||(Nt&16785408)===16785408)&&(we=I1(),Ei=null,Z0(r,m,we),Es&&P1(we,n.containerInfo),Nt=(m&62914560)===m?Oc-ci():(m&4194048)===m?cy-ci():0,Nt=k1(we,Nt),Nt!==null)){wr=m,n.cancelPendingCommit=Nt(mv.bind(null,n,r,m,l,c,p,M,D,$,ae,he,we,null,Le,bt)),gs(n,m,M,!ae);return}mv(n,r,m,l,c,p,M,D,$,ae,he,we)}function KS(n){for(var r=n;;){var l=r.tag;if((l===0||l===11||l===15)&&r.flags&16384&&(l=r.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var p=l[c],m=p.getSnapshot;p=p.value;try{if(!Ti(m(),p))return!1}catch{return!1}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function gs(n,r,l,c){r=C(n,r),r&=~kp,r&=~ho,n.suspendedLanes|=r,n.pingedLanes&=~r,c&&(n.warmLanes|=r),c=n.expirationTimes;for(var p=r;0<p;){var m=31-wi(p),M=1<<m;c[m]=-1,p&=~M}l!==0&&A(n,l,r)}function av(){return(xt&6)===0?(Ne(0,!1),!1):!0}function Vh(){if(St!==null){if(Gt===0)var n=St.return;else n=St,Xr=ro=null,Hr(n),aa=null,Ll=0,n=St;for(;n!==null;)I0(n.alternate,n),n=n.return;St=null}}function Xo(n,r){var l=n.timeoutHandle;return l!==io&&(n.timeoutHandle=io,S1(l)),l=n.cancelPendingCommit,l!==null&&(n.cancelPendingCommit=null,l()),wr=0,Vh(),Xt=n,St=l=Gr(n.current,null),At=r,Gt=0,Ai=null,ws=!1,fa=E(n,r),Pp=!1,da=Ci=kp=ho=Ms=un=0,hi=Ol=null,Np=!1,Kr=C(n,r),Js(),l}function lv(n,r){at=null,Xe.H=Ic,r===oa||r===Tc?(r=ju(),Gt=3):r===wp?(r=ju(),Gt=4):Gt=r===Ap?8:r!==null&&typeof r=="object"&&typeof r.then=="function"?6:1,Ai=r,St===null&&(un=1,$u(n,He(r,n.current)))}function uv(){var n=Hn.current;return n===null?!0:(At&4194048)===At?ti===null:(At&62914560)===At||(At&536870912)!==0?n===ti:!1}function cv(){var n=Xe.H;return Xe.H=Ic,n===null?Ic:n}function fv(){var n=Xe.A;return Xe.A=mM,n}function uc(){un=4,ws||(At&4194048)!==At&&Hn.current!==null||(fa=!0),(Ms&134217727)===0&&(ho&134217727)===0||Xt===null||gs(Xt,At,Ci,!1)}function Gh(n,r,l){var c=xt;xt|=2;var p=cv(),m=fv();(Xt!==n||At!==r)&&(Uc=null,Xo(n,r)),r=!1;var M=un;e:do try{if(Gt!==0&&St!==null){var D=St,$=Ai;switch(Gt){case 8:Vh(),M=6;break e;case 3:case 2:case 9:case 6:Hn.current===null&&(r=!0);var ae=Gt;if(Gt=0,Ai=null,Yo(n,D,$,ae),l&&fa){M=0;break e}break;default:ae=Gt,Gt=0,Ai=null,Yo(n,D,$,ae)}}$S(),M=un;break}catch(he){lv(n,he)}while(!0);return r&&n.shellSuspendCounter++,Xr=ro=null,xt=c,Xe.H=p,Xe.A=m,St===null&&(Xt=null,At=0,Js()),M}function $S(){for(;St!==null;)dv(St)}function JS(n,r){var l=xt;xt|=2;var c=cv(),p=fv();Xt!==n||At!==r?(Uc=null,Ul=ci()+500,Xo(n,r)):fa=E(n,r);e:do try{if(Gt!==0&&St!==null){r=St;var m=Ai;t:switch(Gt){case 1:Gt=0,Ai=null,Yo(n,r,m,1);break;case 2:case 9:if(Wu(m)){Gt=0,Ai=null,hv(r);break}r=function(){Gt!==2&&Gt!==9||Xt!==n||(Gt=7),Ee(n)},m.then(r,r);break e;case 3:Gt=7;break e;case 4:Gt=5;break e;case 7:Wu(m)?(Gt=0,Ai=null,hv(r)):(Gt=0,Ai=null,Yo(n,r,m,7));break;case 5:var M=null;switch(St.tag){case 26:M=St.memoizedState;case 5:case 27:var D=St,$=D.type,ae=D.pendingProps;if(M?Jv(M):Nv(D.stateNode,$,ae)){Gt=0,Ai=null;var he=D.sibling;if(he!==null)St=he;else{var we=D.return;we!==null?(St=we,cc(we)):St=null}break t}}Gt=0,Ai=null,Yo(n,r,m,5);break;case 6:Gt=0,Ai=null,Yo(n,r,m,6);break;case 8:Vh(),un=6;break e;default:throw Error(o(462))}}QS();break}catch(Le){lv(n,Le)}while(!0);return Xr=ro=null,Xe.H=c,Xe.A=p,xt=l,St!==null?0:(Xt=null,At=0,Js(),un)}function QS(){for(;St!==null&&!nM();)dv(St)}function dv(n){var r=T0(n.alternate,n,Kr);n.memoizedProps=n.pendingProps,r===null?cc(n):St=r}function hv(n){var r=n,l=r.alternate;switch(r.tag){case 15:case 0:r=v0(l,r,r.pendingProps,r.type,void 0,At);break;case 11:r=v0(l,r,r.pendingProps,r.type.render,r.ref,At);break;case 5:Hr(r);var c=r;Un&&c===In&&(pt?(gt(c),c.tag===5&&c.stateNode!=null&&(Zt=c.stateNode)):(gt(c),pt=!0));default:I0(l,r),r=St=yv(r,Kr),r=T0(l,r,Kr)}n.memoizedProps=n.pendingProps,r===null?cc(n):St=r}function Yo(n,r,l,c){Xr=ro=null,Hr(r),aa=null,Ll=0;var p=r.return;try{if(HS(n,p,r,l,At)){un=1,$u(n,He(l,n.current)),St=null;return}}catch(m){if(p!==null)throw St=p,m;un=1,$u(n,He(l,n.current)),St=null;return}r.flags&32768?(pt||c===1?n=!0:fa||(At&536870912)!==0?n=!1:(ws=n=!0,(c===2||c===9||c===3||c===6)&&(c=Hn.current,c!==null&&c.tag===13&&(c.flags|=16384))),pv(r,n)):cc(r)}function cc(n){var r=n;do{if((r.flags&32768)!==0){pv(r,ws);return}n=r.return;var l=jS(r.alternate,r,Kr);if(l!==null){St=l;return}if(r=r.sibling,r!==null){St=r;return}St=r=n}while(r!==null);un===0&&(un=5)}function pv(n,r){do{var l=qS(n.alternate,n);if(l!==null){l.flags&=32767,St=l;return}if(l=n.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!r&&(n=n.sibling,n!==null)){St=n;return}St=n=l}while(n!==null);un=6,St=null}function mv(n,r,l,c,p,m,M,D,$,ae,he,we){n.cancelPendingCommit=null;do Tl();while(on!==0);if((xt&6)!==0)throw Error(o(327));if(r!==null){if(r===n.current)throw Error(o(177));n===Xt&&(St=Xt=null,At=0),po=r,Qi=n,wr=l,Dp=p,fy=c,ZS(n,r,l,M,D,$,we)}}function ZS(n,r,l,c,p,m,M){var D=r.lanes|r.childLanes;if(Lp=D,D|=Mp,j(n,l,D,c,p,m),pa=null,(l&335544064)===l?(ma=de(n),c=10262):(ma=null,c=10256),(r.subtreeFlags&c)!==0||(r.flags&c)!==0?(n.callbackNode=null,n.callbackPriority=0,s1(gp,function(){return Xh(),null})):(n.callbackNode=null,n.callbackPriority=0),Pc=!1,c=(r.flags&13878)!==0,(r.subtreeFlags&13878)!==0||c){c=Xe.T,Xe.T=null,p=jr(),Rn(2),m=xt,xt|=4;try{XS(n,r,l)}finally{xt=m,Rn(p),Xe.T=c}}on=1,Pc?ha=lw(M,n.containerInfo,ma,Wh,jh,t1,qh,Xh,e1,null,null):(Wh(),jh(),qh())}function e1(n){if(on!==0){var r=Qi.onRecoverableError;r(n,{componentStack:null})}}function t1(){on===3&&(on=0,J0(po,Qi),on=4)}function Wh(){if(on===1){on=0;var n=Qi,r=po,l=wr,c=(r.flags&13878)!==0;if((r.subtreeFlags&13878)!==0||c){c=Xe.T,Xe.T=null;var p=jr();Rn(2);var m=xt;xt|=4;try{Fl=kc=!1,K0(r,n,l),y1(n.containerInfo)}finally{xt=m,Rn(p),Xe.T=c}}n.current=r,on=2}}function jh(){if(on===2){on=0;var n=Qi,r=po,l=(r.flags&8772)!==0;if((r.subtreeFlags&8772)!==0||l){l=Xe.T,Xe.T=null;var c=jr();Rn(2);var p=xt;xt|=4;try{W0(n,r.alternate,r)}finally{xt=p,Rn(c),Xe.T=l}}on=3}}function qh(){if(on===4||on===3){on=0;var n=ha;ha=null,iM();var r=Qi,l=po,c=wr,p=fy,m=(c&335544064)===c?10262:10256;if((l.subtreeFlags&m)!==0||(l.flags&m)!==0?on=5:(on=0,po=Qi=null,gv(r,r.pendingLanes)),m=r.pendingLanes,m===0&&(Ts=null),q(c),l=l.stateNode,Mi&&typeof Mi.onCommitFiberRoot=="function")try{Mi.onCommitFiberRoot(Rl,l,void 0,(l.current.flags&128)===128)}catch{}if(p!==null){l=Xe.T,m=jr(),Rn(2),Xe.T=null;try{for(var M=r.onRecoverableError,D=0;D<p.length;D++){var $=p[D];M($.value,{componentStack:$.stack})}}finally{Xe.T=l,Rn(m)}}if(p=pa,M=ma,ma=null,p!==null&&(pa=null,M===null&&(M=[]),n!==null))for($=0;$<p.length;$++)l=(0,p[$])(M),l!==void 0&&cw(n,l);(wr&3)!==0&&Tl(),Ee(r),m=r.pendingLanes,(c&261930)!==0&&(m&42)!==0?r===Bc?Bl++:(Bl=0,Bc=r):(Bl=0,Bc=null),Un&&Vw(),Ne(0,!1)}}function gv(n,r){(n.pooledCacheLanes&=r)===0&&(r=n.pooledCache,r!=null&&(n.pooledCache=null,ze(r)))}function Tl(){return ha!==null&&(uw(ha),ha=null),Wh(),jh(),qh(),Xh()}function Xh(){if(on!==5)return!1;var n=Qi,r=Lp;Lp=0;var l=q(wr),c=32>l?32:l;l=Xe.T;var p=jr();try{Rn(c),Xe.T=null,c=Dp,Dp=null;var m=Qi,M=wr;if(on=0,po=Qi=null,wr=0,(xt&6)!==0)throw Error(o(331));var D=xt;if(xt|=4,tv(m.current),Q0(m,m.current,M,c),xt=D,Ne(0,!1),Mi&&typeof Mi.onPostCommitFiberRoot=="function")try{Mi.onPostCommitFiberRoot(Rl,m)}catch{}return!0}finally{Rn(p),Xe.T=l,gv(n,r)}}function bv(n,r,l){r=He(l,r),r=ch(n.stateNode,r,2),n=fr(n,r,2),n!==null&&(F(n,2),Ee(n))}function Ft(n,r,l){if(n.tag===3)bv(n,n,l);else for(;r!==null;){if(r.tag===3){bv(r,n,l);break}else if(r.tag===1){var c=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Ts===null||!Ts.has(c))){n=He(l,n),l=c0(2),c=fr(r,l,2),c!==null&&(f0(l,c,r,n),F(c,2),Ee(c));break}}r=r.return}}function Yh(n,r,l){var c=n.pingCache;if(c===null){c=n.pingCache=new gM;var p=new Set;c.set(r,p)}else p=c.get(r),p===void 0&&(p=new Set,c.set(r,p));p.has(l)||(Pp=!0,p.add(l),n=n1.bind(null,n,r,l),r.then(n,n))}function n1(n,r,l){var c=n.pingCache;c!==null&&c.delete(r),n.pingedLanes|=n.suspendedLanes&l,n.warmLanes&=~l,Xt===n&&(At&l)===l&&((un===4||un===3&&(At&62914560)===At&&300>ci()-Oc)&&(xt&2)===0?Xo(n,0):kp|=l,da===At&&(da=0)),Ee(n)}function vv(n,r){r===0&&(r=k()),n=Di(n,r),n!==null&&(F(n,r),Ee(n))}function i1(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),vv(n,l)}function r1(n,r){var l=0;switch(n.tag){case 31:case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(l=p.retryLane);break;case 19:c=n.stateNode;break;case 22:c=n.stateNode._retryCache;break;default:throw Error(o(314))}c!==null&&c.delete(r),vv(n,l)}function s1(n,r){return _c(n,r)}function o1(n,r,l,c){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kh(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Gr(n,r){var l=n.alternate;return l===null?(l=t(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&1206910976,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l.refCleanup=n.refCleanup,l}function yv(n,r){n.flags&=1206910978;var l=n.alternate;return l===null?(n.childLanes=0,n.lanes=r,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=l.childLanes,n.lanes=l.lanes,n.child=l.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=l.memoizedProps,n.memoizedState=l.memoizedState,n.updateQueue=l.updateQueue,n.type=l.type,r=l.dependencies,n.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext}),n}function fc(n,r,l,c,p,m){var M=0;if(c=n,typeof c=="function")Kh(c)&&(M=1);else if(typeof c=="string")M=zi&&rn?qv(n,l,Bn.current)?26:ey(n)?27:5:zi?qv(n,l,Bn.current)?26:5:rn&&ey(n)?27:5;else e:switch(c){case sp:return n=t(31,l,r,p),n.elementType=sp,n.lanes=m,n;case $o:return no(l.children,p,m,r);case Ev:M=8,p|=24;break;case ep:return n=t(12,l,r,p|2),n.elementType=ep,n.lanes=m,n;case np:return n=t(13,l,r,p),n.elementType=np,n.lanes=m,n;case ip:return n=t(19,l,r,p),n.elementType=ip,n.lanes=m,n;case c1:case op:return n=p|32,n=t(30,l,r,n),n.elementType=op,n.lanes=m,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof c=="object"&&c!==null)switch(c.$$typeof){case Wr:M=10;break e;case Av:M=9;break e;case tp:M=11;break e;case rp:M=14;break e;case bs:M=16,c=null;break e}M=29,l=Error(o(130,n===null?"null":typeof n,"")),c=null}return r=t(M,l,r,p),r.elementType=n,r.type=c,r.lanes=m,r}function no(n,r,l,c){return n=t(7,n,c,r),n.lanes=l,n}function $h(n,r,l){return n=t(6,n,null,r),n.lanes=l,n}function _v(n){var r=t(18,null,null,0);return r.stateNode=n,r}function Jh(n,r,l){return r=t(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function a1(n,r,l,c,p,m,M,D,$){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=io,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=L(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=L(0),this.hiddenUpdates=L(null),this.identifierPrefix=c,this.onUncaughtError=p,this.onCaughtError=m,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=$,this.transitionTypes=null,this.incompleteTransitions=new Map}function xv(n,r,l,c,p,m,M,D,$,ae,he,we){return n=new a1(n,r,l,M,$,ae,he,we,D),r=1,m===!0&&(r|=24),m=t(3,null,null,r),n.current=m,m.stateNode=n,r=ge(),r.refCount++,n.pooledCache=r,r.refCount++,m.memoizedState={element:c,isDehydrated:l,cache:r},pl(m),n}function Sv(n){return n?(n=ea,n):ea}function wv(n){var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=f(r),n=n!==null?d(n):null,n===null?null:El(n.stateNode)}function Mv(n,r,l,c,p,m){p=Sv(p),c.context===null?c.context=p:c.pendingContext=p,c=cr(r),c.payload={element:l},m=m===void 0?null:m,m!==null&&(c.callback=m),l=fr(n,c,r),l!==null&&(ui(l,n,r),Zs(l,n,r))}function Tv(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function Qh(n,r){Tv(n,r),(n=n.alternate)&&Tv(n,r)}var _t={},l1=dS.default,Si=Wn.default,Zh=Object.assign,u1=Symbol.for("react.element"),dc=Symbol.for("react.transitional.element"),Ko=Symbol.for("react.portal"),$o=Symbol.for("react.fragment"),Ev=Symbol.for("react.strict_mode"),ep=Symbol.for("react.profiler"),Av=Symbol.for("react.consumer"),Wr=Symbol.for("react.context"),tp=Symbol.for("react.forward_ref"),np=Symbol.for("react.suspense"),ip=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),bs=Symbol.for("react.lazy"),sp=Symbol.for("react.activity"),c1=Symbol.for("react.legacy_hidden"),f1=Symbol.for("react.memo_cache_sentinel"),op=Symbol.for("react.view_transition"),d1=Symbol.for("react.recoverable"),Cv=Symbol.iterator,Rv=Symbol.for("react.optimistic_key"),h1=Symbol.for("react.client.reference"),hc=Array.isArray,Xe=l1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,p1=e.rendererVersion,m1=e.rendererPackageName,Iv=e.extraDevToolsConfig,El=e.getPublicInstance,g1=e.getRootHostContext,b1=e.getChildHostContext,v1=e.prepareForCommit,y1=e.resetAfterCommit,_1=e.createInstance;e.cloneMutableInstance;var ap=e.appendInitialChild,Pv=e.finalizeInitialChildren,pc=e.shouldSetTextContent,kv=e.createTextInstance;e.cloneMutableTextInstance;var x1=e.scheduleTimeout,S1=e.cancelTimeout,io=e.noTimeout,gr=e.isPrimaryRenderer;e.warnsIfNotActing;var nn=e.supportsMutation,br=e.supportsPersistence,Un=e.supportsHydration,w1=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var M1=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var Rn=e.setCurrentUpdatePriority,jr=e.getCurrentUpdatePriority,T1=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var E1=e.shouldAttemptEagerTransition,A1=e.detachDeletedInstance;e.requestPostPaintCallback;var C1=e.maySuspendCommit,R1=e.maySuspendCommitOnUpdate,lp=e.maySuspendCommitInSyncRender,Nv=e.preloadInstance,I1=e.startSuspendingCommit,Lv=e.suspendInstance,P1=e.suspendOnActiveViewTransition,k1=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var Jo=e.NotPendingTransition,qr=e.HostTransitionContext,N1=e.resetFormInstance;e.bindToConsole;var L1=e.supportsMicrotasks,D1=e.scheduleMicrotask,Al=e.supportsTestSelectors,F1=e.findFiberRoot,z1=e.getBoundingRect,O1=e.getTextContent,Cl=e.isHiddenSubtree,U1=e.matchAccessibilityRole,B1=e.setFocusIfFocusable,H1=e.setupIntersectionObserver,V1=e.appendChild,G1=e.appendChildToContainer,W1=e.commitTextUpdate,j1=e.commitMount,q1=e.commitUpdate,X1=e.insertBefore,Y1=e.insertInContainerBefore,K1=e.removeChild,$1=e.removeChildFromContainer,Dv=e.resetTextContent,J1=e.hideInstance,Q1=e.hideTextInstance,Z1=e.unhideInstance,ew=e.unhideTextInstance,Fv=e.applyViewTransitionName,tw=e.restoreViewTransitionName,nw=e.cancelViewTransitionName,iw=e.cancelRootViewTransitionName,rw=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var up=e.measureInstance,sw=e.measureClonedInstance,mc=e.wasInstanceInViewport,ow=e.hasInstanceChanged,aw=e.hasInstanceAffectedParent,lw=e.startViewTransition;e.startGestureTransition;var uw=e.stopViewTransition,cw=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var zv=e.createViewTransitionInstance,fw=e.clearContainer,dw=e.createFragmentInstance,hw=e.updateFragmentInstanceFiber,Ov=e.commitNewChildToFragmentInstance,pw=e.deleteChildFromFragmentInstance,mw=e.cloneInstance,Uv=e.createContainerChildSet,Bv=e.appendChildToContainerChildSet,gw=e.finalizeContainerChildren,Hv=e.replaceContainerChildren,Vv=e.cloneHiddenInstance,Gv=e.cloneHiddenTextInstance,cp=e.isSuspenseInstancePending,fp=e.isSuspenseInstanceFallback,bw=e.getSuspenseInstanceFallbackErrorDetails,vw=e.registerSuspenseInstanceRetry,yw=e.canHydrateFormStateMarker,_w=e.isFormStateMarkerMatching,Wv=e.getNextHydratableSibling,xw=e.getNextHydratableSiblingAfterSingleton,Sw=e.getFirstHydratableChild,ww=e.getFirstHydratableChildWithinContainer,Mw=e.getFirstHydratableChildWithinActivityInstance,Tw=e.getFirstHydratableChildWithinSuspenseInstance,Ew=e.getFirstHydratableChildWithinSingleton,Aw=e.canHydrateInstance,Cw=e.canHydrateTextInstance,Rw=e.canHydrateActivityInstance,Iw=e.canHydrateSuspenseInstance,Pw=e.hydrateInstance,kw=e.hydrateTextInstance,Nw=e.hydrateActivityInstance,Lw=e.hydrateSuspenseInstance,Dw=e.getNextHydratableInstanceAfterActivityInstance,Fw=e.getNextHydratableInstanceAfterSuspenseInstance,zw=e.commitHydratedInstance,Ow=e.commitHydratedContainer,Uw=e.commitHydratedActivityInstance,Bw=e.commitHydratedSuspenseInstance,Hw=e.finalizeHydratedChildren,Vw=e.flushHydrationEvents;e.clearActivityBoundary;var Gw=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var Ww=e.clearSuspenseBoundaryFromContainer,jw=e.hideDehydratedBoundary,qw=e.unhideDehydratedBoundary,jv=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var Xw=e.validateHydratableInstance,Yw=e.validateHydratableTextInstance,zi=e.supportsResources,qv=e.isHostHoistableType,gc=e.getHoistableRoot,Xv=e.getResource,Yv=e.acquireResource,Kv=e.releaseResource,Kw=e.hydrateHoistable,dp=e.mountHoistable,hp=e.unmountHoistable,$v=e.createHoistableInstance,$w=e.prepareToCommitHoistables,Jw=e.mayResourceSuspendCommit,Jv=e.preloadResource,Qw=e.suspendResource,rn=e.supportsSingletons,Qv=e.resolveSingletonInstance,Zw=e.acquireSingletonInstance,Zv=e.releaseSingletonInstance,ey=e.isHostSingletonType,Qo=e.isSingletonScope,pp=[],Zo=-1,ea={},wi=Math.clz32?Math.clz32:T,eM=Math.log,tM=Math.LN2,bc=256,vc=262144,yc=4194304,_c=Si.unstable_scheduleCallback,mp=Si.unstable_cancelCallback,nM=Si.unstable_shouldYield,iM=Si.unstable_requestPaint,ci=Si.unstable_now,ty=Si.unstable_ImmediatePriority,rM=Si.unstable_UserBlockingPriority,gp=Si.unstable_NormalPriority,sM=Si.unstable_IdlePriority,oM=Si.log,aM=Si.unstable_setDisableYieldValue,Rl=null,Mi=null,lM=0,Ti=typeof Object.is=="function"?Object.is:ce,ny=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var r=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(r))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},uM=Object.prototype.hasOwnProperty,bp,iy,vp=!1,ry=new WeakMap,ta=[],na=0,xc=null,Il=0,Oi=[],Ui=0,vs=null,vr=1,yr="",Bn=v(null),Pl=v(null),ys=v(null),Sc=v(null),In=null,Zt=null,pt=!1,_s=null,Bi=!1,yp=Error(o(519)),wc=v(null),ro=null,Xr=null,cM=typeof AbortController<"u"?AbortController:function(){var n=[],r=this.signal={aborted:!1,addEventListener:function(l,c){n.push(c)}};this.abort=function(){r.aborted=!0,n.forEach(function(l){return l()})}},fM=Si.unstable_scheduleCallback,dM=Si.unstable_NormalPriority,sn={$$typeof:Wr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},kl=null,ia=null,ra=null,_p=!1,Mc=!1,xp=!1,so=0,Nl=null,Sp=0,oo=0,sa=null,sy=Xe.S;Xe.S=function(n,r){if(cy=ci(),typeof r=="object"&&r!==null&&typeof r.then=="function"&&le(n,r),kl!==null)for(var l=ia;l!==null;)je(l,kl),l=l.next;if(l=n.types,l!=null){for(var c=ia;c!==null;)je(c,l),c=c.next;if(oo!==0){c=kl,c===null&&(c=kl=[]);for(var p=0;p<l.length;p++){var m=l[p];c.indexOf(m)===-1&&c.push(m)}}}sy!==null&&sy(n,r)};var ao=v(null),oa=Error(o(460)),wp=Error(o(474)),Tc=Error(o(542)),Ec={then:function(){}},lo=null,aa=null,Ll=0,uo=dl(!0),oy=dl(!1),Hi=[],la=0,Mp=0,xs=!1,Tp=!1,Ss=v(null),Ac=v(0),Hn=v(null),ti=null,Vn=v(0),Yr=0,at=null,jt=null,gn=null,Cc=!1,ua=!1,co=!1,Rc=0,Dl=0,ca=null,hM=0,Ic={readContext:W,use:wn,useCallback:nt,useContext:nt,useEffect:nt,useImperativeHandle:nt,useLayoutEffect:nt,useInsertionEffect:nt,useMemo:nt,useReducer:nt,useRef:nt,useState:nt,useDebugValue:nt,useDeferredValue:nt,useTransition:nt,useSyncExternalStore:nt,useId:nt,useHostTransitionStatus:nt,useFormState:nt,useActionState:nt,useOptimistic:nt,useMemoCache:nt,useCacheRefresh:nt,useEffectEvent:nt},ay={readContext:W,use:wn,useCallback:function(n,r){return ot().memoizedState=[n,r===void 0?null:r],n},useContext:W,useEffect:jb,useImperativeHandle:function(n,r,l){l=l!=null?l.concat([n]):null,Xu(4194308,4,Kb.bind(null,r,n),l)},useLayoutEffect:function(n,r){return Xu(4194308,4,n,r)},useInsertionEffect:function(n,r){Xu(4,2,n,r)},useMemo:function(n,r){var l=ot();r=r===void 0?null:r;var c=n();if(co){re(!0);try{n()}finally{re(!1)}}return l.memoizedState=[c,r],c},useReducer:function(n,r,l){var c=ot();if(l!==void 0){var p=l(r);if(co){re(!0);try{l(r)}finally{re(!1)}}}else p=r;return c.memoizedState=c.baseState=p,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:p},c.queue=n,n=n.dispatch=BS.bind(null,at,n),[c.memoizedState,n]},useRef:function(n){var r=ot();return n={current:n},r.memoizedState=n},useState:function(n){n=nh(n);var r=n.queue,l=r0.bind(null,at,r);return r.dispatch=l,[n.memoizedState,l]},useDebugValue:sh,useDeferredValue:function(n,r){var l=ot();return oh(l,n,r)},useTransition:function(){var n=nh(!1);return n=e0.bind(null,at,n.queue,!0,!1),ot().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,r,l){var c=at,p=ot();if(pt){if(l===void 0)throw Error(o(407));l=l()}else{if(l=r(),Xt===null)throw Error(o(349));(At&127)!==0||Rb(c,r,l)}p.memoizedState=l;var m={value:l,getSnapshot:r};return p.queue=m,jb(Pb.bind(null,c,m,n),[n]),c.flags|=2048,Ho(9,{destroy:void 0},Ib.bind(null,c,m,l,r),null),l},useId:function(){var n=ot(),r=Xt.identifierPrefix;if(pt){var l=yr,c=vr;l=(c&~(1<<32-wi(c)-1)).toString(32)+l,r="_"+r+"R_"+l,l=Rc++,0<l&&(r+="H"+l.toString(32)),r+="_"}else l=hM++,r="_"+r+"r_"+l.toString(32)+"_";return n.memoizedState=r},useHostTransitionStatus:ah,useFormState:Bb,useActionState:Bb,useOptimistic:function(n){var r=ot();r.memoizedState=r.baseState=n;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return r.queue=l,r=lh.bind(null,at,!0,l),l.dispatch=r,[n,r]},useMemoCache:eo,useCacheRefresh:function(){return ot().memoizedState=US.bind(null,at)},useEffectEvent:function(n){var r=ot(),l={impl:n};return r.memoizedState=l,function(){if((xt&2)!==0)throw Error(o(440));return l.impl.apply(void 0,arguments)}}},ly={readContext:W,use:wn,useCallback:Jb,useContext:W,useEffect:rh,useImperativeHandle:$b,useInsertionEffect:Xb,useLayoutEffect:Yb,useMemo:Qb,useReducer:qu,useRef:Wb,useState:function(){return qu(Fn)},useDebugValue:sh,useDeferredValue:function(n,r){var l=Et();return Zb(l,jt.memoizedState,n,r)},useTransition:function(){var n=qu(Fn)[0],r=Et().memoizedState;return[typeof n=="boolean"?n:dn(n),r]},useSyncExternalStore:Cb,useId:n0,useHostTransitionStatus:ah,useFormState:Hb,useActionState:Hb,useOptimistic:function(n,r){var l=Et();return Lb(l,jt,n,r)},useMemoCache:eo,useCacheRefresh:i0,useEffectEvent:qb},pM={readContext:W,use:wn,useCallback:Jb,useContext:W,useEffect:rh,useImperativeHandle:$b,useInsertionEffect:Xb,useLayoutEffect:Yb,useMemo:Qb,useReducer:th,useRef:Wb,useState:function(){return th(Fn)},useDebugValue:sh,useDeferredValue:function(n,r){var l=Et();return jt===null?oh(l,n,r):Zb(l,jt.memoizedState,n,r)},useTransition:function(){var n=th(Fn)[0],r=Et().memoizedState;return[typeof n=="boolean"?n:dn(n),r]},useSyncExternalStore:Cb,useId:n0,useHostTransitionStatus:ah,useFormState:Gb,useActionState:Gb,useOptimistic:function(n,r){var l=Et();return jt!==null?Lb(l,jt,n,r):(l.baseState=n,[n,l.queue.dispatch])},useMemoCache:eo,useCacheRefresh:i0,useEffectEvent:qb},Ep={enqueueSetState:function(n,r,l){n=n._reactInternals;var c=xi(),p=cr(c);p.payload=r,l!=null&&(p.callback=l),r=fr(n,p,c),r!==null&&(ui(r,n,c),Zs(r,n,c))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var c=xi(),p=cr(c);p.tag=1,p.payload=r,l!=null&&(p.callback=l),r=fr(n,p,c),r!==null&&(ui(r,n,c),Zs(r,n,c))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=xi(),c=cr(l);c.tag=2,r!=null&&(c.callback=r),r=fr(n,c,l),r!==null&&(ui(r,n,l),Zs(r,n,l))}},Ap=Error(o(461)),bn=!1,Cp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},Xn=!1,Pc=!1,Ei=null,_r=null,fi=0,Pn=!1,Ht=!1,xr=!1,Rp=!1,uy=typeof WeakSet=="function"?WeakSet:Set,kn=null,Sr=!1,Fl=!1,kc=!1,Ip=!1,vn=null,di=!1,Ji=null,fo=8192,mM={getCacheForType:function(n){var r=W(sn),l=r.data.get(n);return l===void 0&&(l=n(),r.data.set(n,l)),l},cacheSignal:function(){return W(sn).controller.signal}},Nc=0,Lc=1,Dc=2,Fc=3,zc=4;if(typeof Symbol=="function"&&Symbol.for){var zl=Symbol.for;Nc=zl("selector.component"),Lc=zl("selector.has_pseudo_class"),Dc=zl("selector.role"),Fc=zl("selector.test_id"),zc=zl("selector.text")}var gM=typeof WeakMap=="function"?WeakMap:Map,xt=0,Xt=null,St=null,At=0,Gt=0,Ai=null,ws=!1,fa=!1,Pp=!1,Kr=0,un=0,Ms=0,ho=0,kp=0,Ci=0,da=0,Ol=null,hi=null,Np=!1,Oc=0,cy=0,Ul=1/0,Uc=null,Ts=null,on=0,Qi=null,po=null,wr=0,Lp=0,Dp=null,fy=null,ha=null,pa=null,ma=null,Bl=0,Bc=null;return _t.attemptContinuousHydration=function(n){if(n.tag===13||n.tag===31){var r=Di(n,67108864);r!==null&&ui(r,n,67108864),Qh(n,67108864)}},_t.attemptHydrationAtCurrentPriority=function(n){if(n.tag===13||n.tag===31){var r=xi();r=Q(r);var l=Di(n,r);l!==null&&ui(l,n,r),Qh(n,r)}},_t.attemptSynchronousHydration=function(n){switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var r=x(n.pendingLanes);if(r!==0){for(n.pendingLanes|=2,n.entangledLanes|=2;r;){var l=1<<31-wi(r);n.entanglements[1]|=l,r&=~l}Ee(n),(xt&6)===0&&(Ul=ci()+500,Ne(0,!1))}}break;case 31:case 13:r=Di(n,2),r!==null&&ui(r,n,2),av(),Qh(n,2)}},_t.batchedUpdates=function(n,r){return n(r)},_t.createComponentSelector=function(n){return{$$typeof:Nc,value:n}},_t.createContainer=function(n,r,l,c,p,m,M,D,$,ae){return xv(n,r,!1,null,l,c,m,null,M,D,$,ae)},_t.createHasPseudoClassSelector=function(n){return{$$typeof:Lc,value:n}},_t.createHydrationContainer=function(n,r,l,c,p,m,M,D,$,ae,he,we,Le,bt){var Nt;return n=xv(l,c,!0,n,p,m,D,bt,$,ae,he,we),n.context=Sv(null),l=n.current,c=xi(),c=Q(c),p=cr(c),p.callback=(Nt=r)!=null?Nt:null,fr(l,p,c),r=c,n.current.lanes=r,F(n,r),Ee(n),n},_t.createPortal=function(n,r,l){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ko,key:c==null?null:c===Rv?Rv:""+c,children:n,containerInfo:r,implementation:l}},_t.createRoleSelector=function(n){return{$$typeof:Dc,value:n}},_t.createTestNameSelector=function(n){return{$$typeof:Fc,value:n}},_t.createTextSelector=function(n){return{$$typeof:zc,value:n}},_t.defaultOnCaughtError=function(n){console.error(n)},_t.defaultOnRecoverableError=function(n){ny(n)},_t.defaultOnUncaughtError=function(n){ny(n)},_t.deferredUpdates=function(n){var r=Xe.T,l=jr();try{return Rn(32),Xe.T=null,n()}finally{Rn(l),Xe.T=r}},_t.discreteUpdates=function(n,r,l,c,p){var m=Xe.T,M=jr();try{return Rn(2),Xe.T=null,n(r,l,c,p)}finally{Rn(M),Xe.T=m,xt===0&&(Ul=ci()+500)}},_t.findAllNodes=Hh,_t.findBoundingRects=function(n,r){if(!Al)throw Error(o(363));r=Hh(n,r),n=[];for(var l=0;l<r.length;l++)n.push(z1(r[l]));for(r=n.length-1;0<r;r--){l=n[r];for(var c=l.x,p=c+l.width,m=l.y,M=m+l.height,D=r-1;0<=D;D--)if(r!==D){var $=n[D],ae=$.x,he=ae+$.width,we=$.y,Le=we+$.height;if(c>=ae&&m>=we&&p<=he&&M<=Le){n.splice(r,1);break}else if(c!==ae||l.width!==$.width||Le<m||we>M){if(!(m!==we||l.height!==$.height||he<c||ae>p)){ae>c&&($.width+=ae-c,$.x=c),he<p&&($.width=p-ae),n.splice(r,1);break}}else{we>m&&($.height+=we-m,$.y=m),Le<M&&($.height=M-we),n.splice(r,1);break}}}return n},_t.findHostInstance=wv,_t.findHostInstanceWithNoPortals=function(n){return n=f(n),n=n!==null?h(n):null,n===null?null:El(n.stateNode)},_t.findHostInstanceWithWarning=function(n){return wv(n)},_t.flushPassiveEffects=Tl,_t.flushSyncFromReconciler=function(n){var r=xt;xt|=1;var l=Xe.T,c=jr();try{if(Rn(2),Xe.T=null,n)return n()}finally{Rn(c),Xe.T=l,xt=r,(xt&6)===0&&Ne(0,!1)}},_t.flushSyncWork=av,_t.focusWithin=function(n,r){if(!Al)throw Error(o(363));for(n=Oh(n),r=iv(n,r),r=Array.from(r),n=0;n<r.length;){var l=r[n++],c=l.tag;if(!Cl(l)){if((c===5||c===26||c===27)&&B1(l.stateNode))return!0;for(l=l.child;l!==null;)r.push(l),l=l.sibling}}return!1},_t.getFindAllNodesFailureDescription=function(n,r){if(!Al)throw Error(o(363));var l=0,c=[];n=[Oh(n),0];for(var p=0;p<n.length;){var m=n[p++],M=m.tag,D=n[p++],$=r[D];if((M!==5&&M!==26&&M!==27||!Cl(m))&&(Uh(m,$)&&(c.push(Bh($)),D++,D>l&&(l=D)),D<r.length))for(m=m.child;m!==null;)n.push(m,D),m=m.sibling}if(l<r.length){for(n=[];l<r.length;l++)n.push(Bh(r[l]));return`findAllNodes was able to match part of the selector:
  `+(c.join(" > ")+`

No matching component was found for:
  `)+n.join(" > ")}return null},_t.getPublicRootInstance=function(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 27:case 5:return El(n.child.stateNode);default:return n.child.stateNode}},_t.injectIntoDevTools=function(){var n={bundleType:0,version:p1,rendererPackageName:m1,currentDispatcherRef:Xe,reconcilerVersion:"19.3.0"};if(Iv!==null&&(n.rendererConfig=Iv),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")n=!1;else{var r=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(r.isDisabled||!r.supportsFiber)n=!0;else{try{Rl=r.inject(n),Mi=r}catch{}n=!!r.checkDCE}}return n},_t.isAlreadyRendering=function(){return(xt&6)!==0},_t.observeVisibleRects=function(n,r,l,c){if(!Al)throw Error(o(363));n=Hh(n,r);var p=H1(n,l,c).disconnect;return{disconnect:function(){p()}}},_t.shouldError=function(){return null},_t.shouldSuspend=function(){return!1},_t.startHostTransition=function(n,r,l,c){if(n.tag!==5)throw Error(o(476));var p=t0(n).queue;e0(n,p,r,Jo,l===null?i:function(){var m=t0(n);return m.next===null&&(m=n.alternate.memoizedState),bl(n,m.next.queue,{},xi()),l(c)})},_t.updateContainer=function(n,r,l,c){var p=r.current,m=xi();return Mv(p,m,n,r,l,c),m},_t.updateContainerSync=function(n,r,l,c){return Mv(r.current,2,n,r,l,c),2},_t},s.exports.default=s.exports,Object.defineProperty(s.exports,"__esModule",{value:!0})})(Dg)),Dg.exports}var R3={exports:{}};/**
* @license React
* react-reconciler.development.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/R3.exports;var lS;function I3(){return lS||(lS=1,oS.exports=C3()),oS.exports}var P3=I3(),k3=A3(P3),yS={};var $d=s=>`${s[0].toUpperCase()}${s.slice(1)}`;function N3(s){return s in yS}function Xg(s){return yS[s]}function L3(s){let e=k3(s);return e.injectIntoDevTools(),e}var _S=0,D3=/^three(?=[A-Z])/;function xS(s,e){let t=$d(s),i=Xg(t);if(s!=="primitive"&&!i)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(s==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function F3(s,e,t){var i;return s=N3($d(s))?s:s.replace(D3,""),xS(s,e),s==="primitive"&&(i=e.object)!=null&&i.__r3f&&delete e.object.__r3f,Wd(e.object,t,s,e)}function z3(s){if(!s.isHidden){var e;s.props.attach&&(e=s.parent)!=null&&e.object?qd(s.parent,s):ai(s.object)&&(s.previousVisible=s.object.visible,s.object.visible=!1),s.isHidden=!0,Hu(s)}}function SS(s){if(s.isHidden){var e;if(s.props.attach&&(e=s.parent)!=null&&e.object)jd(s.parent,s);else if(ai(s.object)){var t;s.object.visible=(t=s.previousVisible)!=null?t:!0}s.previousVisible=void 0,s.isHidden=!1,Hu(s)}}function Yg(s,e,t){let i=e.root.getState();if(!(!s.parent&&s.object!==i.scene)){if(!e.object){var o,a;let u=Xg($d(e.type));e.object=(o=e.props.object)!=null?o:new u(...(a=e.props.args)!=null?a:[]),e.object.__r3f=e}if(qs(e.object,e.props),e.props.attach)jd(s,e);else if(ai(e.object)&&ai(s.object)){let u=s.object.children.indexOf(t?.object);if(t&&u!==-1){let f=s.object.children.indexOf(e.object);if(f!==-1){s.object.children.splice(f,1);let d=f<u?u-1:u;s.object.children.splice(d,0,e.object)}else e.object.parent=s.object,s.object.children.splice(u,0,e.object),e.object.dispatchEvent({type:"added"}),s.object.dispatchEvent({type:"childadded",child:e.object})}else s.object.add(e.object)}for(let u of e.children)Yg(e,u);Hu(e)}}function Ag(s,e){if(e){if(e.parent===s){let t=s.children.indexOf(e);t!==-1&&s.children.splice(t,1)}e.parent=s,s.children.push(e),Yg(s,e)}}function uS(s,e,t){if(!e||!t)return;if(e.parent===s){let o=s.children.indexOf(e);o!==-1&&s.children.splice(o,1)}e.parent=s;let i=s.children.indexOf(t);i!==-1?s.children.splice(i,0,e):s.children.push(e),Yg(s,e,t)}function wS(s){if(typeof s.dispose=="function"){let e=()=>{try{s.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():(0,Wn.unstable_scheduleCallback)(Wn.unstable_IdlePriority,e)}}function Fg(s,e,t){if(!e)return;let i=!!e.parent;e.parent=null;let o=s.children.indexOf(e);o!==-1&&s.children.splice(o,1),e.props.attach?qd(s,e):ai(e.object)&&ai(s.object)&&(s.object.remove(e.object),f3(Bg(e),e.object));let a=e.props.dispose!==null&&t!==!1;for(let f=e.children.length-1;f>=0;f--){let d=e.children[f];Fg(e,d,a)}if(e.children.length=0,delete e.object.__r3f,a&&e.type!=="primitive"&&e.object.type!=="Scene"&&wS(e.object),t===void 0&&i){var u;let f=(u=e.root)==null||u.getState==null?void 0:u.getState();f&&f.internal.frames===0&&f.invalidate()}}function O3(s,e){for(let t of[s,s.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();let i=t.ref(e);typeof i=="function"&&(t.refCleanup=i)}else t.ref&&(t.ref.current=e)}var Bu=[];function U3(){if(Bu.length!==0)try{B3()}finally{Bu.length=0}}function B3(){for(let[t]of Bu){let i=t.parent;if(i){t.props.attach?qd(i,t):ai(t.object)&&ai(i.object)&&i.object.remove(t.object);for(let o of t.children)o.props.attach?qd(t,o):ai(o.object)&&ai(t.object)&&t.object.remove(o.object)}t.isHidden&&SS(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&wS(t.object)}for(let[t,i,o]of Bu){t.props=i;let a=t.parent;if(a){var s,e;let u=Xg($d(t.type)),f=t.object;t.object=(s=t.props.object)!=null?s:new u(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,O3(o,t.object),c3(Bg(t),f,t.object),qs(t.object,t.props),t.props.attach?jd(a,t):ai(t.object)&&ai(a.object)&&a.object.add(t.object);for(let d of t.children)d.props.attach?jd(t,d):ai(d.object)&&ai(t.object)&&t.object.add(d.object);Hu(t)}}}var Cg=()=>{},cS={},Vd=_S;function H3(s){switch(s){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return sS;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return rS;case"message":switch((0,Wn.unstable_getCurrentPriorityLevel)()){case Wn.unstable_ImmediatePriority:return sS;case Wn.unstable_UserBlockingPriority:return rS;case Wn.unstable_NormalPriority:case Wn.unstable_LowPriority:return Gd;case Wn.unstable_IdlePriority:return x3;default:return Gd}default:return Gd}}function V3(s){typeof queueMicrotask=="function"?queueMicrotask(s):typeof Promise<"u"?Promise.resolve().then(s).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(s)}var Oo=L3({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:F3,removeChild:Fg,appendChild:Ag,appendInitialChild:Ag,insertBefore:uS,appendChildToContainer(s,e){let t=s.getState().scene.__r3f;!e||!t||Ag(t,e)},removeChildFromContainer(s,e){let t=s.getState().scene.__r3f;!e||!t||Fg(t,e)},insertInContainerBefore(s,e,t){let i=s.getState().scene.__r3f;!e||!t||!i||uS(i,e,t)},getRootHostContext:()=>cS,getChildHostContext:()=>cS,commitUpdate(s,e,t,i,o){var a,u,f;xS(e,i);let d=!1;if((s.type==="primitive"&&t.object!==i.object||((a=i.args)==null?void 0:a.length)!==((u=t.args)==null?void 0:u.length)||(f=i.args)!=null&&f.some((h,b)=>{var g;return h!==((g=t.args)==null?void 0:g[b])}))&&(d=!0),d)Bu.push([s,Ng(i),o]);else{let h=r3(s,i),b=s.props.attach;s.props=Ng(i),b!==void 0?s.props.attach=b:delete s.props.attach,Object.keys(h).length&&qs(s.object,h)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:s=>s?.object,prepareForCommit:()=>null,preparePortalMount:s=>Wd(s.getState().scene,s,"",{}),resetAfterCommit:U3,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:z3,unhideInstance:SS,createTextInstance:Cg,hideTextInstance:Cg,unhideTextInstance:Cg,supportsMicrotasks:!0,scheduleMicrotask:V3,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:tn.createContext(null),setCurrentUpdatePriority(s){Vd=s},getCurrentUpdatePriority(){return Vd},resolveUpdatePriority(){var s;if(Vd!==_S)return Vd;let e=typeof window<"u"?(s=window.event)==null?void 0:s.type:void 0;return e===void 0?Gd:H3(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:E3.version,applyViewTransitionName(s,e,t){},restoreViewTransitionName(s,e){},cancelViewTransitionName(s,e,t){},cancelRootViewTransitionName(s){},restoreRootViewTransitionName(s){},InstanceMeasurement:null,measureInstance:s=>null,wasInstanceInViewport:s=>!0,hasInstanceChanged:(s,e)=>!1,hasInstanceAffectedParent:(s,e)=>!1,suspendOnActiveViewTransition(s,e){},startViewTransition(s,e,t,i,o,a,u,f,d,h,b){return i(),o(),b?.(),u(),null},startGestureTransition(s,e,t,i,o,a,u,f,d,h){return u(),f(),h?.(),null},stopViewTransition(s){},addViewTransitionFinishedListener(s,e){e()},createViewTransitionInstance:s=>null,getCurrentGestureOffset(s){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(s,e){return s},cloneMutableTextInstance(s){return s},cloneRootViewTransitionContainer(s){throw new Error("Not implemented.")},removeRootViewTransitionClone(s,e){throw new Error("Not implemented.")},createFragmentInstance:s=>null,updateFragmentInstanceFiber(s,e){},commitNewChildToFragmentInstance(s,e){},deleteChildFromFragmentInstance(s,e){},measureClonedInstance:s=>null,maySuspendCommitOnUpdate:(s,e,t)=>!1,maySuspendCommitInSyncRender:(s,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(s,e)=>null});var fs=new Map;function Xd(s,e){let t=s.state;switch(e.type){case"use":return t.status==="disposed"?!1:(s.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(s.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(s.state={status:"disposed"},!0)}}function Kg(s){let e=fs.get(s),t=e?.fiber,i=e?.store;e&&console.warn("R3F.createRoot should only be called once!");let o=typeof reportError=="function"?reportError:console.error,a=i||v3(Jd,$g),u=t||Oo.createContainer(a,_3,null,!1,null,"",o,o,o,null),f=e||{fiber:u,store:a,state:{status:"open"},ready:d3(void 0),configuration:{},ownsRenderer:!1};e||fs.set(s,f);let d=!1;return{get ready(){return f.ready},configure(h={}){if(!Xd(f,{type:"use"}))return h3(new Error("R3F: Cannot configure a root after disposal has started."));let b=f.ready,{promise:g,resolve:v,reject:_}=p3();f.ready=g;let S=x=>{let y=a.getState();y.gl||(f.ownsRenderer=!Gg(h.gl),y.set({gl:x})),M3(f,s,h),!f.unwatchDpr&&(h.dpr===void 0||Array.isArray(h.dpr))&&(f.unwatchDpr=T3(f)),v(this)},T=()=>{try{var x;let y=(x=a.getState().gl)!=null?x:m3(s,h.gl);Vg(y)?Promise.resolve(y).then(S).catch(_):S(y)}catch(y){_(y)}};return b.status==="pending"?b.then(T,_):T(),g},render(h){if(!Xd(f,{type:"use"}))return a;if(!a.getState().gl&&f.ready.status==="fulfilled"&&this.configure(),f.ready.status==="rejected")throw f.ready.reason;let b=()=>{var g;if(f.state.status!=="open"||f.ready.status==="rejected")return;if(f.ready.status==="pending"){f.ready.then(b,o);return}let v=(g=f.configuration.previous)==null?void 0:g.onCreated,_=(0,Kd.jsx)(G3,{store:a,children:h,onCreated:v,rootElement:s});if(d){Oo.updateContainer(_,u,null,eS);return}d=!0,Oo.updateContainerSync(_,u,null,eS),Oo.flushSyncWork()};return b(),a},unmount(){fs.get(s)===f&&MS(s)}}}function G3({store:s,children:e,onCreated:t,rootElement:i}){return Ug(()=>{let o=s.getState();o.set(a=>({internal:{...a.internal,active:!0}})),t&&t(o),s.getState().events.connected||o.events.connect==null||o.events.connect(i)},[]),(0,Kd.jsx)(Wg.Provider,{value:s,children:e})}function zu(s){try{return s()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function MS(s,e){let t=fs.get(s),i=Symbol("unmount");if(!t||!Xd(t,{type:"unmount",token:i}))return;let o=()=>{var a;if(t.ready.status==="pending"){t.ready.then(o,o);return}if(!Xd(t,{type:"dispose",token:i}))return;fs.delete(s);let u=t.store.getState();u.internal.active=!1,zu(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),zu(()=>u.events.disconnect==null?void 0:u.events.disconnect()),(a=u.gl)!=null&&a.xr&&zu(()=>u.xr.disconnect()),u.scene&&zu(()=>mS(u.scene));let f=zu(()=>b3(u.gl,t.ownsRenderer));Vg(f)?f.then(()=>e?.(s)):e?.(s)};Oo.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==i||Oo.updateContainer(null,t.fiber,null,o)})}var W3=new Set,j3=new Set,q3=new Set;function Rg(s,e){if(s.size)for(let{callback:t}of s.values())t(e)}function ll(s,e){switch(s){case"before":return Rg(W3,e);case"after":return Rg(j3,e);case"tail":return Rg(q3,e)}}var Ig,Pg;function zg(s,e,t){let i=e.clock.getDelta();e.frameloop==="never"&&typeof s=="number"&&(i=s-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=s),Ig=e.internal.subscribers;for(let o=0;o<Ig.length;o++)Pg=Ig[o],Pg.ref.current(Pg.store.getState(),i,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}var Yd=!1,Og=!1,kg,fS,al;function TS(s){fS=requestAnimationFrame(TS),Yd=!0,kg=0,ll("before",s),Og=!0;for(let t of fs.values()){var e;al=t.store.getState(),al.internal.active&&(al.frameloop==="always"||al.internal.frames>0)&&!((e=al.gl.xr)!=null&&e.isPresenting)&&(kg+=zg(s,al))}if(Og=!1,ll("after",s),kg===0)return ll("tail",s),Yd=!1,cancelAnimationFrame(fS)}function Jd(s,e=1){var t;if(!s)return fs.forEach(i=>Jd(i.store.getState(),e));(t=s.gl.xr)!=null&&t.isPresenting||!s.internal.active||s.frameloop==="never"||(e>1?s.internal.frames=Math.min(60,s.internal.frames+e):Og?s.internal.frames=2:s.internal.frames=1,Yd||(Yd=!0,requestAnimationFrame(TS)))}function $g(s,e=!0,t,i){if(e&&ll("before",s),t)zg(s,t,i);else for(let o of fs.values())zg(s,o.store.getState());e&&ll("after",s)}var Xs=Tr(Cs());var ES=Tr(gg());var QN=Tr(Eg());var Gu=Tr(Cs(),1);function Jg(s,e){if(e===qm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Za||e===Iu){let t=s.getIndex();if(t===null){let u=[],f=s.getAttribute("position");if(f!==void 0){for(let d=0;d<f.count;d++)u.push(d);s.setIndex(u),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,o=[];if(e===Za)for(let u=1;u<=i;u++)o.push(t.getX(0)),o.push(t.getX(u)),o.push(t.getX(u+1));else for(let u=0;u<i;u++)u%2===0?(o.push(t.getX(u)),o.push(t.getX(u+1)),o.push(t.getX(u+2))):(o.push(t.getX(u+2)),o.push(t.getX(u+1)),o.push(t.getX(u)));o.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=s.clone();return a.setIndex(o),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Qd=class extends kr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rb(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new vb(t)})}load(e,t,i,o){let a=this,u;if(this.resourcePath!=="")u=this.resourcePath;else if(this.path!==""){let h=ls.extractUrlBase(e);u=ls.resolveURL(h,this.path)}else u=ls.extractUrlBase(e);this.manager.itemStart(e);let f=function(h){o?o(h):console.error(h),a.manager.itemError(e),a.manager.itemEnd(e)},d=new Xa(this.manager);d.setPath(this.path),d.setResponseType("arraybuffer"),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(h){try{a.parse(h,u,function(b){t(b),a.manager.itemEnd(e)},f)}catch(b){f(b)}},i,f)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,o){let a,u={},f={},d=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(d.decode(new Uint8Array(e,0,4))===PS){try{u[Mt.KHR_BINARY_GLTF]=new yb(e)}catch(g){o&&o(g);return}a=JSON.parse(u[Mt.KHR_BINARY_GLTF].content)}else a=JSON.parse(d.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Eb(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let b=0;b<this.pluginCallbacks.length;b++){let g=this.pluginCallbacks[b](h);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),f[g.name]=g,u[g.name]=!0}if(a.extensionsUsed)for(let b=0;b<a.extensionsUsed.length;++b){let g=a.extensionsUsed[b],v=a.extensionsRequired||[];switch(g){case Mt.KHR_MATERIALS_UNLIT:u[g]=new nb;break;case Mt.KHR_DRACO_MESH_COMPRESSION:u[g]=new _b(a,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:u[g]=new xb;break;case Mt.KHR_MESH_QUANTIZATION:u[g]=new Sb;break;default:v.indexOf(g)>=0&&f[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}h.setExtensions(u),h.setPlugins(f),h.parse(i,o)}parseAsync(e,t){let i=this;return new Promise(function(o,a){i.parse(e,t,o,a)})}};function X3(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tb=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,o=t.length;i<o;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,o=t.cache.get(i);if(o)return o;let a=t.json,d=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],h,b=new $e(16777215);d.color!==void 0&&b.setRGB(d.color[0],d.color[1],d.color[2],Tn);let g=d.range!==void 0?d.range:0;switch(d.type){case"directional":h=new _u(b),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new yu(b),h.distance=g;break;case"spot":h=new vu(b),h.distance=g,d.spot=d.spot||{},d.spot.innerConeAngle=d.spot.innerConeAngle!==void 0?d.spot.innerConeAngle:0,d.spot.outerConeAngle=d.spot.outerConeAngle!==void 0?d.spot.outerConeAngle:Math.PI/4,h.angle=d.spot.outerConeAngle,h.penumbra=1-d.spot.innerConeAngle/d.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+d.type)}return h.position.set(0,0,0),Ur(h,d),d.intensity!==void 0&&(h.intensity=d.intensity),h.name=t.createUniqueName(d.name||"light_"+e),o=Promise.resolve(h),t.cache.add(i,o),o}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],f=(a.extensions&&a.extensions[this.name]||{}).light;return f===void 0?null:this._loadLight(f).then(function(d){return i._getNodeRef(t.cache,f,d)})}},nb=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ar}extendParams(e,t,i){let o=[];e.color=new $e(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let u=a.baseColorFactor;e.color.setRGB(u[0],u[1],u[2],Tn),e.opacity=u[3]}a.baseColorTexture!==void 0&&o.push(i.assignTexture(e,"map",a.baseColorTexture,cn))}return Promise.all(o)}},ib=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}},rb=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];if(u.clearcoatFactor!==void 0&&(t.clearcoat=u.clearcoatFactor),u.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",u.clearcoatTexture)),u.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=u.clearcoatRoughnessFactor),u.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",u.clearcoatRoughnessTexture)),u.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",u.clearcoatNormalTexture)),u.clearcoatNormalTexture.scale!==void 0)){let f=u.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new vt(f,f)}return Promise.all(a)}},sb=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},ob=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];return u.iridescenceFactor!==void 0&&(t.iridescence=u.iridescenceFactor),u.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",u.iridescenceTexture)),u.iridescenceIor!==void 0&&(t.iridescenceIOR=u.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),u.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=u.iridescenceThicknessMinimum),u.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=u.iridescenceThicknessMaximum),u.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",u.iridescenceThicknessTexture)),Promise.all(a)}},ab=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new $e(0,0,0),t.sheenRoughness=0,t.sheen=1;let u=o.extensions[this.name];if(u.sheenColorFactor!==void 0){let f=u.sheenColorFactor;t.sheenColor.setRGB(f[0],f[1],f[2],Tn)}return u.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=u.sheenRoughnessFactor),u.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",u.sheenColorTexture,cn)),u.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",u.sheenRoughnessTexture)),Promise.all(a)}},lb=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];return u.transmissionFactor!==void 0&&(t.transmission=u.transmissionFactor),u.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",u.transmissionTexture)),Promise.all(a)}},ub=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];t.thickness=u.thicknessFactor!==void 0?u.thicknessFactor:0,u.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",u.thicknessTexture)),t.attenuationDistance=u.attenuationDistance||1/0;let f=u.attenuationColor||[1,1,1];return t.attenuationColor=new $e().setRGB(f[0],f[1],f[2],Tn),Promise.all(a)}},cb=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let o=this.parser.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},fb=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];t.specularIntensity=u.specularFactor!==void 0?u.specularFactor:1,u.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",u.specularTexture));let f=u.specularColorFactor||[1,1,1];return t.specularColor=new $e().setRGB(f[0],f[1],f[2],Tn),u.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",u.specularColorTexture,cn)),Promise.all(a)}},db=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];return t.bumpScale=u.bumpFactor!==void 0?u.bumpFactor:1,u.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",u.bumpTexture)),Promise.all(a)}},hb=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,o=i.json.materials[e];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],u=o.extensions[this.name];return u.anisotropyStrength!==void 0&&(t.anisotropy=u.anisotropyStrength),u.anisotropyRotation!==void 0&&(t.anisotropyRotation=u.anisotropyRotation),u.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",u.anisotropyTexture)),Promise.all(a)}},pb=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,o=i.textures[e];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],u=t.options.ktx2Loader;if(!u){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,u)}},mb=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,o=i.json,a=o.textures[e];if(!a.extensions||!a.extensions[t])return null;let u=a.extensions[t],f=o.images[u.source],d=i.textureLoader;if(f.uri){let h=i.options.manager.getHandler(f.uri);h!==null&&(d=h)}return i.loadTextureImage(e,u.source,d)}},gb=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,o=i.json,a=o.textures[e];if(!a.extensions||!a.extensions[t])return null;let u=a.extensions[t],f=o.images[u.source],d=i.textureLoader;if(f.uri){let h=i.options.manager.getHandler(f.uri);h!==null&&(d=h)}return i.loadTextureImage(e,u.source,d)}},bb=class{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let o=i.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),u=this.parser.options.meshoptDecoder;if(!u||!u.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(f){let d=o.byteOffset||0,h=o.byteLength||0,b=o.count,g=o.byteStride,v=new Uint8Array(f,d,h);return u.decodeGltfBufferAsync?u.decodeGltfBufferAsync(b,g,v,o.mode,o.filter).then(function(_){return _.buffer}):u.ready.then(function(){let _=new ArrayBuffer(b*g);return u.decodeGltfBuffer(new Uint8Array(_),b,g,v,o.mode,o.filter),_})})}else return null}},vb=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let o=t.meshes[i.mesh];for(let h of o.primitives)if(h.mode!==Xi.TRIANGLES&&h.mode!==Xi.TRIANGLE_STRIP&&h.mode!==Xi.TRIANGLE_FAN&&h.mode!==void 0)return null;let u=i.extensions[this.name].attributes,f=[],d={};for(let h in u)f.push(this.parser.getDependency("accessor",u[h]).then(b=>(d[h]=b,d[h])));return f.length<1?null:(f.push(this.parser.createNodeMesh(e)),Promise.all(f).then(h=>{let b=h.pop(),g=b.isGroup?b.children:[b],v=h[0].count,_=[];for(let S of g){let T=new lt,x=new V,y=new Wi,E=new V(1,1,1),C=new au(S.geometry,S.material,v);for(let I=0;I<v;I++)d.TRANSLATION&&x.fromBufferAttribute(d.TRANSLATION,I),d.ROTATION&&y.fromBufferAttribute(d.ROTATION,I),d.SCALE&&E.fromBufferAttribute(d.SCALE,I),C.setMatrixAt(I,T.compose(x,y,E));for(let I in d)if(I==="_COLOR_0"){let k=d[I];C.instanceColor=new Us(k.array,k.itemSize,k.normalized)}else I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"&&S.geometry.setAttribute(I,d[I]);ln.prototype.copy.call(C,S),this.parser.assignFinalMaterial(C),_.push(C)}return b.isGroup?(b.clear(),b.add(..._),b):_[0]}))}},PS="glTF",Vu=12,AS={JSON:1313821514,BIN:5130562},yb=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vu),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==PS)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-Vu,a=new DataView(e,Vu),u=0;for(;u<o;){let f=a.getUint32(u,!0);u+=4;let d=a.getUint32(u,!0);if(u+=4,d===AS.JSON){let h=new Uint8Array(e,Vu+u,f);this.content=i.decode(h)}else if(d===AS.BIN){let h=Vu+u;this.body=e.slice(h,h+f)}u+=f}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_b=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,o=this.dracoLoader,a=e.extensions[this.name].bufferView,u=e.extensions[this.name].attributes,f={},d={},h={};for(let b in u){let g=Mb[b]||b.toLowerCase();f[g]=u[b]}for(let b in e.attributes){let g=Mb[b]||b.toLowerCase();if(u[b]!==void 0){let v=i.accessors[e.attributes[b]],_=ul[v.componentType];h[g]=_.name,d[g]=v.normalized===!0}}return t.getDependency("bufferView",a).then(function(b){return new Promise(function(g,v){o.decodeDracoFile(b,function(_){for(let S in _.attributes){let T=_.attributes[S],x=d[S];x!==void 0&&(T.normalized=x)}g(_)},f,h,Tn,v)})})}},xb=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Sb=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Zd=class extends ss{constructor(e,t,i,o){super(e,t,i,o)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,o=this.valueSize,a=e*o*3+o;for(let u=0;u!==o;u++)t[u]=i[a+u];return t}interpolate_(e,t,i,o){let a=this.resultBuffer,u=this.sampleValues,f=this.valueSize,d=f*2,h=f*3,b=o-t,g=(i-t)/b,v=g*g,_=v*g,S=e*h,T=S-h,x=-2*_+3*v,y=_-v,E=1-x,C=y-v+g;for(let I=0;I!==f;I++){let k=u[T+I+f],L=u[T+I+d]*b,F=u[S+I+f],j=u[S+I]*b;a[I]=E*k+C*L+x*F+y*j}return a}},Y3=new Wi,wb=class extends Zd{interpolate_(e,t,i,o){let a=super.interpolate_(e,t,i,o);return Y3.fromArray(a).normalize().toArray(a),a}},Xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ul={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},CS={9728:hn,9729:pn,9984:Wf,9985:$a,9986:Po,9987:lr},RS={33071:Gi,33648:Na,10497:zs},Qg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mb={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K3={CUBICSPLINE:void 0,LINEAR:Mo,STEP:wo},Zg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Co({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sr})),s.DefaultMaterial}function Uo(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ur(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J3(s,e,t){let i=!1,o=!1,a=!1;for(let h=0,b=e.length;h<b;h++){let g=e[h];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(o=!0),g.COLOR_0!==void 0&&(a=!0),i&&o&&a)break}if(!i&&!o&&!a)return Promise.resolve(s);let u=[],f=[],d=[];for(let h=0,b=e.length;h<b;h++){let g=e[h];if(i){let v=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):s.attributes.position;u.push(v)}if(o){let v=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):s.attributes.normal;f.push(v)}if(a){let v=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):s.attributes.color;d.push(v)}}return Promise.all([Promise.all(u),Promise.all(f),Promise.all(d)]).then(function(h){let b=h[0],g=h[1],v=h[2];return i&&(s.morphAttributes.position=b),o&&(s.morphAttributes.normal=g),a&&(s.morphAttributes.color=v),s.morphTargetsRelative=!0,s})}function Q3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,o=t.length;i<o;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z3(s){let e,t=s.extensions&&s.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eb(t.attributes):e=s.indices+":"+eb(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,o=s.targets.length;i<o;i++)e+=":"+eb(s.targets[i]);return e}function eb(s){let e="",t=Object.keys(s).sort();for(let i=0,o=t.length;i<o;i++)e+=t[i]+":"+s[t[i]]+";";return e}function Tb(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eI(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tI=new lt,Eb=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,o=-1,a=!1,u=-1;if(typeof navigator<"u"){let f=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(f)===!0;let d=f.match(/Version\/(\d+)/);o=i&&d?parseInt(d[1],10):-1,a=f.indexOf("Firefox")>-1,u=a?f.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&o<17||a&&u<98?this.textureLoader=new gu(this.options.manager):this.textureLoader=new xu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(u){return u._markDefs&&u._markDefs()}),Promise.all(this._invokeAll(function(u){return u.beforeRoot&&u.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(u){let f={scene:u[0][o.scene||0],scenes:u[0],animations:u[1],cameras:u[2],asset:o.asset,parser:i,userData:{}};return Uo(a,f,o),Ur(f,o),Promise.all(i._invokeAll(function(d){return d.afterRoot&&d.afterRoot(f)})).then(function(){for(let d of f.scenes)d.updateMatrixWorld();e(f)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let o=0,a=t.length;o<a;o++){let u=t[o].joints;for(let f=0,d=u.length;f<d;f++)e[u[f]].isBone=!0}for(let o=0,a=e.length;o<a;o++){let u=e[o];u.mesh!==void 0&&(this._addNodeRef(this.meshCache,u.mesh),u.skin!==void 0&&(i[u.mesh].isSkinnedMesh=!0)),u.camera!==void 0&&this._addNodeRef(this.cameraCache,u.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let o=i.clone(),a=(u,f)=>{let d=this.associations.get(u);d!=null&&this.associations.set(f,d);for(let[h,b]of u.children.entries())a(b,f.children[h])};return a(i,o),o.name+="_instance_"+e.uses[t]++,o}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let o=e(t[i]);if(o)return o}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let o=0;o<t.length;o++){let a=e(t[o]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,o=this.cache.get(i);if(!o){switch(e){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!o)throw new Error("Unknown type: "+e);break}this.cache.add(i,o)}return o}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,o=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(a,u){return i.getDependency(e,u)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,u){i.load(ls.resolveURL(t.uri,o.path),a,void 0,function(){u(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let o=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+o)})}loadAccessor(e){let t=this,i=this.json,o=this.json.accessors[e];if(o.bufferView===void 0&&o.sparse===void 0){let u=Qg[o.type],f=ul[o.componentType],d=o.normalized===!0,h=new f(o.count*u);return Promise.resolve(new xn(h,u,d))}let a=[];return o.bufferView!==void 0?a.push(this.getDependency("bufferView",o.bufferView)):a.push(null),o.sparse!==void 0&&(a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(a).then(function(u){let f=u[0],d=Qg[o.type],h=ul[o.componentType],b=h.BYTES_PER_ELEMENT,g=b*d,v=o.byteOffset||0,_=o.bufferView!==void 0?i.bufferViews[o.bufferView].byteStride:void 0,S=o.normalized===!0,T,x;if(_&&_!==g){let y=Math.floor(v/_),E="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+y+":"+o.count,C=t.cache.get(E);C||(T=new h(f,y*_,o.count*_/b),C=new Ba(T,_/b),t.cache.add(E,C)),x=new Ha(C,d,v%_/b,S)}else f===null?T=new h(o.count*d):T=new h(f,v,o.count*d),x=new xn(T,d,S);if(o.sparse!==void 0){let y=Qg.SCALAR,E=ul[o.sparse.indices.componentType],C=o.sparse.indices.byteOffset||0,I=o.sparse.values.byteOffset||0,k=new E(u[1],C,o.sparse.count*y),L=new h(u[2],I,o.sparse.count*d);f!==null&&(x=new xn(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let F=0,j=k.length;F<j;F++){let A=k[F];if(x.setX(A,L[F*d]),d>=2&&x.setY(A,L[F*d+1]),d>=3&&x.setZ(A,L[F*d+2]),d>=4&&x.setW(A,L[F*d+3]),d>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=S}return x})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,u=t.images[a],f=this.textureLoader;if(u.uri){let d=i.manager.getHandler(u.uri);d!==null&&(f=d)}return this.loadTextureImage(e,a,f)}loadTextureImage(e,t,i){let o=this,a=this.json,u=a.textures[e],f=a.images[t],d=(f.uri||f.bufferView)+":"+u.sampler;if(this.textureCache[d])return this.textureCache[d];let h=this.loadImageSource(t,i).then(function(b){b.flipY=!1,b.name=u.name||f.name||"",b.name===""&&typeof f.uri=="string"&&f.uri.startsWith("data:image/")===!1&&(b.name=f.uri);let v=(a.samplers||{})[u.sampler]||{};return b.magFilter=CS[v.magFilter]||pn,b.minFilter=CS[v.minFilter]||lr,b.wrapS=RS[v.wrapS]||zs,b.wrapT=RS[v.wrapT]||zs,b.generateMipmaps=!b.isCompressedTexture&&b.minFilter!==hn&&b.minFilter!==pn,o.associations.set(b,{textures:e}),b}).catch(function(){return null});return this.textureCache[d]=h,h}loadImageSource(e,t){let i=this,o=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());let u=o.images[e],f=self.URL||self.webkitURL,d=u.uri||"",h=!1;if(u.bufferView!==void 0)d=i.getDependency("bufferView",u.bufferView).then(function(g){h=!0;let v=new Blob([g],{type:u.mimeType});return d=f.createObjectURL(v),d});else if(u.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let b=Promise.resolve(d).then(function(g){return new Promise(function(v,_){let S=v;t.isImageBitmapLoader===!0&&(S=function(T){let x=new En(T);x.needsUpdate=!0,v(x)}),t.load(ls.resolveURL(g,a.path),S,void 0,_)})}).then(function(g){return h===!0&&f.revokeObjectURL(d),Ur(g,u),g.userData.mimeType=u.mimeType||eI(u.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",d),g});return this.sourceCache[e]=b,b}assignTexture(e,t,i,o){let a=this;return this.getDependency("texture",i.index).then(function(u){if(!u)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(u=u.clone(),u.channel=i.texCoord),a.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let f=i.extensions!==void 0?i.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(f){let d=a.associations.get(u);u=a.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(u,f),a.associations.set(u,d)}}return o!==void 0&&(u.colorSpace=o),e[t]=u,u})}assignFinalMaterial(e){let t=e.geometry,i=e.material,o=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,u=t.attributes.normal===void 0;if(e.isPoints){let f="PointsMaterial:"+i.uuid,d=this.cache.get(f);d||(d=new qa,gi.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,d.sizeAttenuation=!1,this.cache.add(f,d)),i=d}else if(e.isLine){let f="LineBasicMaterial:"+i.uuid,d=this.cache.get(f);d||(d=new ja,gi.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,this.cache.add(f,d)),i=d}if(o||a||u){let f="ClonedMaterial:"+i.uuid+":";o&&(f+="derivative-tangents:"),a&&(f+="vertex-colors:"),u&&(f+="flat-shading:");let d=this.cache.get(f);d||(d=i.clone(),a&&(d.vertexColors=!0),u&&(d.flatShading=!0),o&&(d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(f,d),this.associations.set(d,this.associations.get(i))),i=d}e.material=i}getMaterialType(){return Co}loadMaterial(e){let t=this,i=this.json,o=this.extensions,a=i.materials[e],u,f={},d=a.extensions||{},h=[];if(d[Mt.KHR_MATERIALS_UNLIT]){let g=o[Mt.KHR_MATERIALS_UNLIT];u=g.getMaterialType(),h.push(g.extendParams(f,a,t))}else{let g=a.pbrMetallicRoughness||{};if(f.color=new $e(1,1,1),f.opacity=1,Array.isArray(g.baseColorFactor)){let v=g.baseColorFactor;f.color.setRGB(v[0],v[1],v[2],Tn),f.opacity=v[3]}g.baseColorTexture!==void 0&&h.push(t.assignTexture(f,"map",g.baseColorTexture,cn)),f.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,f.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(f,"metalnessMap",g.metallicRoughnessTexture)),h.push(t.assignTexture(f,"roughnessMap",g.metallicRoughnessTexture))),u=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(e,f)})))}a.doubleSided===!0&&(f.side=ji);let b=a.alphaMode||Zg.OPAQUE;if(b===Zg.BLEND?(f.transparent=!0,f.depthWrite=!1):(f.transparent=!1,b===Zg.MASK&&(f.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&u!==ar&&(h.push(t.assignTexture(f,"normalMap",a.normalTexture)),f.normalScale=new vt(1,1),a.normalTexture.scale!==void 0)){let g=a.normalTexture.scale;f.normalScale.set(g,g)}if(a.occlusionTexture!==void 0&&u!==ar&&(h.push(t.assignTexture(f,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(f.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&u!==ar){let g=a.emissiveFactor;f.emissive=new $e().setRGB(g[0],g[1],g[2],Tn)}return a.emissiveTexture!==void 0&&u!==ar&&h.push(t.assignTexture(f,"emissiveMap",a.emissiveTexture,cn)),Promise.all(h).then(function(){let g=new u(f);return a.name&&(g.name=a.name),Ur(g,a),t.associations.set(g,{materials:e}),a.extensions&&Uo(o,g,a),g})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,o=this.primitiveCache;function a(f){return i[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(f,t).then(function(d){return IS(d,f,t)})}let u=[];for(let f=0,d=e.length;f<d;f++){let h=e[f],b=Z3(h),g=o[b];if(g)u.push(g.promise);else{let v;h.extensions&&h.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?v=a(h):v=IS(new ri,h,t),o[b]={primitive:h,promise:v},u.push(v)}}return Promise.all(u)}loadMesh(e){let t=this,i=this.json,o=this.extensions,a=i.meshes[e],u=a.primitives,f=[];for(let d=0,h=u.length;d<h;d++){let b=u[d].material===void 0?$3(this.cache):this.getDependency("material",u[d].material);f.push(b)}return f.push(t.loadGeometries(u)),Promise.all(f).then(function(d){let h=d.slice(0,d.length-1),b=d[d.length-1],g=[];for(let _=0,S=b.length;_<S;_++){let T=b[_],x=u[_],y,E=h[_];if(x.mode===Xi.TRIANGLES||x.mode===Xi.TRIANGLE_STRIP||x.mode===Xi.TRIANGLE_FAN||x.mode===void 0)y=a.isSkinnedMesh===!0?new su(T,E):new Sn(T,E),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),x.mode===Xi.TRIANGLE_STRIP?y.geometry=Jg(y.geometry,Iu):x.mode===Xi.TRIANGLE_FAN&&(y.geometry=Jg(y.geometry,Za));else if(x.mode===Xi.LINES)y=new lu(T,E);else if(x.mode===Xi.LINE_STRIP)y=new Ao(T,E);else if(x.mode===Xi.LINE_LOOP)y=new uu(T,E);else if(x.mode===Xi.POINTS)y=new cu(T,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(y.geometry.morphAttributes).length>0&&Q3(y,a),y.name=t.createUniqueName(a.name||"mesh_"+e),Ur(y,a),x.extensions&&Uo(o,y,x),t.assignFinalMaterial(y),g.push(y)}for(let _=0,S=g.length;_<S;_++)t.associations.set(g[_],{meshes:e,primitives:_});if(g.length===1)return a.extensions&&Uo(o,g[0],a),g[0];let v=new pi;a.extensions&&Uo(o,v,a),t.associations.set(v,{meshes:e});for(let _=0,S=g.length;_<S;_++)v.add(g[_]);return v})}loadCamera(e){let t,i=this.json.cameras[e],o=i[i.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new fn(Jn.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):i.type==="orthographic"&&(t=new Nr(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ur(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let o=0,a=t.joints.length;o<a;o++)i.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(o){let a=o.pop(),u=o,f=[],d=[];for(let h=0,b=u.length;h<b;h++){let g=u[h];if(g){f.push(g);let v=new lt;a!==null&&v.fromArray(a.array,h*16),d.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new ou(f,d)})}loadAnimation(e){let t=this.json,i=this,o=t.animations[e],a=o.name?o.name:"animation_"+e,u=[],f=[],d=[],h=[],b=[];for(let g=0,v=o.channels.length;g<v;g++){let _=o.channels[g],S=o.samplers[_.sampler],T=_.target,x=T.node,y=o.parameters!==void 0?o.parameters[S.input]:S.input,E=o.parameters!==void 0?o.parameters[S.output]:S.output;T.node!==void 0&&(u.push(this.getDependency("node",x)),f.push(this.getDependency("accessor",y)),d.push(this.getDependency("accessor",E)),h.push(S),b.push(T))}return Promise.all([Promise.all(u),Promise.all(f),Promise.all(d),Promise.all(h),Promise.all(b)]).then(function(g){let v=g[0],_=g[1],S=g[2],T=g[3],x=g[4],y=[];for(let C=0,I=v.length;C<I;C++){let k=v[C],L=_[C],F=S[C],j=T[C],A=x[C];if(k===void 0)continue;k.updateMatrix&&k.updateMatrix();let P=i._createAnimationTracks(k,L,F,j,A);if(P)for(let z=0;z<P.length;z++)y.push(P[z])}let E=new mu(a,void 0,y);return Ur(E,o),E})}createNodeMesh(e){let t=this.json,i=this,o=t.nodes[e];return o.mesh===void 0?null:i.getDependency("mesh",o.mesh).then(function(a){let u=i._getNodeRef(i.meshCache,o.mesh,a);return o.weights!==void 0&&u.traverse(function(f){if(f.isMesh)for(let d=0,h=o.weights.length;d<h;d++)f.morphTargetInfluences[d]=o.weights[d]}),u})}loadNode(e){let t=this.json,i=this,o=t.nodes[e],a=i._loadNodeShallow(e),u=[],f=o.children||[];for(let h=0,b=f.length;h<b;h++)u.push(i.getDependency("node",f[h]));let d=o.skin===void 0?Promise.resolve(null):i.getDependency("skin",o.skin);return Promise.all([a,Promise.all(u),d]).then(function(h){let b=h[0],g=h[1],v=h[2];v!==null&&b.traverse(function(_){_.isSkinnedMesh&&_.bind(v,tI)});for(let _=0,S=g.length;_<S;_++)b.add(g[_]);return b})}_loadNodeShallow(e){let t=this.json,i=this.extensions,o=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],u=a.name?o.createUniqueName(a.name):"",f=[],d=o._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return d&&f.push(d),a.camera!==void 0&&f.push(o.getDependency("camera",a.camera).then(function(h){return o._getNodeRef(o.cameraCache,a.camera,h)})),o._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){f.push(h)}),this.nodeCache[e]=Promise.all(f).then(function(h){let b;if(a.isBone===!0?b=new Va:h.length>1?b=new pi:h.length===1?b=h[0]:b=new ln,b!==h[0])for(let g=0,v=h.length;g<v;g++)b.add(h[g]);if(a.name&&(b.userData.name=a.name,b.name=u),Ur(b,a),a.extensions&&Uo(i,b,a),a.matrix!==void 0){let g=new lt;g.fromArray(a.matrix),b.applyMatrix4(g)}else a.translation!==void 0&&b.position.fromArray(a.translation),a.rotation!==void 0&&b.quaternion.fromArray(a.rotation),a.scale!==void 0&&b.scale.fromArray(a.scale);if(!o.associations.has(b))o.associations.set(b,{});else if(a.mesh!==void 0&&o.meshCache.refs[a.mesh]>1){let g=o.associations.get(b);o.associations.set(b,{...g})}return o.associations.get(b).nodes=e,b}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],o=this,a=new pi;i.name&&(a.name=o.createUniqueName(i.name)),Ur(a,i),i.extensions&&Uo(t,a,i);let u=i.nodes||[],f=[];for(let d=0,h=u.length;d<h;d++)f.push(o.getDependency("node",u[d]));return Promise.all(f).then(function(d){for(let b=0,g=d.length;b<g;b++)a.add(d[b]);let h=b=>{let g=new Map;for(let[v,_]of o.associations)(v instanceof gi||v instanceof En)&&g.set(v,_);return b.traverse(v=>{let _=o.associations.get(v);_!=null&&g.set(v,_)}),g};return o.associations=h(a),a})}_createAnimationTracks(e,t,i,o,a){let u=[],f=e.name?e.name:e.uuid,d=[];Ys[a.path]===Ys.weights?e.traverse(function(v){v.morphTargetInfluences&&d.push(v.name?v.name:v.uuid)}):d.push(f);let h;switch(Ys[a.path]){case Ys.weights:h=Rr;break;case Ys.rotation:h=Ir;break;case Ys.translation:case Ys.scale:h=Pr;break;default:i.itemSize===1?h=Rr:h=Pr;break}let b=o.interpolation!==void 0?K3[o.interpolation]:Mo,g=this._getArrayFromAccessor(i);for(let v=0,_=d.length;v<_;v++){let S=new h(d[v]+"."+Ys[a.path],t.array,g,b);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),u.push(S)}return u}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Tb(t.constructor),o=new Float32Array(t.length);for(let a=0,u=t.length;a<u;a++)o[a]=t[a]*i;t=o}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let o=this instanceof Ir?wb:Zd;return new o(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nI(s,e,t){let i=e.attributes,o=new ki;if(i.POSITION!==void 0){let f=t.json.accessors[i.POSITION],d=f.min,h=f.max;if(d!==void 0&&h!==void 0){if(o.set(new V(d[0],d[1],d[2]),new V(h[0],h[1],h[2])),f.normalized){let b=Tb(ul[f.componentType]);o.min.multiplyScalar(b),o.max.multiplyScalar(b)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let f=new V,d=new V;for(let h=0,b=a.length;h<b;h++){let g=a[h];if(g.POSITION!==void 0){let v=t.json.accessors[g.POSITION],_=v.min,S=v.max;if(_!==void 0&&S!==void 0){if(d.setX(Math.max(Math.abs(_[0]),Math.abs(S[0]))),d.setY(Math.max(Math.abs(_[1]),Math.abs(S[1]))),d.setZ(Math.max(Math.abs(_[2]),Math.abs(S[2]))),v.normalized){let T=Tb(ul[v.componentType]);d.multiplyScalar(T)}f.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(f)}s.boundingBox=o;let u=new mi;o.getCenter(u.center),u.radius=o.min.distanceTo(o.max)/2,s.boundingSphere=u}function IS(s,e,t){let i=e.attributes,o=[];function a(u,f){return t.getDependency("accessor",u).then(function(d){s.setAttribute(f,d)})}for(let u in i){let f=Mb[u]||u.toLowerCase();f in s.attributes||o.push(a(i[u],f))}if(e.indices!==void 0&&!s.index){let u=t.getDependency("accessor",e.indices).then(function(f){s.setIndex(f)});o.push(u)}return mt.workingColorSpace!==Tn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Ur(s,e),nI(s,e,t),Promise.all(o).then(function(){return e.targets!==void 0?J3(s,e.targets,t):s})}var kS=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?f(e):f(s),a,u=WebAssembly.instantiate(o,{}).then(function(y){a=y.instance,a.exports.__wasm_call_ctors()});function f(y){for(var E=new Uint8Array(y.length),C=0;C<y.length;++C){var I=y.charCodeAt(C);E[C]=I>96?I-97:I>64?I-39:I+4}for(var k=0,C=0;C<y.length;++C)E[k++]=E[C]<60?i[E[C]]:(E[C]-60)*64+E[++C];return E.buffer.slice(0,k)}function d(y,E,C,I,k,L,F){var j=y.exports.sbrk,A=I+3&-4,P=j(A*k),z=j(L.length),Q=new Uint8Array(y.exports.memory.buffer);Q.set(L,z);var q=E(P,I,k,z,L.length);if(q==0&&F&&F(P,A,k),C.set(Q.subarray(P,P+I*k)),j(P-j(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},b={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},g=[],v=0;function _(y){var E={object:new Worker(y),pending:0,requests:{}};return E.object.onmessage=function(C){var I=C.data;E.pending-=I.count,E.requests[I.id][I.action](I.value),delete E.requests[I.id]},E}function S(y){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+d.toString()+x.toString(),C=new Blob([E],{type:"text/javascript"}),I=URL.createObjectURL(C),k=g.length;k<y;++k)g[k]=_(I);for(var k=y;k<g.length;++k)g[k].object.postMessage({});g.length=y,URL.revokeObjectURL(I)}function T(y,E,C,I,k){for(var L=g[0],F=1;F<g.length;++F)g[F].pending<L.pending&&(L=g[F]);return new Promise(function(j,A){var P=new Uint8Array(C),z=++v;L.pending+=y,L.requests[z]={resolve:j,reject:A},L.object.postMessage({id:z,count:y,size:E,source:P,mode:I,filter:k},[P.buffer])})}function x(y){var E=y.data;if(!E.id)return self.close();self.ready.then(function(C){try{var I=new Uint8Array(E.count*E.size);d(C,C.exports[E.mode],I,E.count,E.size,E.source,C.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:I},[I.buffer])}catch(k){self.postMessage({id:E.id,count:E.count,action:"reject",value:k})}})}return{ready:u,supported:!0,useWorkers:function(y){S(y)},decodeVertexBuffer:function(y,E,C,I,k){d(a,a.exports.meshopt_decodeVertexBuffer,y,E,C,I,a.exports[h[k]])},decodeIndexBuffer:function(y,E,C,I){d(a,a.exports.meshopt_decodeIndexBuffer,y,E,C,I)},decodeIndexSequence:function(y,E,C,I){d(a,a.exports.meshopt_decodeIndexSequence,y,E,C,I)},decodeGltfBuffer:function(y,E,C,I,k,L){d(a,a.exports[b[k]],y,E,C,I,a.exports[h[L]])},decodeGltfBufferAsync:function(y,E,C,I,k){return g.length>0?T(y,E,C,b[I],h[k]):u.then(function(){var L=new Uint8Array(y*E);return d(a,a.exports[b[I]],L,y,E,C,a.exports[h[k]]),L})}}})();function iI(){let s=document.createElement("canvas");s.width=768,s.height=1600;let e=s.getContext("2d"),t=123,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#000",e.fillRect(0,0,768,1600);function o(a,u,f,d,h,b){let g=f;for(;d>0&&a>0&&a<768&&u>0&&u<1600;){let v=6+i()*23;e.beginPath(),e.moveTo(a,u),g+=.32*(f-g)+.42*(i()-.5),a+=Math.cos(g)*v,u+=Math.sin(g)*v,e.lineTo(a,u),e.lineWidth=h,e.strokeStyle="rgba(255,255,255,"+(.27+i()*.7)+")",e.stroke(),b&&i()<.14&&o(a,u,g+(i()>.5?-1:1)*(.55+i()),d*i()*.45,h*.52,b-1),d-=v}}for(let a=0;a<26;a++)o(210,576,a*.242+i()*.14,160+i()*950,1+i()*2.7,2);for(let a=0;a<12;a++)o(690,1210,a*.523+i()*.18,100+i()*480,1+i(),1);for(let a=0;a<200;a++){let u=i()*i()*65;o(210+u*Math.sin(a),576+u*Math.cos(a),a+1.5,14+i()*32,.48+i()*2,0)}return new fu(s)}var rI=`
varying vec3 point, N, V;
void main(){
 point=position*1000.;
 N=normalMatrix*normal;
 vec4 p=modelViewMatrix*vec4(position,1.);
 V=-p.xyz;
 gl_Position=projectionMatrix*p;
}`,sI=`
varying vec3 point, N, V;
uniform vec3 albedo;
uniform float metal,rough,chapter,broken,charge,signalLevel,exposure;
uniform int kind;
uniform sampler2D cracks;
float bell(float x,float w){return exp(-x*x/(w*w));}
float grit(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z)-.5;}
float rect(vec2 p,vec2 b,float r){
 vec2 d=abs(p)-b+r;return length(max(d,vec2(0)))+min(max(d.x,d.y),0.)-r;
}
float mask(float d){return 1.-smoothstep(-.11,.11,d);}
float lensDist(vec2 p){return min(length(p-vec2(-6.67,56.)),length(vec2(p.x+24.6,abs(p.y-56.)-10.15)));}
void main(){
 vec3 n=normalize(N),v=normalize(V),re=reflect(-v,n);
 float ndv=abs(dot(n,v));
 vec3 p=point;
 vec2 q=p.xy;
 float grain=grit(gl_FragCoord.xy);
 float fres=pow(1.-clamp(ndv,0.,1.),3.);
 vec3 warm=vec3(.95,.966,.99), cool=vec3(.917,.939,.98);
 vec3 titanium=vec3(1.,.978,.946);
 float side=clamp(n.x+.18,0.,1.);
 float metalLight=.5+.5*dot(normalize(vec3(-.6,.9,.35)),n);
 float t=re.x+re.y*.5+.0025*(p.y-p.x);
 float key=bell(t+.52,.09+rough*.23)+.43*bell(t-.5,.03+rough*.15);
 float band=bell(re.y-.76,.06+rough*.12);
 vec3 spec=(.065+.4*key+.24*band)*cool+warm*side*(.11+.35*key);
 vec3 c=albedo*(.44+metalLight*.57)+spec*metal*.41+vec3(fres*.28);
 float stroke=grit(floor(vec2(p.y*1.5,p.z*110.)));
 float rLens=lensDist(q);
 if(kind==1 || kind==2 || kind==3){
  // A brushed metal rail illuminated by two long white softboxes and black flags.
  float f=p.y+.35*p.x+18.*re.y;
  float j=dot(re,vec3(.77,.47,.82))+.003*(p.y-p.x);
  float strip=.60+.22*bell(f-34.,28.)+.38*bell(f-64.,4.8)+.34*bell(f+56.,6.)-.18*bell(f+28.,22.);
  float windowLight=.48*bell(j+.4,.21)+.32*bell(j-1.35,.12)+.37*bell(j-.36,.066)-.38*bell(j-.92,.17)-.24*bell(j+.96,.1);
  float vMetal=strip*.76+windowLight+.26*metalLight+.12*re.z;
  if(rLens<9.6&&p.z>6.){
   vMetal=.48+.33*cos(atan(n.y,n.x)*3.+re.z*2.)+.21*key+.28*band;
   vMetal*=.45+.55*smoothstep(6.15,6.88,p.z);
   vMetal+=.32*bell(p.z-8.16,.16)+.045*bell(p.z-7.3,.22);
  }else if(abs(p.x)>37.5 || abs(p.y)>78.) {
   vMetal+=.17*bell(p.z+2.52,.39)+.35*bell(p.z-2.65,.25)-.39*bell(p.z-3.15,.22);
  }
  c=titanium*clamp(vMetal,.08,1.15)+.024*grain+.032*stroke;
  if(kind==2)c=c*1.02+.035;
  if(kind==3)c=c*.82+.05+.13*bell(p.z-.75,.65);
  if(p.y < -79. && abs(p.x)<25. && kind==1)c*=.84;
 }else if(kind==4 || kind==5){
  float d=rect(q-vec2(-14.75,56.),vec2(20.5,21.1),10.75);
  float k=p.x-.37*p.y;
  float strength=.765+.125*bell(k+35.+(n.x+.46)*31.,30.)+.035*bell(k-44.,19.)+.024*re.x-.042*bell(p.y+67.,23.);
  vec3 tint=vec3(1.,.982,.961);
  float occlusion=1.-.31*exp(-max(0.,d)*.47)-.15*exp(-max(0.,d)*.145);
  if(kind==5){
   strength=.77+.095*bell(k+40.,14.)-.075*bell(p.y-39.,12.)+.056*re.y;
   occlusion=1.-.38*exp(-max(0.,rLens-9.)*.71)-.18*exp(-max(0.,rLens-9.)*.25);
   occlusion*=1.-.15*bell(length(q-vec2(-6.3,70.16))-4.,.66);
   occlusion*=1.-.135*bell(length(q-vec2(-6.3,41.88))-4.,.66);
  }
  float edge=kind==4?rect(q,vec2(37.425,79.025),12.05):d+.58;
  c=tint*(strength+.036*grain+.066*fres)*occlusion;
  c+=.22*bell(edge+.26,.22)*(.38+.62*metalLight);
  if(kind==4){c-=.25*bell(edge+.014,.093);c+=.13*bell(d-.56,.65);}
  if(kind==5){c-=.13*bell(edge+.68,.23); c+=.2*band;}
 }else if(kind==6){
  // Optical stack, aperture, off-axis multilayer reflections and softbox windows.
  vec2 uv=(p.x>-15.7?q-vec2(-6.67,56.):q-vec2(-24.6,p.y>56.?66.15:45.85))/8.06;
  float r=length(uv),a=atan(uv.y,uv.x);
  vec2 iris=uv-.084*re.xy;
  float ir=length(iris);
  c=vec3(.049,.05,.064)+vec3(.038,.04,.045)*smoothstep(.35,.59,r);
  c+=cool*(.014*bell(r-.72,.02)+.017*bell(r-.56,.013)+.13*bell(r-.992,.012));
  c*=.94+.044*sin(132.*r)*smoothstep(.67,.89,r);
  c+=vec3(.016,.018,.033)*bell(ir-.30,.08);
  c*=1.-.6*mask(ir-.22);
  c+=vec3(.05,.143,.21)*bell(ir-.204,.04)*(.65+.5*cos(a*2.+.46));
  c+=vec3(.13,.245,.40)*bell(ir-.162,.04)*pow(max(0.,sin(a*2.+.61)),3.);
  c+=vec3(.18,.15,.22)*bell(length(iris-vec2(-.051,.107)),.059);
  c+=vec3(.12,.33,.33)*bell(length(iris-vec2(.12,-.075)),.05);
  vec2 win=uv+re.xy*.18;
  win=mat2(.964,.262,-.262,.964)*win;
  float glint=smoothstep(.57,.93,win.y+.31*win.x*win.x)*(1.-smoothstep(.05,.86,abs(win.x+.37)));
  c+=vec3(.32,.336,.37)*glint;
  c+=vec3(.105,.107,.143)*bell(win.x+.48*win.y+.85,.119)*smoothstep(.63,.92,r);
  c+=cool*.061*bell(win.y+.71,.14)*mask(abs(win.x)-.57);
  c+=vec3(.024)*bell(win.y+.27*uv.x-.45,.32)+grain*.009;
 }else if(kind==7){
  vec2 uv=q-vec2(-6.3,70.16);
  c=vec3(1.,.94,.855)*(.84+.14*bell(length(uv),1.9)+.046*cos(length(uv)*22.))+.046*grain;
  c+=.19*bell(length(uv),.82)+.083*bell(uv.x,.34);
 }else if(kind==8){
  c=vec3(.04,.044,.053)+.096*key+fres*.1+vec3(.023,.035,.066)*band;
 }else if(kind==9){
  // Pearl glass wallpaper. Original procedural interference folds, no embedded image.
  vec2 uv=vec2(-q.x,q.y);
  float inside=mask(rect(q,vec2(35.55,77.15),10.24));
  float u=uv.x-.34*uv.y+9.*sin(uv.y*.061+1.);
  float w=uv.x+.44*uv.y-14.*sin(uv.y*.052);
  float a=.81+.186*bell(u-4.,8.)-.253*bell(u+5.,13.)+.14*bell(w+8.,7.)-.285*bell(w,6.);
  a+=.17*bell(w-31.,12.)-.16*bell(u-38.,9.);
  vec3 pearl=vec3(.953,.97,1.)*a+.064*bell(u-14.,1.5);
  c=vec3(.025)+inside*pearl*(1.-.82*broken);
  c+=.047*key+.047*band+fres*.03;
  c+=broken*texture2D(cracks,vec2(.5-q.x/75.45,.5+q.y/158.65)).r*vec3(.87,.9,.98);
  c+=.007*grain;
 }else if(kind==10){
  c=vec3(.125,.128,.143)+.073*metalLight+.031*grain+.03*key;
  float d=max(-q.y-57.,max(q.y-29.8,max(-q.x-31.3,min(q.x-6.95,q.y+22.1))));
  d=max(d,q.x-26.5);
  c+=.082*bell(d,.94)+.062*bell(d+1.1,.23);
  float y=-56.+86.*charge;
  float amp=smoothstep(2.45,2.91,chapter)*(1.-smoothstep(3.27,3.7,chapter));
  c+=vec3(.99,.48,.13)*amp*(.35*bell(q.y-y,.5)+.04*bell(q.y-y,6.)+.16*bell(d+.35,.9))*step(q.y,y+.6);
  for(int i=0;i<5;i++){
    float segment=rect(q-vec2(-12.,-24.+float(i)*8.),vec2(9.,2.57),.8);
    c+=amp*mask(segment)*mix(vec3(.13),vec3(.83,.27,.05),smoothstep(float(i)*.17,float(i)*.17+.15,charge));
  }
 }else if(kind==11){
  c=vec3(.04)+signalLevel*vec3(.94,.41,.095);
 }else{
  if(kind==12)c=(vec3(.055,.055,.068)+.14*key+fres*.2)+warm*side*.25;
  if(kind==13)c=vec3(.025,.024,.03)+.025*metalLight;
  if(kind==14)c=vec3(.8,.55,.26)*(.93+.48*key);
  c+=grain*.026;
 }
 if(chapter>3.48&&chapter<4.55&&abs(p.x)<10.&&p.y< -69.){
   c+=signalLevel*vec3(.99,.56,.3)*.26*exp(-abs(p.x)*.16);
 }
 c+=vec3(.075)*exposure;
 gl_FragColor=vec4(clamp(c,0.,1.),1.);
}`,oI={rail:1,edge:2,button:3,back:4,deck:5,glass:6,flash:7,lidar:8,display:9,cell:10,port:11,black:12,gap:13,gold:14};function NS(){let s={chapter:{value:0},charge:{value:0},broken:{value:0},signalLevel:{value:0},exposure:{value:0},cracks:{value:iI()}},e=new Map;function t(i){let o=i.name;return e.has(o)||e.set(o,new Gn({name:o,vertexShader:rI,fragmentShader:sI,uniforms:{...s,kind:{value:oI[o]||0},albedo:{value:i.color.clone().convertLinearToSRGB()},metal:{value:i.metalness},rough:{value:i.roughness}}})),e.get(o)}return{make:t,shared:s,dispose:()=>{s.cracks.value.dispose(),e.forEach(i=>i.dispose())}}}var DS={rx:-.4,ry:-.575,rz:-.207,height:181,cx:0,cy:-3,cz:0,screen:0,rear:0,battery:0,board:0,shield:0,camera:0,usb:0,flex:0,fasteners:0,tilt:0,broken:0,charge:0,signal:0,spread:0,exposure:0},Ks=s=>({...DS,cy:0,...s}),aI=DS,lI=Ks({rx:-.24,ry:-1.94,rz:-.21,height:201}),uI=Ks({rx:.94,ry:-4.038,rz:-.517,height:162,cx:0,cy:0,cz:-5,screen:29,rear:19}),cI=Ks({rx:-.14,ry:-3.46,rz:.11,height:203,screen:66,tilt:.03,rear:12,cz:-52,spread:18,broken:1}),fI=Ks({rx:-.1,ry:-2.83,rz:-.1,height:196,cy:-3,screen:88,spread:178,rear:8,battery:18,flex:6}),dI=Ks({rx:1.15,ry:-3.34,rz:.24,cy:-76,height:51,screen:56,spread:194}),LS=Ks({rx:-.19,ry:-3.49,rz:-.14,cy:16,cx:21,cz:-18,height:97,screen:109,spread:184,board:19,flex:27,shield:98,fasteners:80}),hI=Ks({rx:-.18,ry:-3.49,rz:-.26,height:201});function pI(s,e){let t=e.timeline({paused:!0,defaults:{ease:"power1.inOut"}}),i=(o,a,u,f="power1.inOut")=>t.to(s,{...o,duration:u-a,ease:f},a);return["entrada","perfil","componentes","tela","bateria","carga","placa","montagem"].forEach((o,a)=>t.addLabel(o,a)),i(lI,.05,1,"sine.inOut"),i(uI,1,1.79,"sine.inOut"),i(cI,2.21,2.92,"sine.inOut"),i({broken:0,exposure:.74},3.035,3.26),i(fI,3.27,3.94),i({charge:1},3.7,4.26,"none"),i(dI,4.28,4.94),i({signal:1},4.75,5.14,"power2.out"),i({...LS,height:148,shield:45},5.17,5.72),i(LS,5.72,6),i(Ks({rx:-.23,ry:-2.1,rz:-.23,height:252,screen:65,rear:48,battery:25,board:17,shield:31,camera:12,usb:14,flex:32,fasteners:40}),6.11,6.55),i(hI,6.55,7),t}async function Ab(s){await new Promise(e=>setTimeout(e,0)),s?.throwIfAborted()}async function mI(s,e,t,i){let o=typeof DATA=="string"?Uint8Array.from(atob(DATA),W=>W.charCodeAt(0)).buffer:await fetch(e,{signal:i}).then(W=>{if(!W.ok)throw Error("GLB "+W.status);return W.arrayBuffer()}),a=await new Qd().setMeshoptDecoder(kS).parseAsync(o,"");await Ab(i);let u=a.scene,f=new pi,d=new Eo,h=new fn(24,1,1,2200),b=document.createElement("canvas"),g={alpha:!0,antialias:devicePixelRatio<2.2,powerPreference:"low-power"},v=b.getContext("webgl2",g);if(!v)throw new Error("WebGL2");let _=new nl({canvas:b,context:v,...g});_.setClearColor(0,0),s.append(b);let S=NS(),T=new Set,x={};u.children.forEach(W=>{x[W.name]=W}),u.traverse(W=>{W instanceof Sn&&(T.add(W.material),W.material=S.make(W.material))}),T.forEach(W=>W.dispose());let y=new pi;y.scale.setScalar(1e3),y.add(u),f.add(y),d.add(f);let E=Kg(b),C={...aI},I=pI(C,t),{shared:k}=S,{Screen:L,Rear:F,Battery:j,Board:A,Shield:P,USB:z,Flex:Q,Fasteners:q,Camera:re}=x,ne=0,ie=0,te=0,ce=0,be=0,ve=0,Ce=!0,Ze=!0,He=!0,yt=!1,kt=1,oe=!1,ue=1,Re=[],qe=0,Pe=0,ct=1/0,Qt=new V,tt=[["tela",L,new V(-.006,-.055,-.004)],["bateria",j,new V(-.012,-.023,-.003)],["carga",z,new V(0,-.08,0)],["placa",A,new V(.018,.018,-.002)]],Tt=new V,gt;function Je(){if(Math.abs(ne-2)>.43)return;let W={};for(let[K,Fe,ge]of tt)Tt.copy(ge).applyMatrix4(Fe.matrixWorld).project(h),W[K]=[(Tt.x+1)*.5,(1-Tt.y)*.5];s.dispatchEvent(new CustomEvent("anchors",{detail:W}))}function Ot(W,K){if(!W||!K)return;let Fe=Math.min(devicePixelRatio,W<600?1.75:1.5,Math.sqrt(145e4/(W*K)));W*K!==Pe&&(ue=Fe,Re=[],qe=0,Pe=W*K),gt?.getState().setDpr(ue),gt?.getState().setSize(W,K,0,0),h.aspect=kt=W/K,Ct()}function O(W){if(!Ze||!He||oe||document.hidden||!yt)return;let K=W-ve,Fe=ve>0&&ct-ve<20&&K>0&&K<120;if(ct=1/0,Fe){if(Re.push(K),Re.length>=60){let pe=Re.sort((Ie,fe)=>Ie-fe)[30];if(Re=[],pe>35){if(ue>1)ue=Math.max(1,ue-.25),gt?.getState().setDpr(ue);else if(++qe>=2){queueMicrotask(()=>s.dispatchEvent(new CustomEvent("offline3d",{detail:{reason:"slow",frameMs:pe}})));return}}else qe=0}}else Re=[],qe=0;let ge=Math.min(.078,Math.max(.001,K/1e3));ve=W,ce=Jn.damp(ce,ie,6,ge),be=Jn.damp(be,te,6,ge),I.time(ne,!1),L.position.set(C.spread*.001,0,-C.screen*.001),L.rotation.y=C.tilt,F.position.z=C.rear*.001,j.position.z=-C.battery*.001,A.position.z=-C.board*.001,P.position.set(67e-5*Math.max(0,C.shield-33),0,-C.shield*.001),Q.position.z=-C.flex*.001,re.position.z=-C.camera*.001,q.position.z=-C.fasteners*.001,z.position.z=-C.usb*.001;let je=ne>4.6&&ne<6.45?.32:Math.abs(ne-2)<.65?.46:1;f.rotation.set(C.rx+je*be*.067,C.ry+je*ce*.12,C.rz,"ZYX"),y.position.copy(Qt.set(-C.cx,-C.cy,-C.cz)),f.position.x=0;let de=Jn.smoothstep(ne,1.14,1.79)*(1-Jn.smoothstep(ne,2.21,2.85)),ye=Jn.smoothstep(ne,0,.98),Ee=Math.max(1,Jn.lerp(.795,.91,ye)/kt,s.clientWidth>700?Jn.lerp(1.23/kt,1,Jn.smoothstep(ne,3.2,3.78)):1),Ne=Math.abs(ne-2),rt=1+.26*(Jn.smoothstep(Ne,.21,.46)*(1-Jn.smoothstep(Ne,.46,.79)))+.12*Math.exp(-Math.pow((ne-6.43)/.16,2)),U=Jn.lerp(C.height*Ee,Math.max(C.height,220/kt),de)*rt;h.position.z=670,h.fov=2*Math.atan(U/1340)*180/Math.PI,h.updateProjectionMatrix(),k.chapter.value=ne-1,k.charge.value=C.charge,k.broken.value=C.broken,k.signalLevel.value=C.signal,k.exposure.value=C.exposure,Math.abs(ne-2)<.4&&(d.updateMatrixWorld(),h.updateMatrixWorld(),Je()),s.classList.contains("live")||s.classList.add("live"),Ce=!1,Math.abs(ce-ie)+Math.abs(be-te)>.001&&Ct()}function Ct(){Ce=!0,Ze&&He&&yt&&!document.hidden&&!oe&&(Number.isFinite(ct)||(ct=performance.now()),gt?.getState().invalidate())}function ft(){return jg(()=>O(performance.now())),null}let ht=new ResizeObserver(W=>{let K=W[0].contentRect;Ot(K.width,K.height)}),De=new IntersectionObserver(([W])=>{He=W.isIntersecting,He&&Ct()});function N(){!document.hidden&&(Ce||He)&&Ct()}function w(W){W.preventDefault(),oe=!0,s.classList.remove("live"),s.dispatchEvent(new Event("offline3d"))}function B(){oe=!1,Ct(),requestAnimationFrame(()=>{!oe&&Ze&&s.classList.add("live")})}function se(){Ze=!1,E.unmount(),I.kill(),De.disconnect(),ht.disconnect(),document.removeEventListener("visibilitychange",N),b.removeEventListener("webglcontextlost",w),b.removeEventListener("webglcontextrestored",B),u.traverse(W=>{W instanceof Sn&&W.geometry.dispose()}),S.dispose(),_.dispose(),b.remove()}try{await Ab(i),await E.configure({gl:_,scene:d,camera:h,frameloop:"demand",flat:!0,dpr:1,size:{width:s.clientWidth,height:s.clientHeight,top:0,left:0}}),gt=E.render((0,Gu.createElement)(Gu.StrictMode,null,(0,Gu.createElement)(ft))),Ot(s.clientWidth,s.clientHeight),await Ab(i),await _.compileAsync(d,h)}catch(W){throw se(),W}return ht.observe(s),De.observe(s),document.addEventListener("visibilitychange",N),b.addEventListener("webglcontextlost",w),b.addEventListener("webglcontextrestored",B),yt=!0,{seek(W){ne=Jn.clamp(W,0,7),Ct()},point(W,K){ie=W,te=K,Ct()},render(){Ct()},stop:se}}return MM(gI);})();
