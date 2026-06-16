declare namespace SweetMeSoft {
    /**
     * Populates select/dropdown elements with options fetched from a URL
     */
    function getOptions(options: OptionsSelect): Promise<boolean>;
    /**
     * Perform GET request
     */
    function get(options: OptionsRequest): Promise<boolean>;
    /**
     * Perform POST request
     */
    function post(options: OptionsRequest): Promise<boolean>;
    /**
     * Perform PUT request
     */
    function put(options: OptionsRequest): Promise<boolean>;
    /**
     * Perform DELETE request
     */
    function del(options: OptionsRequest): Promise<boolean>;
    /**
     * Download file from server
     */
    function downloadFile(options: OptionsRequest): Promise<boolean>;
    /**
     * Upload file to server
     */
    function uploadFile(options: OptionsRequest): Promise<boolean>;
}
