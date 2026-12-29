(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.eH(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.d(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.c6(b)
return new t(c,this)}:function(){if(t===null)t=A.c6(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.c6(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dh(a,b){var t=A.d(a,b.k("f<0>"))
t.$flags=1
return t},
cl(a,b){var t=u.U
return J.d6(t.a(a),t.a(b))},
a4(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aq.prototype
return J.aX.prototype}if(typeof a=="string")return J.U.prototype
if(a==null)return J.ar.prototype
if(typeof a=="boolean")return J.aW.prototype
if(Array.isArray(a))return J.f.prototype
if(typeof a=="function")return J.as.prototype
if(typeof a=="object"){if(a instanceof A.b){return a}else{return J.ad.prototype}}if(!(a instanceof A.b))return J.P.prototype
return a},
ex(a){if(a==null)return a
if(Array.isArray(a))return J.f.prototype
if(!(a instanceof A.b))return J.P.prototype
return a},
ey(a){if(typeof a=="string")return J.U.prototype
if(a==null)return a
if(Array.isArray(a))return J.f.prototype
if(!(a instanceof A.b))return J.P.prototype
return a},
ez(a){if(typeof a=="number")return J.ab.prototype
if(typeof a=="string")return J.U.prototype
if(a==null)return a
if(!(a instanceof A.b))return J.P.prototype
return a},
S(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a4(a).H(a,b)},
d6(a,b){return J.ez(a).af(a,b)},
bh(a){return J.a4(a).gq(a)},
bT(a){return J.ex(a).gt(a)},
c9(a){return J.ey(a).gm(a)},
d7(a){return J.a4(a).gG(a)},
am(a){return J.a4(a).h(a)},
aU:function aU(){},
aW:function aW(){},
ar:function ar(){},
ad:function ad(){},
N:function N(){},
bz:function bz(){},
P:function P(){},
as:function as(){},
f:function f(a){this.$ti=a},
aV:function aV(){},
bn:function bn(a){this.$ti=a},
F:function F(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ab:function ab(){},
aq:function aq(){},
aX:function aX(){},
U:function U(){}},A={bU:function bU(){},
bC(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
ds(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
c7(a){var t,s
for(t=$.t.length,s=0;s<t;++s)if(a===$.t[s])return!0
return!1},
b_:function b_(a){this.a=a},
bB:function bB(){},
ap:function ap(){},
X:function X(){},
av:function av(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aC:function aC(a,b,c){this.a=a
this.b=b
this.$ti=c},
aD:function aD(a,b,c){this.a=a
this.b=b
this.$ti=c},
cT(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
n(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.am(a)
return t},
b1(a){var t,s=$.cr
if(s==null)s=$.cr=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
b2(a){var t,s,r,q
if(a instanceof A.b)return A.r(A.bf(a),null)
t=J.a4(a)
if(t===B.B||t===B.C||u.o.b(a)){s=B.v(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.r(A.bf(a),null)},
dk(a){var t,s,r
if(typeof a=="number"||A.c5(a))return J.am(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.K)return a.h(0)
t=$.d5()
for(s=0;s<1;++s){r=t[s].aV(a)
if(r!=null)return r}return"Instance of '"+A.b2(a)+"'"},
o(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.j.ab(t,10)|55296)>>>0,t&1023|56320)}throw A.c(A.bA(a,0,1114111,null,null))},
a(a,b){if(a==null)J.c9(a)
throw A.c(A.cQ(a,b))},
cQ(a,b){var t,s="index"
if(!A.cL(b))return new A.J(!0,b,s,null)
t=J.c9(a)
if(b<0||b>=t)return A.cj(b,t,a,s)
return new A.af(null,null,!0,b,s,"Value not in range")},
c(a){return A.p(a,new Error())},
p(a,b){var t
if(a==null)a=new A.aA()
b.dartException=a
t=A.eI
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
eI(){return J.am(this.dartException)},
bS(a,b){throw A.p(a,b==null?new Error():b)},
bg(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.bS(A.dZ(a,b,c),t)},
dZ(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.aB("'"+t+"': Cannot "+p+" "+m+l+o)},
E(a){throw A.c(A.a8(a))},
I(a){var t,s,r,q,p,o
a=A.eG(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.d([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.bD(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
bE(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
cu(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
bV(a,b){var t=b==null,s=t?null:b.method
return new A.aY(a,s,t?null:b.receiver)},
cU(a){if(a==null)return new A.by(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.a6(a,a.dartException)
return A.er(a)},
a6(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
er(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.j.ab(s,16)&8191)===10)switch(r){case 438:return A.a6(a,A.bV(A.n(t)+" (Error "+r+")",null))
case 445:case 5007:A.n(t)
return A.a6(a,new A.ax())}}if(a instanceof TypeError){q=$.cV()
p=$.cW()
o=$.cX()
n=$.cY()
m=$.d0()
l=$.d1()
k=$.d_()
$.cZ()
j=$.d3()
i=$.d2()
h=q.u(t)
if(h!=null)return A.a6(a,A.bV(A.v(t),h))
else{h=p.u(t)
if(h!=null){h.method="call"
return A.a6(a,A.bV(A.v(t),h))}else if(o.u(t)!=null||n.u(t)!=null||m.u(t)!=null||l.u(t)!=null||k.u(t)!=null||n.u(t)!=null||j.u(t)!=null||i.u(t)!=null){A.v(t)
return A.a6(a,new A.ax())}}return A.a6(a,new A.b7(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.az()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.a6(a,new A.J(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.az()
return a},
cS(a){if(a==null)return J.bh(a)
if(typeof a=="object")return A.b1(a)
return J.bh(a)},
ew(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
e7(a,b,c,d,e,f){u.Z.a(a)
switch(A.D(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.c(new A.bF("Unsupported number of arguments for wrapped closure"))},
es(a,b){var t=a.$identity
if(!!t)return t
t=A.et(a,b)
a.$identity=t
return t},
et(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.e7)},
df(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.b5().constructor.prototype):Object.create(new A.a7(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.ch(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.db(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.ch(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
db(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.c("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.d9)}throw A.c("Error in functionType of tearoff")},
dc(a,b,c,d){var t=A.cg
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
ch(a,b,c,d){if(c)return A.de(a,b,d)
return A.dc(b.length,d,a,b)},
dd(a,b,c,d){var t=A.cg,s=A.da
switch(b?-1:a){case 0:throw A.c(new A.b3("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
de(a,b,c){var t,s
if($.ce==null)$.ce=A.cd("interceptor")
if($.cf==null)$.cf=A.cd("receiver")
t=b.length
s=A.dd(t,c,a,b)
return s},
c6(a){return A.df(a)},
d9(a,b){return A.bL(v.typeUniverse,A.bf(a.a),b)},
cg(a){return a.a},
da(a){return a.b},
cd(a){var t,s,r,q=new A.a7("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.c(A.ca("Field name "+a+" not found."))},
ev(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
eG(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
an:function an(){},
bk:function bk(a,b,c){this.a=a
this.b=b
this.c=c},
ao:function ao(a,b,c){this.a=a
this.b=b
this.$ti=c},
ay:function ay(){},
bD:function bD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ax:function ax(){},
aY:function aY(a,b,c){this.a=a
this.b=b
this.c=c},
b7:function b7(a){this.a=a},
by:function by(a){this.a=a},
K:function K(){},
aM:function aM(){},
b6:function b6(){},
b5:function b5(){},
a7:function a7(a,b){this.a=a
this.b=b},
b3:function b3(a){this.a=a},
V:function V(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
br:function br(a,b){this.a=a
this.b=b
this.c=null},
W:function W(a,b){this.a=a
this.$ti=b},
au:function au(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c_(a,b){var t=b.c
return t==null?b.c=A.aI(a,"ci",[b.x]):t},
cs(a){var t=a.w
if(t===6||t===7)return A.cs(a.x)
return t===11||t===12},
dq(a){return a.as},
ak(a){return A.bK(v.typeUniverse,a,!1)},
a2(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a2(a0,t,a2,a3)
if(s===t)return a1
return A.cD(a0,s,!0)
case 7:t=a1.x
s=A.a2(a0,t,a2,a3)
if(s===t)return a1
return A.cC(a0,s,!0)
case 8:r=a1.y
q=A.ai(a0,r,a2,a3)
if(q===r)return a1
return A.aI(a0,a1.x,q)
case 9:p=a1.x
o=A.a2(a0,p,a2,a3)
n=a1.y
m=A.ai(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.c2(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.ai(a0,k,a2,a3)
if(j===k)return a1
return A.cE(a0,l,j)
case 11:i=a1.x
h=A.a2(a0,i,a2,a3)
g=a1.y
f=A.eo(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.cB(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.ai(a0,e,a2,a3)
p=a1.x
o=A.a2(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.c3(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.c(A.aL("Attempted to substitute unexpected RTI kind "+a))}},
ai(a,b,c,d){var t,s,r,q,p=b.length,o=A.bM(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a2(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
ep(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.bM(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a2(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
eo(a,b,c,d){var t,s=b.a,r=A.ai(a,s,c,d),q=b.b,p=A.ai(a,q,c,d),o=b.c,n=A.ep(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.ba()
t.a=r
t.b=p
t.c=n
return t},
d(a,b){a[v.arrayRti]=b
return a},
cP(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.eB(t)
return a.$S()}return null},
eD(a,b){var t
if(A.cs(b))if(a instanceof A.K){t=A.cP(a)
if(t!=null)return t}return A.bf(a)},
bf(a){if(a instanceof A.b)return A.l(a)
if(Array.isArray(a))return A.C(a)
return A.c4(J.a4(a))},
C(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
l(a){var t=a.$ti
return t!=null?t:A.c4(a)},
c4(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.e5(a,t)},
e5(a,b){var t=a instanceof A.K?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.dL(v.typeUniverse,t.name)
b.$ccache=s
return s},
eB(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.bK(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
eA(a){return A.a3(A.l(a))},
en(a){var t=a instanceof A.K?A.cP(a):null
if(t!=null)return t
if(u.R.b(a))return J.d7(a).a
if(Array.isArray(a))return A.C(a)
return A.bf(a)},
a3(a){var t=a.r
return t==null?a.r=new A.bJ(a):t},
eJ(a){return A.a3(A.bK(v.typeUniverse,a,!1))},
e4(a){var t=this
t.b=A.em(t)
return t.b(a)},
em(a){var t,s,r,q,p
if(a===u.K)return A.ed
if(A.a5(a))return A.eh
t=a.w
if(t===6)return A.e2
if(t===1)return A.cN
if(t===7)return A.e8
s=A.el(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a5)){a.f="$i"+r
if(r==="z")return A.eb
if(a===u.m)return A.ea
return A.eg}}else if(t===10){q=A.ev(a.x,a.y)
p=q==null?A.cN:q
return p==null?A.cH(p):p}return A.e0},
el(a){if(a.w===8){if(a===u.S)return A.cL
if(a===u.i||a===u.H)return A.ec
if(a===u.N)return A.ef
if(a===u.y)return A.c5}return null},
e3(a){var t=this,s=A.e_
if(A.a5(t))s=A.dW
else if(t===u.K)s=A.cH
else if(A.al(t)){s=A.e1
if(t===u.x)s=A.dS
else if(t===u.v)s=A.dV
else if(t===u.u)s=A.dP
else if(t===u.n)s=A.bO
else if(t===u.I)s=A.dR
else if(t===u.z)s=A.dU}else if(t===u.S)s=A.D
else if(t===u.N)s=A.v
else if(t===u.y)s=A.dO
else if(t===u.H)s=A.a1
else if(t===u.i)s=A.dQ
else if(t===u.m)s=A.dT
t.a=s
return t.a(a)},
e0(a){var t=this
if(a==null)return A.al(t)
return A.eE(v.typeUniverse,A.eD(a,t),t)},
e2(a){if(a==null)return!0
return this.x.b(a)},
eg(a){var t,s=this
if(a==null)return A.al(s)
t=s.f
if(a instanceof A.b)return!!a[t]
return!!J.a4(a)[t]},
eb(a){var t,s=this
if(a==null)return A.al(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.b)return!!a[t]
return!!J.a4(a)[t]},
ea(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.b)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
cM(a){if(typeof a=="object"){if(a instanceof A.b)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
e_(a){var t=this
if(a==null){if(A.al(t))return a}else if(t.b(a))return a
throw A.p(A.cI(a,t),new Error())},
e1(a){var t=this
if(a==null||t.b(a))return a
throw A.p(A.cI(a,t),new Error())},
cI(a,b){return new A.aG("TypeError: "+A.cv(a,A.r(b,null)))},
cv(a,b){return A.aR(a)+": type '"+A.r(A.en(a),null)+"' is not a subtype of type '"+b+"'"},
u(a,b){return new A.aG("TypeError: "+A.cv(a,b))},
e8(a){var t=this
return t.x.b(a)||A.c_(v.typeUniverse,t).b(a)},
ed(a){return a!=null},
cH(a){if(a!=null)return a
throw A.p(A.u(a,"Object"),new Error())},
eh(a){return!0},
dW(a){return a},
cN(a){return!1},
c5(a){return!0===a||!1===a},
dO(a){if(!0===a)return!0
if(!1===a)return!1
throw A.p(A.u(a,"bool"),new Error())},
dP(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.p(A.u(a,"bool?"),new Error())},
dQ(a){if(typeof a=="number")return a
throw A.p(A.u(a,"double"),new Error())},
dR(a){if(typeof a=="number")return a
if(a==null)return a
throw A.p(A.u(a,"double?"),new Error())},
cL(a){return typeof a=="number"&&Math.floor(a)===a},
D(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.p(A.u(a,"int"),new Error())},
dS(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.p(A.u(a,"int?"),new Error())},
ec(a){return typeof a=="number"},
a1(a){if(typeof a=="number")return a
throw A.p(A.u(a,"num"),new Error())},
bO(a){if(typeof a=="number")return a
if(a==null)return a
throw A.p(A.u(a,"num?"),new Error())},
ef(a){return typeof a=="string"},
v(a){if(typeof a=="string")return a
throw A.p(A.u(a,"String"),new Error())},
dV(a){if(typeof a=="string")return a
if(a==null)return a
throw A.p(A.u(a,"String?"),new Error())},
dT(a){if(A.cM(a))return a
throw A.p(A.u(a,"JSObject"),new Error())},
dU(a){if(a==null)return a
if(A.cM(a))return a
throw A.p(A.u(a,"JSObject?"),new Error())},
cO(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.r(a[r],b)
return t},
ek(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.cO(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.r(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
cJ(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.d([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.l(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.r(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.r(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.r(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.r(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.r(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
r(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.r(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.r(a.x,b)+">"
if(m===8){q=A.eq(a.x)
p=a.y
return p.length>0?q+("<"+A.cO(p,b)+">"):q}if(m===10)return A.ek(a,b)
if(m===11)return A.cJ(a,b,null)
if(m===12)return A.cJ(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
eq(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
dM(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
dL(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.bK(a,b,!1)
else if(typeof n=="number"){t=n
s=A.aJ(a,5,"#")
r=A.bM(t)
for(q=0;q<t;++q)r[q]=s
p=A.aI(a,b,r)
o[b]=p
return p}else return n},
dJ(a,b){return A.cF(a.tR,b)},
dI(a,b){return A.cF(a.eT,b)},
bK(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.cz(A.cx(a,null,b,!1))
s.set(b,t)
return t},
bL(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.cz(A.cx(a,b,c,!0))
r.set(c,s)
return s},
dK(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.c2(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
R(a,b){b.a=A.e3
b.b=A.e4
return b},
aJ(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.y(null,null)
t.w=b
t.as=c
s=A.R(a,t)
a.eC.set(c,s)
return s},
cD(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.dG(a,b,s,c)
a.eC.set(s,t)
return t},
dG(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a5(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.al(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.y(null,null)
r.w=6
r.x=b
r.as=c
return A.R(a,r)},
cC(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.dE(a,b,s,c)
a.eC.set(s,t)
return t},
dE(a,b,c,d){var t,s
if(d){t=b.w
if(A.a5(b)||b===u.K)return b
else if(t===1)return A.aI(a,"ci",[b])
else if(b===u.P||b===u.T)return u.k}s=new A.y(null,null)
s.w=7
s.x=b
s.as=c
return A.R(a,s)},
dH(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.y(null,null)
t.w=13
t.x=b
t.as=r
s=A.R(a,t)
a.eC.set(r,s)
return s},
aH(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
dD(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
aI(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.aH(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.y(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.R(a,s)
a.eC.set(q,r)
return r},
c2(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.aH(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.y(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.R(a,p)
a.eC.set(r,o)
return o},
cE(a,b,c){var t,s,r="+"+(b+"("+A.aH(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.y(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.R(a,t)
a.eC.set(r,s)
return s},
cB(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.aH(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.aH(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.dD(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.y(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.R(a,q)
a.eC.set(s,p)
return p},
c3(a,b,c,d){var t,s=b.as+("<"+A.aH(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.dF(a,b,c,s,d)
a.eC.set(s,t)
return t},
dF(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.bM(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a2(a,b,s,0)
n=A.ai(a,c,s,0)
return A.c3(a,o,n,c!==n)}}m=new A.y(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.R(a,m)},
cx(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
cz(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.dy(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.cy(a,s,m,l,!1)
else if(r===46)s=A.cy(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.a0(a.u,a.e,l.pop()))
break
case 94:l.push(A.dH(a.u,l.pop()))
break
case 35:l.push(A.aJ(a.u,5,"#"))
break
case 64:l.push(A.aJ(a.u,2,"@"))
break
case 126:l.push(A.aJ(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.dA(a,l)
break
case 38:A.dz(a,l)
break
case 63:q=a.u
l.push(A.cD(q,A.a0(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.cC(q,A.a0(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.dx(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.cA(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.dC(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.a0(a.u,a.e,n)},
dy(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
cy(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.dM(t,p.x)[q]
if(o==null)A.bS('No "'+q+'" in "'+A.dq(p)+'"')
d.push(A.bL(t,p,o))}else d.push(q)
return n},
dA(a,b){var t,s=a.u,r=A.cw(a,b),q=b.pop()
if(typeof q=="string")b.push(A.aI(s,q,r))
else{t=A.a0(s,a.e,q)
switch(t.w){case 11:b.push(A.c3(s,t,r,a.n))
break
default:b.push(A.c2(s,t,r))
break}}},
dx(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.cw(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.a0(q,a.e,p)
r=new A.ba()
r.a=t
r.b=o
r.c=n
b.push(A.cB(q,s,r))
return
case-4:b.push(A.cE(q,b.pop(),t))
return
default:throw A.c(A.aL("Unexpected state under `()`: "+A.n(p)))}},
dz(a,b){var t=b.pop()
if(0===t){b.push(A.aJ(a.u,1,"0&"))
return}if(1===t){b.push(A.aJ(a.u,4,"1&"))
return}throw A.c(A.aL("Unexpected extended operation "+A.n(t)))},
cw(a,b){var t=b.splice(a.p)
A.cA(a.u,a.e,t)
a.p=b.pop()
return t},
a0(a,b,c){if(typeof c=="string")return A.aI(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.dB(a,b,c)}else return c},
cA(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.a0(a,b,c[t])},
dC(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.a0(a,b,c[t])},
dB(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.c(A.aL("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.c(A.aL("Bad index "+c+" for "+b.h(0)))},
eE(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.m(a,b,null,c,null)
s.set(c,t)}return t},
m(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a5(d))return!0
t=b.w
if(t===4)return!0
if(A.a5(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.m(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.m(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.m(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.m(a,b.x,c,d,e))return!1
return A.m(a,A.c_(a,b),c,d,e)}if(t===6)return A.m(a,q,c,d,e)&&A.m(a,b.x,c,d,e)
if(r===7){if(A.m(a,b,c,d.x,e))return!0
return A.m(a,b,c,A.c_(a,d),e)}if(r===6)return A.m(a,b,c,q,e)||A.m(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.a)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.m(a,k,c,j,e)||!A.m(a,j,e,k,c))return!1}return A.cK(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.cK(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.e9(a,b,c,d,e)}if(p&&r===10)return A.ee(a,b,c,d,e)
return!1},
cK(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.m(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.m(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.m(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.m(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.m(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
e9(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bL(a,b,s[p])
return A.cG(a,q,null,c,d.y,e)}return A.cG(a,b.y,null,c,d.y,e)},
cG(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.m(a,b[t],d,e[t],f))return!1
return!0},
ee(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.m(a,s[t],c,r[t],e))return!1
return!0},
al(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a5(a))if(t!==6)s=t===7&&A.al(a.x)
return s},
a5(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
cF(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
bM(a){return a>0?new Array(a):v.typeUniverse.sEA},
y:function y(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ba:function ba(){this.c=this.b=this.a=null},
bJ:function bJ(a){this.a=a},
b9:function b9(){},
aG:function aG(a){this.a=a},
ae(a,b,c){return b.k("@<0>").C(c).k("cn<1,2>").a(A.ew(a,new A.V(b.k("@<0>").C(c).k("V<1,2>"))))},
bW(a,b){return new A.V(a.k("@<0>").C(b).k("V<1,2>"))},
bs(a){return new A.Z(a.k("Z<0>"))},
co(a){return new A.Z(a.k("Z<0>"))},
c1(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
dw(a,b,c){var t=new A.a_(a,b,c.k("a_<0>"))
t.c=a.e
return t},
bX(a,b){var t,s,r=A.bs(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.E)(a),++s)r.l(0,b.a(a[s]))
return r},
bZ(a){var t,s
if(A.c7(a))return"{...}"
t=new A.ah("")
try{s={}
B.a.l($.t,a)
t.a+="{"
s.a=!0
a.A(0,new A.bt(s,t))
t.a+="}"}finally{if(0>=$.t.length)return A.a($.t,-1)
$.t.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
Z:function Z(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
be:function be(a){this.a=a
this.c=this.b=null},
a_:function a_(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
q:function q(){},
bt:function bt(a,b){this.a=a
this.b=b},
ag:function ag(){},
aE:function aE(){},
ej(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.cU(s)
r=String(t)
throw A.c(new A.bm(r))}r=A.bP(q)
return r},
bP(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bc(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.bP(a[t])
return a},
cm(a,b,c){return new A.at(a,b)},
dY(a){return a.an()},
du(a,b){return new A.bG(a,[],A.eu())},
dv(a,b,c){var t,s=new A.ah(""),r=A.du(s,b)
r.P(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
bc:function bc(a,b){this.a=a
this.b=b
this.c=null},
bd:function bd(a){this.a=a},
aN:function aN(){},
aP:function aP(){},
at:function at(a,b){this.a=a
this.b=b},
aZ:function aZ(a,b){this.a=a
this.b=b},
bo:function bo(){},
bq:function bq(a){this.b=a},
bp:function bp(a){this.a=a},
bH:function bH(){},
bI:function bI(a,b){this.a=a
this.b=b},
bG:function bG(a,b,c){this.c=a
this.a=b
this.b=c},
bY(a,b,c){var t,s,r
if(a>4294967295)A.bS(A.bA(a,0,4294967295,"length",null))
t=J.dh(new Array(a),c)
if(a!==0&&b!=null)for(s=t.length,r=0;r<s;++r)t[r]=b
return t},
j(a,b){var t,s
if(Array.isArray(a))return A.d(a.slice(0),b.k("f<0>"))
t=A.d([],b.k("f<0>"))
for(s=J.bT(a);s.n();)B.a.l(t,s.gp())
return t},
ct(a,b,c){var t=J.bT(b)
if(!t.n())return a
if(c.length===0){do a+=A.n(t.gp())
while(t.n())}else{a+=A.n(t.gp())
while(t.n())a=a+c+A.n(t.gp())}return a},
a9(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.c(A.d8(b,"name","No enum value with that name"))},
aR(a){if(typeof a=="number"||A.c5(a)||a==null)return J.am(a)
if(typeof a=="string")return JSON.stringify(a)
return A.dk(a)},
aL(a){return new A.aK(a)},
ca(a){return new A.J(!1,null,null,a)},
d8(a,b,c){return new A.J(!0,a,b,c)},
dm(a){var t=null
return new A.af(t,t,!1,t,t,a)},
bA(a,b,c,d,e){return new A.af(b,c,!0,a,d,"Invalid value")},
dp(a,b,c){if(a>c)throw A.c(A.bA(a,0,c,"start",null))
if(a>b||b>c)throw A.c(A.bA(b,a,c,"end",null))
return b},
dn(a,b){return a},
cj(a,b,c,d){return new A.aT(b,!0,a,d,"Index out of range")},
dt(a){return new A.aB(a)},
a8(a){return new A.aO(a)},
dg(a,b,c){var t,s
if(A.c7(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.d([],u.s)
B.a.l($.t,a)
try{A.ei(a,t)}finally{if(0>=$.t.length)return A.a($.t,-1)
$.t.pop()}s=A.ct(b,u.W.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
ck(a,b,c){var t,s
if(A.c7(a))return b+"..."+c
t=new A.ah(b)
B.a.l($.t,a)
try{s=t
s.a=A.ct(s.a,a,", ")}finally{if(0>=$.t.length)return A.a($.t,-1)
$.t.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
ei(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.n())return
t=A.n(m.gp())
B.a.l(b,t)
l+=t.length+2;++k}if(!m.n()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gp();++k
if(!m.n()){if(k<=4){B.a.l(b,A.n(q))
return}s=A.n(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gp();++k
for(;m.n();q=p,p=o){o=m.gp();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.l(b,"...")
return}}r=A.n(q)
s=A.n(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.l(b,n)
B.a.l(b,r)
B.a.l(b,s)},
dj(a,b,c,d){var t,s=B.j.gq(a)
b=B.j.gq(b)
c=B.j.gq(c)
t=d?519018:218159
return A.ds(A.bC(A.bC(A.bC(A.bC($.d4(),s),b),c),t))},
b8:function b8(){},
i:function i(){},
aK:function aK(a){this.a=a},
aA:function aA(){},
J:function J(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
af:function af(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
aT:function aT(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
aB:function aB(a){this.a=a},
b4:function b4(a){this.a=a},
aO:function aO(a){this.a=a},
az:function az(){},
bF:function bF(a){this.a=a},
bm:function bm(a){this.a=a},
k:function k(){},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
aw:function aw(){},
b:function b(){},
ah:function ah(a){this.a=a},
bb:function bb(){},
cc(){var t=u.S,s=A.bY(24,0,t),r=u.t,q=A.d([0,0],r)
r=A.d([0,0],r)
B.a.j(s,23,2)
B.a.j(s,12,5)
B.a.j(s,7,3)
B.a.j(s,5,5)
B.a.j(s,0,-2)
B.a.j(s,11,-5)
B.a.j(s,16,-3)
B.a.j(s,18,-5)
return new A.T(s,q,r,A.co(t))},
cb(a,b,c,d){var t=u.S,s=u.t
t=new A.T(A.bY(24,0,t),A.d([c,a],s),A.d([d,b],s),A.co(t))
t.ar(B.r,a,b,B.r,c,d)
return t},
Q:function Q(a,b){this.a=a
this.b=b},
x:function x(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
T:function T(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bi:function bi(a){this.a=a},
bj:function bj(a){this.a=a},
bl:function bl(a){this.a=a},
B:function B(a,b){this.a=a
this.b=b},
G:function G(a,b){this.a=a
this.b=b},
b0:function b0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
aS:function aS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aF:function aF(a,b){this.a=a
this.b=b},
bu:function bu(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f
_.y=_.x=0
_.z=!1
_.Q=g
_.as=h
_.at=1
_.ax=null
_.ay=i
_.ch=null
_.CW=!1
_.cx=j
_.cy=k
_.db=l},
bv:function bv(){},
di(a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
if(a3.length===0)return B.e
t=A.C(a3).c
s=A.cq(a1,a2,A.bX(a3,t))
r=s.length
if(r===0)return B.e
q=u.S
p=A.bW(u.O,q)
for(o=a1.d,n=a1.c,m=a1.b,l=a1.a,k=0,j=0;j<s.length;s.length===r||(0,A.E)(s),++j){i=s[j]
h=A.j(l,q)
g=A.j(m,q)
f=A.j(n,q)
e=A.bs(q)
e.I(0,o)
d=new A.T(h,g,f,e)
d.Y(a2,i)
c=A.j(a3,q)
B.a.a2(c,i.c)
b=1+A.cp(d,a2,c)
p.j(0,i,b)
if(b>k)k=b}r=A.d([],u.Y)
for(q=s.length,j=0;j<s.length;s.length===q||(0,A.E)(s),++j){i=s[j]
if(p.i(0,i)===k)r.push(i)}if(k===1&&A.bX(a3,t).a===2){t=u.V
a=A.j(new A.aC(r,u.e.a(new A.bw(B.a.aS(a3,new A.bx()))),t),t.k("k.E"))
a0=a.length!==0?a:r}else a0=r
return a0},
cq(a,b,c){var t,s,r,q,p,o,n,m=A.d([],u.Y)
for(t=A.dw(c,c.r,A.l(c).c),s=a.b,r=b.a,q=t.$ti.c;t.n();){p=t.d
if(p==null)p=q.a(p)
if(!(r<s.length))return A.a(s,r)
if(s[r]>0){o=a.R(b,-1,p)
if(o!=null)B.a.l(m,o)
continue}for(n=0;n<24;++n){if(a.v(n,b)===0)continue
o=a.R(b,n,p)
if(o!=null)B.a.l(m,o)}}return m},
cp(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(c.length===0)return 0
for(t=A.cq(a,b,A.bX(c,A.C(c).c)),s=t.length,r=a.d,q=u.S,p=a.c,o=a.b,n=a.a,m=0,l=0;l<t.length;t.length===s||(0,A.E)(t),++l){k=t[l]
j=A.j(n,q)
i=A.j(o,q)
h=A.j(p,q)
g=A.bs(q)
g.I(0,r)
f=new A.T(j,i,h,g)
f.Y(b,k)
e=A.j(c,q)
B.a.a2(e,k.c)
d=1+A.cp(f,b,e)
if(d>m)m=d
if(m===c.length)break}return m},
bx:function bx(){},
bw:function bw(a){this.a=a},
Y:function Y(a,b){this.a=a
this.b=b},
eC(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.n.aI(a,e),c=u.f
if(!c.b(d))return B.n.ag(A.ae(["ok",!1,"error","bad input"],u.N,u.K),e)
t=A.bO(d.i(0,"matchPoints"))
t=t==null?e:B.d.B(t)
if(t==null)t=1
s=J.S(d.i(0,"cubeAllowed"),!1)
r=u.t
q=A.d([],r)
r=A.d([0,0],r)
p=A.d([],u.d)
o=A.d([],u.p)
n=A.d([],u._)
m=new A.bl(B.w)
if(t<1)t=1
l=new A.bu(!s,m,t,A.cc(),B.b,B.f,q,B.e,r,p,o,n)
k=d.i(0,"state")
if(c.b(k))l.aN(k.aj(0,new A.bQ(),u.N,u.X))
else{B.a.j(r,0,0)
B.a.j(r,1,0)
l.a4()}j=d.i(0,"action")
i=!c.b(j)||A.dN(l,j)
c=l.an()
t=A.d([],u.s)
for(s=p.length,h=0;h<p.length;p.length===s||(0,A.E)(p),++h)t.push(p[h].b)
s=u.J
r=A.d([],s)
for(q=o.length,p=u.N,n=u.K,h=0;h<o.length;o.length===q||(0,A.E)(o),++h){g=o[h]
m=g.b
r.push(A.ae(["player",g.a.b,"from",m.a,"to",m.b,"die",m.c,"hit",m.d,"fromCount",g.c,"toCount",g.d,"otherBar",g.e],p,n))}s=A.d([],s)
for(q=l.as,o=q.length,h=0;h<q.length;q.length===o||(0,A.E)(q),++h){f=q[h]
s.push(A.ae(["from",f.a,"to",f.b,"die",f.c,"hit",f.d],p,n))}return B.n.ag(A.ae(["ok",i,"state",c,"cues",t,"moves",r,"legal",s,"blocked",l.gad(),"closedOut",l.gM(),"canEndTurn",l.gae(),"matchOver",l.gak()],p,n),e)},
dN(a,b){var t=new A.bN(b)
switch(b.i(0,"type")){case"roll":return a.aU()
case"rollOpening":return a.am(A.a9(B.k,A.v(b.i(0,"player")),u.h))
case"move":return a.aR(t.$1("from"),t.$1("to"),t.$1("die"))
case"undo":return a.aW()
case"end":return a.aL()
case"pass":if(!a.gad()&&!a.gM())return!1
a.al()
return!0
case"double":return a.aP()
case"respond":return a.aT(J.S(b.i(0,"accept"),!0))
case"next":return a.aO()
case"resign":if(a.CW)return!1
a.a_(A.a9(B.k,A.v(b.i(0,"player")),u.h)===B.b?B.c:B.b,B.m,!0)
return!0}return!1},
bQ:function bQ(){},
bN:function bN(a){this.a=a},
eF(){var t,s=new A.bR()
if(typeof s=="function")A.bS(A.ca("Attempting to rewrap a JS function."))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.dX,s)
t[$.c8()]=s
v.G.backgammonCall=t},
bR:function bR(){},
eH(a){throw A.p(new A.b_("Field '"+a+"' has been assigned during initialization."),new Error())},
dX(a,b,c){u.Z.a(a)
if(A.D(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.bU.prototype={}
J.aU.prototype={
H(a,b){return a===b},
gq(a){return A.b1(a)},
h(a){return"Instance of '"+A.b2(a)+"'"},
gG(a){return A.a3(A.c4(this))}}
J.aW.prototype={
h(a){return String(a)},
gq(a){return a?519018:218159},
gG(a){return A.a3(u.y)},
$iH:1,
$iaj:1}
J.ar.prototype={
H(a,b){return null==b},
h(a){return"null"},
gq(a){return 0},
$iH:1}
J.ad.prototype={$iac:1}
J.N.prototype={
gq(a){return 0},
h(a){return String(a)}}
J.bz.prototype={}
J.P.prototype={}
J.as.prototype={
h(a){var t=a[$.c8()]
if(t==null)return this.aq(a)
return"JavaScript function for "+J.am(t)},
$iaa:1}
J.f.prototype={
l(a,b){A.C(a).c.a(b)
a.$flags&1&&A.bg(a,29)
a.push(b)},
a2(a,b){var t
a.$flags&1&&A.bg(a,"remove",1)
for(t=0;t<a.length;++t)if(J.S(a[t],b)){a.splice(t,1)
return!0}return!1},
D(a){a.$flags&1&&A.bg(a,"clear","clear")
a.length=0},
aS(a,b){var t,s,r
A.C(a).k("1(1,1)").a(b)
t=a.length
if(t===0)throw A.c(new A.b4("No element"))
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.c(A.a8(a))}return s},
a3(a){var t,s,r,q,p,o
a.$flags&2&&A.bg(a,"sort")
t=a.length
if(t<2)return
if(t===2){s=a[0]
r=a[1]
q=J.cl(s,r)
if(typeof q!=="number")return q.b0()
if(q>0){a[0]=r
a[1]=s}return}p=0
if(A.C(a).c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.es(J.e6(),2))
if(p>0)this.aB(a,p)},
aB(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
h(a){return A.ck(a,"[","]")},
gt(a){return new J.F(a,a.length,A.C(a).k("F<1>"))},
gq(a){return A.b1(a)},
gm(a){return a.length},
j(a,b,c){A.C(a).c.a(c)
a.$flags&2&&A.bg(a)
if(!(b>=0&&b<a.length))throw A.c(A.cQ(a,b))
a[b]=c},
$ik:1,
$iz:1}
J.aV.prototype={
aV(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.b2(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bn.prototype={}
J.F.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
n(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.E(r)
throw A.c(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iM:1}
J.ab.prototype={
af(a,b){var t
A.a1(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.ga1(b)
if(this.ga1(a)===t)return 0
if(this.ga1(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ga1(a){return a===0?1/a<0:a<0},
B(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.c(A.dt(""+a+".toInt()"))},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gq(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
ab(a,b){var t
if(a>0)t=this.aC(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aC(a,b){return b>31?0:a>>>b},
gG(a){return A.a3(u.H)},
$iL:1,
$iw:1}
J.aq.prototype={
gG(a){return A.a3(u.S)},
$iH:1,
$ih:1}
J.aX.prototype={
gG(a){return A.a3(u.i)},
$iH:1}
J.U.prototype={
J(a,b,c){return a.substring(b,A.dp(b,c,a.length))},
af(a,b){var t
A.v(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
h(a){return a},
gq(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gG(a){return A.a3(u.N)},
gm(a){return a.length},
$iH:1,
$iL:1,
$ie:1}
A.b_.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.bB.prototype={}
A.ap.prototype={}
A.X.prototype={
gt(a){return new A.av(this,this.a.gm(0),A.l(this).k("av<X.E>"))},
gE(a){return this.a.gm(0)===0}}
A.av.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
n(){var t,s=this,r=s.a,q=r.a.gm(0)
if(s.b!==q)throw A.c(A.a8(r))
t=s.c
if(t>=q){s.d=null
return!1}s.d=r.Z(0,t);++s.c
return!0},
$iM:1}
A.aC.prototype={
gt(a){var t=this.a
return new A.aD(new J.F(t,t.length,A.C(t).k("F<1>")),this.b,this.$ti.k("aD<1>"))}}
A.aD.prototype={
n(){var t,s,r,q
for(t=this.a,s=this.b,r=t.$ti.c;t.n();){q=t.d
if(s.$1(q==null?r.a(q):q))return!0}return!1},
gp(){var t=this.a,s=t.d
return s==null?t.$ti.c.a(s):s},
$iM:1}
A.an.prototype={
gE(a){return this.gm(this)===0},
h(a){return A.bZ(this)},
aj(a,b,c,d){var t=A.bW(c,d)
this.A(0,new A.bk(this,A.l(this).C(c).C(d).k("O<1,2>(3,4)").a(b),t))
return t},
$iA:1}
A.bk.prototype={
$2(a,b){var t=A.l(this.a),s=this.b.$2(t.c.a(a),t.y[1].a(b))
this.c.j(0,s.a,s.b)},
$S(){return A.l(this.a).k("~(1,2)")}}
A.ao.prototype={
gm(a){return this.b.length},
gaz(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
aG(a){if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.aG(b))return null
return this.b[this.a[b]]},
A(a,b){var t,s,r,q
this.$ti.k("~(1,2)").a(b)
t=this.gaz()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])}}
A.ay.prototype={}
A.bD.prototype={
u(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.ax.prototype={
h(a){return"Null check operator used on a null value"}}
A.aY.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.b7.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.by.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.K.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.cT(s==null?"unknown":s)+"'"},
$iaa:1,
gb_(){return this},
$C:"$1",
$R:1,
$D:null}
A.aM.prototype={$C:"$2",$R:2}
A.b6.prototype={}
A.b5.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.cT(t)+"'"}}
A.a7.prototype={
H(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.a7))return!1
return this.$_target===b.$_target&&this.a===b.a},
gq(a){return(A.cS(this.a)^A.b1(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.b2(this.a)+"'")}}
A.b3.prototype={
h(a){return"RuntimeError: "+this.a}}
A.V.prototype={
gm(a){return this.a},
gE(a){return this.a===0},
gF(){return new A.W(this,A.l(this).k("W<1>"))},
i(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.aM(b)},
aM(a){var t,s,r=this.d
if(r==null)return null
t=r[this.ah(a)]
s=this.ai(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r,q,p,o,n=this,m=A.l(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.a5(t==null?n.b=n.W():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.a5(s==null?n.c=n.W():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.W()
q=n.ah(b)
p=r[q]
if(p==null)r[q]=[n.X(b,c)]
else{o=n.ai(p,b)
if(o>=0)p[o].b=c
else p.push(n.X(b,c))}}},
A(a,b){var t,s,r=this
A.l(r).k("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.c(A.a8(r))
t=t.c}},
a5(a,b,c){var t,s=A.l(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.X(b,c)
else t.b=c},
X(a,b){var t=this,s=A.l(t),r=new A.br(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
ah(a){return J.bh(a)&1073741823},
ai(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.S(a[s].a,b))return s
return-1},
h(a){return A.bZ(this)},
W(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$icn:1}
A.br.prototype={}
A.W.prototype={
gm(a){return this.a.a},
gE(a){return this.a.a===0},
gt(a){var t=this.a
return new A.au(t,t.r,t.e,this.$ti.k("au<1>"))}}
A.au.prototype={
gp(){return this.d},
n(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.c(A.a8(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iM:1}
A.y.prototype={
k(a){return A.bL(v.typeUniverse,this,a)},
C(a){return A.dK(v.typeUniverse,this,a)}}
A.ba.prototype={}
A.bJ.prototype={
h(a){return A.r(this.a,null)}}
A.b9.prototype={
h(a){return this.a}}
A.aG.prototype={}
A.Z.prototype={
gt(a){var t=this,s=new A.a_(t,t.r,A.l(t).k("a_<1>"))
s.c=t.e
return s},
gm(a){return this.a},
aF(a,b){var t
if((b&1073741823)===b){t=this.c
if(t==null)return!1
return u.L.a(t[b])!=null}else return this.av(b)},
av(a){var t=this.d
if(t==null)return!1
return this.a8(t[this.a7(a)],a)>=0},
l(a,b){var t,s,r=this
A.l(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.a6(t==null?r.b=A.c1():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.a6(s==null?r.c=A.c1():s,b)}else return r.au(b)},
au(a){var t,s,r,q=this
A.l(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.c1()
s=q.a7(a)
r=t[s]
if(r==null)t[s]=[q.T(a)]
else{if(q.a8(r,a)>=0)return!1
r.push(q.T(a))}return!0},
a6(a,b){A.l(this).c.a(b)
if(u.L.a(a[b])!=null)return!1
a[b]=this.T(b)
return!0},
a9(){this.r=this.r+1&1073741823},
T(a){var t,s=this,r=new A.be(A.l(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.a9()
return r},
a7(a){return J.bh(a)&1073741823},
a8(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.S(a[s].a,b))return s
return-1}}
A.be.prototype={}
A.a_.prototype={
gp(){var t=this.d
return t==null?this.$ti.c.a(t):t},
n(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.c(A.a8(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.k("1?").a(s.a)
t.c=s.b
return!0}},
$iM:1}
A.q.prototype={
A(a,b){var t,s,r,q=A.l(this)
q.k("~(q.K,q.V)").a(b)
for(t=this.gF(),t=t.gt(t),q=q.k("q.V");t.n();){s=t.gp()
r=this.i(0,s)
b.$2(s,r==null?q.a(r):r)}},
aj(a,b,c,d){var t,s,r,q,p,o=A.l(this)
o.C(c).C(d).k("O<1,2>(q.K,q.V)").a(b)
t=A.bW(c,d)
for(s=this.gF(),s=s.gt(s),o=o.k("q.V");s.n();){r=s.gp()
q=this.i(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
gm(a){var t=this.gF()
return t.gm(t)},
gE(a){var t=this.gF()
return t.gE(t)},
h(a){return A.bZ(this)},
$iA:1}
A.bt.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.n(a)
s.a=(s.a+=t)+": "
t=A.n(b)
s.a+=t},
$S:0}
A.ag.prototype={
I(a,b){var t
for(t=J.bT(A.l(this).k("k<1>").a(b));t.n();)this.l(0,t.gp())},
h(a){return A.ck(this,"{","}")},
$ik:1,
$ic0:1}
A.aE.prototype={}
A.bc.prototype={
i(a,b){var t,s=this.b
if(s==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aA(b):t}},
gm(a){return this.b==null?this.c.a:this.K().length},
gE(a){return this.gm(0)===0},
gF(){if(this.b==null){var t=this.c
return new A.W(t,A.l(t).k("W<1>"))}return new A.bd(this)},
A(a,b){var t,s,r,q,p=this
u.A.a(b)
if(p.b==null)return p.c.A(0,b)
t=p.K()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.bP(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.c(A.a8(p))}},
K(){var t=u.l.a(this.c)
if(t==null)t=this.c=A.d(Object.keys(this.a),u.s)
return t},
aA(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.bP(this.a[a])
return this.b[a]=t}}
A.bd.prototype={
gm(a){return this.a.gm(0)},
Z(a,b){var t=this.a
if(t.b==null)t=t.gF().Z(0,b)
else{t=t.K()
if(!(b<t.length))return A.a(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.gF()
t=t.gt(t)}else{t=t.K()
t=new J.F(t,t.length,A.C(t).k("F<1>"))}return t}}
A.aN.prototype={}
A.aP.prototype={}
A.at.prototype={
h(a){var t=A.aR(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.aZ.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.bo.prototype={
aI(a,b){var t=A.ej(a,this.gaJ().a)
return t},
ag(a,b){var t=A.dv(a,this.gaK().b,null)
return t},
gaK(){return B.E},
gaJ(){return B.D}}
A.bq.prototype={}
A.bp.prototype={}
A.bH.prototype={
ap(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.l.J(a,s,r)
s=r+1
p=A.o(92)
t.a+=p
p=A.o(117)
t.a+=p
p=A.o(100)
t.a+=p
p=q>>>8&15
p=A.o(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.o(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.o(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.l.J(a,s,r)
s=r+1
p=A.o(92)
t.a+=p
switch(q){case 8:p=A.o(98)
t.a+=p
break
case 9:p=A.o(116)
t.a+=p
break
case 10:p=A.o(110)
t.a+=p
break
case 12:p=A.o(102)
t.a+=p
break
case 13:p=A.o(114)
t.a+=p
break
default:p=A.o(117)
t.a+=p
p=A.o(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.o(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.o(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.l.J(a,s,r)
s=r+1
p=A.o(92)
t.a+=p
p=A.o(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.l.J(a,s,n)},
S(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.c(new A.aZ(a,null))}B.a.l(t,a)},
P(a){var t,s,r,q,p=this
if(p.ao(a))return
p.S(a)
try{t=p.b.$1(a)
if(!p.ao(t)){r=A.cm(a,null,p.gaa())
throw A.c(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.cU(q)
r=A.cm(a,s,p.gaa())
throw A.c(r)}},
ao(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.h(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.ap(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.S(a)
r.aY(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.S(a)
s=r.aZ(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
aY(a){var t,s,r=this.c
r.a+="["
t=a.length
if(t!==0){if(0>=t)return A.a(a,0)
this.P(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.P(a[s])}}r.a+="]"},
aZ(a){var t,s,r,q,p,o,n=this,m={}
if(a.gE(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.bY(t,null,u.X)
r=m.a=0
m.b=!0
a.A(0,new A.bI(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.ap(A.v(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.P(s[o])}q.a+="}"
return!0}}
A.bI.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:0}
A.bG.prototype={
gaa(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.b8.prototype={
h(a){return this.L()},
$iaQ:1}
A.i.prototype={}
A.aK.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.aR(t)
return"Assertion failed"}}
A.aA.prototype={}
A.J.prototype={
gV(){return"Invalid argument"+(!this.a?"(s)":"")},
gU(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gV()+r+p
if(!t.a)return o
return o+t.gU()+": "+A.aR(t.ga0())},
ga0(){return this.b}}
A.af.prototype={
ga0(){return A.bO(this.b)},
gV(){return"RangeError"},
gU(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.n(r):""
else if(r==null)t=": Not greater than or equal to "+A.n(s)
else if(r>s)t=": Not in inclusive range "+A.n(s)+".."+A.n(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.n(s)
return t}}
A.aT.prototype={
ga0(){return A.D(this.b)},
gV(){return"RangeError"},
gU(){if(A.D(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.aB.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.b4.prototype={
h(a){return"Bad state: "+this.a}}
A.aO.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.aR(t)+"."}}
A.az.prototype={
h(a){return"Stack Overflow"},
$ii:1}
A.bF.prototype={
h(a){return"Exception: "+this.a}}
A.bm.prototype={
h(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.k.prototype={
gm(a){var t,s=this.gt(this)
for(t=0;s.n();)++t
return t},
Z(a,b){var t,s
A.dn(b,"index")
t=this.gt(this)
for(s=b;t.n();){if(s===0)return t.gp();--s}throw A.c(A.cj(b,b-s,this,"index"))},
h(a){return A.dg(this,"(",")")}}
A.O.prototype={
h(a){return"MapEntry("+this.a+": "+A.n(this.b)+")"}}
A.aw.prototype={
gq(a){return A.b.prototype.gq.call(this,0)},
h(a){return"null"}}
A.b.prototype={$ib:1,
H(a,b){return this===b},
gq(a){return A.b1(this)},
h(a){return"Instance of '"+A.b2(this)+"'"},
gG(a){return A.eA(this)},
toString(){return this.h(this)}}
A.ah.prototype={
gm(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$idr:1}
A.bb.prototype={
N(a){if(a<=0||a>4294967296)throw A.c(A.dm("max must be in range 0 < max \u2264 2^32, was "+a))
return Math.random()*a>>>0},
$idl:1}
A.Q.prototype={
L(){return"WinKind."+this.b}}
A.x.prototype={
H(a,b){var t=this
if(b==null)return!1
return b instanceof A.x&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d},
gq(a){var t=this
return A.dj(t.a,t.b,t.c,t.d)},
h(a){var t=this,s=t.d?" hit":""
return"Move("+t.a+"->"+t.b+" die "+t.c+s+")"}}
A.T.prototype={
ar(a,b,c,d,e,f){d.A(0,new A.bi(this))
a.A(0,new A.bj(this))},
aH(){var t=this,s=u.S,r=A.j(t.a,s),q=A.j(t.b,s),p=A.j(t.c,s)
s=A.bs(s)
s.I(0,t.d)
return new A.T(r,q,p,s)},
aE(a){var t,s=this.b,r=a.a
if(!(r<s.length))return A.a(s,r)
if(s[r]===0)return!1
for(t=1;t<=6;++t)if(this.R(a,-1,t)!=null)return!1
return!0},
v(a,b){var t,s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(b===B.b)return t>0?t:0
return t<0?-t:0},
aD(a){var t,s=this.b,r=a.a
if(!(r<s.length))return A.a(s,r)
if(s[r]>0)return!1
for(s=a===B.b,t=0;t<24;++t){if(this.v(t,a)>0)r=!(s?t<=5:t>=18)
else r=!1
if(r)return!1}return!0},
aw(a,b){var t
if(a===B.b){for(t=b+1;t<24;++t)if(this.v(t,a)>0)return!0}else for(t=0;t<b;++t)if(this.v(t,a)>0)return!0
return!1},
R(a,b,c){var t,s,r,q,p,o=this,n=null,m=o.b,l=a.a
if(!(l<m.length))return A.a(m,l)
t=m[l]>0
m=b===-1
if(m){if(!t)return n}else{if(t||b<0||b>23)return n
s=o.v(b,a)
if(s!==0)l=s===1&&o.d.aF(0,b)
else l=!0
if(l)return n}if(m)r=a===B.b?24:-1
else r=b
l=a===B.b
q=r+(l?-1:1)*c
if(q>=0&&q<=23){p=o.v(q,l?B.c:B.b)
if(p>=2)return n
return new A.x(b,q,c,p===1)}if(m||!o.aD(a))return n
if(c>(l?b+1:24-b)&&o.aw(a,b))return n
return new A.x(b,-2,c,!1)},
Y(a,b){var t,s,r=this,q=a===B.b,p=q?1:-1,o=b.a
if(o===-1){o=r.b
t=a.a
if(!(t<o.length))return A.a(o,t)
B.a.j(o,t,o[t]-1)}else{t=r.a
if(!(o>=0&&o<t.length))return A.a(t,o)
B.a.j(t,o,t[o]-p)}o=b.b
if(o===-2){q=r.c
o=a.a
if(!(o<q.length))return A.a(q,o)
B.a.j(q,o,q[o]+1)
return}if(b.d){B.a.j(r.a,o,0)
t=r.b
s=(q?B.c:B.b).a
if(!(s<t.length))return A.a(t,s)
B.a.j(t,s,t[s]+1)
if(q?o<=5:o>=18)r.d.l(0,o)}q=r.a
if(!(o>=0&&o<q.length))return A.a(q,o)
B.a.j(q,o,q[o]+p)},
aX(a){var t,s=a===B.b,r=s?B.c:B.b,q=this.c,p=r.a
if(!(p<q.length))return A.a(q,p)
if(q[p]>0)return B.m
q=this.b
if(!(p<q.length))return A.a(q,p)
if(q[p]>0)return B.p
for(t=0;t<24;++t){if(this.v(t,r)>0)q=s?t<=5:t>=18
else q=!1
if(q)return B.p}return B.u}}
A.bi.prototype={
$2(a,b){var t,s,r
A.D(a)
A.D(b)
t=this.a.a
s=a-1
if(!(s>=0&&s<t.length))return A.a(t,s)
r=t[s]+b
B.a.j(t,s,r)
return r},
$S:1}
A.bj.prototype={
$2(a,b){var t,s,r
A.D(a)
A.D(b)
t=this.a.a
s=a-1
if(!(s>=0&&s<t.length))return A.a(t,s)
r=t[s]-b
B.a.j(t,s,r)
return r},
$S:1}
A.bl.prototype={}
A.B.prototype={
L(){return"TurnStage."+this.b}}
A.G.prototype={
L(){return"GameCue."+this.b}}
A.b0.prototype={}
A.aS.prototype={}
A.aF.prototype={}
A.bu.prototype={
gak(){var t,s,r
if(this.CW){t=this.ay
s=t[0]
r=this.e
t=s>=r||t[1]>=r}else t=!1
return t},
gM(){return this.w===B.h&&this.f.aE(this.r)},
gae(){return!this.CW&&this.w===B.i&&this.as.length===0},
gad(){return this.w===B.i&&this.as.length===0&&this.db.length===0},
aO(){var t=this
if(!t.CW||t.gak())return!1
t.CW=!1
t.a4()
return!0},
a4(){var t=this
t.f=A.cc()
t.r=B.b
t.w=B.f
t.y=t.x=0
t.z=!1
t.Q=A.d([],u.t)
t.as=B.e
t.at=1
t.ch=t.ax=null
B.a.D(t.db)
B.a.D(t.cx)
B.a.D(t.cy)},
aU(){var t=this,s=!1
if(!t.CW)if(!t.gM()){s=t.w
s=s===B.f||s===B.h}if(!s)return!1
if(t.w===B.f)return t.am(t.z||t.x===0?B.b:B.c)
s=t.d.a
t.x=s.N(6)+1
t.y=s.N(6)+1
B.a.l(t.cx,B.q)
t.ac()
return!0},
am(a){var t,s,r=this
if(r.CW||r.w!==B.f)return!1
if(r.z){r.y=r.x=0
r.z=!1}t=a===B.b
if((t?r.x:r.y)!==0)return!1
s=r.d.a
if(t)r.x=s.N(6)+1
else r.y=s.N(6)+1
B.a.l(r.cx,B.q)
t=r.x
if(t===0||r.y===0)return!0
s=r.y
if(t===s)return r.z=!0
r.r=t>s?B.b:B.c
r.ac()
return!0},
ac(){var t=this,s=t.x,r=t.y,q=u.t
t.Q=s===r?A.d([s,s,s,s],q):A.d([s,r],q)
t.w=B.i
B.a.D(t.db)
t.O()},
aP(){var t=this,s=!1
if(!t.CW)if(t.c)if(!t.gM())if(t.w===B.h)if(t.at<64){s=t.ax
s=s==null||s===t.r}if(!s)return!1
t.w=B.o
B.a.l(t.cx,B.A)
return!0},
aT(a){var t=this
if(t.CW||t.w!==B.o)return!1
if(a){t.at*=2
t.ax=t.r===B.b?B.c:B.b
t.w=B.h
return!0}t.a_(t.r,B.m,!0)
return!0},
aQ(a){var t,s,r,q=this,p=q.f.aH(),o=A.j(q.Q,u.S)
B.a.l(q.db,new A.aF(p,o))
t=q.r
q.f.Y(t,a)
B.a.a2(q.Q,a.c)
p=a.a
o=q.f
if(p===-1){p=o.b
o=t.a
if(!(o<p.length))return A.a(p,o)
o=p[o]
p=o}else p=o.v(p,t)
o=a.b
s=q.f
if(o===-2){o=s.c
s=t.a
if(!(s<o.length))return A.a(o,s)
s=o[s]
o=s}else o=s.v(o,t)
s=q.f
r=t===B.b?B.c:B.b
s=s.b
r=r.a
if(!(r<s.length))return A.a(s,r)
B.a.l(q.cy,new A.b0(t,a,p,o,s[r]))
p=a.d?B.y:B.x
B.a.l(q.cx,p)
p=q.f
o=p.c
s=t.a
if(!(s<o.length))return A.a(o,s)
if(o[s]===15){q.a_(t,p.aX(t),!1)
return!0}q.O()
return!1},
aR(a,b,c){var t,s,r,q,p=this
if(p.CW||p.w!==B.i)return!1
for(t=p.as,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===a&&q.b===b&&q.c===c){p.aQ(q)
return!0}}return!1},
aW(){var t,s,r=this
if(!(!r.CW&&r.w===B.i&&r.db.length!==0))return!1
t=r.db
if(0>=t.length)return A.a(t,-1)
s=t.pop()
r.f=s.a
r.Q=s.b
B.a.D(r.cy)
r.O()
return!0},
aL(){if(!this.gae())return!1
this.al()
return!0},
al(){var t=this,s=t.f.d
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.a9()}t.r=t.r===B.b?B.c:B.b
t.w=B.h
t.y=t.x=0
t.Q=A.d([],u.t)
t.as=B.e
B.a.D(t.db)},
O(){var t=this
t.as=A.di(t.f,t.r,t.Q)},
a_(a,b,c){var t,s,r=this,q=r.at
q=c?q:q*(b.a+1)
r.ch=new A.aS(a,b,q,c)
t=r.ay
s=a.a
if(!(s<2))return A.a(t,s)
B.a.j(t,s,t[s]+q)
r.w=B.t
r.CW=!0
r.as=B.e
B.a.l(r.cx,B.z)},
an(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.e,a4=u.S,a5=A.j(a2.f.a,a4),a6=A.j(a2.f.b,a4),a7=A.j(a2.f.c,a4),a8=a2.f.d
a8=A.j(a8,A.l(a8).c)
B.a.a3(a8)
t=a2.r
s=a2.w
r=a2.x
q=a2.y
p=a2.z
o=A.j(a2.Q,a4)
n=a2.at
m=a2.ax
m=m==null?null:m.b
l=A.j(a2.ay,a4)
k=a2.CW
j=A.d([],u.M)
for(i=a2.db,h=i.length,g=u.N,f=u.Q,e=0;e<i.length;i.length===h||(0,A.E)(i),++e){d=i[e]
c=d.a
b=A.j(c.a,a4)
a=A.j(c.b,a4)
a0=A.j(c.c,a4)
c=c.d
c=A.j(c,A.l(c).c)
B.a.a3(c)
a1=A.j(d.b,a4)
j.push(A.ae(["points",b,"bar",a,"off",a0,"held",c,"remaining",a1],g,f))}a4=a2.ch
a4=a4==null?null:A.ae(["winner",a4.a.b,"kind",a4.b.b,"points",a4.c,"passed",a4.d],g,u.K)
return A.ae(["matchPoints",a3,"cubeAllowed",a2.c,"points",a5,"bar",a6,"off",a7,"held",a8,"turn",t.b,"stage",s.b,"die1",r,"die2",q,"openingTie",p,"remaining",o,"cubeValue",n,"cubeOwner",m,"scores",l,"gameOver",k,"history",j,"result",a4],g,u.X)},
aN(a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="points",a0="remaining"
u.G.a(a1)
t=new A.bv()
b.e=B.d.B(A.a1(a1.i(0,"matchPoints")))
s=t.$1(a1.i(0,a))
r=t.$1(a1.i(0,"bar"))
q=t.$1(a1.i(0,"off"))
p=r.length
if(0>=p)return A.a(r,0)
o=r[0]
if(1>=p)return A.a(r,1)
p=r[1]
n=q.length
if(0>=n)return A.a(q,0)
m=q[0]
if(1>=n)return A.a(q,1)
b.f=A.cb(p,q[1],o,m)
for(l=0;l<24;++l){p=b.f
if(!(l<s.length))return A.a(s,l)
B.a.j(p.a,l,s[l])}b.f.d.I(0,t.$1(a1.i(0,"held")))
p=u.h
b.r=A.a9(B.k,A.v(a1.i(0,"turn")),p)
b.w=A.a9(B.G,A.v(a1.i(0,"stage")),u.q)
b.x=B.d.B(A.a1(a1.i(0,"die1")))
b.y=B.d.B(A.a1(a1.i(0,"die2")))
b.z=J.S(a1.i(0,"openingTie"),!0)
b.Q=t.$1(a1.i(0,a0))
b.at=B.d.B(A.a1(a1.i(0,"cubeValue")))
k=a1.i(0,"cubeOwner")
b.ax=typeof k=="string"?A.a9(B.k,k,p):null
j=t.$1(a1.i(0,"scores"))
o=b.ay
if(0>=j.length)return A.a(j,0)
B.a.j(o,0,j[0])
if(1>=j.length)return A.a(j,1)
B.a.j(o,1,j[1])
b.CW=J.S(a1.i(0,"gameOver"),!0)
i=a1.i(0,"result")
o=u.f
b.ch=o.b(i)?new A.aS(A.a9(B.k,A.v(i.i(0,"winner")),p),A.a9(B.F,A.v(i.i(0,"kind")),u.c),B.d.B(A.a1(i.i(0,a))),J.S(i.i(0,"passed"),!0)):null
p=b.db
B.a.D(p)
h=a1.i(0,"history")
if(u.j.b(h))for(n=h.length,g=0;g<h.length;h.length===n||(0,A.E)(h),++g){i=h[g]
if(!o.b(i))continue
f=A.cb(0,0,0,0)
e=t.$1(i.i(0,a))
for(m=f.a,l=0;l<24;++l){if(!(l<e.length))return A.a(e,l)
B.a.j(m,l,e[l])}d=t.$1(i.i(0,"bar"))
c=t.$1(i.i(0,"off"))
m=f.b
if(0>=d.length)return A.a(d,0)
B.a.j(m,0,d[0])
if(1>=d.length)return A.a(d,1)
B.a.j(m,1,d[1])
m=f.c
if(0>=c.length)return A.a(c,0)
B.a.j(m,0,c[0])
if(1>=c.length)return A.a(c,1)
B.a.j(m,1,c[1])
f.d.I(0,t.$1(i.i(0,"held")))
B.a.l(p,new A.aF(f,t.$1(i.i(0,a0))))}b.O()}}
A.bv.prototype={
$1(a){var t,s,r=A.d([],u.t)
for(u.j.a(a),t=a.length,s=0;s<a.length;a.length===t||(0,A.E)(a),++s)r.push(B.d.B(A.a1(a[s])))
return r},
$S:2}
A.bx.prototype={
$2(a,b){A.D(a)
A.D(b)
return a>b?a:b},
$S:3}
A.bw.prototype={
$1(a){return u.O.a(a).c===this.a},
$S:4}
A.Y.prototype={
L(){return"Player."+this.b}}
A.bQ.prototype={
$2(a,b){return new A.O(J.am(a),b,u.w)},
$S:5}
A.bN.prototype={
$1(a){var t=A.bO(this.a.i(0,a))
t=t==null?null:B.d.B(t)
return t==null?-99:t},
$S:6}
A.bR.prototype={
$1(a){return A.eC(A.v(a))},
$S:7};(function aliases(){var t=J.N.prototype
t.aq=t.h})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1
t(J,"e6","cl",8)
s(A,"eu","dY",9)})();(function inheritance(){var t=hunkHelpers.inherit,s=hunkHelpers.inheritMany
t(A.b,null)
s(A.b,[A.bU,J.aU,A.ay,J.F,A.i,A.bB,A.k,A.av,A.aD,A.an,A.K,A.bD,A.by,A.q,A.br,A.au,A.y,A.ba,A.bJ,A.ag,A.be,A.a_,A.aN,A.aP,A.bH,A.b8,A.az,A.bF,A.bm,A.O,A.aw,A.ah,A.bb,A.x,A.T,A.bl,A.b0,A.aS,A.aF,A.bu])
s(J.aU,[J.aW,J.ar,J.ad,J.ab,J.U])
s(J.ad,[J.N,J.f])
s(J.N,[J.bz,J.P,J.as])
t(J.aV,A.ay)
t(J.bn,J.f)
s(J.ab,[J.aq,J.aX])
s(A.i,[A.b_,A.aA,A.aY,A.b7,A.b3,A.b9,A.at,A.aK,A.J,A.aB,A.b4,A.aO])
s(A.k,[A.ap,A.aC])
s(A.ap,[A.X,A.W])
s(A.K,[A.aM,A.b6,A.bv,A.bw,A.bN,A.bR])
s(A.aM,[A.bk,A.bt,A.bI,A.bi,A.bj,A.bx,A.bQ])
t(A.ao,A.an)
t(A.ax,A.aA)
s(A.b6,[A.b5,A.a7])
s(A.q,[A.V,A.bc])
t(A.aG,A.b9)
t(A.aE,A.ag)
t(A.Z,A.aE)
t(A.bd,A.X)
t(A.aZ,A.at)
t(A.bo,A.aN)
s(A.aP,[A.bq,A.bp])
t(A.bG,A.bH)
s(A.J,[A.af,A.aT])
s(A.b8,[A.Q,A.B,A.G,A.Y])})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",cR:"double",w:"num",e:"String",aj:"bool",aw:"Null",z:"List",b:"Object",A:"Map",ac:"JSObject"},mangledNames:{},types:["~(b?,b?)","~(h,h)","z<h>(b?)","h(h,h)","aj(x)","O<e,b?>(@,@)","h(e)","e(e)","h(@,@)","@(@)"],arrayRti:Symbol("$ti")}
A.dJ(v.typeUniverse,JSON.parse('{"as":"N","bz":"N","P":"N","aW":{"aj":[],"H":[]},"ar":{"H":[]},"ad":{"ac":[]},"N":{"ac":[]},"f":{"z":["1"],"ac":[],"k":["1"]},"aV":{"ay":[]},"bn":{"f":["1"],"z":["1"],"ac":[],"k":["1"]},"F":{"M":["1"]},"ab":{"w":[],"L":["w"]},"aq":{"h":[],"w":[],"L":["w"],"H":[]},"aX":{"w":[],"L":["w"],"H":[]},"U":{"e":[],"L":["e"],"H":[]},"b_":{"i":[]},"ap":{"k":["1"]},"X":{"k":["1"]},"av":{"M":["1"]},"aC":{"k":["1"],"k.E":"1"},"aD":{"M":["1"]},"an":{"A":["1","2"]},"ao":{"an":["1","2"],"A":["1","2"]},"ax":{"i":[]},"aY":{"i":[]},"b7":{"i":[]},"K":{"aa":[]},"aM":{"aa":[]},"b6":{"aa":[]},"b5":{"aa":[]},"a7":{"aa":[]},"b3":{"i":[]},"V":{"q":["1","2"],"cn":["1","2"],"A":["1","2"],"q.K":"1","q.V":"2"},"W":{"k":["1"],"k.E":"1"},"au":{"M":["1"]},"b9":{"i":[]},"aG":{"i":[]},"Z":{"ag":["1"],"c0":["1"],"k":["1"]},"a_":{"M":["1"]},"q":{"A":["1","2"]},"ag":{"c0":["1"],"k":["1"]},"aE":{"ag":["1"],"c0":["1"],"k":["1"]},"bc":{"q":["e","@"],"A":["e","@"],"q.K":"e","q.V":"@"},"bd":{"X":["e"],"k":["e"],"k.E":"e","X.E":"e"},"at":{"i":[]},"aZ":{"i":[]},"h":{"w":[],"L":["w"]},"z":{"k":["1"]},"w":{"L":["w"]},"e":{"L":["e"]},"b8":{"aQ":[]},"aK":{"i":[]},"aA":{"i":[]},"J":{"i":[]},"af":{"i":[]},"aT":{"i":[]},"aB":{"i":[]},"b4":{"i":[]},"aO":{"i":[]},"az":{"i":[]},"ah":{"dr":[]},"bb":{"dl":[]},"Q":{"aQ":[]},"B":{"aQ":[]},"G":{"aQ":[]},"Y":{"aQ":[]}}'))
A.dI(v.typeUniverse,JSON.parse('{"ap":1,"aE":1,"aN":2,"aP":2}'))
var u=(function rtii(){var t=A.ak
return{U:t("L<@>"),C:t("i"),Z:t("aa"),W:t("k<@>"),d:t("f<G>"),J:t("f<A<e,b>>"),M:t("f<A<e,z<h>>>"),Y:t("f<x>"),p:t("f<b0>"),s:t("f<e>"),_:t("f<aF>"),b:t("f<@>"),t:t("f<h>"),T:t("ar"),m:t("ac"),g:t("as"),j:t("z<@>"),Q:t("z<h>"),w:t("O<e,b?>"),f:t("A<@,@>"),G:t("A<e,b?>"),O:t("x"),P:t("aw"),K:t("b"),h:t("Y"),a:t("eL"),N:t("e"),R:t("H"),q:t("B"),o:t("P"),V:t("aC<x>"),c:t("Q"),y:t("aj"),e:t("aj(x)"),i:t("cR"),S:t("h"),k:t("ci<aw>?"),z:t("ac?"),l:t("z<@>?"),X:t("b?"),v:t("e?"),L:t("be?"),u:t("aj?"),I:t("cR?"),x:t("h?"),n:t("w?"),H:t("w"),A:t("~(e,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.B=J.aU.prototype
B.a=J.f.prototype
B.j=J.aq.prototype
B.d=J.ab.prototype
B.l=J.U.prototype
B.C=J.ad.prototype
B.v=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.n=new A.bo()
B.J=new A.bB()
B.w=new A.bb()
B.q=new A.G(0,"dice")
B.x=new A.G(1,"move")
B.y=new A.G(2,"hit")
B.z=new A.G(3,"win")
B.A=new A.G(4,"double")
B.D=new A.bp(null)
B.E=new A.bq(null)
B.m=new A.Q(0,"single")
B.u=new A.Q(1,"gammon")
B.p=new A.Q(2,"backgammon")
B.F=t([B.m,B.u,B.p],A.ak("f<Q>"))
B.b=new A.Y(0,"white")
B.c=new A.Y(1,"black")
B.k=t([B.b,B.c],A.ak("f<Y>"))
B.f=new A.B(0,"opening")
B.h=new A.B(1,"preRoll")
B.i=new A.B(2,"moving")
B.o=new A.B(3,"doubleOffer")
B.t=new A.B(4,"gameEnd")
B.G=t([B.f,B.h,B.i,B.o,B.t],A.ak("f<B>"))
B.e=t([],u.Y)
B.H={}
B.r=new A.ao(B.H,[],A.ak("ao<h,h>"))
B.I=A.eJ("b")})();(function staticFields(){$.t=A.d([],A.ak("f<b>"))
$.cr=null
$.cf=null
$.ce=null})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"eK","c8",()=>v.getIsolateTag("_$dart_dartClosure"))
t($,"eX","d5",()=>A.d([new J.aV()],A.ak("f<ay>")))
t($,"eM","cV",()=>A.I(A.bE({
toString:function(){return"$receiver$"}})))
t($,"eN","cW",()=>A.I(A.bE({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"eO","cX",()=>A.I(A.bE(null)))
t($,"eP","cY",()=>A.I(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"eS","d0",()=>A.I(A.bE(void 0)))
t($,"eT","d1",()=>A.I(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"eR","d_",()=>A.I(A.cu(null)))
t($,"eQ","cZ",()=>A.I(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"eV","d3",()=>A.I(A.cu(void 0)))
t($,"eU","d2",()=>A.I(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"eW","d4",()=>A.cS(B.I))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}}()
hunkHelpers.setOrUpdateInterceptorsByTag({})
hunkHelpers.setOrUpdateLeafTags({})})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.eF
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=backgammon_core.js.map
