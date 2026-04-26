const express = require("express")

function add(a, b){
    return a + b;

}

function substract(a, b){
return a - b;
}

module.exports = {add, substract}