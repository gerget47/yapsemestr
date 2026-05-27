export class HistoryExport {
    constructor(storage) {
        this.storage = storage;
    }

    toCsv(sortFlag) {
        var data;
        if (sortFlag) {
            data = this.storage.getSorted();
        } else {
            data = this.storage.getAll();
        }
        
        var content = 'Слово,Перевод\n';
        for (var i = 0; i < data.length; i++) {
            content += data[i].word + ',' + data[i].translation + '\n';
        }
        
        var blob = new Blob([content], {type: 'text/csv'});
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'history.csv';
        link.click();
    }
}