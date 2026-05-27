export class DataStorage {
    constructor(max) {
        this.max = max;
        this.list = [];
    }

    add(word, trans) {
        this.list.push({ word: word, translation: trans });
        if (this.list.length > this.max) {
            this.list.shift();
        }
    }

    getAll() {
        return this.list;
    }

    clear() {
        this.list = [];
    }

    getSorted() {
        var copy = [];
        for (var i = 0; i < this.list.length; i++) {
            copy.push(this.list[i]);
        }
        copy.sort(function(a, b) {
            if (a.word < b.word) return -1;
            if (a.word > b.word) return 1;
            return 0;
        });
        return copy;
    }
}