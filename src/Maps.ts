namespace SweetMeSoft {
    let map: google.maps.Map
    let markersInZoom: google.maps.marker.AdvancedMarkerElement[] = []
    let markersOutZoom: google.maps.marker.AdvancedMarkerElement[] = []
    let infoWindow: google.maps.InfoWindow
    let showCoordinates: boolean

    export function generateMap(options: OptionsMap) {
        options = ((setDefaults(options, defaultMap)) as OptionsMap)
        markersInZoom = []
        markersOutZoom = []
        if (options.isUnique && options.coordinates.length > 1) {
            swal.fire('Error', 'IsUnique and Multiple coordinates can\'t be set at same time', 'error')
            return
        }

        if (options.isUnique && options.coordinates.length == 1 && options.showCurrentLocation) {
            swal.fire('Error', 'IsUnique and showCurrentLocation block the coordinates', 'error')
            return
        }

        showCoordinates = options.showCoordinates
        let html = '<div id=map>'
        if (options.showAutocomplete) {
            html += '<input class="form-control mb-2" id="autocomplete" placeholder="Enter a location" disabled>'
        }
        html += '<div id="sweetmesoft-map" style="height: 100%; width: 100%;"></div>'
        if (options.showCoordinates) {
            html += '<p id=info>Latitude: <span id=lat></span>, Longitude: <span id=lng></span></p></div>'
        }

        if (options.modal) {
            generateModal({
                title: 'Location',
                type: 'html',
                size: 'big',
                primaryText: 'Set',
                html: html,
                loadCallback: () => {
                    initLocation(options)
                },
                primaryCallback: () => {
                    const latEl = document.getElementById('lat');
                    const lngEl = document.getElementById('lng');
                    options.onMapClick({
                        latitude: latEl ? parseFloat(latEl.textContent || '0') : 0,
                        longitude: lngEl ? parseFloat(lngEl.textContent || '0') : 0
                    })
                    return checkFields()
                }
            })
        } else {
            let element = document.getElementById(options.divId);
            if (element) {
                element.innerHTML = '';
            }

            let html = '<div id=map>'
            if (options.showAutocomplete) {
                html += '<input class="form-control mb-2" id="autocomplete" placeholder="Enter a location" disabled>'
            }
            html += '<div id="sweetmesoft-map" style="height: 100%; width: 100%;"></div>'
            if (options.showCoordinates) {
                html += '<p id=info>Latitude: <span id=lat></span>, Longitude: <span id=lng></span></p></div>'
            }
            if (element) {
                element.innerHTML = html;
            }
            initLocation(options)
        }
    }

    async function checkFields(): Promise<boolean> {
        const latEl = document.getElementById('lat');
        const lngEl = document.getElementById('lng');
        return latEl !== null && lngEl !== null && latEl.textContent !== '' && lngEl.textContent !== '';
    }

    function initLocation(options: OptionsMap) {
        if (navigator.geolocation && options.showCurrentLocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    initializeMap(options, {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        color: '#03b1fc',
                        draggable: false
                    })
                },
                () => {
                    initializeMap(options, {
                        latitude: 0,
                        longitude: 0,
                        color: '#03b1fc',
                        draggable: false
                    })
                }
            )
        } else {
            initializeMap(options, {
                latitude: 0,
                longitude: 0,
                color: '#03b1fc',
                draggable: false
            })
        }
    }

    function addMarkers(options: OptionsMap) {
        for (let location of options.coordinates) {
            addMarker(location, options.onMapClick)
        }
    }

    function addMarker(location: GeoPosition, onMapClick: (geoPosition: GeoPosition) => void) {
        location.buttonText = location.buttonText == null || location.buttonText == '' ? 'Click here' : location.buttonText
        const pinBackground = new google.maps.marker.PinElement({
            background: location.color == '' ? '#FBBC04' : location.color,
            borderColor: location.color == '' ? '#FBBC04' : location.color,
        })
        const marker = new google.maps.marker.AdvancedMarkerElement({
            position: { lat: location.latitude, lng: location.longitude },
            map: map,
            content: pinBackground.element,
            title: location.title,
            gmpClickable: location.title != '',
        })

        if (location.draggable) {
            google.maps.event.addListener(marker, 'dragend', function () {
                updateLocation(onMapClick)
            })
        }

        if (marker.title != '') {
            marker.addListener('click', ({ domEvent, latLng }) => {
                infoWindow.close();
                const buttonHtml = location.onClick
                    ? '<button id="btnInfoWindowMap" class="btn btn-sm btn-primary">' + location.buttonText + '</button>'
                    : ''
                const content = `<div><h5>${marker.title}</h5>${buttonHtml}</div>`;
                infoWindow.setContent(content);
                infoWindow.open(marker.map, marker);

                setTimeout(() => {
                    const button = document.getElementById('btnInfoWindowMap');
                    if (button && location.onClick) {
                        button.addEventListener('click', () => {
                            location.onClick(location);
                        });
                    }
                }, 300)
            })
        }

        if (location.addHalo) {
            const halo = document.createElement("div");
            halo.className = "radar-effect";
            const overlay = new google.maps.OverlayView();
            overlay.onAdd = function () {
                const layer = this.getPanes().overlayLayer;
                layer.appendChild(halo);
            };

            overlay.draw = function () {
                const projection = this.getProjection();
                const positionOnMap = projection.fromLatLngToDivPixel(marker.position);
                halo.style.left = positionOnMap.x + "px";
                halo.style.top = positionOnMap.y + "px";
            };

            overlay.setMap(map);
        }

        if (location.zoomIn) {
            markersInZoom.push(marker)
        } else {
            markersOutZoom.push(marker)
        }
    }

    function initializeMap(options: SweetMeSoft.OptionsMap, location: GeoPosition) {
        map = new google.maps.Map(document.getElementById('sweetmesoft-map'), {
            zoom: 8,
            mapId: "85124246986526912",
            clickableIcons: false,
        })
        infoWindow = new google.maps.InfoWindow()
        addMarkers(options)

        if (location.latitude != 0 && location.longitude != 0) {
            let currentMarker = new google.maps.marker.AdvancedMarkerElement({
                position: { lat: location.latitude, lng: location.longitude },
                map: map,
                content: new google.maps.marker.PinElement({
                    background: location.color,
                }).element
            })

            markersInZoom.push(currentMarker)
        }

        updateLocation(options.onMapClick)
        if (options.isClickableMap) {
            google.maps.event.addListener(map, 'click', function (event) {
                if (options.isUnique) {
                    if (markersInZoom.length == 0) {
                        const latLng = event.latLng as google.maps.LatLng
                        addMarker({ latitude: latLng.lat(), longitude: latLng.lng() }, options.onMapClick)
                    } else {
                        const marker = markersInZoom[0]
                        marker.position = event.latLng
                    }
                } else {
                    const latLng = event.latLng as google.maps.LatLng
                    addMarker({ latitude: latLng.lat(), longitude: latLng.lng() }, options.onMapClick)
                }

                updateLocation(options.onMapClick)
            })
        }

        if (options.showAutocomplete) {
            initAutocomplete(options)
        }
    }


    function initAutocomplete(options) {
        const input = document.getElementById('autocomplete') as HTMLInputElement
        document.getElementById('autocomplete').attributes.removeNamedItem("disabled")

        const autocomplete = new google.maps.places.Autocomplete(input)

        autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace()

            if (place.geometry) {
                const latitude = place.geometry.location.lat()
                const longitude = place.geometry.location.lng()

                console.log('Latitude:', latitude)
                console.log('Longitude:', longitude)

                if (options.isUnique) {
                    if (markersInZoom.length == 0) {
                        addMarker({ latitude: latitude, longitude: longitude }, options.onMapClick)
                    } else {
                        const marker = markersInZoom[0]
                        marker.position = { lat: latitude, lng: longitude }
                    }
                } else {
                    addMarker({ latitude: latitude, longitude: longitude }, options.onMapClick)
                }

                updateLocation(options.onMapClick)
            } else {
                console.log('No details available for input: ' + input.value)
            }
        })

        input.addEventListener('focus', () => {
            const modal = document.querySelector('.modal-body')
            const pacContainer = document.querySelector('.pac-container')

            if (pacContainer && modal) {
                modal.appendChild(pacContainer)
            }
        })
    }

    function updateLocation(onMapClick: (geoPosition: GeoPosition) => void) {
        const bounds = new google.maps.LatLngBounds();
        markersInZoom.forEach(marker => {
            bounds.extend(marker.position);
        });
        map.fitBounds(bounds);

        const MIN_ZOOM = 15;
        const listener = google.maps.event.addListener(map, 'bounds_changed', () => {
            if (map.getZoom() > MIN_ZOOM) {
                map.setZoom(MIN_ZOOM);
            }
            google.maps.event.removeListener(listener);
        });

        if (showCoordinates) {
            if (markersInZoom[0] != null) {
                const latEl = document.getElementById('lat');
                const lngEl = document.getElementById('lng');
                const latVal = markersInZoom[0].position.lat;
                const lngVal = markersInZoom[0].position.lng;
                if (latEl) latEl.textContent = String(latVal);
                if (lngEl) lngEl.textContent = String(lngVal);
                onMapClick({
                    latitude: parseFloat(latVal.toString()),
                    longitude: parseFloat(lngVal.toString())
                })
            }
        }
    }
}