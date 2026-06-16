"use strict";
var SweetMeSoft;
(function (SweetMeSoft) {
    /**
     * Helper to perform fetch requests that mimic jQuery.ajax behavior
     */
    async function doFetch(url, method, options, isBlob = false) {
        let finalUrl = url;
        let body = undefined;
        const headers = {
            'timezone': Intl.DateTimeFormat().resolvedOptions().timeZone,
            'Accept-Language': options.lang || 'en-US'
        };
        if (options.jwt && options.jwt !== '') {
            headers['Authorization'] = 'Bearer ' + options.jwt;
        }
        if (method === 'GET') {
            if (options.data) {
                const qs = typeof options.data === 'string' ? options.data : new URLSearchParams(options.data).toString();
                if (qs) {
                    finalUrl += (finalUrl.indexOf('?') === -1 ? '?' : '&') + qs;
                }
            }
        }
        else {
            if (options.data !== undefined && options.data !== null) {
                if (options.data instanceof FormData) {
                    body = options.data;
                }
                else if (typeof options.data === 'string') {
                    body = options.data;
                    if (options.contentType) {
                        headers['Content-Type'] = options.contentType;
                    }
                }
                else if (typeof options.data === 'object') {
                    if (options.contentType === 'application/json') {
                        headers['Content-Type'] = 'application/json';
                        body = JSON.stringify(options.data);
                    }
                    else {
                        headers['Content-Type'] = options.contentType || 'application/x-www-form-urlencoded';
                        body = new URLSearchParams(options.data).toString();
                    }
                }
            }
        }
        try {
            const response = await fetch(finalUrl, {
                method,
                headers,
                body
            });
            if (!response.ok) {
                let responseJSON = undefined;
                let responseText = '';
                try {
                    responseText = await response.text();
                    responseJSON = JSON.parse(responseText);
                }
                catch (e) {
                    // Response is not JSON
                }
                throw {
                    status: response.status,
                    responseText,
                    responseJSON
                };
            }
            if (isBlob) {
                return await response.blob();
            }
            const contentTypeHeader = response.headers.get('content-type');
            if (contentTypeHeader && contentTypeHeader.includes('application/json')) {
                return await response.json();
            }
            else {
                const text = await response.text();
                try {
                    return JSON.parse(text);
                }
                catch (e) {
                    return text;
                }
            }
        }
        catch (err) {
            if (err && typeof err.status === 'number') {
                throw err;
            }
            throw {
                status: 0,
                responseText: err.message || String(err),
                responseJSON: undefined
            };
        }
    }
    /**
     * Populates select/dropdown elements with options fetched from a URL
     */
    async function getOptions(options) {
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsSelect));
        let extraText = '';
        return get({
            url: options.url,
            data: options.data,
            showSuccess: false,
            contentType: options.contentType,
            jwt: options.jwt,
            lang: options.lang,
            successCallback: data => {
                for (let dropDownParam of options.dropDowns) {
                    const dropDown = SweetMeSoft.getElement(dropDownParam);
                    if (!dropDown)
                        continue;
                    let firstText = options.firstText;
                    let closeOnSelect = false;
                    let allowClear = false;
                    if (options.enable) {
                        dropDown.removeAttribute('disabled');
                    }
                    dropDown.innerHTML = '';
                    if (dropDown.getAttribute('multiple') === null) {
                        dropDown.insertAdjacentHTML('beforeend', '<option value="" disabled selected>' + firstText + '</option>');
                        closeOnSelect = true;
                    }
                    else {
                        dropDown.insertAdjacentHTML('beforeend', '<option value="" disabled>' + firstText + '</option>');
                        allowClear = true;
                    }
                    const dataItems = Array.isArray(data) ? data : (data ? Object.entries(data).map(([key, val]) => val) : []);
                    dataItems.forEach((val) => {
                        extraText = '';
                        if (val != null) {
                            if (!options.extraOption.isNullOrEmpty()) {
                                extraText += ' data-' + options.extraOption + '="' + val[options.extraOption] + '"';
                            }
                            if (!options.extraOption2.isNullOrEmpty()) {
                                extraText += ' data-' + options.extraOption2 + '="' + val[options.extraOption2] + '"';
                            }
                            if (!options.extraOption3.isNullOrEmpty()) {
                                extraText += ' data-' + options.extraOption3 + '="' + val[options.extraOption3] + '"';
                            }
                            if (!options.subTextOption.isNullOrEmpty() && val[options.subTextOption] != null) {
                                extraText += ' data-subtext="' + val[options.subTextOption].toString().slice(0, options.limitSubTextOption) + '"';
                            }
                        }
                        if (val != null && options.text == '') {
                            dropDown.insertAdjacentHTML('beforeend', '<option value="' + val + '"' + extraText + '>' + val + '</option>');
                        }
                        else {
                            if (val != null && options.text != undefined) {
                                const route = options.text.split('.');
                                let text = '';
                                let copy = val;
                                for (let item of route) {
                                    text = copy ? copy[item] : '';
                                    copy = copy ? copy[item] : undefined;
                                }
                                let smallText = '';
                                if (!options.subTextOption.isNullOrEmpty() && val[options.subTextOption] != null) {
                                    smallText = '<small class=\'text-muted\'>' + val[options.subTextOption].toString().slice(0, options.limitSubTextOption) + '</small>';
                                }
                                let flag = options.isCountries ? 'data-content="<img src=\'https://flagsapi.com/' + val.code + '/flat/24.png\' style=\'margin-right: .7rem;\'>' + text + " " + smallText + ' "' : '';
                                dropDown.insertAdjacentHTML('beforeend', '<option ' + flag + ' value="' + val[options.internal] + '"' + extraText + '>' + text + '</option>');
                            }
                        }
                    });
                    const setSelectValue = (value) => {
                        if (Array.isArray(value)) {
                            Array.from(dropDown.options).forEach(opt => {
                                opt.selected = value.map(v => String(v)).includes(opt.value);
                            });
                        }
                        else {
                            dropDown.value = value != null ? String(value) : '';
                        }
                    };
                    if (options.urlValues != undefined && options.urlValues !== '') {
                        get({
                            url: options.urlValues,
                            showSuccess: false,
                            successCallback: response => {
                                const array = [];
                                if (response != null) {
                                    for (let i = 0; i < response.length; i++) {
                                        array.push(response[i]['id']);
                                    }
                                }
                                setSelectValue(array);
                                if (typeof jQuery !== 'undefined') {
                                    jQuery(dropDown).initializeSelect();
                                }
                            }
                        });
                    }
                    else {
                        if (options.value != null && options.value !== 0 && options.value !== '') {
                            setSelectValue(options.value);
                        }
                        else {
                            if (dataItems.length === 1 && options.autoSelect) {
                                const uniqueOptionOpt = Array.from(dropDown.options).find(opt => !opt.disabled);
                                const uniqueOption = uniqueOptionOpt ? uniqueOptionOpt.value : '';
                                setSelectValue(uniqueOption);
                                dropDown.dispatchEvent(new Event('change', { bubbles: true }));
                            }
                        }
                        if (options.value != null && options.value !== 0 && options.value !== '') {
                            setSelectValue(options.value);
                        }
                    }
                    if (typeof jQuery !== 'undefined') {
                        jQuery(dropDown).initializeSelect();
                    }
                }
                if (options.callback != undefined) {
                    options.callback(data);
                }
            }
        });
    }
    SweetMeSoft.getOptions = getOptions;
    /**
     * Perform GET request
     */
    async function get(options) {
        SweetMeSoft.on();
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsRequest));
        return doFetch(options.url, 'GET', options)
            .then((response) => {
            handleAjaxSuccess(options, response);
            return true;
        })
            .catch((jqXhr) => {
            handleAjaxError(options, jqXhr);
            return false;
        });
    }
    SweetMeSoft.get = get;
    /**
     * Perform POST request
     */
    async function post(options) {
        SweetMeSoft.on();
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsRequest));
        return doFetch(options.url, 'POST', options)
            .then((response) => {
            handleAjaxSuccess(options, response);
            return true;
        })
            .catch((jqXhr) => {
            handleAjaxError(options, jqXhr);
            return false;
        });
    }
    SweetMeSoft.post = post;
    /**
     * Perform PUT request
     */
    async function put(options) {
        SweetMeSoft.on();
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsRequest));
        return doFetch(options.url, 'PUT', options)
            .then((response) => {
            handleAjaxSuccess(options, response);
            return true;
        })
            .catch((jqXhr) => {
            handleAjaxError(options, jqXhr);
            return false;
        });
    }
    SweetMeSoft.put = put;
    /**
     * Perform DELETE request
     */
    async function del(options) {
        SweetMeSoft.on();
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsRequest));
        return doFetch(options.url, 'DELETE', options)
            .then((response) => {
            handleAjaxSuccess(options, response);
            return true;
        })
            .catch((jqXhr) => {
            handleAjaxError(options, jqXhr);
            return false;
        });
    }
    SweetMeSoft.del = del;
    /**
     * Download file from server
     */
    async function downloadFile(options) {
        SweetMeSoft.on();
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsRequest));
        let form = new FormData();
        if (options.data && typeof options.data === 'object') {
            for (let key of Object.keys(options.data)) {
                if (Object.prototype.toString.call(options.data[key]) === '[object Array]') {
                    for (let obj of options.data[key]) {
                        form.append(key, obj);
                    }
                }
                else {
                    form.append(key, options.data[key]);
                }
            }
        }
        // Pass FormData form as the data
        const downloadOptions = { ...options, data: form };
        return doFetch(options.url, 'POST', downloadOptions, true)
            .then((response) => {
            const a = document.createElement('a');
            const url = window.URL.createObjectURL(response);
            a.href = url;
            a.download = options.filename;
            a.click();
            window.URL.revokeObjectURL(url);
            handleAjaxSuccess(options, response);
            return true;
        })
            .catch((jqXhr) => {
            handleAjaxError(options, jqXhr);
            return false;
        });
    }
    SweetMeSoft.downloadFile = downloadFile;
    /**
     * Upload file to server
     */
    async function uploadFile(options) {
        SweetMeSoft.on();
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsRequest));
        var form = new FormData();
        if (options.uploadControl != null) {
            const uploadEl = SweetMeSoft.getElement(options.uploadControl);
            const files = uploadEl ? uploadEl.files : null;
            if (files != null) {
                for (let i = 0; i < files.length; i++) {
                    form.append('files', files[i]);
                }
            }
            else {
                swal.fire('Error', 'There are no files selected.', 'error');
            }
        }
        if (options.data && typeof options.data === 'object') {
            for (const item of Object.keys(options.data)) {
                if (Array.isArray(options.data[item])) {
                    for (const item2 of options.data[item]) {
                        form.append(item, item2);
                    }
                }
                else {
                    form.append(item, options.data[item]);
                }
            }
        }
        // Pass FormData form as the data
        const uploadOptions = { ...options, data: form };
        return doFetch(options.url, 'POST', uploadOptions)
            .then((response) => {
            handleAjaxSuccess(options, response);
            return true;
        })
            .catch((jqXhr) => {
            handleAjaxError(options, jqXhr);
            return false;
        });
    }
    SweetMeSoft.uploadFile = uploadFile;
    function handleAjaxError(options, jqXhr) {
        SweetMeSoft.off();
        if (options.showError) {
            if (options.errorMessage === undefined || options.errorMessage === null || options.errorMessage === '') {
                console.error(jqXhr.responseJSON != undefined ? jqXhr.responseJSON.detail : jqXhr.responseText);
                swal.fire('Error', jqXhr.responseJSON != undefined ? jqXhr.responseJSON.detail : jqXhr.responseText, 'error');
            }
            else {
                console.error(options.errorMessage);
                swal.fire('Error', options.errorMessage, 'error');
            }
        }
        if (options.errorCallback != undefined) {
            options.errorCallback(jqXhr);
        }
    }
    function handleAjaxSuccess(options, response) {
        if (options.showSuccess) {
            swal.fire({
                title: options.successTitle,
                text: options.successMessage != '' ? options.successMessage : 'Request made successfully',
                icon: 'success',
                didClose: () => {
                    if (options.successCallback != undefined) {
                        options.successCallback(response);
                    }
                }
            });
        }
        else {
            if (options.successCallback != undefined) {
                options.successCallback(response);
            }
        }
        SweetMeSoft.off();
    }
})(SweetMeSoft || (SweetMeSoft = {}));
