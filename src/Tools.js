"use strict";
var SweetMeSoft;
(function (SweetMeSoft) {
    function getElement(el) {
        if (!el)
            return null;
        if (typeof el === 'string') {
            return document.querySelector(el);
        }
        if (el instanceof HTMLElement) {
            return el;
        }
        if (typeof el.get === 'function') {
            return el.get(0);
        }
        if (el[0] instanceof HTMLElement) {
            return el[0];
        }
        return el;
    }
    SweetMeSoft.getElement = getElement;
    function isNumeric(val) {
        return !isNaN(parseFloat(val)) && isFinite(val);
    }
    SweetMeSoft.isNumeric = isNumeric;
    function on() {
        const overlay = document.getElementById('overlay');
        if (overlay != null) {
            overlay.style.display = 'block';
            onQuantity++;
        }
    }
    SweetMeSoft.on = on;
    function off() {
        if (onQuantity > 0) {
            onQuantity--;
            if (onQuantity === 0) {
                const overlay = document.getElementById('overlay');
                if (overlay != null) {
                    overlay.style.display = 'none';
                }
            }
        }
    }
    SweetMeSoft.off = off;
    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    SweetMeSoft.capitalizeFirstLetter = capitalizeFirstLetter;
    /**
     *
     * @param date
     * @param format
     * @param withTime
     */
    function getFormatedDate(date, format, withTime) {
        const year = date.getFullYear().toString();
        let month = (date.getMonth() + 1).toString();
        let day = date.getDate().toString();
        if (date.getDate() < 10) {
            day = '0' + day;
        }
        if (date.getMonth() + 1 < 10) {
            month = '0' + month;
        }
        if (!withTime) {
            return format.replace('yyyy', year).replace('MM', month).replace('dd', day);
        }
        else {
            let hour = date.getHours().toString();
            let minutes = date.getMinutes().toString();
            let seconds = date.getSeconds().toString();
            if (date.getHours() < 10) {
                hour = '0' + hour;
            }
            if (date.getMinutes() < 10) {
                minutes = '0' + minutes;
            }
            if (date.getSeconds() < 10) {
                seconds = '0' + seconds;
            }
            return format.replace('yyyy', year).replace('MM', month).replace('dd', day).replace('HH', hour).replace('mm', minutes).replace('ss', seconds);
        }
    }
    SweetMeSoft.getFormatedDate = getFormatedDate;
    function isValidDate(date) {
        return date && Object.prototype.toString.call(date) === "[object Date]" && !isNaN(date);
    }
    SweetMeSoft.isValidDate = isValidDate;
    function getUrlParameter(sParam) {
        var sPageURL = window.location.search.substring(1), sURLVariables = sPageURL.split('&'), sParameterName, i;
        for (i = 0; i < sURLVariables.length; i++) {
            sParameterName = sURLVariables[i].split('=');
            if (sParameterName[0] === sParam && sParameterName[1] !== undefined) {
                return decodeURIComponent(sParameterName[1]);
            }
        }
        return '';
    }
    SweetMeSoft.getUrlParameter = getUrlParameter;
    function generateCropper(options) {
        let cropper;
        const uploadEl = getElement(options.uploadControl);
        const imgEl = getElement(options.imgControl);
        if (!uploadEl || !imgEl)
            return;
        uploadEl.style.display = 'none';
        imgEl.classList.add('animate-cropper');
        imgEl.addEventListener('click', () => {
            uploadEl.click();
        });
        uploadEl.addEventListener('change', event => {
            swal.fire({
                title: 'Crop image',
                allowOutsideClick: false,
                html: '<img id="imgUploadedImage" alt="" src="" style="width: 100%; height: 100%;"/>',
                showCancelButton: true,
                cancelButtonText: 'Cancel',
                didOpen: () => {
                    const upl = document.getElementById('imgUploadedImage');
                    if (upl) {
                        const files = event.target.files;
                        if (files && files.length > 0) {
                            upl.setAttribute('src', URL.createObjectURL(files[0]));
                        }
                        cropper = new Cropper(upl, {
                            initialAspectRatio: getAspectRatio(options.aspectRatio),
                            aspectRatio: getAspectRatio(options.aspectRatio),
                            modal: true,
                            autoCropArea: 1
                        });
                    }
                },
            }).then(value => {
                if (value.value === true) {
                    if (imgEl && cropper) {
                        imgEl.setAttribute('src', cropper.getCroppedCanvas().toDataURL());
                        cropper.getCroppedCanvas().toBlob(blob => {
                            options.callback(blob);
                        });
                    }
                }
            });
        });
    }
    SweetMeSoft.generateCropper = generateCropper;
    function generateModal(options) {
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsModal));
        const modalEl = document.getElementById('modal');
        if (!modalEl)
            return;
        const modal = new bootstrap.Modal(modalEl, { backdrop: true });
        const body = document.getElementById('divModalBody');
        const title = document.getElementById('txtModalTitle');
        const modalDialog = modalEl.querySelector('.modal-dialog');
        let btnModalPrimary = document.getElementById('btnModalPrimary');
        let btnModalSecondary = document.getElementById('btnModalCancel');
        if (btnModalPrimary)
            btnModalPrimary.textContent = options.primaryText;
        if (btnModalSecondary)
            btnModalSecondary.textContent = options.cancelText;
        if (body)
            body.innerHTML = '';
        if (title)
            title.textContent = options.title;
        switch (options.type) {
            case 'view':
                on();
                let url = options.viewUrl;
                let fetchOptions = { method: 'GET' };
                if (options.viewData) {
                    if (typeof options.viewData === 'object') {
                        const params = new URLSearchParams();
                        for (const key of Object.keys(options.viewData)) {
                            params.append(key, options.viewData[key]);
                        }
                        fetchOptions = {
                            method: 'POST',
                            body: params
                        };
                    }
                    else if (typeof options.viewData === 'string') {
                        fetchOptions = {
                            method: 'POST',
                            body: options.viewData
                        };
                    }
                }
                fetch(url, fetchOptions)
                    .then(res => res.text())
                    .then(html => {
                    if (body)
                        body.innerHTML = html;
                    if (options.loadCallback != undefined) {
                        options.loadCallback();
                    }
                    off();
                })
                    .catch(err => {
                    console.error(err);
                    off();
                });
                break;
            case 'html':
                if (body)
                    body.innerHTML = options.html;
                if (options.loadCallback != undefined) {
                    options.loadCallback();
                }
                break;
        }
        if (options.primaryCallback != undefined && btnModalPrimary) {
            btnModalPrimary.style.display = '';
            const newBtn = btnModalPrimary.cloneNode(true);
            btnModalPrimary.parentNode.replaceChild(newBtn, btnModalPrimary);
            btnModalPrimary = newBtn;
            btnModalPrimary.addEventListener('click', () => {
                options.primaryCallback().then((success) => {
                    if (success) {
                        modal.hide();
                    }
                });
            });
        }
        else if (btnModalPrimary) {
            btnModalPrimary.style.display = 'none';
        }
        if (options.cancelCallback != undefined && btnModalSecondary) {
            btnModalSecondary.style.display = '';
            const newBtn = btnModalSecondary.cloneNode(true);
            btnModalSecondary.parentNode.replaceChild(newBtn, btnModalSecondary);
            btnModalSecondary = newBtn;
            btnModalSecondary.addEventListener('click', () => {
                options.cancelCallback();
            });
        }
        else if (btnModalSecondary) {
            btnModalSecondary.style.display = 'none';
        }
        if (modalDialog) {
            switch (options.size) {
                case 'big':
                    modalDialog.style.maxWidth = '80%';
                    break;
                case 'small':
                    modalDialog.style.maxWidth = '500px';
                    break;
            }
            modalDialog.style.height = options.height;
        }
        modal.show();
    }
    SweetMeSoft.generateModal = generateModal;
    function generateTable(options) {
        options = (SweetMeSoft.setDefaults(options, SweetMeSoft.defaultsTable));
        if (options.type == 'url') {
            SweetMeSoft.get({
                url: options.url,
                data: options.urlParams,
                showSuccess: false,
                jwt: options.jwt,
                successCallback: data => createTable(options, data)
            });
        }
        else {
            createTable(options, options.data);
        }
    }
    SweetMeSoft.generateTable = generateTable;
    function getSelectedRows(table) {
        const tableEl = getElement(table);
        const $table = window.$ ? window.$(tableEl) : null;
        if ($table && typeof $table.DataTable === 'function') {
            return $table.DataTable().rows({ selected: true }).data().toArray();
        }
        return [];
    }
    SweetMeSoft.getSelectedRows = getSelectedRows;
    function createTable(options, data) {
        const tableEl = getElement(options.table);
        if (!tableEl)
            return;
        const tableId = tableEl.getAttribute('id') || '';
        options.hiddenColumns.forEach((column, index) => {
            options.hiddenColumns[index] = column.toLowerCase();
        });
        options.filterColumns.forEach((column, index) => {
            options.filterColumns[index] = column.toLowerCase();
        });
        let columns = [];
        if (options.showCheckbox) {
            columns.push({
                targets: 0,
                data: '',
                defaultContent: '',
                orderable: false,
                className: 'select-checkbox'
            });
        }
        let index = 0;
        if (data.length > 0) {
            const keys = Object.keys(data[0]);
            for (const key of keys) {
                const customFormat = options.customColumns.find(model => model.originalTitle.toLowerCase() == key.toLowerCase());
                let showColumn = customFormat != undefined && customFormat.show != undefined ? customFormat.show(data) : true;
                columns.push({
                    targets: index,
                    data: key,
                    title: customFormat != undefined ? customFormat.title == undefined ? customFormat.originalTitle : customFormat.title : capitalizeFirstLetter(key),
                    visible: !options.hiddenColumns.includes(key.toLowerCase()) && showColumn,
                    className: customFormat != undefined && (customFormat.format == 'currency' || customFormat.format == 'right' || customFormat.format == 'percentage') ? 'dt-body-right' : '',
                    createdCell: (cell, cellData, rowData, rowIndex, colIndex) => {
                        const cellEl = cell;
                        if (customFormat != undefined) {
                            if (customFormat.popover) {
                                cellEl.classList.add('popoverclass');
                                cellEl.setAttribute('data-bs-toggle', 'popover');
                                cellEl.setAttribute('data-bs-container', 'body');
                                cellEl.setAttribute('data-bs-placement', 'top');
                                cellEl.setAttribute('tabindex', '0');
                                cellEl.setAttribute('data-bs-trigger', 'focus');
                                cellEl.setAttribute('data-bs-content', cellData);
                            }
                            if (customFormat.backgroundColor != undefined) {
                                cellEl.style.backgroundColor = customFormat.backgroundColor;
                            }
                            switch (customFormat.format) {
                                case 'currency':
                                case 'percentage':
                                    if (+cellData > 0) {
                                        cellEl.style.color = 'green';
                                    }
                                    else {
                                        if (+cellData < 0) {
                                            cellEl.style.color = 'red';
                                        }
                                    }
                                    break;
                            }
                        }
                        return data;
                    },
                    render: (data, type, row, meta) => {
                        if (customFormat != undefined) {
                            switch (customFormat.format) {
                                case 'right':
                                case 'text':
                                    break;
                                case 'currency':
                                    const dollar = new Intl.NumberFormat('en-US', {
                                        style: 'currency',
                                        currency: 'USD',
                                        minimumFractionDigits: 2,
                                    });
                                    const rowEl = getElement(row);
                                    if (rowEl) {
                                        rowEl.style.backgroundColor = +data < 0 ? '#ffbaba' : '#d7fcdf';
                                    }
                                    if (typeof jQuery !== 'undefined') {
                                        jQuery(row).css('background-color', +data < 0 ? '#ffbaba' : '#d7fcdf');
                                    }
                                    return dollar.format(data);
                                case 'image':
                                    if (data == null || data == '') {
                                        return '<img src="https://cdn.jsdelivr.net/npm/sweetmesoft-js@latest/src/images/default.png" class="rounded-circle" style="height:40px; width: 40px;" alt=""/>';
                                    }
                                    return '<img src="' + data + '" class="rounded-circle" style="height:40px; width: 40px;" alt=""/>';
                                case 'percentage':
                                    if (data == null) {
                                        return '0.00%';
                                    }
                                    if (data.toString().indexOf('%') == -1) {
                                        return data + '%';
                                    }
                                    return data;
                                case 'boolean':
                                    const isChecked = (data == 'true' || data == 'True' || data == 'TRUE' || data == true || data == 1 || data == '1') ? 'checked' : '';
                                    return '<div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" id="chk" disabled ' + isChecked + '><label class="form-check-label" for="chk"></label></div>';
                                case 'date':
                                    return SweetMeSoft.getFormatedDate(new Date(data.replace('Z', '')), 'yyyy-MM-dd', false);
                                case 'datetime':
                                    return SweetMeSoft.getFormatedDate(new Date(data.replace('Z', '')), 'yyyy-MM-dd HH:mm:ss', true);
                                case 'link':
                                    return '<a target="_blank" href="' + data + '">' + data + '</a>';
                            }
                        }
                        return data;
                    }
                });
            }
            const regex = /^[a-zA-Z]/;
            for (const i in data) {
                const keys = Object.keys(data[i]);
                for (const key of keys) {
                    const date = new Date(data[i][key]);
                    if (data[i][key] != null && isValidDate(date) && !isNumeric(parseFloat(data[i][key])) && typeof data[i][key] != 'boolean' && !regex.test((data[i][key]).charAt(0))) {
                        data[i][key] = SweetMeSoft.getFormatedDate(date, 'yyyy-MM-dd', true);
                    }
                }
            }
            index++;
        }
        else {
            data = [];
            columns = [{
                    targets: index,
                    data: options.noDataText,
                    title: options.noDataText
                }];
            index++;
        }
        for (const additionalColumn of options.additionalColumns) {
            columns.push({
                targets: index,
                data: additionalColumn,
                title: capitalizeFirstLetter(additionalColumn)
            });
            index++;
        }
        let indexButton = 0;
        let callbacks = [];
        if (options.buttons.length > 0) {
            columns.push({
                targets: index,
                data: '',
                title: 'Actions',
                className: 'action-row',
                render: (data, type, row) => {
                    let htmlButtons = '';
                    for (let button of options.buttons) {
                        const showButton = button.showButton == undefined ? true : button.showButton(row);
                        const popoverClass = button.popover == '' || button.popover == undefined ? '"' : ' popoverclass" data-bs-toggle="popover" data-bs-container="body" data-bs-placement="top" tabindex="0" data-bs-trigger="hover focus" data-bs-content="' + button.popover;
                        if (showButton) {
                            switch (button.type) {
                                case 'update':
                                    htmlButtons += '<a id="btn' + tableId + indexButton + '" class="btn btn-primary btn-table' + popoverClass + '"><i class="bi-pencil-fill icn-table" style="color: white;"></i></a>';
                                    break;
                                case 'delete':
                                    htmlButtons += '<a id="btn' + tableId + indexButton + '" class="btn btn-danger btn-table' + popoverClass + '"><i class="bi-trash3-fill icn-table" style="color: white;"></i></a>';
                                    break;
                                case 'download':
                                    htmlButtons += '<a id="btn' + tableId + indexButton + '" class="btn btn-primary btn-table' + popoverClass + '"><i class="bi-download icn-table" style="color: white;"></i></a>';
                                    break;
                                case 'custom':
                                    htmlButtons += '<a id="btn' + tableId + indexButton + '" class="btn btn-table' + popoverClass + '" style="background-color: ' + button.color + '"><i class="bi-' + button.icon + ' icn-table" style="color: white;"></i></a>';
                                    break;
                            }
                            callbacks.push({
                                id: indexButton,
                                button: button,
                                row: row
                            });
                            indexButton++;
                        }
                    }
                    return htmlButtons;
                }
            });
            index++;
        }
        const $table = window.$ ? window.$(tableEl) : null;
        if ($table && typeof window.$.fn.dataTable.isDataTable === 'function' && window.$.fn.dataTable.isDataTable(tableEl)) {
            const table = $table.DataTable();
            table.destroy();
            tableEl.innerHTML = '';
        }
        const indexColumn = columns.findIndex(model => model.data.toString().toLowerCase() == options.defaultOrderColumn.toLowerCase());
        const lang = window.navigator.languages[0].substring(0, 2);
        let table = null;
        if ($table && typeof $table.DataTable === 'function') {
            table = $table.DataTable({
                data: data,
                columns: columns,
                scrollX: true,
                scrollY: options.height,
                stateSave: true,
                retrieve: true,
                ordering: options.canOrder,
                paging: options.showFooter,
                info: options.showFooter,
                autoWidth: options.autoWidth,
                rowCallback: (row, data, index) => {
                    options.rowStyle(row, data, index);
                },
                select: options.showCheckbox ? {
                    style: 'multi',
                    selector: 'td:first-child'
                } : false,
                initComplete: function () {
                    this.api()
                        .columns()
                        .every(function () {
                        let column = this;
                        let title = column.header().textContent;
                        if (options.filterColumns.indexOf(title.toLowerCase()) != -1) {
                            let input = document.createElement('input');
                            input.placeholder = title;
                            column.header().replaceChildren(input);
                            input.addEventListener('keyup', () => {
                                if (column.search() !== input.value) {
                                    column.search(input.value).draw();
                                }
                            });
                        }
                    });
                    const state = table.state.loaded();
                    if (state) {
                        this.api().columns().eq(0).each(function (colIdx) {
                            const colSearch = state.columns[colIdx].search;
                            if (colSearch.search) {
                                const headerInput = table.column(colIdx).header().querySelector('input');
                                if (headerInput) {
                                    headerInput.value = colSearch.search;
                                }
                            }
                        });
                        table.draw();
                    }
                },
                drawCallback: () => {
                    const buttons = tableEl.querySelectorAll('.btn-table');
                    buttons.forEach((button) => {
                        button.addEventListener('click', () => {
                            const id = button.getAttribute('id').replace('btn' + tableId, '');
                            const callback = callbacks.find(model => model.id == id);
                            if (callback) {
                                if (callback.button.type == 'delete') {
                                    swal.fire({
                                        title: 'Delete item',
                                        text: 'Are you sure you want to delete this item? This action cannot be undone',
                                        icon: 'warning',
                                        showCancelButton: true,
                                        cancelButtonText: 'No',
                                        confirmButtonText: 'Yes'
                                    }).then(result => {
                                        if (result.value) {
                                            callback.button.callback(callback.row);
                                        }
                                    });
                                }
                                else {
                                    callback.button.callback(callback.row);
                                }
                            }
                        });
                    });
                    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
                    popoverTriggerList.map(function (popoverTriggerEl) {
                        return new bootstrap.Popover(popoverTriggerEl);
                    });
                },
                searching: options.showHeader,
                pageLength: options.rowsPerPage,
                order: [[indexColumn == -1 ? 0 : indexColumn, options.defaultOrderType]],
                language: {
                    url: 'https://cdn.jsdelivr.net/npm/sweetmesoft-js@latest/src/i18n/' + lang + '.json'
                }
            });
        }
        if (tableEl) {
            if (tableEl._dblclickListener) {
                tableEl.removeEventListener('dblclick', tableEl._dblclickListener);
            }
            const dblclickListener = function (event) {
                const target = event.target;
                const rowEl = target.closest('tr');
                if (rowEl && tableEl.contains(rowEl) && table && typeof table.row === 'function') {
                    options.onDblClick(table.row(rowEl).data());
                }
            };
            tableEl._dblclickListener = dblclickListener;
            tableEl.addEventListener('dblclick', dblclickListener);
        }
        delay(500).then(() => {
            if (table && typeof table.page === 'function') {
                table.page(1).draw(true);
                table.page(0).draw(true);
            }
        });
        const lengthSelect = document.querySelector(`[name='${tableId}_length']`);
        if (lengthSelect) {
            lengthSelect.classList.remove('form-select');
        }
    }
    function getAspectRatio(aspectRatio) {
        if (aspectRatio == 'square') {
            return 1;
        }
        const [numerador, denominador] = aspectRatio.split('/').map(parseFloat);
        return (isNaN(numerador) || isNaN(denominador) || denominador === 0) ? undefined : numerador / denominador;
    }
    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
})(SweetMeSoft || (SweetMeSoft = {}));
