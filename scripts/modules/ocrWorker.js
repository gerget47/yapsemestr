import { ApiClient } from '../core/apiClient.js';
import { TableManager } from '../core/uiManager.js';

export class OcrWorker {
    constructor(ui) {
        this.ui = ui;
        this.api = new ApiClient();
    }

    async process(url, lang) {
        if (!url) {
            this.ui.showMessage('Введите ссылку');
            return;
        }
        this.ui.showMessage('Распознавание...');
        try {
            var text = await this.api.recognize(url, lang, 'PNG');
            this.ui.showMessage('Результат: ' + text);
        } catch(e) {
            this.ui.showMessage('Ошибка');
        }
    }
}