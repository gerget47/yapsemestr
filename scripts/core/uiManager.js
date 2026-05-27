export class TableManager {
    constructor(bodyId) {
        this.body = document.getElementById(bodyId);
    }

    render(data) {
        this.body.innerHTML = '';
        for (var i = 0; i < data.length; i++) {
            var row = this.body.insertRow();
            var cell1 = row.insertCell(0);
            var cell2 = row.insertCell(1);
            cell1.innerHTML = data[i].word;
            cell2.innerHTML = data[i].translation;
        }
    }

    showMessage(text) {
        var div = document.getElementById('ocrResultBlock');
        if (div) div.innerHTML = text;
    }
}