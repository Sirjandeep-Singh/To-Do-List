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

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `body, :root{\n    margin: 0px;\n}\n\n.bar{\n    background-color: #2f5d8a;\n    height: 48px;\n    display: flex;\n    align-items: center;\n    padding: 2px 40px;\n    justify-content: space-between;\n}\n\n.content{\n    padding: 30px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 20px;\n}\n\n.card{\n    background-color: #f2f2f2;\n    width: 90vw;\n    border-radius: 30px 5px;\n    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);\n    padding: 12px;\n    display: grid;\n    grid-template: 3fr 1fr/ 1fr 1fr;\n    gap: 8px;\n    min-height: 80px ;\n}\n\nbutton {\n    height: 32px;\n    font-size: 16px;\n    width: 120px;\n    border: none;\n    background-color: #25496b;\n    color: white;\n    border-radius: 5px;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);\n    transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n\nbutton:hover {\n    cursor: pointer;\n    transform: translateY(-3px);\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);\n}\n\n.title{\n    grid-area: 1/1/2/2;\n    font-size: 24px;\n    font-weight: 500;\n    white-space: normal;      /* allow wrapping */\n    word-break: break-word;\n    display: flex;\n    flex-wrap: wrap;\n}\n\n.buttons{\n    grid-area: 1/2/2/3;\n    display: flex;\n    justify-content: space-evenly;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 4px;\n\n}\n\n.description{\n    grid-area: 2/1/3/3;\n    color: rgb(107, 107, 107);\n    white-space: normal;      /* allow wrapping */\n    word-break: break-word;\n}\n\n.buttons button{\n    width: 40px;\n    height: 40px;\n    font-size: 20px;\n    border-radius: 50%;\n}\n\n.projectTitle{\n    font-size: 30px;\n    font-weight: 600;\n    color: white;\n    margin: 0px;\n    padding: 0px;\n    position: fixed;\n    left: 50%;\n    transform: translateX(-50%) translateY(-50%);\n    top: 24px;\n}\n\nform{\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: space-between;\n    gap: 4px;\n    min-width: 300px;\n}\n\nlabel{\n    font-size: 16px;\n}\n\ninput{\n    height: 20px;\n    width: 100%;\n    font-size: 15px;\n}\n\ninput,textarea{\n    margin-bottom: 15px;\n}\n\ntextarea{\n    width: 100%;\n    font-size: 15px;\n}\n\nform > button{\n    margin-bottom: 15px;\n}\n\n::backdrop{\n    backdrop-filter: blur(2px);\n}\n\ninput:user-invalid{\n    border: solid 2px red;\n}\n\n.dates{\n    color: rgb(107, 107, 107);\n    font-size: 18px;\n    display: inline;\n    padding: 10px ;\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://to-do-list/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://to-do-list/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://to-do-list/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/GoToHome.js":
/*!*************************!*\
  !*** ./src/GoToHome.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _buildProjectDOM__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./buildProjectDOM */ \"./src/buildProjectDOM.js\");\n\nconst GoToHome = function(MyProjectContainer,state){\n    const contentDiv = document.getElementById('content');\n    contentDiv.innerHTML = \"\";\n    (0,_buildProjectDOM__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(MyProjectContainer, state);\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (GoToHome);\n\n//# sourceURL=webpack://to-do-list/./src/GoToHome.js?\n}");

/***/ }),

/***/ "./src/addItemDOM.js":
/*!***************************!*\
  !*** ./src/addItemDOM.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst addItemDOM = function(item){\n    let ItemName = item.title;\n    let ItemDescription = item.description;\n    let uniqueID = item.uniqueID;\n    //parent content Div\n    let contentDiv = document.getElementById('content');\n    //create cardDiv\n    let cardDiv = document.createElement('div');\n    cardDiv.classList.add('card');\n    //create titleDiv\n    let titleDiv = document.createElement('div');\n    titleDiv.classList.add('title');\n    titleDiv.textContent = ItemName;\n    //create date Div\n    let dateDiv = document.createElement('div');\n    dateDiv.classList.add('dates');\n    if(item.startDate != null && item.endDate != null){\n        dateDiv.textContent = `Start Date: ${item.startDate}| End Date: ${item.endDate}`;\n    }else if(item.endDate != null){\n        dateDiv.textContent = `Start Date: -| End Date: ${item.endDate}`;\n    }else if(item.startDate != null){\n        dateDiv.textContent = `Start Date: ${item.startDate}| End Date: -`;\n    }\n    //create buttondiv\n    let buttonDiv = document.createElement('div');\n    buttonDiv.classList.add('buttons');\n    //create buttons and add to button div\n    //Up\n    let up = document.createElement('button');\n    up.textContent = String.fromCodePoint(11014);\n    up.classList.add(\"up\");\n    //down\n    let down = document.createElement('button');\n    down.textContent = String.fromCodePoint(11015);\n    down.classList.add(\"down\");\n    //remove\n    let remove = document.createElement('button');\n    remove.textContent = String.fromCodePoint(10006);\n    remove.classList.add(\"remove\");\n    //append to button class\n    buttonDiv.appendChild(up);\n    buttonDiv.appendChild(down);\n    buttonDiv.appendChild(remove);\n    //create description div\n    let descDiv = document.createElement('div');\n    descDiv.classList.add('description');\n    descDiv.textContent = ItemDescription;\n    //assign uniqueID\n    cardDiv.id = uniqueID;\n    //create structure\n    contentDiv.appendChild(cardDiv);\n    cardDiv.appendChild(titleDiv);\n    cardDiv.appendChild(buttonDiv);\n    cardDiv.appendChild(descDiv);\n    titleDiv.append(dateDiv);\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (addItemDOM);\n\n//# sourceURL=webpack://to-do-list/./src/addItemDOM.js?\n}");

/***/ }),

/***/ "./src/addProjectDOM.js":
/*!******************************!*\
  !*** ./src/addProjectDOM.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst addProjectDOM = function(Project){\n    let ProjectName = Project.title;\n    let ProjectDescription = Project.description;\n    let uniqueID = Project.uniqueID\n    //parent content Div\n    let contentDiv = document.getElementById('content');\n    //create cardDiv\n    let cardDiv = document.createElement('div');\n    cardDiv.classList.add('card');\n    //create titleDiv\n    let titleDiv = document.createElement('div');\n    titleDiv.classList.add('title');\n    titleDiv.textContent = ProjectName;\n    //create buttondiv\n    let buttonDiv = document.createElement('div');\n    buttonDiv.classList.add('buttons');\n    //create buttons and add to button div\n    //Up\n    let up = document.createElement('button');\n    up.textContent = String.fromCodePoint(11014);\n    up.classList.add(\"up\");\n    //down\n    let down = document.createElement('button');\n    down.textContent = String.fromCodePoint(11015);\n    down.classList.add(\"down\");\n    //go\n    let go = document.createElement('button');\n    go.textContent = String.fromCodePoint(10145);\n    go.classList.add(\"go\");\n    //remove\n    let remove = document.createElement('button');\n    remove.textContent = String.fromCodePoint(10006);\n    remove.classList.add(\"remove\");\n    //append to button class\n    buttonDiv.appendChild(up);\n    buttonDiv.appendChild(down);\n    buttonDiv.appendChild(go);\n    buttonDiv.appendChild(remove);\n    //create description div\n    let descDiv = document.createElement('div');\n    descDiv.classList.add('description');\n    descDiv.textContent = ProjectDescription;\n    //assign uniqueID\n    cardDiv.id = uniqueID;\n    //create structure\n    contentDiv.appendChild(cardDiv);\n    cardDiv.appendChild(titleDiv);\n    cardDiv.appendChild(buttonDiv);\n    cardDiv.appendChild(descDiv);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (addProjectDOM);\n\n//# sourceURL=webpack://to-do-list/./src/addProjectDOM.js?\n}");

/***/ }),

/***/ "./src/addeventlistener.js":
/*!*********************************!*\
  !*** ./src/addeventlistener.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _buildItemDOM__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./buildItemDOM */ \"./src/buildItemDOM.js\");\n/* harmony import */ var _buildProjectDOM__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./buildProjectDOM */ \"./src/buildProjectDOM.js\");\n/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./storage */ \"./src/storage.js\");\n\n\n\n\nconst addcardEventListener = function(uqid, MyProjectContainer,state){\n    let card = document.getElementById(uqid);\n    let contentDiv = document.getElementById('content');\n    //add event listener\n    card.addEventListener('click', (e) => {\n        //check for valid button click \n        const buttonParent = e.target.closest('.buttons');\n        if(!buttonParent) return; // click outside buttons div\n        \n        //logic for all options\n        \n        //1.go\n        if(e.target.classList.contains('go')){\n            //CHANGE DOM\n            let contentDiv = document.getElementById('content');\n            contentDiv.innerHTML = \"\";\n            MyProjectContainer.trackInUse = MyProjectContainer.ProjectListArray\n            .findIndex(project => project.uniqueID === card.id);\n            //BUILD NEW DOM\n            (0,_buildItemDOM__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(MyProjectContainer, MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse],state);\n        }\n\n        //2.remove\n        if(e.target.classList.contains('remove')){\n            //DOM REMOVE\n            card.remove();\n\n            if(MyProjectContainer.trackInUse < 0){\n                let index = MyProjectContainer.ProjectListArray.findIndex(project => project.uniqueID == uqid);\n                //removing project using splice\n                MyProjectContainer.ProjectListArray.splice(index,1);\n            }else{\n                let index = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray.findIndex(item => item.uniqueID == uqid);\n                //removing item using splice\n                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].\n                itemListArray.splice(index,1);  \n            }\n\n            (0,_storage__WEBPACK_IMPORTED_MODULE_2__.saveContainer)(MyProjectContainer);\n        }\n        \n        //3.Priority Up\n        if(e.target.classList.contains('up')){\n            if(MyProjectContainer.trackInUse < 0){\n                let index = MyProjectContainer.ProjectListArray.findIndex(project => project.uniqueID == uqid);\n                //swapping projects\n                if(index > 0 ){\n                let temp = MyProjectContainer.ProjectListArray[index];\n                MyProjectContainer.ProjectListArray[index] = MyProjectContainer.ProjectListArray[index - 1];\n                MyProjectContainer.ProjectListArray[index - 1] = temp;\n                (0,_storage__WEBPACK_IMPORTED_MODULE_2__.saveContainer)(MyProjectContainer);\n                contentDiv.innerHTML = \"\";\n                (0,_buildProjectDOM__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(MyProjectContainer, state);\n                }\n                }else{\n                let index = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray.findIndex(item => item.uniqueID == uqid);\n                //swapping items \n                if(index > 0 ){\n                let temp = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index];\n                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index] = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index - 1];;\n                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index - 1] = temp;\n                (0,_storage__WEBPACK_IMPORTED_MODULE_2__.saveContainer)(MyProjectContainer);\n                contentDiv.innerHTML = \"\";\n                (0,_buildItemDOM__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(MyProjectContainer, MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse],state);\n                }\n            }\n        }\n\n        //4.Priority Down\n        if(e.target.classList.contains('down')){\n            if(MyProjectContainer.trackInUse < 0){\n                let index = MyProjectContainer.ProjectListArray.findIndex(project => project.uniqueID == uqid);\n                //swapping projects\n                if(index < MyProjectContainer.ProjectListArray.length - 1){\n                let temp = MyProjectContainer.ProjectListArray[index];\n                MyProjectContainer.ProjectListArray[index] = MyProjectContainer.ProjectListArray[index + 1];\n                MyProjectContainer.ProjectListArray[index + 1] = temp;\n                (0,_storage__WEBPACK_IMPORTED_MODULE_2__.saveContainer)(MyProjectContainer);\n                contentDiv.innerHTML = \"\";\n                (0,_buildProjectDOM__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(MyProjectContainer, state);\n                }\n                }else{\n                let index = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray.findIndex(item => item.uniqueID == uqid);\n                //swapping items \n                if(index < MyProjectContainer\n                    .ProjectListArray[MyProjectContainer.trackInUse]\n                    .itemListArray.length - 1 ){\n                let temp = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index];\n                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index] = MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index + 1];;\n                MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].itemListArray[index + 1] = temp;\n                (0,_storage__WEBPACK_IMPORTED_MODULE_2__.saveContainer)(MyProjectContainer);\n                contentDiv.innerHTML = \"\";\n                (0,_buildItemDOM__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(MyProjectContainer, MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse],state);\n                }\n            }\n        }\n\n    });\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (addcardEventListener);\n\n//# sourceURL=webpack://to-do-list/./src/addeventlistener.js?\n}");

/***/ }),

/***/ "./src/buildItemDOM.js":
/*!*****************************!*\
  !*** ./src/buildItemDOM.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _addItemDOM__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./addItemDOM */ \"./src/addItemDOM.js\");\n/* harmony import */ var _addeventlistener__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./addeventlistener */ \"./src/addeventlistener.js\");\n\n\n\nconst buildItemDOM = function(MyProjectContainer, project, state){\n    //enter the title of project into the content div\n    const contentDiv = document.getElementById('content');\n    let projectTitleDiv = document.createElement('div');\n    projectTitleDiv.classList.add('projectTitle');\n    projectTitleDiv.textContent = `Project Name: ${project.title}`;\n    contentDiv.appendChild(projectTitleDiv);\n    state.value = \"projectItem\";\n    for(let item of project.itemListArray){\n        (0,_addItemDOM__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(item);\n        (0,_addeventlistener__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(item.uniqueID,MyProjectContainer,state);\n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (buildItemDOM);\n\n//# sourceURL=webpack://to-do-list/./src/buildItemDOM.js?\n}");

/***/ }),

/***/ "./src/buildProjectDOM.js":
/*!********************************!*\
  !*** ./src/buildProjectDOM.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _addeventlistener__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./addeventlistener */ \"./src/addeventlistener.js\");\n/* harmony import */ var _addProjectDOM__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./addProjectDOM */ \"./src/addProjectDOM.js\");\n\n\nconst buildProjectDOM = function(MyProjectContainer,state){\n    state.value = \"home\";\n    for(let project of MyProjectContainer.ProjectListArray){\n        (0,_addProjectDOM__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(project);\n        (0,_addeventlistener__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(project.uniqueID, MyProjectContainer, state);\n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (buildProjectDOM);\n\n//# sourceURL=webpack://to-do-list/./src/buildProjectDOM.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _addProjectDOM__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./addProjectDOM */ \"./src/addProjectDOM.js\");\n/* harmony import */ var _projectContainer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./projectContainer */ \"./src/projectContainer.js\");\n/* harmony import */ var _addeventlistener__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./addeventlistener */ \"./src/addeventlistener.js\");\n/* harmony import */ var _addItemDOM__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./addItemDOM */ \"./src/addItemDOM.js\");\n/* harmony import */ var _GoToHome__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./GoToHome */ \"./src/GoToHome.js\");\n/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./storage */ \"./src/storage.js\");\n/* harmony import */ var _buildProjectDOM__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./buildProjectDOM */ \"./src/buildProjectDOM.js\");\n\n\n\n\n\n\n\n\n\nconst Flow = function(){\n    //Project Container and Current State of webpage\n    let MyProjectContainer = new _projectContainer__WEBPACK_IMPORTED_MODULE_2__[\"default\"]();\n    let state = new String();\n    state.value = \"home\"\n    //Load container\n    ;(0,_storage__WEBPACK_IMPORTED_MODULE_6__.loadContainer)(MyProjectContainer);\n    //load DOM If container is loaded\n    if(MyProjectContainer.ProjectListArray.length > 0){\n        (0,_buildProjectDOM__WEBPACK_IMPORTED_MODULE_7__[\"default\"])(MyProjectContainer, state);\n    }\n    //AddProject modal dialog\n    let projectDialog = document.getElementById('createProject');\n    let itemDialog = document.getElementById('createItem');\n    \n    //Addition Button and its event listener\n    const add = document.getElementById('add');\n    \n    add.addEventListener('click', () => {\n        if(state.value == \"home\"){\n            projectDialog.showModal();\n        }else if(state.value == \"projectItem\"){\n            itemDialog.showModal();\n        }\n    });\n\n\n    //Submit Project Button and its event listener\n    const submitProject = document.getElementById('submitProject');\n    const closeProject = document.getElementById('closeProject');\n    const submitItem = document.getElementById('submitItem');\n    const closeItem = document.getElementById('closeItem');\n\n    //Projectdialog Event Listeners \n    closeProject.addEventListener('click', (e) => {\n        //close form\n        projectDialog.close();\n        //get fields from form\n        const title = document.getElementById('titleProject');\n        const description = document.getElementById('descriptionProject');\n\n        //reset them\n        title.value = \"\";\n        description.value = \"\";\n\n    });\n\n    submitProject.addEventListener('click', (e) => {\n        //prevent default form behaviour\n        e.preventDefault();\n        \n        //get fields from form\n        const title = document.getElementById('titleProject');\n        const description = document.getElementById('descriptionProject');\n\n        //check validity\n        if(title.value.trim() === \"\"){\n            title.value = \"\";\n            title.reportValidity();\n            return;\n        }\n\n        //if valid execute\n        MyProjectContainer.addProject(\n            title.value, \n            description?.value || null\n        );\n\n        projectDialog.close();\n\n        (0,_addProjectDOM__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(MyProjectContainer.ProjectListArray[\n                        MyProjectContainer.ProjectListArray.length - 1]);\n        \n        //add event listener to card\n        (0,_addeventlistener__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(MyProjectContainer.ProjectListArray[\n                        MyProjectContainer.ProjectListArray.length - 1].uniqueID, \n                        MyProjectContainer,state);\n\n        //reset form\n        title.value = \"\";\n        description.value = \"\";\n        (0,_storage__WEBPACK_IMPORTED_MODULE_6__.saveContainer)(MyProjectContainer);\n    }); \n\n    //Item Event Listeners\n    closeItem.addEventListener('click', (e) => {\n        //close form\n        itemDialog.close();\n\n        //get fields from form\n        const title = document.getElementById('titleItem');\n        const description = document.getElementById('descriptionItem');\n        const startDate = document.getElementById('startDate');\n        const endDate = document.getElementById('endDate');\n\n        //reset them\n        title.value = \"\";\n        description.value = \"\";\n        startDate.value = \"\";\n        endDate.value = \"\";\n\n    });\n\n    submitItem.addEventListener('click', (e) => {\n        //prevent default form behaviour\n        e.preventDefault();\n        \n        //get fields from form\n        const title = document.getElementById('titleItem');\n        const description = document.getElementById('descriptionItem');\n        const startDate = document.getElementById('startDate');\n        const endDate = document.getElementById('endDate');\n\n        //check validity\n        if(title.value.trim() === \"\"){\n            title.value = \"\";\n            title.reportValidity();\n            return;\n        }\n\n        //if valid execute\n        MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse].addItem(\n            title.value, \n            description?.value || null,\n            startDate?.value || null,\n            endDate?.value || null\n        );\n\n        itemDialog.close();\n\n        (0,_addItemDOM__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(MyProjectContainer.ProjectListArray[\n                        MyProjectContainer.trackInUse].itemListArray\n                        [MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse]\n                        .itemListArray.length - 1]);\n\n        //add event listener to card\n        (0,_addeventlistener__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(MyProjectContainer.ProjectListArray[\n                        MyProjectContainer.trackInUse].itemListArray\n                        [MyProjectContainer.ProjectListArray[MyProjectContainer.trackInUse]\n                        .itemListArray.length - 1].uniqueID, \n                        MyProjectContainer, state);\n\n        //reset form\n        title.value = \"\";\n        description.value = \"\";\n        startDate.value = \"\";\n        endDate.value = \"\";\n        (0,_storage__WEBPACK_IMPORTED_MODULE_6__.saveContainer)(MyProjectContainer);\n    });\n\n    //Home Button and its event listener\n    const home = document.getElementById('home');\n\n    home.addEventListener('click', ()=> {\n        if(state != \"home\"){\n            MyProjectContainer.trackInUse = -1;\n            (0,_GoToHome__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(MyProjectContainer,state);\n        }\n    })\n\n}();\n\n//# sourceURL=webpack://to-do-list/./src/index.js?\n}");

/***/ }),

/***/ "./src/item.js":
/*!*********************!*\
  !*** ./src/item.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nclass Item{\n    constructor(title,description,start,end){\n        this.uniqueID = this.uqid = crypto.randomUUID();\n        this.title = title;\n        this.description = description;\n        this.startDate = start;\n        this.endDate = end;\n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Item);\n\n//# sourceURL=webpack://to-do-list/./src/item.js?\n}");

/***/ }),

/***/ "./src/project.js":
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item */ \"./src/item.js\");\n\n\n\nclass Project{\n    itemListArray = [];\n    constructor(title,description){\n        this.title = title;\n        this.uniqueID = crypto.randomUUID();\n        this.description = description;\n    }\n\n    addItem(title,description = null,start = null,end = null){\n        let newitem = new _item__WEBPACK_IMPORTED_MODULE_1__[\"default\"](title, description, start, end);\n        this.itemListArray.push(newitem);\n    }\n\n    removeItem(uqid){\n        this.itemListArray = this.itemListArray.filter(item => item.uniqueID !== uqid);\n    }\n\n    changePriorityUp(uqid){\n        let index = this.itemListArray.findIndex(item => item.uniqueID === uqid);\n        if(index == -1) return;\n        let temp = this.itemListArray[index];\n        this.itemListArray[index] = this.itemListArray[index - 1];\n        this.itemListArray[index - 1] = temp;\n    }\n\n    changePriorityDown(uqid){\n        let index = this.itemListArray.findIndex(item => item.uniqueID === uqid);\n        if(index == -1) return;\n        let temp = this.itemListArray[index];\n        this.itemListArray[index] = this.itemListArray[index + 1];\n        this.itemListArray[index + 1] = temp;    \n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Project);\n\n//# sourceURL=webpack://to-do-list/./src/project.js?\n}");

/***/ }),

/***/ "./src/projectContainer.js":
/*!*********************************!*\
  !*** ./src/projectContainer.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _project__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project */ \"./src/project.js\");\n\nclass ProjectContainer {\n    ProjectListArray;\n    trackInUse;\n    \n    constructor(){\n        this.trackInUse = -1;\n        this.ProjectListArray = [];\n    }\n    \n    addProject(title,description = null){\n        let newProject = new _project__WEBPACK_IMPORTED_MODULE_0__[\"default\"](title, description);\n        this.ProjectListArray.push(newProject);\n    }\n\n    removeProject(uqid){\n        this.ProjectListArray = this.ProjectListArray.filter(project => project.uniqueID !== uqid);\n    }\n};\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ProjectContainer);\n\n//# sourceURL=webpack://to-do-list/./src/projectContainer.js?\n}");

/***/ }),

/***/ "./src/storage.js":
/*!************************!*\
  !*** ./src/storage.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadContainer: () => (/* binding */ loadContainer),\n/* harmony export */   saveContainer: () => (/* binding */ saveContainer)\n/* harmony export */ });\nconst saveContainer = function(container){\n    localStorage.setItem(\"MyProjectContainer\", JSON.stringify(container));\n}\n\nconst loadContainer = function(container){\n    let stored = localStorage.getItem(\"MyProjectContainer\");\n    if(stored){\n        let parsed = JSON.parse(stored);\n        container.ProjectListArray = parsed.ProjectListArray || [];\n    }\n}\n\n\n\n//# sourceURL=webpack://to-do-list/./src/storage.js?\n}");

/***/ }),

/***/ "./src/styles.css":
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://to-do-list/./src/styles.css?\n}");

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