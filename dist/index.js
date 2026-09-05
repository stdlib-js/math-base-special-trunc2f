"use strict";var a=function(r,e){return function(){try{return e||r((e={exports:{}}).exports,e),e.exports}catch(i){throw (e=0, i)}};};var n=a(function(d,f){
var s=require('@stdlib/math-base-assert-is-nanf/dist'),v=require('@stdlib/math-base-assert-is-infinitef/dist'),q=require('@stdlib/math-base-special-frexpf/dist'),c=require('@stdlib/math-base-special-ldexpf/dist'),t=require('@stdlib/number-float64-base-to-float32/dist');function p(r){var e,i,u;return r=t(r),s(r)||v(r)||r===0?r:(r<0?(r=-r,e=-1):e=1,i=q(r),u=i[1],t(e*c(1,u-1)))}f.exports=p
});var o=n();module.exports=o;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
