"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.showAttacks = exports.orderByProps = void 0;
var orderByProps = exports.orderByProps = function orderByProps(obj, arr) {
  var array = [];
  var arrProps = [];
  for (var prop in obj) {
    var object = {};
    object.key = prop;
    object.value = obj[prop];
    array.push(object);
  }
  array.sort(function (a, b) {
    var keyA = a.key.toLowerCase();
    var keyB = b.key.toLowerCase();
    if (keyA < keyB) {
      return -1;
    }
    if (keyA > keyB) {
      return 1;
    } else {
      return 0;
    }
  });
  var _loop = function _loop(i) {
    var keyFind = array.find(function (item) {
      return item.key === arr[i];
    });
    var index = array.findIndex(function (item) {
      return item.key === arr[i];
    });
    array.splice(index, 1);
    arrProps.push(keyFind);
  };
  for (var i = 0; i < arr.length; i++) {
    _loop(i);
  }
  var propsArr = arrProps.concat(array);
  return propsArr;
};
var showAttacks = exports.showAttacks = function showAttacks(_ref) {
  var special = _ref.special;
  return special.map(function (item) {
    var id = item.id,
      name = item.name,
      icon = item.icon,
      _item$description = item.description,
      description = _item$description === void 0 ? 'Описание недоступно' : _item$description;
    return {
      id: id,
      name: name,
      icon: icon,
      description: description
    };
  });
};