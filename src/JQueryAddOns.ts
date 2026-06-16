if (typeof jQuery !== 'undefined') {
    jQuery.fn.extend({
        disable: function () {
            return this.each(function () {
                this.disabled = true;
            });
        },
        enable: function () {
            return this.each(function () {
                this.disabled = false;
            });
        },
        check: function () {
            return this.each(function () {
                jQuery(this).parent().addClass('checked');
                return jQuery(this).prop('checked', true);
            });
        },
        uncheck: function () {
            return this.each(function () {
                jQuery(this).parent().removeClass('checked');
                return jQuery(this).prop('checked', false);
            });
        },
        checkValidity: function () {
            return this[0].checkValidity();
        },
        initializeSelect: function () {
            return this.each(function () {
                const dropDown = jQuery(this);
                if (typeof dropDown.selectpicker === 'function') {
                    dropDown.selectpicker({
                        width: 'auto'
                    });
                    dropDown.selectpicker('refresh');
                }
            });
        },
        toBlob: function () {
            const img = jQuery(this);
            const imgElement = img[0];
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.width = imgElement.width;
            canvas.height = imgElement.height;
            context.drawImage(imgElement, 0, 0);
            canvas.toBlob(blob => {
                this.blob = blob;
            });
        }
    });
}

String.prototype.isNullOrEmpty = function () {
    return this == undefined || this === null || this.toString() === '';
}

interface JQuery {
    enable(): JQuery;
    disable(): JQuery;
    check(): JQuery;
    checkValidity(): JQuery;
    initializeSelect(): JQuery;
    toBlob(): JQuery;
}

interface String {
    isNullOrEmpty(): boolean;
}