import { ApiClient } from '../core/apiClient.js';
import { DataStorage } from '../core/dataStorage.js';
import { TableManager } from '../core/uiManager.js';

export class WordHandler {
    constructor(storage, ui) {
        this.storage = storage;
        this.ui = ui;
        this.api = new ApiClient();
        this.working = false;
    }

    async translateOne(word, pair) {
        if (!word || this.working) return;
        this.working = true;
        try {
            var res = await this.api.translate(word, pair);
            this.storage.add(word, res);
            this.ui.render(this.storage.getAll());
        } catch(e) {
            alert(e);
        }
        this.working = false;
    }

    refresh() {
        this.ui.render(this.storage.getAll());
    }
}