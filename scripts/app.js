import { DataStorage } from './core/dataStorage.js';
import { TableManager } from './core/uiManager.js';
import { WordHandler } from './modules/wordHandler.js';
import { OcrWorker } from './modules/ocrWorker.js';
import { DrawPad } from './modules/drawPad.js';
import { HistoryExport } from './modules/historyManager.js';

var myStorage = new DataStorage(5);
var myTable = new TableManager('historyTableBody');
var translator = new WordHandler(myStorage, myTable);
var ocr = new OcrWorker(myTable);
var drawer = new DrawPad('drawCanvas');
var exporter = new HistoryExport(myStorage);

var welcomeBlock = document.getElementById('welcomeBlock');
var mainBlock = document.getElementById('mainBlock');
var enterBtn = document.getElementById('enterButton');
var userNameField = document.getElementById('userNameField');
var userNameSpan = document.getElementById('userNameSpan');

enterBtn.onclick = function() {
    var name = userNameField.value;
    if (name) {
        userNameSpan.innerHTML = name;
        welcomeBlock.style.display = 'none';
        mainBlock.style.display = 'block';
    } else {
        alert('Введите имя');
    }
};

var translateBtn = document.getElementById('translateWordBtn');
var wordField = document.getElementById('wordField');
var langSelect = document.getElementById('langSelectBox');

translateBtn.onclick = function() {
    var word = wordField.value;
    if (word) {
        translator.translateOne(word, langSelect.value);
        wordField.value = '';
    } else {
        alert('Введите слово');
    }
};

var ocrBtn = document.getElementById('recognizeBtn');
var imageUrl = document.getElementById('imageUrlField');
var ocrLang = document.getElementById('ocrLangBox');

ocrBtn.onclick = function() {
    ocr.process(imageUrl.value, ocrLang.value);
};

var exportBtn = document.getElementById('exportCsvBtn');
var clearBtn = document.getElementById('clearHistoryBtn');
var sortBox = document.getElementById('sortCheckBox');

exportBtn.onclick = function() {
    exporter.toCsv(sortBox.checked);
};

clearBtn.onclick = function() {
    myStorage.clear();
    translator.refresh();
};

sortBox.onclick = function() {
    if (sortBox.checked) {
        myTable.render(myStorage.getSorted());
    } else {
        myTable.render(myStorage.getAll());
    }
};

var saveCanvas = document.getElementById('saveCanvasBtn');
var clearCanvas = document.getElementById('clearCanvasBtn');

saveCanvas.onclick = function() {
    var link = document.createElement('a');
    link.download = 'draw.png';
    link.href = drawer.getImage();
    link.click();
};

clearCanvas.onclick = function() {
    drawer.clear();
};

translator.refresh();