export class ApiClient {
    constructor() {
        this.transApi = 'https://api.mymemory.translated.net/get';
        this.ocrApi = 'https://api.ocr.space/parse/imageurl';
        this.ocrKey = 'K81078606588957';
    }

    async translate(word, pair) {
        var url = this.transApi + '?q=' + encodeURIComponent(word) + '&langpair=' + pair;
        var response = await fetch(url);
        var data = await response.json();
        return data.responseData.translatedText;
    }

    async recognize(url, lang, type) {
        var fullUrl = this.ocrApi + '?apikey=' + this.ocrKey + '&url=' + encodeURIComponent(url) + '&language=' + lang + '&filetype=' + type;
        var response = await fetch(fullUrl);
        var data = await response.json();
        if (data.ParsedResults && data.ParsedResults[0]) {
            return data.ParsedResults[0].ParsedText;
        }
        return 'Ошибка';
    }
}