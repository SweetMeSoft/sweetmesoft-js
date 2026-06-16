namespace SweetMeSoft {

    export function setDefaults(options: any, defaults: any) {
        return (<any>Object).assign({}, defaults, options);
    }

    /**
     * Configuration options for generating select/dropdown elements with dynamic data
     * 
     * This interface uses Bootstrap Select for enhanced functionality.
     * @see https://developer.snapappointments.com/bootstrap-select/
     * 
     * @example
     * ```typescript
     * const selectOptions: OptionsSelect = {
     *   url: '/api/countries',
     *   dropDowns: [$('#countrySelect')],
     *   text: 'name',
     *   internal: 'id',
     *   jwt: 'your-jwt-token'
     * };
     * ```
     */
    export interface OptionsSelect {
        /**
         * Url to get the data
         * @mandatory
         */
        url: string;

        /**
         * Params to send to the url
         * @default {}
         */
        data?: string | Object | FormData;

        /**
         * JQuery objects where the select will be generated
         * @mandatory
         * @example [$('#select')]
         */
        dropDowns: (JQuery | HTMLSelectElement | string)[];

        /**
         * If true and there is only one option, it will be selected automatically
         * @default true
         */
        autoSelect?: boolean;

        /**
         * Callback called when the options are loaded in the selects
         * @param list data returned by the Api called in URL
         * @returns
         */
        callback?: (list: any) => void;

        /**
         * If true and the select is disabled, it will be enabled automatically
         * @default true
         */
        enable?: boolean;

        /**
         * Allow you define one extra option in the select tag. This will be showed in select like data-extraOption=''
         * @default ''
         */
        extraOption?: string;

        /**
         * Allow you define one extra option in the select tag. This will be showed in select like data-extraOption2=''
         * @default ''
         */
        extraOption2?: string;

        /**
         * Allow you define one extra option in the select tag. This will be showed in select like data-extraOption3=''
         * @default ''
         */
        extraOption3?: string;

        /**
         * Text showed in the first disbled option
         * @default 'Select',
         */
        firstText?: string;

        /**
         * Max lenght of characters in the subtext
         * @default 20
         */
        limitSubTextOption?: number;

        /**
         * Object property to show in the subtext
         * For more information look this https://developer.snapappointments.com/bootstrap-select/examples/#subtext
         * @default ''
         */
        subTextOption?: string;

        /**
         * Object property to show in the main text
         * @default 'name'
         */
        text?: string;

        /**
         * Object property to add in the value for each option
         * @default 'id'
         */
        internal?: string;

        /**
         * Url for service where you will get the preselected options
         * @default ''
         */
        urlValues?: string;

        /**
         * Preselected option. This should match with values in the property 'internal'
         */
        value?: number | string | string[];

        /**
         * Allow you add flags for each country
         * This uses the flags api. you can see more info at https://flagsapi.com
         * @default false
         */
        isCountries?: boolean;

        /**
         * JWT token for authentication
         * @default ''
         */
        jwt?: string;
        /**
         * Language/culture code for localization
         * @default 'en-US'
         */
        lang?: string;
        /**
         * Content type for the request
         * @default undefined
         */
        contentType?: 'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain' | '' | undefined;
    }

    /**
     * Configuration options for image cropping functionality
     * 
     * This interface uses Cropper.js for image manipulation within SweetAlert2 modals.
     * @see https://fengyuanchen.github.io/cropperjs/
     * @see https://sweetalert2.github.io/
     * 
     * @example
     * ```typescript
     * const cropperOptions: OptionsCropper = {
     *   uploadControl: $('#fileInput'),
     *   imgControl: $('#previewImage'),
     *   aspectRatio: '16/9',
     *   callback: (blob) => console.log('Cropped image:', blob)
     * };
     * ```
     */
    export interface OptionsCropper {
        /**
         * JQuery object where the user will upload the image
         * @mandatory
         */
        uploadControl: JQuery | HTMLInputElement | string;

        /**
         * JQuery object where it will be painted the cropped image
         * @mandatory
         */
        imgControl: JQuery | HTMLImageElement | string;

        /**
         * The cropper will be a circle
         * @default false
         circleCrop?: boolean;
         */

        /**
         * Callback function for execute something when the image is cropped
         * @default square
         */
        aspectRatio?: 'square' | '2/3' | '3/2' | '4/3' | '3/4' | '16/9' | '9/16' | '20/9' | '9/20';

        /**
         * Callback function for execute something when the image is cropped
         * @param blob
         * @returns
         */
        callback?: (blob) => void;
    }

    /**
     * Configuration options for creating Bootstrap modals
     * 
     * This interface creates responsive modals using Bootstrap's modal component.
     * Requires a modal element with id 'modal' in the HTML body.
     * @see https://getbootstrap.com/docs/5.3/components/modal/
     * 
     * @example
     * ```typescript
     * const modalOptions: OptionsModal = {
     *   title: 'User Details',
     *   type: 'html',
     *   html: '<form>...</form>',
     *   size: 'big',
     *   primaryText: 'Save',
     *   primaryCallback: async () => {
     *     // Save logic here
     *     return true;
     *   }
     * };
     * ```
     */
    export interface OptionsModal {
        /**
         * Title of the modal
         * @mandatory
         */
        title: string;

        /**
         * Where the modal will get the render view
         * @view is for load the view from a service. You will need to send the URL of service
         * @html is for load static html
         * @mandatory
         */
        type: 'view' | 'html'

        /**
         * Event fired when the view is loaded in DOM
         * @default undefined
         */
        loadCallback?: Function;

        /**
         * Event fired when the modal is closed. Does not matter the way the modal was closed.
         * @default undefined
         */
        closeCallback?: Function;

        /**
         * Event fired when the primary button is clicked. If undefined the primary button is not showed.
         * @default undefined
         */
        primaryCallback?(): Promise<boolean>;

        /**
         * Event fired when the secondary button is clicked. If undefined, the secondary button is not showed.
         */
        cancelCallback?: Function;

        /**
         * Static HTML to bind in the modal when @type option is selected in 'html'
         * @mandatory when @type = 'html'
         * @default ''
         */
        html?: string;

        /**
         * Url where the page will loaded to render it in the modal when @type option is selected in 'view'
         * @mandatory when @type = 'view'
         * @default ''
         */
        viewUrl?: string;

        /**
         * Parameters to send to @viewUrl
         * @default ''
         */
        viewData?: string | Object;

        /**
         * Width size for modal. Small is for default bootstrap modal width, big is for 80% width screen
         * @default 'small'
         */
        size?: 'small' | 'big';

        /**
         * Height of the modal measured in Screen Height percentage.
         * @default 'auto'
         */
        height?: 'auto' | '20%' | '30%' | '40%' | '50%' | '60%' | '70%' | '80%';

        /**
         * Text for the primary button
         * @default 'Save'
         */
        primaryText?: string;

        /**
         * Text for the secondary button
         * @default 'Cancel'
         */
        cancelText?: string;
    }

    /**
     * Configuration options for creating interactive data tables
     * 
     * This interface uses DataTables for advanced table functionality including
     * sorting, filtering, pagination, and custom formatting.
     * @see https://datatables.net/
     * 
     * @example
     * ```typescript
     * const tableOptions: OptionsTable = {
     *   table: $('#usersTable'),
     *   type: 'url',
     *   url: '/api/users',
     *   rowsPerPage: 25,
     *   showCheckbox: true,
     *   buttons: [{
     *     type: 'update',
     *     callback: (rowData) => editUser(rowData.id)
     *   }]
     * };
     * ```
     */
    export interface OptionsTable {

        /**
         * Table to generate
         * @mandatory
         */
        table: JQuery | HTMLTableElement | string;

        /**
         * Way to get information
         */
        type?: 'url' | 'list';

        /**
         * List of objects to create the table
         * If 'type' is list, this field is mandatory
         */
        data?: any[];

        /**
         * Url to get the data
         * If 'type' is url, this field is mandatory
         */
        url?: string;

        /**
         * Params to get the data
         */
        urlParams?: Object;

        /**
         * Text
         * @default No info
         */
        noDataText?: string;

        /**
         * Number of rows per page
         */
        rowsPerPage?: number;

        /**
         * Name of columns to hide.
         * @default []
         */
        hiddenColumns?: string[];

        /**
         * Column name to default order. This would be written at lowercase
         * @default First column
         */
        defaultOrderColumn?: string;

        /**
         * It's ordered by ascendent or descendent
         * @default asc
         */
        defaultOrderType?: 'asc' | 'desc';

        /**
         * Name of columns to add. These would be written at lowercase
         * @default []
         */
        additionalColumns?: string[];

        /**
         * Allow you define if you want to show/hide the header
         * @default true
         */
        showHeader?: boolean;

        /**
         * Allow you define if you want to show/hide the footer
         * @default true
         */
        showFooter?: boolean;

        /**
         * Name of columns to filter by column.
         * @default true
         */
        filterColumns?: string[];

        /**
         * Edit the format for specific columns
         * @default true
         */
        customColumns?: CustomColumn[];

        /**
         * Hieght of the table. Allow px, vn or auto
         * @default auto
         */
        height?: string;

        /**
         * Enable or disable the ordering in table
         * @default true
         */
        canOrder?: boolean;

        /**
         * Enable or disable the checkbox at the first column
         * @default false
         */
        showCheckbox?: boolean;

        /**
         * Enable or disable full width for table
         * @default false
         */
        autoWidth?: boolean;

        /**
         * JWT token to send in request
         * @default ''
         */
        jwt?: string;

        /**
         * Content type to send in request
         * @default undefined
         */
        contentType?: 'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain' | '' | undefined;

        /**
         * Allow you define the buttons to show at last column of table
         * @default []
         */
        buttons?: TableButton[];

        /**
         * Event fired when the user double-click on a row
         * @rowData data for row double-clicked
         * @return
         */
        rowStyle?: (row: Node, rowData: any, index: number) => void;

        /**
         * Event fired when the user double-click on a row
         * @rowData data for row double-clicked
         * @return
         */
        onDblClick?: (rowData: any) => void;
    }

    /**
     * Button for last column in table
     */
    interface TableButton {
        /**
         * Type of button
         * @update is predefined blue edit button
         * @delete is predefined red delete button
         * @download is predefined blue download button
         * @custom is for a customized button
         */
        type: 'update' | 'delete' | 'custom' | 'download';

        /**
         * Icon for button. You can use bootstrap icons. See more info at https://icons.getbootstrap.com/
         * @default ''
         */
        icon?: string;

        /**
         * Color for button. You can use HTML color name or hex color.
         * @default for @update button is btn-primary, for @delete button is btn-danger, for @custom button is ''
         */
        color?: string;

        /**
         * Color for button. You can use HTML color name or hex color.
         * @default for @update button is btn-primary, for @delete button is btn-danger, for @custom button is ''
         */
        popover?: string;

        /**
         * Event fired when the button is clicked
         * @param rowData row data where the button was clicked
         * @returns
         */
        callback?: (rowData) => void;

        /**
         * Function to show or hide the button
         * @param rowData row data where the button was clicked
         * @default return true
         * @returns boolean
         */
        showButton?: (rowData) => boolean;
    }

    /**
     * Object for customize columns in the table
     */
    interface CustomColumn {
        /**
         * Original title of the column
         * @mandatory
         */
        originalTitle: string;

        /**
         * Format for the data in the column
         * @mandatory
         * @text is the default format.
         * @currency is for format the data as currency (ex: $ 1,000.00) and align to right
         * @percentage is for format the data as percentage (ex: 10.00%) and align to right
         * @right is for align to right the data
         * @image is for show a circle image in the column
         * @date is for format the data as date (ex: yyyy-MM-dd HH:mm)
         * @boolean is for format the data as disabled checkbox. See more info at https://getbootstrap.com/docs/5.3/forms/checks-radios/#switches
         */
        format?: 'text' | 'currency' | 'percentage' | 'right' | 'image' | 'date' | 'datetime' | 'boolean' | 'link';

        /**
         * New title for the column
         * @default ''
         */
        title?: string;

        /**
         * Background color for the cells in the column
         * @default '' You can use HTML color name or hex color.
         */
        backgroundColor?: string;
        /**
         * Function to show or hide the button
         * @param rowData row data where the button was clicked
         * @default return true
         * @returns boolean
         */
        show?: (data: any) => boolean;
        /**
         * Enable or disable the popover in each cell
         */
        popover?: boolean;
    }

    /**
     * Configuration options for HTTP requests with authentication and localization
     * 
     * This interface provides a unified way to make HTTP requests with automatic
     * JWT authentication, language headers, and error handling.
     * 
     * @example
     * ```typescript
     * const requestOptions: OptionsRequest = {
     *   url: '/api/users',
     *   data: { name: 'John', email: 'john@example.com' },
     *   jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
     *   lang: 'en-US',
     *   successCallback: (response) => console.log('Success:', response)
     * };
     * ```
     */
    export interface OptionsRequest {
        url: string;
        filename?: string;
        data?: string | Object;
        uploadControl?: JQuery | HTMLInputElement | string;
        successCallback?: (response: any) => void;
        successTitle?: string;
        successMessage?: string;
        errorCallback?: (response: any) => void;
        errorMessage?: string;
        showError?: boolean;
        showSuccess?: boolean;
        contentType?: 'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain' | '' | undefined;
        /**
         * JWT token for authentication
         * @default ''
         */
        jwt?: string;
        /**
         * Language/culture code for localization
         * @default 'en-US'
         */
        lang?: string;
    }

    export interface OptionsConsecutive {
        documentId: number;
        businessUnitId?: number;
        serviceTypeId?: number;
        executionCityId?: number;
        companyId?: number;
        saveOp?: boolean;
        successEvent?: Function;
    }

    export interface ItemDropDown {
        id: string;
        text: string;
        callback: (item: Item) => void;
        hasDivider?: boolean;
    }

    export interface OptionsPostObject {
        /**
         * Complete url address for Service to call
         */
        url: string;

        /**
         * Object to save
         */
        object?: Object;

        /**
         * Method to call in case of success. Gets the response of the service
         * @param response
         */
        callback?: (response: any) => void;

        /**
         * Method to call in case of error. Gets the response of the service in string, status and the jquery object
         * @param response
         * @param status
         * @param jqXhr
         */
        errorCallback?: (response: string, status: any, jqXhr: any) => void;

        /**
         * Custom text for the popup initial validation when deleting an object
         */
        text?: string;

        /**
         * Custom text of response in case of success (200) and that doesn't have callback.
         */
        successMessage?: string;

        /**
         * Custom text of response in case of error (400, 500, etc) and that doesn't have callback.
         */
        errorMessage?: string;

        /**
         * If it's true, it will show a message if the response was success. This message will be taken from successMessage. In case of not defining it, it will show a default message.
         */
        showConfirmMessage?: boolean;

        /**
         * If it's true, it will show a message if the response was error. This message will be taken from errorMessage. In case of not defining it, it will show a default message.
         */
        showErrorMessage?: boolean;
    }

    export interface Item {
        id: number;
        divId: string;
        html: string;
        item: any;
    }

    /**
     * Configuration options for generating charts using Chart.js
     * 
     * This interface creates dynamic charts with data fetched from APIs,
     * supporting both daily and monthly intervals.
     * 
     * @example
     * ```typescript
     * const chartOptions: OptionsChart = {
     *   chart: $('#salesChart'),
     *   url: '/api/sales/monthly',
     *   interval: 'monthly',
     *   data: { year: 2024, department: 'sales' }
     * };
     * ```
     */
    export interface OptionsChart {
        /**
         * canvas where the chart will be painted
         * @mandatory
         */
        chart: JQuery | HTMLCanvasElement | string;
        /**
         * Endpoint where the info will be got
         * @mandatory
         */
        url: string;
        /**
         * Parameters of get request
         * @default null
         */
        data?: string | Object;
        /**
         * List of datasets to show in chart
         * @default []
         * @mandatory if url is empty or null
         */
        lists?: ChartDataset[];
        /**
         * @daily show a view since 1-31 in the X axis
         * @monthly show a bar since jan-dec in the X axis
         */
        interval?: 'daily' | 'monthly';
        /**
         * Field name of data response taken to split info in same interval
         */
        subFilter?: string;
    }

    /**
     * Configuration options for Google Maps integration
     * 
     * This interface creates interactive maps with markers, geolocation,
     * and address autocomplete functionality.
     * 
     * @example
     * ```typescript
     * const mapOptions: OptionsMap = {
     *   edtLatitude: $('#latitude'),
     *   edtLongitude: $('#longitude'),
     *   showCurrentLocation: true,
     *   modal: true,
     *   showAutocomplete: true,
     *   coordinates: [{
     *     latitude: 40.7128,
     *     longitude: -74.0060,
     *     title: 'New York City'
     *   }]
     * };
     * ```
     */
    export interface OptionsMap {
        /**
         * Show the current location in the map
         * @default true
         */
        showCurrentLocation?: boolean;
        /**
         * List of coordinates to show in the map like markers
         * @default []
         */
        coordinates?: GeoPosition[];
        /**
         * If the map must show in a modal. If this is @true the property divId will be ignored
         * @default true
         */
        modal?: boolean;
        /**
         * Show an autocomplete field above of the map
         * @default false
         */
        showAutocomplete?: boolean;
        /**
         * Show a label with latitude and longitude at bottom of the map
         * @default false
         */
        showCoordinates?: boolean;
        /**
         * Allow use multiple points in coordinates. If coordinates has more than one point and isUnique is true, it shows an error
         * @default false
         */
        isUnique?: boolean;
        /**
         * If isUnique is true, default marker will be moved, otherwise a new marker will created
         * @default false
         */
        isClickableMap?: boolean;
        /**
         * divId where the map will be shown. If modal is @true this property will be ignored. If modal is @false this property is mandatory
         */
        divId?: string;
        /**
         * Callback function when the map is clicked
         */
        onMapClick?: (geoPosition: GeoPosition) => void;
    }

    export interface GeoPosition {
        latitude: number;
        longitude: number;
        id?: string;
        color?: string;
        title?: string;
        draggable?: boolean;
        onClick?: (geoPosition: GeoPosition) => void;
        buttonText?: string;
        zoomIn?: boolean;
        addHalo?: boolean;
    }

    export interface ChartDataset {
        /**
         * Data with the info that will be painted in the chart
         * @default []
         */
        data: any[];
        /**
         * Field name of data response taken to split info in same interval
         * @default ''
         */
        fieldToFilter: string;
        /**
         * Field name of data response taken to show in the chart
         * @default ''
         */
        fieldToShow: string;
        /**
         * Kind of chart to show
         * @default 'line'
         */
        kindChart: 'bar' | 'line' | 'pie' | 'doughnut' | 'polarArea' | 'radar';
        /**
         * If you want to show the chart stacked
         * @default false
         */
        stacked: boolean;
    }

    export interface AutocompleteExtendedItem {
        id: string,
        text: string,
        img?: string
    }

    export interface DateTimePickerOptions {
        /**
         * Min date to allow select
         * @default null
         */
        minDate?: Date;
        /**
         * Max date to allow select
         * @default null
         */
        maxDate?: Date;
    }

    export const defaultsSelect = {
        url: '',
        data: {},
        dropDowns: [],
        autoSelect: true,
        callback: () => {
        },
        enable: false,
        extraOption: '',
        extraOption2: '',
        extraOption3: '',
        firstText: 'Select',
        limitSubTextOption: 20,
        subTextOption: '',
        text: 'description',
        internal: 'id',
        urlValues: '',
        value: 0,
        isCountries: false,
        jwt: '',
        lang: 'en-US'
    };

    export const defaultCropper = {
        circleCrop: false,
        aspectRatio: 'square',
        callback: (blob: any) => {
        }
    }

    export const defaultsModal = {
        title: 'Modal',
        type: 'html',
        loadData: {},
        loadCallback: undefined,
        closeCallback: undefined,
        primaryCallback: undefined,
        cancelCallback: undefined,
        html: 'You need to define html code',
        viewUrl: '',
        gridOptions: {},
        size: 'small',
        height: 'auto',
        primaryText: 'Thanks',
        cancelText: 'Cancel'
    };

    export const defaultsTable = {
        type: 'url',
        data: [],
        url: '',
        urlParams: {},
        rowsPerPage: 10,
        noDataText: 'No info',
        hiddenColumns: [],
        additionalColumns: [],
        defaultOrderColumn: '',
        defaultOrderType: 'asc',
        showHeader: true,
        showFooter: true,
        filterColumns: [],
        customColumns: [],
        buttons: [],
        height: 'auto',
        canOrder: true,
        showCheckbox: false,
        contentType: undefined,
        jwt: '',
        rowStyle: (row: Node, rowData: any, index: number) => {
        },
        onDblClick: (rowData: any) => {
        }
    };

    export const defaultsConsecutive = {
        documentId: 0,
        businessUnitId: 0,
        serviceTypeId: 0,
        executionCityId: 0,
        companyId: 1,
        saveOp: false,
        successEvent: (data: any) => {
        }
    };

    export const defaultsRequest: OptionsRequest = {
        url: '',
        filename: '',
        data: '',
        uploadControl: null,
        successCallback: (response: any) => {
        },
        errorCallback: (response: any) => {
        },
        errorMessage: '',
        successMessage: '',
        successTitle: 'Great!',
        showError: true,
        showSuccess: true,
        jwt: '',
        lang: 'en-US',
        contentType: undefined
    };

    export const defaultsChart: OptionsChart = {
        url: "",
        chart: undefined,
        data: '',
        interval: 'daily'
    }

    export const defaultMap: OptionsMap = {
        showCurrentLocation: true,
        divId: "",
        modal: true,
        showAutocomplete: false,
        coordinates: [],
        isUnique: false,
        isClickableMap: false,
        showCoordinates: false,
        onMapClick: (geoPosition: GeoPosition) => { },
    }

    export const defaultDateTimePickerOptions: DateTimePickerOptions = {
        minDate: null,
        maxDate: null
    }
}
