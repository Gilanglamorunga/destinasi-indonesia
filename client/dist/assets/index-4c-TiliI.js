var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=c(o(((e,t)=>{(function(n,r){typeof e==`object`&&typeof t==`object`?t.exports=r():typeof define==`function`&&define.amd?define([],r):typeof e==`object`?e.AOS=r():n.AOS=r()})(e,function(){return function(e){function t(r){if(n[r])return n[r].exports;var i=n[r]={exports:{},id:r,loaded:!1};return e[r].call(i.exports,i,i.exports,t),i.loaded=!0,i.exports}var n={};return t.m=e,t.c=n,t.p=`dist/`,t(0)}([function(e,t,n){function r(e){return e&&e.__esModule?e:{default:e}}var i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},a=r((r(n(1)),n(6))),o=r(n(7)),s=r(n(8)),c=r(n(9)),l=r(n(10)),u=r(n(11)),d=r(n(14)),f=[],p=!1,m={offset:120,delay:0,easing:`ease`,duration:400,disable:!1,once:!1,startEvent:`DOMContentLoaded`,throttleDelay:99,debounceDelay:50,disableMutationObserver:!1},h=function(){if(arguments.length>0&&arguments[0]!==void 0&&arguments[0]&&(p=!0),p)return f=(0,u.default)(f,m),(0,l.default)(f,m.once),f},g=function(){f=(0,d.default)(),h()},_=function(){f.forEach(function(e,t){e.node.removeAttribute(`data-aos`),e.node.removeAttribute(`data-aos-easing`),e.node.removeAttribute(`data-aos-duration`),e.node.removeAttribute(`data-aos-delay`)})},v=function(e){return e===!0||e===`mobile`&&c.default.mobile()||e===`phone`&&c.default.phone()||e===`tablet`&&c.default.tablet()||typeof e==`function`&&e()===!0};e.exports={init:function(e){m=i(m,e),f=(0,d.default)();var t=document.all&&!window.atob;return v(m.disable)||t?_():(m.disableMutationObserver||s.default.isSupported()||(console.info(`
      aos: MutationObserver is not supported on this browser,
      code mutations observing has been disabled.
      You may have to call "refreshHard()" by yourself.
    `),m.disableMutationObserver=!0),document.querySelector(`body`).setAttribute(`data-aos-easing`,m.easing),document.querySelector(`body`).setAttribute(`data-aos-duration`,m.duration),document.querySelector(`body`).setAttribute(`data-aos-delay`,m.delay),m.startEvent===`DOMContentLoaded`&&[`complete`,`interactive`].indexOf(document.readyState)>-1?h(!0):m.startEvent===`load`?window.addEventListener(m.startEvent,function(){h(!0)}):document.addEventListener(m.startEvent,function(){h(!0)}),window.addEventListener(`resize`,(0,o.default)(h,m.debounceDelay,!0)),window.addEventListener(`orientationchange`,(0,o.default)(h,m.debounceDelay,!0)),window.addEventListener(`scroll`,(0,a.default)(function(){(0,l.default)(f,m.once)},m.throttleDelay)),m.disableMutationObserver||s.default.ready(`[data-aos]`,g),f)},refresh:h,refreshHard:g}},function(e,t){},,,,,function(e,t){(function(t){function n(e,t,n){function r(t){var n=h,r=g;return h=g=void 0,w=t,v=e.apply(r,n)}function a(e){return w=e,y=setTimeout(u,t),T?r(e):v}function o(e){var n=e-b,r=e-w,i=t-n;return E?S(i,_-r):i}function c(e){var n=e-b,r=e-w;return b===void 0||n>=t||n<0||E&&r>=_}function u(){var e=C();return c(e)?d(e):void(y=setTimeout(u,o(e)))}function d(e){return y=void 0,D&&h?r(e):(h=g=void 0,v)}function f(){y!==void 0&&clearTimeout(y),w=0,h=b=g=y=void 0}function p(){return y===void 0?v:d(C())}function m(){var e=C(),n=c(e);if(h=arguments,g=this,b=e,n){if(y===void 0)return a(b);if(E)return y=setTimeout(u,t),r(b)}return y===void 0&&(y=setTimeout(u,t)),v}var h,g,_,v,y,b,w=0,T=!1,E=!1,D=!0;if(typeof e!=`function`)throw TypeError(l);return t=s(t)||0,i(n)&&(T=!!n.leading,E=`maxWait`in n,_=E?x(s(n.maxWait)||0,t):_,D=`trailing`in n?!!n.trailing:D),m.cancel=f,m.flush=p,m}function r(e,t,r){var a=!0,o=!0;if(typeof e!=`function`)throw TypeError(l);return i(r)&&(a=`leading`in r?!!r.leading:a,o=`trailing`in r?!!r.trailing:o),n(e,t,{leading:a,maxWait:t,trailing:o})}function i(e){var t=e===void 0?`undefined`:c(e);return!!e&&(t==`object`||t==`function`)}function a(e){return!!e&&(e===void 0?`undefined`:c(e))==`object`}function o(e){return(e===void 0?`undefined`:c(e))==`symbol`||a(e)&&b.call(e)==d}function s(e){if(typeof e==`number`)return e;if(o(e))return u;if(i(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=i(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=e.replace(f,``);var n=m.test(e);return n||h.test(e)?g(e.slice(2),n?2:8):p.test(e)?u:+e}var c=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},l=`Expected a function`,u=NaN,d=`[object Symbol]`,f=/^\s+|\s+$/g,p=/^[-+]0x[0-9a-f]+$/i,m=/^0b[01]+$/i,h=/^0o[0-7]+$/i,g=parseInt,_=(t===void 0?`undefined`:c(t))==`object`&&t&&t.Object===Object&&t,v=(typeof self>`u`?`undefined`:c(self))==`object`&&self&&self.Object===Object&&self,y=_||v||Function(`return this`)(),b=Object.prototype.toString,x=Math.max,S=Math.min,C=function(){return y.Date.now()};e.exports=r}).call(t,function(){return this}())},function(e,t){(function(t){function n(e,t,n){function i(t){var n=h,r=g;return h=g=void 0,w=t,v=e.apply(r,n)}function a(e){return w=e,y=setTimeout(u,t),T?i(e):v}function s(e){var n=e-C,r=e-w,i=t-n;return E?x(i,_-r):i}function l(e){var n=e-C,r=e-w;return C===void 0||n>=t||n<0||E&&r>=_}function u(){var e=S();return l(e)?d(e):void(y=setTimeout(u,s(e)))}function d(e){return y=void 0,D&&h?i(e):(h=g=void 0,v)}function f(){y!==void 0&&clearTimeout(y),w=0,h=C=g=y=void 0}function p(){return y===void 0?v:d(S())}function m(){var e=S(),n=l(e);if(h=arguments,g=this,C=e,n){if(y===void 0)return a(C);if(E)return y=setTimeout(u,t),i(C)}return y===void 0&&(y=setTimeout(u,t)),v}var h,g,_,v,y,C,w=0,T=!1,E=!1,D=!0;if(typeof e!=`function`)throw TypeError(c);return t=o(t)||0,r(n)&&(T=!!n.leading,E=`maxWait`in n,_=E?b(o(n.maxWait)||0,t):_,D=`trailing`in n?!!n.trailing:D),m.cancel=f,m.flush=p,m}function r(e){var t=e===void 0?`undefined`:s(e);return!!e&&(t==`object`||t==`function`)}function i(e){return!!e&&(e===void 0?`undefined`:s(e))==`object`}function a(e){return(e===void 0?`undefined`:s(e))==`symbol`||i(e)&&y.call(e)==u}function o(e){if(typeof e==`number`)return e;if(a(e))return l;if(r(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=r(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=e.replace(d,``);var n=p.test(e);return n||m.test(e)?h(e.slice(2),n?2:8):f.test(e)?l:+e}var s=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},c=`Expected a function`,l=NaN,u=`[object Symbol]`,d=/^\s+|\s+$/g,f=/^[-+]0x[0-9a-f]+$/i,p=/^0b[01]+$/i,m=/^0o[0-7]+$/i,h=parseInt,g=(t===void 0?`undefined`:s(t))==`object`&&t&&t.Object===Object&&t,_=(typeof self>`u`?`undefined`:s(self))==`object`&&self&&self.Object===Object&&self,v=g||_||Function(`return this`)(),y=Object.prototype.toString,b=Math.max,x=Math.min,S=function(){return v.Date.now()};e.exports=n}).call(t,function(){return this}())},function(e,t){function n(e){var t=void 0,r=void 0;for(t=0;t<e.length;t+=1)if(r=e[t],r.dataset&&r.dataset.aos||r.children&&n(r.children))return!0;return!1}function r(){return window.MutationObserver||window.WebKitMutationObserver||window.MozMutationObserver}function i(){return!!r()}function a(e,t){var n=window.document,i=new(r())(o);s=t,i.observe(n.documentElement,{childList:!0,subtree:!0,removedNodes:!0})}function o(e){e&&e.forEach(function(e){var t=Array.prototype.slice.call(e.addedNodes),r=Array.prototype.slice.call(e.removedNodes);if(n(t.concat(r)))return s()})}Object.defineProperty(t,"__esModule",{value:!0});var s=function(){};t.default={isSupported:i,ready:a}},function(e,t){function n(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)}function r(){return navigator.userAgent||navigator.vendor||window.opera||``}Object.defineProperty(t,"__esModule",{value:!0});var i=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),a=/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i,o=/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i,s=/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i,c=/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i;t.default=new(function(){function e(){n(this,e)}return i(e,[{key:`phone`,value:function(){var e=r();return!(!a.test(e)&&!o.test(e.substr(0,4)))}},{key:`mobile`,value:function(){var e=r();return!(!s.test(e)&&!c.test(e.substr(0,4)))}},{key:`tablet`,value:function(){return this.mobile()&&!this.phone()}}]),e}())},function(e,t){Object.defineProperty(t,"__esModule",{value:!0});var n=function(e,t,n){var r=e.node.getAttribute(`data-aos-once`);t>e.position?e.node.classList.add(`aos-animate`):r!==void 0&&(r===`false`||!n&&r!==`true`)&&e.node.classList.remove(`aos-animate`)};t.default=function(e,t){var r=window.pageYOffset,i=window.innerHeight;e.forEach(function(e,a){n(e,i+r,t)})}},function(e,t,n){function r(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(t,"__esModule",{value:!0});var i=r(n(12));t.default=function(e,t){return e.forEach(function(e,n){e.node.classList.add(`aos-init`),e.position=(0,i.default)(e.node,t.offset)}),e}},function(e,t,n){function r(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(t,"__esModule",{value:!0});var i=r(n(13));t.default=function(e,t){var n=0,r=0,a=window.innerHeight,o={offset:e.getAttribute(`data-aos-offset`),anchor:e.getAttribute(`data-aos-anchor`),anchorPlacement:e.getAttribute(`data-aos-anchor-placement`)};switch(o.offset&&!isNaN(o.offset)&&(r=parseInt(o.offset)),o.anchor&&document.querySelectorAll(o.anchor)&&(e=document.querySelectorAll(o.anchor)[0]),n=(0,i.default)(e).top,o.anchorPlacement){case`top-bottom`:break;case`center-bottom`:n+=e.offsetHeight/2;break;case`bottom-bottom`:n+=e.offsetHeight;break;case`top-center`:n+=a/2;break;case`bottom-center`:n+=a/2+e.offsetHeight;break;case`center-center`:n+=a/2+e.offsetHeight/2;break;case`top-top`:n+=a;break;case`bottom-top`:n+=e.offsetHeight+a;break;case`center-top`:n+=e.offsetHeight/2+a}return o.anchorPlacement||o.offset||isNaN(t)||(r=t),n+r}},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){for(var t=0,n=0;e&&!isNaN(e.offsetLeft)&&!isNaN(e.offsetTop);)t+=e.offsetLeft-(e.tagName==`BODY`?0:e.scrollLeft),n+=e.offsetTop-(e.tagName==`BODY`?0:e.scrollTop),e=e.offsetParent;return{top:n,left:t}}},function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){return e||=document.querySelectorAll(`[data-aos]`),Array.prototype.map.call(e,function(e){return{node:e}})}}])})}))(),1),u=()=>`
    <div id="loading-screen" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-logo">
          INDONESIA<span>EXPLORER</span>
        </div>
        <div class="loading-bar-wrapper">
          <div id="loading-bar-fill" class="loading-bar-fill"></div>
        </div>
        <div id="loading-text" class="loading-text">Memuat Keindahan Nusantara... 0%</div>
      </div>
    </div>
  `,d=`ie_auth_token`,f=`ie_user_data`,p={getToken:()=>localStorage.getItem(d),setToken:e=>{e?localStorage.setItem(d,e):localStorage.removeItem(d)},getUser:()=>{let e=localStorage.getItem(f);try{return e?JSON.parse(e):null}catch{return null}},setUser:e=>{e?localStorage.setItem(f,JSON.stringify(e)):localStorage.removeItem(f)},isAuthenticated:()=>!!localStorage.getItem(d),isAdmin:()=>{let e=p.getUser();return e&&e.role===`admin`},logout:()=>{localStorage.removeItem(d),localStorage.removeItem(f)}};function m(){let e=p.isAdmin();return`
    <header class="navbar" id="navbar">
      <div class="navbar-container">
        <a class="logo" href="#hero" aria-label="Indonesia Explorer Home">
          <span class="logo-text">Indonesia Explorer</span>
        </a>

        <nav class="nav-menu" id="nav-menu" aria-label="Navigasi utama">
          <a href="#hero">Beranda</a>
          <a href="#destination">Destinasi</a>
          <a href="#gallery">Galeri Foto</a>
          <a href="#map">Peta Interaktif</a>
          <a href="#provinces">Provinsi</a>
          <a href="#biodiversity">Satwa Endemik</a>
          <a href="#culture">Budaya</a>
          <a href="#culinary">Kuliner</a>
          <a href="#timeline">Sejarah</a>
          
          <div class="mobile-nav-action">
            <button class="nav-admin-btn" id="open-admin-trigger-mobile">
              <span>${e?`📊 Admin Dashboard`:`🔑 Admin Login`}</span>
            </button>
          </div>
        </nav>

        <div class="nav-actions">
          <button class="nav-admin-btn" id="open-admin-trigger">
            <span>${e?`📊 Admin Dashboard`:`🔑 Admin Login`}</span>
          </button>

          <button class="nav-toggle" id="nav-toggle" aria-label="Buka menu navigasi" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `}function h(){return`
    <section class="hero" id="hero">
      <video
        class="hero-video"
        autoplay
        muted
        loop
        playsinline>
        <source src="/videos/hero.mp4" type="video/mp4">
      </video>

      <div class="hero-overlay"></div>

      <div class="container hero-content">
        <span class="hero-subtitle">
          🌏 Wonderful Indonesia
        </span>

        <h1>
          Explorer <br> Indonesia
        </h1>

        <p>
          Jelajahi destinasi wisata, budaya, kuliner,
          dan keindahan alam Indonesia.
        </p>

        <div class="hero-buttons">
          <button class="btn-primary" data-scroll-target="#destination">
            Mulai Menjelajah
          </button>

          <a class="btn-secondary" href="#destination">
            Lihat Destinasi
          </a>
        </div>
      </div>

      <button class="scroll-indicator" aria-label="Scroll ke section berikutnya">
        <span></span>
      </button>
    </section>
  `}var g=`/assets/raja-ampat-CYNUXYjv.jpg`,_=`/assets/bromo-csO7a4YL.jpg`,v=`/assets/bali-DKuWDg8k.jpg`,y=`/assets/labuan-bajo-BR2P_7vf.jpg`,b=`/assets/danau-toba-ocfhDXcP.jpg`,x=`/assets/borobudur-918j2NNY.jpg`,S=[`Semua`,`Pantai`,`Gunung`,`Danau`,`Pulau`,`Sejarah`],C=[{id:1,title:`Raja Ampat`,location:`Papua Barat Daya`,rating:4.9,category:`Pantai`,image:g,description:`Surga bawah laut Indonesia dengan keanekaragaman hayati laut terbaik di dunia.`,overview:`Raja Ampat adalah gugusan kepulauan yang memiliki lebih dari 1.500 pulau kecil, betung, dan gosong karang yang mengelilingi empat pulau utama. Wilayah ini menampung 75% spesies karang keras dunia.`,bestTime:`Oktober – April`,budget:`Rp 8.000.000 - Rp 25.000.000`,activities:[`Diving & Snorkeling di Misool`,`Trekking Puncak Wayag & Piaynemo`,`Birdwatching Burung Cenderawasih`,`Jelajah Goa Keramat & Danau Ubur-ubur`],culinary:[`Papeda & Ikan Kuah Kuning`,`Udang Selingkuh`,`Kue Lontar`],transport:`Penerbangan ke Sorong (SOQ) ➔ Kapal Cepat ke Waisai ➔ Speedboat Lokal.`,highlights:[`75% Jenis Karang Dunia`,`Wayag Icon Pinnacle`,`Air Laut Bening 5 Tingkat Warna`]},{id:2,title:`Gunung Bromo`,location:`Jawa Timur`,rating:4.8,category:`Gunung`,image:_,description:`Gunung berapi aktif dengan panorama matahari terbit yang menjadi ikon wisata Indonesia.`,overview:`Gunung Bromo berada di dalam kawasan Taman Nasional Bromo Tengger Semeru. Terkenal dengan lautan pasir berbisik seluas 10 km² dan fenomena Golden Sunrise yang magis.`,bestTime:`Mei – September (Musim Kemarau)`,budget:`Rp 1.500.000 - Rp 4.000.000`,activities:[`Sunrise Watching di Penanjakan 1`,`Trekking Kawah Bromo Active Rim`,`Jeep Tour Pasir Berbisik & Bukit Teletubbies`,`Upacara Kasada Masyarakat Tengger`],culinary:[`Nasi Goreng Rawon Bromo`,`Bakso Malang Karapitan`,`Wedang Ronde Tengger`],transport:`Kereta / Penerbangan ke Surabaya/Malang ➔ Transport Darat Probolinggo/Pasuruan ➔ Jeep 4x4.`,highlights:[`Golden Sunrise Penanjakan`,`Lautan Pasir Berbisik`,`Kawah Aktif Mempesona`]},{id:3,title:`Pulau Bali`,location:`Bali`,rating:4.9,category:`Pulau`,image:v,description:`Pulau Dewata yang terkenal dengan budaya, pantai, dan keindahan alamnya.`,overview:`Bali memadukan panorama pantai kelas dunia, sawah bertingkat Ubud yang asri, serta kekayaan ritus spiritual budaya Hindu yang tetap lestari dari generasi ke generasi.`,bestTime:`April – Oktober`,budget:`Rp 3.000.000 - Rp 15.000.000`,activities:[`Sunset di Pura Uluwatu & Pertunjukan Kecak`,`Surfing di Canggu & Uluwatu`,`Trekking Sawah Tegallalang Ubud`,`Diving di Nusa Penida & Manta Point`],culinary:[`Ayam Betutu Gilimanuk`,`Sate Lilit Ikan`,`Nasi Campur Bali & Sambal Matah`],transport:`Penerbangan langsung ke Bandara Internasional I Gusti Ngurah Rai (DPS).`,highlights:[`Warisan Budaya Tri Hita Karana`,`Spot Surf World Class`,`Kehidupan Malam & Resort Mewah`]},{id:4,title:`Labuan Bajo`,location:`Nusa Tenggara Timur`,rating:4.9,category:`Pantai`,image:y,description:`Gerbang menuju Taman Nasional Komodo dengan panorama laut yang memukau.`,overview:`Labuan Bajo adalah pelabuhan pintu masuk utama menuju habitat asli kadal terbesar di bumi, Komodo. Menawarkan pengalaman menginap di kapal Phinisi (Liveaboard) mengelilingi gugusan pulau eksotis.`,bestTime:`April – Desember`,budget:`Rp 5.000.000 - Rp 18.000.000`,activities:[`Trekking Bukit Pulau Padar`,`Melihat Komodo di Pulau Rinca/Komodo`,`Berenang di Pink Beach`,`Snorkeling bersama Pari Manta di Manta Point`],culinary:[`Ikan Kuah Asam Bajo`,`Kerapu Bakar Sambal Dabu-dabu`,`Kopi Flores Bajawa`],transport:`Penerbangan ke Bandara Komodo (LBJ) ➔ Sewa Kapal Phinisi / Speedboat.`,highlights:[`Habitat Komodo Asli`,`Pasir Merah Muda (Pink Beach)`,`Pengalaman Sailing Phinisi`]},{id:5,title:`Danau Toba`,location:`Sumatera Utara`,rating:4.8,category:`Danau`,image:b,description:`Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.`,overview:`Terbentuk dari letusan supervulkanik dahsyat 74.000 tahun lalu, Danau Toba memiliki panjang 100 km dan lebar 30 km. Di tengahnya berdiri Pulau Samosir yang menjadi pusat budaya Batak.`,bestTime:`Mei – September`,budget:`Rp 2.500.000 - Rp 7.000.000`,activities:[`Keliling Pulau Samosir dengan Sepeda / Motor`,`Mengunjungi Desa Adat Tomok & Batu Parsidangan`,`Panorama Bukit Holbung (Bukit Teletubbies)`,`Menikmati Air Terjun Sipiso-piso`],culinary:[`Arsik Ikan Mas`,`Mie Gomak Kuah Santan`,`Kopi Lintong & Sidikalang`],transport:`Penerbangan ke Bandara Silangit (DTB) / Kualanamu (KNO) Medan ➔ Bus / Travel ke Parapat.`,highlights:[`Danau Supervolcano Terbesar World`,`Kebudayaan Batak yang Otentik`,`Lansekap Perbukitan Hijau`]},{id:6,title:`Candi Borobudur`,location:`Jawa Tengah`,rating:4.9,category:`Sejarah`,image:x,description:`Candi Buddha terbesar di dunia dan salah satu Warisan Dunia UNESCO.`,overview:`Didirikan pada abad ke-8 oleh Dinasti Syailendra, Borobudur dihiasi oleh 2.672 panel relief dan 504 patung Buddha. Monumen ini merupakan mahakarya arsitektur relief batu kuno.`,bestTime:`Sepanjang Tahun (Pagi Hari)`,budget:`Rp 1.000.000 - Rp 3.500.000`,activities:[`Nikmati Sunrise di Punthuk Setumbu`,`Naik ke Struktur Candi Borobudur dengan Pemandu`,`Keliling Desa Wisata Wanurejo dengan VW Safari`,`Membatik & Kerajinan Gerabah Karangrejo`],culinary:[`Mangut Beong Borobudur`,`Kupat Tahu Magelang`,`Es Semanggi`],transport:`Penerbangan / Kereta ke Yogyakarta (YIA / Lempuyangan / Tugu) ➔ Transportasi Darat 1 Jam.`,highlights:[`Warisan Dunia UNESCO`,`Candi Buddha Terbesar di Dunia`,`Mahakarya Relief Batu Abad ke-8`]}];function w(){return`
    <section class="destination" id="destination">
      <div class="container">
        
        <!-- Header -->
        <div class="section-header" data-aos="fade-up">
          <span class="section-tag">
             Popular Destinations
          </span>
          <h2>
            Jelajahi Surga Wisata Indonesia
          </h2>
          <p>
            Temukan destinasi terbaik dengan panorama alam, budaya, dan pengalaman tak terlupakan dari Sabang sampai Merauke.
          </p>
        </div>

        <!-- Realtime Search Bar (Phase 11) & Category Filter (Phase 12) -->
        <div class="destination-controls" data-aos="fade-up" data-aos-delay="100">
          
          <!-- Search Box -->
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input 
              type="text" 
              id="destination-search-input" 
              placeholder="Cari destinasi (misal: Komodo, Bromo, Bali)..."
              autocomplete="off"
            />
            <button id="search-clear-btn" class="search-clear-btn hidden" title="Hapus pencarian">✕</button>
          </div>

          <!-- Filter Pills -->
          <div class="filter-pills" id="category-filter-pills">
            ${S.map((e,t)=>`
                <button 
                  class="filter-pill ${t===0?`active`:``}" 
                  data-category="${e}"
                >
                  ${e}
                </button>
              `).join(``)}
          </div>

        </div>

<!-- Search Status Bar -->
        <div class="search-status-bar" id="search-status-bar">
          <span id="results-count-text">Menampilkan <strong>0</strong> destinasi populer</span>
        </div>

        <!-- Destination Grid (diisi via JS) -->
        <div class="destination-grid" id="destination-grid">
          <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
            <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
            <p>Memuat destinasi...</p>
          </div>
        </div>

        <!-- Empty State -->
        <div class="destination-empty-state hidden" id="destination-empty-state">
          <div class="empty-icon">🏝️</div>
          <h3>Destinasi tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori "Semua" untuk melihat destinasi menarik lainnya.</p>
          <button class="reset-filter-btn" id="reset-filter-btn">Reset Filter & Pencarian</button>
        </div>

      </div>

    </section>
  `}var T=()=>`
    <div id="destination-modal-overlay" class="modal-overlay">
      <div class="modal-container">
        <button id="close-modal-btn" class="modal-close-btn">&times;</button>
        <div id="modal-content-body" class="modal-content">
          <!-- Dynamic Content Injected via JS -->
        </div>
      </div>
    </div>
  `,E=`/assets/pulau%20sematera-PJcp5_tS.jpg`,D=`/assets/pulau%20jawa-DMehMD48.jpg`,O=`/assets/pulau%20kalimantan-CRO3wwxE.jpg`,k=`/assets/pulau%20sulawesi-Cw0fWkYF.jpg`,A=`/assets/pulau%20bali-KUikH_VL.jpg`,j=`/assets/pulau%20maluku-5IROBk6H.jpg`,M=`/assets/pulau%20papua-BM5vv_ls.jpg`,N=[{id:`sumatra`,name:`Pulau Sumatera`,tagline:`Zamrud Khatulistiwa & Hutan Hujan Tropis`,rating:4.9,image:E,area:`473.481 km²`,provinces:10,population:`58.6 Juta`,description:`Pulau terbarat di Indonesia yang terkenal dengan keanekaragaman hayati megah, danau vulkanik super Toba, serta kekayaan budaya Batak, Minang, hingga Melayu.`,highlights:[`Danau Toba & Pulau Samosir`,`Taman Nasional Gunung Leuser`,`Ngarai Sianok & Jam Gadang`,`Benteng Marlborough Bengkulu`],destinations:[{name:`Danau Toba`,category:`Danau`,location:`Sumatera Utara`},{name:`Bukit Lawang`,category:`Alam`,location:`Sumatera Utara`},{name:`Jam Gadang`,category:`Sejarah`,location:`Sumatera Barat`},{name:`Pulau Weh`,category:`Bahari`,location:`Aceh`}]},{id:`jawa`,name:`Pulau Jawa`,tagline:`Pusat Peradaban, Budaya & Gunung Berapi Megah`,rating:4.8,image:D,area:`128.297 km²`,provinces:6,population:`154.3 Juta`,description:`Jantung ekonomi dan sejarah Indonesia. Menyimpan mahakarya UNESCO seperti Candi Borobudur, fenomena api biru Kawah Ijen, hingga pesona Gunung Bromo.`,highlights:[`Candi Borobudur & Prambanan`,`Kawasan Bromo Tengger Semeru`,`Fenomena Blue Fire Kawah Ijen`,`Keraton Yogyakarta`],destinations:[{name:`Candi Borobudur`,category:`Sejarah`,location:`Jawa Tengah`},{name:`Gunung Bromo`,category:`Gunung`,location:`Jawa Timur`},{name:`Kawah Ijen`,category:`Gunung`,location:`Jawa Timur`},{name:`Dieng Plateau`,category:`Alam`,location:`Jawa Tengah`}]},{id:`kalimantan`,name:`Pulau Kalimantan`,tagline:`Paru-Paru Dunia & Kepulauan Eksotis`,rating:4.9,image:O,area:`539.460 km²`,provinces:5,population:`16.6 Juta`,description:`Pulau terbesar di Indonesia yang ditutupi hutan hujan tropis purba, habitat asli Orangutan, dan kepulauan karang menawan di Derawan.`,highlights:[`Kepulauan Derawan & Kakaban`,`Taman Nasional Tanjung Puting`,`Pasar Terapung Lok Baintan`,`Ibu Kota Nusantara (IKN)`],destinations:[{name:`Pulau Derawan`,category:`Bahari`,location:`Kalimantan Timur`},{name:`Tanjung Puting`,category:`Konservasi`,location:`Kalimantan Tengah`},{name:`Danau Ubur-ubur Kakaban`,category:`Bahari`,location:`Kalimantan Timur`},{name:`Pasar Terapung`,category:`Budaya`,location:`Kalimantan Selatan`}]},{id:`sulawesi`,name:`Pulau Sulawesi`,tagline:`Surga Diver World-Class & Tradisi Toraja`,rating:4.9,image:k,area:`180.680 km²`,provinces:6,population:`20.2 Juta`,description:`Pulau berbentuk huruf K yang unik, menyajikan keindahan bawah laut kelas dunia Wakatobi & Bunaken serta upacara adat kuno Rambu Solo di Tana Toraja.`,highlights:[`Taman Nasional Bunaken`,`Kepulauan Wakatobi`,`Desa Adat Tana Toraja`,`Pantai Bira Bulukumba`],destinations:[{name:`Wakatobi`,category:`Bahari`,location:`Sulawesi Tenggara`},{name:`Tana Toraja`,category:`Budaya`,location:`Sulawesi Selatan`},{name:`Bunaken`,category:`Diving`,location:`Sulawesi Utara`},{name:`Togean Islands`,category:`Bahari`,location:`Sulawesi Tengah`}]},{id:`bali`,name:`Bali & Nusa Tenggara`,tagline:`Pulau Dewata & Habitat Asli Komodo`,rating:5,image:A,area:`73.070 km²`,provinces:3,population:`15.0 Juta`,description:`Destinasi pariwisata paling ternama di dunia. Gabungan keindahan budaya Hindu Bali, pantai pasir merah muda Pink Beach, dan kadal purba Komodo.`,highlights:[`Pulau Komodo & Pink Beach`,`Ubud & Pura Uluwatu`,`Gunung Rinjani Lombok`,`Danau Kelimutu Tiga Warna`],destinations:[{name:`Pulau Bali`,category:`Pulau`,location:`Bali`},{name:`Labuan Bajo`,category:`Bahari`,location:`NTT`},{name:`Gunung Rinjani`,category:`Gunung`,location:`NTB`},{name:`Danau Kelimutu`,category:`Danau`,location:`NTT`}]},{id:`maluku`,name:`Kepulauan Maluku`,tagline:`Kepulauan Rempah & Pantai Sebening Kristal`,rating:4.8,image:j,area:`78.896 km²`,provinces:2,population:`3.1 Juta`,description:`Dikenal sejarah sebagai 'The Spice Islands'. Kepulauan ini menawarkan pulau-pulau eksotis dengan laut biru tenang seperti Pantai Ora dan Banda Neira.`,highlights:[`Banda Neira & Benteng Belgica`,`Pantai Ora Seram`,`Kepulauan Kei Pasir Halus`,`Pulau Morotai PD II`],destinations:[{name:`Banda Neira`,category:`Sejarah`,location:`Maluku`},{name:`Pantai Ora`,category:`Bahari`,location:`Maluku`},{name:`Kepulauan Kei`,category:`Bahari`,location:`Maluku`},{name:`Pulau Morotai`,category:`Bahari`,location:`Maluku Utara`}]},{id:`papua`,name:`Pulau Papua`,tagline:`Cenderawasih & Mahakarya Karst Raja Ampat`,rating:5,image:M,area:`418.707 km²`,provinces:6,population:`5.4 Juta`,description:`Ujung timur Indonesia yang memukau. Menyimpan gugusan pulau karst ikonik Wayag di Raja Ampat, Lembah Baliem, hingga puncak bersalju Carstensz.`,highlights:[`Gugusan Karst Raja Ampat`,`Burung Cenderawasih`,`Puncak Carstensz Pyramid`,`Lembah Baliem Jayawijaya`],destinations:[{name:`Raja Ampat`,category:`Bahari`,location:`Papua Barat Daya`},{name:`Lembah Baliem`,category:`Budaya`,location:`Papua Pegunungan`},{name:`Danau Sentani`,category:`Danau`,location:`Papua`},{name:`Teluk Cenderawasih`,category:`Diving`,location:`Papua Tengah`}]}],ee=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created for MapSVG plugin: http://mapsvg.com -->
<svg
   xmlns:mapsvg="http://mapsvg.com"
   xmlns:dc="http://purl.org/dc/elements/1.1/"
   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
   xmlns:svg="http://www.w3.org/2000/svg"
   xmlns="http://www.w3.org/2000/svg"
   mapsvg:geoViewBox="95.220250 7.356505 141.009728 -10.946766"
   width="792.54596"
   height="316.66394">
 
  <path
     d="m 36.70571,92.057885 -0.17,0.1 -0.71,-1.09 -1.25,-1.34 -0.98,-0.46 -0.59,-0.1 -0.24,-0.15 0.11,-0.15 0.99,-0.2 2.06,0.13 0.69,1.08 0.34,0.98 -0.01,0.86 -0.24,0.34 z m -27.5499995,-61.11 2.5899995,1.42 0.08,0.66 0.28,0.46 1.01,1 1.79,1.4 0.85,0.35 3.94,0.98 4.04,0.27 1.91,-0.35 2.23,-0.88 0.36,0 0.9,0.48 1.52,-0.36 1.12,0.12 1.41,0.53 0.38,0.33 0.32,0.86 0.62,0.21 0.98,-0.2 3.93,-1.52 0.47,0.02 0.88,0.89 1.09,1.51 2.15,2.26 1.56,1.32 1.21,0.28 0.89,1.77 0.15,1.52 0.41,0.97 0.44,0.59 -0.09,0.93 0.82,-0.1 0.97,0.36 0.64,0.31 2.06,1.58 0.14,1.33 -0.36,0.86 0,0 -0.4,0.14 -0.8,-0.15 -0.77,0.21 -0.06,0.32 -0.27,0.12 -0.56,0.12 -0.38,-0.09 -0.09,0.21 0.3,0.53 -0.03,0.38 -0.41,0.24 0.15,0.47 -0.47,0.68 0.03,0.97 -0.21,0.29 -0.24,1.33 -1.21,0.65 0.06,0.38 -0.15,0.27 -0.56,-0.38 -0.18,0.03 -0.09,0.32 0.41,0.74 -0.12,0.35 -1.48,1.18 -0.44,0.62 0.33,0.82 0.47,0.5 0,0.32 0.27,0.18 -0.03,0.74 0.74,0.35 0.21,0.88 0.56,0.41 -0.33,0.53 0.27,0.56 0.03,0.44 0.65,0.44 0.27,-0.12 0.38,0.71 -0.24,0.79 -2.37,0.65 0.09,0.18 0.59,0.12 0.5,0.5 0.06,0.74 0.62,0.65 -0.09,0.97 -0.62,-0.06 -0.18,0.12 0.21,0.26 -0.03,0.53 0.27,0.88 0,1.06 0.92,0.24 0.59,1.06 0.95,0.12 -0.03,0.26 0.24,0.29 -0.33,0.5 -0.06,0.38 0.15,0.65 0.5,0.5 0.03,0.26 -0.62,0.21 -0.24,1.41 0.18,1 0.41,0.56 -0.06,0.71 0.83,0.35 0.53,1.62 -0.61,2.79 0,0 -3.51,-1.98 -0.4,0 -0.93,0.46 -2.1,-0.53 -1.65,-2.3 -0.1,-4 -0.32,-2.17 -0.58,-1.78 -0.2,-0.21 -0.8,-0.01 -1.57,-0.62 -0.47,-0.22 -0.66,-0.63 -1.24,-1.73 -0.46,-1.96 -0.47,-0.77 -1.53,-0.52 -1.58,-2.52 -1.23,-2.32 -1.4,-0.78 -0.47,-0.52 -0.3,-1.13 -1.6,-1.12 -2.64,-0.15 -1.33,0.22 -0.68,-0.14 -0.52,-0.3 -1.68,-1.64 -1.86,-2.77 -1.7,-1.81 -0.76,-0.24 -1.31,-1.01 -0.98,-0.44 -1.17,-1.04 -1.96,-2.36 -2.8399995,-2.64 -2.3,-1.88 -1.87,-2.83 -2.41,-4.69 0.34,-0.67 -0.06,-0.3 -1.17000004,-1.87 0.4,-2.12 -0.56,-1.28 0.17,-1.57 0.86000004,0.01 2.17,-1.4 0.4,-0.07 2.87,0.44 2.43,0.76 z"
     title="Aceh"
     id="ID-AC" />
  <path
     d="m 352.56571,278.99789 -0.52,-0.07 -1.06,-0.59 -0.83,-0.67 0.13,-0.37 0.63,-0.57 0.28,-0.08 0.99,0 0.28,0.16 0.62,1.15 -0.01,0.28 -0.51,0.76 z m -19.22,-12.44 0.39,0.18 0.33,0.57 0.33,0.1 0.67,-0.37 3.28,0.94 1.91,0.33 1.74,-0.17 0.67,-0.23 1.67,-1.47 0.92,-0.42 0.34,0.08 4.56,1.7 1.87,1.17 1.27,1.64 1.3,0.7 0.14,0.36 -0.07,0.34 -0.3,0.41 -1.34,1.14 -1.95,0.99 -0.97,0.33 -0.94,0.08 -1.2,0.57 -1,0.94 0.04,0.75 -1.34,0.79 0.53,0.67 0.12,-0.38 0.22,0.71 -0.36,0.51 -1.07,0.3 -0.96,-0.12 -0.19,-0.34 0.8,-0.64 0.61,-0.26 -0.24,-0.45 0.28,-0.63 -0.35,-0.5 -1.4,-1.47 -2.57,-2.24 -0.72,-0.41 -1.6,-0.62 -1.42,-0.27 -2.13,0.12 -2.43,-3.08 -0.27,-1.87 0.13,-0.43 0.7,-0.05 z"
     title="Bali"
     id="ID-BA" />
  <path
     d="m 202.09571,179.05789 -0.64,0.18 -0.57,-0.17 -1.69,-0.97 0.32,-0.77 1.15,-0.51 1.7,0.73 0.13,0.29 -0.4,1.22 z m 16.28,-8.41 4.36,1.21 3.09,2.51 0.52,1.76 -1.52,2.63 -0.13,1.93 -1.62,0.74 -0.46,1.13 -1.6,0.37 -0.18,-0.29 -0.1,-1.15 -1.72,-1.95 -0.37,0.14 -0.46,0.47 0.34,0.42 -0.07,0.76 -0.39,0.26 -2.95,0.95 -0.56,-0.24 -0.57,-3.51 0.56,-1.65 0.06,-2.3 0.36,-0.43 -0.03,-0.95 0.27,-1.94 0.28,-0.37 0.74,-0.11 1.05,0.07 1.1,-0.46 z m -30.13,-13.12 0.82,1.33 0.49,1.4 -0.01,1.81 0.37,1.93 0.92,2.81 0.51,1.08 0.78,0.99 0.73,0.69 0.5,0.21 3.98,0.73 2.86,1.12 -0.68,0.39 -1.05,1.2 -1.27,3.27 -0.12,0.83 0.13,0.44 0.78,0.46 0.31,-0.07 1.19,0.55 0,1.23 -0.41,0.43 -3.43,0.07 -1.3,-2.08 -2.82,-1.27 -2.34,-0.67 -0.91,-0.45 -1.67,-0.17 -0.41,-0.3 -0.93,-1.55 -0.31,-1.34 0,-0.59 0.65,-1.5 -0.08,-0.89 -0.61,-0.52 -0.74,-0.21 -0.59,-0.74 -0.36,-3.52 -0.15,-0.33 -0.78,-0.56 -4.62,-0.52 -1.11,0.33 -1.27,0.11 -3.55,-0.88 -0.26,-0.85 0.35,-1.31 0.61,-0.45 1.88,-0.68 1.71,-1.18 0.23,-0.36 0.05,-0.46 -0.24,-0.47 -0.9,-0.55 0.16,-0.91 0.83,-0.85 1.07,-0.68 2.1,-0.66 0.49,0.12 0.74,1.75 0.15,1.67 0.92,0.74 1.24,0.29 0.49,-0.04 -1.74,-4.21 0.61,-0.32 2.47,-0.67 0.41,0.09 2.01,1.36 0.29,0.42 -0.27,0.83 0.14,0.57 0.96,1.56 z"
     title="Bangka Belitung"
     id="ID-BB" />
  <path
     d="m 118.54571,174.60789 0.21,0.59 0.85,0.54 0.14,0.71 0.88,0.53 0.13,0.28 0.44,0.15 0.3,1.19 0.4,0.64 0.62,0.14 0.47,0.44 1.15,-0.4 0.97,0.22 0.63,0.58 0.29,0.74 -0.11,1.22 0.23,0.15 -0.2,0.5 1.67,1.52 0.63,0.1 0.25,0.25 0.79,-0.56 0.86,-0.03 0.9,-0.56 0.25,0.11 0.03,0.34 0.29,0.47 0.27,-0.12 0.56,0.26 0.56,-0.25 -0.16,0.11 0.07,0.56 0.21,0.2 0.82,-0.32 0.79,0.09 0.21,0.45 -0.18,0.35 0.04,0.83 -0.15,0.93 -0.03,0.14 -0.33,0.09 -0.32,0.72 -0.72,0.74 -0.17,-0.05 -0.36,-0.64 -0.53,-0.56 -0.53,-0.3 -0.16,0.04 -0.07,1.45 -0.49,0.31 -0.63,0.76 -0.12,1.14 -1.33,0.47 -0.23,0.36 -0.47,0.18 0.67,0.2 0.4,0.4 0.17,0.4 0.89,0.51 0.85,1.08 0.68,0.39 0.76,0.2 0.61,-0.29 0.4,0.16 0.26,0.51 0.21,0.12 1.26,0.06 0.94,-0.14 0.29,0.24 0.4,0.05 0.5,1.37 0.46,0.67 0.01,1.63 1.91,0.31 0.49,0.56 0.73,0.44 0.73,0.01 0.57,0.21 0.4,-0.09 0.34,0.61 0.55,0.3 0.98,-0.36 0.56,0.18 0.31,0.65 0.01,0.57 -0.57,0.54 -0.26,0.52 1.09,1.04 -0.71,0.62 0.78,0.04 0.64,0.5 0.3,0.42 0.18,0.88 -0.39,0.49 0.36,-0.09 0.62,0.29 0.4,0.02 0.36,0.6 -0.08,0.33 0,0 -0.08,0.05 0,0 -0.11,0.11 -0.81,-0.05 -0.13,0.51 -0.51,0.4 -0.43,0.08 -0.57,0.53 -0.32,0.06 -0.18,0.53 0,0 -0.8,-0.1 -0.53,-0.57 -0.47,-0.23 -0.85,-0.2 -0.3,0.2 -0.31,-0.13 -0.07,-0.24 0.22,-0.16 -0.26,-0.39 -0.51,-0.38 -0.32,0.02 -0.28,0.25 -0.4,-0.31 -0.05,-0.18 0.24,-0.34 -1.59,-1.74 -3.14,-2.08 -2.64,-0.97 0.06,-0.25 -0.6,-0.82 -0.99,-0.72 -0.14,-0.34 -3.57,-2.69 -0.77,-0.73 -4.55,-3.28 -0.18,-0.22 0.03,-1.06 0.42,-0.11 0.04,-0.27 -0.87,-1.73 -0.26,-1.61 -2.22,-1.8 -2.02,-1.22 -1.24,-0.49 0.06,-0.32 -5.58,-4.03 -1.47,-1.88 0.09,-0.24 -0.22,-0.51 -0.37,-0.26 -0.19,-0.73 -0.33,-0.22 -1.2,-1.78 -1.2,-2.9 -3.21,-1.8 -1.13,-1.59 -0.85,-0.8 0,0 1.61,-1.11 0.42,-0.44 1.09,-0.44 0.74,-0.56 0.8,-0.97 0,0 0.01,-0.02 0,0 4.71,2.96 -0.33,1.97 0.17,0.12 0.28,-0.48 0.44,-0.08 0.29,0.2 0.56,-0.16 0.12,-0.29 0.37,0.04 0.44,0.69 1.46,1.57 0.4,0.16 0.2,0.36 0.33,0.08 0.48,0.48 0.69,0.2 1.34,-0.16 0.84,0.52 0.47,0.12 0,0 z"
     title="Bengkulu"
     id="ID-BE" />
  <path
     d="m 199.16571,231.92789 -0.6,0.25 -0.04,1.12 0.61,0.33 -0.02,0.67 0.39,0.08 0.16,0.73 0.44,0.76 0,0 -0.04,0.15 0,0 -0.18,0.61 -2.91,0.02 -0.3,-0.36 -1.02,-0.27 -0.1,0.06 0.3,0.16 0.01,0.25 -0.54,0.04 -0.21,-0.65 -0.33,-0.1 -0.67,0.64 0.44,1.4 -0.25,0.33 -0.62,0.09 -0.11,0.96 0.56,1.24 -0.09,1.73 0.11,0.34 0.16,0 0.44,0.48 0.21,-0.03 0.55,0.66 -0.37,0.25 -0.03,0.27 -0.94,0.44 -0.08,0.71 -0.65,0.69 0.1,0.44 -0.18,0.18 0.16,0.76 0,0 -0.49,0.19 -1.01,0.05 -0.09,-0.28 -0.66,-0.03 -0.06,-0.23 -0.37,-0.1 0.03,-0.43 -0.91,-0.43 -0.55,-0.02 -0.54,-0.39 -0.46,-0.1 -0.7,-0.81 -0.54,-0.23 -1.44,-0.12 -2.94,0.61 -1.5,-0.19 -2.12,0.33 -0.4,0.29 -0.7,-0.19 -0.34,0.12 -0.61,-0.55 -0.31,-0.05 -0.15,0.31 -0.19,0.01 0.07,-0.26 -0.57,-0.38 -1.15,-0.24 -0.32,0.07 -0.2,0.43 -0.33,0.28 -0.41,-0.1 -0.15,-1 -0.21,-0.28 -0.16,0 -0.07,-0.26 0.98,0.07 0.33,-0.45 0.8,-0.58 -0.12,-0.43 0.83,-0.4 0.57,1.27 -0.18,0.05 -0.07,0.23 0.5,0.33 0.32,0.53 0.05,0.44 0.31,0.25 0.21,-0.04 0.52,-0.63 0.14,-0.99 1.05,-0.86 0.07,-0.4 0.36,-0.14 0.32,-0.42 0.22,-0.71 -0.09,-0.8 0.54,-0.94 0.4,-0.31 0.13,0.48 -0.18,0.24 0.41,0.32 0.34,0.06 1.02,-0.21 0.7,-0.96 0.17,-0.58 0.08,-3.08 0.61,-2.25 0.39,-0.24 -0.03,-0.61 0.75,-0.47 0.27,-0.4 0.78,-0.64 0.18,-0.87 -0.27,0.05 0.87,-0.84 0.74,-0.11 0.56,0.65 -0.02,1.29 1.02,0.55 0.26,0.03 0.76,-0.35 0.26,-0.29 0.12,-0.49 0.23,-0.17 0.87,0.29 0.12,0.2 0.29,0.09 0.4,-0.41 0.27,0.26 0.32,0.03 -0.09,0.15 0.23,0.52 0.49,0.26 0.38,-0.07 0.73,0.23 0.73,-0.53 0.49,0.31 0.93,-0.17 0.21,-0.16 0.43,0.25 0.49,-0.15 0.47,0.46 -0.09,0.12 z"
     title="Banten"
     id="ID-BT" />
  <path
     d="m 466.81571,109.57789 0.59,0.2 2.41,-0.05 1.67,0.18 3.41,0.99 0.24,0.35 2.96,1.83 1.11,-0.69 0.85,-1.22 2.55,-0.37 0,0 0.21,0.82 0.54,0.39 0.86,0.23 0.7,0.69 -0.04,0.47 0.27,0.85 0.62,0.54 1.21,0.89 2.03,0.35 0.54,0.58 0.31,0.85 -0.15,1.08 0.07,1.01 -0.81,1.43 -0.28,0.98 0,0 -2.14,0.03 -1.5,-0.4 -1.28,-1.18 -0.81,-1.2 -1.03,-0.89 -0.51,0.38 -1.38,0.14 -8.43,-0.31 -1.82,0 -3.06,0.31 -2.37,-0.05 -0.51,0.13 -0.6,0.52 -1.63,0.32 -1.75,0.06 -1.48,-1.67 -2.93,-0.32 -0.24,0.12 -0.2,0.68 -0.29,0.25 -2.77,0.32 0,0 0.28,-0.5 -0.17,-1.47 -0.69,-0.03 -1.07,-0.34 -0.5,-0.78 -0.57,-0.31 -0.26,-0.43 0.31,-0.17 0.06,-1.07 0.34,-0.34 1.06,-0.38 0.97,0.38 0.52,-0.1 0.02,-0.96 0.35,-0.41 0.89,0.51 1.33,0.05 0.48,-0.41 1.45,-0.01 2.07,-0.95 1.11,-0.3 0.79,-0.61 0.85,-0.14 0.49,0.8 0.49,0.52 0.42,0.17 0.3,-0.27 0.13,-0.65 0.37,0 0.52,-0.6 0.26,0.03 z"
     title="Gorontalo"
     id="ID-GO" />
  <path
     d="m 160.60571,155.64789 -1.28,-0.52 -0.54,0.11 -0.32,0.16 -0.16,0.27 0.1,0.75 -0.32,0.43 -1.02,0.27 -0.97,-0.11 -0.92,0.43 -1.35,0.32 -1.08,-0.27 -0.75,0 -0.5,0.18 -1.01,-0.52 -0.45,-0.08 -0.72,0.36 -0.29,0.52 -1.66,0.08 -2.18,0.81 -1.09,0.96 0,0.81 -0.2,0.76 0.08,0.32 -0.2,0.4 0,1.33 0.56,0.48 -0.69,0.48 -1.09,0.28 -0.08,0.41 0.2,1.56 -0.2,0.21 0.12,0.76 -0.16,0.04 -0.2,-0.36 -0.53,-0.12 -0.36,-0.65 -0.81,-0.44 -0.16,-0.44 -0.65,-0.56 -0.08,-0.77 -0.32,-0.36 -0.49,-0.08 -0.28,0.24 -0.16,0.44 -0.33,0.12 -0.2,0.29 -0.24,0.6 0.69,0.68 0.16,0.73 -1.54,0.6 -1.13,-0.36 -0.08,-0.24 -0.2,-0.04 -0.29,0.52 -1.9,-0.32 -0.72,-0.28 -0.57,0.84 0.61,1 -0.49,0.37 -1.05,1.77 -0.45,0.36 -0.28,0.04 -0.28,-0.16 -0.93,0.76 -0.77,0.32 -0.2,0.2 0,0.32 -0.61,0.65 -0.48,-0.2 -0.41,0.08 -0.6,0.44 -0.09,-0.16 -0.76,0 -0.69,-0.16 -0.57,-0.56 -0.52,-0.29 -0.2,0.2 -0.29,0 -0.85,-0.52 -0.56,0.24 -0.08,0.73 -0.41,0.44 -0.81,0.12 -0.2,0.2 -0.61,0.16 -0.4,0.73 0,0 -0.57,-0.17 0,0 -0.47,-0.12 -0.84,-0.52 -1.34,0.16 -0.69,-0.2 -0.48,-0.48 -0.33,-0.08 -0.2,-0.36 -0.4,-0.16 -1.46,-1.57 -0.44,-0.69 -0.37,-0.04 -0.12,0.29 -0.56,0.16 -0.29,-0.2 -0.44,0.08 -0.28,0.48 -0.17,-0.12 0.33,-1.97 -4.71,-2.96 0,0 0.23,-0.51 0,0 -0.18,-1.65 -0.56,-1.67 -0.39,-0.74 -0.71,-0.32 -0.35,-0.41 -0.15,-0.5 -0.47,-0.5 -0.15,-0.41 -0.21,-3.65 0.18,-0.03 0.5,0.36 0.18,-0.36 0.15,-0.03 0.68,0.71 0.56,-0.35 1.06,0.03 0.54,-0.27 0.56,0.03 0.62,-0.18 0.38,0.36 1.01,-0.27 1.18,-1.79 2.01,-1.23 0.62,-1.12 0,-0.23 -0.41,-0.35 0,-0.21 0.41,-0.47 -0.41,-1.62 0.62,-0.61 0.62,0.03 0.33,-0.24 0.62,-0.15 0.82,-1.02 0.3,-0.86 -0.12,-0.08 -0.35,0.26 -0.53,-0.44 0.11,-0.76 -0.14,-0.12 -0.03,-1 0,0 -0.03,-0.02 0,0 0.6,0.1 0.04,-0.31 0.8,-0.18 0.18,-0.62 0.59,-0.29 0.24,0.21 0.11,-0.35 0.47,-0.27 0.4,0.06 0.45,0.33 0.41,-0.16 0.93,0.45 0.37,-0.33 0.39,0.04 0.41,0.35 0,0.31 0.2,0.14 0.39,-0.04 0.86,-0.49 0.57,-0.04 0.3,0.76 1,0.51 -0.04,0.64 1.22,0.12 0.47,0.76 0.77,0.02 0.8,0.33 0.67,-0.09 0.61,0.42 0.29,-0.05 0.51,-0.61 0.69,-0.08 0.53,-0.86 0.47,-0.44 0.1,-0.36 2.1,-1.5 0.85,-0.97 0.86,-1.35 1.18,0.08 0.85,-0.22 3.61,0.63 0.39,0.31 0.85,-0.47 1.18,-0.11 0,0 0.42,0.43 0.79,0.36 0.89,1.1 0.9,0.73 1,0.42 0.63,0.52 1.1,0.26 0.53,0.37 0.84,-0.37 -0.03,0.11 1.22,-0.26 2.65,0.75 1.91,0.74 2.21,-0.75 0.4,0.07 0.75,1.74 -0.31,1.44 0.25,0.82 0.71,1.17 0.12,1.06 -0.3,1.95 0.44,1.86 z"
     title="Jambi"
     id="ID-JA" />
  <path
     d="m 205.66571,229.26789 0.77,0.8 0.42,0.08 2.2,-0.5 0.91,0.26 0.88,0.94 1.22,2.06 1.61,0.62 1.06,0.13 0.86,0.94 0.42,-0.34 0.22,0.14 0.49,-0.03 1.31,-0.79 0.62,0.02 0.12,0.42 0.61,-0.33 0.15,0.27 -0.28,-0.01 0.08,0.5 1.08,0.38 1.42,0.81 1.61,0.49 1,-0.62 0.42,-0.47 -0.07,-0.38 -0.35,-0.34 0.37,0.06 0.27,0.28 1.34,-0.03 0.63,0.45 0.08,-0.49 0.14,-0.07 0.29,0.4 0.16,0.54 -0.12,0.17 0.28,0.83 1.34,1.5 1.36,0.81 0.15,1.2 -0.09,0.57 0.37,1.85 0.65,1.15 0.59,0.15 0.28,-0.34 0.48,0.26 0.08,0.57 1.17,0.28 0.93,-0.46 0.05,-0.37 -0.31,-0.11 0.23,-0.27 0.47,-0.03 0,0 -0.07,1.47 -0.56,0.85 -0.25,0.11 -0.43,0.58 0.16,0.5 -0.05,0.65 0.65,0.37 -0.04,0.36 -0.27,0.23 0.1,0.31 -0.17,0.37 0.05,0.37 -0.28,0.26 -0.66,0.05 -0.48,0.58 -0.58,0.06 -0.34,-0.31 -0.34,0.01 -0.98,0.48 -0.02,0.57 0.28,0.27 0,0.51 -0.47,0.81 0.09,0.82 0.18,-0.02 0.21,0.24 1.17,-0.09 0.51,0.48 0.11,0.48 0.55,0.59 -0.13,0.46 0.1,0.44 0.3,0.37 0.34,0.94 -0.08,0.52 -0.29,0.44 0.69,0.73 0.49,0.25 0,0 -0.68,0.43 -0.52,-0.3 -0.74,-0.06 -0.47,0.31 -0.04,0.14 0.33,0.35 -0.14,0.13 -0.36,-0.22 -0.13,-0.51 -1.05,-0.04 -0.92,0.21 -0.4,0.39 -0.08,1.12 -0.45,0.32 -0.62,0.24 -1.69,0 -4.47,-0.77 -1.54,-0.52 -1.46,-0.18 -1.04,0.07 -0.18,-0.1 -0.1,-0.47 -0.45,-0.28 -0.49,-0.21 -1.5,-0.16 -0.33,-0.73 -1.22,-0.87 -2.18,-0.79 -0.36,-0.31 -1.31,-0.25 -2.57,-0.19 -2.01,-0.53 -9.47,-0.66 -0.87,-0.25 -0.49,-0.47 -0.86,-0.28 -0.55,0.19 -0.02,-0.35 -0.47,-1.06 0.01,-0.8 0.57,-0.91 0.88,-0.19 -0.24,-0.52 0.1,-0.37 0.49,-0.42 0.45,-0.17 0.63,-0.85 -0.07,-0.91 -0.51,-0.51 -1.23,-0.15 -0.47,0.17 -0.31,0.32 0,0 -0.16,-0.76 0.18,-0.18 -0.1,-0.44 0.65,-0.69 0.08,-0.71 0.94,-0.44 0.03,-0.27 0.37,-0.25 -0.55,-0.66 -0.21,0.03 -0.44,-0.48 -0.16,0 -0.11,-0.34 0.09,-1.73 -0.56,-1.24 0.11,-0.96 0.62,-0.09 0.25,-0.33 -0.44,-1.4 0.67,-0.64 0.33,0.1 0.21,0.65 0.54,-0.04 -0.01,-0.25 -0.3,-0.16 0.1,-0.06 1.02,0.27 0.3,0.36 2.91,-0.02 0.18,-0.61 0,0 0.04,-0.15 0,0 0.52,-0.05 -0.24,0.68 0.12,0.15 0.9,-0.25 0.85,0.49 0.18,-0.05 0.21,-0.95 -0.21,-0.37 -0.05,-0.56 0.63,-0.17 0.41,-0.86 0.06,-1.99 0,0 0.37,-0.06 0.18,-0.25 -0.25,-0.41 0.42,-0.28 -0.16,-0.22 -0.17,0.09 -0.05,-0.34 0.31,-0.26 0.11,-0.66 -0.17,-0.23 -0.29,0.07 0,-0.09 0.6,-0.41 z"
     title="Jawa Barat"
     id="ID-JB" />
  <path
     d="m 313.03571,272.78789 0.65,0.13 0.86,-0.05 0.48,0.3 -0.17,0.37 -1.01,0.24 -0.98,0.05 -0.45,-0.19 0.03,-0.52 0.35,-0.14 0.08,-0.27 0.16,0.08 z m 42.62,-23.22 0.54,0.18 -0.07,0.26 0.23,0.2 0.52,0.06 0.1,0.21 0.26,0 0.17,-0.14 0,-0.37 0.41,-0.18 -0.01,-0.23 0.27,-0.13 -0.27,1.55 -0.3,0.23 -0.79,0.06 -1.3,-0.64 -0.17,-0.33 0.28,-0.44 -0.16,-0.45 0.14,-0.24 0.15,0.4 z m -23.8,1.19 -0.28,0.06 -0.7,-0.19 -0.79,-0.55 -0.32,-0.62 0.23,-0.57 0.85,-0.26 0.49,0.34 0.74,1.51 -0.22,0.28 z m 21.69,-3.62 0.57,0.33 0.16,0.37 -0.55,-0.2 -0.58,0.14 -0.48,-0.18 -0.06,-0.34 -0.28,-0.03 -0.11,-0.27 0.26,-0.33 1.07,0.51 z m -28.43,-1.48 1.76,0.91 0.32,0.77 -0.57,-0.02 -0.36,0.32 -0.53,0.19 -1.23,0.08 -0.34,0.28 -0.45,-0.21 -0.21,0.13 0.6,0.28 0.42,0.47 1.44,0.08 0.23,0.66 -1.6,-0.19 -0.64,-0.47 0.09,-0.32 -0.43,-0.19 -0.57,0.45 -0.13,0.28 -0.04,0.17 0.25,0.11 0.11,0.32 -0.11,0.23 -3.59,-0.43 -0.6,0.38 -0.21,-0.09 -0.58,0.11 -0.42,0.47 -0.42,1.21 -0.68,0.45 -0.21,-0.17 0.13,-0.09 -0.08,-0.17 -0.76,-0.15 -3.13,-0.11 -0.3,0.17 -1.27,0.04 -0.3,-0.49 -0.34,0.06 -0.02,-0.23 0.21,-0.26 -0.34,-0.3 -0.38,0.45 0.17,0.38 0.38,0.34 -0.93,0.09 -3.55,-0.87 -0.49,-0.28 -1.49,-0.09 -0.4,0.25 -0.66,0.02 -0.45,-0.36 0.23,-0.94 -0.28,0 -0.26,-0.68 0.21,-0.47 0.6,0.15 1.23,-1.02 0.6,-0.89 -0.04,-0.34 1.06,-0.38 1.59,-0.02 0.68,-0.15 1.64,0.21 5.59,-0.06 1.19,0.17 3.46,-0.25 1.15,0.06 2.57,-0.38 1.48,0.33 z m 22.26,-0.93 2.21,0.16 0.96,0.33 1.49,0.84 0.24,0.44 -0.44,0.6 -0.43,-0.26 -0.45,0.03 -0.43,-0.43 -1.02,0.16 -0.33,-0.38 -0.41,0.06 -0.1,0.14 -0.5,-0.06 0.07,0.23 0.71,0.33 0.38,0.55 -1.16,0.13 -0.27,-0.38 -0.18,0.01 -0.23,0.13 0.03,0.38 -0.26,0.08 -0.67,-0.64 0.47,-0.54 -0.31,0.1 -0.84,-0.08 -0.14,-0.31 0.18,-0.62 0.5,-0.09 0.24,-0.33 0.01,-0.18 -0.43,-0.23 0.09,-0.1 0.33,-0.16 0.69,0.09 z m -61.39,-1.01 0.5,0.05 0.83,0.41 0.63,0.02 0.93,-0.23 0.7,-0.4 0.44,0.05 1.15,1.9 0.39,0.29 0.91,0.12 0.89,-0.05 1.03,-0.43 0.47,0.12 1.3,-0.25 1.25,0.17 0.25,-0.14 0.53,0.15 0.59,0.45 0.66,0.13 0.37,-0.46 -0.23,-0.29 0.28,-0.18 -0.05,-0.34 0.4,0.34 0.12,-0.07 0.02,0.31 0.28,0.39 0.29,-0.01 0.21,0.28 -0.13,0.27 -0.22,-0.09 -0.02,0.27 0.32,1.01 0.61,0.45 0.09,0.55 -0.38,0.44 -0.15,0.79 0.78,0.71 0.04,0.38 -0.29,0.18 0,0.29 0.27,0.18 0.63,0.04 0.17,-0.39 0.81,-0.09 0.36,0.27 0.39,0.71 0.7,0.56 -0.02,0.5 -0.22,0.26 0.2,0.1 -0.16,1.17 0.06,1.27 -0.37,0.06 0.34,0.6 0.47,0.15 0.14,0.22 -0.14,0.86 0.2,0.05 0.25,0.49 0.79,0.28 0.24,-0.18 0.37,0.41 0.48,0.23 0.4,-0.17 0.45,0.11 0.74,0.84 1.43,0.73 0.71,-0.14 0.67,0.11 0.59,0.7 0.39,-0.22 0.26,0.07 0.51,-0.2 0.38,-0.39 0.59,-0.06 1.65,-0.66 0.83,0.23 0.5,-0.06 1.55,0.44 0.75,-0.42 0.66,0.47 0.23,-0.02 0.5,-0.15 0.43,-0.52 0.58,-0.27 1.26,0.31 1.07,-1.09 0.86,-0.43 0.56,0.39 0.59,1.23 0.16,0.07 1.6,0.12 0.65,-0.31 0.85,0.8 1.55,0.26 0.99,0.6 0.45,0.63 0,0.92 -0.78,0.69 0.2,1.3 -0.01,1.12 -0.42,0.79 -0.09,0.77 -0.31,0.66 0.1,0.74 -0.37,0.79 -0.42,2.22 -0.05,0.58 0.42,0.84 -0.22,0.66 0.23,0.21 0.17,-0.09 0.18,-0.86 -0.09,-0.55 0.12,-0.07 0.2,0.22 -0.02,0.5 0.2,0.52 -0.12,0.57 0.37,0.95 0.48,0.58 0.48,-0.38 0.62,0.6 0.98,0.16 0.59,0.9 -0.25,0.78 -0.34,0.27 -0.7,0.16 -1.63,-0.55 -1.07,0.03 -0.48,-0.12 -0.06,-0.23 0.45,-0.22 0.12,-0.33 -0.16,-0.57 -0.61,-0.62 -1.22,-0.55 -0.54,0.05 -0.15,0.18 0.04,0.47 -0.16,0.1 -1.94,-0.51 -1.06,0.3 -0.26,-0.18 0,-0.46 -0.29,-0.12 -0.27,0.16 -0.03,0.21 -0.61,0.05 -0.23,-0.25 0.37,-0.1 0.02,-0.26 -0.28,-0.33 -0.29,0 -0.32,0.34 -0.58,-0.33 -0.84,-0.14 0.02,-0.41 -0.3,0.34 -0.16,-0.03 0.02,-0.85 -0.2,-0.11 -0.66,0.23 -0.16,0.27 -0.23,0.09 -0.22,-0.11 -0.14,0.13 -0.09,-0.06 0.17,-0.43 -0.13,-0.25 -0.37,0.28 -0.2,-0.17 -0.17,0.12 -0.79,-0.92 -0.43,-0.16 -0.4,0.06 0.06,-0.12 -0.17,-0.12 -0.27,0.15 -0.52,-0.07 -0.78,-0.37 -0.02,-0.41 -0.37,-0.16 -0.6,0.06 -0.6,0.36 -0.65,-1.07 -0.29,-0.25 -0.8,-0.53 -0.93,-0.23 -0.87,-0.06 -2.68,0.45 -1.02,0.6 -0.34,0.61 -0.52,0.42 -3.65,0.5 0.08,0.5 -0.39,0.13 -1.21,-0.63 -1.07,-0.33 -2.01,-0.17 -0.46,-0.28 -0.46,0 -0.83,-0.61 -0.76,-0.22 -0.59,0.31 -0.61,-0.09 -0.57,-0.31 -2.53,-0.09 -0.46,-0.09 -0.28,-0.31 -0.47,-0.2 -0.63,-0.1 -0.1,0.12 0.11,0.22 -0.78,0 -0.71,-0.59 -0.22,-0.02 -0.12,0.25 -0.65,-0.17 -0.05,-0.16 -0.41,0.1 0.09,1.06 -0.31,0.18 -0.33,-0.04 0.11,-0.33 -0.22,-0.39 -0.34,0.01 -0.08,0.16 0.2,0.35 -0.38,0.01 -0.1,0.21 0.39,0.33 0.07,0.24 -0.5,0.13 -0.31,-0.02 -0.16,-0.28 -0.75,-0.08 0.14,-0.2 -0.07,-0.33 -0.22,0 -0.04,0.13 -0.33,-0.09 -0.15,0.18 -0.28,-0.07 -0.02,-0.37 -0.31,-0.07 -0.24,0.46 -1.29,-0.31 -0.17,-0.78 -0.33,-0.2 -0.66,0.37 -2.5,-0.53 -0.52,0.35 -1.24,0.11 -0.83,-0.58 -0.04,-0.34 -0.28,-0.02 -0.08,0.45 -1,0.11 -1.96,-0.65 0,0 -0.12,-0.82 0.25,-0.91 0.7,-0.92 1.26,0.33 0.84,-0.61 0.55,0.31 0.44,-0.7 -0.07,-1.06 0.28,-0.19 -0.04,-0.3 0.18,-0.18 0.64,-0.16 0.07,0.28 0.42,-0.06 0.27,0.33 0.3,-0.09 0.62,-0.68 0.18,-0.7 0.31,-0.24 -0.58,-1.31 0.1,-0.56 -0.96,0.04 -0.83,-0.68 0.1,-0.38 -0.07,-0.77 0.18,-0.62 -0.64,-0.42 -0.19,-0.8 0.03,-0.64 -0.27,-0.33 -0.3,-1.02 0.46,-0.97 -0.06,-0.49 0.15,-0.42 -0.18,-0.12 0.19,-0.71 0.09,-0.13 0.33,0.1 0.4,-0.13 0.09,-0.18 0.21,0.03 0.46,0.56 1.16,0.42 0.74,0.5 1.14,0.27 0.25,0.3 0.4,0.13 0.09,-0.27 -0.3,-0.15 0.16,-0.55 -0.46,0 0.36,-0.89 0.21,-0.21 0.15,0.1 0.22,-0.18 0.1,0.09 0.95,-0.5 0.68,-0.7 0.65,-1.28 -0.06,-0.5 0.21,-0.33 -0.21,-0.9 0.19,-0.45 -0.98,-0.67 0.3,-0.52 0.4,-0.16 0.24,-1.35 0.67,-0.09 0.15,-0.21 -0.04,-0.61 0.16,-0.18 0.18,0.15 0.2,-0.34 0,0 0.39,0.27 0.38,0.03 z m 16.67,-17.98 0.39,0.1 -0.01,0.3 0.27,0.53 -0.18,0.82 -0.76,0.39 -0.63,-0.05 -0.17,-0.14 -0.36,0.17 -0.47,0 -0.29,-0.52 0.27,-0.89 0.32,-0.05 0.07,-0.37 0.35,-0.22 0.29,-0.12 0.39,0.09 0.22,-0.34 0.3,0.3 z"
     title="Jawa Timur"
     id="ID-JI" />
  <path
     d="m 173.98571,239.51789 -0.26,0.49 0.16,0.73 -0.3,0.61 -0.64,0.23 -0.42,0.57 -0.21,-0.28 0.38,-0.45 0.03,-0.4 -0.33,-0.26 0.02,-0.42 -0.28,0.04 -0.54,0.49 -0.05,0.31 -0.26,-0.16 0.28,-0.59 0.99,-0.75 0.52,0.12 0,-0.26 0.49,0.02 0.26,-0.16 0.16,0.12 z m 25.57,-7.41 1.8,0.34 0.73,-0.41 1.4,-0.09 0,0 -0.06,1.98 -0.41,0.86 -0.64,0.17 0.06,0.56 0.21,0.37 -0.21,0.95 -0.18,0.06 -0.85,-0.49 -0.9,0.25 -0.11,-0.16 0.24,-0.68 -0.53,0.06 0,0 0,0 0,0 -0.44,-0.76 -0.16,-0.73 -0.39,-0.08 0.02,-0.66 -0.61,-0.33 0.03,-1.12 0.6,-0.26 0,0 0.4,0.17 z"
     title="Jakarta Raya"
     id="ID-JK" />
  <path
     d="m 285.20571,243.41789 -0.2,0.34 -0.18,-0.15 -0.16,0.18 0.04,0.61 -0.15,0.21 -0.66,0.09 -0.24,1.35 -0.4,0.16 -0.3,0.52 0.98,0.67 -0.19,0.44 0.21,0.91 -0.21,0.32 0.06,0.51 -0.65,1.27 -0.69,0.71 -0.95,0.5 -0.1,-0.09 -0.22,0.18 -0.15,-0.1 -0.21,0.2 -0.35,0.89 0.46,0 -0.17,0.55 0.3,0.15 -0.09,0.27 -0.4,-0.13 -0.25,-0.3 -1.14,-0.27 -0.74,-0.5 -1.16,-0.42 -0.46,-0.56 -0.21,-0.03 -0.09,0.18 -0.4,0.13 -0.32,-0.1 -0.09,0.13 -0.19,0.71 0.17,0.12 -0.15,0.42 0.06,0.49 -0.46,0.96 0.3,1.03 0.27,0.32 -0.03,0.64 0.19,0.8 0.64,0.42 -0.18,0.62 0.07,0.78 -0.1,0.37 0.83,0.69 0.96,-0.05 -0.1,0.57 0.58,1.3 -0.31,0.24 -0.18,0.7 -0.62,0.69 -0.3,0.08 -0.27,-0.32 -0.41,0.06 -0.08,-0.29 -0.63,0.17 -0.18,0.18 0.04,0.29 -0.28,0.2 0.08,1.05 -0.45,0.7 -0.55,-0.31 -0.84,0.61 -1.27,-0.33 -0.69,0.92 -0.25,0.91 0.12,0.82 0,0 -1.19,-0.29 0,0 0.04,-0.5 -0.12,-0.05 -0.18,0.18 -0.08,-0.11 0.24,-0.61 -0.22,-0.01 -0.32,0.38 -0.23,-0.18 0.05,-0.75 -0.57,-1.61 0.23,-0.55 -0.02,-1.1 0.29,-0.84 0.05,-0.89 -0.29,-0.17 -0.24,0.27 -0.37,-0.46 -0.32,-0.13 -0.17,0.22 -0.41,0.05 -0.19,-0.33 -0.24,0.23 -0.14,-0.14 -1.1,0.23 -0.21,-0.34 -0.23,-0.09 -0.36,0.23 -0.43,-0.4 -0.32,-0.06 -0.81,-3.89 -2.39,1.88 -0.57,0.77 -0.26,-0.14 0.03,-0.59 -0.2,-0.17 -0.29,0.12 -1.26,-0.13 -0.61,0.16 -0.18,0.43 0.32,0.28 -0.12,0.88 -0.34,0.51 -0.26,0.1 -0.2,0.42 -0.4,0.24 -0.31,1.28 -0.58,-0.03 0,0 -1.69,-0.62 -3.62,-0.99 -3.34,-0.53 -0.46,-0.18 -1.19,0.26 -0.46,-0.34 0.17,-0.5 -1.87,-0.42 -3.08,-0.23 -0.77,0.12 -0.59,0.35 -0.16,0.3 -0.09,0.38 0.19,0.24 0.28,-0.09 0.12,0.16 -0.19,0.24 -3.71,-0.8 -0.5,0.09 -0.17,-0.3 0.18,-0.27 -0.25,-0.08 0.3,-0.31 0.46,-0.07 0.18,-0.24 0.4,0 0,-0.15 -0.22,-0.09 -0.83,0.3 0,0 -0.49,-0.25 -0.69,-0.73 0.29,-0.44 0.08,-0.52 -0.34,-0.94 -0.3,-0.37 -0.1,-0.44 0.13,-0.46 -0.55,-0.59 -0.11,-0.48 -0.51,-0.48 -1.17,0.09 -0.21,-0.24 -0.18,0.02 -0.09,-0.82 0.47,-0.81 0,-0.51 -0.28,-0.27 0.02,-0.57 0.98,-0.48 0.34,-0.01 0.34,0.31 0.58,-0.06 0.48,-0.58 0.66,-0.05 0.28,-0.26 -0.05,-0.37 0.17,-0.37 -0.1,-0.31 0.27,-0.23 0.04,-0.36 -0.65,-0.37 0.05,-0.65 -0.16,-0.5 0.43,-0.58 0.25,-0.11 0.56,-0.85 0.07,-1.47 0,0 0.1,0.24 -0.1,0.26 0.29,0.05 0.25,0.45 1.63,0.47 0.24,-0.4 0.35,-0.02 0.69,-0.47 0.3,0.07 0.34,-0.39 0.14,0.89 0.66,0.62 0.87,0 0.46,0.28 1.22,0.18 0.76,-0.01 0.62,-0.2 0.42,0.08 0.99,-0.26 1.03,-0.57 0.69,-0.65 0.96,1.02 1.48,0.17 3.75,1.21 0.88,-0.09 0.64,0.17 0.76,-0.06 2.33,-0.77 0.39,-0.27 0.09,-0.25 0.76,0.24 0.5,0.82 0.87,0.32 0.33,0.27 1.01,0.31 1.13,-0.25 0.12,0.23 0.61,-0.23 -0.01,-0.43 0.47,-0.68 0.23,-0.74 0.59,-0.48 0.38,-0.77 -0.55,-0.04 -0.15,-0.23 0.4,0.07 -0.25,-0.46 0.36,-0.08 0.26,0.16 0.41,-0.3 0.63,-0.84 -0.07,-0.82 0.24,-0.08 0.09,-0.78 -0.11,-0.17 0.55,-0.62 -0.29,-0.32 0.28,-0.11 0.7,-0.85 1.07,-0.37 0.49,0 0.35,-0.28 1.24,-0.13 0.86,0.21 0.47,-0.16 1.09,0.35 1.03,3.09 0.65,0.86 1.03,0.23 0.7,0.37 2.31,0.23 1.4,-0.61 0.18,-0.49 0.49,-0.27 0.29,0.21 0.38,-0.09 0.7,0.29 z"
     title="Jawa Tengah"
     id="ID-JT" />
  <path
     d="m 236.00571,155.77789 -0.39,-0.07 -0.58,-1.45 0.15,-0.3 1.59,-0.47 0.62,0.14 0.55,0.61 0.02,0.26 -0.32,0.63 -1.64,0.65 z m 11.81,-11.54 0.54,0.06 0.42,-0.33 0.63,0.04 0.46,0.47 0.4,0.12 0.34,-0.14 0.33,-0.4 0.47,0.24 0.31,0.53 0.19,0.86 -0.07,0.53 0.23,0.25 0,0.25 -5.01,2.89 -1.31,-0.43 -0.44,-0.45 0.56,-0.61 0.18,-0.51 0.42,-2.2 -0.04,-0.43 0.75,-1.05 0.64,0.31 z m 1.94,-52.760005 -0.5,1.38 -0.38,0.22 -0.3,0.75 -0.6,0.07 -0.05,0.48 0.17,0.65 0.45,0.32 0.4,0.62 1.2,0.3 0.15,0.35 -0.42,2.14 0.3,0.65 1.82,1.810005 0.35,0.15 0.83,1.29 1.27,0.05 0.5,0.2 0.25,0.3 0.17,1.39 1.49,0.74 0.35,0.87 0.43,0.35 0.6,-0.07 0.73,0.15 0.45,0.67 0.15,0.52 0.48,0.4 0.42,0.72 0.32,0.97 0.98,0 0.97,0.25 0.9,1.37 0.35,0.27 1.2,0.42 0.73,0.07 0.55,-0.12 0.4,-0.67 0.45,0.45 0.45,-0.02 0.38,-0.32 0.77,-0.25 0.95,-0.55 0.72,-0.12 0.63,-0.55 0.27,-0.6 3.85,-0.5 1.95,-0.57 0.32,0.3 1.75,0.57 0.5,0.32 0.5,-0.02 0.7,-0.3 0.77,0.12 0.7,1.17 0.23,-0.02 0.1,-0.52 0.52,-0.07 1.13,-0.82 0.27,-0.02 1,0.52 0.58,-0.17 1.7,0.35 0.32,-0.77 1.35,-1.39 3.22,-0.22 -0.03,-0.65 0.25,-0.6 0.15,-1.49 0.85,-0.84 0.05,-0.65 -0.42,-0.65 0.5,-0.55 0.42,0 1.27,-0.79 1.57,-0.35 0.55,-0.27 0.08,-0.3 1.02,-0.370005 2.9,0.370005 1.65,-0.12 0.55,0.4 0.35,0.02 0.57,-0.3 0.35,-0.470005 0.2,-0.05 0.82,0.220005 0.92,-0.07001 0.63,0.12001 0.52,0.3 0.13,0.4 -0.17,0.05 -0.5,0.99 -0.5,0.17 -0.3,0.3 -0.15,0.45 0.75,0.07 1.35,-0.45 0.37,0.05 0.38,0.67 0.75,0.22 1.6,-0.15 0.77,0.2 0.72,0.5 0.17,0.35 0.6,0.37 0.3,0.37 0.4,0.02 0.33,-0.3 0.57,-0.22 0.82,-0.05 0.67,0.3 0.75,1.34 0.32,0.1 0.3,0 0.35,-0.22 0.38,-0.45 1.9,-0.77 0.28,-0.84 -0.13,-0.2 0.07,-0.17 1.92,-0.79 0.4,-0.45 3.05,-0.32 0.97,0.65 0.2,0.28 0,0 -0.03,0.01 0,0 -0.82,0.42 -0.12,1.72 0.21,0.18 -0.33,0.42 0,0.69 -0.21,0.69 -0.3,0.3 -0.52,-0.09 -0.55,0.36 -0.3,-0.15 -0.7,0.06 -0.52,0.42 -0.09,0.66 -0.3,0.24 -0.67,0.15 -0.09,0.36 0.33,0.3 0.12,0.42 -0.18,0.51 -0.52,0.51 -0.09,0.27 0.27,0.69 0.58,0.48 0,0.3 -0.52,0.63 0.06,0.81 -0.18,0.36 -0.67,0.27 -0.18,0.54 0.12,0.24 0,0 -0.51,0.29 -0.23,0.71 -0.36,0.24 -0.19,0.44 -0.37,0.16 -0.19,0.42 -0.4,0 -0.68,0.42 -0.27,1.09 -1.31,0.76 -0.16,0.31 -0.96,0.82 -0.05,0.23 -0.53,0.41 -0.92,0.56 -1.38,-0.26 -0.74,0.2 -0.63,0.38 -0.03,0.19 1.03,1.01 1.55,0.82 -0.15,1.34 0.19,0.35 0.36,0.25 -0.26,0.38 -0.18,0.76 0.37,0.05 0.07,0.22 -0.36,0.79 -0.44,0.26 0.34,0.2 -0.08,0.33 -0.36,0.07 -0.27,0.56999 -0.56,0.52001 -0.85,0.18 -0.42,0.6 -0.53,0.37 -0.19,0.6 -0.29,0.21999 0.78,0.71001 0.19,0.78 -0.66,0.8 -0.16,0.49 -0.12,0.08 -0.15,-0.14 -0.29,-0.5 -0.49,-0.01 -0.14,-0.35 -0.38,0.12 -0.27,0.52 -0.37,0 -0.33,0.23 -1.33,-0.14 -0.33,0.31 -1.44,0.42 -0.67,0.63 -0.7,0.12 -0.58,-0.18 -0.58,0.15 -0.08,0.86 -0.74,0.03 -0.25,0.42 -0.89,0.03 -0.6,0.35 0,0.2 -0.92,0.08 -0.1,0.19 -0.85,-0.16 -0.08,0.46 -0.23,0.23 -0.37,-0.26 -0.01,-0.61 -0.37,-0.14 -0.49,0.44 -0.85,0.31 -0.41,-0.18 -0.36,0.44 -0.41,-0.48 -0.64,-1.21 -0.34,-0.29 -0.55,-0.03 -0.82,1.14 0.23,0.72 -0.1,0.07 -0.38,0 -0.77,-0.31 -1.08,-0.11 -0.19,0.18 0.31,1.12 -0.07,0.31 -1.21,0.34 -0.37,-0.15 -0.49,-0.53 -0.14,0.86 0.29,0.76 -0.67,-0.15 -0.15,0.07 -0.16,0.57 -0.46,0.26 -1.01,-0.07 -0.77,0.27 -0.22,0.3 -0.93,0.56 -0.59,0.04 -0.3,0.37 0.18,0.69 -0.47,0.48 -0.48,0.15 -0.27,0.54 0.31,0.64 -0.26,0.48 0.33,0.29 -0.12,0.3 -1.19,0.2 -0.31,0.26 -1.11,0.01 -0.22,0.18001 -0.12,0.53999 -0.3,0 -0.36,0.75 -0.63,0.33001 -0.16,0.6 -0.42,0.47999 -0.21,0.04 0.04,0.29 -1.11,-0.22 -0.12,0.53 -0.38,-0.14 0.14,0.79 -0.08,0.65 -0.31,-0.13999 -0.04,-0.49001 -0.27,-0.16 -0.82,0.49001 0.26,0.38999 0.07,0.45 -0.81,0.22 -0.37,-0.42 -0.48,0.15 -0.3,0.30001 -0.49,-0.39 -0.44,0.54 -0.88,0.22 -0.29,0.42 -0.55,0.37999 0.04,0.78 0.44,0.11001 0.18,0.44 0.26,0.19 0.42,-0.1 0.18,-0.14 0.11,-0.45 0.42,-0.18 0.29,0.16 0.22,0.52 0.12,1.2 -0.15,0.38 -0.37,0.34 -0.11,0.44 -0.03,0.64 0.33,0.41 -0.04,0.37 -0.34,0.41999 0.15,0.42 0.34,0.23 0.52,-0.14 0.89,0.12 0.04,0.15 -0.15,0.40001 0.07,0.41999 -0.7,0.59 0.68,1.29 -0.04,0.23 -0.19,0.23 0.03,0.29 -0.62,0.72 0.69,1.13 0.52,1.82 0.08,1.31 0.53,2.06 -0.33,0.82 0.45,0.27 0.34,-0.01 0.15,0.45 -0.52,0.91 -0.9,0.45 -1.45,0.37 -0.15,0.57 -0.62,0.52 -1.18,0.2 -0.78,0.48 -1.21,0.41 -0.38,0.29 -0.34,0.94 0,0 -1.33,0.83 -0.34,-0.14 0.08,-0.3 -0.19,-0.69 0.08,-0.84 -0.37,-0.87 -0.47,-0.57 -0.64,-0.07 -1.08,0.33 -1.31,0.63 -1.95,1.6 -0.2,-0.27 -0.47,-0.1 -0.17,-0.94 -0.34,-0.57 0.54,-1.07 0.1,-0.6 -0.34,-0.47 -0.41,-0.19 -0.18,-1.66 -1.26,-0.37 0.67,-0.8 0.25,-1.26 -1.04,-3.8 -0.73,-0.87 0.04,-1.11 0.49,-1.46 0.01,-0.68 -0.7,-1.8 -0.69,-0.5 -1.67,-0.71 -0.78,-0.75 0.19,-0.92 1.34,-0.79 0.69,-1.2 0.65,-3.33 0.01,-1.52 -0.22,-0.74 -0.21,-0.38 -0.66,-0.52 -0.8,-0.18 -0.87,-1.1 0.52,-1.4 -1.92,-0.63 -1.17,-1.61 -0.67,-0.41 -0.73,0.49 -1.13,-0.75 -0.41,-0.76 -0.3,-0.27 -1.98,-0.55 -0.29,-0.27 -0.48,0.12 0.2,0.84 -0.26,0.41 -0.26,0.08 -1.72,-0.57 -0.56,-0.57 -0.46,-0.89 0.2,-2.6 0.46,0.12 0.36,0.37 1.15,0.34 0.79,0.04 1.05,0.63 0.02,-0.51 -0.97,-0.73 -0.87,-0.03 -0.23,-0.46 0.27,-0.46 0.04,-0.66 -1.42,0.03 -0.4,0.13 -1.68,-0.6 -0.72,-0.81 -0.43,-1.93 -0.99,-2.58 0.34,-0.59 0.64,-0.13 -0.17,-0.81 1.13,-1.79 0.38,-1.61 -0.2,-1.18 -0.84,-1.89 -1.1,-1.16 -0.82,-0.24 -1.23,-0.05 -0.28,-0.26 0.03,-0.63 0.45,-0.94 0,-0.52 -0.71,-0.84 0.47,-2.12 -0.27,-0.92 -0.73,-0.79 0.25,-0.87 -0.75,-0.89 0.15,-0.43 0.69,-0.55 0.52,-0.05 0.67,-0.69 0.39,-1.14 -0.43,-1.42 -0.49,-0.42 -0.47,-1.36 0.13,-0.2 0.73,0.17 0,-0.76 0.6,-1.12 0.73,-0.73 0.23,-0.79 -0.2,-1.26 0.13,-0.89 0.37,-0.69 0.74,-0.69 2.22,-1.34 0.54,-0.59 0,-0.45 0.5,-1.09 0.7,-0.96 0.06,-1.05 -0.26,-0.61 0.07,-0.26 0.47,-0.17 1.38,-0.03 0.31,-0.44 0.47,-0.2 1.69,-0.03 1.21,-1.4 z m -13.97,-13.37 -0.17,0.06 -0.97,-0.74 0.92,-0.77 0.31,-1.05 0.48,-0.17 0.27,0.08 0.18,0.35 -0.18,1.49 -0.84,0.75 z m -53.61,0.22 -0.38,0.02 -0.26,-0.27 -0.33,-2.69 0.12,-0.88 0.18,-0.04 2.55,1.42 -0.61,1.34 -0.87,0.88 -0.4,0.22 z m 44.48,-14.45 -2.29,0.48 -1.46,-0.81 0.6,-0.84 1.25,-0.91 -0.63,-0.37 -1.79,-0.59 -0.98,-1.85 -0.23,-1.12 0.59,-0.71 0.74,-0.21 1.96,-2.05 1.21,0.28 0.11,0.84 0.22,0.49 2.2,2.17 0.16,1.79 -0.22,0.78 -1.44,2.63 z"
     title="Kalimantan Barat"
     id="ID-KB" />
  <path
     d="m 393.76571,84.717885 1.44,1.57 0.74,1.23 -0.02,0.43 -0.61,0.92 -2.71,2.45 -1,-0.42 -0.3,0.01 0.47,0.44 0.21,0.71 -0.09,2.17 0.15,0.6 0.8,0.91 2.3,1.59 1.45,1.46 4.93,2.900005 0.53,1.35 1.32,0.61 0.59,-0.09 0.6,0.18 3.1,2.66 0.35,0.92 0.76,0.89 1.17,0.47 0.27,-0.03 1.25,0.41 0.18,0.16 0.07,0.95 -0.56,0.8 -0.73,0.69 -2.42,1.67 -2.04,-0.77 -2.97,0.28 -2.79,-0.25 -3.08,-0.58 -1.63,-0.74 -0.7,-0.72 -0.67,-1.8 -0.67,-0.57 -0.81,-0.4 -0.24,0.09 -0.03,0.44 2.4,4.1 0.09,0.74 -0.23,0.37 -0.38,0.07 -0.34,-0.1 -0.75,-0.7 -0.58,-0.1 -1.59,0.51 -1.2,1.17 -0.36,0.77 -0.01,0.91 -1.71,3.53 -0.91,0.66 -0.81,1.73 -0.71,2.1 -0.24,1.23 0.44,1.23 0.47,0.42 0.15,0.69 -0.19,0.43 -0.63,0.67 -0.79,2.47 0.01,0.47 0.6,1.28 -0.45,3.12 2.57,-1.67 0.45,-0.14 0.21,0.09 0.07,0.27 -1.06,3.59 0.82,1.77 0.03,0.44 -0.14,0.22 -2.79,1.24 -2.14,-0.12 -0.7,-0.83 -0.42,0.26 -0.14,0.8 -1.95,2.35 -2.05,3.34 -0.38,0.33 -1.4,0.62 -1.84,0.33 -1.32,-2.97 0.31,-1.12 -0.08,-0.2 -0.24,0.06 -0.48,1.29 0.01,0.54 0.7,0.7 0.59,1.31 -0.55,2 -2.25,0.78 -1.5,1.05 -0.13,0.16 0.09,0.76 0.49,0.79 -0.11,0.48 -0.33,0.4 -2.37,0.94 -1.66,0.81 -1.43,0.9 0.12,0.31 0.53,0.27 0.7,-0.15 0.59,-0.47 0.82,-0.18 0.72,0.08 0.35,0.21 0.26,2.24 -0.04,2.27 -0.39,0.49 -1.09,0.38 -0.25,0.28 1.32,0.28 0.81,0 0.41,-0.4 0.34,0.74 -0.05,0.34 1.42,0.38 -0.11,1.39 -0.7,2.47 0,0 -1.33,-0.61 -1.1,-0.29 -2.7,-0.03 -1.28,-0.42 -2.73,-0.15 -0.39,-0.07 -0.53,-0.49 -0.54,0.49 -0.78,0.29 -0.1,0.31 -0.39,0.36 -0.54,0.17 -0.28,-0.53 0.03,-1.02 -0.71,-1.73 0.18,-1.52 0.36,-0.56 -0.15,-0.25 -0.6,-0.25 -0.5,0.14 -0.35,-0.28 -0.18,0.04 0.21,-0.6 -0.28,-0.32 0,-0.42 0.32,-0.71 0.07,-0.71 -0.14,-1.87 -0.36,-0.74 -0.49,-0.56 -0.11,-0.5 0.14,-0.31 -0.71,-0.57 -0.14,-0.32 0.14,-0.7 -0.28,-0.39 -0.61,-0.11 -0.6,0.25 -0.18,-0.35 0.07,-0.35 0.64,-0.57 0.43,-0.67 0.82,-0.7 0.32,0.07 -0.15,0.77 0.25,0.07 1.07,-1.27 0.25,-0.99 0,0 -0.01,0.01 0,0 0.23,-1.3 0.45,-0.53 0.91,-0.66 0.03,-0.26 -0.76,-0.66 -0.32,0.07 -0.34,0.33 -0.23,-0.14 -0.19,-0.69 -0.34,-0.14 -0.4,-0.44 -0.42,0.05 -0.21,-0.95 -0.23,-0.29 -1.32,-0.84 -0.6,-0.98 -0.79,-0.69 -1.68,-0.3 -0.41,-1.01 0.03,-1.19 -0.28,-1.9 -0.5,-0.43 -0.39,-1.03 -0.72,-0.74 -0.23,-0.06 0.21,-1.09 -0.37,-0.1 -0.19,-1.46 0.42,-0.08 0.04,-0.48 -0.29,-0.45 0.55,-0.95 0,-0.67 0.44,-0.26 0.42,-0.58 -0.36,-1.12 -2.42,1.17 -0.29,0.66 -0.47,0.01 -0.47,0.23 -0.76,0.66 -0.9,-0.24 -1.02,0.19 0,-0.53 -0.21,-0.47 0.08,-0.64 -0.45,-0.85 -0.1,-1.44 -0.24,-0.31 -0.37,0.02 -0.32,-0.35 -0.59,0.11 -0.29,-0.5 0.37,-0.88 -0.08,-0.42 0.43,-0.48 0.02,-0.35 0.39,-0.07 0.19,-0.2 0.53,-1.13 0.67,-0.43 0.27,0.06 0.11,0.21 0.31,-0.16 0.73,-0.05 0.17,0.02 0.34,0.48 0.15,-0.32 1.19,-0.83 0.2,-0.39 0.05,-0.71 -0.65,-0.57 -0.32,-0.65 -0.73,-0.86 -0.56,-1.16 -0.29,-1.61 -0.39,-0.7 -0.45,-0.37 -0.51,-0.14 -0.8,0.75 -0.04,0.23 0.3,0.48 -0.47,-0.12 -0.2,-0.42 -0.53,-0.33 -0.39,0.24 -0.5,-0.07 -0.82,0.6 -0.32,-0.14 -0.55,0.1 -0.49,0.65 -0.89,0.64 -0.79,0.03 0,0.63 -0.21,0.39 -1,0.03 -0.67,0.45 0.06,0.67 -0.21,0.06 -0.7,-0.12 -0.51,-0.43 -0.73,-0.18 -1.55,0.18 -0.42,-0.18 -0.1,-0.42 -0.63,-0.33 0,-0.21 0.33,-0.33 -0.33,-0.97 -0.73,-0.45 -0.3,0.12 -0.36,-0.09 -1.28,0.66 -0.54,-0.09 -0.7,0.24 -0.24,-0.06 -0.25,0.18 -0.42,-0.33 -0.49,0 0,0 -0.12,-0.24 0.18,-0.54 0.67,-0.27 0.18,-0.36 -0.06,-0.82 0.52,-0.63 0,-0.3 -0.58,-0.48 -0.27,-0.7 0.09,-0.27 0.52,-0.51 0.18,-0.51 -0.12,-0.43 -0.34,-0.3 0.09,-0.36 0.67,-0.15 0.3,-0.24 0.1,-0.66 0.51,-0.43 0.7,-0.06 0.3,0.15 0.55,-0.36 0.51,0.09 0.31,-0.3 0.21,-0.69 0,-0.69 0.33,-0.43 -0.21,-0.18 0.12,-1.72 0.82,-0.42 0,0 0.37,-0.15 0,0 0.24,-0.45 0.7,-0.09 1.58,-0.67 0.57,-0.54 2.58,1.51 0.4,-0.12 0.21,-0.43 0,0 0.79,0.42 0.25,0.46 0.62,0.51 1.59,0.46 0.78,0.87 0.2,1.02 0.21,0.26 0.82,-0.46 0.72,0.1 0.52,0.21 0.31,0.4 0.15,0.62 0.41,0.46 0.46,0.2 0.67,0.05 0.88,-0.97 1.34,0 0.56,0.26 0.77,0.1 0.83,-0.92 1.03,0.2 0.77,-0.92 0.51,-0.25 0.26,-1.59 0.41,-0.41 1.96,0.06 2.31,-0.87 2.32,-0.05 1.03,-0.87 0.56,-1.18 0.88,-0.770005 1.59,-2.14 1.29,-2.46 -0.31,-1.17 0.1,-0.67 0.47,-0.56 1.08,-0.56 0.25,-0.67 0.67,-0.41 0.16,-0.82 0.05,-2.2 0.2,-0.71 0.83,-1.38 0.36,-0.26 0.31,-1.33 0.25,-0.31 0.52,-0.05 0.56,0.57 0.78,0.3 0.3,0.31 0,0.41 0.62,0.31 0.72,-0.06 1.03,-0.3 1.75,-1.13 2.26,-0.77 2.01,-1.17 1.29,-0.05 1.44,0.3 1.59,-0.41 0.88,0 0.51,1.13 0.62,0.46 1.29,0.61 0.51,0.11 1.08,-0.26 0.46,0.31 1.14,1.38 1.38,0.51 0.37,0.05 1.28,-0.77 1.29,-0.15"
     title="Kalimantan Timur"
     id="ID-KI" />
  <path
     d="m 160.44571,132.93789 0.12,0.27 0.76,0.22 0.12,0.44 0.59,0.93 0.42,0.32 -0.07,0.24 -1.03,0.83 -0.39,0.81 -0.15,1.08 -0.12,0.1 -0.42,-0.1 -0.66,-0.88 -0.2,0 -0.49,0.2 -0.15,1.27 -0.49,0.2 -0.22,-0.29 -0.12,-1 -0.37,-1.22 -0.64,-0.29 -0.54,-0.61 0.22,-0.86 0.25,-0.32 -0.02,-0.34 0.62,-0.07 0.12,-0.15 0.07,-0.78 0.22,0.76 -0.44,0.42 0.42,0.64 0.17,-0.15 -0.02,-0.71 0.12,-0.05 0.25,0.27 0.62,0.05 0.49,-0.32 0,-0.59 0.17,-0.2 0.62,-0.2 0.17,0.08 z m 5.26,-2.37 0.15,0.1 0.37,-0.1 -0.02,-0.9 0.25,-0.2 1.18,1.59 0.94,0.76 0.76,0.07 0.07,0.44 -0.3,0.05 -1.16,-0.49 -0.29,0.27 0.44,0.51 -0.12,0.24 -0.91,-0.46 -0.39,0.12 -0.91,-0.66 0.05,-0.22 -0.15,-0.12 -0.37,0.05 -0.3,-0.54 -0.81,-0.44 -0.89,0.15 -0.89,0.61 -0.54,-0.1 -0.66,0.51 -0.37,-0.15 -0.15,-0.44 -0.71,0.15 -0.49,-0.24 -0.05,-0.22 0.02,-0.64 0.69,-0.51 0.1,-0.22 0.59,-0.22 -0.17,-2.27 0.81,-0.37 1.03,0.51 0.64,0.56 0.54,0.81 0.25,0.02 0.25,0.49 0.62,0.49 0.02,0.42 0.2,0.29 0.68,0.3 z m -6.92,-6.01 0.17,0.22 0.07,-0.44 0.25,0.12 0.27,-0.07 1.92,2.05 -0.44,0.15 -0.15,-0.1 -0.39,0.37 -0.49,-0.29 -1.28,-1.42 -0.91,-1.56 0.22,0.05 0.76,0.92 z m 2.41,-1.54 1.75,2.15 0.76,0.78 0.57,0.32 0.1,0.27 -0.17,0.29 -0.66,-0.32 -0.62,-0.61 -0.94,-0.61 -0.89,-1.22 -0.74,-0.61 -0.02,-0.51 0.62,0.15 0.05,-0.2 0.19,0.12 z m -2.01,-1.59 0.57,0.39 -0.05,0.1 -0.44,-0.07 -0.07,0.15 0.25,0.07 0.1,0.27 -0.25,0.07 -0.62,-0.42 0.07,0.27 -0.2,0.07 -0.25,0.39 -0.3,-0.07 -0.47,-0.83 -0.22,0.07 -0.07,-0.64 0.07,-0.17 0.47,0.42 0.17,-0.05 0.07,-0.44 -0.44,-0.22 -0.22,-0.32 0.32,0.05 1.51,0.91 z m -2.39,-7.91 -0.2,0.39 0.02,0.44 0.7,0.53 -0.33,0.06 -0.47,0.28 0.93,0.18 0.07,-0.32 0.39,0.29 -0.2,0.29 -0.64,-0.15 0,0.93 -0.12,0.1 -0.57,-0.46 -1.3,-2.2 0.02,-0.17 0.49,-0.12 0.29,-0.03 0.64,-0.2 0.28,0.16 z m -6.01,0.42 -0.1,0.17 -0.47,-0.64 -1.06,-0.9 -0.22,-0.37 -0.07,-0.56 0.98,0.39 0.66,0.61 0.12,0.42 0.42,0.51 -0.1,0.29 -0.16,0.08 z m -1.5,-0.25 -0.22,0.49 -0.17,-0.42 -0.37,-0.05 -0.84,-0.56 -0.47,-0.78 0,-0.42 0.27,-0.02 0.32,-0.42 1.13,1.27 0.35,0.91 z m -6.18,-1.89 0.11,0.64 1.14,1.32 -0.2,0.35 -0.98,-0.75 0.41,0.72 -0.17,0.79 0.31,0.37 -0.39,0.97 -0.17,0.17 -0.35,0.04 -0.24,-0.37 -0.15,0.13 -0.57,-0.18 -0.31,-0.64 -0.61,-0.7 -0.18,-1.8 0.33,-0.48 0.04,-0.73 0.54,0.13 0.22,0.31 -0.11,-0.55 0.13,-0.44 -0.11,-0.13 0.55,-0.42 0.5,0.07 0.17,0.27 0.09,0.91 z m 11.06,-1.01 0.32,0.1 0.15,-0.44 0.42,-0.05 0.32,0.39 -0.15,0.51 -0.3,0.07 0.1,0.51 0.42,0.15 0.37,-0.07 0.79,0.34 0,0.2 -0.32,0.37 -0.96,0.65 -0.35,0.03 -0.37,-1.2 -0.66,-0.32 -0.25,0.1 -0.02,-0.95 -0.2,-0.17 -0.34,0.32 -0.27,-0.24 0.17,-0.66 0.49,-0.1 0.59,0.27 0.05,0.19 z m -5.47,-0.3 -0.2,0 -0.71,-0.78 0,-0.32 0.42,-0.34 0.49,0.49 0,0.95 z m 1.18,-1.93 -0.05,0.27 0.32,0.37 0.25,0.22 0.27,0.27 1.23,0.66 0.05,0.49 -0.3,-0.07 -0.12,0.17 -0.12,0.2 0.1,0.39 -0.15,0.15 -0.22,0 -0.49,-0.61 -0.74,-0.24 -0.66,-0.51 0,-0.56 0.2,-0.22 -0.64,-0.61 0.12,-0.29 0.34,0.17 0.37,-0.24 0,-0.49 0.17,0.1 0.07,0.38 z m -8.03,-1.12 0.06,0.17 -0.13,0.07 -0.35,-0.11 -0.06,0.75 0.26,0.6 0.35,0.06 0.5,1.12 -0.87,-0.04 -0.09,-0.22 -0.59,-0.07 -0.72,-0.53 -0.02,-0.77 0.18,-0.13 0.13,-0.48 0.7,-0.2 0.33,-0.57 0.32,0.35 z m 12.78,-0.03 0.05,0.49 -0.22,0.22 0,1.2 -0.74,0.05 -0.17,0.44 0.2,0.44 -0.84,-0.22 -0.25,0.22 -0.49,-0.15 -0.15,-0.24 -0.76,-0.08 -0.71,-0.46 -0.32,-1.03 0.05,-0.27 0.4,-0.06 -0.08,0.55 0.37,-0.02 -0.07,-0.71 -0.17,-0.07 -0.02,-0.27 1.21,0.12 0.17,-0.81 0.37,-0.07 0.57,0.71 0.34,0.1 0.17,-0.24 -0.25,-0.17 0,-0.34 0.57,-0.24 0.44,0.37 0.33,0.54 z m 7.46,-0.54 0.15,0.66 0.74,0.44 0.47,1.2 -0.25,1.22 0.07,0.39 0.2,0.2 0,0.42 -0.27,0.07 0,0.24 0.25,0.12 0.62,-0.07 -0.12,0.51 -0.76,1.03 -0.57,-0.24 -0.96,0.02 -0.57,-0.2 -0.76,-0.66 -0.25,0.1 -0.69,-0.17 0.02,-0.17 0.69,-0.17 -0.47,-0.42 0.1,-0.27 -0.12,-0.17 -0.44,-0.37 0.22,-0.34 0.57,0.05 -0.2,-0.44 0.42,-0.51 -0.44,-0.42 -0.79,0.42 0.02,0.56 -0.17,0.15 -0.3,0 0.05,-0.37 -0.47,-0.17 -0.17,0.37 -0.22,0.12 -1.18,-0.07 -0.37,-0.32 -0.27,-0.61 -0.12,-0.44 0.52,-0.76 1.5,-0.24 -0.27,-0.76 0.39,-0.17 0.71,0.15 0.1,-0.2 0.39,-0.15 1.13,0.46 0.62,0.02 0.59,-0.37 0.2,-0.51 0.42,-0.12 0.15,0.1 -0.11,0.86 z"
     title="Kepulauan Riau"
     id="ID-KR" />
  <path
     d="m 366.41571,189.53789 -0.17,0.2 -1.1,-1.78 0.65,-1.65 0.86,-1.09 0.23,-0.06 0.2,0.45 0,0.59 -0.67,3.34 z m -4.71,6.95 -0.56,0.16 -0.53,-0.05 -0.07,-0.21 0.06,-0.77 0.39,-1.28 -0.06,-1.79 -0.9,-1.25 -0.25,-0.81 0.02,-0.66 1.9,-5.56 2.45,-1.75 0.23,0.06 0.06,0.35 -0.36,2.29 0.27,2.65 0.82,3.98 -0.24,2.43 -2.51,1.88 -0.72,0.33 z m -6.34,-46.88 -0.25,0.99 -1.06,1.27 -0.25,-0.07 0.14,-0.78 -0.32,-0.07 -0.82,0.71 -0.43,0.67 -0.64,0.56 -0.07,0.35 0.18,0.35 0.6,-0.25 0.6,0.11 0.28,0.39 -0.14,0.71 0.14,0.32 0.71,0.56 -0.14,0.32 0.11,0.49 0.5,0.56 0.35,0.74 0.14,1.87 -0.07,0.71 -0.32,0.71 0,0.42 0.28,0.32 -0.21,0.6 0.18,-0.04 0.35,0.28 0.5,-0.14 0.6,0.25 0.14,0.25 -0.35,0.56 -0.18,1.52 0.71,1.73 -0.04,1.02 0.28,0.53 0.53,-0.18 0.39,-0.35 0.11,-0.32 0.78,-0.28 0.53,-0.49 0.53,0.49 0.39,0.07 2.73,0.14 1.28,0.42 2.7,0.04 1.1,0.28 1.33,0.62 0,0 -0.39,1.87 -0.52,0.66 -0.4,0.02 -0.16,-0.16 -0.12,-0.61 -0.76,-0.4 -1.98,0.4 -0.05,1.62 1.01,0.91 0.2,3.11 -0.33,0.85 -1.39,1.8 -0.51,0.26 -0.23,-0.05 -0.24,-0.35 -0.21,-1.2 -0.95,-1.65 -0.2,-0.19 -0.13,0.14 -0.38,1.72 0.19,0.89 0.98,1.4 0.57,0.5 0.1,0.98 -0.77,0.39 -1.25,1.71 -1.52,2.87 -0.38,2.45 -0.24,0.47 -0.38,0.22 -1.98,0.29 -1.15,1.1 -0.65,0.42 -3.24,1.38 -4.53,1.63 -6.2,2.59 -3.79,2.28 -1.24,0.16 -0.36,-0.39 -0.13,-0.57 -0.01,-7.32 -0.11,-0.84 -0.35,-0.7 -1.02,-1.34 -0.71,-0.66 -0.73,0.08 -1.54,-0.88 0,0 0,-0.91 0.78,-2.37 1.46,-2.29 0.39,-2.26 1.53,-3 0.99,-0.28 0.35,-0.28 0.18,-0.21 -0.14,-0.25 0.21,-0.39 0.36,0.11 0.85,-0.32 0.46,-0.6 0.32,-1.8 0.7,-0.55 0.5,-0.78 -0.04,-0.64 0.21,-0.32 0.57,0.04 5.9,-4.27 0.39,0.28 0.32,-0.04 0.21,-1.31 0.39,-0.81 -0.71,-1.55 0,-0.39 0.96,-0.74 0.25,-0.81 -0.67,-0.92 -0.11,-0.78 0.71,-2.22 0.89,-3.88 0.14,-0.18 1.85,-0.14 1.81,-0.67 0.39,-0.32 0.5,0.11 0.99,-0.78 0,0 0.39,-0.3 z"
     title="Kalimantan Selatan"
     id="ID-KS" />
  <path
     d="m 268.61571,178.54789 0.35,-0.93 0.38,-0.29 1.2,-0.41 0.78,-0.47 1.18,-0.21 0.62,-0.52 0.15,-0.57 1.45,-0.37 0.91,-0.45 0.52,-0.91 -0.16,-0.45 -0.34,0.02 -0.45,-0.28 0.33,-0.81 -0.53,-2.07 -0.09,-1.3 -0.52,-1.83 -0.68,-1.13 0.61,-0.72 -0.02,-0.29 0.19,-0.23 0.04,-0.23 -0.69,-1.29 0.7,-0.59 -0.07,-0.42 0.16,-0.39 -0.05,-0.15 -0.89,-0.13 -0.52,0.14 -0.34,-0.23 -0.15,-0.42 0.34,-0.43 0.04,-0.36 -0.32,-0.41 0.02,-0.64 0.11,-0.44 0.37,-0.34 0.15,-0.38 -0.12,-1.2 -0.22,-0.52 -0.29,-0.16 -0.42,0.18 -0.11,0.45 -0.18,0.13 -0.42,0.1 -0.26,-0.19 -0.18,-0.44 -0.44,-0.11 -0.04,-0.77 0.55,-0.38 0.28,-0.43 0.88,-0.21 0.44,-0.55 0.49,0.4 0.3,-0.3 0.48,-0.15 0.37,0.42 0.81,-0.22 -0.07,-0.45 -0.26,-0.39 0.82,-0.49 0.28,0.16 0.04,0.49 0.31,0.14 0.09,-0.66 -0.14,-0.79 0.38,0.14 0.13,-0.53 1.11,0.22 -0.05,-0.29 0.21,-0.04 0.42,-0.48 0.17,-0.59 0.63,-0.33 0.36,-0.75 0.3,0 0.12,-0.54 0.22,-0.18 1.11,-0.01 0.31,-0.26 1.2,-0.21 0.12,-0.3 -0.33,-0.28 0.26,-0.48 -0.32,-0.64 0.28,-0.54 0.48,-0.15 0.46,-0.48 -0.17,-0.69 0.3,-0.37 0.59,-0.04 0.93,-0.56 0.22,-0.29 0.76,-0.28 1.02,0.07 0.46,-0.26 0.16,-0.57 0.15,-0.07 0.68,0.15 -0.29,-0.76 0.14,-0.86 0.49,0.53 0.37,0.15 1.2,-0.34 0.07,-0.31 -0.31,-1.11 0.19,-0.18 1.08,0.11 0.77,0.31 0.38,0 0.1,-0.07 -0.24,-0.72 0.83,-1.14 0.54,0.03 0.35,0.28 0.64,1.21 0.41,0.48 0.36,-0.44 0.41,0.18 0.85,-0.31 0.49,-0.44 0.37,0.14 0.01,0.61 0.37,0.26 0.24,-0.23 0.08,-0.47 0.85,0.17 0.09,-0.19 0.92,-0.08 0,-0.21 0.6,-0.35 0.89,-0.03 0.25,-0.42 0.74,-0.03 0.08,-0.85 0.58,-0.15 0.57,0.17 0.7,-0.12 0.67,-0.63 1.44,-0.42 0.33,-0.31 1.33,0.14 0.33,-0.24 0.37,0 0.27,-0.51 0.39,-0.12 0.13,0.35 0.5,0.01 0.28,0.51 0.15,0.13 0.13,-0.08 0.16,-0.49 0.66,-0.8 -0.19,-0.78 -0.78,-0.71 0.28,-0.21 0.2,-0.6 0.53,-0.37 0.42,-0.6 0.86,-0.18 0.56,-0.51 0.27,-0.57 0.36,-0.07 0.08,-0.33 -0.34,-0.2 0.44,-0.26 0.35,-0.79 -0.07,-0.22 -0.37,-0.05 0.18,-0.77 0.26,-0.38 -0.35,-0.24 -0.2,-0.35 0.16,-1.35 -1.55,-0.81 -1.03,-1.01 0.03,-0.19 0.63,-0.38 0.74,-0.2 1.38,0.25 0.92,-0.55 0.53,-0.41 0.06,-0.23 0.96,-0.82 0.16,-0.31 1.32,-0.76 0.27,-1.09 0.68,-0.42 0.4,0 0.19,-0.42 0.37,-0.17 0.19,-0.43 0.36,-0.25 0.23,-0.71 0.51,-0.29 0,0 0.49,0 0.42,0.33 0.25,-0.18 0.24,0.06 0.7,-0.24 0.54,0.09 1.28,-0.66 0.36,0.09 0.3,-0.12 0.73,0.45 0.33,0.97 -0.33,0.33 0,0.21 0.63,0.33 0.1,0.42 0.42,0.18 1.55,-0.18 0.73,0.18 0.51,0.43 0.7,0.12 0.21,-0.06 -0.06,-0.67 0.67,-0.45 1,-0.03 0.21,-0.39 0,-0.63 0.79,-0.03 0.89,-0.64 0.49,-0.65 0.55,-0.1 0.32,0.14 0.82,-0.6 0.5,0.07 0.39,-0.24 0.53,0.33 0.2,0.42 0.47,0.12 -0.3,-0.48 0.04,-0.23 0.8,-0.75 0.51,0.14 0.45,0.37 0.39,0.7 0.29,1.61 0.56,1.16 0.73,0.86 0.32,0.65 0.65,0.57 -0.05,0.71 -0.2,0.39 -1.19,0.83 -0.15,0.32 -0.34,-0.48 -0.17,-0.02 -0.73,0.05 -0.31,0.16 -0.11,-0.21 -0.27,-0.06 -0.67,0.43 -0.53,1.13 -0.19,0.2 -0.39,0.07 -0.02,0.35 -0.43,0.48 0.08,0.42 -0.37,0.88 0.29,0.5 0.59,-0.11 0.32,0.35 0.37,-0.02 0.24,0.31 0.1,1.44 0.45,0.85 -0.08,0.64 0.21,0.47 0,0.53 1.02,-0.19 0.9,0.24 0.76,-0.66 0.47,-0.23 0.47,-0.01 0.29,-0.66 2.42,-1.17 0.36,1.12 -0.42,0.58 -0.44,0.26 0,0.67 -0.55,0.95 0.29,0.45 -0.04,0.48 -0.42,0.08 0.19,1.46 0.37,0.1 -0.21,1.09 0.23,0.06 0.72,0.74 0.39,1.03 0.5,0.43 0.28,1.9 -0.03,1.19 0.41,1.01 1.68,0.3 0.79,0.69 0.6,0.98 1.32,0.84 0.23,0.29 0.21,0.95 0.42,-0.05 0.4,0.44 0.34,0.14 0.19,0.69 0.23,0.14 0.34,-0.33 0.32,-0.07 0.76,0.66 -0.03,0.26 -0.91,0.66 -0.45,0.53 -0.23,1.3 0,0 -0.35,0.31 0,0 -0.99,0.78 -0.5,-0.11 -0.39,0.32 -1.81,0.67 -1.85,0.14 -0.14,0.18 -0.89,3.88 -0.71,2.22 0.11,0.78 0.67,0.92 -0.25,0.81 -0.96,0.74 0,0.39 0.71,1.55 -0.39,0.81 -0.21,1.31 -0.32,0.03 -0.39,-0.28 -5.89,4.27 -0.57,-0.03 -0.22,0.32 0.04,0.63 -0.5,0.78 -0.7,0.55 -0.32,1.8 -0.46,0.6 -0.85,0.31 -0.36,-0.1 -0.21,0.39 0.14,0.24 -0.18,0.22 -0.35,0.28 -1,0.28 -1.52,3 -0.39,2.26 -1.46,2.3 -0.78,2.36 0,0.91 0,0 -2.42,-1.15 -1.86,-0.5 -1.22,0.09 -3.59,1.72 -1.85,0.28 -0.8,-0.03 -1.07,-0.65 0.49,-1.56 0.07,-1.58 -0.26,-0.91 -0.36,-0.53 -2.26,0.14 -0.45,0.49 -0.17,0.6 -1.27,0.29 -2.09,-1.33 -3.12,-3.26 -0.52,-0.07 -1.47,1.6 -0.11,0.57 0.44,0.57 -0.3,1 -3.31,2.03 -1.18,0.83 -0.7,0.72 -1.75,0.54 -0.32,-0.03 -1.98,-1.57 -1.93,-0.67 -1.04,-0.02 -1.45,0.56 -3.69,3.52 -0.61,0.34 -0.41,0.06 -1.45,-0.6 0.65,-2.28 -0.47,-3.66 0,-0.82 0.28,-1.08 -0.03,-0.72 -1.36,-2.43 -0.4,-1.6 -0.48,-0.07 0.07,0.8 -0.57,0.84 0.43,0.35 -0.1,0.45 -0.94,0.17 -0.3,0.33 -1.24,0.77 -0.17,-0.47 -0.91,-0.8 -0.74,-0.57 -0.43,-0.07 -1.48,0 -3.05,1.75 -1.22,0.53 -0.97,0.3 -1.48,0.2 -2.18,-1.54 z"
     title="Kalimantan Tengah"
     id="ID-KT" />
  <path
     d="m 388.44571,70.617885 -0.56,0.43 -1.29,-1.02 -0.47,-1.24 0.03,-0.41 0.16,-0.22 1.46,-0.12 0.82,0.25 0.15,0.32 -0.3,2.01 z m -4.73,-4.79 2.2,1.3 -0.01,0.2 -0.54,0.47 -1.69,-0.74 -1.93,-0.1 -0.64,-0.31 -0.4,-0.54 0.08,-0.43 0.91,-0.38 2.02,0.53 z m 5.69,-7.4 -0.78,0.29 -1.19,-0.87 -0.18,-0.89 0.07,-0.22 0.78,-0.85 0.49,0.05 1.25,1.01 0.1,0.47 -0.54,1.01 z m 2.78,-3.31 0.43,0.19 0.42,2.01 -0.56,0.44 -0.51,0.08 -0.61,-0.31 -3.52,-2.82 0.06,-0.26 0.9,-0.74 0.51,-0.03 1,0.35 0.19,0.38 0.58,0.42 1.11,0.29 z m -37.96,1.44 0.04,-0.93 0.33,-0.67 0.37,0.03 0.79,-0.91 0.4,0.06 0.14,0.33 0.41,-0.11 0.13,-0.57 0.72,-0.6 -0.14,-0.42 0.12,-1.04 0.53,-0.19 0.33,0.57 1.51,0.3 0.27,0.2 0.11,0.49 0.65,0.5 0.2,-0.13 0.39,-0.76 0.85,-0.33 0.13,-0.64 0.15,-0.11 1.41,0.21 0.3,0.18 1.52,-0.35 1.17,0.97 0.2,0.64 0.59,-0.14 0.23,-0.54 0.37,0.16 0.47,-0.08 -0.05,-0.62 0.54,-0.67 0.41,0.45 0.38,0.12 0.25,0.61 0.77,-0.24 0.53,0.16 0.31,-0.1 0.28,-0.16 0.26,-0.5 0.41,0.25 0.38,0.48 0.26,-0.11 0.49,0.28 0.69,-0.2 0.53,-0.41 0.73,0.18 0.29,0.23 0.65,0.06 0.28,0.3 0.34,-0.39 1.11,0.15 0.65,-0.17 0.59,0.11 0.64,-0.16 0.09,-0.19 0.53,-0.21 3.02,2.15 0.4,0.86 0.24,0.15 1.21,0.34 0.89,-0.26 0.24,0.17 0,0 -0.81,0.5 -0.91,0.28 -1.56,-0.45 -0.17,0.19 0,0.56 0.39,0.32 0.96,0.23 2.64,2.22 -1.75,0.26 1.66,0.95 1.56,0.17 1.27,1.34 0.04,0.26 -0.25,0.64 1.06,0.32 -0.08,0.25 -1.2,1.12 -1.07,0.21 -3.17,0.23 -2.67,-0.38 -1.8,0.3 -0.48,0.29 -0.44,0.65 0.03,0.41 0.56,0.87 1.48,0.93 1.26,-0.15 0.8,0.21 0.02,0.84 -0.28,0.52 1.76,0.92 -0.17,0.28 -1.26,0.17 -0.86,0.34 -0.29,0.46 -0.97,0.17 -0.17,0.34 0.54,0.32 2.01,0.35 2.71,1.18 1.22,2.08 -0.28,1.61 -0.01,1.26 1.02,0.18 0.8,0.49 0.21,0.33 0.14,1.34 0.23,0.72 2.78,2.74 0,0 -0.69,0.59 -1.29,0.15 -1.29,0.77 -0.36,-0.05 -1.39,-0.51 -1.13,-1.38 -0.46,-0.31 -1.08,0.26 -0.51,-0.1 -1.29,-0.61 -0.62,-0.46 -0.51,-1.13 -0.87,0 -1.6,0.41 -1.44,-0.31 -1.29,0.05 -2.01,1.18 -2.26,0.77 -1.75,1.13 -1.03,0.31 -0.72,0.05 -0.62,-0.31 0,-0.41 -0.29,-0.31 -0.77,-0.31 -0.57,-0.56 -0.51,0.05 -0.26,0.31 -0.31,1.33 -0.36,0.26 -0.82,1.38 -0.21,0.72 -0.05,2.2 -0.15,0.82 -0.67,0.41 -0.26,0.66 -1.08,0.56 -0.46,0.56 -0.1,0.67 0.31,1.18 -1.29,2.45 -1.6,2.15 -0.87,0.770005 -0.57,1.18 -1.03,0.87 -2.32,0.05 -2.31,0.87 -1.96,-0.05 -0.41,0.41 -0.26,1.58 -0.51,0.26 -0.77,0.92 -1.03,-0.2 -0.82,0.92 -0.77,-0.1 -0.57,-0.26 -1.34,0 -0.87,0.97 -0.67,-0.05 -0.46,-0.2 -0.41,-0.46 -0.15,-0.61 -0.31,-0.41 -0.51,-0.2 -0.72,-0.1 -0.82,0.46 -0.21,-0.26 -0.21,-1.02 -0.77,-0.87 -1.59,-0.46 -0.62,-0.51 -0.26,-0.46 -0.79,-0.42 0,0 0.49,-0.81 -0.18,-0.3 0.12,-0.75 0.8,-0.470005 0.52,-0.92 0.38,-0.31 0.13,-0.99 -0.11,-1.19 -0.13,-0.13 0.49,-0.66 -0.07,-0.27 0.56,-0.16 0.54,0.25 0.45,-0.64 0.67,-0.11 0.36,-0.34 -0.4,-0.81 0.05,-0.23 0.69,-0.52 -0.02,-0.22 -0.51,-0.25 -0.76,0.34 -0.2,-0.45 0.16,-0.96 -0.35,-0.19 -0.16,-0.29 -0.02,-0.82 0.34,-1.31 1.84,-0.2 0.78,-0.49 0.04,-0.23 -0.33,-0.43 0.31,-0.63 0.67,0.11 0.43,-0.23 0.51,-0.59 0.67,0 0.2,-0.59 0.45,-0.41 0.58,-0.18 0.78,0.02 0.6,-0.5 0.07,-0.31 -0.47,-0.34 -0.11,-0.34 -0.67,-0.79 -0.99,0.31 -0.31,-0.47 0.31,-0.38 0.09,-0.41 0,-0.49 -0.23,-0.14 0,-0.38 0.6,-0.52 0,-0.43 0.18,-0.34 -0.18,-0.27 -0.51,-0.13 -0.04,-0.18 0.96,-0.77 0.25,-1.06 1.59,-1.06 0.34,-0.83 0.61,0.65 0.04,0.41 1.23,-0.09 0.81,-0.77 1.03,-0.14 0.18,-0.34 0,-0.84 0.13,-0.25 0.81,-0.67 0,-0.2 -0.71,-0.52 -0.05,-0.18 0.42,-2.81 0.63,-1.26 0.34,0.02 0.4,0.63 0.4,-0.58 -0.58,-1.01 -0.13,-1.1 -0.38,-0.47 -0.16,-0.86 0.05,-1.55 0.14,-0.71 0.52,-1.04 0.04,-0.56 -0.05,-0.18 -0.78,-0.56 -0.13,-0.31 0.85,-0.23 0.45,-0.41 0.67,-2.08 0,0 0.01,-0.19 z"
     title="Kalimantan Utara"
     id="ID-KU" />
  <path
     d="m 148.27571,209.52789 0.65,-0.05 0.05,0.51 0.43,0.03 0.38,0.48 0,0.54 -0.43,0.4 0,0.21 0.35,0.03 0.75,0.7 0.3,-0.35 0.16,-0.89 0.51,0.38 1.4,-0.16 0.24,-0.21 0.19,0.05 0.08,0.24 0.91,0.27 1,-0.54 0.13,-0.38 0.38,-0.08 0.46,0.27 0.4,0 0.3,-0.19 0.4,0.38 0.35,-0.11 0.73,-0.94 0.03,-0.35 -0.11,-0.35 -0.67,-0.62 -0.05,-0.83 -0.54,-0.32 0.27,-0.78 0.65,-0.64 -0.3,-2.71 0.27,-0.83 0.27,-0.08 0.08,-0.38 0.8,-0.56 0.51,-0.59 0.62,0.05 0.62,-0.51 1.21,-0.48 0.67,-0.56 0.4,0.51 0.22,0.05 2.21,0.11 1.48,-0.24 0.08,-0.35 1.13,-0.56 0.62,-0.24 0.62,0.03 0.38,-0.51 0.62,-0.43 0.32,-0.96 0.3,-0.32 0.38,-0.05 -0.3,-0.35 0.43,-0.43 0.27,-1.07 0.22,0.13 0.16,-0.08 0.11,-0.51 0.54,-0.27 0.67,0.24 0.7,-0.64 0.22,-0.48 -0.27,-0.62 0.4,-0.32 0.11,-0.56 0.35,-0.46 0.22,0.13 0.3,1.07 0.32,-0.24 0.54,-0.11 0.32,0.08 0.11,0.72 0.78,-0.05 0.19,0.27 0.59,0 -0.13,0.8 0.13,0.16 0.4,-0.16 0.35,0.27 -0.05,0.46 0.24,0.19 0.32,-0.19 0.11,0.08 0.11,0.32 -0.38,0 0.46,0.38 0,0.24 0.3,0.32 -0.4,0.54 -0.05,0.29 0.24,0.05 0,-0.27 0.24,0.13 0.46,-0.05 0.08,0.05 -0.3,0.29 0,0.24 0.65,0 0.03,0.24 0.27,0.11 -0.11,0.46 0.19,0.13 0.75,0.08 0.3,-0.13 0.05,-0.27 0.22,-0.05 0.51,0.27 0.29,0.55 0,0 -0.19,2.7 1.46,2.41 0.05,0.33 0,1.25 -0.34,0.83 0.02,0.35 0.49,0.48 -0.6,1.22 -0.36,1.87 0.18,0.86 0.49,0.62 0.11,0.38 -0.04,0.22 -0.49,0.26 -0.27,1.24 0.15,3.61 -0.15,0.53 -0.49,0.33 -0.13,0.53 0.09,2.17 -0.17,1.61 0.21,0.73 -0.58,2.13 0.07,1.18 -0.36,1.05 -0.79,1.12 -0.27,0.11 -0.16,-0.97 -1.66,-0.22 -0.35,-0.27 -0.2,-0.51 0.02,-0.51 0.18,-0.34 -0.09,-0.23 -0.58,-0.55 -0.53,0 -0.2,-0.24 -1.38,-0.77 -0.83,-0.78 -0.27,-0.71 -1.16,-1.73 -0.33,-0.07 -0.35,0.15 -0.16,0.31 0,1.77 -0.13,0.27 -0.73,-0.25 -0.6,0.41 0.39,0.49 0.01,0.32 0.32,-0.01 -0.48,0.34 0.2,0.22 0.01,0.35 0.43,0.31 -0.09,0.12 -0.63,0.01 -0.37,0.4 0.26,0.46 0.75,-0.08 -0.51,0.53 -0.57,0.1 -1.68,-0.92 -1.68,-0.7 -3.02,-1.91 -0.74,-0.58 -0.79,-0.96 -0.56,0.02 -1.04,-0.31 -0.86,0.4 -0.46,0.4 0.41,0.26 0.13,0.58 1.01,1.21 0.37,0.25 0.29,0.53 -0.02,0.35 -0.16,0.11 1.18,1.77 -0.11,0.29 0.44,1.17 -0.09,0.2 -2.48,0.13 -0.37,-0.21 -0.08,-0.23 0.31,-0.16 -0.18,-0.73 -2.12,-1.93 -0.41,-0.72 -0.84,-0.62 -1.18,-0.55 0.33,-0.46 -0.94,-1.15 -2.96,-2.09 -1.48,-1.71 -0.12,-1.03 -0.32,-0.3 -1.31,-0.29 -0.04,-0.42 0.53,-0.55 -0.16,-0.49 -0.4,-0.47 -0.24,-0.23 -0.36,0.02 -0.47,-0.62 -1,-0.75 -0.31,0 -0.02,0.2 -0.18,0.04 -0.18,-0.11 0.07,-0.71 -0.78,-0.66 -0.71,0.04 -0.64,-0.55 -0.53,-0.13 0,0 0.18,-0.53 0.32,-0.05 0.57,-0.54 0.43,-0.08 0.51,-0.4 0.13,-0.51 0.81,0.05 0.11,-0.11 0,0 0.12,-0.06 z"
     title="Lampung"
     id="ID-LA" />
  <path
     d="m 584.81571,269.62789 -1.56,-0.07 -1.47,-0.72 -0.16,-0.33 1.05,-0.38 1.36,0.07 1.03,0.51 0.06,0.52 -0.31,0.4 z m -20.27,-2.88 1.84,0.65 1.74,0.15 0.87,-0.15 0.44,0.27 0.03,0.25 -1.58,1.67 -0.19,0.05 -3.38,-1.12 -0.48,-0.3 -0.68,-1.31 1.39,-0.16 z m 51.21,4.36 -0.67,0.05 -0.01,-0.23 1.59,-1.72 1.23,-0.67 0.59,-0.99 0.9,-0.99 0.33,-0.09 2.52,0.81 -0.63,0.62 -3.16,1.22 -1.08,0.77 -0.15,0.44 -1.15,0.74 -0.31,0.04 z m -17.94,-5.06 -1.26,-0.3 -1.91,-2.34 -0.14,-0.39 0.15,-0.73 0.1,-0.38 0.28,-0.31 1.63,-0.22 2.05,0.55 0.39,0.32 0.34,1.44 -1.63,2.36 z m -52.72,-6.75 0.81,0.01 0.43,1.34 -1.41,0.06 -1.68,0.51 -0.9,0.64 -0.97,1.19 -1.47,0.78 -2.43,-0.28 -2.73,-0.54 -1,0.02 -2.3,0.48 -2.23,1.79 -0.3,0.06 -0.18,-0.25 0.7,-2.67 2.76,-3.36 3.69,1.09 2.65,-0.46 1.24,-1.07 1.29,-0.6 2.3,-0.58 0.21,0.15 0.08,0.67 1.44,1.02 z m 11.67,-0.35 -0.26,0.13 -0.34,-0.07 -0.24,-0.41 0.37,-2 0.36,-0.23 1.69,0.55 0.06,0.26 -0.13,0.7 -1.51,1.07 z m 63.64,-2.43 -1.34,-0.42 -0.23,-0.53 0.31,-0.48 0.52,-0.19 2.33,-0.24 0.21,0.14 -0.74,0.9 -1.06,0.82 z m 11.54,-5.24 -0.73,0.31 -0.38,-0.07 -0.61,0.5 0.67,3.27 0,0.71 -0.85,2.56 -1,1.3 -2.96,2.18 -0.99,1.6 -0.06,1.26 -0.2,0.34 -0.46,0.24 -2.88,-0.28 -0.48,-0.24 -0.42,-2.3 1.82,-3.14 -0.23,-0.51 1.05,-2.85 1.2,-1 0.47,-0.18 0.91,-0.86 1.23,-1.49 1.36,-2.4 0.76,-0.41 1.3,-0.14 0.98,0.49 0.5,1.11 z m 3.24,-1.76 0.9,1.34 0.15,0.64 -0.27,0.52 -0.18,0.05 -0.84,-0.58 -0.41,-0.89 -0.99,-0.18 -1.17,0.26 -0.51,-0.1 -0.14,-0.22 0.1,-0.48 0.29,-0.2 3.07,-0.16 z m -56.61,1.75 -0.49,0.17 -1.51,-0.94 -0.23,-0.41 0.06,-0.21 0.32,-0.36 1.22,-0.74 1.39,0.76 0.08,0.2 -0.4,0.99 -0.44,0.54 z m 108.06,-14.83 -0.3,0.33 -0.63,1.45 -0.1,0.66 -0.63,1.22 -0.26,-0.23 -0.46,0.07 -0.07,0.4 0.17,0.46 0.3,0.17 0,0.4 -0.33,0 -0.33,0.2 -0.13,0.69 -0.66,1.02 -0.53,0.5 -0.3,0 -0.56,-0.43 0.07,-0.46 0.5,-0.46 0.33,-0.79 0.07,-0.83 0.4,-0.59 -0.3,0.03 -0.23,-0.3 -0.33,-0.89 0.1,-0.5 0.66,-0.46 0.73,-0.26 -0.03,-0.73 0.17,-0.23 0.69,-0.33 0.3,-0.53 0.99,-0.79 0.53,0.03 0.3,0.3 -0.13,0.88 z m -36.79,-7.18 -0.61,0.25 -0.82,-0.26 -0.44,-0.44 0.05,-1.24 -0.23,-2.15 -0.48,-1.37 0.11,-0.32 1.12,-0.32 1.81,3.45 0,1.13 -0.51,1.27 z m 33.85,-4.39 0.1,1.02 0.4,1.09 -0.63,0.13 0,0.3 1.32,0.66 -0.03,0.33 -0.17,0.26 -0.4,0.1 -0.76,-0.33 -0.03,0.5 0.4,0.26 0.07,0.23 -0.07,0.43 -0.26,0.13 -0.36,-0.07 -0.63,-0.5 -0.17,0.13 0,0.3 0.93,0.66 0.2,0.36 0.56,0.33 0.36,0.59 -0.36,2.31 -0.3,0.92 -0.66,1.12 -1.26,0.66 -0.5,-0.1 -0.23,0.2 0.36,0.99 0.53,0.33 -0.07,0.5 -1.09,0.99 -0.89,-0.26 -0.33,0.17 -0.23,0.56 0.1,0.33 0.5,-0.17 -0.03,0.5 -0.63,1.02 -0.69,0.46 -1.32,1.52 -0.03,0.66 -0.5,0.63 -2.05,0.89 -0.3,0.33 -0.46,-0.05 -0.36,-0.89 -0.33,-0.3 -0.69,0 -0.76,-1.32 0,-0.36 0.23,-0.2 0.36,-1.52 0.23,-3.11 0.3,-0.76 -0.03,-0.43 0.3,-0.99 -0.13,-1.75 -0.43,-1.52 0.66,-0.07 -0.43,-1.19 0.23,-0.56 0,-0.5 0.43,-0.36 0.17,0.17 0,0.33 0.26,0.03 0.5,-0.3 0.5,0 0.1,0.66 0.2,0.17 0.33,-0.1 0.46,-0.46 0.53,-1.32 0,-0.2 -0.5,-0.3 0.03,-0.3 0.17,-0.3 0.53,-0.4 0.07,-0.33 0.4,-0.33 0.26,-0.63 -0.07,-0.23 -0.3,-0.13 -0.5,0.3 -0.73,-0.59 -0.83,-0.1 -0.5,-0.53 0.07,-0.33 0.63,-0.69 0.99,0.63 0.36,0.03 1.29,-0.99 0.63,-1.65 0.76,-0.5 0.07,-0.63 -0.2,-0.86 0.17,-0.46 0.89,-1.22 0.63,-0.17 0.36,0.2 0.96,1.65 0.5,0.43 0.03,0.33 0.43,0.66 0.03,1.12 0.83,1.06 -0.07,0.5 -0.41,0.19 z m -30.73,3.18 -1.83,2.38 -0.17,-0.05 -0.01,-0.31 1.61,-5 0.34,-0.6 0.59,-0.56 2.22,-5.58 0.41,-0.17 0.57,0.08 0.33,0.7 -1.35,4.39 -0.53,0.65 -0.85,0.5 -1.17,1.6 -0.28,1.01 0.12,0.96 z m -76.67,-38.78 -2.08,0.41 -0.13,-0.13 0.26,-0.58 -0.01,-0.98 0.53,-0.39 1.21,0.12 0.92,0.91 -0.02,0.2 -0.68,0.44 z m 1.74,-1.65 0.82,0.29 0.36,-0.65 0.26,0.03 0.29,0.78 0,1.19 -1.44,0.22 -0.22,-0.09 -1.2,-1.68 -0.03,-0.31 0.22,-0.21 0.26,-0.02 0.68,0.45 z m -4.99,1.8 -0.64,1.16 -1,0.84 -2.11,0.61 -0.38,-0.04 1.81,-1.71 0.22,-0.45 -0.28,-0.12 -3.66,2.28 -0.75,-0.05 -0.42,-0.53 -0.03,-0.84 0.9,-0.99 1.08,-0.69 2.71,-0.52 0.77,-0.95 0.71,-0.29 0.55,0.13 0.57,0.33 0.15,0.24 -0.2,1.59 z m -12.15,-4.48 -1.94,-0.56 -0.69,-0.68 0.75,-0.6 0.78,0.1 0.94,0.88 0.46,0.66 -0.3,0.2 z m 2.43,-1.91 -1.74,-0.01 -0.6,-0.5 1.21,-1.1 0.83,-0.13 0.58,0.46 -0.04,1.13 -0.24,0.15 z m -13.48,-1.88 1.87,1.18 0.21,0.97 -1.03,-0.05 -0.22,0.36 0.2,0.74 0.75,0.68 0.53,-0.2 0.31,-0.33 2,0.66 -0.41,4.13 -0.34,0.63 -0.54,0.16 -0.66,-0.18 -0.72,0.18 -1.55,0.64 -2.58,1.38 -3,0.93 -3.2,-1.14 -2.18,-1.01 -2.42,-1.63 -3.43,-3.25 -0.47,-1.3 -0.14,-2.87 0.27,-0.56 1.23,-0.84 0.41,0.09 0.43,0.6 0.57,0.47 0.61,0.03 0.55,-0.75 0.68,-0.38 2.29,-0.6 5.55,-0.22 1.55,0.26 2.88,1.22 z m 48.47,-4.08 3.87,1.54 1.22,0.06 4.28,-0.38 0.66,0.17 3.68,2.61 0.71,1.81 0,1.37 0.27,0.91 0.45,0.52 1.21,-0.04 0.83,0.2 0.64,0.64 0.82,2.39 -0.07,0.62 -0.6,0.85 -0.25,2.54 0.15,0.81 -3.7,-1.45 -1.01,-1.06 -2.76,-1.61 -4.57,-1.54 -2.47,-1.26 -0.56,-0.74 -0.03,-0.85 -0.79,-0.63 -0.4,-0.13 -4.09,-0.31 -2.35,-0.33 -0.29,0.32 0.12,0.54 0.73,0.86 0.19,0.56 -0.25,0.57 -0.47,0.12 -3.66,-0.91 -1.05,-0.08 -1.63,-0.62 -0.75,-0.46 -2.88,0.12 -0.32,-0.26 0.16,-0.39 0.69,-0.62 0.04,-0.67 -0.69,-0.49 -0.88,-0.13 -1.92,1.21 -1.47,1.37 -0.25,0.47 -1.02,0.86 -2,0.44 -0.47,-0.02 -0.65,-0.27 -0.49,-0.42 -1.76,-2.61 -1.47,-0.99 -0.62,-2.36 -0.69,0.02 -0.78,0.79 -0.62,1.51 -0.33,2.23 -0.46,0.64 -0.43,0.11 -0.93,1.67 -0.33,1.39 -0.16,-0.25 -0.25,-1.04 0.52,-1.15 0.12,-1.25 -0.87,-1.35 -0.45,-1.37 2.21,-1.72 3.26,-3.96 3.97,0.1 2.83,-0.13 4.95,0.18 2.13,-0.48 0.88,-0.71 0.36,0.03 0.32,0.19 0.13,0.35 -0.03,1.35 0.53,0.61 0.55,0.32 1.38,-0.29 2.31,-1.47 0.33,-0.27 0.18,-0.7 0.48,-0.21 2.13,-0.15 1.78,0.54 2.45,1.02 0.45,0.6 z"
     title="Maluku"
     id="ID-MA" />
  <path
     d="m 533.85571,169.61789 -0.51,0.08 -0.53,-0.3 -0.47,-0.59 -0.35,-0.72 -0.25,-1.65 -0.89,-1.29 -0.62,-2.48 0.44,-1.09 0.25,-0.4 0.36,-0.23 0.59,0.08 0.79,0.69 0.02,0.43 -0.53,1.47 -0.03,0.61 2.04,4.47 -0.31,0.92 z m -10.97,-11.5 3.77,0.32 1.31,-0.17 0.54,-0.32 3.94,-0.12 6.23,0.53 -0.25,0.38 -1.41,0.6 -4.7,0.53 -8.89,0.55 -2.06,-0.97 -0.13,-0.22 -0.01,-0.83 0.63,-0.73 0.59,-0.09 0.18,0.38 0.26,0.16 z m -8.31,-1.81 0.97,0.34 1.85,-0.5 2.98,0.71 0.48,0.98 0.03,1.67 -0.38,-0.13 -2.39,-0.08 -1.8,0.27 -0.45,0.23 -0.14,0.58 -0.38,0.12 -2.51,-0.82 -1.18,0.27 -1.64,0.97 -2.04,0.57 -0.87,0.18 -2.05,0.06 -1.33,-2.3 -0.02,-1.07 0.7,-2.15 0.48,-0.55 2.34,-0.46 1.81,-0.01 5.54,1.12 z m 50.59,-4.71 3.99,2.32 0.53,0.45 0.29,0.51 0.03,0.43 -0.36,0.76 -0.84,0.46 -0.53,0.06 -6.1,-0.48 -1.14,0.66 -1.66,0.25 -1.94,-0.89 -0.65,-0.53 -0.27,-0.44 0.28,-1.04 -0.07,-0.5 0.22,-1.05 0.37,-0.73 0.3,-0.34 0.32,0.25 2.91,-1.8 1.61,0.31 2.71,1.34 z m -4.58,-2.91 -2.06,0.19 -0.67,-0.45 0,-0.18 0.86,-0.79 0.7,-0.24 1.8,0.72 -0.63,0.75 z m -5.13,-7.96 -0.7,0.24 -2.02,-0.46 -0.13,-0.19 0.02,-0.49 0.58,-1.84 0.24,-0.24 0.42,-0.1 0.45,0.1 0.65,1.22 0.49,1.76 z m 4.38,-8.13 1.94,2.51 -0.31,0.95 -0.7,0.67 -0.38,0.81 0.06,0.48 0.73,1.14 0.54,0.31 0.63,-0.38 1.23,-0.18 1.1,0.49 0.77,1.02 -0.06,0.51 -1.34,1.1 -1.06,0.29 -1.36,-0.58 -1.21,-1.47 -2.12,0.9 -0.44,-0.15 -0.34,-0.6 -0.61,-2.67 -1.72,-1.82 -0.23,-1.01 0.53,-1.97 0.87,-0.22 0.72,0.64 1.19,-0.26 0.88,-0.71 0.69,0.2 z m -6.72,3.57 -1.15,-0.07 -0.16,-0.44 -0.02,-3.52 0.65,-0.47 1.6,-0.17 0.4,0.46 0.38,1.67 -0.46,2 -1.24,0.54 z m 11.9,-40.140005 0.47,0.17 0.33,-0.09 0.42,0.12 0.96,0.87 0.27,0.5 0.43,3.340005 -0.82,2.98 -1.41,2.47 -1.27,1.05 -3.16,2.16 -0.39,0.59 0.05,1.02 0.42,0.71 1.68,1.19 0.69,0.29 0.86,-0.13 1.26,-0.95 0.2,-2.27 0.79,-1.33 1.11,-0.85 0.88,-0.11 0.78,0.14 0.57,-0.29 0.49,-1.03 -0.15,-0.47 -0.33,-0.27 -0.43,-0.05 -0.21,-0.82 1,-1.59 3.22,-2.23 1.17,-0.49 1.84,-0.51 1.36,-0.200005 1.02,0.03 0.39,0.07999 0.26,0.24 -0.47,7.82 -0.58,0.67 -3.78,2.21 -2.54,0.74 -1.49,1.48 -0.01,0.44 0.42,0.85 1.08,0.93 0.87,0.5 4.13,1.49 0.75,-0.03 0.75,0.16 0.32,2.48 -0.17,0.88 0.66,0.48 1.87,0.5 0.78,0.64 0.53,1.02 -0.89,-0.66 -0.67,-0.25 -4.69,-1.1 -1.57,-1.32 -1.61,-0.01 -1.38,0.2 -1.14,-0.3 -0.59,-0.34 -0.34,-0.49 -1.5,-0.26 -2.01,-0.18 -0.63,0.38 -0.26,0.33 -0.47,2.33 0.48,0.38 0.3,2.37 -0.69,1.13 0.04,1.35 2.61,6.84 0.99,1.85 0.76,1.01 1.31,2.23 3.26,3.24 -2.07,-0.11 -0.51,-0.17 -0.38,-0.36 0.13,-0.35 -1.73,-1.32 -1.49,-0.61 -0.54,-0.44 -1.36,-3 -1.44,-2.4 -2.42,-1.36 -0.95,-1.46 0.64,-4.83 -0.22,-2.24 -0.55,-2.46 -0.65,-0.36 -0.83,-0.88 -0.76,-2.32 -0.07,-0.95 0.39,-1.96 0.73,-0.76 0.54,-1.08 -0.08,-0.52 -1.85,-0.55 -0.2,-0.3 0.26,-0.98 -0.47,-1.64 -1.4,0.26 -0.13,-0.39 0.11,-2.59 2.16,-3.91 0.13,-1 -0.15,-0.38 0.75,-3.76 2.14,-3.19 3.77,-4.02 0.66,-0.56 1.85,-0.01 -0.24,1.12 -1.61,2.44 -0.42,0.5 -0.47,0.15 -0.69,0.55 -0.09,1.56 0.33,0.38 z m 10.85,-4.18 -1.92,0.09 -1.91,0.47 -0.54,-1.42 -0.32,-2.51 0.1,-1.04 1.03,-1.92 0.95,-1.18 1.5,-1.46 2.22,-1.05 0.25,0.05 1.88,2.57 0.15,0.79 -1.28,3.75 -0.89,1.6 -0.98,1.12 -0.24,0.14 z"
     title="Maluku Utara"
     id="ID-MU" />
  <path
     d="m 416.33571,271.95789 0.12,0.32 0.67,-0.3 -0.04,0.16 0.29,0.34 -0.27,0.41 -0.33,-0.23 -0.14,0.32 -0.19,0.07 -0.15,-0.16 -0.15,-0.95 0.19,-0.11 0,0.13 z m -44.16,-0.61 0.05,0.4 -0.18,0.3 -0.07,0.7 -0.57,0.51 -0.42,1.71 -1.6,2.38 -0.22,0.58 -0.77,0.98 -0.1,0.58 0.65,0.02 0.5,0.35 0.37,0.08 -0.47,0.63 -0.62,0.2 -0.1,-0.18 -0.23,0.03 -0.45,0.3 -0.62,-0.02 0.47,-1.48 -0.85,0.18 -0.4,0.38 0.1,0.53 -0.1,1.03 -0.4,-0.03 -0.17,-0.35 -1.17,-0.4 -0.37,0.13 -1.12,-0.18 -0.27,0.23 -0.4,-0.1 -0.15,-0.75 -0.3,-0.05 -0.87,0.18 -0.25,0.23 -0.4,-0.08 -0.27,-0.23 -0.22,0.05 -0.13,0.38 -0.3,0.08 -0.6,-0.43 -0.55,-0.65 -0.38,0.08 -0.45,-0.2 -0.62,0 -0.35,-0.4 -0.2,-0.63 0.4,-0.75 0.35,-0.08 0.07,0.38 0.77,0.43 0.3,0 0.57,-0.58 0.42,-0.05 0.45,0.25 0.27,-0.2 0,-0.18 0.32,0.02 0.25,-0.25 0.15,-1.61 -0.05,-1.58 -0.55,-0.54 -0.17,-0.78 0.45,-0.65 0.82,-0.48 0.1,-0.5 0.3,0.1 0.05,-0.15 0.97,-0.43 0.5,-0.78 0.9,-0.7 1.65,-0.6 1.12,0.1 0.8,0.25 0.45,0.3 2.4,0.55 1.4,1.13 0.11,0.31 z m 15.05,-3.68 1.15,-0.07 0.44,0.25 0.09,0.21 -1.26,0.92 -0.84,1.84 -0.7,0.95 -1,-0.63 0.61,-1.24 -0.19,-0.38 -0.24,-0.01 0.1,-0.57 -0.09,-0.66 0.58,-0.47 0.74,-0.32 0.61,0.18 z m 25.53,1.79 -0.69,0 -0.49,-0.4 -0.04,-0.9 0.32,-0.55 0.51,-0.37 0.79,0.08 0.39,0.4 0.15,0.53 -0.26,0.7 -0.41,0.46 -0.27,0.05 z m -19.25,-2.66 1.12,-0.13 0.4,0.2 0.45,-0.08 1.3,0.5 0.05,0.85 0.32,1.03 0.52,0.55 0.22,0.05 0.38,0.95 1.2,0.63 0.32,0.02 0.38,-0.35 0.67,-0.2 0.3,-0.65 1.07,-0.88 0.7,0 0.28,0.28 0.87,0.03 1.55,0.48 0.52,0.85 0.08,0.53 -0.13,1.56 -0.4,0.6 0.08,0.43 0.62,-0.2 0.22,-0.4 0.13,-0.8 -0.27,-0.4 0.05,-0.43 0.45,-0.85 0.33,-0.4 1.02,-0.73 0.42,0 0.17,0.23 1.02,-0.08 1.6,0.4 -0.17,0.68 0.08,0.45 0.95,1.43 0.05,0.95 -0.54,0.25 0.06,0.37 -0.16,0.21 0.39,0.62 -0.03,0.79 0.28,0.18 0.41,0 0.4,-0.28 0.54,-0.1 -0.36,-0.56 0.39,0.05 0.25,-0.15 0.08,-0.35 0.32,-0.2 0.33,0.5 -0.13,0.68 -0.33,0.45 0.15,1.13 -0.65,0.53 -0.35,-0.1 -0.33,0.13 -0.9,-0.3 -1.2,0.23 -0.52,-0.65 -0.6,-0.4 -0.47,0.2 -0.15,0.35 -0.25,0.05 -0.8,-0.25 -0.62,0.05 -0.17,-0.18 -0.38,0.2 -0.2,0.38 -0.53,0.25 0.1,0.13 0.52,0.23 2.75,-0.02 0.8,0.45 0.17,0.45 -0.4,0.33 -1.37,0.18 -0.47,-0.13 -0.77,-0.5 -0.85,-0.2 -1.22,0.23 -2.22,1.03 -1.07,0.25 -1.25,-0.48 -0.33,-0.73 0.11,-0.64 0.65,-0.8 0.08,-0.35 -0.15,-0.28 0.25,-0.43 -0.17,-0.48 -0.28,-0.4 -0.15,0 -0.1,0.18 0.07,0.55 0.15,0.1 -0.13,0.28 -0.3,0.2 -0.42,-0.13 -0.38,0.58 -0.65,0.3 -0.13,0.53 -0.47,0.11 -1.37,1.38 -0.92,0.38 -0.82,-0.6 -0.3,0 -0.27,0.23 -0.73,0.05 -0.32,0.6 -0.5,0.25 -0.35,0 -1.07,0.63 -0.62,-0.23 -0.18,-0.2 0,-0.3 -0.65,0.2 -0.15,0.28 -0.52,0.03 -0.3,-0.25 -0.3,0 -0.47,0.13 -2.4,1.36 -2.37,0.8 -1.3,0.08 -1.65,-0.55 -1,0.05 -0.97,1.01 -1.67,0.4 -1,-0.35 -0.32,-0.4 -0.65,-0.13 -0.37,0.25 -1.92,-0.73 -0.79,-0.48 -0.3,-0.5 0.23,-0.3 0.05,-0.38 -0.13,-0.23 0.17,-0.85 0.33,-0.05 0.22,-0.23 -0.08,-0.4 0.77,-0.15 -0.15,-0.55 -0.65,-0.98 0.27,-0.23 -0.42,-1 0.67,-1.41 0.47,-0.13 0.1,-0.2 -0.22,-0.83 0.47,0.33 1.58,-0.25 2.32,-1.58 0.67,-0.88 0.5,-0.15 0.3,0 0.97,0.6 0.23,-0.05 2.95,1.2 0.2,-0.48 0.45,-0.4 0.62,-0.23 0.45,0.15 1.17,-0.13 0.25,0.28 0.4,0.02 0.47,0.48 0.62,-0.05 0.32,0.95 -0.15,0.25 -0.62,0.18 -0.08,0.18 0.18,0.25 0.47,0.23 0.9,-0.08 -0.32,-1.3 0.4,-0.13 0.37,0.95 0.55,0.02 0.05,0.45 -0.8,0.08 0.32,0.38 -0.1,0.6 0.32,1.21 0.3,0.45 1.5,-0.3 1.3,0.55 0.35,0 1.47,-1.21 1.37,-0.3 0.67,0.08 0.37,0.35 1.57,-0.63 -0.2,-0.75 -0.38,-0.1 -0.13,-0.35 -0.57,-0.15 -0.15,0.25 -0.35,-0.58 -0.62,-0.38 -0.3,-0.5 -0.37,0.1 -0.5,-0.73 -1.67,0.2 -2.92,-1.86 -0.8,-1.03 -0.92,-0.83 -0.17,-0.35 0.32,-1 1.15,-0.83 0.7,0.05 1.7,-0.8 0.55,0.38 z"
     title="Nusa Tenggara Barat"
     id="ID-NB" />
  <path
     d="m 487.54571,308.45789 0.71,-0.08 0.12,0.16 -1.19,1.4 -0.37,0.13 0.13,0.18 1,0.14 0.21,0.82 -0.48,0.59 -0.94,-0.03 -0.59,0.29 -0.29,0.36 -0.77,0.29 -0.18,0.34 0.07,0.36 -0.37,0.86 -0.26,-0.09 -0.37,0.24 -0.48,-0.33 -0.39,-0.05 -0.5,0.28 -0.35,0.49 -1.76,0.09 -0.57,0.41 0.34,0.34 -0.29,0.53 -0.38,0.01 -0.12,-0.3 -0.46,0.04 -0.08,-0.16 -0.6,0.15 -0.12,0.37 -0.5,-0.3 -0.09,-0.49 0.14,-0.8 -0.46,-0.88 0.13,-0.37 0.85,-0.37 0.65,-0.04 0.63,-0.33 0.73,0.11 0.37,-0.22 0.78,-0.09 1.41,-1.37 0.51,0.04 0.48,-0.32 0.22,-0.65 0.44,0.03 -0.07,-0.4 0.83,-0.88 1.73,-0.78 0.2,-0.83 0.61,0.63 -0.33,0.24 0.07,0.24 z m -24.85,-1.04 0.71,0.12 0.16,0.18 -0.19,1.32 -0.3,0.35 -0.58,0.18 -0.57,0.6 -0.74,0.46 -0.61,0.1 -0.51,-0.25 -0.99,0.09 -1.1,-0.67 2.61,-1.46 0.22,-0.83 0.41,-0.25 0.67,-0.22 0.81,0.28 z m 26.17,-4.8 0.53,-0.11 0.09,0.45 -0.78,0.26 -0.12,0.38 -0.4,0.22 -0.17,-0.01 -0.01,-0.33 -0.44,-0.04 0.01,0.41 0.28,0.14 0.14,0.34 -0.09,0.29 0.13,0.34 -0.43,-0.06 0.11,0.28 0.2,0.07 -0.11,0.42 -0.4,-0.01 -0.14,-0.47 -0.19,-0.05 -0.38,0.07 -0.25,0.48 -0.15,0.02 -0.25,-0.44 0.07,-0.53 -0.15,-0.26 0.43,-0.58 0.52,-0.27 0.52,-0.87 0.15,-0.58 0.99,-0.39 0.22,0.33 0.07,0.5 z m -59.68,-13.46 0.37,0.25 0.47,0.87 0.42,0.37 0.49,0.15 1.01,-0.22 0.27,0.12 0.39,0.6 0.12,0.47 0.07,1.21 0.39,0.5 0.69,0.05 0.37,0.45 0.2,0 0.71,-0.4 1.72,-0.42 0.47,0.55 0.07,0.42 1.7,0.87 0.3,0.87 1.18,2.21 1.01,0.35 1.06,0.62 0.49,0.7 0.34,1.07 -0.22,0.8 -0.69,0.6 -0.47,0.07 -0.62,0.94 -0.86,0.57 -0.62,0.02 -0.42,0.35 -1.03,-0.2 -0.49,0.12 -0.91,0.47 -0.07,0.35 -0.25,0.27 -0.32,0.02 -0.79,-0.45 -0.57,-0.55 -1.45,0.05 -0.71,-0.12 -0.42,0.1 -1.11,-0.5 -0.74,-0.72 -0.37,-0.12 -0.74,-0.9 -0.44,-0.1 -0.15,-0.15 0.17,-0.35 -0.25,-0.62 -1.04,-1.19 -0.67,-0.2 -0.07,-0.32 -0.47,0 -0.05,-0.47 -1.28,-0.2 -0.27,0.07 -0.3,-0.45 -1.22,-0.81 -0.25,-0.3 -0.25,-0.75 -0.32,0 -0.31,0.23 -0.22,-0.37 -0.49,-0.2 -1.21,-0.17 -0.84,-0.3 -0.94,0.4 -0.27,0.5 -1.01,-0.52 -0.37,0.1 -0.22,-0.35 -1.55,-0.12 -0.57,0.1 -0.12,-0.15 -2,-0.67 -0.42,-0.3 -1.01,-1.37 -0.67,-0.5 -0.32,-0.55 0.64,-1.09 0.57,-0.55 0.67,-0.4 1.45,-0.35 1.13,-0.67 0.29,0.07 0.25,0.27 1.01,-0.5 0.49,-0.07 0.76,0.32 1.06,0 0.91,-0.3 1.26,0.32 0.79,-0.52 1.03,-0.02 0.74,0.52 1,0.22 0.34,-0.07 0.59,0.25 0.59,-0.55 1.18,-0.72 0.57,-0.84 0.2,-0.05 0.54,1.02 0.9,0.96 z m 85.11,-7.52 0.2,0.08 -0.3,0.63 -0.01,0.52 0.23,0.36 0.51,0.25 0.45,-0.01 0.67,-0.52 0.61,-0.17 0.32,-0.34 0.28,-0.63 0.41,0.45 0.26,0.05 0.61,0.51 0.02,0.85 -0.26,0.89 0.15,0.75 -0.69,0.08 -0.64,0.38 -0.03,0.14 -0.72,-0.56 -1.04,0.02 -0.28,0.57 -0.05,0.39 0.26,1.08 0.97,0.67 0.04,0.58 0.48,0.56 0.16,1.19 0,0 -0.91,0.65 -0.77,0.86 -0.17,1.64 -0.53,0.56 -1.11,0.46 -0.51,0.45 -1.46,1.86 -0.61,1.02 -0.67,0.25 -0.8,0.79 -1.89,1.1 -0.65,1.39 -1.42,1.07 -0.57,0.26 -0.48,0.01 -3.42,-0.29 -0.48,0.09 -0.46,0.19 -0.51,0.51 -0.16,0.44 -0.78,0.47 -0.28,0.37 -1.01,0.13 -1.19,0.54 -0.25,0.31 -1.29,0.4 -0.77,0 -0.9,0.22 -0.54,-0.26 -0.3,0.01 -0.71,0.35 -0.27,-0.35 -0.97,-0.38 -1.36,0.51 0.04,-0.53 0.23,-0.19 0.38,-0.82 -0.13,-0.69 0.58,-0.22 0.07,-0.66 1.49,-0.63 0.61,-0.04 0.55,-0.38 1,-0.38 0.49,-0.86 -0.2,-0.28 -1.01,-0.35 -0.3,0.12 -0.59,-0.1 -0.42,0.18 -0.23,0.35 -0.3,-0.09 -0.12,-0.19 -0.01,-1.81 0.36,-0.47 0.28,-0.1 0.33,0.09 0.4,-0.48 0.11,-1.07 -0.45,-0.66 0.49,-0.2 0.19,-0.35 0.04,-0.64 -0.23,-1.16 1.2,-1.24 0.77,-0.31 0.15,-0.6 0.3,-0.26 0.19,0.02 0.48,-0.39 0.62,-0.2 0.33,-0.6 0.54,-0.18 0.09,-0.34 0.39,-0.28 0.19,-0.43 0.33,-0.27 0.87,-0.06 0,0 0.88,1.19 0.46,-0.02 0.26,0.32 0.41,-0.11 0.2,-0.48 0.7,-0.42 0.21,0.04 0.83,0.81 0.25,0.61 -0.14,0.86 1.21,-0.28 0.23,-0.5 -0.22,-0.45 0.55,-0.68 -0.12,-0.25 0.11,-0.3 0.17,0.02 0.31,-0.4 0.49,-0.07 0.14,-0.43 0.3,-0.15 -0.12,-0.56 0.2,-0.43 0.04,-0.59 0.19,-0.24 -0.03,-0.31 0,0 0.45,0.12 0.85,-0.09 0.88,-0.31 1.51,-1.21 0.08,-0.56 0.79,-0.09 0.96,-0.7 1.07,-0.24 0.52,-0.45 0.87,-0.3 z m -88.95,-2.35 -0.42,-0.02 -0.01,-0.27 0.26,-0.27 0.25,0.14 -0.08,0.42 z m -2.21,-0.28 -0.05,0.15 -0.6,-0.24 0.44,-0.22 0.21,0.31 z m -1.1,-2.63 -0.24,0.15 -0.15,-0.13 -0.31,0.05 -0.15,0.28 0.27,0.28 -0.2,0.01 -0.41,-0.41 1.06,-0.68 0.15,0.07 -0.02,0.38 z m 0.7,-0.78 0.29,0.01 -0.01,0.61 0.19,0.69 0.1,-0.21 0.47,-0.04 0.02,-0.24 -0.33,-0.35 0.4,0.15 0.17,-0.46 0.37,0.12 0.35,-0.19 0.51,-0.01 0.23,0.18 -0.12,0.58 -0.7,0.13 -0.12,0.38 -0.22,0.17 -0.19,0 -0.04,-0.23 -0.2,0.01 -0.23,0.37 -0.08,0.37 0.48,0.18 0.15,0.3 -0.05,0.28 -0.6,0.67 -0.27,-0.01 -0.04,-0.34 -0.26,-0.26 -0.74,0.31 -0.21,-0.67 0.27,-0.86 0.24,-0.12 0.41,0.11 -0.15,-0.5 -0.23,0.21 -0.15,-0.08 0.18,-0.11 0.04,-0.36 -0.43,-0.8 0.32,-0.13 0.18,0.14 z m 47.22,-3.16 0.58,0.33 0.11,-0.2 0.11,0.18 -0.14,0.53 -0.43,0.36 -0.57,-0.16 -0.36,-0.44 0.05,-0.52 0.65,-0.08 z m -50.22,0.41 -0.01,0.47 0.18,0.11 1.15,0.21 0.38,-0.19 -0.04,0.65 0.15,0.26 -0.14,0.02 -0.22,-0.3 -0.09,0.19 0.17,0.26 0,0.69 0.22,0.1 -0.91,0.13 0,-0.48 -0.37,-0.08 -0.05,0.29 -0.34,0.33 -0.37,0.03 0.18,0.35 0.25,-0.03 0.2,-0.23 0.05,0.13 -0.16,0.25 -0.04,0.15 -0.13,0.21 -0.39,-0.06 -0.33,0.46 0.38,0.45 -0.14,0.37 0.41,0.23 -0.52,0.25 -0.61,-0.48 -0.52,0.22 0.09,-0.5 0.39,-0.33 0.09,-0.61 -0.04,-0.21 -0.36,-0.28 -0.2,0.09 0.24,-0.5 -0.25,-0.25 0.28,-0.48 0.2,0.05 0.38,-0.2 0,-0.39 0.19,-0.04 -0.02,-0.23 -0.32,-0.13 0.42,-0.3 -0.03,-0.2 -0.2,-0.1 -0.05,-0.47 0.5,0.12 0.06,-0.44 0.29,0.44 z m 63.8,-0.41 0.08,0.32 -0.33,0.28 -1.33,0.5 -0.46,-0.02 -0.36,-0.21 -0.72,0.61 -0.78,1.45 -0.46,0.27 -0.41,-0.04 -0.28,-0.47 0.25,-1.02 1.08,-0.58 0.06,-0.5 0.43,-0.44 0.39,-0.03 0.39,0.23 0.32,-0.23 1.37,0 0.39,-0.21 0.37,0.09 z m -24.91,-2.28 0.2,0.03 0.22,0.49 -0.1,0.34 -0.26,0.15 -0.77,-0.25 -0.17,0.13 -0.08,-0.1 0.19,-0.14 0.22,-0.6 0.31,-0.14 0.24,0.09 z m 25.8,-1.04 0.13,0.09 0.21,-0.26 0.22,-0.04 0.36,0.31 0.62,0.05 0.59,0.32 -0.29,0.47 -0.23,0.08 0.06,1.02 -0.28,0.6 -0.96,0.12 -1.05,-0.18 -1.87,0.44 -0.41,-0.16 -0.77,0.15 -0.05,-0.72 0.61,-1.06 1.2,-0.69 0.68,-0.59 0.66,0.09 0.43,-0.26 0.14,0.04 0,0.18 z m 18.17,1.97 -0.84,1.05 -0.15,1.07 -1.34,1.24 -1.03,0.15 -0.23,-0.16 0.2,-0.81 -0.55,-1.3 -0.8,-0.04 -0.68,0.5 -0.01,0.17 -0.56,-0.16 -0.01,-0.21 0.48,-0.54 0.33,-0.98 1.63,-0.93 0.51,0.3 0.04,0.67 0.17,0.15 0.39,-0.11 0.64,-0.67 0.19,-0.46 0.66,-0.38 0.72,-1.22 0.42,-0.35 0.64,-0.01 0.23,0.19 0.09,0.39 -0.44,0.82 0.08,0.98 -0.19,0.35 -0.59,0.3 z m -7.27,-2.47 1,0.12 0.44,0.63 -1.47,0.55 -0.63,-0.16 -0.72,0.28 -0.38,0.48 -0.07,0.47 -0.59,0.6 -0.07,0.32 -0.4,0.48 -0.36,-0.04 0.03,-0.25 -0.15,-0.08 -0.43,0.01 -0.54,0.58 -0.47,0.24 -0.15,0.38 0.38,0.48 0.11,0.5 -0.53,0.62 -0.58,-0.04 -0.28,-0.7 -0.21,-0.09 -0.72,0.32 -0.47,0.73 -0.39,0.11 -0.78,-0.31 -0.2,-0.4 -0.52,-0.28 -0.41,0.35 -0.88,-0.13 -0.19,0.24 -0.35,-0.3 0.03,-0.42 0.38,-0.01 1.28,-1.07 0.43,-0.85 0.82,-0.27 0.21,-0.23 0.78,-0.13 0.59,-0.42 -0.74,-0.75 -0.42,-0.07 -0.98,0.17 0.6,-0.73 0.45,-0.2 0.28,0.24 0.64,0.08 0.48,-0.48 0.58,-0.11 0.63,0.09 0.12,0.09 -0.24,0.25 -0.12,0.47 -0.75,0.86 -0.04,0.27 0.94,0.32 0.71,-0.56 -0.01,-0.32 -0.31,-0.15 -0.01,-0.43 0.5,0 -0.07,0.35 0.08,0.16 0.58,-0.5 -0.17,-0.7 -0.38,-0.13 0,-0.32 0.7,-0.09 0.23,0.12 -0.04,0.4 0.71,0.15 0.13,-0.15 -0.12,-0.46 1.52,-0.93 0.98,0.75 z m 11.71,-1.52 1.44,0.1 -0.18,0.33 -0.02,0.69 0.25,0.16 0.83,-0.5 1.68,-0.32 1.33,0.26 1.46,0.03 0.77,-0.36 0.84,0.18 0.64,-0.15 0.93,0.05 0.7,1.39 -0.08,1.14 0.12,0.51 -0.38,0.33 -0.92,0.25 -3,0.12 -1.57,0.61 -1.08,0.07 -1.36,-0.16 -1.07,0.69 -0.88,0.2 -0.26,-0.31 -0.56,-0.13 -1.21,0.71 -0.16,-0.03 -0.07,-0.31 -0.88,0.1 -0.39,-0.38 0.03,-0.35 0.1,-0.31 0.95,-1.14 0.05,-0.38 0.41,-0.13 0.79,-0.64 0.64,-0.08 0.54,-0.33 -0.16,-0.13 -0.66,0.12 -1.59,0.79 0.08,-0.48 -0.17,-0.38 0.96,-1.29 0.35,-0.37 0.76,-0.17 z m -27.53,-0.26 0.78,0.51 0.03,0.44 -0.2,0.56 0.28,0.33 0.05,0.6 0.68,0.69 0.02,0.41 -0.71,0.68 -0.29,0.05 -0.67,-0.38 -0.21,0.07 -0.58,0.85 0.23,0.57 -0.12,0.6 -0.46,0.07 -0.52,-0.36 -0.62,-0.17 -0.16,0.15 0.11,0.87 0.88,0.93 0.05,0.6 -0.21,0.37 -0.88,0.34 -0.84,-0.01 -0.11,0.41 -0.21,-0.16 -0.83,0 -0.84,0.52 -0.27,-0.08 -0.24,0.2 -0.48,0.07 -0.58,0.74 -1.97,0.65 -0.76,0.08 -0.53,-0.2 -1.08,0.26 -0.71,-0.23 -0.69,0.12 -0.35,-0.32 -1.05,0.04 -0.44,0.13 -0.3,0.43 -0.22,0.04 -0.5,0.5 -1.89,0.67 -0.96,0.02 -0.22,0.3 -1.19,0.48 -0.87,-0.07 -0.52,-0.41 -0.52,-0.07 -0.19,0.14 0.06,0.45 -0.15,0.35 -0.25,0.07 -0.31,-0.14 0.32,-1.03 -0.6,-0.24 -0.49,-0.4 -0.74,0.15 -2.52,-0.32 -0.24,0.04 -0.17,0.6 0.06,0.85 -0.43,0.42 -0.57,0.17 -0.71,-0.39 -1.36,0.14 -0.29,-0.15 -1.58,0.6 -0.92,0.61 -0.43,-0.02 -1.47,-0.49 -0.92,-0.75 -0.28,-0.8 -0.24,-0.09 -0.81,0.18 -0.34,0.75 -0.46,0.12 -0.95,-0.39 -0.81,-0.06 -0.89,-0.9 -2.6,0.02 -0.78,0.14 -0.24,-0.13 -1.23,0.63 -0.3,-0.18 -0.29,0.16 -1.15,-0.3 -0.81,-0.84 -0.33,-0.05 -2.23,0.61 -0.87,0.12 -0.42,-0.09 -0.36,0.38 0,0.32 -0.21,0.07 -0.42,-0.13 0.13,-0.27 -0.16,-0.09 0.01,-0.46 -0.8,-0.07 -0.15,-0.31 -0.52,-0.44 -0.06,-0.37 0.01,-0.25 0.09,-0.35 -0.1,-0.23 0.23,-0.46 0.01,-1.12 -0.22,-0.1 0.09,-0.33 0.48,-0.52 -0.05,-0.15 0.5,-0.17 0.32,-0.37 0.08,-0.55 -0.34,-0.44 -0.07,-0.39 0.42,-0.04 0.04,0.58 0.3,0.06 0.11,0.17 0.48,-0.32 0.24,0.01 0.4,-0.42 0.5,0.47 0.24,-0.36 -0.25,-0.14 0.02,-0.24 0.35,-0.56 0.51,0.04 0.24,-0.17 0.21,0.01 0.14,0.43 0.22,0.18 -0.18,0.36 0.38,0.04 0.21,-0.39 0.01,-1 0.63,0.29 0.25,-0.43 0.15,0 0.33,-0.74 0.24,0.04 0.49,-0.15 0.24,-0.25 0.49,-0.04 0.71,-0.03 0.78,0.2 0.71,-0.25 0.07,-0.47 0.19,-0.17 0.46,0.38 -0.01,0.33 0.4,0.24 0.85,-0.33 0.51,0.29 0.72,0.01 0.17,-0.22 -0.24,-0.27 0.11,-0.2 0.75,0.35 0.73,0.89 0.49,-0.04 0.43,0.38 1.17,-0.15 0.9,0.29 1.15,-0.01 0.53,-0.18 0.5,0.07 -0.03,0.35 0.13,0.13 0.5,-0.03 0,0.36 0.21,0.39 0.71,-0.1 0.65,0.28 0.63,0.04 0.38,0.26 0.43,-0.08 0.75,0.46 0.78,0.1 0.49,0.21 0.75,1.21 1.22,0.56 0.85,-0.45 0.25,0.31 0.33,0.13 0.21,0.53 0.51,-0.6 0.61,-0.2 -0.25,-0.22 -0.01,-0.35 0.17,-0.06 0.65,0.42 -0.22,-0.43 0.1,-0.82 0.21,-0.22 0.44,0.11 -0.03,0.36 0.4,-0.11 0.24,0.32 0.86,-0.31 0.89,0.09 0.28,0.19 0.51,-0.2 0.29,-0.31 0.28,0.22 0.89,0.04 0.28,-0.17 0.54,-0.74 -0.06,0.5 0.51,-0.44 0.49,-0.12 0.23,0.06 -0.27,0.81 0.09,0.67 0.92,-0.11 0.29,0.36 0.31,-0.25 0.96,0.45 1.21,1.21 1.15,0.28 0.6,-0.38 0.53,-0.1 1.5,-0.16 0.42,0.1 0.76,-1.05 -0.04,-0.39 -0.61,-0.54 0.22,-0.34 1.12,-0.32 0.3,-0.47 0.32,-0.09 0.14,-0.55 0.27,0.07 0.29,-0.27 0.53,0.15 1.2,-0.54 0.55,0.1 0.76,-1.11 1.11,-0.12 0.36,-0.23 0.36,-1.12 0.43,-0.26 -0.61,-0.34 -0.63,-0.01 -0.94,0.31 -0.41,0.68 -0.98,-0.19 -0.03,-0.13 0.47,-0.4 0.42,-0.74 0,-0.77 0.82,-0.21 0.62,-0.53 1.08,0.67 z"
     title="Nusa Tenggara Timur"
     id="ID-NT" />
  <path
     d="m 755.55571,272.15789 -2.51,-0.14 -2.81,-0.49 -0.36,-0.18 -0.21,-0.57 0.08,-0.21 2.73,-2.39 1.71,-0.48 0.23,0.05 0.27,0.88 1.28,2.71 0.02,0.34 -0.43,0.48 z m -4.89,-2.73 -2.6,2.13 -1.27,0.57 -1.38,0.28 -0.47,-0.05 -0.39,-0.32 -0.65,-0.18 -5.96,-0.4 -2.85,0.69 -0.51,0.35 -0.5,0.06 -0.24,-0.42 0.06,-0.52 1.62,-4.23 3.07,-5.93 1.96,-2.96 0.53,-0.57 2.98,-2.1 2.44,-0.96 4.78,-0.89 2.12,0.11 0.79,0.22 0.37,0.33 1.08,1.81 0.59,0.62 1.32,0.25 0.62,0.98 -0.96,2.7 -1.18,1.89 -0.54,2.73 -0.57,0.73 -1.15,1.06 -1.99,0.44 -1.12,1.58 z m 0.44,-26.51 0.61,0.5 1.3,0.24 0.82,1.21 -0.99,0.62 -0.75,-0.28 -1.16,-1.53 -0.13,-0.51 0.3,-0.25 z m -40.39,-86.82 2.86,0.57 5.96,0.44 1.59,0.67 0.09,0.16 -0.43,0.46 -3.22,0.55 -2.54,0.83 -5.61,-0.5 -4.02,-0.96 -0.89,-0.65 -1.03,-0.45 -2.55,-0.77 -1.02,-0.2 -1.13,0.08 -2.09,-0.34 -1.08,-1.28 0.93,-0.28 1.17,0.38 11.08,0.79 1.93,0.5 z m 44.47,4.67 1.2,0.01 1.96,0.66 6.25,2.86 6.46,3.36 1.79,0.26 2.55,-0.31 1.28,-0.61 0.99,0.06 0.17,0.54 0.69,0.85 1.91,0.88 0.92,-0.17 0.1,-0.27 1.66,0.03 2.67,0.39 1.57,0.56 0.34,0.26 0.12,0.41 -0.25,0.63 -0.47,0.49 -0.11,0.35 0.46,0.38 1.67,-0.47 2.48,-0.1 0.61,0.05 0.06,0.12 0,64.11 -0.68,0.07 -0.67,1.97 0.4,0.51 -0.07,0.34 -0.92,1.75 -0.53,0.53 -0.07,0.81 0.21,1.87 0.55,1.2 0.81,0.83 0.55,0.05 0.43,-0.23 0.02,38.79 -1.09,-0.68 -1.17,-0.32 -0.6,-0.42 -1.46,-1.85 -2.57,-2.39 -1.82,-2.97 -4.75,-4.06 -3.07,-2.25 -1.15,-1.31 -0.18,-0.29 0.12,-0.68 1.38,-1.15 1.25,-2.29 0.24,-0.93 -1.63,0.71 -0.28,1.17 0.05,1.05 -1.29,0.74 -0.86,0.31 -3.52,-0.01 -1.59,0.19 -1.58,0.91 -1.92,0.46 -0.9,0.05 -0.7,-0.08 -0.87,-0.55 -1,-1.4 -2.32,0.88 -1.91,1.4 -0.6,1.29 -0.5,0.06 -1.07,-2.05 -0.2,-0.87 1.17,-1.61 0.12,-2.16 0.2,-0.22 1.2,-0.57 0.24,-0.82 -0.04,-1.04 0.89,-2.23 0.66,-0.7 0.02,-0.51 -0.44,-0.44 -1.08,-0.4 -1.25,-0.87 -0.63,-1.45 -0.61,-0.75 -1.71,-1.13 -1.61,-0.82 -0.15,-0.4 0.21,-0.14 4.5,0.17 1.04,0.63 0.96,0.22 2.17,-0.22 0.81,-1.32 -0.81,0.36 -0.25,0.34 -2.06,0.19 -3.37,-1.03 -1.71,-0.78 -2.89,-2.55 -0.31,-0.4 -0.02,-0.55 0.61,-0.49 0.8,-0.02 0.95,0.33 0.73,0.02 1.1,-0.71 1.8,-0.22 1.28,0.44 1.12,1.12 1.02,0.64 0.51,0.14 0.86,-0.19 -1,-0.23 -0.7,-0.37 -1.24,-1.12 -0.53,-0.3 -0.85,-0.33 -0.95,-0.12 -3.47,-1.82 -0.26,-1.09 0.66,-0.19 -0.49,-0.66 -3.38,-3.24 -0.76,-1.01 -0.51,-1.14 -0.32,-1.1 0.05,-0.85 -0.48,-1.44 -1.2,-2.22 0.02,-2.02 -1.48,-0.41 -0.76,-0.66 0.41,-0.6 2.77,-1.35 -0.18,-0.15 -0.47,-0.01 -1.61,0.25 -0.99,0.57 -1.35,0.38 -0.25,-0.15 -0.32,-1.8 0.36,-3.26 -0.14,-0.5 -0.5,0.88 -1.52,-0.57 -2.95,-1.94 -0.49,-0.59 -1.51,-0.98 -0.94,-0.25 -0.58,-0.36 -0.08,-0.2 0.4,-0.36 -1.3,-0.01 -1.89,-0.85 -1.81,-1.31 -0.62,-0.74 -1,0.44 -3.58,-1.01 -3.13,-0.41 -0.41,-0.42 -2.9,-1.34 -4.7,-2.5 -1.76,0.02 -3.86,-1.56 -0.47,-0.42 -0.62,-0.92 -0.76,-0.31 -2.2,-0.11 -1.33,0.16 -5.17,-1.12 -1.66,0.14 -1.68,0.38 -0.96,-0.34 -3.7,-2.11 -1.63,-0.69 0,0 1.64,-2.37 1.06,-0.81 0.65,-1.38 1.06,-1.63 2.29,-2.84 -0.9,-0.41 -0.49,0 -1.22,-0.57 -2.86,-0.89 -3.02,-1.22 -6.45,-1.87 -1.96,-0.97 -1.39,-0.41 1.14,-2.52 0.98,-1.22 1.63,-0.97 0.24,-0.81 0,-1.14 1.55,-0.81 2.48,-2.27 0,0 0.61,2.49 0.47,0.36 0.71,-0.15 0.67,-0.48 0.09,-0.5 0.31,-0.37 0.45,0.04 0.12,0.65 -0.18,1.21 -0.49,0.45 -0.17,1.43 1.11,2.15 2.05,1.51 2.13,0.55 3.73,0.43 2.22,-0.42 0.95,-0.47 0.67,-0.64 0.26,-0.6 -0.03,-0.4 0.64,-0.78 0.49,-0.34 1.37,-0.4 0.92,-0.73 -0.03,-0.26 -0.42,-0.32 0.4,-0.51 2.48,-1.07 0.51,-0.79 0.32,-2.73 1.23,-1.46 0.4,-0.05 2.31,-1.08 1.25,-1.01 0.43,-0.75 1.09,-2.85 0.05,-0.66 -0.19,-0.79 0.39,-0.49 0.91,-0.63 1.27,-0.1 0.87,0.05 0.06,0.29 0.18,0.12 0.96,0.24 1.14,0.1 1.49,-0.13 1.46,-0.83 2.65,-1.17 1.31,-0.41 0.8,0.11 1.3,-0.22 0.78,-0.52 0.04,-0.29 -0.64,-1.8 -0.63,-0.29 -0.91,-1.04 0.19,-1.23 1.22,-0.64 1.25,-0.31 1.4,-0.61 2.5,-1.32 0.44,-0.53 1.55,-0.75 4.17,-1.47 0.52,-0.02 0.96,0.28 0.81,0.92 1.43,1.1 6.1,2.16 4.19,1 1.53,0.96 0.76,1.02 0.96,0.82 0.38,0.07 z m -68.19,-14.13 -0.97,-0.01 -1.13,-1.66 0.19,-1 0.5,-0.67 0.81,-0.05 0.73,0.35 1.08,1.11 -0.08,1.04 -0.49,0.69 -0.64,0.2 z m 9.63,-8.01 1.79,0.04 1.52,0.24 1.62,1.07 0.97,-0.75 0.54,-0.07 0.66,0.38 3.03,2.55 2.23,3.23 1.25,-0.22 1.72,0.77 0.36,0.36 -0.81,0.72 -1.29,0.72 -1.85,0.4 -1.04,-0.02 -0.87,-0.65 -0.48,-0.15 -1,0.05 -0.75,0.27 -0.59,-0.12 -0.88,-0.87 -0.78,-3.16 0.03,-0.92 -0.57,-1.23 -0.5,-0.05 -1.81,0.86 -1.79,-1.52 -0.66,-0.15 0.08,0.54 -0.42,-0.16 -1,-0.95 -0.62,-1.33 0.26,-0.49 1.65,0.61 z"
     title="Papua"
     id="ID-PA" />
  <path
     d="m 663.63571,200.14789 0.76,0.9 -5,-2.24 -0.16,-1.15 0.51,0.19 1.24,0.95 2.65,1.35 z m -58.47,-37.6 -1.23,0.04 -3.61,-1.07 -3.03,-1.57 -0.33,-0.42 0.58,-0.54 3.53,-1.26 1.42,-0.72 5.41,-1.05 0.08,0.52 1.33,1.97 0.06,2.57 -0.94,0.62 -3.27,0.91 z m -4.51,-14.67 -1.71,0.55 -1.58,-0.54 0.06,-0.33 0.37,-0.34 1.8,-0.5 1.55,0.52 -0.49,0.64 z m 16.75,-5.48 0.59,0.77 1.09,-0.15 0.66,-0.26 0.69,1.04 -0.05,1.91 -0.58,2.67 -0.72,1.64 -0.21,0.26 -0.4,0.12 -1.5,-0.28 -2.04,-1.69 -0.35,-1 -0.75,-1.06 0.35,-0.54 -0.27,-0.73 -0.38,-0.64 -0.56,-0.21 -0.07,-0.22 0.07,-0.25 0.36,-0.2 3.39,-1.11 0.68,-0.07 z m 0.31,-1.73 -0.45,0.77 -1.64,0.7 -2.22,0.47 -1.46,0.15 -1.84,-0.1 -0.59,0.1 -0.55,0.28 -0.24,-0.08 0.88,-1.01 0.66,-0.52 4.17,-0.12 1.33,-0.3 0.63,-0.7 0.79,0 0.53,0.36 z m -5.38,-4.29 -2.44,-0.27 -0.16,-0.97 0.42,-0.31 2.32,-0.69 0.8,0.28 0.57,0.45 0.02,0.26 -0.45,0.75 -1.08,0.5 z m 51.35,3.65 3.04,0.05 0.08,-0.56 3.91,0.1 2.24,1.81 -1.41,2.26 1.69,3.19 1.35,1.19 1.31,2.39 -0.79,0.87 -0.24,2.51 -2.3,2.07 0.59,3.54 0.39,0.86 -0.21,2.02 0.46,4.6 1.09,1.87 0.53,0.18 1.15,1.14 2.47,6.13 0.55,0.02 0.54,-0.46 -0.9,-3.57 -0.05,-1.18 0.25,-0.58 0.94,-0.96 0.53,0.11 1.23,0.78 0.26,0.91 0.1,4.32 0,0 -2.48,2.27 -1.55,0.81 0,1.14 -0.24,0.81 -1.63,0.97 -0.98,1.22 -1.14,2.52 1.39,0.41 1.96,0.97 6.45,1.87 3.02,1.22 2.86,0.89 1.22,0.57 0.49,0 0.9,0.41 -2.29,2.84 -1.06,1.63 -0.65,1.38 -1.06,0.81 -1.64,2.37 0,0 -1.16,-0.49 -2.68,-2.25 -0.08,-0.22 0.73,-2.82 0.43,-0.22 2.5,0.31 1.04,0.45 0.32,-0.03 0.65,-0.48 -0.03,-0.17 -1.16,-0.2 -3.94,-0.25 -0.96,0.74 -0.34,0.9 -1.31,0.28 -0.94,-1.35 -0.6,-0.59 -1.16,-0.28 -0.45,1.63 -0.64,0.33 -1.57,-0.88 -0.51,-0.44 -0.35,-0.72 0.06,-0.53 0.41,-0.3 0.05,-0.28 -0.29,-0.62 -0.59,-0.59 -0.25,-0.11 -1.74,0.91 -1.75,-0.94 -1.6,-2.78 -0.56,0.28 -0.07,0.16 0.14,0.98 -0.44,0.1 -1.23,-0.78 -1.1,-2.17 -0.14,-0.56 0.08,-0.22 0.91,-0.58 0.11,-0.24 0.05,-1.06 -0.25,-1.28 0.44,-1.45 1.21,-1.03 1.34,-0.86 0.03,-1.29 -0.58,-0.79 -1.69,1.53 -1.25,1.48 -0.32,2.64 0.04,2.08 -0.65,0.13 -1.06,0.72 0.39,0.37 0.41,0.91 -0.07,0.58 -1.68,1.3 -1.54,1.53 -0.07,0.3 0.2,0.9 0.6,0.52 0.17,0.64 -2.39,2.51 -1.3,1.06 -0.65,0.06 -2.62,-0.3 -0.34,0.19 -0.65,0.76 -1.36,-0.34 -1.12,-1.51 -0.55,-1.27 0.2,-0.16 -0.16,-0.61 -1.16,-2.99 0.56,-1.47 1.83,-0.66 0.53,-0.41 0.12,-0.27 -0.77,-1.44 -0.27,-0.08 -0.29,0.15 -0.47,-0.38 -0.37,-1.4 0.35,-0.85 -0.05,-0.29 -0.39,-0.5 -0.52,-0.13 -0.6,0.24 -0.02,0.9 -0.15,0.15 -0.23,0.06 -0.79,-0.37 -1.16,-1.56 -0.08,-0.85 -0.62,-1.18 -1.58,-1.24 -2.59,-1.61 -0.74,-0.21 -1.44,0 -1.9,0.49 -2.14,-3.1 0.18,-0.21 2.96,-1.4 1.2,-0.25 1.91,0.06 3.34,0.31 1.06,0.29 1.2,0.75 0.41,0.53 0.98,0.45 2.07,-1.49 3.05,-4.02 1.51,-0.87 0.9,-0.28 1.52,-0.21 1.1,0.53 1.32,1.27 2.08,0.76 0.71,-0.04 0.99,-0.43 0.76,0.09 0.51,0.73 -0.1,0.91 0.11,1.36 0.25,-0.34 0.32,-2.52 -0.1,-0.61 0.24,-0.05 0.36,0.17 1.08,2.21 0.22,0.13 0.07,-2.02 -0.29,-0.8 -0.39,-0.24 1.02,-0.97 1.28,-0.61 0.71,-1.04 0.05,-1.62 -0.2,-0.42 -0.4,1.05 -1.47,0.49 -0.31,-0.03 -0.56,-0.72 0.12,-0.21 2.03,-0.79 0.58,-0.48 -0.2,-1.15 -1.01,0.17 -3.98,2.12 -1.78,0.15 -1.81,-0.12 -0.66,-0.35 -1.78,-0.31 -1.67,0.22 -4.11,1.28 -1.09,-0.07 -1.44,-0.62 -0.6,0.17 -1.61,0.87 -0.88,-0.43 -0.19,-0.22 -0.21,-0.79 -0.41,-0.53 -0.3,-0.07 -2.05,0.52 -1.09,0.68 -0.96,0.22 -0.67,-0.08 -2.47,-2.01 -0.84,-0.32 -1.14,-0.82 -1.2,-2.03 -0.7,-1.58 -0.07,-1.12 0.76,-0.83 -0.25,-0.93 -1.28,-1.13 -2.76,-1.04 -0.33,-0.38 0.02,-0.27 -1.98,-0.92 -5.48,-1.83 0.17,0.4 0.82,0.54 0.04,0.38 -0.78,0.65 -1.38,0.5 -0.52,-0.85 -1.15,-0.45 -1.07,0.06 -1.48,-0.9 0.83,-1.17 0.41,-1.03 0.42,-0.54 2.06,-0.42 1.21,-2.1 0.64,-3.07 -0.53,-1.64 4.46,-1.52 0.37,0.05 0.06,0.21 0.68,0.22 3.41,-0.63 1.7,-0.55 0.78,-1.22 3.25,-2.69 1.23,-0.77 1.6,-0.65 2.84,-0.68 4.83,0.39 1.84,0.94 5.11,1.98 1.01,0.09 3.48,3.04 0.96,0.29 2.54,0.31 z m -46.66,-12.62 2.85,0.81 1.68,0.16 2.77,1.58 0.23,0.6 0.15,1.22 -0.44,0.95 -0.71,1.01 -1.49,-0.83 -1.1,-0.1 -1.23,0.47 -0.99,0.05 -0.53,-0.32 -1.24,-1.61 -1.46,-0.58 -1.4,-2.07 -0.37,-0.29 -1.29,0.15 0.22,0.83 1.75,1.85 1.69,0.78 1.01,0.16 0.59,0.36 0.44,0.74 -0.47,0.76 -1.17,0.55 -1.54,0.21 -0.57,-0.2 -0.3,-0.4 -0.5,-1.96 -1.58,0.35 -0.8,0.73 -0.53,-1.92 -1.45,0.36 -1.19,-0.14 -2.01,-0.68 -0.42,-0.28 0.35,-0.22 0.42,0.21 2.11,0.18 0.75,-0.41 -0.48,-0.82 -1.07,0.03 0.11,0.62 -0.85,-0.19 -0.35,-0.64 0.13,-0.56 1.32,-0.32 1.46,0 3.65,-0.59 0.75,-0.29 0.36,0.26 0.84,-0.07 -0.29,-0.27 0.56,-0.34 0.71,-0.07 0.92,0.19 z m -22.88,3.34 -0.32,0.15 -0.86,-1.04 -3.37,-3.33 -0.03,-0.2 0.25,-0.03 0.58,0.38 3.54,2.85 0.39,0.68 0.04,0.31 -0.22,0.23 z"
     title="Papua Barat"
     id="ID-PB" />
  <path
     d="m 137.97571,118.32789 -0.59,-0.17 -0.31,-0.8 0.47,-1.73 0.52,-0.54 0.51,-0.12 0.81,0.67 0.38,0.56 0.13,1.39 -0.4,0.36 -1.52,0.38 z m -9.7,-8.36 0.39,0.06 1.17,-0.4 0.79,0.06 2.84,1.65 1.82,1.37 0.21,0.32 0.18,0.77 -0.25,1.05 -0.55,0.3 -1.23,-1.23 -1.06,-0.49 -3.49,-0.1 -1.69,0.45 -0.53,-0.03 -1.1,-0.55 -1.28,-1.23 0.53,-0.8 0.86,-0.12 0.19,-0.16 0,-0.74 -0.52,-1.13 0.05,-0.99 0.29,-0.42 0.61,-0.11 0.57,0.26 1.04,1.34 -0.17,0.47 0.33,0.4 z m 7.14,-0.75 2.22,2.51 0.06,0.52 -0.35,0.39 -0.62,0.15 -0.49,-0.1 -2.44,-1.71 -3.16,-1.62 -0.59,-0.09 -0.6,0.19 -0.6,-0.53 0.95,-1.65 0.51,-0.2 0.71,0 1.46,0.43 1.54,0.72 1.4,0.99 z m -11.06,1.94 -0.42,0 -1.53,-1.44 -0.36,-0.35 -0.43,-0.81 -0.65,-3.48 0.04,-1.92 0.11,-0.22 0.83,-0.18 0.52,0.13 2.96,2.65 0.28,0.46 0.02,0.33 -0.56,1.71 0.06,1.07 0.35,1.12 -0.06,0.28 -1.16,0.65 z m 1.69,-8.98 0.17,2.88 -0.24,0.35 -0.52,-0.24 -2.64,-2.52 -0.81,-0.26 -1.98,-0.16 -0.82,-0.36 -0.96,-0.93 -0.88,-1.490005 0.27,-0.22 0.81,-0.04 1.85,0.75 2.93,0.400005 1.78,0.47 0.75,0.43 0.29,0.94 z m -15.46,-4.500005 -0.79,-0.03 -1.1,-0.31 -0.38,-0.21 -0.39,-0.5 -0.93,-2.49 0.08,-1.32 0.19,-0.69 0.55,-0.52 3.47,-0.99 0.65,0.18 0.34,0.31 1.26,1.7 0.05,0.89 -0.76,0.97 0.01,1.35 -0.24,0.47 -1.28,0.99 -0.73,0.2 z m -16.92,-7.07 0.82,-0.13 0.95,0.59 0.75,0.15 0.51,-0.39 -1.14,-0.71 -0.32,-0.63 -0.08,-0.78 0.2,-0.39 0.95,-0.55 2.4,-0.27 2.46,0.31 -0.12,0.51 0.35,0.77 3.45,2.31 0.74,0.79 0.26,0.81 0.02,1.34 0.72,2.11 0.68,1.09 2.34,1.09 0.75,0.06 1.72,-0.42 1.21,0.33 4.51,3.780005 2.02,1.07 1.09,3.06 -0.19,1.73 0.4,1.37 0.43,0.63 3.29,3.1 0.69,0.5 1.38,0.63 0.52,0.07 2.4,-0.22 2.61,0.16 0.69,0.26 0.48,0.37 2.56,3.08 0.18,0.53 -0.15,0.67 -8.84,4.63 -0.71,-0.37 -0.73,-0.82 -1,0.01 1.9,1.34 0.82,0.24 1.24,-1.12 4.24,-0.78 4.47,-2.52 0.27,-0.2 0.72,-1.14 2.26,-0.84 0.56,0.06 1.16,0.56 5,3.76 0.26,0.56 0.98,4.33 -0.63,0.23 -2.97,0.18 -0.28,0.39 -0.11,0.91 -2.66,1.83 0.17,0.28 0.32,-0.05 0.68,-0.57 0.68,-0.16 0.58,0.05 0.05,0.16 -0.37,0.47 1.63,0.21 0.05,0.21 1.63,0.52 0.89,1.31 -0.63,-0.1 -0.89,0.16 -1.68,0.73 -0.21,0.21 0.16,0.26 -0.3,0.66 -2.63,1.75 -0.38,2.14 0.1,0.42 1,0.98 0,0 -1.18,0.12 -0.84,0.47 -0.39,-0.31 -3.61,-0.62 -0.84,0.21 -1.18,-0.08 -0.86,1.35 -0.84,0.98 -2.1,1.5 -0.1,0.35 -0.47,0.45 -0.53,0.86 -0.69,0.08 -0.51,0.6 -0.29,0.06 -0.61,-0.43 -0.67,0.1 -0.81,-0.33 -0.77,-0.02 -0.47,-0.76 -1.22,-0.12 0.04,-0.64 -1,-0.51 -0.29,-0.76 -0.57,0.04 -0.86,0.49 -0.39,0.04 -0.2,-0.14 0,-0.31 -0.41,-0.35 -0.39,-0.04 -0.37,0.33 -0.92,-0.45 -0.41,0.16 -0.45,-0.33 -0.39,-0.06 -0.47,0.27 -0.12,0.35 -0.24,-0.21 -0.59,0.29 -0.18,0.62 -0.81,0.18 -0.04,0.31 -0.6,-0.1 0,0 -0.21,-0.13 0,0 -0.89,0 -0.5,-0.32 -1.27,-0.35 0.03,-0.29 -0.35,-0.18 -0.65,-0.88 -1.12,-0.68 -0.44,-0.03 -0.24,-0.35 -1.45,-0.88 -0.09,-0.56 -0.53,-0.12 -0.38,-0.29 0.18,-0.32 -0.09,-0.09 -1.71,-0.61 -0.44,-0.56 -0.65,-0.26 -0.12,-0.41 -1.12,-0.47 -0.35,-0.41 -0.24,0.06 -0.3,-0.15 -0.71,-1.53 0.18,-0.38 0.03,-0.68 -0.8,-0.59 -0.43,-0.07 -0.86,0.26 -0.09,0.15 0.15,0.09 -0.27,0.5 -0.56,-0.44 -0.47,-0.03 -0.21,-0.32 -0.06,-0.62 -0.53,-0.29 -0.33,-0.5 0,0 -0.12,-0.35 0.12,-0.44 0,0 -0.53,-0.91 -0.03,-0.24 0.18,-0.18 -0.27,-0.88 0.03,-0.35 0.47,-0.38 0.21,-0.03 0.33,0.47 0.59,-1.03 0.09,-0.85 -0.38,-0.94 0,-0.48 0.27,-0.85 -0.38,-1 -0.18,-0.24 -0.35,-0.09 -0.65,0.23 -1.09,0.94 -0.24,0.38 -1.09,-0.03 -2.84,-0.79 -0.77,-1.73 -0.38,-0.26 -0.38,-0.15 -0.92,0.47 -0.27,0 -0.15,-0.44 0,-1.15 -1.27,-2.64 0.09,-0.94 0.83,-1.29 -0.47,-0.73 -1.06,-0.43 0,0 -0.87,-1.02 0.28,-0.2 -0.12,-0.23 0.12,-0.9 -0.43,0.04 -0.43,-0.47 0,-0.23 0.75,-0.04 0.24,-0.27 0.16,-0.63 -0.35,-1.02 -0.39,-0.16 0.04,-0.43 0.55,-0.31 0.63,-0.08 -0.08,-0.31 -0.59,-0.43 -0.28,-0.51 -0.2,-1.59 -0.51,-0.94 -0.24,0.04 -0.24,-0.24 -0.04,-0.39 0.39,-0.27 3,-0.16 0,-0.35 0.47,-0.12 0.59,0.12 0.28,-0.16 0.04,-0.39 0.79,0 0.83,-0.71 0.12,-0.47 -0.24,-0.23 0.08,-0.39 0.43,-0.710005 0.08,-0.47 -0.16,-0.31 0.12,-0.39 -0.08,-0.31 -0.59,-0.12 0.04,-0.43 0.27,-0.28 -0.24,-0.78 -1.89,-0.35 -0.28,-0.31 0,-0.39 0.47,-1.25 0.24,-2.98 0.51,-1.72 -0.16,-0.94 -0.71,-1.57 -0.16,-1.33 0.04,-0.67 0.35,-1.25 0.82,2.5 0.57,1.2 1.34,1.39 1.53,1.19 0.92,0.49 z"
     title="Riau"
     id="ID-RI" />
  <path
     d="m 517.80571,102.64789 -0.89,1.24 -0.77,2.53 -1.01,1.83 -1.54,2.12 -1.32,0.57 -1.52,1.14 -1.2,1.17 -1.52,2.55 -0.41,1.12 -1.93,2.33 -2.09,1.07 -1.29,0.31 -1.01,0.01 -4.19,0.65 -2.95,0.7 -2.24,0.26 -1.02,-0.31 -2.22,0.02 0,0 0.27,-0.98 0.82,-1.43 -0.08,-1.01 0.16,-1.08 -0.31,-0.85 -0.54,-0.58 -2.02,-0.35 -1.21,-0.89 -0.62,-0.54 -0.27,-0.85 0.04,-0.46 -0.7,-0.7 -0.86,-0.23 -0.54,-0.39 -0.2,-0.81 0,0 2.33,-0.11 2.29,0.48 3,1 0.31,0.04 0.59,-0.34 3.84,0.91 1.58,-0.06 1.24,-0.73 5.33,-2.36 0.42,-0.53 0.83,-2.15 0.99,-0.4 2.68,0.17 0.23,-0.13 0.42,-0.58 -0.01,-0.61 -0.54,-0.32 -0.63,0.03 -0.26,-0.45 -0.03,-0.36 0.46,-0.78 1.13,-0.82 0.98,0.36 0.71,-0.05 2.02,-1.14 0.21,-0.54 -0.54,-1.05 0.05,-0.290005 2.62,-2.05 1.07,-0.09 1.71,0.49 0.68,0.55 -0.17,0.54 0.09,0.48 1.44,1.220005 -0.32,0.85 -0.6,0.35 -0.65,0.06 -0.32,0.25 z m 4.74,-20.790005 -0.21,0.07 -0.47,-0.2 -0.38,-1.48 0.45,-1.18 0.53,-0.24 0.55,0.33 0.12,0.26 -0.08,0.34 -0.75,0.85 0.03,0.45 0.38,0.56 -0.17,0.24 z m 3.02,-16.98 -0.22,0.56 1.01,1.29 0.17,-0.11 0.42,0.26 0.12,1.26 -0.64,0.96 -0.2,-0.14 -0.17,0.08 -0.09,0.62 -0.16,-0.11 0.02,-0.31 -0.33,-0.56 -0.5,0.02 -0.22,-0.29 -0.41,-0.12 -0.06,-0.29 -0.28,0.05 -0.3,-0.7 -0.03,-0.47 0.47,-1.04 -0.08,-0.16 -0.27,0 -0.11,-0.39 0.33,-0.12 -0.08,-0.14 -0.34,0.08 -1.17,-0.73 -0.22,-0.36 0.09,-0.92 0.73,-0.26 1.03,0.19 1.49,1.85 z m 19.42,-3.15 -0.29,0.05 -0.21,-0.3 -1.27,-2.8 -0.13,-1.03 0.27,-0.02 0.41,0.3 1.39,1.87 0.06,0.46 -0.23,1.47 z m 0.85,-3.22 -1.08,-0.15 -0.16,-1.28 0.72,-0.61 0.98,-1.85 0,-0.41 -0.21,-0.19 -1,-0.24 -0.17,-0.16 -0.29,-0.96 -0.04,-0.58 0.54,-2.47 0.35,-0.63 1.27,0.23 0.78,0.7 0.96,3.62 -0.78,1.17 -1.28,3.23 -0.59,0.58 z"
     title="Sulawesi Utara"
     id="ID-SA" />
  <path
     d="m 90.89571,179.85789 -0.03,0.6 0.27,0.53 -0.07,0.2 -1,0.13 -0.47,0.23 1.37,2.66 0.03,0.23 -0.4,0.27 -0.3,-0.17 -0.3,-0.66 -0.2,0.03 -0.43,-0.33 0.2,-0.17 -0.2,-0.33 -0.77,-0.27 0.17,-0.7 -0.2,-0.46 0.07,-0.6 -0.6,-0.8 -0.6,0.07 -0.67,-0.8 -0.67,-1.23 -0.03,-0.23 0.3,-0.6 -0.47,-1.92 0.07,-0.3 1.03,-0.37 1.37,1.73 0.9,0.53 1.2,1.53 0.5,0.37 -0.07,0.83 z m -5.5,-4.42 -0.03,0.4 -1,0 -0.07,0.17 -0.53,-0.46 -0.17,0.5 -0.23,0.13 -0.43,-0.37 0.13,-0.33 -0.37,-0.4 0.3,-0.96 0,-0.93 -0.37,-0.8 0.03,-0.56 -0.47,-0.3 0.27,-0.33 -0.1,-0.8 0.23,-0.33 0.5,0.1 0.73,1.03 1.03,0.63 0.3,0.43 0.7,0.3 0.47,1.06 0.37,0.4 -0.17,0.76 -0.63,0.23 -0.49,0.43 z m -7.48,-11.39 0.67,1.36 0.5,0.53 0.07,0.37 0.6,0.33 0.43,0.7 0.33,0.73 0,0.23 -0.17,0.13 -0.2,-0.07 0.03,-0.36 -0.2,-0.3 -0.23,0.2 -0.37,0 -0.23,-0.5 -0.8,0 -0.97,-0.83 -0.5,-0.2 -0.87,0.1 -0.27,-0.83 -0.27,-0.13 -0.73,-1.23 0.03,-0.23 0.23,-0.17 0.4,0.23 0.07,-0.13 -0.3,-0.4 -0.13,-0.9 0.17,-0.36 0.53,-0.43 0.6,0 1.33,1.13 0.25,1.03 z m -13.5,-20.57 0.33,0.99 -0.2,0.07 -0.2,-0.5 -0.13,0.1 0.4,1.29 1,0.8 0.1,0.76 0.63,0.76 0.03,0.4 0.43,0.7 -0.13,0.3 0.57,0.66 0.03,0.63 1.03,0.99 0.13,0.33 0.1,0.7 -0.27,-0.23 -0.33,0.03 0.4,0.53 0.73,0.27 0.1,0.27 -0.1,0.43 0.4,0.99 0.67,-0.23 0.47,0.66 0.1,1.46 -0.33,0.5 -0.6,-1.16 -0.13,0.03 0.2,0.99 0.27,0.56 -0.43,0.4 -0.37,-0.3 -0.77,-0.03 -0.43,0.13 -0.07,0.3 -0.57,0.1 -4.1,-2.22 -0.2,-0.56 -0.6,-0.53 0.2,-0.1 0,-0.23 -0.63,-1.23 -2.67,-3.94 -0.23,-0.66 -0.4,-0.23 -0.17,-0.3 -0.1,-0.43 0.37,-0.4 0.8,-2.15 -0.03,-1.06 0.63,-0.66 0.4,-0.1 0.43,0.2 1.13,-0.1 0.8,-0.3 0.67,-0.5 0.23,0.03 0.41,0.79 z m 16.52,-31.94 0.39,0.35 0.67,-0.12 0.32,0.71 1.3,0.47 0.28,0.35 2.13,0.71 -0.2,-0.15 0,0 1.06,0.43 0.47,0.73 -0.83,1.29 -0.09,0.94 1.27,2.64 0,1.15 0.15,0.44 0.27,0 0.92,-0.47 0.38,0.15 0.38,0.26 0.77,1.73 2.84,0.79 1.09,0.03 0.24,-0.38 1.09,-0.94 0.65,-0.23 0.35,0.09 0.18,0.24 0.38,1 -0.27,0.85 0,0.48 0.38,0.94 -0.09,0.85 -0.59,1.03 -0.33,-0.47 -0.21,0.03 -0.47,0.38 -0.03,0.35 0.27,0.88 -0.18,0.18 0.03,0.24 0.53,0.91 0,0 -0.12,0.29 0.12,0.5 0,0 0.33,0.5 0.53,0.29 0.06,0.62 0.21,0.32 0.47,0.03 0.56,0.44 0.27,-0.5 -0.15,-0.09 0.09,-0.15 0.86,-0.26 0.38,0.06 0.8,0.59 -0.03,0.68 -0.18,0.38 0.71,1.53 0.3,0.15 0.24,-0.06 0.35,0.41 1.12,0.47 0.12,0.41 0.65,0.26 0.44,0.56 1.71,0.61 0.09,0.09 -0.18,0.32 0.38,0.29 0.53,0.12 0.09,0.56 1.45,0.88 0.24,0.35 0.44,0.03 1.12,0.68 0.65,0.88 0.35,0.18 -0.03,0.29 1.27,0.35 0.5,0.32 0.89,0 0,0 0.24,0.15 0,0 0.03,1 0.15,0.12 -0.12,0.76 0.53,0.44 0.35,-0.26 0.12,0.09 -0.3,0.85 -0.83,1.03 -0.62,0.15 -0.33,0.24 -0.62,-0.03 -0.62,0.62 0.06,0.56 0.35,0.82 0,0.23 -0.41,0.47 0,0.21 0.41,0.35 0,0.23 -0.62,1.11 -2.01,1.23 -1.18,1.79 -1,0.26 -0.38,-0.35 -0.62,0.18 -0.56,-0.03 -0.53,0.26 -1.06,-0.03 -0.56,0.35 -0.68,-0.71 -0.15,0.03 -0.18,0.35 -0.5,-0.35 -0.18,0.03 0.21,3.64 0.15,0.41 0.47,0.5 0.15,0.5 0.35,0.41 0.71,0.32 0.38,0.73 0.56,1.68 0.18,1.65 0,0 -0.24,0.53 0,0 -0.8,0.97 -0.74,0.56 -1.09,0.44 -0.41,0.44 -1.61,1.11 0,0 -0.28,-0.54 -2,-2.21 -0.4,-1.59 -0.84,-1.17 0.04,-0.46 0.74,-0.67 0.3,-0.59 0.01,-1.18 -0.45,-1.67 -1.99,-2.86 -1.44,-1.76 -0.9,-2.38 -0.76,-0.78 0.36,-0.56 0.05,-0.6 -0.43,-0.98 -0.4,-0.27 -0.75,-0.1 -0.8,-0.75 -0.4,0.29 -0.38,-0.11 0.13,-0.62 0.44,0.07 -0.29,-0.67 -0.38,-0.11 -0.55,-0.84 -0.02,-0.29 0.33,-0.02 -0.33,-0.73 0.3,-0.35 0,-0.32 -0.55,-1.55 -0.26,-1.39 -0.28,-0.54 -0.44,-0.62 -2.83,-2.81 -0.72,-1.41 -0.66,-0.87 -2.3,-1.89 0,-0.23 -0.49,-0.71 -1.13,-0.68 -0.38,-0.84 0,-0.53 -0.69,-1.17 -0.22,-0.14 0.22,-0.66 -0.14,-0.36 0.19,-0.32 -0.58,-0.87 -0.9,-0.61 -0.58,-0.62 -1.35,-0.73 -2.28,-0.95 -0.69,-0.15 -0.42,-0.93 -0.36,-0.35 -0.8,-0.1 -1.11,0.41 -1.18,-0.42 0.93,-1.39 0.75,-0.35 0.79,-0.08 0.63,-0.78 0.87,-1.61 0.47,-0.12 1.22,-0.78 1.06,0.43 1.46,-0.51 0.51,0.67 0.08,0.39 0.63,0.47 0.83,-0.43 0.28,-0.04 0.51,0.12 0.12,0.2 0.63,0.04 0.71,-0.12 0.51,-0.31 0.67,-0.82 0,-0.67 -0.67,-0.51 -0.08,-1.17 -0.63,-0.24 -0.63,0 -0.28,-0.78 0,-0.31 0.28,-0.31 -0.08,-2.08 0.59,-0.35 0.28,0.02 z"
     title="Sumatera Barat"
     id="ID-SB" />
  <path
     d="m 446.92571,174.57789 1.63,0.42 0.58,0.26 0.45,0.54 0.39,0.14 0.7,-0.57 0.72,-0.21 0.4,0.08 0.59,1.35 -0.31,0.58 0,0.33 0.17,0.3 1.09,0.55 1.2,0.16 0.44,-0.24 1.11,-1.14 1.51,-0.58 0,0 2.65,1.08 1.98,0.56 0.64,-0.33 0.74,0.14 1.04,-0.05 0.44,0.23 0.51,0.68 1.08,0.21 0.16,0.33 -0.11,0.88 0.43,0.18 0.44,0.61 0.55,-0.1 0.42,1.04 0.53,-0.03 0.17,0.15 -0.11,0.21 0.13,0.43 0,0 -0.88,1.22 0.19,0.77 1.32,0.4 0.35,0.36 0.51,0.2 0.71,1.16 -0.15,0.41 -0.36,0.15 -1.82,-1.82 -0.61,-0.36 -0.75,-0.01 0.72,1.29 -0.42,1.26 -1.18,0.47 -0.03,0.39 0.83,1.32 1.66,1.2 2.21,1.22 -0.05,0.23 0.56,0.71 0.1,0.5 0.46,0.3 1.57,-0.14 0.61,0.1 0.1,0.4 -0.5,0.36 -0.16,0.97 0.66,0.34 0.11,0.36 -0.33,0.43 0.57,1.3 0.17,0.13 2.45,-0.18 -0.11,-0.42 -0.84,-0.61 -0.19,-0.42 0.21,-0.11 0.63,0.04 0.69,0.49 0.68,1.57 0.17,1.07 -0.13,2.76 -1.2,0.96 -0.79,-0.49 -1.68,-1.47 -0.3,0.05 -0.16,0.15 0.21,0.41 1.16,1.01 0.36,0.55 0.08,0.43 -0.28,0.34 -0.36,0.15 -0.3,-0.41 -0.56,0.26 -0.66,-1.32 -0.76,-0.5 -1.32,0.76 -0.76,0.25 -0.82,-0.1 -2.74,0.76 -0.75,-0.14 -1.33,0.74 -0.93,0.17 -0.62,1.16 -0.35,1.41 0.33,1.08 0.86,0.79 0.02,0.32 -1.25,1.3 -1.68,0.04 -1.53,-0.7 -2.06,-0.22 -0.56,0.27 -0.41,-0.1 -0.2,-0.41 -0.46,-0.3 -1.57,-0.61 -0.51,-0.5 -0.2,-0.51 -0.56,-0.56 -0.2,-0.45 0.25,-1.82 0.17,-0.14 0.58,-2.14 -0.09,-1.42 0.41,-1.16 0.51,-0.25 0.66,-1.42 -0.06,-1.41 -0.25,-0.56 -1.32,-0.51 -2.39,-0.35 -0.45,-0.35 -1.12,-1.62 -0.46,-0.2 -0.2,-0.36 0,-0.5 -0.51,-0.1 -0.61,0.1 -1.02,-1.36 -3.13,-2.72 -0.62,-0.79 -0.43,-0.2 -0.23,-0.68 -0.03,-0.82 0.36,-0.92 1.61,-2.19 0.7,-0.35 0.61,-1.54 -0.05,-2.32 0.15,-0.55 0.35,-0.45 0.02,-1.18 -0.19,-0.08 0.13,-0.38 -0.27,0.15 -0.24,-0.18 -0.12,-0.79 -0.13,0 -0.14,0.44 -0.57,-0.13 0.13,0.29 0.21,0.05 -0.04,0.23 -0.31,-0.03 -0.09,-0.71 -0.29,-0.21 -0.02,-0.21 0.47,0.15 0.47,-0.74 z"
     title="Sulawesi Tenggara"
     id="ID-SG" />
  <path
     d="m 444.96571,252.57789 1.11,-0.05 1.17,0.37 -0.33,0.47 -0.77,0.12 -3.17,-0.52 -0.43,-0.28 -0.01,-0.24 0.41,-0.27 0.97,0.31 1.05,0.09 z m -4.27,-4.15 1.12,0.55 0.46,-0.28 0.15,0.47 -0.25,0.81 -1.67,0.22 -0.61,-0.43 -0.22,-0.64 0.15,-1.19 0.42,0.11 0.45,0.38 z m -3.12,-10.68 -0.42,0.95 -0.34,-1.8 0.2,-1.27 -0.46,-2.48 -0.08,-4.31 0.39,-2.09 0.19,-0.34 0.23,-0.03 0.14,0.3 -0.02,0.65 0.46,0.83 0.7,2.68 -0.45,3.92 -0.54,2.99 z m -11.04,-76.1 0.4,0.54 0.34,-0.33 0.59,-0.13 0.92,-0.92 0.33,0.17 1.47,-0.13 0.13,0.58 0.84,0.38 1.8,0 1.34,0.58 0.8,-2.46 0,-0.42 0.29,-0.12 1.27,1.45 0.17,0.46 1.47,2.04 1.13,1.08 1.3,0.67 0.76,0.33 0.84,0 0.08,-0.33 0.46,-0.13 1.01,0.15 0.23,0.21 0.77,0.1 4.7,2 1.72,0.29 0.96,0.58 0.86,-0.07 0.68,0.12 1.27,0.98 0.62,0.21 0.83,0.06 0.67,1 0.45,-0.06 0.64,0.5 1.26,2.55 -0.62,0.17 -0.27,0.27 -0.77,1.49 -0.41,0.23 -0.25,0.76 0,0 -1.52,0.58 -1.1,1.14 -0.44,0.24 -1.2,-0.15 -1.09,-0.55 -0.17,-0.31 0,-0.33 0.31,-0.57 -0.6,-1.35 -0.39,-0.08 -0.72,0.2 -0.7,0.57 -0.39,-0.14 -0.45,-0.53 -0.58,-0.27 -1.64,-0.42 0,0 0.42,-0.46 -0.77,-1.11 -3.68,-0.97 -0.69,-0.05 -1.64,0.61 -1.83,1.09 -3.43,2.49 -2.96,1.84 1.14,3 1.33,0.97 0.58,0.24 0.52,0.88 -0.15,0.85 -0.08,3.5 0.57,1.33 0.32,2.23 -0.13,0.54 -1.16,1.86 -0.34,1.01 -0.18,3.35 0.77,1.06 -0.51,3.74 0.67,1.83 0.46,3.2 -0.54,1.82 -0.9,0.9 -0.52,0.32 -0.01,2.37 -0.73,2.79 2.04,3.47 1.37,4.59 -0.13,0.2 -0.83,-0.28 -1.01,-1.6 -0.36,-0.17 -1.87,0.52 -1.33,0.68 -0.83,0.24 -2.91,-0.58 -1.3,1.09 -0.25,0.75 -0.92,0.61 -1.93,-0.05 -0.31,-0.22 -0.24,-0.53 0.05,-0.28 -0.33,-0.38 -2.76,-0.96 -1.9,-2.82 -0.05,-1.1 0.46,-2.67 0.38,-0.8 1.2,-1.56 0.87,-2.18 0.08,-0.77 -0.38,-0.95 -0.19,-1.4 1.79,-2.95 0.49,-4.11 0.05,-2.35 -0.49,-3.72 -1.06,-1.71 -1.53,-2.99 0.55,-1.42 0.62,-0.86 -0.46,-1.39 0,0 -0.34,-1.87 -0.5,-1.17 -0.08,-0.92 -0.71,-0.67 0,-0.42 0.38,-0.29 0.38,-0.04 0.21,0.29 0.88,-0.25 0.25,-0.21 0.21,-0.58 0.67,-0.25 1.05,0.04 0.04,-0.38 -0.59,-0.67 -0.5,-1.17 0.29,-0.7 -0.1,-0.62 -0.26,-0.33 0.2,-0.88 0,-1.02 0.32,-0.75 0.75,0.29 1.05,-0.42 0.5,0 0.71,-0.79 0.21,-0.73 1.25,-0.92 0.23,-0.59 -0.1,-0.79 -0.2,-0.36 -0.56,-0.33 -0.92,-0.16 -0.16,-0.2 -0.26,-0.52 0,-0.85 -0.3,-0.33 -1.52,-0.73 0.04,-1.3 1.78,-1.28 0.46,-0.43 0.13,-0.36 0.72,-0.1 0.13,-0.33 -0.27,-0.89 1.02,-0.48 z"
     title="Sulawesi Selatan"
     id="ID-SN" />
  <path
     d="m 421.30571,141.43789 0.11,0.9 -0.22,0.56 0.01,0.95 0.25,0.89 0.16,1.39 0.09,0.25 0.38,-0.08 0.03,0.51 -0.55,1.21 0.05,0.55 -0.19,0.38 -1.55,0.19 -0.19,0.37 0.55,-0.19 0.11,0.24 -0.57,0.33 -0.65,0.08 0.01,0.26 0.49,0.63 0.32,0.21 0.35,-0.06 0.38,0.56 0.64,-0.07 0.57,-0.46 0.36,0 0.76,0.44 0.57,0.55 -0.08,0.27 -0.55,0.56 0.29,0.85 1.04,0.98 -0.08,0.63 0.39,0.13 0.44,0.76 -0.33,0.4 -0.11,0.54 0.4,0.27 0.62,-0.09 0.55,0.24 0.31,-0.12 0.05,2.76 0.14,0.34 -0.36,0.21 0.24,0.89 0,0 -1.02,0.46 0.26,0.9 -0.13,0.33 -0.72,0.09 -0.13,0.36 -0.47,0.43 -1.77,1.28 -0.04,1.3 1.52,0.73 0.29,0.32 0,0.85 0.27,0.53 0.16,0.19 0.92,0.17 0.56,0.33 0.2,0.36 0.1,0.78 -0.23,0.59 -1.25,0.92 -0.21,0.73 -0.72,0.79 -0.5,0 -1.05,0.42 -0.75,-0.29 -0.33,0.75 0,1.02 -0.2,0.88 0.27,0.33 0.1,0.62 -0.3,0.7 0.5,1.17 0.59,0.66 -0.05,0.38 -1.05,-0.04 -0.67,0.25 -0.21,0.58 -0.25,0.21 -0.88,0.25 -0.21,-0.29 -0.38,0.04 -0.37,0.29 0,0.42 0.71,0.67 0.08,0.92 0.51,1.17 0.34,1.87 0,0 -2.39,-0.92 -1.01,-0.14 -1.26,1.1 -0.5,0.09 -0.98,-0.15 -1.43,0.29 -1.53,0.68 -0.46,0.59 -0.19,-0.09 -1.4,-3.2 -0.13,-0.77 -0.04,-4.6 0.26,-0.25 0.67,-2.89 -0.09,-0.38 -0.3,-0.29 -0.95,-0.17 -0.71,0.33 -0.19,-1.53 0.38,-1.65 0.36,-0.7 0.37,-0.23 0.7,0.56 0.71,0 1.74,-1.15 2.39,-2.36 0,-1 -0.36,-1.06 0.04,-0.81 0.24,-1.24 1.18,-3.31 0.45,-0.61 0.46,-0.25 0.73,-0.24 0.58,0.27 0.32,-0.64 0.27,-1.64 -0.14,-0.3 -0.51,-0.28 -0.12,-0.24 -0.47,-1.72 0.02,-0.51 0.43,-1.07 -0.46,-2.2 -0.1,-1.27 0.03,-0.25 0.66,-0.49 -0.2,-0.95 -0.23,-0.32 0.04,-0.29 0.74,-1.49 1.75,-1.51 0.44,-1.99 0.53,-1.37 0.28,-0.54 z"
     title="Sulawesi Barat"
     id="ID-SR" />
  <path
     d="m 148.22571,209.55789 0.08,-0.33 -0.36,-0.6 -0.4,-0.02 -0.62,-0.29 -0.36,0.09 0.39,-0.49 -0.18,-0.88 -0.3,-0.42 -0.64,-0.5 -0.78,-0.04 0.71,-0.62 -1.09,-1.04 0.26,-0.52 0.57,-0.54 -0.01,-0.57 -0.31,-0.65 -0.56,-0.18 -0.98,0.36 -0.55,-0.3 -0.34,-0.61 -0.4,0.09 -0.57,-0.21 -0.73,-0.01 -0.73,-0.44 -0.49,-0.56 -1.91,-0.31 -0.01,-1.63 -0.46,-0.67 -0.5,-1.37 -0.4,-0.05 -0.29,-0.24 -0.94,0.14 -1.26,-0.06 -0.21,-0.12 -0.26,-0.51 -0.4,-0.16 -0.61,0.29 -0.76,-0.2 -0.68,-0.39 -0.85,-1.08 -0.89,-0.51 -0.17,-0.4 -0.4,-0.4 -0.67,-0.2 0.47,-0.18 0.23,-0.36 1.33,-0.47 0.12,-1.14 0.63,-0.76 0.49,-0.31 0.07,-1.45 0.16,-0.04 0.53,0.3 0.53,0.56 0.36,0.64 0.17,0.05 0.72,-0.74 0.32,-0.72 0.33,-0.09 0.03,-0.14 0.15,-0.93 -0.04,-0.83 0.18,-0.35 -0.21,-0.45 -0.79,-0.09 -0.82,0.32 -0.21,-0.2 -0.07,-0.56 0.16,-0.11 -0.56,0.25 -0.56,-0.26 -0.27,0.12 -0.29,-0.47 -0.03,-0.34 -0.25,-0.11 -0.9,0.56 -0.86,0.03 -0.79,0.56 -0.25,-0.25 -0.63,-0.1 -1.67,-1.52 0.2,-0.5 -0.23,-0.15 0.11,-1.22 -0.29,-0.74 -0.63,-0.58 -0.97,-0.22 -1.15,0.4 -0.47,-0.44 -0.62,-0.14 -0.4,-0.64 -0.3,-1.19 -0.44,-0.15 -0.13,-0.28 -0.88,-0.53 -0.14,-0.71 -0.85,-0.54 -0.21,-0.59 0,0 0.52,0.15 0,0 0.4,-0.73 0.61,-0.16 0.2,-0.2 0.81,-0.12 0.41,-0.44 0.08,-0.73 0.56,-0.24 0.85,0.52 0.29,0 0.2,-0.2 0.52,0.29 0.57,0.56 0.69,0.16 0.76,0 0.09,0.16 0.6,-0.44 0.41,-0.08 0.48,0.2 0.61,-0.65 0,-0.32 0.2,-0.2 0.77,-0.32 0.93,-0.76 0.28,0.16 0.28,-0.04 0.45,-0.36 1.05,-1.77 0.49,-0.37 -0.61,-1 0.57,-0.84 0.72,0.28 1.9,0.32 0.29,-0.52 0.2,0.04 0.08,0.24 1.13,0.36 1.54,-0.6 -0.16,-0.73 -0.69,-0.68 0.24,-0.6 0.2,-0.29 0.33,-0.12 0.16,-0.44 0.28,-0.24 0.49,0.08 0.32,0.36 0.08,0.77 0.65,0.56 0.16,0.44 0.81,0.44 0.36,0.65 0.53,0.12 0.2,0.36 0.16,-0.04 -0.12,-0.76 0.2,-0.21 -0.2,-1.56 0.08,-0.41 1.09,-0.28 0.69,-0.48 -0.56,-0.48 0,-1.33 0.2,-0.4 -0.08,-0.32 0.2,-0.76 0,-0.81 1.09,-0.96 2.18,-0.81 1.66,-0.08 0.29,-0.52 0.72,-0.36 0.45,0.08 1.01,0.52 0.5,-0.18 0.75,0 1.08,0.27 1.35,-0.32 0.92,-0.43 0.97,0.11 1.02,-0.27 0.32,-0.43 -0.1,-0.75 0.16,-0.27 0.32,-0.16 0.54,-0.11 1.28,0.52 0,0 0.64,0.99 0.16,0.9 -0.16,0.52 -0.48,0.38 -0.33,0.73 0,0.72 0.23,0.42 0.23,-0.09 0.49,-1.19 0.41,0.07 1.27,1.08 2.07,1.27 1.37,0.06 0.74,0.67 0.21,0.47 0.31,1.57 -0.05,0.47 -0.26,0.37 -0.43,0.1 -0.36,0.63 -0.32,-0.06 -0.59,0.48 -1.12,1.79 0.88,0.15 0.27,-0.15 1.03,-1.47 1.05,-0.23 0.44,0.8 1.13,0.06 0.49,0.38 1.53,0.39 1.48,-0.83 2.41,0.84 3.06,0.34 1.63,-0.02 0.28,0.6 -0.46,1.73 0.27,1.43 0.16,0.38 0.73,0.64 0.69,0.2 0.81,-0.03 0.34,0.16 0.21,0.62 -0.19,2 0.63,1.29 0.71,0.62 1.02,0.09 0.74,-0.2 0.3,0.06 0.8,0.34 0.44,0.4 0.15,0.97 -0.13,1.25 0.78,1.57 0,0.4 -0.31,0.42 -1.7,0.88 -1.11,1.16 -1.18,2.51 -0.34,1.12 -0.15,1.13 0.24,0.9 0.45,0.47 1.3,0.73 0.41,0.97 -0.21,0.85 -0.9,1.4 -0.61,1.28 -0.22,1.65 -0.28,0.36 0,0 -0.3,-0.55 -0.51,-0.27 -0.21,0.05 -0.06,0.27 -0.29,0.14 -0.76,-0.08 -0.18,-0.14 0.1,-0.45 -0.26,-0.11 -0.03,-0.24 -0.65,0 0,-0.24 0.3,-0.3 -0.08,-0.05 -0.46,0.05 -0.24,-0.13 0,0.27 -0.24,-0.06 0.05,-0.29 0.4,-0.54 -0.29,-0.32 0,-0.24 -0.46,-0.38 0.38,0 -0.11,-0.32 -0.11,-0.08 -0.32,0.19 -0.24,-0.19 0.05,-0.45 -0.35,-0.27 -0.19,0.16 -0.35,-0.16 0.14,-0.81 -0.6,0 -0.18,-0.26 -0.78,0.05 -0.11,-0.72 -0.32,-0.08 -0.54,0.1 -0.33,0.24 -0.29,-1.07 -0.22,-0.13 -0.35,0.45 -0.11,0.57 -0.4,0.32 0.27,0.61 -0.21,0.49 -0.7,0.64 -0.68,-0.24 -0.54,0.27 -0.1,0.51 -0.16,0.08 -0.22,-0.14 -0.27,1.07 -0.43,0.43 0.3,0.35 -0.38,0.05 -0.3,0.33 -0.32,0.96 -0.62,0.43 -0.37,0.51 -0.62,-0.03 -0.62,0.24 -1.13,0.57 -0.08,0.34 -1.48,0.25 -2.21,-0.11 -0.22,-0.05 -0.4,-0.51 -0.67,0.56 -1.21,0.48 -0.62,0.51 -0.62,-0.05 -0.51,0.59 -0.8,0.56 -0.08,0.38 -0.27,0.08 -0.27,0.83 0.3,2.7 -0.65,0.65 -0.27,0.77 0.54,0.33 0.06,0.83 0.67,0.61 0.11,0.35 -0.03,0.35 -0.73,0.94 -0.35,0.11 -0.4,-0.38 -0.3,0.19 -0.4,0 -0.46,-0.27 -0.37,0.08 -0.14,0.38 -1,0.53 -0.91,-0.26 -0.08,-0.25 -0.19,-0.05 -0.24,0.22 -1.4,0.16 -0.51,-0.38 -0.16,0.89 -0.3,0.35 -0.75,-0.7 -0.35,-0.03 0,-0.21 0.43,-0.41 0,-0.53 -0.38,-0.49 -0.43,-0.02 -0.05,-0.51 -0.65,0.05 0,0 z"
     title="Sumatera Selatan"
     id="ID-SS" />
  <path
     d="m 491.70571,219.54789 -1.17,-0.09 -0.65,-1.23 -0.08,-0.8 1.31,0.15 0.49,0.4 0.17,0.36 -0.07,1.21 z m -27.91,1.73 -1,0.06 -1.68,-2.02 -0.98,-1.56 0.07,-0.81 0.85,-2.25 0.85,-0.57 1.03,0.21 0.2,0.17 1.36,2.6 -0.11,3.33 -0.17,0.61 -0.42,0.23 z m 12.09,-14.43 0.6,3.99 0.21,0.38 -0.08,1.01 -2.23,1.93 -0.8,1.74 0.07,0.47 0.47,0.37 0.44,1.02 -0.24,1.32 -0.71,1.21 -0.94,0.26 -1.63,-0.58 -2.47,-0.2 -0.47,-0.18 -0.19,-0.93 0.84,-3.01 0.26,-0.61 0.87,-0.52 0.15,-0.34 -0.13,-1.46 -1.01,-2.32 0.74,-1.61 0.38,-0.21 1.03,-0.05 1.14,-0.32 1.43,-1.12 1.63,-0.79 0.64,0.55 z m 8.55,1.04 0.04,2.14 -0.2,0.85 -0.61,-0.66 0.15,-1.02 -0.73,-1.1 -0.4,0.21 0.16,2.07 -0.36,0.25 -0.61,-0.25 -0.15,-0.25 0.05,-0.41 0.36,-0.51 -0.05,-0.35 -0.14,-0.15 -0.42,0.22 -0.54,1.34 -0.43,1.92 -0.18,2.77 0.73,0.62 0.37,-0.08 2.93,2.31 0.03,0.37 -1.24,1.59 -1.61,0.7 -0.34,-0.09 -0.57,-0.45 -1.67,0.76 -0.45,0.43 -0.23,0.69 0.68,0.05 0.23,0.33 -0.21,0.58 -1.27,2.01 -0.44,0.27 -2.56,-0.12 -0.9,-1.51 -0.61,-1.57 2.87,-4.36 0.8,-2.15 1.25,-5.5 -0.16,-2.8 0.35,-1.3 0.87,-1.75 2.04,-1.44 0.46,-0.13 0.36,0.13 -0.3,0.52 0.24,0.76 1.01,0.56 1,1.4 0.4,2.1 z m -2.3,-11.67 0.36,0.06 1.48,-0.35 0.72,0.69 0.35,0.72 -0.09,0.72 -1.57,2.06 -0.25,0.13 -1.36,-0.08 -0.88,-0.89 -0.88,-1.2 -0.18,-0.47 -0.02,-0.73 0.94,-1.04 0.66,-0.14 0.72,0.52 z m 2.16,-48.96 0.48,0.99 -0.7,1.14 0.85,1.58 0.44,-0.07 0.41,-0.99 0.48,-0.37 0.18,-0.48 0.59,-0.66 0.81,-0.37 2.51,1.18 -0.44,2.76 -0.67,0.4 -0.59,0.85 -0.52,0.04 -1.18,-0.55 -0.26,-0.59 -0.67,-0.66 -0.52,0.22 -0.26,0.48 -0.18,0.59 -0.11,1.69 -0.18,0.29 -0.33,0 -0.48,0.33 -0.52,-0.26 -0.44,0 -0.33,-0.15 -0.07,-0.4 0.18,-0.26 0.37,-0.04 0.81,-0.92 -0.3,-1.07 -0.26,-2.17 -0.19,-0.33 -0.41,0.26 -1.18,1.32 -0.26,1.07 -0.74,0.92 -0.04,0.29 -1.18,1.07 -0.41,0.18 -0.55,-0.11 -0.7,-1.62 -0.55,-0.22 -0.18,-0.33 0,-0.85 0.48,-1.84 1,-1.21 0.26,-0.51 0.33,-0.4 0.44,-0.04 0.74,0.44 0.37,-0.26 1.96,-0.59 0.63,0.7 0.44,-0.88 0.3,0 0.34,0.41 z m -33.95,-41.37 0.42,0.06 2.03,-0.31 0.94,-0.82 0.3,0 0.32,0.22 0,0.42 -0.2,0.29 -0.59,0.02 -0.24,0.15 0.21,0.11 0.17,0.7 0.59,0.84 0.92,0.96 0.57,0.26 0.66,0.17 5.74,-0.78 0.19,0.11 0.58,1.19 0.32,0.13 0.35,-0.08 0.87,-0.72 0.48,0.02 1.83,0.74 0,0 -2.26,0.85 -0.26,-0.03 -0.52,0.6 -0.38,0 -0.13,0.65 -0.3,0.27 -0.42,-0.17 -0.49,-0.52 -0.48,-0.8 -0.85,0.14 -0.79,0.61 -1.11,0.29 -2.07,0.96 -1.45,0 -0.48,0.42 -1.33,-0.05 -0.89,-0.51 -0.35,0.41 -0.02,0.96 -0.52,0.1 -0.97,-0.38 -1.06,0.38 -0.35,0.34 -0.06,1.06 -0.32,0.17 0.26,0.43 0.58,0.32 0.49,0.78 1.07,0.34 0.69,0.03 0.17,1.46 -0.29,0.5 0,0 -1.37,-0.41 -1.73,0.44 -0.62,0.82 -2,-0.24 -1.53,0.35 -0.59,-0.19 -0.42,-0.45 -1.92,-0.58 -0.81,-0.52 -3.39,-0.19 -1.14,0.65 -1.68,0.58 -1.7,1.71 -2.12,3.1 0.35,0.33 -0.54,0.83 -0.2,2.11 -0.59,0.63 -0.49,-0.07 0.07,1.34 -0.46,1 -0.05,1.36 0.37,0.56 0.05,0.85 0.61,1.46 -0.27,0.85 -0.13,2.21 0.29,0.72 1.21,1.8 2.38,2.64 0.19,0.46 0.48,0.28 0.36,-0.03 0.76,-0.52 0.33,-0.07 0.58,0.43 0.23,0.56 1.1,0.11 1.44,2.34 -0.45,1.51 0.07,0.59 0.28,0.46 0.52,0.22 1.03,2.16 0.51,0.06 0.82,-0.43 0.25,-0.56 0.51,-0.22 0.68,0.01 0,0.72 0.2,0.34 0.51,0.18 1.18,-0.16 2.43,0.3 0.43,-0.29 0.95,-1.24 1.08,-2.17 2.22,-2.78 0.39,-0.12 0.29,-0.47 0.86,-0.67 0.66,-1.19 0.62,-0.35 1.15,-0.29 0.21,-0.93 0.5,-0.15 0.34,-0.02 0.33,0.29 -0.33,1.48 0.25,0.37 0.25,0 1.13,0.65 2.18,0.25 0.91,0.39 1.32,-0.88 0.75,-0.14 0.69,0.28 0.49,0.02 0.51,-0.51 0.39,-1.97 1.5,-0.58 0.97,0.43 2.68,-1 3.73,0.53 1.7,-0.01 2.61,-0.26 0.7,-0.36 -0.07,-0.26 -1.44,-0.51 -1.99,-0.2 -0.47,-0.3 0.03,-0.27 1.48,-0.63 1.52,-0.21 1.82,0.03 0.5,-0.15 0.35,-0.65 0.23,-0.01 2.66,0.11 1.54,0.59 1.69,0.91 0.75,1.92 -0.14,1.24 -0.79,0.92 -0.34,1.94 -0.5,0.68 -0.32,0.21 -1.15,-0.18 -0.39,-0.2 -1.26,-1.46 -0.33,-0.9 -1.46,-0.34 -4.31,0.63 -0.4,0.54 -0.11,0.72 -0.49,0.92 -1.3,1.42 -1,1.73 -1.18,0.94 -2.07,2.22 -1.12,1.42 -3.72,2.08 -2.62,0.34 -1.01,0.66 -2,0.39 -0.66,0.5 -0.97,2.39 -0.85,0.86 -0.48,0.26 -1.08,0.19 -1.11,-0.06 -0.33,-0.6 -1.27,-1.3 -1.95,-0.84 -0.51,0.26 -0.17,1 0.87,2.52 0.38,-0.3 1.08,-0.06 0.91,1 1.53,2.23 0.85,0.34 0.91,-0.16 0.78,0.23 2.11,2.17 2.27,3.87 0.78,2.54 2.03,1.65 3.05,2.14 0.02,0.68 -0.72,1.11 -0.02,0.37 1.91,1.71 0.25,0.15 0.55,-0.25 0.93,0.68 -1.09,1.29 -0.98,-0.27 -0.33,0.32 0,0 -0.12,-0.43 0.11,-0.2 -0.17,-0.15 -0.53,0.02 -0.42,-1.04 -0.55,0.1 -0.43,-0.61 -0.43,-0.18 0.11,-0.88 -0.16,-0.32 -1.08,-0.21 -0.51,-0.69 -0.43,-0.22 -1.05,0.05 -0.74,-0.14 -0.65,0.33 -1.98,-0.55 -2.65,-1.08 0,0 0.25,-0.76 0.41,-0.23 0.77,-1.49 0.27,-0.27 0.62,-0.17 -1.26,-2.55 -0.64,-0.5 -0.45,0.06 -0.67,-1 -0.83,-0.06 -0.62,-0.21 -1.27,-0.98 -0.68,-0.12 -0.86,0.07 -0.96,-0.58 -1.72,-0.29 -4.7,-2 -0.77,-0.1 -0.23,-0.21 -1.01,-0.15 -0.46,0.13 -0.08,0.33 -0.84,0 -0.76,-0.33 -1.3,-0.67 -1.13,-1.08 -1.47,-2.04 -0.17,-0.46 -1.27,-1.45 -0.29,0.12 0,0.42 -0.8,2.46 -1.34,-0.58 -1.8,0 -0.84,-0.38 -0.13,-0.58 -1.47,0.13 -0.33,-0.17 -0.92,0.92 -0.59,0.13 -0.34,0.33 -0.4,-0.54 0,0 -0.24,-0.89 0.36,-0.21 -0.15,-0.34 -0.05,-2.75 -0.31,0.11 -0.56,-0.24 -0.62,0.09 -0.4,-0.27 0.11,-0.54 0.33,-0.4 -0.44,-0.77 -0.39,-0.12 0.08,-0.63 -1.04,-0.98 -0.28,-0.85 0.55,-0.56 0.08,-0.27 -0.57,-0.55 -0.76,-0.44 -0.36,0 -0.57,0.46 -0.63,0.08 -0.38,-0.57 -0.35,0.06 -0.32,-0.21 -0.49,-0.63 0,-0.26 0.65,-0.08 0.57,-0.33 -0.11,-0.25 -0.55,0.2 0.19,-0.38 1.55,-0.19 0.19,-0.38 -0.05,-0.55 0.55,-1.21 -0.03,-0.5 -0.38,0.08 -0.09,-0.25 -0.15,-1.39 -0.26,-0.9 0,-0.94 0.22,-0.56 -0.11,-0.9 0,0 1.92,-1.56 0.15,-0.99 0.61,-0.58 0.31,-0.02 0.9,1.93 0.21,0.97 0.57,0.9 0.21,0.03 0.29,-0.53 0.07,-0.52 -0.3,-1.82 -0.82,-1.07 -0.84,-2.81 0.14,-2.57 0.16,0 0.15,-0.75 0.64,-1.65 -0.33,-1.19 -1.36,0.42 -0.32,-0.15 -0.71,-0.49 -0.98,-1.82 1.1,0.19 -0.08,-0.58 0.86,0.44 0.51,0.41 -0.05,0.41 0.51,0.34 0.2,0.53 0.71,0.17 0.68,-0.78 0.39,-1 -0.04,-1.63 -0.33,-0.61 -1.34,-1.38 -0.12,-0.37 0.42,-0.27 0.82,0.29 0.91,0.03 0.07,-0.26 -0.29,-0.97 -0.59,-0.71 -0.03,-0.23 0.52,-0.81 0.04,-0.65 0.44,-0.68 0.65,-0.42 0.95,-0.11 0.55,-0.4 0.14,-0.78 -0.36,-1.65 0.02,-0.51 0.19,-0.35 0.74,-0.62 0.75,0 1.75,-0.97 0.28,-0.5 0.04,-1.51 0.23,-0.72 0.62,-0.45 0.6,-0.01 0.32,0.21 0.08,0.5 -0.22,1.14 0.13,0.4 1.39,0.93 2.68,0.49 0.47,-1.17 0.13,-0.77 0.63,-1.02 0.7,-0.73 1.12,-0.39 0.82,-0.87 0.5,-2.27 -0.18,-1.4 0.2,-0.77 2.11,-0.32 2.48,0.31 0.84,0.34 1.74,1.1 z"
     title="Sulawesi Tengah"
     id="ID-ST" />
  <path
     d="m 55.59571,131.30789 0.42,0.04 0.71,0.82 0.52,0.91 0.04,0.51 -0.33,0.36 0.19,0.23 -0.15,0.8 0.11,0.46 -0.21,0.32 -0.25,0.09 0.36,0.76 -0.06,0.21 -0.21,0.11 -0.38,0.06 0.23,-0.63 -0.1,-0.13 -0.29,0.25 -0.33,-0.15 -0.23,0.08 -0.19,0.42 0.21,0.3 -0.1,0.25 -0.29,-0.4 -0.61,-0.42 -1.4,-0.48 0.59,-0.25 0.04,0.23 0.34,-0.02 0.21,-0.84 0.33,-0.23 -0.06,-1.16 0.21,-0.84 0.42,-0.36 0.44,-0.19 0.17,-0.42 -0.52,-0.72 0.17,0.03 z m -0.54,-4.25 0.1,0.23 0.32,-0.23 0,0.49 1.11,1.29 0.11,0.57 -0.13,0.36 0.27,0.53 -0.04,0.32 0.98,0.72 0.42,0.55 -0.08,0.91 -0.38,0.02 -0.06,0.23 0.27,0.61 -0.11,0.19 -0.5,-1.18 -0.29,-0.23 -0.99,-1.58 -0.25,-0.11 0,-0.4 -1.11,-1.37 0,-0.15 -0.32,-0.95 -0.96,-0.47 0.99,-0.46 0.65,0.11 z m 3.91,-3 1.02,0.1 0.51,-0.13 0.29,0.32 1.26,-0.25 1.04,0.99 -0.13,0.43 0.09,0.13 -0.41,0.08 -0.2,-0.21 -0.62,-0.1 -0.53,0.42 -0.38,0.05 -0.42,-0.18 -0.87,0.13 -0.9,-0.34 -0.89,-0.01 -0.32,-0.21 -0.11,-0.67 0.79,-0.54 0.66,-0.11 0.12,0.1 z m -18.92,-21.46 0.33,0.76 2.46,3.35 1.77,0.62 2.11,1.87 0.46,1.18 -0.7,1.61 -0.16,4.02 -0.28,0.5 -1.03,1.1 -1.93,-0.49 -0.34,-0.41 0.16,-0.31 -1.33,-3.39 -2.06,-2.14 -0.95,-0.05 -0.47,-0.21 -0.33,-0.97 -0.81,-1.55 -1.64,-2.7 -2.35,-2.29 0.75,-0.31 1.14,0.06 0.49,-0.13 1.39,-1.24 1.11,-0.23 1.49,0.54 0.72,0.81 z m 16.86,-4.050005 0.68,0.12 0.3,-0.51 0.43,0.25 0.39,0.69 -0.69,0.12 -1.27,-0.09 -0.71,-0.26 -0.19,-0.49 0.48,-0.63 0.59,0.25 0,0.55 z m -35.75,-11.74 -1.73,-0.16 -0.31,-0.19 -0.3,-1 -4.1,-2.69 -3.14,-1.12 -1.02,-0.19 -2.0199995,-1.93 -0.18,-0.6 0.09,-0.29 1.6199995,-2.03 1.61,0.31 1.96,2.43 0.57,0.26 1.24,0.18 1.95,2.1 2.31,1.59 1.46,0.6 0.48,0.71 0.01,0.46 0.43,1.11 -0.93,0.45 z m 29.74,3.28 0.61,-2.79 -0.53,-1.62 -0.83,-0.35 0.06,-0.71 -0.41,-0.56 -0.18,-1 0.24,-1.41 0.62,-0.21 -0.03,-0.26 -0.5,-0.5 -0.15,-0.65 0.06,-0.38 0.33,-0.5 -0.24,-0.29 0.03,-0.26 -0.95,-0.12 -0.59,-1.06 -0.92,-0.24 0,-1.06 -0.27,-0.88 0.03,-0.53 -0.21,-0.26 0.18,-0.12 0.62,0.06 0.09,-0.97 -0.62,-0.65 -0.06,-0.74 -0.5,-0.5 -0.59,-0.12 -0.09,-0.18 2.37,-0.65 0.24,-0.79 -0.38,-0.71 -0.27,0.12 -0.65,-0.44 -0.03,-0.44 -0.27,-0.56 0.33,-0.53 -0.56,-0.41 -0.21,-0.88 -0.74,-0.35 0.03,-0.74 -0.27,-0.18 0,-0.32 -0.47,-0.5 -0.33,-0.82 0.44,-0.62 1.48,-1.18 0.12,-0.35 -0.41,-0.74 0.09,-0.32 0.18,-0.03 0.56,0.38 0.15,-0.27 -0.06,-0.38 1.21,-0.65 0.24,-1.33 0.21,-0.29 -0.03,-0.97 0.47,-0.68 -0.15,-0.47 0.41,-0.24 0.03,-0.38 -0.3,-0.53 0.09,-0.21 0.38,0.09 0.56,-0.12 0.27,-0.12 0.06,-0.32 0.77,-0.21 0.8,0.15 0.4,-0.14 0,0 0.1,2.71 0.77,1.04 1.19,-0.04 1.49,0.64 1.11,0.66 0.82,1.3 1.74,0.44 0.35,0.59 -0.1,0.53 0.23,0.83 2.14,1.41 2.23,0.73 1.77,0.98 3.96,2.5 1.18,1.06 1.21,0.47 0.92,0.65 0.72,1.28 0.36,0.35 0.52,0.31 1.36,0.41 1.86,1.05 2.36,2.36 1.38,1.1 0.13,0.33 0.1,2.19 -0.14,0.6 -0.58,0.79 0.04,0.44 1.14,1.28 -0.27,0.26 0.51,-0.15 -0.31,-0.75 0.24,-0.46 -0.53,-0.4 -0.38,0.04 -0.03,-0.14 0.94,-0.63 0.4,0.07 0.71,0.77 -0.07,1.39 0.73,1.7 0.13,-0.02 -0.4,-1.63 0,-0.73 0.3,-0.53 0.59,-0.35 0.62,0.02 0.72,0.9 0.65,1.27 0.54,0.52 0.22,0.56 -0.4,1.27 0.12,2 0.71,1.57 0.16,0.94 -0.51,1.72 -0.24,2.98 -0.47,1.25 0,0.39 0.28,0.31 1.89,0.35 0.24,0.78 -0.32,0.27 -0.04,0.43 0.59,0.12 0.08,0.31 -0.12,0.39 0.16,0.31 -0.08,0.47 -0.43,0.710005 -0.08,0.39 0.24,0.24 -0.12,0.47 -0.83,0.71 -0.79,0 -0.04,0.39 -0.28,0.16 -0.59,-0.12 -0.47,0.12 0,0.35 -3,0.16 -0.39,0.27 0.04,0.39 0.24,0.24 0.24,-0.04 0.51,0.94 0.2,1.59 0.28,0.51 0.59,0.43 0.08,0.31 -0.63,0.08 -0.55,0.31 -0.04,0.43 0.39,0.16 0.35,1.02 -0.16,0.63 -0.24,0.27 -0.75,0.04 0,0.23 0.43,0.47 0.43,-0.04 -0.12,0.43 0.12,0.71 -0.28,0.2 0.51,0.74 0.55,0.43 -2.13,-0.71 -0.28,-0.35 -1.3,-0.47 -0.32,-0.71 -0.67,0.12 -0.39,-0.35 -0.28,-0.04 -0.59,0.35 0.08,2.08 -0.28,0.31 0,0.31 0.28,0.78 0.63,0 0.63,0.24 0.08,1.17 0.67,0.51 0,0.67 -0.67,0.82 -0.51,0.31 -0.71,0.12 -0.63,-0.04 -0.12,-0.2 -0.51,-0.12 -0.28,0.04 -0.83,0.43 -0.63,-0.47 -0.08,-0.39 -0.51,-0.67 -1.46,0.51 -1.06,-0.43 -1.22,0.78 -0.47,0.12 -0.87,1.61 -0.63,0.78 -0.79,0.08 -0.75,0.35 -0.93,1.39 -0.2,-0.06 -0.26,-0.21 0.32,-0.15 0,-0.87 -0.79,-0.48 0.42,-1.16 -0.58,-2.95 -1.17,-3.28 -1.23,-2.78 -2.17,-6.42 -1.33,-3.04 -0.83,-1.06 0.01,-0.33 0.19,0.01 0.45,0.48 0.19,0.08 0.19,-0.16 0.85,-1.330005 0.02,-0.83 -0.92,-1.36 -0.76,-0.62 -0.26,0.04 -0.23,0.27 0.5,0.15 0.21,0.68 -0.41,0.03 -0.74,-0.47 -2.04,-2.76 -0.56,-0.51 -1.45,-0.92 -3.43,-1.71 -1.55,-1.11 z"
     title="Sumatera Utara"
     id="ID-SU" />
  <path
     d="m 270.32571,268.50789 -2.04,-0.09 -5.85,-2.13 -0.41,-0.33 -0.25,-0.48 -1.97,-0.62 -2.48,-1.28 -1.29,-0.48 0,0 0.58,0.03 0.31,-1.28 0.4,-0.24 0.2,-0.42 0.26,-0.1 0.34,-0.51 0.12,-0.88 -0.32,-0.28 0.18,-0.43 0.61,-0.16 1.26,0.13 0.29,-0.12 0.2,0.17 -0.03,0.59 0.26,0.14 0.57,-0.77 2.39,-1.88 0.81,3.89 0.32,0.06 0.43,0.4 0.36,-0.23 0.23,0.09 0.21,0.34 1.1,-0.23 0.14,0.14 0.24,-0.23 0.19,0.33 0.41,-0.05 0.17,-0.22 0.32,0.13 0.37,0.46 0.24,-0.27 0.29,0.17 -0.05,0.89 -0.29,0.84 0.02,1.1 -0.23,0.55 0.57,1.61 -0.05,0.75 0.23,0.18 0.32,-0.38 0.22,0.01 -0.24,0.61 0.08,0.11 0.18,-0.18 0.12,0.05 z"
     title="Yogyakarta"
     id="ID-YO" />
  <path
     d="m 506.31571,285.45789 0.03,0.31 -0.19,0.24 -0.04,0.59 -0.2,0.43 0.12,0.56 -0.3,0.15 -0.14,0.43 -0.49,0.07 -0.31,0.4 -0.17,-0.02 -0.11,0.3 0.12,0.25 -0.55,0.68 0.22,0.45 -0.23,0.5 -1.21,0.28 0.14,-0.86 -0.25,-0.61 -0.83,-0.81 -0.21,-0.04 -0.7,0.42 -0.2,0.48 -0.41,0.11 -0.26,-0.32 -0.46,0.02 -0.88,-1.19 0,0 1.84,-0.67 0.56,-0.7 1.86,-0.7 3.25,-0.75 z m 48.01,-12.17 -2.76,2.21 -1.31,1.34 -3.94,1.3 -2.31,0.34 -1.29,0.62 -0.72,0.7 -0.34,0.84 -0.8,0.89 -2.6,0.43 -2.96,0.26 -3.63,2.38 -1.7,0.07 -1.08,0.28 -6.72,2.18 -1.12,0.66 -2.05,1.97 -1.42,0.21 -0.69,0.46 0,0 -0.16,-1.19 -0.48,-0.56 -0.04,-0.58 -0.97,-0.67 -0.26,-1.08 0.05,-0.39 0.28,-0.57 1.04,-0.02 0.72,0.56 0.03,-0.14 0.64,-0.38 0.69,-0.08 -0.15,-0.75 0.26,-0.89 -0.02,-0.85 -0.61,-0.51 -0.26,-0.05 -0.41,-0.45 -0.28,0.63 -0.32,0.34 -0.61,0.17 -0.67,0.52 -0.45,0.01 -0.51,-0.25 -0.23,-0.36 0.01,-0.52 0.3,-0.63 -0.2,-0.08 0,0 0.55,-0.4 2.12,-3.05 0.28,-1.37 0.62,-0.8 1.46,-0.43 3.37,-0.66 4.92,-0.72 2.35,-0.85 1.62,0.11 0.84,0.22 0.61,0.34 0.95,0.07 2.69,-0.44 0.93,-0.38 1.23,-0.85 0.93,-0.06 1.61,0.48 0.64,0.54 0.39,0.04 3.6,-1.08 2.2,-1.11 1.84,-0.62 3.35,0.15 1.81,1.11 0.02,0.64 -0.88,0.75 z"
     title="Timor-Leste"
     id="TL" />
  <path
     d="m 384.45571,12.917885 -0.36,0.04 -1.07,-0.26 -0.27,-0.31 0.13,-0.24 0.97,-0.08 0.68,-0.27 0.12,-0.23 -0.1,-0.21 -0.61,-0.08 -0.06,-0.24 0.18,-0.18 0.99,-0.25 0.42,0.3 0.4,0.67 -0.04,0.47 -0.21,0.26 -1.17,0.61 z m -11.24,0.77 0.28,0.13 0.42,-0.06 0.66,-0.28 3.21,-3.9699996 0.11,-0.31 -0.43,-1.17 0.02,-0.42 0.65,-0.77 0.36,-0.24 0.96,-0.15 0.57,0.19 1.23,0.78 0.06,0.98 -0.13,0.46 0.14,1.6199996 0.6,2.21 3.09,1.74 1.59,0.03 1.55,0.4 0.49,0.4 0.83,1.18 0.26,0.63 -0.29,2.25 -0.22,0.13 -0.66,-0.1 -0.51,0.2 -0.51,0.4 -0.21,0.48 0.03,0.25 1.05,1.54 0.21,1.84 -0.78,0.73 -2.2,0.76 4.83,-0.33 1.81,-0.65 1.73,-1.79 0.35,-0.09 0.72,0.72 1.32,2.69 -0.77,0.93 -0.69,0.12 -1.89,-0.18 -0.4,0.28 0.17,0.74 0.65,1.21 2.94,-0.08 0.53,-1.68 0.35,-0.29 1.42,-0.41 1.99,0.35 1.75,0.85 1.8,1.2 1.21,0.88 0.75,0.8 4.2,2.79 2.34,0.44 0.56,-0.15 0.5,-0.39 1.01,-0.13 0.85,0.69 0.64,1.01 -0.06,2.09 -0.84,1.29 -0.91,0.63 -1.75,0.73 -2.71,0.73 -3.66,1.46 -2.63,-0.27 -1.78,-0.7 -0.58,-0.54 -1.02,-0.09 -2.54,1.28 -1.16,1.27 -0.14,0.6 2.59,2.98 2.33,1.51 0.22,-0.31 0.18,-0.03 0.77,0.35 0.03,0.48 -0.34,0.46 0.73,0.65 0.6,-0.43 0.88,0.07 0.87,1.44 -0.26,0.39 -1.39,1.11 -2.49,0.05 -3.82,0.71 -1.01,0.3 -2.23,1.14 -1.56,-0.38 -0.74,-0.71 -2.94,-1.51 -1.1,0.36 0.39,1.49 -0.88,1.16 -0.15,0.5 0,0 -0.24,-0.17 -0.89,0.26 -1.21,-0.34 -0.24,-0.15 -0.4,-0.86 -3.02,-2.15 -0.53,0.21 -0.09,0.19 -0.64,0.16 -0.59,-0.11 -0.65,0.17 -1.11,-0.15 -0.34,0.39 -0.28,-0.3 -0.65,-0.06 -0.29,-0.23 -0.73,-0.18 -0.53,0.41 -0.69,0.2 -0.49,-0.28 -0.26,0.11 -0.38,-0.48 -0.41,-0.25 -0.26,0.5 -0.28,0.16 -0.31,0.1 -0.53,-0.16 -0.77,0.24 -0.25,-0.61 -0.38,-0.12 -0.41,-0.45 -0.54,0.67 0.05,0.62 -0.47,0.08 -0.37,-0.16 -0.23,0.54 -0.55,0.14 -0.19,-0.63 -1.17,-0.97 -1.52,0.35 -0.3,-0.18 -1.41,-0.21 -0.15,0.11 -0.13,0.64 -0.85,0.33 -0.39,0.76 -0.2,0.13 -0.65,-0.5 -0.11,-0.49 -0.27,-0.2 -1.51,-0.3 -0.33,-0.57 -0.53,0.19 -0.12,1.04 0.14,0.42 -0.72,0.6 -0.13,0.57 -0.41,0.11 -0.14,-0.33 -0.4,-0.06 -0.79,0.91 -0.37,-0.03 -0.33,0.67 -0.04,0.93 0,0 0,0.03 0,0 -0.34,-0.07 -0.55,-0.43 -0.31,-0.74 0.43,-1.1 0,-5.7 -0.62,-3.49 -0.49,-4.11 -1.71,-0.26 0,0 0.88,-0.36 0.5,-0.46 0.28,-1.91 -0.26,-0.4 -0.51,0.04 -0.77,-0.35 -2.17,-1.53 0.36,-1.58 2.56,-2.01 4.05,-0.05 0.95,-0.24 0.54,-0.52 0.8,-1.4 0.41,-1.77 2.29,-1.61 0.04,-1.03 0.64,-1.34 0.34,-2.59 3.78,-4.07 2.98,-2.25 0.11,-0.88 2.36,-2.71 -0.01,-1.25 0.24,-1.2699996 1.02,-2.1 0.66,-0.87 0.21,-0.09 1.14,1 0.12,0.28 0.34,2.52 -0.14,0.7999996 -0.72,0.93 -0.5,1.03 -0.07,0.73 0.12,0.3 z m 8.64,-12.7299996 -0.11,1.4 -0.45,1.03 -1.75,0.18 -0.89,0.54 -0.33,0.56 -0.22,0 -0.25,-1.14 0.18,-1.75 0.14,-0.21 1.29,-0.87 1.34,-0.32 0.8,0.15 0.25,0.43 z m -7.06,1.69 -0.31,0.66 -0.08,-0.08 0.46,-1.49 2.11,-1.36 0.29,0.77 0.01,0.72 -1.04,0.43 -1.44,0.35 z"
     title="Sabah"
     id="MY-12" />
  <path
     d="m 280.28571,86.227885 -0.75,0.29 -0.3,-0.21 -0.81,-1.34 0.14,-0.81 -0.32,-4.06 0.18,-0.59 0.44,-0.22 0.44,0.35 0.47,1.06 -0.08,3.49 0.59,2.04 z m 70.35,-45.54 1.71,0.26 0.49,4.11 0.62,3.49 0,5.7 -0.43,1.1 0.31,0.74 0.55,0.43 0.34,0.07 0,0 -0.01,0.13 0,0 -0.67,2.08 -0.45,0.41 -0.85,0.23 0.13,0.31 0.78,0.56 0.05,0.18 -0.04,0.56 -0.52,1.04 -0.14,0.71 -0.05,1.55 0.16,0.86 0.38,0.47 0.13,1.1 0.58,1.01 -0.4,0.58 -0.4,-0.63 -0.34,-0.02 -0.63,1.26 -0.42,2.81 0.05,0.18 0.71,0.52 0,0.2 -0.81,0.67 -0.13,0.25 0,0.84 -0.18,0.34 -1.03,0.14 -0.81,0.77 -1.23,0.09 -0.04,-0.41 -0.61,-0.65 -0.34,0.83 -1.59,1.06 -0.25,1.06 -0.96,0.77 0.04,0.18 0.51,0.13 0.18,0.27 -0.18,0.34 0,0.43 -0.6,0.52 0,0.38 0.23,0.14 0,0.49 -0.09,0.41 -0.31,0.38 0.31,0.47 0.99,-0.31 0.67,0.79 0.11,0.34 0.47,0.34 -0.07,0.31 -0.6,0.5 -0.78,-0.02 -0.58,0.18 -0.45,0.41 -0.2,0.59 -0.67,0 -0.51,0.59 -0.43,0.23 -0.67,-0.11 -0.31,0.63 0.33,0.43 -0.04,0.23 -0.78,0.49 -1.84,0.2 -0.34,1.31 0.02,0.82 0.16,0.29 0.35,0.19 -0.16,0.96 0.2,0.45 0.76,-0.34 0.51,0.25 0.02,0.22 -0.69,0.52 -0.05,0.23 0.4,0.81 -0.36,0.34 -0.67,0.11 -0.45,0.64 -0.54,-0.25 -0.56,0.16 0.07,0.27 -0.49,0.66 0.13,0.13 0.11,1.19 -0.13,0.99 -0.38,0.31 -0.52,0.92 -0.8,0.470005 -0.12,0.75 0.18,0.3 -0.49,0.81 0,0 -0.21,0.42 -0.39,0.12 -2.58,-1.51 -0.58,0.54 -1.58,0.66 -0.7,0.09 -0.24,0.45 0,0 -0.34,0.14 0,0 -0.2,-0.28 -0.97,-0.65 -3.05,0.32 -0.4,0.45 -1.92,0.79 -0.07,0.17 0.13,0.2 -0.28,0.84 -1.9,0.77 -0.38,0.45 -0.35,0.22 -0.3,0 -0.32,-0.1 -0.75,-1.34 -0.67,-0.3 -0.82,0.05 -0.57,0.22 -0.33,0.3 -0.4,-0.02 -0.3,-0.37 -0.6,-0.37 -0.17,-0.35 -0.72,-0.5 -0.77,-0.2 -1.6,0.15 -0.75,-0.22 -0.38,-0.67 -0.37,-0.05 -1.35,0.45 -0.75,-0.07 0.15,-0.45 0.3,-0.3 0.5,-0.17 0.5,-0.99 0.17,-0.05 -0.13,-0.4 -0.52,-0.3 -0.63,-0.120005 -0.92,0.07002 -0.82,-0.22001 -0.2,0.05 -0.35,0.47001 -0.57,0.3 -0.35,-0.02 -0.55,-0.4 -1.65,0.12 -2.9,-0.37001 -1.02,0.37001 -0.08,0.3 -0.55,0.27 -1.57,0.35 -1.27,0.79 -0.42,0 -0.5,0.55 0.42,0.65 -0.05,0.65 -0.85,0.84 -0.15,1.49 -0.25,0.6 0.03,0.65 -3.22,0.22 -1.35,1.39 -0.32,0.77 -1.7,-0.35 -0.58,0.17 -1,-0.52 -0.27,0.02 -1.13,0.82 -0.52,0.07 -0.1,0.52 -0.23,0.02 -0.7,-1.17 -0.77,-0.12 -0.7,0.3 -0.5,0.02 -0.5,-0.32 -1.75,-0.57 -0.32,-0.3 -1.95,0.57 -3.85,0.5 -0.27,0.6 -0.63,0.55 -0.72,0.12 -0.95,0.55 -0.77,0.25 -0.38,0.32 -0.45,0.02 -0.45,-0.45 -0.4,0.67 -0.55,0.12 -0.73,-0.07 -1.2,-0.42 -0.35,-0.27 -0.9,-1.37 -0.97,-0.25 -0.98,0 -0.32,-0.97 -0.42,-0.72 -0.48,-0.4 -0.15,-0.52 -0.45,-0.67 -0.73,-0.15 -0.6,0.07 -0.43,-0.35 -0.35,-0.87 -1.49,-0.74 -0.17,-1.39 -0.25,-0.3 -0.5,-0.2 -1.27,-0.05 -0.83,-1.29 -0.35,-0.15001 -1.82,-1.81 -0.3,-0.65 0.42,-2.14 -0.15,-0.35 -1.2,-0.3 -0.4,-0.62 -0.45,-0.32 -0.25,-0.59 0.05,-0.47 0.6,-0.07 0.3,-0.75 0.38,-0.22 0.5,-1.38 0,0 0.15,1.18 -0.07,1.14 0.34,0.66 0.67,0.8 3.27,2.23 0.49,0.54 0.93,0.14 4.69,-0.4 1.11,-1.52 0.23,-0.13 0.2,0.07 2.34,2.65 0.05,0.33 3.85,1.16001 0.53,0.29 0.12,0.32 -0.1,0.33 -1.02,0.89 0.2,0.1 0.81,-0.14 0.49,-0.46 0.21,-1.43 0.82,-0.09 2.67,1.23 1.5,1.57 1.6,0.70999 2.84,0.53 1.02,-0.21999 -1.58,-1.15001 -0.78,-0.05 -0.93,0.34001 -0.49,-0.06 -1.76,-1.06999 -0.78,-1.23 -0.22,-0.67 0.5,-1.62001 0.61,-0.28 1.88,-4.57 0.56,-2.04 0.59,-0.83 0.27,-0.15 1.21,0.31 0.42,-0.23 0.37,-0.47 0.03,-0.2 -0.29,-0.08 -2.82,0.38 -0.33,-0.08 0.18,-2 0.49,-2.35 0.25,-0.41 0.33,-0.12 1.23,0.72 0.91,0.83 0.45,-0.29 0.97,-0.21 -0.82,-1.93 0.58,-3.3 0.2,-0.38 3.81,-2.63 2.68,-0.44 2.19,-0.12 2.47,-0.43 13.35,-3.37 1.53,-0.48 0.99,-0.54 0.55,-0.52 0.7,-1.07 3.33,-4.02 2.42,-3.54 1.78,-2 2.63,-2.14 1.14,-1.11 3.3,-4.26 0.66,-1.33 0.52,-2.04 -0.05,-0.78 -0.5,-1.46 0.07,-0.22 0.53,-0.29 2.04,0.12 0,0 1.91,0.72 1.54,2.08 0.25,1.72 1.11,1.23 2.52,2.14 1.23,1.41 0.06,0.37 0.25,0.25 0.55,-0.06 1.29,-0.73 1.23,-1.35 0.98,-3.49 -0.06,-1.16 -0.31,-0.31 -0.98,-4.84 0.06,-0.43 1.11,-1.1 1.6,-0.18 0.49,-0.18 0.37,-0.31 0.45,-0.85 0,0 0.22,1.31 0,0 -0.24,0.71 0.18,2.15 0.43,1.23 0.74,3.31 2.03,0.73 2.15,0.49 0.31,-0.12 -0.12,-0.92 -1.05,-0.8 -0.25,-0.37 -0.12,-0.74 0,-1.41 0.18,-0.49 -0.06,-0.74 -0.98,-3.06 -1.21,-1.58 0,0 1.25,-0.91 1.14,0.56 0.72,0.55 0.5,-0.1 0.62,-0.45 1.48,-1.7 z"
     title="Sarawak"
     id="MY-13" />
  <path
     d="m 404.56571,47.287885 -0.48,0.67 -0.67,-0.01 -3.11,-1.24 2.23,-0.3 2.03,0.88 z m -59.64,-4.6 1.21,1.58 0.98,3.06 0.06,0.74 -0.18,0.49 0.12,2.15 0.25,0.37 1.05,0.8 0.12,0.92 -0.31,0.12 -2.15,-0.49 -2.03,-0.73 -0.74,-3.31 -0.43,-1.23 -0.18,-2.15 0.24,-0.71 0,0 0.29,0.24 0.2,-0.08 1.09,-0.8 0.41,-0.97 z m -2.74,0.01 -0.13,0.26 0.63,-0.1 0.03,0.14 0,0 -0.45,0.85 -0.37,0.31 -0.49,0.18 -1.6,0.18 -1.11,1.1 -0.06,0.43 0.98,4.84 0.31,0.31 0.06,1.16 -0.98,3.49 -1.23,1.35 -1.29,0.73 -0.55,0.06 -0.25,-0.25 -0.06,-0.36 -1.23,-1.41 -2.52,-2.14 -1.11,-1.23 -0.25,-1.72 -1.54,-2.08 -1.91,-0.72 0,0 1.1,-0.01 0.4,0.19 1.69,-0.24 3.8,-1.65 0.43,-0.28 2.1,-2.16 1.22,-0.92 3.06,-1.91 2.19,-0.88 0.5,-0.1 0.5,0.1 0.1,0.15 -1.97,2.33 z"
     title="Brunei Darussalam"
     id="BN" />
</svg>
`,te={"ID-AC":`sumatra`,"ID-SU":`sumatra`,"ID-SB":`sumatra`,"ID-RI":`sumatra`,"ID-KR":`sumatra`,"ID-JA":`sumatra`,"ID-BE":`sumatra`,"ID-SS":`sumatra`,"ID-BB":`sumatra`,"ID-LA":`sumatra`,"ID-BT":`jawa`,"ID-JK":`jawa`,"ID-JB":`jawa`,"ID-JT":`jawa`,"ID-YO":`jawa`,"ID-JI":`jawa`,"ID-KB":`kalimantan`,"ID-KT":`kalimantan`,"ID-KS":`kalimantan`,"ID-KI":`kalimantan`,"ID-KU":`kalimantan`,"ID-SA":`sulawesi`,"ID-GO":`sulawesi`,"ID-ST":`sulawesi`,"ID-SR":`sulawesi`,"ID-SN":`sulawesi`,"ID-SG":`sulawesi`,"ID-BA":`bali`,"ID-NB":`bali`,"ID-NT":`bali`,"ID-MA":`maluku`,"ID-MU":`maluku`,"ID-PA":`papua`,"ID-PB":`papua`,"ID-PE":`papua`,"ID-PP":`papua`,"ID-PS":`papua`,"ID-PT":`papua`};function ne(){let e=ee;return e=e.replace(/width="[^"]*"/,`width="100%"`),e=e.replace(/height="[^"]*"/,`height="auto"`),e=e.replace(`<svg`,`<svg class="indonesia-real-svg" id="indonesia-real-svg" viewBox="0 0 800 320"`),Object.entries(te).forEach(([t,n])=>{let r=RegExp(`id="${t}"`,`g`);e=e.replace(r,`id="${t}" data-region="${n}" class="province-path region-${n}"`)}),e}function re(){let e=N[0];return`
    <section class="map-section" id="map">
      <div class="container">
        
        <!-- Header -->
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-tag">
             Peta Interaktif Nusantara
          </span>
          <h2>
            Jelajahi 7 Wilayah Utama Indonesia
          </h2>
          <p>
            Klik wilayah pada peta asli Indonesia di bawah ini untuk melihat detail lanskap, statistik, dan keajaiban wisatanya.
          </p>
        </div>

        <!-- Island Selector Tabs (Active Card) -->
        <div class="island-tabs" id="island-tabs" data-aos="fade-up" data-aos-delay="100">
          ${N.map((e,t)=>`
            <button 
              class="island-tab-btn ${t===0?`active`:``}" 
              data-id="${e.id}"
            >
              <span class="tab-dot"></span>
              ${e.name.replace(`Pulau `,``)}
            </button>
          `).join(``)}
        </div>

        <!-- Interactive Map Layout (Map Graphic + Region Card Display) -->
        <div class="map-content-grid" data-aos="fade-up" data-aos-delay="200">
          
          <!-- Real SVG Map Indonesia Graphic -->
          <div class="map-graphic-card">
            <div class="map-graphic-header">
              <span class="map-pulse"> Peta Indonesia</span>
              <p id="map-hover-tooltip">Arahkan kursor atau klik wilayah pulau</p>
            </div>
            
            <div class="map-hotspots-wrapper">
              <div class="map-bg-svg-container" id="map-svg-holder">
                ${ne()}
              </div>

              <!-- Floating Map Tooltip -->
              <div class="map-tooltip hidden" id="map-tooltip"></div>

              <!-- Quick region chips -->
              <div class="map-chips-container">
              </div>
            </div>
          </div>

          <!-- Dynamic Active Island Detail Display -->
          <div class="region-detail-card" id="region-detail-card">
            
            <div class="region-hero">
              <img 
                src="${e.image}" 
                alt="${e.name}" 
                id="region-img" 
                class="region-img"
              />
              <div class="region-hero-overlay"></div>
              <div class="region-badge-top">
                <!-- <span class="region-rating" id="region-rating">⭐ ${e.rating} / 5.0</span> -->
              </div>
              <div class="region-hero-title">
               <!-- <h3 id="region-name">${e.name}</h3>
                <p id="region-tagline">${e.tagline}</p> -->
              </div>
            </div>

            <div class="region-body">
              
              <!-- Key Stats Row -->
              <div class="region-stats-row">
                <div class="rstat">
                  <label>Luas Wilayah</label>
                  <strong id="region-area">${e.area}</strong>
                </div>
                <div class="rstat">
                  <label>Jumlah Provinsi</label>
                  <strong id="region-provinces">${e.provinces} Provinsi</strong>
                </div>
                <div class="rstat">
                  <label>Estimasi Penduduk</label>
                  <strong id="region-population">${e.population}</strong>
                </div>
              </div>

              <!-- Description -->
              <p class="region-description" id="region-description">
                ${e.description}
              </p>

              <!-- Highlights -->
              <div class="region-highlights">
                <h4> Daya Tarik Utama</h4>
                <ul class="highlights-list" id="region-highlights-list">
                  ${e.highlights.map(e=>`<li><span>✓</span> ${e}</li>`).join(``)}
                </ul>
              </div>

              <!-- Destinasi Populer List -->
              <div class="region-destinations">
                <h4> Destinasi Populer di Wilayah Ini</h4>
                <div class="mini-destinations-grid" id="region-destinations-grid">
                  ${e.destinations.map(e=>`
                    <div class="mini-dest-card">
                      <span class="mini-cat">${e.category}</span>
                      <strong>${e.name}</strong>
                      <small> ${e.location}</small>
                    </div>
                  `).join(``)}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  `}var ie=()=>`
    <section class="province-section section-padding" id="provinces">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Jelajah 38 Provinsi</span>
          <h2 class="section-title">Eksplorasi Provinsi Nusantara</h2>
          <p class="section-desc">Temukan kekayaan budaya, destinasi khas, dan fakta unik di setiap provinsi Indonesia.</p>
        </div>

        <div class="province-wrapper">
          <div class="province-selector" id="province-selector">
            <!-- Tabs diisi via JS -->
          </div>

          <div class="province-display-card" id="province-display-card">
            <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
              <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
              <p>Memuat provinsi...</p>
            </div>
        </div>
    </section>
  `,ae=()=>`
    <section class="culture-explorer-section section-padding" id="biodiversity">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle"> Biodiversitas Nusantara</span>
          <h2 class="section-title">Kekayaan Satwa Endemik Indonesia</h2>
          <p class="section-desc">Jelajahi keanekaragaman hayati dari Sabang sampai Merauke — mamalia, reptil, burung, dan biota laut yang menjadikan Indonesia sebagai salah satu negara megabiodiversitas terbesar di dunia.</p>
        </div>

<div class="culture-tabs" id="biodiversity-tabs">
          <!-- Tabs diisi via JS -->
        </div>

        <div class="culture-grid" id="biodiversity-grid-container">
          <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
            <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
            <p>Memuat biodiversity...</p>
          </div>
        </div>
      </div>
    </section>
  `;function oe(){return`
    <section class="culture" id="culture">

      <div class="container">

        <div class="section-header">

          <span class="section-tag">
             Indonesian Culture
          </span>

          <h2>
            Warisan Budaya Indonesia
          </h2>

          <p>
            Indonesia memiliki ribuan budaya yang diwariskan turun-temurun,
            mulai dari tarian, rumah adat, alat musik, hingga kain tradisional
            yang telah dikenal di seluruh dunia.
          </p>

        </div>

        <div class="culture-list" id="culture-list">
          <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
            <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
            <p>Memuat budaya...</p>
          </div>
        </div>

      </div>

    </section>
  `}var se=()=>`
    <section class="culinary-section section-padding" id="culinary">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Kuliner Khas Nusantara</span>
          <h2 class="section-title">Cita Rasa Autentik Indonesia</h2>
          <p class="section-desc">Nikmati kelezatan warisan hidangan tradisional bertabur rempah kaya aroma dan sejarah.</p>
        </div>

        <div class="culinary-grid" id="culinary-grid">
          <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
            <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
            <p>Memuat kuliner...</p>
          </div>
        </div>
      </div>

      <!-- Recipe Modal Overlay -->
      <div id="recipe-modal-overlay" class="modal-overlay">
        <div class="modal-container">
          <button id="close-recipe-modal-btn" class="modal-close-btn">&times;</button>
          <div id="recipe-modal-body" class="modal-content" style="padding: 2rem;">
            <!-- Dynamic Recipe Content -->
          </div>
        </div>
      </div>
    </section>
  `;function ce(){return`
<section class="gallery" id="gallery">

  <div class="container">

    <div class="section-header">

      <span class="section-tag">
         Gallery Indonesia
      </span>

      <h2>
        Keindahan Nusantara dari Barat hingga Timur
      </h2>

      <p>
        Jelajahi pesona alam, budaya, dan sejarah Indonesia melalui
        koleksi foto pilihan dari berbagai penjuru Nusantara.
      </p>

    </div>

    <div class="gallery-grid" id="gallery-grid">
      <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
        <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
        <p>Memuat galeri...</p>
      </div>
    </div>

  </div>

</section>
<div class="lightbox" id="lightbox">

    <span class="lightbox-close">

        ✕

    </span>

    <img
        class="lightbox-image"
        src=""
        alt=""
    >

    <div class="lightbox-caption">

        <h3></h3>

        <p></p>

    </div>

</div>
`}function le(){return`

<section class="timeline-section" id="timeline">

    <div class="container">

        <div class="section-header">

            <span class="section-tag">
            Sejarah Indonesia
            </span>

            <h2>
                Perjalanan Bangsa Indonesia
            </h2>

            <p>
                Jelajahi perjalanan panjang Indonesia dari masa kerajaan hingga Indonesia modern.
            </p>

        </div>

        <div class="timeline-layout">

            <!-- Sidebar Timeline kiri (diisi via JS) -->
            <aside class="timeline-sidebar" id="timeline-sidebar">
                <div style="text-align:center; padding:2rem 1rem; color:var(--text-muted, #b8c4d2);">
                    <p>Memuat timeline...</p>
                </div>
            </aside>

            <!-- Panel kanan: gambar + info -->
            <div class="timeline-content">

                <div class="timeline-image">
                    <img
                        id="timeline-image"
                        src=""
                        alt=""
                    >
                </div>

                <div class="timeline-info">
                    <span id="timeline-date"></span>
                    <h3 id="timeline-title">Memuat data...</h3>
                    <p id="timeline-description">Silakan tunggu sebentar.</p>
                    <!-- <button class="timeline-btn">Explore History →</button> -->
                </div>

            </div>

        </div>

    </div>

</section>

`}function ue(){return`
    <footer class="footer-premium" id="contact">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col footer-about">
            <div class="footer-logo">INDONESIA<span>EXPLORER</span></div>
            <p class="footer-desc">
              Platform eksplorasi pariwisata, kebudayaan, dan keanekaragaman hayati Indonesia kelas dunia. Dirancang untuk memperkenalkan keindahan Nusantara ke mata internasional.
            </p>
            <div class="footer-socials">
              <a href="#" class="social-icon">🌐</a>
              <a href="#" class="social-icon">📷</a>
              <a href="#" class="social-icon">🎥</a>
              <a href="#" class="social-icon">💬</a>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Navigasi Cepat</h4>
            <ul class="footer-links">
              <li><a href="#hero">Beranda</a></li>
              <li><a href="#destination">Destinasi Populer</a></li>
              <li><a href="#map">Peta Interaktif</a></li>
              <li><a href="#provinces">38 Provinsi</a></li>
              <li><a href="#biodiversity">Biodiversitas Satwa</a></li>
              <li><a href="#culture-explorer">Budaya Nusantara</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Eksplorasi</h4>
            <ul class="footer-links">
              <li><a href="#culinary">Kuliner Khas</a></li>
              <li><a href="#festivals">Kalender Festival</a></li>
              <li><a href="#stats3d">Statistik Indonesia</a></li>
              <li><a href="#quiz">Kuis Nusantara</a></li>
              <li><a href="#timeline">Sejarah Nusantara</a></li>
              <li><a href="#gallery">Galeri Foto</a></li>
            </ul>
          </div>


          <div class="footer-col">
            <h4 class="footer-heading">Berlangganan Buletin</h4>
            <p style="font-size: 0.88rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">
              Dapatkan rekomendasi destinasi rahasia & promo wisata Nusantara langsung di emailmu.
            </p>
            <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Terima kasih telah berlangganan!');">
              <input type="email" placeholder="Masukkan alamat email..." required>
              <button type="submit">Kirim</button>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2026 Indonesia Explorer. All rights reserved. Crafted for Awwwards Standard.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `}var de=`http://localhost:5000/api/v1`.replace(/\/$/,``),P=async(e,t={})=>{let n=p.getToken(),r={...t.headers};t.body&&!(t.body instanceof FormData)&&!r[`Content-Type`]&&(r[`Content-Type`]=`application/json`),n&&(r.Authorization=`Bearer ${n}`);let i={...t,headers:r};try{let t=await fetch(`${de}${e}`,i),n=await t.json();if(!t.ok)throw Error(n.message||`Request failed with status ${t.status}`);return n}catch(t){throw console.error(`API Error [${e}]:`,t),t.name===`TypeError`&&t.message.includes(`fetch`)?Error("Gagal terhubung ke Server Backend (port 5000). Pastikan server Express sedang berjalan (`npm run dev` di folder server)."):t}},fe={login:async(e,t)=>P(`/auth/login`,{method:`POST`,body:JSON.stringify({email:e,password:t})}),register:async(e,t,n)=>P(`/auth/register`,{method:`POST`,body:JSON.stringify({name:e,email:t,password:n})}),getMe:async()=>P(`/auth/me`)},pe={getStats:async()=>P(`/admin/stats`),getUsers:async()=>P(`/admin/users`),deleteUser:async e=>P(`/admin/users/${e}`,{method:`DELETE`})},me={getAll:async()=>P(`/destinations`),getById:async e=>P(`/destinations/${e}`),create:async e=>P(`/destinations`,{method:`POST`,body:e}),update:async(e,t)=>P(`/destinations/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/destinations/${e}`,{method:`DELETE`})},he={getAll:async()=>P(`/provinces`),getById:async e=>P(`/provinces/${e}`),create:async e=>P(`/provinces`,{method:`POST`,body:e}),update:async(e,t)=>P(`/provinces/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/provinces/${e}`,{method:`DELETE`})},ge={getAll:async()=>P(`/cultures`),getById:async e=>P(`/cultures/${e}`),create:async e=>P(`/cultures`,{method:`POST`,body:e}),update:async(e,t)=>P(`/cultures/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/cultures/${e}`,{method:`DELETE`})},_e={getAll:async()=>P(`/biodiversity`),getById:async e=>P(`/biodiversity/${e}`),create:async e=>P(`/biodiversity`,{method:`POST`,body:e}),update:async(e,t)=>P(`/biodiversity/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/biodiversity/${e}`,{method:`DELETE`})},ve={getAll:async()=>P(`/culinary`),getById:async e=>P(`/culinary/${e}`),create:async e=>P(`/culinary`,{method:`POST`,body:e}),update:async(e,t)=>P(`/culinary/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/culinary/${e}`,{method:`DELETE`})},ye={getAll:async()=>P(`/gallery`),getById:async e=>P(`/gallery/${e}`),create:async e=>P(`/gallery`,{method:`POST`,body:e}),update:async(e,t)=>P(`/gallery/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/gallery/${e}`,{method:`DELETE`})},be={getAll:async()=>P(`/festivals`),getById:async e=>P(`/festivals/${e}`),create:async e=>P(`/festivals`,{method:`POST`,body:e}),update:async(e,t)=>P(`/festivals/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/festivals/${e}`,{method:`DELETE`})},xe={getAll:async()=>P(`/timeline`),getById:async e=>P(`/timeline/${e}`),create:async e=>P(`/timeline`,{method:`POST`,body:e}),update:async(e,t)=>P(`/timeline/${e}`,{method:`PUT`,body:t}),delete:async e=>P(`/timeline/${e}`,{method:`DELETE`})},F=(e,t=`info`,n=3500)=>{let r=document.querySelector(`.toast-container`);r||(r=document.createElement(`div`),r.className=`toast-container`,document.body.appendChild(r));let i=document.createElement(`div`);i.className=`toast toast-${t}`,i.innerHTML=`
    <span class="toast-icon">${{success:`✓`,error:`✕`,info:`ℹ`,warning:`⚠`}[t]||`ℹ`}</span>
    <span class="toast-message">${e}</span>
  `,r.appendChild(i),setTimeout(()=>{i.classList.add(`show`)},10),setTimeout(()=>{i.classList.remove(`show`),setTimeout(()=>{i.remove()},300)},n)};function Se(){return`
    <div class="admin-modal-overlay" id="admin-login-modal">
      <div class="admin-login-card">
        <button class="modal-close-btn" id="close-login-modal" aria-label="Close Login Modal">&times;</button>
        <div class="admin-login-header">
          <h2>Admin Login</h2>
          <p>Masuk ke Dashboard Indonesia Explorer</p>
        </div>
        <form class="admin-login-form" id="admin-login-form">
          <div class="form-group">
            <label for="admin-email">Email Admin</label>
            <input type="email" id="admin-email" placeholder="admin@indonesiaexplorer.com" required value="admin@indonesiaexplorer.com" />
          </div>
          <div class="form-group">
            <label for="admin-password">Password</label>
            <input type="password" id="admin-password" placeholder="••••••••" required value="admin123" />
          </div>
          <button type="submit" class="btn-admin-submit" id="btn-login-submit">
            <span>Masuk Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  `}function Ce(e){let t=document.querySelector(`#admin-login-modal`),n=document.querySelector(`#close-login-modal`),r=document.querySelector(`#admin-login-form`),i=()=>{t&&(t.classList.remove(`active`),document.body.style.overflow=``)};n&&t&&(n.addEventListener(`click`,i),t.addEventListener(`click`,e=>{e.target===t&&i()})),r&&r.addEventListener(`submit`,async n=>{n.preventDefault();let r=document.querySelector(`#admin-email`).value.trim(),i=document.querySelector(`#admin-password`).value,a=document.querySelector(`#btn-login-submit`);try{a.disabled=!0,a.innerHTML=`<span>Authenticating...</span>`;let n=await fe.login(r,i);n.success&&(p.setToken(n.data.token),p.setUser(n.data.user),F(`Selamat datang kembali, ${n.data.user.name}!`,`success`),t.classList.remove(`active`),typeof e==`function`&&e(n.data.user))}catch(e){F(e.message||`Login gagal. Periksa email & password.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>Masuk Dashboard</span>`}})}function we(e=`dashboard`){let t=p.getUser()||{name:`Admin`,role:`admin`,avatar:`https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80`};return`
    <aside class="admin-sidebar">
      <div class="admin-sidebar-header">
        <span class="admin-sidebar-logo">Explorer Admin</span>
      </div>

      <ul class="admin-nav-list" data-lenis-prevent>
        ${[{id:`dashboard`,label:`Dashboard`,icon:`📊`},{id:`destination`,label:`Kelola Destinasi`,icon:`🏝️`},{id:`culture`,label:`Kelola Budaya`,icon:`🎭`},{id:`biodiversity`,label:`Kelola Biodiversity`,icon:`🌿`},{id:`gallery`,label:`Kelola Gallery`,icon:`🖼️`},{id:`timeline`,label:`Kelola Timeline`,icon:`📜`},{id:`province`,label:`Kelola Province`,icon:`🗺️`},{id:`culinary`,label:`Kelola Culinary`,icon:`🍲`},{id:`users`,label:`Kelola User`,icon:`👥`}].map(t=>`
          <li class="admin-nav-item ${e===t.id?`active`:``}" data-tab="${t.id}">
            <span class="admin-nav-icon">${t.icon}</span>
            <span>${t.label}</span>
          </li>
        `).join(``)}
      </ul>

      <div class="admin-user-profile">
        <div class="admin-user-info">
          <img src="${t.avatar||`https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80`}" alt="${t.name}" class="admin-avatar" />
          <div class="admin-user-details">
            <h4>${t.name}</h4>
            <p>${t.role}</p>
          </div>
        </div>
        <button class="btn-logout" id="btn-admin-logout" title="Logout">Logout</button>
      </div>
    </aside>
  `}var Te=`http://localhost:5000/api/v1`.replace(/\/api\/v1\/?$/,``).replace(/\/$/,``);function Ee(e){return!e||typeof e!=`string`?null:e.startsWith(`/uploads`)||e.startsWith(`/assets`)?`${Te}${e}`:e}var De=`data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-family='Arial' font-size='20'>No image</text></svg>`;function Oe(e,t){let n=Ee(e);return n&&String(n).trim()!==``?n:t&&String(t).trim()!==``?t:De}function ke(e={},t=`dashboard`,n=``){return`
    <div class="admin-dashboard-container" id="admin-dashboard-root" data-lenis-prevent>
      ${we(t)}
      <main class="admin-main">
        <header class="admin-topbar">
          <div class="admin-topbar-title">
            <h1 id="admin-page-title">${Ae(t)}</h1>
          </div>
          <div>
            <button class="nav-admin-btn" id="btn-close-dashboard">
              <span>Kembali ke Website</span>
            </button>
          </div>
        </header>

        <div class="admin-content-scroll" id="admin-main-content" data-lenis-prevent>
          ${n||je(e)}
        </div>
      </main>
    </div>

    <!-- Container for dynamic Admin Modals -->
    <div id="admin-modal-container" data-lenis-prevent></div>
  `}function Ae(e){return{dashboard:`Dashboard Utama`,destination:`Kelola Destinasi Wisata`,culture:`Kelola Budaya Nusantara`,biodiversity:`Kelola Kekayaan Biodiversity`,gallery:`Kelola Galeri Foto`,festival:`Kelola Event & Festival`,timeline:`Kelola Garis Waktu Sejarah`,province:`Kelola Data Provinsi`,culinary:`Kelola Kuliner Nusantara`,users:`Kelola Pengguna App`}[e]||`Admin Dashboard`}function je(e={}){let t={totalDestinations:e.totalDestinations||5,totalUsers:e.totalUsers||2,totalGallery:e.totalGallery||4,totalFestivals:e.totalFestivals||2,totalComments:e.totalComments||0};return`
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon-wrapper">🏝️</div>
        <div class="stat-info">
          <h3>${t.totalDestinations}</h3>
          <p>Jumlah Destinasi</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrapper">👥</div>
        <div class="stat-info">
          <h3>${t.totalUsers}</h3>
          <p>Jumlah User</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrapper">🖼️</div>
        <div class="stat-info">
          <h3>${t.totalGallery}</h3>
          <p>Jumlah Gallery</p>
        </div>
      </div>
      <!-- <div class="stat-card">
        <div class="stat-icon-wrapper">🎉</div>
        <div class="stat-info">
          <h3>${t.totalFestivals}</h3>
          <p>Jumlah Festival</p>
        </div>
      </div> -->
      <div class="stat-card">
        <div class="stat-icon-wrapper">💬</div>
        <div class="stat-info">
          <h3>${t.totalComments}</h3>
          <p>Jumlah Komentar</p>
        </div>
      </div>
    </div>

    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Ringkasan Sistem Admin</h3>
      </div>
      <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">
        Selamat datang di Dashboard Admin <strong>Indonesia Explorer</strong>. Gunakan sidebar di sebelah kiri untuk mengelola destinasi, budaya, flora/fauna, galeri, festival, timeline, provinsi, kuliner, dan akun pengguna secara real-time.
      </p>
    </div>
  `}async function Me(e){let t={totalDestinations:5,totalUsers:2,totalGallery:4,totalFestivals:2,totalComments:0};try{let e=await pe.getStats();e.success&&(t=e.data)}catch{console.warn(`Using default fallback stats`)}let n=document.querySelectorAll(`.admin-nav-item`);n.forEach(e=>{e.addEventListener(`click`,async()=>{n.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let r=e.getAttribute(`data-tab`),i=document.querySelector(`#admin-page-title`),a=document.querySelector(`#admin-main-content`);i&&(i.textContent=Ae(r)),r===`dashboard`?a&&(a.innerHTML=je(t)):r===`destination`?await Ne(a):r===`culture`?await Ue(a):r===`biodiversity`?await Ge(a):r===`culinary`?await Fe(a):r===`gallery`?await Le(a):r===`festival`?await ze(a):r===`timeline`?await Ve(a):r===`province`?await qe(a):r===`users`?await Ye(a):a&&(a.innerHTML=`
            <div class="data-card">
              <div class="data-card-header">
                <h3 class="data-card-title">${Ae(r)}</h3>
              </div>
              <p style="color: var(--text-muted);">
                Modul management <strong>${Ae(r)}</strong> siap digunakan dan terintegrasi backend API.
              </p>
            </div>
          `)})});let r=document.querySelector(`#btn-admin-logout`);r&&r.addEventListener(`click`,()=>{p.logout(),F(`Anda telah logout dari dashboard admin.`,`info`),typeof e==`function`&&e()});let i=document.querySelector(`#btn-close-dashboard`);i&&i.addEventListener(`click`,()=>{typeof e==`function`&&e()})}async function Ne(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Destinasi</h3>
        <button class="btn-add-new" id="btn-add-destination">
          <span> Tambah Destinasi</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data destinasi...</p>
    </div>
  `;try{let t=(await me.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Destinasi Wisata (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-destination">
            <span> Tambah Destinasi</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Destinasi</th>
                <th>Pulau</th>
                <th>Kategori</th>
                <th>Harga Tiket</th>
                <th>Jam Operasional</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=`https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=200&q=80`,n=Oe(e.image_url,t),r=new Intl.NumberFormat(`id-ID`,{style:`currency`,currency:`IDR`,maximumFractionDigits:0}).format(e.ticket_price||0);return`
                  <tr>
                    <td>
                      <img src="${n}" alt="${e.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${t}';" />
                    </td>
                    <td><strong>${e.name}</strong><br/><small style="color:var(--text-subtle);">${e.province_name||`Provinsi`}</small></td>
                    <td><span class="badge badge-user">${e.island}</span></td>
                    <td><span class="badge badge-admin">${e.category}</span></td>
                    <td><strong>${r}</strong></td>
                    <td>${e.operating_hours||`08:00 - 17:00`}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-dest" data-id="${e.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-dest" data-id="${e.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-destination`);n&&n.addEventListener(`click`,()=>Pe(null,e)),e.querySelectorAll(`.btn-edit-dest`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);Pe(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-dest`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus destinasi ID #${n}?`))try{await me.delete(n),F(`Destinasi berhasil dihapus.`,`success`),await Ne(e)}catch(e){F(e.message||`Gagal menghapus destinasi.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data destinasi: ${t.message}</p>
      </div>
    `}}}function Pe(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="dest-form-modal">
      <div class="admin-login-card form-modal-lg">
        <button class="modal-close-btn" id="close-dest-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Destinasi Wisata`:`Tambah Destinasi Wisata`}</h2>
          <p>Lengkapi formulir di bawah ini</p>
        </div>
        <form class="admin-login-form" id="dest-form" enctype="multipart/form-data">
          <div class="form-grid-2">
            <div class="form-group">
              <label>Nama Destinasi *</label>
              <input type="text" id="dest-name" required value="${e?.name||``}" placeholder="Borobudur" />
            </div>
            <div class="form-group">
              <label>Pulau *</label>
              <input type="text" id="dest-island" required value="${e?.island||``}" placeholder="Jawa" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Kategori *</label>
              <input type="text" id="dest-category" required value="${e?.category||``}" placeholder="Sejarah / Alam / Bahari" />
            </div>
            <div class="form-group">
              <label>Harga Tiket (Rp)</label>
              <input type="number" id="dest-price" value="${e?.ticket_price||0}" placeholder="50000" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Jam Operasional</label>
              <input type="text" id="dest-hours" value="${e?.operating_hours||`08:00 - 17:00`}" />
            </div>
            <div class="form-group">
              <label>Google Maps Link</label>
              <input type="url" id="dest-gmaps" value="${e?.gmaps_link||``}" placeholder="https://maps.google.com/..." />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Latitude</label>
              <input type="text" id="dest-lat" value="${e?.latitude||``}" placeholder="-7.607874" />
            </div>
            <div class="form-group">
              <label>Longitude</label>
              <input type="text" id="dest-lng" value="${e?.longitude||``}" placeholder="110.203751" />
            </div>
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="dest-desc" rows="3" required placeholder="Deskripsi destinasi...">${e?.description||``}</textarea>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Upload Foto (Gambar)</label>
              <input type="file" id="dest-image-file" accept="image/*" />
            </div>
            <div class="form-group">
              <label>URL Video (Opsional)</label>
              <input type="url" id="dest-video-url" value="${e?.video_url||``}" placeholder="https://youtube.com/..." />
            </div>
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-dest">
            <span>${n?`Simpan Perubahan`:`Tambah Destinasi`}</span>
          </button>
        </form>
      </div>
    </div>
  `,document.querySelector(`#dest-form-modal`);let i=document.querySelector(`#close-dest-modal`),a=document.querySelector(`#dest-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-dest`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`name`,document.querySelector(`#dest-name`).value.trim()),i.append(`island`,document.querySelector(`#dest-island`).value.trim()),i.append(`category`,document.querySelector(`#dest-category`).value.trim()),i.append(`ticket_price`,document.querySelector(`#dest-price`).value),i.append(`operating_hours`,document.querySelector(`#dest-hours`).value.trim()),i.append(`gmaps_link`,document.querySelector(`#dest-gmaps`).value.trim()),i.append(`latitude`,document.querySelector(`#dest-lat`).value.trim()),i.append(`longitude`,document.querySelector(`#dest-lng`).value.trim()),i.append(`description`,document.querySelector(`#dest-desc`).value.trim()),i.append(`video_url`,document.querySelector(`#dest-video-url`).value.trim());let o=document.querySelector(`#dest-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await me.update(e.id,i),F(`Destinasi berhasil diperbarui!`,`success`)):(await me.create(i),F(`Destinasi baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await Ne(t)}catch(e){F(e.message||`Gagal menyimpan data destinasi.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Destinasi`}</span>`}})}async function Fe(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Culinary</h3>
        <button class="btn-add-new" id="btn-add-culinary">
          <span> Tambah Kuliner</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data kuliner...</p>
    </div>
  `;try{let t=(await ve.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Kuliner Nusantara (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-culinary">
            <span>Tambah Kuliner</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Makanan</th>
                <th>Provinsi</th>
                <th>Harga Rata-Rata</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=`https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=200&q=80`,n=Oe(e.image_url,t),r=new Intl.NumberFormat(`id-ID`,{style:`currency`,currency:`IDR`,maximumFractionDigits:0}).format(e.price||0);return`
                  <tr>
                    <td>
                      <img src="${n}" alt="${e.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${t}';" />
                    </td>
                    <td><strong>${e.name}</strong></td>
                    <td><span class="badge badge-user">${e.province_name||`Nusantara`}</span></td>
                    <td><strong>${r}</strong></td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${e.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-culinary" data-id="${e.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-culinary" data-id="${e.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-culinary`);n&&n.addEventListener(`click`,()=>Ie(null,e)),e.querySelectorAll(`.btn-edit-culinary`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);Ie(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-culinary`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus kuliner ID #${n}?`))try{await ve.delete(n),F(`Data kuliner berhasil dihapus.`,`success`),await Fe(e)}catch(e){F(e.message||`Gagal menghapus data kuliner.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data kuliner: ${t.message}</p>
      </div>
    `}}}function Ie(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="culinary-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-culinary-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Data Kuliner`:`Tambah Data Kuliner`}</h2>
          <p>Lengkapi informasi kuliner di bawah ini</p>
        </div>
        <form class="admin-login-form" id="culinary-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Nama Makanan / Kuliner *</label>
            <input type="text" id="culinary-name" required value="${e?.name||``}" placeholder="Rendang / Gudeg / Ayam Betutu" />
          </div>

          <div class="form-group">
            <label>Estimasi Harga (Rp)</label>
            <input type="number" id="culinary-price" value="${e?.price||0}" placeholder="35000" />
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="culinary-desc" rows="4" required>${e?.description||``}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Kuliner</label>
            <input type="file" id="culinary-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-culinary">
            <span>${n?`Simpan Perubahan`:`Tambah Kuliner`}</span>
          </button>
        </form>
      </div>
    </div>
  `,document.querySelector(`#culinary-form-modal`);let i=document.querySelector(`#close-culinary-modal`),a=document.querySelector(`#culinary-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-culinary`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`name`,document.querySelector(`#culinary-name`).value.trim()),i.append(`price`,document.querySelector(`#culinary-price`).value),i.append(`description`,document.querySelector(`#culinary-desc`).value.trim());let o=document.querySelector(`#culinary-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await ve.update(e.id,i),F(`Data kuliner berhasil diperbarui!`,`success`)):(await ve.create(i),F(`Kuliner baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await Fe(t)}catch(e){F(e.message||`Gagal menyimpan data kuliner.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Kuliner`}</span>`}})}async function Le(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Gallery</h3>
        <button class="btn-add-new" id="btn-add-gallery">
          <span> Tambah Foto</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data galeri...</p>
    </div>
  `;try{let t=(await ye.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Galeri Foto (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-gallery">
            <span> Tambah Foto</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=`https://images.unsplash.com/photo-1516690561799-46d8f74df9ab?auto=format&fit=crop&w=200&q=80`;return`
                  <tr>
                    <td>
                      <img src="${Oe(e.image_url,t)}" alt="${e.title}" class="admin-thumb" onerror="this.onerror=null;this.src='${t}';" />
                    </td>
                    <td><strong>${e.title}</strong></td>
                    <td><span class="badge badge-admin">${e.category}</span></td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-gallery" data-id="${e.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-gallery" data-id="${e.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-gallery`);n&&n.addEventListener(`click`,()=>Re(null,e)),e.querySelectorAll(`.btn-edit-gallery`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);Re(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-gallery`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus foto galeri ID #${n}?`))try{await ye.delete(n),F(`Foto galeri berhasil dihapus.`,`success`),await Le(e)}catch(e){F(e.message||`Gagal menghapus foto galeri.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data galeri: ${t.message}</p>
      </div>
    `}}}function Re(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="gallery-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-gallery-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Foto Galeri`:`Tambah Foto Galeri`}</h2>
          <p>Lengkapi informasi foto di bawah ini</p>
        </div>
        <form class="admin-login-form" id="gallery-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Judul Foto *</label>
            <input type="text" id="gallery-title" required value="${e?.title||``}" placeholder="Pesona Keindahan Sunset Tanah Lot" />
          </div>

          <div class="form-group">
            <label>Kategori</label>
            <input type="text" id="gallery-category" value="${e?.category||`General`}" placeholder="Destinasi / Sejarah / Bahari / Biodiversity" />
          </div>

          <div class="form-group">
            <label>Upload Foto</label>
            <input type="file" id="gallery-image-file" accept="image/*" />
            ${n&&e?.image_url?`
              <img src="${e.image_url.startsWith(`/uploads`)?`http://localhost:5000`+e.image_url:e.image_url}" alt="Preview" class="form-img-preview" />
            `:``}
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-gallery">
            <span>${n?`Simpan Perubahan`:`Tambah Foto`}</span>
          </button>
        </form>
      </div>
    </div>
  `;let i=document.querySelector(`#close-gallery-modal`),a=document.querySelector(`#gallery-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-gallery`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`title`,document.querySelector(`#gallery-title`).value.trim()),i.append(`category`,document.querySelector(`#gallery-category`).value.trim());let o=document.querySelector(`#gallery-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await ye.update(e.id,i),F(`Foto galeri berhasil diperbarui!`,`success`)):(await ye.create(i),F(`Foto galeri baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await Le(t)}catch(e){F(e.message||`Gagal menyimpan data galeri.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Foto`}</span>`}})}async function ze(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Festival</h3>
        <button class="btn-add-new" id="btn-add-festival">
          <span> Tambah Festival</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data festival...</p>
    </div>
  `;try{let t=(await be.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Event & Festival (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-festival">
            <span> Tambah Festival</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Poster</th>
                <th>Nama Festival</th>
                <th>Tanggal</th>
                <th>Lokasi</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=`https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=200&q=80`;return`
                  <tr>
                    <td>
                      <img src="${Oe(e.poster_url,t)}" alt="${e.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${t}';" />
                    </td>
                    <td><strong>${e.name}</strong><br/><small style="color:var(--text-subtle);">${e.province_name||`Nusantara`}</small></td>
                    <td><span class="badge badge-admin">${e.date?new Date(e.date).toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):e.month||`-`}</span></td>
                    <td>${e.location}</td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${e.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-festival" data-id="${e.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-festival" data-id="${e.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-festival`);n&&n.addEventListener(`click`,()=>Be(null,e)),e.querySelectorAll(`.btn-edit-festival`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);Be(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-festival`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus festival ID #${n}?`))try{await be.delete(n),F(`Data festival berhasil dihapus.`,`success`),await ze(e)}catch(e){F(e.message||`Gagal menghapus data festival.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data festival: ${t.message}</p>
      </div>
    `}}}function Be(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;let i=e?.date?new Date(e.date).toISOString().split(`T`)[0]:``;r.innerHTML=`
    <div class="admin-modal-overlay active" id="festival-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-festival-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Festival`:`Tambah Festival`}</h2>
          <p>Lengkapi informasi festival di bawah ini</p>
        </div>
        <form class="admin-login-form" id="festival-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Nama Festival *</label>
            <input type="text" id="festival-name" required value="${e?.name||``}" placeholder="Festival Danau Toba" />
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Tanggal</label>
              <input type="date" id="festival-date" value="${i}" />
            </div>
            <div class="form-group">
              <label>Lokasi *</label>
              <input type="text" id="festival-location" required value="${e?.location||``}" placeholder="Denpasar, Bali" />
            </div>
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="festival-desc" rows="4" required>${e?.description||``}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Poster</label>
            <input type="file" id="festival-image-file" accept="image/*" />
            ${n&&e?.poster_url?`
              <img src="${e.poster_url.startsWith(`/uploads`)?`http://localhost:5000`+e.poster_url:e.poster_url}" alt="Preview" class="form-img-preview" />
            `:``}
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-festival">
            <span>${n?`Simpan Perubahan`:`Tambah Festival`}</span>
          </button>
        </form>
      </div>
    </div>
  `;let a=document.querySelector(`#close-festival-modal`),o=document.querySelector(`#festival-form`);a.addEventListener(`click`,()=>r.innerHTML=``),o.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-festival`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`name`,document.querySelector(`#festival-name`).value.trim()),i.append(`date`,document.querySelector(`#festival-date`).value),i.append(`location`,document.querySelector(`#festival-location`).value.trim()),i.append(`description`,document.querySelector(`#festival-desc`).value.trim());let o=document.querySelector(`#festival-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await be.update(e.id,i),F(`Data festival berhasil diperbarui!`,`success`)):(await be.create(i),F(`Festival baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await ze(t)}catch(e){F(e.message||`Gagal menyimpan data festival.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Festival`}</span>`}})}async function Ve(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Timeline</h3>
        <button class="btn-add-new" id="btn-add-timeline">
          <span> Tambah Timeline</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data timeline...</p>
    </div>
  `;try{let t=(await xe.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Garis Waktu Sejarah (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-timeline">
            <span> Tambah Timeline</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Tahun</th>
                <th>Judul</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=`https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=200&q=80`;return`
                  <tr>
                    <td>
                      <img src="${Oe(e.image_url,t)}" alt="${e.title}" class="admin-thumb" onerror="this.onerror=null;this.src='${t}';" />
                    </td>
                    <td><span class="badge badge-admin">${e.year}</span></td>
                    <td><strong>${e.title}</strong></td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${e.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-timeline" data-id="${e.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-timeline" data-id="${e.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-timeline`);n&&n.addEventListener(`click`,()=>He(null,e)),e.querySelectorAll(`.btn-edit-timeline`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);He(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-timeline`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus timeline ID #${n}?`))try{await xe.delete(n),F(`Data timeline berhasil dihapus.`,`success`),await Ve(e)}catch(e){F(e.message||`Gagal menghapus data timeline.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data timeline: ${t.message}</p>
      </div>
    `}}}function He(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="timeline-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-timeline-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Timeline`:`Tambah Timeline`}</h2>
          <p>Lengkapi informasi kejadian bersejarah di bawah ini</p>
        </div>
        <form class="admin-login-form" id="timeline-form" enctype="multipart/form-data">
          <div class="form-grid-3-1">
            <div class="form-group">
              <label>Tahun *</label>
              <input type="text" id="timeline-year" required value="${e?.year||``}" placeholder="1945" />
            </div>
            <div class="form-group">
              <label>Judul *</label>
              <input type="text" id="timeline-title" required value="${e?.title||``}" placeholder="Proklamasi Kemerdekaan Indonesia" />
            </div>
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="timeline-desc" rows="4" required>${e?.description||``}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto</label>
            <input type="file" id="timeline-image-file" accept="image/*" />
            ${n&&e?.image_url?`
              <img src="${e.image_url.startsWith(`/uploads`)?`http://localhost:5000`+e.image_url:e.image_url}" alt="Preview" class="form-img-preview" />
            `:``}
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-timeline">
            <span>${n?`Simpan Perubahan`:`Tambah Timeline`}</span>
          </button>
        </form>
      </div>
    </div>
  `;let i=document.querySelector(`#close-timeline-modal`),a=document.querySelector(`#timeline-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-timeline`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`year`,document.querySelector(`#timeline-year`).value.trim()),i.append(`title`,document.querySelector(`#timeline-title`).value.trim()),i.append(`description`,document.querySelector(`#timeline-desc`).value.trim());let o=document.querySelector(`#timeline-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await xe.update(e.id,i),F(`Data timeline berhasil diperbarui!`,`success`)):(await xe.create(i),F(`Timeline baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await Ve(t)}catch(e){F(e.message||`Gagal menyimpan data timeline.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Timeline`}</span>`}})}async function Ue(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Budaya</h3>
        <button class="btn-add-new" id="btn-add-culture">
          <span> Tambah Budaya</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data kebudayaan...</p>
    </div>
  `;try{let t=(await ge.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Budaya Nusantara (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-culture">
            <span> Tambah Budaya</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Budaya</th>
                <th>Jenis</th>
                <th>Provinsi</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=`https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=200&q=80`;return`
                  <tr>
                    <td>
                      <img src="${Oe(e.image_url,t)}" alt="${e.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${t}';" />
                    </td>
                    <td><strong>${e.name}</strong></td>
                    <td><span class="badge badge-admin">${e.type}</span></td>
                    <td><span class="badge badge-user">${e.province_name||`Nusantara`}</span></td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${e.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-culture" data-id="${e.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-culture" data-id="${e.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-culture`);n&&n.addEventListener(`click`,()=>We(null,e)),e.querySelectorAll(`.btn-edit-culture`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);We(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-culture`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus data budaya ID #${n}?`))try{await ge.delete(n),F(`Data budaya berhasil dihapus.`,`success`),await Ue(e)}catch(e){F(e.message||`Gagal menghapus data budaya.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data budaya: ${t.message}</p>
      </div>
    `}}}function We(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="culture-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-culture-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Data Budaya`:`Tambah Data Budaya`}</h2>
          <p>Lengkapi formulir di bawah ini</p>
        </div>
        <form class="admin-login-form" id="culture-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Nama Budaya *</label>
            <input type="text" id="culture-name" required value="${e?.name||``}" placeholder="Tari Kecak / Wayang Kulit" />
          </div>

          <div class="form-group">
            <label>Jenis Budaya *</label>
            <input type="text" id="culture-type" required value="${e?.type||``}" placeholder="Tarian / Seni Pertunjukan / Alat Musik / Rumah Adat" />
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="culture-desc" rows="4" required>${e?.description||``}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Budaya</label>
            <input type="file" id="culture-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-culture">
            <span>${n?`Simpan Perubahan`:`Tambah Budaya`}</span>
          </button>
        </form>
      </div>
    </div>
  `,document.querySelector(`#culture-form-modal`);let i=document.querySelector(`#close-culture-modal`),a=document.querySelector(`#culture-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-culture`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`name`,document.querySelector(`#culture-name`).value.trim()),i.append(`type`,document.querySelector(`#culture-type`).value.trim()),i.append(`description`,document.querySelector(`#culture-desc`).value.trim());let o=document.querySelector(`#culture-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await ge.update(e.id,i),F(`Data budaya berhasil diperbarui!`,`success`)):(await ge.create(i),F(`Data budaya baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await Ue(t)}catch(e){F(e.message||`Gagal menyimpan data budaya.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Budaya`}</span>`}})}async function Ge(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Biodiversity</h3>
        <button class="btn-add-new" id="btn-add-bio">
          <span> Tambah Biodiversity</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data biodiversity...</p>
    </div>
  `;try{let t=(await _e.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Flora & Fauna Endemik (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-bio">
            <span> Tambah Biodiversity</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Spesies</th>
                <th>Tipe</th>
                <th>Habitat</th>
                <th>Status Konservasi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>`
                  <tr>
                    <td>
                      <img src="${e.image_url?.startsWith(`/uploads`)?`http://localhost:5000${e.image_url}`:e.image_url||`https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80`}" alt="${e.name}" class="admin-thumb" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=200&q=80';" />
                    </td>
                    <td><strong>${e.name}</strong></td>
                    <td><span class="badge badge-admin">${e.type?.toUpperCase()}</span></td>
                    <td>${e.habitat}</td>
                    <td><span class="badge badge-user">${e.conservation_status}</span></td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-bio" data-id="${e.id}">Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-bio" data-id="${e.id}">Hapus</button>
                    </td>
                  </tr>
                `).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-bio`);n&&n.addEventListener(`click`,()=>Ke(null,e)),e.querySelectorAll(`.btn-edit-bio`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);Ke(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-bio`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus data spesies ID #${n}?`))try{await _e.delete(n),F(`Data biodiversity berhasil dihapus.`,`success`),await Ge(e)}catch(e){F(e.message||`Gagal menghapus data biodiversity.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data biodiversity: ${t.message}</p>
      </div>
    `}}}function Ke(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="bio-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-bio-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Data Spesies`:`Tambah Data Spesies`}</h2>
          <p>Lengkapi informasi flora / fauna di bawah ini</p>
        </div>
        <form class="admin-login-form" id="bio-form" enctype="multipart/form-data">
          <div class="form-grid-2">
            <div class="form-group">
              <label>Nama Spesies *</label>
              <input type="text" id="bio-name" required value="${e?.name||``}" placeholder="Komodo / Orangutan" />
            </div>
            <div class="form-group">
              <label>Nama Latin / Ilmiah</label>
              <input type="text" id="bio-latin-name" value="${e?.latin_name||``}" placeholder="Varanus komodoensis" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Jenis *</label>
              <select id="bio-type">
                <option value="fauna" ${e?.type===`fauna`?`selected`:``}>Fauna (Hewan)</option>
                <option value="flora" ${e?.type===`flora`?`selected`:``}>Flora (Tumbuhan)</option>
              </select>
            </div>
            <div class="form-group">
              <label>Status Konservasi *</label>
              <input type="text" id="bio-status" required value="${e?.conservation_status||`Protected`}" placeholder="Protected / Endangered" />
            </div>
          </div>

          <div class="form-group">
            <label>Habitat *</label>
            <input type="text" id="bio-habitat" required value="${e?.habitat||``}" placeholder="Hutan Hujan Tropis / Pulau Komodo" />
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="bio-desc" rows="3" required>${e?.description||``}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Spesies</label>
            <input type="file" id="bio-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-bio">
            <span>${n?`Simpan Perubahan`:`Tambah Spesies`}</span>
          </button>
        </form>
      </div>
    </div>
  `,document.querySelector(`#bio-form-modal`);let i=document.querySelector(`#close-bio-modal`),a=document.querySelector(`#bio-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-bio`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`name`,document.querySelector(`#bio-name`).value.trim()),i.append(`latin_name`,document.querySelector(`#bio-latin-name`).value.trim()),i.append(`type`,document.querySelector(`#bio-type`).value),i.append(`conservation_status`,document.querySelector(`#bio-status`).value.trim()),i.append(`habitat`,document.querySelector(`#bio-habitat`).value.trim()),i.append(`description`,document.querySelector(`#bio-desc`).value.trim());let o=document.querySelector(`#bio-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await _e.update(e.id,i),F(`Data biodiversity berhasil diperbarui!`,`success`)):(await _e.create(i),F(`Spesies baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await Ge(t)}catch(e){F(e.message||`Gagal menyimpan data biodiversity.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Spesies`}</span>`}})}async function qe(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Province</h3>
        <button class="btn-add-new" id="btn-add-province">
          <span> Tambah Provinsi</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data provinsi...</p>
    </div>
  `;try{let t=(await he.getAll()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Data Provinsi (${t.length})</h3>
          <button class="btn-add-new" id="btn-add-province">
            <span> Tambah Provinsi</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Provinsi</th>
                <th>Pulau</th>
                <th>Ibu Kota</th>
                <th>Luas Wilayah</th>
                <th>Jumlah Penduduk</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>{let t=e.image_url?.startsWith(`/uploads`)?`http://localhost:5000${e.image_url}`:e.image_url||`https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80`,n=new Intl.NumberFormat(`id-ID`).format(e.area_sqkm||0)+` km²`,r=new Intl.NumberFormat(`id-ID`).format(e.population||0)+` jiwa`;return`
                  <tr>
                    <td>
                      <img src="${t}" alt="${e.name}" class="admin-thumb" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=200&q=80';" />
                    </td>
                    <td><strong>${e.name}</strong></td>
                    <td>${e.island}</td>
                    <td>${e.capital}</td>
                    <td>${n}</td>
                    <td>${r}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-prov" data-id="${e.id}">Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-prov" data-id="${e.id}">Hapus</button>
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `;let n=e.querySelector(`#btn-add-province`);n&&n.addEventListener(`click`,()=>Je(null,e)),e.querySelectorAll(`.btn-edit-prov`).forEach(n=>{n.addEventListener(`click`,async()=>{let r=n.getAttribute(`data-id`);Je(t.find(e=>e.id==r),e)})}),e.querySelectorAll(`.btn-delete-prov`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus provinsi ID #${n}?`))try{await he.delete(n),F(`Provinsi berhasil dihapus.`,`success`),await qe(e)}catch(e){F(e.message||`Gagal menghapus provinsi.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data provinsi: ${t.message}</p>
      </div>
    `}}}function Je(e=null,t){let n=!!e,r=document.querySelector(`#admin-modal-container`);if(!r)return;r.innerHTML=`
    <div class="admin-modal-overlay active" id="prov-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-prov-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${n?`Edit Provinsi`:`Tambah Provinsi`}</h2>
          <p>Lengkapi informasi provinsi di bawah ini</p>
        </div>
        <form class="admin-login-form" id="prov-form" enctype="multipart/form-data">
          <div class="form-grid-2">
            <div class="form-group">
              <label>Nama Provinsi *</label>
              <input type="text" id="prov-name" required value="${e?.name||``}" placeholder="Bali" />
            </div>
            <div class="form-group">
              <label>Pulau *</label>
              <input type="text" id="prov-island" required value="${e?.island||``}" placeholder="Nusa Tenggara" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Ibu Kota *</label>
              <input type="text" id="prov-capital" required value="${e?.capital||``}" placeholder="Denpasar" />
            </div>
            <div class="form-group">
              <label>Luas Wilayah (km²)</label>
              <input type="number" step="0.01" id="prov-area" value="${e?.area_sqkm||0}" placeholder="5780.06" />
            </div>
          </div>

          <div class="form-group">
            <label>Jumlah Penduduk (jiwa)</label>
            <input type="number" id="prov-pop" value="${e?.population||0}" placeholder="4317400" />
          </div>

          <div class="form-group">
            <label>Peta SVG / Path Data (Opsional)</label>
            <textarea id="prov-map" rows="2" placeholder="<svg...>">${e?.map_svg||``}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Provinsi</label>
            <input type="file" id="prov-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-prov">
            <span>${n?`Simpan Perubahan`:`Tambah Provinsi`}</span>
          </button>
        </form>
      </div>
    </div>
  `,document.querySelector(`#prov-form-modal`);let i=document.querySelector(`#close-prov-modal`),a=document.querySelector(`#prov-form`);i.addEventListener(`click`,()=>r.innerHTML=``),a.addEventListener(`submit`,async i=>{i.preventDefault();let a=document.querySelector(`#btn-save-prov`);try{a.disabled=!0,a.innerHTML=`<span>Menyimpan...</span>`;let i=new FormData;i.append(`name`,document.querySelector(`#prov-name`).value.trim()),i.append(`island`,document.querySelector(`#prov-island`).value.trim()),i.append(`capital`,document.querySelector(`#prov-capital`).value.trim()),i.append(`area_sqkm`,document.querySelector(`#prov-area`).value),i.append(`population`,document.querySelector(`#prov-pop`).value),i.append(`map_svg`,document.querySelector(`#prov-map`).value.trim());let o=document.querySelector(`#prov-image-file`);o&&o.files[0]&&i.append(`image`,o.files[0]),n?(await he.update(e.id,i),F(`Data provinsi berhasil diperbarui!`,`success`)):(await he.create(i),F(`Provinsi baru berhasil ditambahkan!`,`success`)),r.innerHTML=``,await qe(t)}catch(e){F(e.message||`Gagal menyimpan data provinsi.`,`error`)}finally{a.disabled=!1,a.innerHTML=`<span>${n?`Simpan Perubahan`:`Tambah Provinsi`}</span>`}})}async function Ye(e){if(e){e.innerHTML=`
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola User</h3>
      </div>
      <p style="color: var(--text-muted);">Memuat data pengguna...</p>
    </div>
  `;try{let t=(await pe.getUsers()).data||[];e.innerHTML=`
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola User (${t.length})</h3>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Role</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>`
                <tr>
                  <td>${e.id}</td>
                  <td>${e.name}</td>
                  <td>${e.email}</td>
                  <td><span class="badge badge-${e.role}">${e.role}</span></td>
                  <td>
                    ${e.role===`admin`?`<span style="color: var(--text-subtle); font-size: 0.8rem;">SuperAdmin</span>`:`
                      <button class="btn-action btn-action-delete btn-delete-user" data-id="${e.id}">Hapus</button>
                    `}
                  </td>
                </tr>
              `).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `,e.querySelectorAll(`.btn-delete-user`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`);if(confirm(`Apakah Anda yakin ingin menghapus user ID #${n}?`))try{await pe.deleteUser(n),F(`User ID #${n} berhasil dihapus.`,`success`),await Ye(e)}catch(e){F(e.message||`Gagal menghapus user.`,`error`)}})})}catch(t){e.innerHTML=`
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data pengguna: ${t.message}</p>
      </div>
    `}}}var Xe=`1.3.25`;function Ze(e,t,n){return Math.max(e,Math.min(t,n))}function Qe(e,t,n){return(1-n)*e+n*t}function $e(e,t,n,r){return Qe(e,t,1-Math.exp(-n*r))}function et(e,t){return(e%t+t)%t}var tt=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=Ze(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=$e(this.value,this.to,this.lerp*60,e),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function nt(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var rt=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=nt(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},it=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},at=100/6,ot={passive:!1};function st(e,t){return e===1?at:e===2?t:1}var ct=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new it;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,ot),this.element.addEventListener(`touchstart`,this.onTouchStart,ot),this.element.addEventListener(`touchmove`,this.onTouchMove,ot),this.element.addEventListener(`touchend`,this.onTouchEnd,ot)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,ot),this.element.removeEventListener(`touchstart`,this.onTouchStart,ot),this.element.removeEventListener(`touchmove`,this.onTouchMove,ot),this.element.removeEventListener(`touchend`,this.onTouchEnd,ot)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=st(r,this.window.width),a=st(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},lt=e=>Math.min(1,1.001-2**(-10*e)),ut=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new tt;emitter=new it;dimensions;virtualScroll;constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:s,easing:c,lerp:l=.1,infinite:u=!1,orientation:d=`vertical`,gestureOrientation:f=d===`horizontal`?`both`:`vertical`,touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:h=!0,prevent:g,virtualScroll:_,overscroll:v=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:x=!1,allowNestedScroll:S=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:w=C,stopInertiaOnNavigate:T=!1}={}){window.lenisVersion=Xe,window.lenis||(window.lenis={}),window.lenis.version=Xe,d===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof s==`number`&&typeof c!=`function`?c=lt:typeof c==`function`&&typeof s!=`number`&&(s=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:a,touchInertiaExponent:o,duration:s,easing:c,lerp:l,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:h,prevent:g,virtualScroll:_,overscroll:v,autoRaf:y,anchors:b,autoToggle:x,allowNestedScroll:S,naiveDimensions:w,stopInertiaOnNavigate:T},this.dimensions=new rt(e,t,{autoResize:h}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new ct(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}if(this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)){this.reset();return}};onPointerDown=e=>{e.button===1&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0;if(o||s)return;let c=r.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let l=this.options.prevent,u=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(c.find(e=>e instanceof HTMLElement&&(typeof l==`function`&&l?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||u===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||u===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n}))))return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),r.lenisStopPropagation=!0;return}let d=n;this.options.gestureOrientation===`both`?d=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&n>0||this.animatedScroll===this.limit&&n<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let f=i&&this.options.syncTouch,p=i&&r.type===`touchend`;p&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:p?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty(`overflow`);return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty(`overflow`,`clip`);return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);this.time=e,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if((this.isStopped||this.isLocked)&&!u)return;let f=e,p=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f),e||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f))):f instanceof HTMLElement&&f?.nodeType&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=p,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=Ze(0,f,this.limit);if(f===this.targetScroll){c?.(this),l?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=lt:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?et(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function dt(){let e=new ut({duration:1.15,smoothWheel:!0,lerp:.08}),t=n=>{e.raf(n),requestAnimationFrame(t)};return requestAnimationFrame(t),document.querySelectorAll(`a[href^="#"]`).forEach(t=>{t.addEventListener(`click`,n=>{let r=t.getAttribute(`href`);if(!r||r===`#`)return;let i=document.querySelector(r);i&&(n.preventDefault(),e.scrollTo(i,{offset:0}))})}),e}function ft(){let e=document.querySelector(`.navbar`),t=document.querySelector(`.nav-toggle`),n=document.querySelector(`.nav-menu`),r=document.querySelectorAll(`.nav-menu a`);if(!e)return;let i=e=>{n&&n.classList.toggle(`open`,e),t&&(t.classList.toggle(`active`,e),t.setAttribute(`aria-expanded`,String(e))),document.body.classList.toggle(`menu-open`,e)},a=e=>{r.forEach(t=>{t.getAttribute(`href`)===`#${e}`?(t.classList.add(`active`),t.setAttribute(`aria-current`,`page`)):(t.classList.remove(`active`),t.removeAttribute(`aria-current`))})};t&&t.addEventListener(`click`,()=>{let e=n?.classList.contains(`open`);i(!e)}),r.forEach(e=>{e.addEventListener(`click`,()=>i(!1))});let o=document.querySelector(`#open-admin-trigger-mobile`);o&&o.addEventListener(`click`,()=>i(!1)),window.addEventListener(`scroll`,()=>{window.scrollY>80?e.classList.add(`scrolled`):e.classList.remove(`scrolled`)});let s=Array.from(r).map(e=>{let t=e.getAttribute(`href`);return t&&t.startsWith(`#`)?document.querySelector(t):null}).filter(Boolean),c=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting){let t=e.target.getAttribute(`id`);t&&a(t)}})},{root:null,rootMargin:`-20% 0px -60% 0px`,threshold:0});s.forEach(e=>c.observe(e)),window.dispatchEvent(new Event(`scroll`))}function pt(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function mt(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ht={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},gt={duration:.5,overwrite:!1,delay:0},_t,I,L,vt=1e8,R=1/vt,yt=Math.PI*2,bt=yt/4,xt=0,St=Math.sqrt,Ct=Math.cos,wt=Math.sin,z=function(e){return typeof e==`string`},B=function(e){return typeof e==`function`},Tt=function(e){return typeof e==`number`},Et=function(e){return e===void 0},Dt=function(e){return typeof e==`object`},V=function(e){return e!==!1},Ot=function(){return typeof window<`u`},kt=function(e){return B(e)||z(e)},At=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},H=Array.isArray,jt=/random\([^)]+\)/g,Mt=/,\s*/g,Nt=/(?:-?\.?\d|\.)+/gi,Pt=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ft=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,It=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Lt=/[+-]=-?[.\d]+/,Rt=/[^,'"\[\]\s]+/gi,zt=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,U,Bt,Vt,Ht,Ut={},Wt={},Gt,Kt=function(e){return(Wt=Sn(e,Ut))&&Fi},qt=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},Jt=function(e,t){return!t&&console.warn(e)},Yt=function(e,t){return e&&(Ut[e]=t)&&Wt&&(Wt[e]=t)||Ut},Xt=function(){return 0},Zt={suppressEvents:!0,isStart:!0,kill:!1},Qt={suppressEvents:!0,kill:!1},$t={suppressEvents:!0},en={},tn=[],nn={},rn,an={},on={},sn=30,cn=[],ln=``,un=function(e){var t=e[0],n,r;if(Dt(t)||B(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=cn.length;r--&&!cn[r].targetTest(t););n=cn[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Jr(e[r],n)))||e.splice(r,1);return e},dn=function(e){return e._gsap||un(ir(e))[0]._gsap},fn=function(e,t,n){return(n=e[t])&&B(n)?e[t]():Et(n)&&e.getAttribute&&e.getAttribute(t)||n},W=function(e,t){return(e=e.split(`,`)).forEach(t)||e},G=function(e){return Math.round(e*1e5)/1e5||0},K=function(e){return Math.round(e*1e7)/1e7||0},pn=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},mn=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},hn=function(){var e=tn.length,t=tn.slice(0),n,r;for(nn={},tn.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},gn=function(e){return!!(e._initted||e._startAt||e.add)},_n=function(e,t,n,r){tn.length&&!I&&hn(),e.render(t,n,r||!!(I&&t<0&&gn(e))),tn.length&&!I&&hn()},vn=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Rt).length<2?t:z(e)?e.trim():e},yn=function(e){return e},bn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},xn=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Sn=function(e,t){for(var n in t)e[n]=t[n];return e},Cn=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Dt(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},wn=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Tn=function(e){var t=e.parent||U,n=e.keyframes?xn(H(e.keyframes)):bn;if(V(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},En=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Dn=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},On=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},kn=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},An=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},jn=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Mn=function(e,t,n,r){return e._startAt&&(I?e._startAt.revert(Qt):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Nn=function e(t){return!t||t._ts&&e(t.parent)},Pn=function(e){return e._repeat?Fn(e._tTime,e=e.duration()+e._rDelay)*e:0},Fn=function(e,t){var n=Math.floor(e=K(e/t));return e&&n===e?n-1:n},In=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ln=function(e){return e._end=K(e._start+(e._tDur/Math.abs(e._ts||e._rts||R)||0))},Rn=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=K(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ln(e),n._dirty||An(n,e)),e},zn=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=In(e.rawTime(),t),(!t._dur||$n(0,t.totalDuration(),n)-t._tTime>R)&&t.render(n,!0)),An(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-R}},Bn=function(e,t,n,r){return t.parent&&kn(t),t._start=K((Tt(n)?n:n||e!==U?Xn(e,n,t):e._time)+t._delay),t._end=K(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Dn(e,t,`_first`,`_last`,e._sort?`_start`:0),Wn(t)||(e._recent=t),r||zn(e,t),e._ts<0&&Rn(e,e._tTime),e},Vn=function(e,t){return(Ut.ScrollTrigger||qt(`scrollTrigger`,t))&&Ut.ScrollTrigger.create(t,e)},Hn=function(e,t,n,r,i){if(ni(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!I&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&rn!==Fr.frame)return tn.push(e),e._lazy=[i,r],1},Un=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Wn=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Gn=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Un(e)&&!(!e._initted&&Wn(e))||(e._ts<0||e._dp._ts<0)&&!Wn(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=$n(0,e._tDur,t),l=Fn(s,o),e._yoyo&&l&1&&(a=1-a),l!==Fn(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||I||r||e._zTime===R||!t&&e._zTime){if(!e._initted&&Hn(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?R:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Mn(e,t,n,!0),e._onUpdate&&!n&&xr(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&xr(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&kn(e,1),!n&&!I&&(xr(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Kn=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},qn=function(e,t,n,r){var i=e._repeat,a=K(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:K(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Rn(e,e._tTime=e._tDur*o),e.parent&&Ln(e),n||An(e.parent,e),e},Jn=function(e){return e instanceof X?An(e):qn(e,e._dur)},Yn={_start:0,endTime:Xt,totalDuration:Xt},Xn=function e(t,n,r){var i=t.labels,a=t._recent||Yn,o=t.duration()>=vt?a.endTime(!1):t._dur,s,c,l;return z(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(H(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Zn=function(e,t,n){var r=Tt(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=V(s.vars.inherit)&&s.parent;a.immediateRender=V(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Z(t[0],a,t[i+1])},Qn=function(e,t){return e||e===0?t(e):t},$n=function(e,t,n){return n<e?e:n>t?t:n},q=function(e,t){return!z(e)||!(t=zt.exec(e))?``:t[1]},er=function(e,t,n){return Qn(n,function(n){return $n(e,t,n)})},tr=[].slice,nr=function(e,t){return e&&Dt(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Dt(e[0]))&&!e.nodeType&&e!==Bt},rr=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return z(e)&&!t||nr(e,1)?(r=n).push.apply(r,ir(e)):n.push(e)})||n},ir=function(e,t,n){return L&&!t&&L.selector?L.selector(e):z(e)&&!n&&(Vt||!Ir())?tr.call((t||Ht).querySelectorAll(e),0):H(e)?rr(e,n):nr(e)?tr.call(e,0):e?[e]:[]},ar=function(e){return e=ir(e)[0]||Jt(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return ir(t,n.querySelectorAll?n:n===e?Jt(`Invalid scope`)||Ht.createElement(`div`):e)}},or=function(e){return e.sort(function(){return .5-Math.random()})},sr=function(e){if(B(e))return e;var t=Dt(e)?e:{each:e},n=Ur(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return z(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,vt])[1],!S){for(b=-vt;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===vt?0:s?f*u/S-.5:r/S|0,b=0,x=vt,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):St(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&or(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=q(t.amount||t.each)||0,n=n&&f<0?Hr(n):n}return f=(p[e]-p.min)/p.max||0,K(p.b+(n?n(f):f)*p.v)+p.u}},cr=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=K(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Tt(n)?0:q(n))}},lr=function(e,t){var n=H(e),r,i;return!n&&Dt(e)&&(r=n=e.radius||vt,e.values?(e=ir(e.values),(i=!Tt(e[0]))&&(r*=r)):e=cr(e.increment)),Qn(t,n?B(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=vt,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Tt(t)?s:s+q(t)}:cr(e))},ur=function(e,t,n,r){return Qn(H(e)?!t:n===!0?!!(n=0):!r,function(){return H(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},dr=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},fr=function(e,t){return function(n){return e(parseFloat(n))+(t||q(n))}},pr=function(e,t,n){return vr(e,t,0,1,n)},mr=function(e,t,n){return Qn(n,function(n){return e[~~t(n)]})},hr=function e(t,n,r){var i=n-t;return H(t)?mr(t,e(0,t.length),n):Qn(r,function(e){return(i+(e-t)%i)%i+t})},gr=function e(t,n,r){var i=n-t,a=i*2;return H(t)?mr(t,e(0,t.length-1),n):Qn(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},_r=function(e){return e.replace(jt,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Mt);return ur(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},vr=function(e,t,n,r,i){var a=t-e,o=r-n;return Qn(i,function(t){return n+((t-e)/a*o||0)})},yr=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=z(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(H(t)&&!H(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Sn(H(t)?[]:{},t));if(!u){for(c in n)Zr.call(s,t,c,`get`,n[c]);a=function(e){return _i(e,s)||(o?t.p:t)}}}return Qn(r,a)},br=function(e,t,n){var r=e.labels,i=vt,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},xr=function(e,t,n){var r=e.vars,i=r[t],a=L,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&tn.length&&hn(),o&&(L=o),l=s?i.apply(c,s):i.call(c),L=a,l},Sr=function(e){return kn(e),e.scrollTrigger&&e.scrollTrigger.kill(!!I),e.progress()<1&&xr(e,`onInterrupt`),e},Cr,wr=[],Tr=function(e){if(e)if(e=!e.name&&e.default||e,Ot()||e.headless){var t=e.name,n=B(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Xt,render:_i,add:Zr,kill:yi,modifier:vi,rawVars:0},a={targetTest:0,get:0,getSetter:pi,aliases:{},register:0};if(Ir(),e!==r){if(an[t])return;bn(r,bn(wn(e,i),a)),Sn(r.prototype,Sn(i,wn(e,a))),an[r.prop=t]=r,e.targetTest&&(cn.push(r),en[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Yt(t,r),e.register&&e.register(Fi,r,Q)}else wr.push(e)},J=255,Er={aqua:[0,J,J],lime:[0,J,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,J],navy:[0,0,128],white:[J,J,J],olive:[128,128,0],yellow:[J,J,0],orange:[J,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[J,0,0],pink:[J,192,203],cyan:[0,J,J],transparent:[J,J,J,0]},Dr=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*J+.5|0},Or=function(e,t,n){var r=e?Tt(e)?[e>>16,e>>8&J,e&J]:0:Er.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Er[e])r=Er[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&J,r&J,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&J,e&J]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Nt),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Dr(s+1/3,i,a),r[1]=Dr(s,i,a),r[2]=Dr(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(Pt),n&&r.length<4&&(r[3]=1),r}else r=e.match(Nt)||Er.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/J,a=r[1]/J,o=r[2]/J,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},kr=function(e){var t=[],n=[],r=-1;return e.split(jr).forEach(function(e){var i=e.match(Ft)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Ar=function(e,t,n){var r=``,i=(e+r).match(jr),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Or(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=kr(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(jr,`1`).split(Ft),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(jr),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},jr=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Er)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Mr=/hsl[a]?\(/,Nr=function(e){var t=e.join(` `),n;if(jr.lastIndex=0,jr.test(t))return n=Mr.test(t),e[1]=Ar(e[1],n),e[0]=Ar(e[0],n,kr(e[1])),!0},Pr,Fr=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?4:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Gt&&(!Vt&&Ot()&&(Bt=Vt=window,Ht=Bt.document||{},Ut.gsap=Fi,(Bt.gsapVersions||=[]).push(Fi.version),Kt(Wt||Bt.GreenSockGlobals||!Bt.gsap&&Bt||{}),wr.forEach(Tr)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Pr=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Pr=0,l=Xt},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Ir(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Ir=function(){return!Pr&&Fr.wake()},Y={},Lr=/^[\d.\-M][\d.\-,\s]/,Rr=/["']/g,zr=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Rr,``).trim():+c,r=s.substr(o+1).trim();return t},Br=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Vr=function(e){var t=(e+``).split(`(`),n=Y[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[zr(t[1])]:Br(e).split(`,`).map(vn)):Y._CE&&Lr.test(e)?Y._CE(``,e):n},Hr=function(e){return function(t){return 1-e(1-t)}},Ur=function(e,t){return e&&(B(e)?e:Y[e]||Vr(e))||t},Wr=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return W(e,function(e){for(var t in Y[e]=Ut[e]=i,Y[a=e.toLowerCase()]=n,i)Y[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=Y[e+`.`+t]=i[t]}),i},Gr=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Kr=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/yt*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*wt((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Gr(s);return a=yt/a,c.config=function(n,r){return e(t,n,r)},c},qr=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Gr(r);return i.config=function(n){return e(t,n)},i};W(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Wr(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),Y.Linear.easeNone=Y.none=Y.Linear.easeIn,Wr(`Elastic`,Kr(`in`),Kr(`out`),Kr()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Wr(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Wr(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Wr(`Circ`,function(e){return-(St(1-e*e)-1)}),Wr(`Sine`,function(e){return e===1?1:-Ct(e*bt)+1}),Wr(`Back`,qr(`in`),qr(`out`),qr()),Y.SteppedEase=Y.steps=Ut.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-R;return function(e){return((r*$n(0,a,e)|0)+i)*n}}},gt.ease=Y[`quad.out`],W(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return ln+=e+`,`+e+`Params,`});var Jr=function(e,t){this.id=xt++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:fn,this.set=t?t.getSetter:pi},Yr=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,qn(this,+e.duration,1,1),this.data=e.data,L&&(this._ctx=L,L.data.push(this)),Pr||Fr.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,qn(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Ir(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Rn(this,e),!n._dp||n.parent||zn(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Bn(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===R||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),_n(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Pn(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Pn(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Fn(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-R?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?In(this.parent._time,this):this._tTime;return this._rts=+e||0,this._ts=this._ps||e===-R?0:this._rts,this.totalTime($n(-Math.abs(this._delay),this.totalDuration(),n),t!==!1),Ln(this),jn(this)},t.paused=function(e){return arguments.length?(this._ps!==e&&(this._ps=e,e?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ir(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==R&&(this._tTime-=R)))),this):this._ps},t.startTime=function(e){if(arguments.length){this._start=K(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Bn(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(V(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?In(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=$t);var t=I;return I=e,gn(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),I=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Jn(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Jn(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Xn(this,e),V(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,V(t)),this._dur||(this._zTime=-R),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-R:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-R,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-R)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=B(e)?e:yn,a=function(){var e=t.then;t.then=null,n&&n(),B(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Sr(this)},e}();bn(Yr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-R,_prom:0,_ps:!1,_rts:1});var X=function(e){mt(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=V(t.sortChildren),U&&Bn(t.parent||U,pt(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Vn(pt(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Zn(0,arguments,this),this},n.from=function(e,t,n){return Zn(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Zn(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Tn(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Z(e,t,Xn(this,n),1),this},n.call=function(e,t,n){return Bn(this,Z.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Z(e,n,Xn(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Tn(n).immediateRender=V(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Tn(r).immediateRender=V(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:K(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==U&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=K(o%f),o===i?(d=this._repeat,c=a):(_=K(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Fn(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:K(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&xr(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Kn(this,K(r),K(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(xr(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-R);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||I&&gn(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-R:R);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-R)._zTime=c>=r?1:-1,this._ts))return this._start=g,Ln(this),this.render(e,t,n);this._onUpdate&&!t&&xr(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&kn(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(xr(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Tt(t)||(t=Xn(this,t,e)),!(e instanceof Yr)){if(H(e))return e.forEach(function(e){return n.add(e,t)}),this;if(z(e))return this.addLabel(e,t);if(B(e))e=Z.delayedCall(0,e);else return this}return this===e?this:Bn(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-vt);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Z?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return z(e)?this.removeLabel(e):B(e)?this.killTweensOf(e):(e.parent===this&&On(this,e),e===this._recent&&(this._recent=this._last),An(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=K(Fr.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Xn(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Z.delayedCall(0,t||Xt,n);return r.data=`isPause`,this._hasPause=1,Bn(this,r,Xn(this,e))},n.removePause=function(e){var t=this._first;for(e=Xn(this,e);t;)t._start===e&&t.data===`isPause`&&kn(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)ei!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=ir(e),i=this._first,a=Tt(t),o;i;)i instanceof Z?mn(i._targets,r)&&(a?(!ei||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Xn(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Z.to(n,bn({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||R,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&qn(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,bn({startAt:{time:Xn(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),br(this,Xn(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),br(this,Xn(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+R)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=K(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return An(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),An(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=vt,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Bn(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=K(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;qn(n,n===U&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(U._ts&&(_n(U,In(e,U)),rn=Fr.frame),Fr.frame>=sn){sn+=ht.autoSleep||120;var t=U._first;if((!t||!t._ts)&&ht.autoSleep&&Fr._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Fr.sleep()}}},t}(Yr);bn(X.prototype,{_lock:0,_hasPause:0,_forcing:0});var Xr=function(e,t,n,r,i,a,o){var s=new Q(this._pt,e,t,0,1,gi,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=_r(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(It)||[];u=It.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?pn(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=It.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Lt.test(r)||g)&&(s.e=0),this._pt=s,s},Zr=function(e,t,n,r,i,a,o,s,c,l){B(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?B(u)?c?e[t.indexOf(`set`)||!B(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=B(u)?c?di:ui:li,p;if(z(r)&&(~r.indexOf(`random(`)&&(r=_r(r)),r.charAt(1)===`=`&&(p=pn(d,r)+(q(d)||0),(p||p===0)&&(r=p))),!l||d!==r||ti)return!isNaN(d*r)&&r!==``?(p=new Q(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?hi:mi,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&qt(t,r),Xr.call(this,e,t,d,r,f,s||ht.stringFilter,c))},Qr=function(e,t,n,r,i){if(B(e)&&(e=oi(e,i,t,n,r)),!Dt(e)||e.style&&e.nodeType||H(e)||At(e))return z(e)?oi(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=oi(e[o],i,t,n,r);return a},$r=function(e,t,n,r,i,a){var o,s,c,l;if(an[e]&&(o=new an[e]).init(i,o.rawVars?t[e]:Qr(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Q(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Cr))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},ei,ti,ni=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!_t,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,ee;if(b&&(!f||!a)&&(a=`none`),t._ease=Ur(a,gt.ease),t._rEase=x&&(Ur(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?dn(g[0]).harness:0,N=k&&i[k.prop],S=wn(i,en),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Qt:Zt),h._lazy=0),o){if(kn(t._startAt=Z.set(g,bn({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&V(c),startAt:null,delay:0,onUpdate:l&&function(){return xr(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(I||!s&&!p)&&t._startAt.revert(Qt),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=bn({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&V(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),kn(t._startAt=Z.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(I?t._startAt.revert(Qt):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,R,R);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&V(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||un(g)[C]._gsap,t._ptLookup[C]=j={},nn[O.id]&&tn.length&&hn(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Q(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)an[w]&&(A=$r(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=Zr.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(ei=t,U.killTweensOf(E,j,t.globalTime(n)),ee=!t.parent,ei=0),t._pt&&c&&(nn[O.id]=1)}D&&xi(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ee,f&&n<=0&&b.render(vt,!0,!0)},ri=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return ti=1,e.vars[t]=`+=0`,ni(e,o),ti=0,s?Jt(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&=G(n)+q(u.e),u.b&&=l.s+q(u.b)},ii=function(e,t){var n=e[0]?dn(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Sn({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},ai=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(H(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},oi=function(e,t,n,r,i){return B(e)?e.call(t,n,r,i):z(e)&&~e.indexOf(`random(`)?_r(e):e},si=ln+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,ci={};W(si+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return ci[e]=1});var Z=function(e){mt(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Tn(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||U,g=(H(t)||At(t)?Tt(t[0]):`length`in n)?[t]:ir(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?un(g):Jt(`GSAP target `+t+` not found. https://gsap.com`,!ht.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||kt(s)||kt(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new X({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=pt(a),_._start=0,u||kt(s)||kt(c)){if(b=g.length,C=u&&sr(u),Dt(u))for(x in u)~si.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=wn(n,ci),y.stagger=0,T&&(y.easeReverse=T),w&&Sn(y,w),S=g[v],y.duration=+oi(s,pt(a),v,S,g),y.delay=(+oi(c,pt(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=Y.none;_.duration()?s=c=0:a.timeline=0}else if(f){Tn(bn(_.vars.defaults,{ease:`none`})),_._ease=Ur(f.ease||n.ease||`none`);var E=0,D,O,k;if(H(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||ai(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!_t&&(ei=pt(a),U.killTweensOf(g),ei=0),Bn(h,pt(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===K(h._time)&&V(l)&&Nn(pt(a))&&h.data!==`nested`)&&(a._tTime=-R,a.render(Math.max(0,-c)||0)),m&&Vn(pt(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-R&&!o?i:e<R?0:e,c,l,u,d,f,p,m,h;if(!a)Gn(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=K(s%d),s===i?(u=this._repeat,c=a):(f=K(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Fn(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(K(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Hn(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(xr(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Mn(this,e,t,n),xr(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&xr(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&Mn(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&kn(this,1),!t&&!(o&&!r)&&(s||r||p)&&(xr(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Pr||Fr.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||ni(this,a),o=this._ease(a/this._dur),ri(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Rn(this,0),this.parent||Dn(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Sr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!I),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,ei&&ei.vars.overwrite!==!0)._first||Sr(this),this.parent&&n!==this.timeline.totalDuration()&&qn(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?ir(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&En(r,i))return t===`all`&&(this._pt=0),Sr(this);for(s=this._op=this._op||[],t!==`all`&&(z(t)&&(d={},W(t,function(e){return d[e]=1}),t=d),t=ii(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&On(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Sr(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Zn(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Zn(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return U.killTweensOf(e,t,n)},t}(Yr);bn(Z.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),W(`staggerTo,staggerFrom,staggerFromTo`,function(e){Z[e]=function(){var t=new X,n=tr.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var li=function(e,t,n){return e[t]=n},ui=function(e,t,n){return e[t](n)},di=function(e,t,n,r){return e[t](r.fp,n)},fi=function(e,t,n){return e.setAttribute(t,n)},pi=function(e,t){return B(e[t])?ui:Et(e[t])&&e.setAttribute?fi:li},mi=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},hi=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},gi=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},_i=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},vi=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},yi=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?On(this,t,`_pt`):t.dep||(n=1),t=r;return!n},bi=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},xi=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Q=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||mi,this.d=o||this,this.set=s||li,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=bi,this.m=e,this.mt=n,this.tween=t},e}();W(ln+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return en[e]=1}),Ut.TweenMax=Ut.TweenLite=Z,Ut.TimelineLite=Ut.TimelineMax=X,U=new X({sortChildren:!1,defaults:gt,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),ht.stringFilter=Nr;var Si=[],Ci={},wi=[],Ti=0,Ei=0,Di=function(e){return(Ci[e]||wi).map(function(e){return e()})},Oi=function(){var e=Date.now(),t=[];e-Ti>2&&(Di(`matchMediaInit`),Si.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Bt.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Di(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ti=e,Di(`matchMedia`))},ki=function(){function e(e,t){this.selector=t&&ar(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ei++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){B(e)&&(n=t,t=e,e=B);var r=this,i=function(){var e=L,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=ar(n)),L=r,a=t.apply(r,arguments),B(a)&&r._r.push(a),L=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===B?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=L;L=null,e(this),L=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Z&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof X?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Z)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t)for(var r=Si.length;r--;)Si[r].id===this.id&&Si.splice(r,1)},t.revert=function(e){this.kill(e||{})},e}(),Ai=function(){function e(e){this.contexts=[],this.scope=e,L&&L.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Dt(e)||(e={matches:e});var r=new ki(0,n||this.scope),i=r.conditions={},a,o,s;for(o in L&&!r.selector&&(r.selector=L.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Bt.matchMedia(e[o]),a&&(Si.indexOf(r)<0&&Si.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Oi):a.addEventListener(`change`,Oi)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),ji={registerPlugin:function(){[...arguments].forEach(function(e){return Tr(e)})},timeline:function(e){return new X(e)},getTweensOf:function(e,t){return U.getTweensOf(e,t)},getProperty:function(e,t,n,r){z(e)&&(e=ir(e)[0]);var i=dn(e||{}).get,a=n?yn:vn;return n===`native`&&(n=``),e&&(t?a((an[t]&&an[t].get||i)(e,t,n,r)):function(t,n,r){return a((an[t]&&an[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=ir(e),e.length>1){var r=e.map(function(e){return Fi.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=an[t],o=dn(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Cr._pt=0,r.init(e,n?t+n:t,Cr,0,[e]),r.render(1,r),Cr._pt&&_i(1,Cr)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Fi.to(e,bn((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return U.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ur(e.ease,gt.ease)),Cn(gt,e||{})},config:function(e){return Cn(ht,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!an[e]&&!Ut[e]&&Jt(t+` effect requires `+e+` plugin.`)}),on[t]=function(e,t,r){return n(ir(e),bn(t||{},i),r)},a&&(X.prototype[t]=function(e,n,r){return this.add(on[t](e,Dt(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){Y[e]=Ur(t)},parseEase:function(e,t){return arguments.length?Ur(e,t):Y},getById:function(e){return U.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new X(e),r,i;for(n.smoothChildTiming=V(e.smoothChildTiming),U.remove(n),n._dp=0,n._time=n._tTime=U._time,r=U._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Z&&r.vars.onComplete===r._targets[0]))&&Bn(n,r,r._start-r._delay),r=i;return Bn(U,n,0),n},context:function(e,t){return e?new ki(e,t):L},matchMedia:function(e){return new Ai(e)},matchMediaRefresh:function(){return Si.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Oi()},addEventListener:function(e,t){var n=Ci[e]||(Ci[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ci[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:hr,wrapYoyo:gr,distribute:sr,random:ur,snap:lr,normalize:pr,getUnit:q,clamp:er,splitColor:Or,toArray:ir,selector:ar,mapRange:vr,pipe:dr,unitize:fr,interpolate:yr,shuffle:or},install:Kt,effects:on,ticker:Fr,updateRoot:X.updateRoot,plugins:an,globalTimeline:U,core:{PropTween:Q,globals:Yt,Tween:Z,Timeline:X,Animation:Yr,getCache:dn,_removeLinkedListItem:On,reverting:function(){return I},context:function(e){return e&&L&&(L.data.push(e),e._ctx=L),L},suppressOverwrites:function(e){return _t=e}}};W(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return ji[e]=Z[e]}),Fr.add(X.updateRoot),Cr=ji.to({},{duration:0});var Mi=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Ni=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Mi(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Pi=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(z(n)&&(r={},W(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Ni(e,n)}}}},Fi=ji.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)I?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Pi(`roundProps`,cr),Pi(`modifiers`),Pi(`snap`,lr))||ji;Z.version=X.version=Fi.version=`3.15.0`,Gt=1,Ot()&&Ir(),Y.Power0,Y.Power1,Y.Power2,Y.Power3,Y.Power4,Y.Linear,Y.Quad,Y.Cubic,Y.Quart,Y.Quint,Y.Strong,Y.Elastic,Y.Back,Y.SteppedEase,Y.Bounce,Y.Sine,Y.Expo,Y.Circ;var Ii,Li,Ri,zi,Bi,Vi,Hi,Ui=function(){return typeof window<`u`},Wi={},Gi=180/Math.PI,Ki=Math.PI/180,qi=Math.atan2,Ji=1e8,Yi=/([A-Z])/g,Xi=/(left|right|width|margin|padding|x)/i,Zi=/[\s,\(]\S/,Qi={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},$i=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ea=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ta=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},na=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ra=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ia=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},aa=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},oa=function(e,t,n){return e.style[t]=n},sa=function(e,t,n){return e.style.setProperty(t,n)},ca=function(e,t,n){return e._gsap[t]=n},la=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ua=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},da=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},$=`transform`,fa=$+`Origin`,pa=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Wi&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Qi[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Ma(i,e)}):this.tfm[t]=o.x?o[t]:Ma(i,t),t===fa&&(this.tfm.zOrigin=o.zOrigin);else return Qi.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf($)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(fa,n,``)),t=$}(a||n)&&this.props.push(t,n,a[t])},ma=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},ha=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,i,a;for(i=0;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Yi,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Hi(),(!i||!i.isStart)&&!n[$]&&(ma(n),r.zOrigin&&n[fa]&&(n[fa]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},ga=function(e,t){var n={target:e,props:[],revert:ha,save:pa};return e._gsap||Fi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},_a,va=function(e,t){var n=Li.createElementNS?Li.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Li.createElement(e);return n&&n.style?n:Li.createElement(e)},ya=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Yi,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,xa(n)||n,1)||``},ba=`O,Moz,ms,Ms,Webkit`.split(`,`),xa=function(e,t,n){var r=(t||Bi).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(ba[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?ba[i]:``)+e},Sa=function(){Ui()&&window.document&&(Ii=window,Li=Ii.document,Ri=Li.documentElement,Bi=va(`div`)||{style:{}},va(`div`),$=xa($),fa=$+`Origin`,Bi.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,_a=!!xa(`perspective`),Hi=Fi.core.reverting,zi=1)},Ca=function(e){var t=e.ownerSVGElement,n=va(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Ri.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Ri.removeChild(n),i},wa=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Ta=function(e){var t,n;try{t=e.getBBox()}catch{t=Ca(e),n=1}return t&&(t.width||t.height)||n||(t=Ca(e)),t&&!t.width&&!t.x&&!t.y?{x:+wa(e,[`x`,`cx`,`x1`])||0,y:+wa(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Ea=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ta(e))},Da=function(e,t){if(t){var n=e.style,r;t in Wi&&t!==fa&&(t=$),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Yi,`-$1`).toLowerCase())):n.removeAttribute(t)}},Oa=function(e,t,n,r,i,a){var o=new Q(e._pt,t,n,0,1,a?aa:ia);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ka={deg:1,rad:1,turn:1},Aa={grid:1,flex:1},ja=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Bi.style,c=Xi.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||ka[i]||ka[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Ea(t),(p||o===`%`)&&(Wi[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],G(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Li||!h.appendChild)&&(h=Li.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Fr.time&&!g.uncache)return G(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Da(t,n)}else(p||o===`%`)&&!Aa[ya(h,`display`)]&&(s.position=ya(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Bi),m=Bi[u],h.removeChild(Bi),s.position=`absolute`;return c&&p&&(g=dn(h),g.time=Fr.time,g.width=h[u]),G(f?m*a/d:m&&a?d/m*a:0)},Ma=function(e,t,n,r){var i;return zi||Sa(),t in Qi&&t!==`transform`&&(t=Qi[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Wi[t]&&t!==`transform`?(i=Wa(e,r),i=t===`transformOrigin`?i.svg?i.origin:Ga(ya(e,fa))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=La[t]&&La[t](e,t,n)||ya(e,t)||fn(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?ja(e,t,i,n)+n:i},Na=function(e,t,n,r){if(!n||n===`none`){var i=xa(t,e,1),a=i&&ya(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=ya(e,`borderTopColor`))}var o=new Q(this._pt,e.style,t,0,1,gi),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=ya(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=ya(e,t)||r,m?e.style[t]=m:Da(e,t)),l=[n,r],Nr(l),n=l[0],r=l[1],d=n.match(Ft)||[],b=r.match(Ft)||[],b.length){for(;u=Ft.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=pn(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Ft.lastIndex-v.length,v||(v=v||ht.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=ja(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?aa:ia;return Lt.test(r)&&(o.e=0),this._pt=o,o},Pa={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Fa=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Pa[n]||n,t[1]=Pa[r]||r,t.join(` `)},Ia=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Wi[o]&&(s=1,o=o===`transformOrigin`?fa:$),Da(n,o);s&&(Da(n,$),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,Wa(n,1),a.uncache=1,ma(r)))}},La={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Q(e._pt,t,n,0,0,Ia);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Ra=[1,0,0,1,0,0],za={},Ba=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Va=function(e){var t=ya(e,$);return Ba(t)?Ra:t.substr(7).match(Pt).map(G)},Ha=function(e,t){var n=e._gsap||dn(e),r=e.style,i=Va(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Ra:i):(i===Ra&&!e.offsetParent&&e!==Ri&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ri.appendChild(e)),i=Va(e),s?r.display=s:Da(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ri.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},Ua=function(e,t,n,r,i,a){var o=e._gsap,s=i||Ha(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Ra&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Ta(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[fa]=`0px 0px`,a&&(Oa(a,o,`xOrigin`,c,y),Oa(a,o,`yOrigin`,l,b),Oa(a,o,`xOffset`,u,o.xOffset),Oa(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},Wa=function(e,t){var n=e._gsap||new Jr(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=ya(e,fa)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,ee,te,ne,re,ie,ae,oe;return n.svg=!!(e.getCTM&&Ea(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[$]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[$]===`none`?``:s[$])),r.scale=r.rotate=r.translate=`none`),S=Ha(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),Ua(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Ra&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?qi(D,E)*Gi:0,_=O||k?qi(O,k)*Gi+m:0,_&&(p*=Math.abs(Math.cos(_*Ki))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(oe=S[6],ie=S[7],te=S[8],ne=S[9],re=S[10],ae=S[11],l=S[12],u=S[13],d=S[14],C=qi(oe,re),h=C*Gi,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+te*T,N=j*w+ne*T,ee=oe*w+re*T,te=A*-T+te*w,ne=j*-T+ne*w,re=oe*-T+re*w,ae=ie*-T+ae*w,A=M,j=N,oe=ee),C=qi(-O,re),g=C*Gi,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-te*T,N=D*w-ne*T,ee=O*w-re*T,ae=k*T+ae*w,E=M,D=N,O=ee),C=qi(D,E),m=C*Gi,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=G(Math.sqrt(E*E+D*D+O*O)),p=G(Math.sqrt(j*j+oe*oe)),C=qi(A,j),_=Math.abs(C)>2e-4?C*Gi:0,y=ae?1/(ae<0?-ae:ae):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Ba(ya(e,$)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=G(f),n.scaleY=G(p),n.rotation=G(m)+o,n.rotationX=G(h)+o,n.rotationY=G(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[fa]=Ga(c)),n.xOffset=n.yOffset=0,n.force3D=ht.force3D,n.renderTransform=n.svg?Qa:_a?Za:qa,n.uncache=0,n},Ga=function(e){return(e=e.split(` `))[0]+` `+e[1]},Ka=function(e,t,n){var r=q(t);return G(parseFloat(t)+parseFloat(ja(e,`x`,n+`px`,r)))+r},qa=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Za(e,t)},Ja=`0deg`,Ya=`0px`,Xa=`) `,Za=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Ja||l!==Ja)){var x=parseFloat(l)*Ki,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Ki,w=Math.cos(x),a=Ka(_,a,S*w*-v),o=Ka(_,o,-Math.sin(x)*-v),s=Ka(_,s,C*w*-v+v)}h!==Ya&&(y+=`perspective(`+h+Xa),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Ya||o!==Ya||s!==Ya)&&(y+=s!==Ya||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Xa),c!==Ja&&(y+=`rotate(`+c+Xa),l!==Ja&&(y+=`rotateY(`+l+Xa),u!==Ja&&(y+=`rotateX(`+u+Xa),(d!==Ja||f!==Ja)&&(y+=`skew(`+d+`, `+f+Xa),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Xa),_.style[$]=y||`translate(0, 0)`},Qa=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Ki,c*=Ki,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Ki,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=G(b),x=G(x),S=G(S),C=G(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=ja(f,`x`,a,`px`),y=ja(f,`y`,o,`px`)),(p||m||h||g)&&(v=G(v+p-(p*b+m*S)+h),y=G(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=G(v+r/100*w.width),y=G(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[$]=w)},$a=function(e,t,n,r,i){var a=360,o=z(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?Gi:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Ji)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Ji)%a-~~(s/a)*a)),e._pt=u=new Q(e._pt,t,n,r,s,ea),u.e=c,u.u=`deg`,e._props.push(n),u},eo=function(e,t){for(var n in t)e[n]=t[n];return e},to=function(e,t,n){var r=eo({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[$]=t,o=Wa(n,1),Da(n,$),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[$],a[$]=t,o=Wa(n,1),a[$]=c),Wi)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=q(c),p=q(l),u=f===p?parseFloat(c):ja(n,s,c,p),d=parseFloat(l),e._pt=new Q(e._pt,o,s,u,d-u,$i),e._pt.u=p||0,e._props.push(s));eo(o,r)};W(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});La[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Ma(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var no={name:`css`,register:Sa,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in zi||Sa(),this.styles=this.styles||ga(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(an[m]&&$r(m,t,n,r,e,i)))){if(f=typeof l,p=La[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=_r(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,jr.lastIndex=0,jr.test(c)||(h=q(c),g=q(l),g?h!==g&&(c=ja(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],z(c)&&~c.indexOf(`random(`)&&(c=_r(c)),q(c+``)||c===`auto`||(c+=ht.units[m]||q(Ma(e,m))||``),(c+``).charAt(1)===`=`&&(c=Ma(e,m))):c=Ma(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Qi&&(m===`autoAlpha`&&(d===1&&Ma(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Oa(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Qi[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Wi,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=ya(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=ya(e,`perspective`),T?e.style.perspective=T:Da(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Wa(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Q(this._pt,o,$,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Q(this._pt,b,`scaleY`,b.scaleY,(_?pn(b.scaleY,_+u):u)-b.scaleY||0,$i),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(fa,0,o[fa]),l=Fa(l),b.svg?Ua(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Oa(this,b,`zOrigin`,b.zOrigin,g),Oa(this,o,m,Ga(c),Ga(l)));continue}else if(m===`svgOrigin`){Ua(e,l,1,x,0,this);continue}else if(m in za){$a(this,b,m,d,_?pn(d,_+l):l);continue}else if(m===`smoothOrigin`){Oa(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){to(this,l,e);continue}}else m in o||(m=xa(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Zi.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=q(l)||(m in ht.units?ht.units[m]:h),h!==g&&(d=ja(e,m,c,g)),this._pt=new Q(this._pt,v?b:o,m,d,(_?pn(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?ra:$i),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=na):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=ta);else if(m in o)Na.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){qt(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&xi(this)},render:function(e,t){if(t.tween._time||!Hi())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ma,aliases:Qi,getSetter:function(e,t,n){var r=Qi[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Wi&&t!==fa&&(e._gsap.x||Ma(e,`x`))?n&&Vi===n?t===`scale`?la:ca:(Vi=n||{})&&(t===`scale`?ua:da):e.style&&!Et(e.style[t])?oa:~t.indexOf(`-`)?sa:pi(e,t)},core:{_removeProperty:Da,_getMatrix:Ha}};Fi.utils.checkPrefix=xa,Fi.core.getStyleSaver=ga,(function(e,t,n,r){var i=W(e+`,`+t+`,`+n,function(e){Wi[e]=1});W(t,function(e){ht.units[e]=`deg`,za[e]=1}),Qi[i[13]]=e+`,`+t,W(r,function(e){var t=e.split(`:`);Qi[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),W(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){ht.units[e]=`px`}),Fi.registerPlugin(no);var ro=Fi.registerPlugin(no)||Fi;ro.core.Tween;function io(e){let t=document.querySelector(`.hero`),n=document.querySelector(`.hero-video`),r=document.querySelector(`.hero-content`),i=document.querySelector(`.scroll-indicator`),a=document.querySelector(`[data-scroll-target]`);if(!t||!n||!r||!i)return;[t.querySelector(`.hero-subtitle`),t.querySelector(`h1`),t.querySelector(`p`),t.querySelector(`.hero-buttons`)].filter(Boolean),ro.from(`.hero-subtitle`,{y:30,opacity:0,duration:.8,ease:`power3.out`}),ro.from(`.hero h1`,{y:50,opacity:0,duration:1,delay:.2,ease:`power3.out`}),ro.from(`.hero p`,{y:40,opacity:0,duration:1,delay:.4,ease:`power3.out`}),ro.from(`.hero-buttons`,{y:30,opacity:0,duration:.8,delay:.6,ease:`power3.out`}),t.addEventListener(`mousemove`,e=>{let{clientX:t,clientY:i}=e,a=(t/window.innerWidth-.5)*24,o=(i/window.innerHeight-.5)*18;ro.to(n,{x:a*1.25,y:o*1.25,scale:1.08,duration:.7,ease:`power2.out`}),ro.to(r,{x:a*.4,y:o*.3,duration:.7,ease:`power2.out`})}),t.addEventListener(`mouseleave`,()=>{ro.to(n,{x:0,y:0,scale:1,duration:.8,ease:`power2.out`}),ro.to(r,{x:0,y:0,duration:.8,ease:`power2.out`})});let o=()=>{let t=a?.dataset.scrollTarget||`#destination`,n=document.querySelector(t);n&&e&&e.scrollTo(n,{offset:0})};i.addEventListener(`click`,o),a?.addEventListener(`click`,o)}function ao(e,t=`Data belum tersedia.`){e&&(e.innerHTML=`
      <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
        <div style="font-size:2.5rem; margin-bottom:0.75rem;">🗂️</div>
        <p>${t}</p>
      </div>
    `)}function oo(e){if(!e)return[];if(Array.isArray(e))return e;try{let t=typeof e==`string`?JSON.parse(e):e;return Array.isArray(t)?t:[]}catch{return[]}}function so(e){return{id:e.id,title:e.name,location:e.province_name||e.island||`Indonesia`,rating:e.rating_avg||4.9,category:e.category||`Wisata`,image:Oe(e.image_url),description:e.description||``,overview:e.overview||e.description||``,bestTime:e.best_time||e.operating_hours||`Sepanjang Tahun`,budget:e.budget||(e.ticket_price?`Rp ${Number(e.ticket_price).toLocaleString(`id-ID`)}`:`Rp 2.000.000 - Rp 10.000.000`),activities:oo(e.activities),culinary:oo(e.culinary),transport:e.transport||``,highlights:oo(e.highlights)}}var co=[];function lo(e){let t=document.getElementById(`destination-grid`);if(t){if(!e||e.length===0){ao(t,`Destinasi belum tersedia.`);return}co=e,t.innerHTML=e.map(e=>`
    <article 
      class="destination-card" 
      data-id="${e.id}"
      data-category="${e.category}"
      data-title="${(e.title||``).toLowerCase()}"
      data-location="${(e.location||``).toLowerCase()}"
    >
      <div class="card-image">
        <img
          src="${e.image}"
          alt="${e.title}"
          loading="lazy"
        />
        <span class="category">
          ${e.category}
        </span>
        <span class="rating-badge">
          ⭐ ${e.rating}
        </span>
      </div>

      <div class="card-content">
        <div class="card-top">
          <span class="location">
             ${e.location}
          </span>
        </div>

        <h3>
          ${e.title}
        </h3>

        <p class="description">
          ${e.description}
        </p>

        <div class="card-footer">
          <span class="best-time-mini"> ${e.bestTime||`Sepanjang Tahun`}</span>
          <button class="explore-btn" data-id="${e.id}">
            Explore
          </button>
        </div>
      </div>
    </article>
  `).join(``)}}async function uo(){if(!document.getElementById(`destination-grid`))return;let e=[];try{let t=await me.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(so))}catch(e){console.warn(`[destination] API gagal, menggunakan data statis:`,e.message)}e.length===0&&(e=C),lo(e);let t=document.getElementById(`results-count-text`);t&&(t.innerHTML=e.length>0?`Menampilkan <strong>${e.length}</strong> destinasi populer`:`<strong>0</strong> destinasi`)}function fo(){let e=document.getElementById(`destination-search-input`),t=document.getElementById(`search-clear-btn`),n=document.querySelectorAll(`.filter-pill`);document.querySelectorAll(`.destination-card`);let r=document.getElementById(`destination-empty-state`),i=document.getElementById(`results-count-text`),a=document.getElementById(`reset-filter-btn`),o=`Semua`,s=``;function c(){let e=document.querySelectorAll(`.destination-card`),t=0;e.forEach(e=>{let n=e.getAttribute(`data-category`)||``,r=(e.getAttribute(`data-title`)||``).toLowerCase(),i=(e.getAttribute(`data-location`)||``).toLowerCase(),a=o===`Semua`||n===o,c=s===``||r.includes(s)||i.includes(s);a&&c?(e.classList.remove(`hidden`),e.style.display=`flex`,t++):(e.classList.add(`hidden`),e.style.display=`none`)}),i&&(i.innerHTML=`Menampilkan <strong>${t}</strong> dari ${e.length} destinasi`),r&&(t===0?r.classList.remove(`hidden`):r.classList.add(`hidden`))}e&&e.addEventListener(`input`,e=>{s=e.target.value.toLowerCase().trim(),s.length>0?t?.classList.remove(`hidden`):t?.classList.add(`hidden`),c()}),t&&t.addEventListener(`click`,()=>{e&&(e.value=``,s=``,t.classList.add(`hidden`),c(),e.focus())}),n.forEach(e=>{e.addEventListener(`click`,()=>{n.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),o=e.getAttribute(`data-category`)||`Semua`,c()})}),a&&a.addEventListener(`click`,()=>{o=`Semua`,s=``,e&&(e.value=``),t&&t.classList.add(`hidden`),n.forEach((e,t)=>{t===0?e.classList.add(`active`):e.classList.remove(`active`)}),c()}),uo()}function po(e){let t=document.getElementById(`destination-modal-overlay`),n=document.getElementById(`modal-content-body`);!t||!n||(n.innerHTML=`
    <div class="modal-hero">
      <img src="${e.image}" alt="${e.title}">
      <div class="modal-hero-overlay">
        <h2 class="modal-title">${e.title}</h2>
        <div class="modal-subtitle"> ${e.location} &nbsp;•&nbsp; ⭐ ${e.rating||`4.9`} / 5.0</div>
      </div>
    </div>

    <div class="modal-body">
      <div>
        <h3 class="modal-section-title">Overview Destinasi</h3>
        <p style="line-height: 1.7; color: rgba(255,255,255,0.85); font-size: 1rem;">
          ${e.overview||e.description||`Destinasi wisata kebanggaan Indonesia dengan pemandangan alam dan nilai kebudayaan yang tinggi.`}
        </p>
      </div>

      <div class="modal-grid-info">
        <div class="info-item">
          <span class="label">Waktu Terbaik</span>
          <span class="value"> ${e.bestTime||`Sepanjang Tahun`}</span>
        </div>
        <div class="info-item">
          <span class="label">Estimasi Budget</span>
          <span class="value"> ${e.budget||`Rp 2.000.000 - Rp 10.000.000`}</span>
        </div>
        <div class="info-item">
          <span class="label">Kategori</span>
          <span class="value"> ${e.category||`Wisata`}</span>
        </div>
      </div>

  `,t.classList.add(`active`),document.body.style.overflow=`hidden`)}function mo(){let e=document.getElementById(`destination-modal-overlay`);e&&(e.classList.remove(`active`),document.body.style.overflow=``)}function ho(){let e=document.getElementById(`destination-modal-overlay`),t=document.getElementById(`close-modal-btn`);t&&t.addEventListener(`click`,mo),e&&e.addEventListener(`click`,t=>{t.target===e&&mo()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&mo()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`.destination-card, .island-card, .btn-explore-modal`);if(t){let e=t.dataset.id,n=t.dataset.title||t.querySelector(`.destination-title, h3`)?.textContent,r=co.find(t=>t.id==e||t.title.toLowerCase()===(n||``).toLowerCase());!r&&n&&(r={title:n,location:t.dataset.location||`Indonesia`,rating:t.dataset.rating||`4.8`,image:t.dataset.image||t.querySelector(`img`)?.src||`/assets/raja-ampat-CYNUXYjv.jpg`,description:t.dataset.desc||`Destinasi indah di Nusantara.`,bestTime:`Mei - Oktober`,budget:`Rp 3.000.000 - Rp 12.000.000`,category:`Wisata Populer`,activities:[`Eksplorasi Alam & Pemandangan`,`Fotografi Panorama`,`Kuliner Khas Daerah`],culinary:[`Kuliner Khas Lokal`,`Minuman Rempah`],transport:`Dapat dijangkau via jalur udara dan darat.`}),r&&po(r)}})}function go(){let e=document.querySelectorAll(`.island-tab-btn`),t=document.querySelectorAll(`.chip-btn`),n=document.querySelectorAll(`.province-path`),r=document.getElementById(`map-hover-tooltip`),i=document.getElementById(`region-img`),a=document.getElementById(`region-name`),o=document.getElementById(`region-tagline`),s=document.getElementById(`region-rating`),c=document.getElementById(`region-area`),l=document.getElementById(`region-provinces`),u=document.getElementById(`region-population`),d=document.getElementById(`region-description`),f=document.getElementById(`region-highlights-list`),p=document.getElementById(`region-destinations-grid`),m=document.getElementById(`region-detail-card`);function h(h){let g=N.find(e=>e.id===h);g&&(e.forEach(e=>{e.getAttribute(`data-id`)===h?e.classList.add(`active`):e.classList.remove(`active`)}),t.forEach(e=>{e.getAttribute(`data-id`)===h?e.classList.add(`active`):e.classList.remove(`active`)}),n.forEach(e=>{e.getAttribute(`data-region`)===h?e.classList.add(`active`):e.classList.remove(`active`)}),r&&(r.innerHTML=` <strong style="color: #14b8a6">${g.name}</strong>`),m&&(m.style.opacity=`0.4`,m.style.transform=`translateY(8px)`),setTimeout(()=>{i&&(i.src=g.image),a&&(a.innerText=g.name),o&&(o.innerText=g.tagline),s&&(s.innerText=`⭐ ${g.rating} / 5.0`),c&&(c.innerText=g.area),l&&(l.innerText=`${g.provinces} Provinsi`),u&&(u.innerText=g.population),d&&(d.innerText=g.description),f&&(f.innerHTML=g.highlights.map(e=>`<li><span>●</span> ${e}</li>`).join(``)),p&&(p.innerHTML=g.destinations.map(e=>`
            <div class="mini-dest-card">
              <span class="mini-cat">${e.category}</span>
              <strong>${e.name}</strong>
              <small>${e.location}</small>
            </div>
          `).join(``)),m&&(m.style.opacity=`1`,m.style.transform=`translateY(0)`)},200))}e.forEach(e=>{e.addEventListener(`click`,()=>{h(e.getAttribute(`data-id`))})}),n.forEach(e=>{e.getAttribute(`title`);let t=e.getAttribute(`data-region`);e.addEventListener(`click`,()=>{t&&h(t)})}),h(`sumatra`)}var _o=`/assets/aceh-DRs-2DCU.png`,vo=`/assets/sumatra%20utara-DxqRtHAJ.png`,yo=`/assets/sumatra%20barat-C8M9usOj.png`,bo=`/assets/dki%20jakarta-DW_qCytd.png`,xo=`/assets/jawa%20barat-DMfN5fSN.png`,So=`/assets/jawa%20tengah-BbBwUgBs.png`,Co=`/assets/d.i%20yogyakarata-CRgxEOXp.png`,wo=`/assets/jawa%20timur-Cj_irgyo.png`,To=`/assets/denpasar-ByGIxBZd.png`,Eo=`/assets/pulau-komodo-DlNTI_nE.jpg`,Do=`/assets/derawan-DioOTcKt.jpg`,Oo=`/assets/tongkonan-amIIQZKl.jpg`,ko=`/assets/pantai-ora-Q9TZApvt.jpg`,Ao=[{id:`aceh`,name:`Aceh`,capital:`Banda Aceh`,region:`Sumatera`,image:_o,area:`57,956 km²`,population:`5.4 Juta`,spots:[`Masjid Raya Baiturrahman`,`Museum Tsunami`,`Pulau Weh`],culinary:`Mie Aceh, Ayam Tangkap`,description:`Serambi Mekkah dengan kekayaan sejarah, pantai eksotis di Pulau Weh, dan kopi kebanggaan Nusantara.`},{id:`sumut`,name:`Sumatera Utara`,capital:`Medan`,region:`Sumatera`,image:vo,area:`72,981 km²`,population:`15.1 Juta`,spots:[`Danau Toba`,`Pulau Samosir`,`Tangkahan`],culinary:`Babi Panggang Karo, Bika Ambon, Soto Medan`,description:`Rumah bagi Danau Toba, danau vulkanik terbesar di dunia, serta budaya Batak yang agung.`},{id:`sumbar`,name:`Sumatera Barat`,capital:`Padang`,region:`Sumatera`,image:yo,area:`42,012 km²`,population:`5.6 Juta`,spots:[`Jam Gadang`,`Ngarai Sianok`,`Lembah Harau`],culinary:`Rendang, Sate Padang, Dendeng Balado`,description:`Negeri Minangkabau dengan arsitektur Rumah Gadang nan elok dan kelezatan hidangan legendaris dunia.`},{id:`dki`,name:`DKI Jakarta`,capital:`Jakarta`,region:`Jawa`,image:bo,area:`661 km²`,population:`10.6 Juta`,spots:[`Monas`,`Kota Tua`,`Kepulauan Seribu`],culinary:`Kerak Telor, Soto Betawi, Gado-Gado`,description:`Metropolis megah yang memadukan sejarah panjang Batavia dan denyut modernitas bangsa.`},{id:`jabar`,name:`Jawa Barat`,capital:`Bandung`,region:`Jawa`,image:xo,area:`35,377 km²`,population:`49.9 Juta`,spots:[`Kawah Putih`,`Gedung Sate`,`Tangkuban Perahu`],culinary:`Batagor, Peuyeum, Soto Bandung`,description:`Bumi Parahyangan bersuasana sejuk dengan deretan pegunungan, perkebunan teh, dan seni Sunda.`},{id:`jateng`,name:`Jawa Tengah`,capital:`Semarang`,region:`Jawa`,image:So,area:`32,801 km²`,population:`37.3 Juta`,spots:[`Candi Borobudur`,`Dieng Plateau`,`Lawang Sewu`],culinary:`Lumpia Semarang, Nasi Gandul, Tahu Gimbal`,description:`Pusat peradaban warisan dunia, kebudayaan Jawa yang adiluhung, serta keelokan dataran tinggi.`},{id:`diy`,name:`D.I. Yogyakarta`,capital:`Yogyakarta`,region:`Jawa`,image:Co,area:`3,185 km²`,population:`3.7 Juta`,spots:[`Candi Prambanan`,`Keraton Jogja`,`Jalan Malioboro`],culinary:`Gudeg, Bakpia, Nasi Kucing`,description:`Kota Istimewa nan hangat, jiwa seni Indonesia, dan penjaga marwah budaya Kesultanan Yogyakarta.`},{id:`jatim`,name:`Jawa Timur`,capital:`Surabaya`,region:`Jawa`,image:wo,area:`47,800 km²`,population:`41.1 Juta`,spots:[`Gunung Bromo`,`Kawah Ijen`,`Taman Nasional Baluran`],culinary:`Rawon, Rujak Cingur, Soto Lamongan`,description:`Lanskap dramatis berapi, savana memukau, serta spirit keberanian Kota Pahlawan.`},{id:`bali`,name:`Bali`,capital:`Denpasar`,region:`Bali & Nusa Tenggara`,image:To,area:`5,780 km²`,population:`4.3 Juta`,spots:[`Pura Tanah Lot`,`Ubud Rice Terraces`,`Uluwatu`],culinary:`Ayam Betutu, Babi Guling, Lawar`,description:`Pulau Dewata yang termasyhur secara global akan harmoni alam, pura spiritual, dan pantai magis.`},{id:`ntb`,name:`Nusa Tenggara Barat`,capital:`Mataram`,region:`Bali & Nusa Tenggara`,image:y,area:`18,579 km²`,population:`5.5 Juta`,spots:[`Gunung Rinjani`,`Gili Trawangan`,`Mandalika`],culinary:`Ayam Taliwang, Plecing Kangkung`,description:`Surga pulau-pulau kecil (Gili), kemegahan Gunung Rinjani, serta budaya Sasak yang autentik.`},{id:`ntt`,name:`Nusa Tenggara Timur`,capital:`Kupang`,region:`Bali & Nusa Tenggara`,image:Eo,area:`48,718 km²`,population:`5.4 Juta`,spots:[`Taman Nasional Komodo`,`Danau Kelimutu`,`Pulau Padar`],culinary:`Se'i Sapi, Catemak Jagung`,description:`Habitat purba Komodo, keajaiban tiga warna Kelimutu, dan pantai pasir merah muda nan memikat.`},{id:`kalbar`,name:`Kalimantan Barat`,capital:`Pontianak`,region:`Kalimantan`,image:Do,area:`147,307 km²`,population:`5.5 Juta`,spots:[`Tugu Khatulistiwa`,`Taman Nasional Betung Kerihun`,`Singkawang`],culinary:`Bubur Pedas, Cho Pan`,description:`Kota Khatulistiwa di garis 0 derajat, jalur sungai terpanjang Kapuas, dan tradisi unik Dayak-Tionghoa.`},{id:`kaltim`,name:`Kalimantan Timur`,capital:`Samarinda`,region:`Kalimantan`,image:O,area:`129,066 km²`,population:`3.8 Juta`,spots:[`Kepulauan Derawan`,`Danau Kakaban`,`IKN Nusantara`],culinary:`Nasi Kuning Banjar, Soto Banjar`,description:`Gerbang Ibu Kota Nusantara Baru dan surga ubur-ubur tidak menyengat di Pulau Kakaban.`},{id:`sulsel`,name:`Sulawesi Selatan`,capital:`Makassar`,region:`Sulawesi`,image:Oo,area:`46,717 km²`,population:`9.1 Juta`,spots:[`Toraja Land`,`Pantai Losari`,`Tanjung Bira`],culinary:`Coto Makassar, Konro, Es Pisang Ijo`,description:`Pelaut tangguh Bugis-Makassar, arsitektur panggung Tongkonan Toraja, dan tradisi pemakaman unik.`},{id:`sulteng`,name:`Sulawesi Tengah`,capital:`Palu`,region:`Sulawesi`,image:k,area:`61,841 km²`,population:`3.0 Juta`,spots:[`Kepulauan Togean`,`Lembah Bada`,`Danau Poso`],culinary:`Kaledo, Utan Dada`,description:`Kepulauan Togean tersembunyi dengan karang perawan dan patung megalitik purba di Lembah Bada.`},{id:`maluku`,name:`Maluku`,capital:`Ambon`,region:`Maluku`,image:ko,area:`46,914 km²`,population:`1.9 Juta`,spots:[`Kepulauan Banda`,`Pantai Ora`,`Benteng Belgica`],culinary:`Papeda, Ikan Kuah Kuning`,description:`Kepulauan Rempah sejarah dunia tempat cengkeh & pala memicu era penjelajahan samudra.`},{id:`papbar`,name:`Papua Barat`,capital:`Manokwari`,region:`Papua`,image:g,area:`64,125 km²`,population:`1.1 Juta`,spots:[`Raja Ampat`,`Teluk Triton`,`Pegunungan Arfak`],culinary:`Papeda, Udang Selingkuh`,description:`Mahakarya bahari dunia di Raja Ampat dengan ribuan pulau karst dan keanekaragaman hayati tertinggi.`},{id:`papua`,name:`Papua`,capital:`Jayapura`,region:`Papua`,image:M,area:`81,049 km²`,population:`1.0 Juta`,spots:[`Danau Sentani`,`Puncak Jaya / Carstensz`,`Taman Nasional Lorentz`],culinary:`Sagu Sep, Ikan Bakar Manokwari`,description:`Atap Nusantara dengan gletser abadi Puncak Jaya dan hutan hujan tropis terluas di Asia Pasifik.`}],jo=[];function Mo(e){if(!e)return[];if(Array.isArray(e))return e;try{let t=typeof e==`string`?JSON.parse(e):e;return Array.isArray(t)?t:[]}catch{return[]}}function No(e){let t=Mo(e.spots),n=Mo(e.culinary);return{id:String(e.id),name:e.name||`Provinsi`,capital:e.capital||`Ibu Kota`,region:e.region||e.island||`Indonesia`,image:Oe(e.image_url),area:e.area_sqkm?`${Number(e.area_sqkm).toLocaleString(`id-ID`)} km²`:`-`,population:e.population?`${Number(e.population).toLocaleString(`id-ID`)} jiwa`:`-`,spots:t,culinary:Array.isArray(n)?n.join(`, `):e.culinary||``,description:e.description||``}}function Po(e){let t=document.getElementById(`province-display-card`);if(t){if(!e){ao(t,`Data provinsi belum tersedia.`);return}t.style.opacity=`0`,setTimeout(()=>{t.innerHTML=`
      <div class="province-img-box">
        <img src="${e.image||``}" alt="${e.name}" loading="lazy">
      </div>
      <div class="province-info-box">
        <div>
          <h3 class="prov-title">${e.name}</h3>
          <div class="prov-meta">Ibu Kota: ${e.capital} &nbsp;•&nbsp; Wilayah: ${e.region}</div>
          <p style="color: #b8c4d2; line-height: 1.7; font-size: 0.95rem; margin-bottom: 1rem;">
            ${e.description||`Provinsi indah di kepulauan Nusantara Indonesia.`}
          </p>
        </div>

        <div class="prov-stats">
          <div class="prov-stat-item">
            <label>Luas Wilayah</label>
            <span> ${e.area}</span>
          </div>
          <div class="prov-stat-item">
            <label>Estimasi Penduduk</label>
            <span> ${e.population}</span>
          </div>

        ${e.spots&&e.spots.length>0?`
          <div style="grid-column: span 2;">
            <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--secondary, #14b8a6); font-weight: 700; margin-bottom: 0.5rem; letter-spacing: 0.05em;">Wisata Populer</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${e.spots.map(e=>`<span style="background: rgba(20,184,166,0.1); border: 1px solid rgba(20,184,166,0.25); color: #e2e8f0; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.82rem;"> ${e}</span>`).join(``)}
            </div>
          </div>
        `:``}

        ${e.culinary?`
          <div style="grid-column: span 2;">
            <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--secondary, #14b8a6); font-weight: 700; margin-bottom: 0.4rem; letter-spacing: 0.05em;">Kuliner Khas</h4>
            <p style="font-size: 0.88rem; color: #b8c4d2;"> ${e.culinary}</p>
          </div>
        `:``}
      </div>
    `,t.style.opacity=`1`,t.style.transition=`opacity 0.3s ease`},150)}}function Fo(){let e=document.getElementById(`province-selector`);if(!e)return;if(!jo||jo.length===0){e.innerHTML=`<p style="color: var(--text-muted, #b8c4d2); padding: 1rem;">Provinsi belum tersedia.</p>`;return}e.innerHTML=jo.map((e,t)=>`
    <button 
      class="province-tab-btn ${t===0?`active`:``}" 
      data-id="${e.id}"
    >
      ${e.name}
    </button>
  `).join(``);let t=document.querySelectorAll(`.province-tab-btn`);t.forEach(e=>{e.addEventListener(`click`,()=>{t.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let n=jo.find(t=>String(t.id)===String(e.dataset.id));n&&Po(n)})}),jo.length>0&&Po(jo[0])}function Io(){(async()=>{let e=[];try{let t=await he.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(No))}catch(e){console.warn(`[province] API gagal, menggunakan data statis:`,e.message)}e.length===0&&(e=Ao),jo=e,Fo()})()}var Lo=`/assets/komodo-CZw_os77.jpg`,Ro=`/assets/harimau%20sumatra-DE2rSSyL.jpg`,zo=`/assets/orang%20utan%20kalimantan-CM9E6B7x.jpg`,Bo=`/assets/badak%20jawa-DJjyH9-Q.jpg`,Vo=`/assets/cendrawasih-Q6iVybMD.jpg`,Ho=`/assets/buaya%20muara-lLnhXRiq.jpg`,Uo=`/assets/gajah%20sumatra-BBG0Nnqb.jpg`,Wo=`/assets/penyu%20hijau-CIIYqY2r.jpg`,Go=`/assets/jalak%20bali-CT57_ybF.jpg`,Ko=`/assets/elang%20jawa-DwVdhVY0.jpg`,qo=`/assets/hiu%20paus-B37UBtZ9.jpg`,Jo=`/assets/dugong-DmJICcjF.jpg`,Yo=`/assets/manta%20pay-BPfFMEi3.jpg`,Xo=[{id:`mamalia`,label:`Mamalia`,icon:`🦁`},{id:`reptil`,label:`Reptil`,icon:`🦎`},{id:`burung`,label:`Burung`,icon:`🦜`},{id:`laut`,label:`Hayati Laut`,icon:`🐠`}],Zo={mamalia:[{id:`harimau-sumatera`,name:`Harimau Sumatera`,latinName:`Panthera tigris sumatrae`,habitat:`Hutan Hujan Sumatera`,status:`Kritis / Critically Endangered`,image:Ro,fact:`Subspesies harimau terakhir di Indonesia dengan loreng terapat dan selaput antar jari kaki untuk berenang.`,icon:`🐅`},{id:`orangutan`,name:`Orangutan Kalimantan`,latinName:`Pongo pygmaeus`,habitat:`Hutan Tropis Kalimantan & Sumatera`,status:`Kritis / Critically Endangered`,image:zo,fact:`Mamalia arboreal terbesar di dunia yang memiliki kemiripan DNA hingga 97% dengan manusia.`,icon:`🦧`},{id:`badak-jawa`,name:`Badak Jawa`,latinName:`Rhinoceros sondaicus`,habitat:`Taman Nasional Ujung Kulon, Banten`,status:`Sangat Kritis / Near Extinction`,image:Bo,fact:`Salah satu mamalia terlangka di dunia dengan cula tunggal dan jumlah populasi tersisa kurang dari 80 ekor.`,icon:`🦏`},{id:`gajah-sumatera`,name:`Gajah Sumatera`,latinName:`Elephas maximus sumatranus`,habitat:`Hutan Dataran Rendah Sumatera`,status:`Kritis / Critically Endangered`,image:Uo,fact:`Subspesies gajah asia terkecil dengan populasi terus menurun akibat deforestasi dan konflik manusia.`,icon:`🐘`}],reptil:[{id:`komodo`,name:`Komodo`,latinName:`Varanus komodoensis`,habitat:`Nusa Tenggara Timur (Taman Nasional Komodo)`,status:`Rentan / Endangered`,image:Lo,fact:`Spesies kadal terbesar di bumi yang dapat tumbuh hingga panjang 3 meter dan berat melebihi 70 kg.`,icon:`🦎`},{id:`buaya-muara`,name:`Buaya Muara`,latinName:`Crocodylus porosus`,habitat:`Perairan Payau & Muara di Seluruh Nusantara`,status:`Rentan / Vulnerable`,image:Ho,fact:`Reptil terbesar di dunia yang masih hidup, dapat mencapai panjang 7 meter dan ditemukan di perairan Indonesia.`,icon:`🐊`},{id:`penyu-hijau`,name:`Penyu Hijau`,latinName:`Chelonia mydas`,habitat:`Perairan Tropis Indonesia (Bali, Wakatobi, Raja Ampat)`,status:`Terancam / Endangered`,image:Wo,fact:`Salah satu dari 6 spesies penyu di Indonesia yang bermigrasi ribuan kilometer untuk bertelur di pantai yang sama.`,icon:`🐢`}],burung:[{id:`cendrawasih`,name:`Cendrawasih / Bird of Paradise`,latinName:`Paradisaea apoda`,habitat:`Hutan Hujan Papua & Maluku`,status:`Dilindungi`,image:Vo,fact:`Dijuluki 'Burung Surga' karena keindahan bulu tarian jantan yang memukau saat ritual menarik pasangan.`,icon:`🦜`},{id:`jalak-bali`,name:`Jalak Bali`,latinName:`Leucopsar rothschildi`,habitat:`Taman Nasional Bali Barat`,status:`Kritis / Critically Endangered`,image:Go,fact:`Burung endemik Bali dengan bulu putih bersih dan ciri khas gelambir biru di sekitar mata yang nyaris punah.`,icon:`🐦`},{id:`elang-jawa`,name:`Elang Jawa`,latinName:`Nisaetus bartelsi`,habitat:`Hutan Hujan Tropis Jawa`,status:`Terancam / Endangered`,image:Ko,fact:`Maskot satwa langka Indonesia (Garuda) yang menjadi simbol negara dengan populasi kurang dari 300 pasang.`,icon:`🦅`}],laut:[{id:`hiu-paus`,name:`Hiu Paus`,latinName:`Rhincodon typus`,habitat:`Perairan Hangat Indonesia (Teluk Cenderawasih, Botubarani)`,status:`Terancam / Endangered`,image:qo,fact:`Ikan terbesar di dunia dengan panjang hingga 18 meter namun hanya memakan plankton dan udang-udangan kecil.`,icon:`🦈`},{id:`dugong`,name:`Dugong / Kambing Laut`,latinName:`Dugong dugon`,habitat:`Padang Lamun Indonesia Timur`,status:`Rentan / Vulnerable`,image:Jo,fact:`Mamalia laut herbivora yang menjadi inspirasi legenda putri duyung dan kini populasinya semakin langka.`,icon:`🐋`},{id:`manta-ray`,name:`Manta Ray / Pari Manta`,latinName:`Manta birostris`,habitat:`Perairan Raja Ampat, Komodo, Nusa Penida`,status:`Rentan / Vulnerable`,image:Yo,fact:`Ikan pari terbesar dengan lebar hingga 7 meter yang dapat melompat sempurna ke udara dari permukaan laut.`,icon:`🐟`}]};function Qo(e){let t=e.type||`fauna`;return{id:String(e.id),name:e.name||`Unknown`,latinName:e.latin_name||``,habitat:e.habitat||`Indonesia`,status:e.conservation_status||`Protected`,image:Oe(e.image_url),fact:e.fact||e.description||``,icon:e.icon||(t===`flora`?`🌿`:`🐾`),type:t,categoryId:e.category_id||(t===`flora`?`flora`:`mamalia`)}}function $o(e){return[{id:`mamalia`,label:`Mamalia`,icon:`🦁`},{id:`reptil`,label:`Reptil`,icon:`🦎`},{id:`burung`,label:`Burung`,icon:`🦜`},{id:`laut`,label:`Hayati Laut`,icon:`🐠`},{id:`flora`,label:`Flora`,icon:`🌿`}].map(t=>({...t,items:e.filter(e=>e.categoryId===t.id||t.id===`fauna`&&e.type===`fauna`||t.id===`flora`&&e.type===`flora`)})).filter(e=>e.items.length>0)}function es(){let e=document.getElementById(`biodiversity-grid-container`);if(!e)return;function t(e){let t=document.querySelector(`.culture-tabs`);if(!t)return;let r={mamalia:``,reptil:``,burung:``,laut:``,fauna:``,flora:``};t.innerHTML=e.map((e,t)=>`
      <button 
        class="culture-tab-btn ${t===0?`active`:``}" 
        data-category="${e.id}"
      >
        ${r[e.id]||(e.icon===`flora`?`🌿`:``)} ${e.label}
      </button>
    `).join(``);let i=document.querySelectorAll(`.culture-tab-btn`);i.forEach(t=>{t.addEventListener(`click`,()=>{i.forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),n(e,t.dataset.category)})}),e.length>0&&n(e,e[0].id)}function n(t,n){if(!e)return;let r=t.find(e=>e.id===n),i=r&&r.items||[];if(i.length===0){ao(e,`Belum ada data untuk kategori ini.`);return}e.innerHTML=i.map(e=>`
      <div class="culture-item-card">
        <div class="culture-item-img">
          <img src="${e.image}" alt="${e.name}" loading="lazy">
        </div>
        <div class="culture-item-info">
          <h3 class="culture-item-title">${e.name}</h3>
          <div class="culture-item-origin"> ${e.habitat}</div>
          <p class="culture-item-desc">${e.latinName?`<em>${e.latinName}</em> — `:``}${e.fact}</p>
          <div style="margin-top: 0.75rem;">
          <!--  <span class="bio-status-badge"> ${e.status}</span> -->
          </div>
        </div>
      </div>
    `).join(``)}(async()=>{let e=[];try{let t=await _e.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(Qo))}catch(e){console.warn(`[biodiversity] API gagal, menggunakan data statis:`,e.message)}if(e.length===0){t(Xo.map(e=>({...e,items:Zo[e.id]||[]})));return}t($o(e))})()}var ts=[{id:1,title:`Batik`,province:`Yogyakarta`,image:`/assets/batik-DUperCT-.jpg`,description:`Warisan budaya tak benda UNESCO yang menjadi identitas bangsa Indonesia.`},{id:2,title:`Wayang Kulit`,province:`Jawa Tengah`,image:`/assets/wayang-DAZ9j093.jpg`,description:`Seni pertunjukan tradisional yang mengandung nilai moral dan filosofi.`},{id:3,title:`Tari Kecak`,province:`Bali`,image:`/assets/tari-kecak-Ih_5MkFK.jpg`,description:`Tarian khas Bali yang terkenal dengan irama 'cak' dari para penarinya.`},{id:4,title:`Rumah Gadang`,province:`Sumatera Barat`,image:`/assets/rumah-gadang-C2eCik3L.jpg`,description:`Rumah adat Minangkabau dengan atap menyerupai tanduk kerbau.`},{id:5,title:`Perahu Pinisi`,province:`Sulawesi Selatan`,image:`/assets/pinisi-DIvYJbRs.jpg`,description:`Kapal layar tradisional kebanggaan masyarakat Bugis-Makassar.`},{id:6,title:`Angklung`,province:`Jawa Barat`,image:`/assets/angklung-DwY8d3F2.jpg`,description:`Alat musik bambu khas Sunda yang diakui UNESCO.`},{id:7,title:`Tongkonan`,province:`Tana Toraja`,image:Oo,description:`Rumah adat Toraja dengan arsitektur unik dan penuh makna budaya.`},{id:8,title:`Tenun Ikat`,province:`Nusa Tenggara Timur`,image:`/assets/tenun-ikat-CI9C1srm.jpg`,description:`Kain tradisional dengan motif khas yang dibuat secara turun-temurun.`}];function ns(e){return{id:e.id,title:e.name,province:e.province_name||`Indonesia`,image:Oe(e.image_url),description:e.description||``}}function rs(e){let t=document.getElementById(`culture-list`);if(t){if(!e||e.length===0){ao(t,`Data budaya belum tersedia.`);return}t.innerHTML=e.map((e,t)=>`
      <article class="culture-item ${t%2==1?`reverse`:``}">
        <div class="culture-image">
          <img src="${e.image}" alt="${e.title}" loading="lazy" />
        </div>
        <div class="culture-content">
          <span class="culture-province"> ${e.province}</span>
          <h3>${e.title}</h3>
          <p>${e.description}</p>
        </div>
      </article>
    `).join(``)}}function is(){(async()=>{let e=[];try{let t=await ge.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(ns))}catch(e){console.warn(`[culture] API gagal, menggunakan data statis:`,e.message)}e.length===0&&(e=ts),rs(e)})()}var as=[{id:`rendang`,name:`Rendang Minang`,origin:`Sumatera Barat`,image:`/assets/rendang%20minang--Gx-M19U.jpg`,rating:`4.9 ⭐`,prepTime:`4-6 Jam`,history:`Rendang berasal dari Minangkabau sebagai teknik pengawetan daging alami untuk bekal perjalanan jauh para perantau Minang melalui proses pengkaramelan rempah santan.`,ingredients:[`1 kg daging sapi segar`,`1 liter santan kental & 1 liter santan encer`,`Rempah: Serai, daun jeruk, daun kunyit, asam kandis`,`Bumbu halus: Cabai merah, bawang merah, bawang putih, jahe, lengkuas, ketumbar, kunyit`],recipe:[`Rebus santan bersama bumbu halus dan rempah aromatik hingga mendidih dan mengeluarkan minyak.`,`Masukkan potongan daging sapi, aduk rata dengan api sedang.`,`Kecilkan api setelah santan mengental menjadi kalio kecokelatan.`,`Aduk terus secara perlahan hingga warna berubah cokelat gelap kehitaman (rendang kering berminyak).`]},{id:`pempek`,name:`Pempek Palembang`,origin:`Sumatera Selatan`,image:`/assets/pempek%20palembang-BPB8Iw9G.jpg`,rating:`4.8 ⭐`,prepTime:`1.5 Jam`,history:`Diciptakan oleh bangsawan Tionghoa Palembang abad ke-16 yang memadukan daging ikan Sungai Musi melimpah dengan tepung tapioka dan saus Cuko pedas manis asam.`,ingredients:[`500g daging ikan tenggiri giling`,`350g tepung tapioka / sagu`,`Air es, garam, penyedap rasa`,`Kuah Cuko: Gula aren hitam, asam jawa, cabai rawit, bawang putih, cuka`],recipe:[`Campur daging ikan giling dengan air es dan garam hingga kenyal.`,`Tambahkan tepung tapioka perlahan hingga adonan siap dibentuk Kapal Selam atau Lenjer.`,`Rebus pempek dalam air mendidih hingga mengapung.`,`Goreng hingga kecokelatan lalu sajikan hangat menyiram kuah Cuko kental pedas.`]},{id:`gudeg`,name:`Gudeg Jogja`,origin:`D.I. Yogyakarta`,image:`/assets/gudeg%20jogja-CJ70xPNc.jpg`,rating:`4.7 ⭐`,prepTime:`3-5 Jam`,history:`Hidangan manis gurih khas istana Yogyakarta berbahan nangka muda (gori) yang dimasak berjam-jam bersama gula jawa dan daun jati pengubah warna kecokelatan eksotis.`,ingredients:[`1 kg nangka muda potong`,`500 ml santan kental & air kelapa`,`Gula jawa aren asli & daun jati`,`Pelengkap: Ayam kampung, telur bacem, krecek pedas`],recipe:[`Alasi dasar kuali dengan daun jati lalu susun bumbu halus dan nangka muda.`,`Tuangkan air kelapa, santan, dan gula jawa.`,`Masak dengan api sangat kecil selama minimal 4 jam hingga santan meresap sempurna.`,`Sajikan bersama sambal goreng krecek dan opor ayam.`]},{id:`papeda`,name:`Papeda & Ikan Kuah Kuning`,origin:`Maluku & Papua`,image:`/assets/papeda%20_ikan%20kuah%20kuning-BT5btD7Q.jpg`,rating:`4.8 ⭐`,prepTime:`45 Menit`,history:`Makanan pokok masyarakat pesisir Timur Indonesia dari olahan tepung sagu murni kaya serat yang disajikan bersama sup ikan kuah kuning beraroma kemangi segar.`,ingredients:[`250g tepung sagu murni`,`Air panas mendidih`,`500g ikan tongkol / kuwe`,`Bumbu kuah: Kunyit, serai, daun jeruk, kemangi, perasan jeruk nipis`],recipe:[`Seduh tepung sagu cair dengan air mendidih sambil diaduk cepat hingga menjadi gel bening kenyal.`,`Tumis bumbu halus kuah kuning, masukkan air dan potongan ikan segar.`,`Tambahkan kemangi dan perasan jeruk nipis di akhir rebusan.`,`Gulung Papeda menggunakan gata-gata kayu lalu siram kuah kuning hangat.`]},{id:`coto`,name:`Coto Makassar`,origin:`Sulawesi Selatan`,image:`/assets/coto%20makasar-CpDAXrLf.jpg`,rating:`4.8 ⭐`,prepTime:`2 Jam`,history:`Soto daging khas Makassar yang telah ada sejak era Kerajaan Gowa abad ke-16 dengan kuah berkaldu air cucian beras dan 40 jenis rempah (Rempah Rapa).`,ingredients:[`500g daging sapi & jeroan`,`Air cucian beras putih (tajin)`,`Kacang tanah sangrai giling halus`,`Bumbu Rapa: Ketumbar, jinten, serai, lengkuas, kayu manis, pala`],recipe:[`Rebus daging sapi dalam air tajin beras hingga empuk.`,`Masukkan tumisan bumbu Rempah Rapa dan gilingan kacang tanah.`,`Didihkan hingga kuah mengental dan kaya aroma gurih.`,`Sajikan dalam mangkuk tanah liat bersama ketupat daun kelapa.`]},{id:`sate-maranggi`,name:`Sate Maranggi`,origin:`Purwakarta, Jawa Barat`,image:`/assets/sate%20maranggi-lRfaR0Az.jpg`,rating:`4.9 ⭐`,prepTime:`1 Jam`,history:`Sate khas Sunda kaya marinasi rempah ketumbar manis gurih yang dibakar tanpa bumbu kacang tambahan dan disajikan bersama sambal tomat segar.`,ingredients:[`500g daging sapi/kambing empuk`,`Marinasi: Ketumbar, gula merah, asam jawa, bawang putih, kecap manis`,`Sambal tomat: Tomat segar potong dadu, cabai rawit, perasan jeruk limau`],recipe:[`Potong daging dadu lalu marinasi dengan bumbu halus ketumbar gula jawa selama 30 menit.`,`Tusuk daging pada bilah bambu.`,`Bakar di atas arang batok kelapa sambil diolesi sisa sisa marinasi.`,`Sajikan dengan ketan bakar / nasi hangat dan racikan sambal tomat limau.`]}],os=[];function ss(e){if(!e)return[];if(Array.isArray(e))return e;try{let t=typeof e==`string`?JSON.parse(e):e;return Array.isArray(t)?t:[]}catch{return[]}}function cs(e){return{id:String(e.id),name:e.name||`Kuliner Nusantara`,origin:e.origin||e.province_name||`Indonesia`,image:Oe(e.image_url),description:e.description||``,history:e.history||e.description||``,ingredients:ss(e.ingredients),recipe:ss(e.recipe),price:e.price||0}}function ls(e){let t=document.getElementById(`culinary-grid`);if(t){if(!e||e.length===0){ao(t,`Kuliner belum tersedia.`);return}os=e,t.innerHTML=e.map(e=>`
    <div class="culinary-card" data-id="${e.id}">
      <div class="culinary-img-box">
        <img src="${e.image}" alt="${e.name}">
        <!-- <span class="culinary-rating">${e.rating}</span> -->
      </div>
      <div class="culinary-content">
        <h3 class="culinary-name">${e.name}</h3>
        <div class="culinary-origin">${e.origin} &nbsp; <!-- •&nbsp; ${e.prepTime||`Khas Nusantara`} --> </div>
        <p class="culinary-history">${(e.history||e.description||``).substring(0,100)}...</p>
        <button class="view-recipe-btn" data-id="${e.id}">Lihat Detail</button>
      </div>
    </div>
  `).join(``)}}function us(e){let t=document.getElementById(`recipe-modal-overlay`),n=document.getElementById(`recipe-modal-body`);if(!t||!n)return;let r=e.ingredients&&e.ingredients.length>0?e.ingredients.map(e=>`<li style="margin-bottom: 0.5rem; color: #b8c4d2; font-size: 0.9rem;">${e}</li>`).join(``):`<li style="color: #b8c4d2; font-size: 0.9rem;">Informasi bahan belum tersedia.</li>`,i=e.recipe&&e.recipe.length>0?e.recipe.map(e=>`<li style="margin-bottom: 0.5rem; line-height: 1.5;">${e}</li>`).join(``):`<li style="color: #b8c4d2; font-size: 0.9rem;">Langkah pembuatan belum tersedia.</li>`;n.innerHTML=`
    <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
      <img src="${e.image}" alt="${e.name}" style="width: 100%; max-width: 320px; height: 200px; object-fit: cover; border-radius: 16px;">
      <div style="flex: 1; min-width: 260px;">
        <h2 style="font-family: var(--font-title, sans-serif); font-size: 1.8rem; color: #ffffff; margin-bottom: 0.3rem;">${e.name}</h2>
        <div style="color: var(--secondary, #14b8a6); font-weight: 600; font-size: 1rem; margin-bottom: 0.75rem;">${e.origin} &nbsp;${e.rating}</div>
        <p style="color: #b8c4d2; font-size: 0.95rem; line-height: 1.7;">${e.history||e.description||`Kuliner khas Nusantara.`}</p>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.5rem;">
      <div style="background: rgba(255,255,255,0.04); padding: 1.25rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);">
        <h3 style="font-size: 1.1rem; color: var(--secondary, #14b8a6); margin-bottom: 0.75rem;">Bahan-Bahan Utama</h3>
        <ul style="list-style: none; padding: 0;">${r}</ul>
      </div>

      <div style="background: rgba(255,255,255,0.04); padding: 1.25rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);">
        <h3 style="font-size: 1.1rem; color: var(--secondary, #14b8a6); margin-bottom: 0.75rem;">Langkah Membuat</h3>
        <ol style="padding-left: 1.2rem; color: rgba(255,255,255,0.8); font-size: 0.9rem;">${i}</ol>
      </div>
    </div>
  `,t.classList.add(`active`),document.body.style.overflow=`hidden`}function ds(){let e=document.getElementById(`recipe-modal-overlay`);e&&(e.classList.remove(`active`),document.body.style.overflow=``)}function fs(){let e=document.getElementById(`recipe-modal-overlay`),t=document.getElementById(`close-recipe-modal-btn`);document.addEventListener(`click`,e=>{let t=e.target.closest(`.view-recipe-btn`);if(t){let e=t.dataset.id,n=os.find(t=>String(t.id)===String(e));n&&us(n)}}),t&&t.addEventListener(`click`,ds),e&&e.addEventListener(`click`,t=>{t.target===e&&ds()}),(async()=>{let e=[];try{let t=await ve.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(cs))}catch(e){console.warn(`[culinary] API gagal, menggunakan data statis:`,e.message)}e.length===0&&(e=as),ls(e)})()}var ps=[{id:1,title:`Pantai Ora`,location:`Maluku`,image:ko,size:`tall`},{id:2,title:`Kepulauan Kei`,location:`Maluku`,image:`/assets/kepulauan-kei-CWcTGJEu.jpg`,size:`wide`,description:`Kepulauan indah dengan keanekaragaman hayati yang luar biasa.`},{id:3,title:`Banda Neira`,location:`Maluku`,image:`/assets/banda-neira-D54fHTRr.jpg`,size:`medium`,description:`Pulau bersejarah dengan benteng kolonial dan pemandangan laut yang menakjubkan.`},{id:4,title:`Danau Tolire`,location:`Maluku Utara`,image:`/assets/danau-tolire-JLT46_WA.jpg`,size:`tall`,description:`Danau vulkanik yang mempesona dengan legenda lokal yang menarik.`},{id:5,title:`Pulau Morotai`,location:`Maluku Utara`,image:`/assets/morotai-DRk0GeGW.jpg`,size:`wide`,description:`Pulau eksotis dengan pantai berpasir putih dan sejarah Perang Dunia II.`},{id:6,title:`Wakatobi`,location:`Sulawesi Tenggara`,image:`/assets/wakatobi-CSM0m9_b.jpg`,size:`medium`,description:`Taman laut yang terkenal dengan keanekaragaman terumbu karang dan kehidupan lautnya.`},{id:7,title:`Danau Toba`,location:`Sumatera Utara`,image:`/assets/danau-toba-anMjc2vk.jpg`,size:`wide`,description:`Danau vulkanik terbesar di dunia dengan pemandangan alam yang menakjubkan.`},{id:8,title:`Labuan Bajo`,location:`Nusa Tenggara Timur`,image:`/assets/labuan-bajo-VGHnQnm0.jpg`,size:`tall`,description:`Gerbang menuju Taman Nasional Komodo dengan pemandangan matahari terbenam yang spektakuler.`},{id:9,title:`Pulau Komodo`,location:`Nusa Tenggara Timur`,image:Eo,size:`medium`,description:`Rumah bagi komodo dan keindahan alam yang menakjubkan.`},{id:10,title:`Kawah Ijen`,location:`Jawa Timur`,image:`/assets/kawah-ijen-Cs7osbvU.jpg`,size:`tall`,description:`Gunung berapi dengan kawah biru yang terkenal dengan fenomena api biru.`},{id:11,title:`Dieng Plateau`,location:`Jawa Tengah`,image:`/assets/dieng-zINxeiRQ.jpg`,size:`medium`,description:`Dataran tinggi dengan pemandangan alam yang menakjubkan dan budaya yang kaya.`},{id:12,title:`Candi Prambanan`,location:`DI Yogyakarta`,image:`/assets/prambanan-0OMKhoo-.jpg`,size:`wide`,description:`Kompleks candi Hindu terbesar di Indonesia dengan arsitektur yang megah.`}],ms=[`tall`,`wide`,`medium`];function hs(e,t){return{id:e.id,title:e.title||`Gallery`,location:e.category||`Indonesia`,image:Oe(e.image_url),size:ms[t%ms.length]}}function gs(e){let t=document.getElementById(`gallery-grid`);if(t){if(!e||e.length===0){ao(t,`Galeri belum tersedia.`);return}t.innerHTML=e.map(e=>`
    <div class="gallery-item ${e.size}">
      <img src="${e.image}" alt="${e.title}" loading="lazy">
      <div class="gallery-overlay">
        <div class="gallery-info">
          <span class="gallery-location">${e.location}</span>
          <h3>${e.title}</h3>
        </div>
      </div>
    </div>
  `).join(``)}}function _s(){let e=document.querySelector(`#lightbox`),t=document.querySelector(`.lightbox-image`),n=document.querySelector(`.lightbox-caption h3`),r=document.querySelector(`.lightbox-caption p`);function i(){document.querySelectorAll(`.gallery-item`).forEach(i=>{i.addEventListener(`click`,()=>{let a=i.querySelector(`img`),o=i.querySelector(`h3`),s=i.querySelector(`.gallery-location`);t&&a&&(t.src=a.src),n&&o&&(n.textContent=o.textContent),r&&s&&(r.textContent=s.textContent),e&&e.classList.add(`show`)})})}let a=document.querySelector(`.lightbox-close`);a&&a.addEventListener(`click`,()=>e&&e.classList.remove(`show`)),e&&e.addEventListener(`click`,t=>{t.target===e&&e.classList.remove(`show`)}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e&&e.classList.remove(`show`)}),(async()=>{let e=[];try{let t=await ye.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(hs))}catch(e){console.warn(`[gallery] API gagal, menggunakan data statis:`,e.message)}e.length===0&&(e=ps),gs(e),i()})()}var vs=[{year:`700`,title:`Kerajaan Sriwijaya`,description:`Sriwijaya merupakan kerajaan maritim terbesar di Asia Tenggara. Kerajaan ini menguasai jalur perdagangan internasional dan menjadi pusat pembelajaran agama Buddha.`,image:`/assets/sriwijaya-DA2wpoAi.jpg`},{year:`1293`,title:`Berdirinya Majapahit`,description:`Kerajaan Majapahit didirikan oleh Raden Wijaya dan berkembang menjadi salah satu kerajaan terbesar di Nusantara dengan wilayah kekuasaan yang sangat luas.`,image:`/assets/majapahit-BjafNkQU.jpg`},{year:`1602`,title:`VOC Datang ke Nusantara`,description:`Belanda mendirikan Vereenigde Oostindische Compagnie (VOC) untuk menguasai perdagangan rempah-rempah di Nusantara.`,image:`/assets/voc-Dv9E2szZ.jpg`},{year:`1945`,title:`Kemerdekaan Indonesia`,description:`Pada tanggal 17 Agustus 1945, Ir. Soekarno dan Drs. Mohammad Hatta memproklamasikan kemerdekaan Republik Indonesia.`,image:`/assets/proklamasi-CGCOPcOm.jpg`},{year:`1998`,title:`Era Reformasi`,description:`Reformasi menjadi titik awal perubahan besar dalam sistem politik Indonesia menuju demokrasi yang lebih terbuka.`,image:`/assets/reformasi-B15mcqiV.jpg`},{year:`2026`,title:`Indonesia Menuju Masa Depan`,description:`Indonesia terus berkembang melalui transformasi digital, pembangunan Ibu Kota Nusantara (IKN), serta penguatan ekonomi kreatif dan teknologi.`,image:`/assets/nusantara-pdHv0v0x.jpg`}],ys=[];function bs(e){return{year:e.year||``,title:e.title||``,description:e.description||``,image:Oe(e.image_url)}}function xs(e){let t=document.getElementById(`timeline-sidebar`),n=document.getElementById(`timeline-image`),r=document.getElementById(`timeline-date`),i=document.getElementById(`timeline-title`),a=document.getElementById(`timeline-description`);if(!t)return;if(!e||e.length===0){ao(t,`Timeline belum tersedia.`);return}ys=e,t.innerHTML=e.map((e,t)=>`
    <div
      class="timeline-item ${t===0?`active`:``}"
      data-index="${t}"
    >
      <div class="timeline-circle"></div>
      <div class="timeline-text">
        <span class="timeline-year">${e.year}</span>
        <h4>${e.title}</h4>
      </div>
    </div>
  `).join(``),n&&e[0].image&&(n.src=e[0].image),n&&(n.alt=e[0].title),r&&(r.textContent=e[0].year),i&&(i.textContent=e[0].title),a&&(a.textContent=e[0].description);let o=t.querySelectorAll(`.timeline-item`);o.forEach(e=>{e.addEventListener(`click`,()=>{o.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let t=Number(e.dataset.index),s=ys[t];if(!s)return;let c=[n,r,i,a];c.forEach(e=>{e&&(e.style.opacity=`0`)}),setTimeout(()=>{n&&s.image&&(n.src=s.image),n&&(n.alt=s.title),r&&(r.textContent=s.year),i&&(i.textContent=s.title),a&&(a.textContent=s.description),c.forEach(e=>{e&&(e.style.opacity=`1`)})},250)})})}function Ss(){(async()=>{let e=[];try{let t=await xe.getAll();Array.isArray(t?.data)&&t.data.length>0&&(e=t.data.map(bs))}catch(e){console.warn(`[timeline] API gagal, menggunakan data statis:`,e.message)}e.length===0&&(e=vs),xs(e)})()}function Cs(){let e=document.getElementById(`loading-screen`),t=document.getElementById(`loading-bar-fill`),n=document.getElementById(`loading-text`),r=0,i=setInterval(()=>{r+=Math.floor(Math.random()*15)+10,r>=100&&(r=100,clearInterval(i),setTimeout(()=>{e&&e.classList.add(`hidden`)},300)),t&&(t.style.width=`${r}%`),n&&(n.textContent=`Memuat Keindahan Nusantara... ${r}%`)},100)}var ws=document.querySelector(`#app`);ws.innerHTML=`
    ${u()}
    ${m()}
    ${h()}
    ${w()}
    ${T()}
    ${ce()}
    ${re()}
    ${ie()}
    ${ae()}
    ${oe()}
    ${se()}
    ${le()}
    ${ue()}
    ${Se()}
`;function Ts(){if(!document.querySelector(`#admin-dashboard-root`)){typeof window.lenisInstance?.stop==`function`&&window.lenisInstance.stop(),document.body.style.overflow=`hidden`;let e=document.createElement(`div`);e.id=`admin-dashboard-wrapper`,e.setAttribute(`data-lenis-prevent`,``),e.innerHTML=ke({}),document.body.appendChild(e),Me(()=>{e.remove(),document.body.style.overflow=``,typeof window.lenisInstance?.start==`function`&&window.lenisInstance.start(),Es()})}}function Es(){let e=p.isAdmin()?`📊 Admin Dashboard`:`🔑 Admin Login`;document.querySelectorAll(`#open-admin-trigger, #open-admin-trigger-mobile`).forEach(t=>{t.innerHTML=`<span>${e}</span>`})}function Ds(){if(p.isAdmin())Ts();else{let e=document.querySelector(`#admin-login-modal`);e&&(e.classList.add(`active`),document.body.style.overflow=`hidden`)}}document.querySelectorAll(`#open-admin-trigger, #open-admin-trigger-mobile`).forEach(e=>{e.addEventListener(`click`,Ds)}),Ce(e=>{Es(),e&&e.role===`admin`&&Ts()}),Cs();var Os=dt();window.lenisInstance=Os,ft(),io(Os),fo(),ho(),_s(),go(),Io(),es(),is(),fs(),Ss(),l.default.init({duration:800,once:!0,offset:40,easing:`ease-out-cubic`});