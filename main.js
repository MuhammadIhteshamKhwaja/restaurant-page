/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root{\n    --header-height: 5rem;\n    --border-size : 1px;\n}\n\nbody{\n    margin: 0;\n    padding: 0;\n    font-family: \"Roboto Condensed\", sans-serif;\n    background-color: #ECE5DD;\n    overflow: auto;\n    scrollbar-width: none;\n    -ms-overflow-style: none;\n}\nhtml::-webkit-scrollbar ,\nbody::-webkit-scrollbar{\n    display: none;\n}\nhtml{\n    margin: 0;\n    padding: 0;\n}\n\n\n.header{\n    display: flex;\n    align-items: center;\n    justify-content: space-evenly;\n    height: var(--header-height);\n    border-bottom: var(--border-size) solid rgba(124, 124, 124, 0.473);\n}\n\n.header>button{\n    background-color: transparent;\n    border: none;\n    color: rgb(124, 124, 124);\n    font-size: medium;\n    font-family: \"Roboto Condensed\", sans-serif;\n    font-weight: 700;\n}\n.header>button:hover{\n    color: rgb(0, 132, 255);\n}\n\n.content{\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    flex-direction: column;\n    \n}\n\n.items-content{\n    display: grid;\n    grid-template-columns: repeat(4 ,1fr);\n    gap: 2rem;\n    padding: 5rem;\n}\n\n.item-card{\n    width: 15rem;\n    height: 24rem;\n    overflow: hidden;\n    border-radius: 12px;\n    text-align: center;\n    transition: all 0.1s ease-in-out;\n    background-color: #F7F4EF;\n    box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.2);\n}\n.item-card:hover{\n    transform: scale(1.05);\n}\n\n.item-image-wrapper{\n    width: 100%;\n    height: 14rem;\n    border-radius: 12px;\n    overflow: hidden;\n    box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.3);\n}\n\n\n.item-image{\n    width: 100%;\n    height: 100%;\n    transition: all 0.3s ease-in-out;\n}\n\n.item-card:hover .item-image{\n    transform: scale(1.2);\n}\n\n.item-title{\n    margin-top: 2rem;\n    font-weight: bolder;\n    font-size: larger;\n}\n\n.item-details{\n    color: gray;\n}\n\n.item-price{\n    color: rgb(0, 105, 145);\n    font-weight: bold;\n    font-style: italic;\n    transition: all 0.3s ease-in-out;\n    \n}\n\n.home-content{\n    display: flex;\n    flex-direction: row;\n    \n    height: calc(100vh - var(--header-height) - var(--border-size));\n    padding: 0 5rem;\n}\n\n.home-left{\n    width: 50%;\n    height: 100%;\n    display: flex;\n    justify-content: center;\n    align-items: start;\n    flex-direction: column;\n}\n\n.home-right{\n    width: 50%;\n    height: 100%;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    \n    overflow: hidden;\n}\n\n\n.burger-logo{\n    width: 28rem;\n    height: auto;\n    transition: all 0.5s ease-in-out;\n}\n.burger-logo:hover{\n    transform: scale(1.05) ;\n    \n}\n\n\n\n.home-heading{\n    color: #003F8C;\n    font-size: 4rem;\n    font-weight: 900;\n    margin-bottom: 0;\n}\n\n.heading-details{\n    color: #005A5A;\n    font-style: italic;\n    font-size: 1.5rem;\n}\n\n.contact-content{\n    height:calc(100vh - var(--header-height) - var(--border-size));\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    gap: 8rem;\n\n}\n\n.contact-card{\n    background-color:#F7F4EF;\n    padding: 4rem 3rem;\n    box-shadow: 4px 4px 10px rgba(0,0,0,0.2);\n    border-radius: 10px;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    flex-direction: column;\n    transition: all 0.2s ease-in-out;\n\n}\n.contact-card:hover{\n    transform: scale(1.05);\n}\n\n.contact-name{\n    color: #167e69 ;\n    font-size: 1.5rem;\n\n}\n\n.contact-detail{\n    color: #4A665A;\n}\n\n.contact-punchline{\n    color: #1A5E63;\n}\n\n\n@media screen and (max-width:480px) {\n    .content{\n        flex-direction: row;\n        \n        \n    }\n\n    .home-content{\n        display: flex;\n        gap: 4rem;\n        align-items: center;\n        flex-direction: column;\n        overflow: hidden;\n        padding: 0 2rem;\n    }\n\n    .burger-logo{\n        width: 12rem;\n    }\n\n    .home-left{\n        width: 100%;\n        height: auto;\n    }\n\n    .home-heading{\n        margin-top: 5rem;\n        font-size: 2.5rem;\n        overflow-wrap: break-word;\n    }\n    .heading-details{\n        font-size: 1.5rem;\n    }\n\n    .home-right{\n        display: flex;\n        width: 100%;\n        height: auto;\n    }\n\n    .items-content{\n        grid-template-columns: repeat(1 , 1fr);\n    }\n    .contact-content{\n        flex-direction: column;\n        gap: 1rem;\n        height: auto;\n        padding: 2rem 0;\n    }\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/images/beef-steak.jpg":
/*!***********************************!*\
  !*** ./src/images/beef-steak.jpg ***!
  \***********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"374a061bb429638c2c20.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/beef-steak.jpg?\n}");

/***/ }),

/***/ "./src/images/burger.jpg":
/*!*******************************!*\
  !*** ./src/images/burger.jpg ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"994b6506b6bd275e8799.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/burger.jpg?\n}");

/***/ }),

/***/ "./src/images/cartoon-burger.svg":
/*!***************************************!*\
  !*** ./src/images/cartoon-burger.svg ***!
  \***************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"6e937a2b87730cd8df66.svg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/cartoon-burger.svg?\n}");

/***/ }),

/***/ "./src/images/cooked-fish.jpg":
/*!************************************!*\
  !*** ./src/images/cooked-fish.jpg ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"fd777d981cd472224a61.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/cooked-fish.jpg?\n}");

/***/ }),

/***/ "./src/images/egg-steak.jpg":
/*!**********************************!*\
  !*** ./src/images/egg-steak.jpg ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"e94c6fc59c68c319c16b.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/egg-steak.jpg?\n}");

/***/ }),

/***/ "./src/images/noodles-eggs.jpg":
/*!*************************************!*\
  !*** ./src/images/noodles-eggs.jpg ***!
  \*************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"d6e3e82ebfdb51e9c290.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/noodles-eggs.jpg?\n}");

/***/ }),

/***/ "./src/images/pizza.jpg":
/*!******************************!*\
  !*** ./src/images/pizza.jpg ***!
  \******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"b786f60eb8fe9b2b7399.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/pizza.jpg?\n}");

/***/ }),

/***/ "./src/images/roasted-chicken.jpg":
/*!****************************************!*\
  !*** ./src/images/roasted-chicken.jpg ***!
  \****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"68a73eb74f701e079be7.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/roasted-chicken.jpg?\n}");

/***/ }),

/***/ "./src/images/sandwhich.jpg":
/*!**********************************!*\
  !*** ./src/images/sandwhich.jpg ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"940a55934a3ec4e48445.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/images/sandwhich.jpg?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _images_beef_steak_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/beef-steak.jpg */ \"./src/images/beef-steak.jpg\");\n/* harmony import */ var _images_burger_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/burger.jpg */ \"./src/images/burger.jpg\");\n/* harmony import */ var _images_cooked_fish_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./images/cooked-fish.jpg */ \"./src/images/cooked-fish.jpg\");\n/* harmony import */ var _images_egg_steak_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./images/egg-steak.jpg */ \"./src/images/egg-steak.jpg\");\n/* harmony import */ var _images_noodles_eggs_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./images/noodles-eggs.jpg */ \"./src/images/noodles-eggs.jpg\");\n/* harmony import */ var _images_pizza_jpg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./images/pizza.jpg */ \"./src/images/pizza.jpg\");\n/* harmony import */ var _images_roasted_chicken_jpg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./images/roasted-chicken.jpg */ \"./src/images/roasted-chicken.jpg\");\n/* harmony import */ var _images_sandwhich_jpg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./images/sandwhich.jpg */ \"./src/images/sandwhich.jpg\");\n/* harmony import */ var _images_cartoon_burger_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./images/cartoon-burger.svg */ \"./src/images/cartoon-burger.svg\");\n\n\n\n\n\n\n\n\n\n\n\n\nconst body = document.querySelector(\"body\");\n\nconst header = document.createElement(\"header\");\nbody.append(header);\nheader.classList.add(\"header\");\n\nconst content = document.createElement(\"div\");\n        content.classList.add(\"content\");\n\n\n\nconst contentBg = document.createElement(\"div\");\ncontentBg.classList.add(\"content-bg\");\nbody.append(contentBg);\ncontentBg.append(content);\n\n\n\nconst [home , menu , contact] = [\"home\" , \"menu\" , \"contact\"].map(cls=>{\n    const btn = document.createElement(\"button\");\n    btn.classList.add(cls);\n    btn.textContent = (cls.toUpperCase());\n    header.append(btn);\n    return btn;\n})\n\n\nconst clearContent = ()=>{\n    content.innerHTML = \"\";\n\n}\n\n\nhome.addEventListener(\"click\",()=>{\nclearContent();\ndisplayHome();\n\n})\n\n\n\nmenu.addEventListener(\"click\",()=>{\n    clearContent();\n    displayMenu();\n    \n})\n\ncontact.addEventListener(\"click\" , ()=>{\n    clearContent();\n    displayContact();\n})\n\nlet myItems = [];\n\nclass Item {\n    constructor(image , title , details , price){\n        this.image = image ;\n        this.title = title ;\n        this.details = details ;\n        this.price = price ;\n    }\n}\n\nclass contactData{\n    constructor(heading , details , punchLine){\n        this.heading = heading;\n        this.details = details;\n        this.punchLine = punchLine;\n\n    }\n}\n\nconst contactLibrary = [];\n\nconst addContact = (...contacts)=>{\n contactLibrary.push(...contacts)\n}\n\nconst addItem = (... items)=>{\n    myItems.push(... items);\n}\n\nconst displayMenu = ()=>{\n\n    const itemsContent = document.createElement(\"div\");\n      itemsContent.classList.add(\"items-content\");\n\n      \n    \n    myItems.forEach((item)=>{\n        \n        \n\n        const itemCard = document.createElement(\"div\");\n        const itemImgWrapper = document.createElement(\"div\");\n        const itemImage = document.createElement(\"img\")\n  \n        itemCard.classList.add(\"item-card\")\n        itemImgWrapper.classList.add(\"item-image-wrapper\");\n        itemImage.classList.add(\"item-image\");\n\n\n        const [itemTitle , itemDetails ,itemPrice] = \n            [\"item-title\" , \"item-details\" , \"item-price\"].map(cls=>{\n            const itemText = document.createElement(\"p\");\n            itemText.classList.add(cls);\n            return itemText;\n        })\n\n        itemImage.src = item.image;\n        itemTitle.textContent  = item.title;\n        itemDetails.textContent = item.details;\n        itemPrice.textContent = item.price;\n\n\n\n        content.append(itemsContent);\n        itemsContent.append(itemCard);\n        itemCard.append(itemImgWrapper , itemTitle , itemDetails , itemPrice);\n        itemImgWrapper.append(itemImage);\n        \n      \n    })\n}\n\nlet beefSteak = new Item (_images_beef_steak_jpg__WEBPACK_IMPORTED_MODULE_1__ , \"Beef Steak\" , \"Grilled to Perfection\" , \"Rs 2900\");\nlet burger  = new Item (_images_burger_jpg__WEBPACK_IMPORTED_MODULE_2__ , \"Burger\" , \"Juicy beef patty\" , \"Rs 1020\" );\nlet cookedFish = new Item (_images_cooked_fish_jpg__WEBPACK_IMPORTED_MODULE_3__ , \"Cooked Fish\" , \"Pan-fried with leamon Juice\" , \"Rs 1500\");\nlet eggSteak = new Item (_images_egg_steak_jpg__WEBPACK_IMPORTED_MODULE_4__ , \"Egg & Steak\" , \"Steak with sunside egg\" , \"Rs 3200\");\nlet noodles = new Item (_images_noodles_eggs_jpg__WEBPACK_IMPORTED_MODULE_5__ , \"Noodles with eggs\" , \"Stir-fried noodles\" , \"Rs 550\");\nlet pizza = new Item (_images_pizza_jpg__WEBPACK_IMPORTED_MODULE_6__ , \"Pizza\" , \"Cheesy pizza with sause\" , \"Rs 2400\");\nlet roastedChicken = new Item (_images_roasted_chicken_jpg__WEBPACK_IMPORTED_MODULE_7__ , \"Roasted Chicken\" , \"Whole Chicken with herbs\" , \"Rs 1600\");\nlet sandwhich = new Item (_images_sandwhich_jpg__WEBPACK_IMPORTED_MODULE_8__ , \"Sandwhich\" , \"Fresh sandwhich with beef \" , \"Rs 490\");\n\n\naddItem(beefSteak , burger , cookedFish , eggSteak , noodles , pizza , roastedChicken , sandwhich);\n\nconst displayHome = ()=>{\n    \n    const [homeContent ,homeLeft , homeRight ] = [\"home-content\" , \"home-left\" ,\"home-right\"].map(cls=>{\n        const div = document.createElement(\"div\");\n        div.classList.add(cls);\n        return div;\n    })\n\n\n\n    const burgerLogo = document.createElement(\"img\");\n    burgerLogo.classList.add(\"burger-logo\");\n    burgerLogo.src = _images_cartoon_burger_svg__WEBPACK_IMPORTED_MODULE_9__;\n\n    burgerLogo.addEventListener(\"click\" , ()=>{\n        clearContent();\n        displayMenu();\n    })\n    \n\n    const homeHeading = document.createElement(\"h1\");\n    const headingDetails = document.createElement(\"p\");\n\n    homeHeading.classList.add(\"home-heading\");\n    headingDetails.classList.add(\"heading-details\");\n\n    homeHeading.innerHTML = \"Savor the flavor.<br> Celebrate the moment.\";\n    headingDetails.innerHTML = \"Fresh ingredients.<br> Bold tastes.<br> Vibrant dishes crafted just for you.\"\n\n    content.append(homeContent);\n    homeContent.append(homeLeft , homeRight);\n    homeLeft.append(homeHeading , headingDetails);\n    homeRight.append( burgerLogo);\n\n}\n\n\nlet phoneData = new contactData(\"Call Us\" , \"(012) 3456-789\" , \"Reservations & Takeaway\");\nlet locationData = new contactData(\"Visit Us\" , \"Peshawar , KPK\" , \"Open for dine-in & takeaway\");\nlet hoursData = new contactData(\"Opening Hours\" , \"12 AM - 12 PM\" , \"Kitchen closes at 11:30 pm\") ;\n\naddContact(phoneData , locationData , hoursData);\n\nconst displayContact  = ()=>{\n\n    const contactContent = document.createElement(\"div\");\n     contactContent.classList.add(\"contact-content\");\n\n    contactLibrary.forEach((contact)=>{\n        const contactCard = document.createElement(\"div\")\n        contactCard.classList.add(\"contact-card\");\n        \n        const contactName = document.createElement(\"h3\");\n         contactName.classList.add(\"contact-name\");\n        \n        const contactDetail = document.createElement(\"p\");\n         contactDetail.classList.add(\"contact-detail\");\n\n        const contactPunchline = document.createElement(\"p\");\n         contactPunchline.classList.add(\"contact-punchline\");\n\n\n        contactName.innerText = contact.heading;\n        contactDetail.innerText = contact.details;\n        contactPunchline.innerText = contact.punchLine;\n\n        contactContent.append(contactCard);\n        contactCard.append(contactName , contactDetail , contactPunchline);\n    })\n    content.append(contactContent);\n    \n\n    \n    \n}\n\ndisplayHome();\n\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;