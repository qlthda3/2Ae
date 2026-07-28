var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_CGDD_2 = new ol.format.GeoJSON();
var features_CGDD_2 = format_CGDD_2.readFeatures(json_CGDD_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CGDD_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CGDD_2.addFeatures(features_CGDD_2);
var lyr_CGDD_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CGDD_2, 
                style: style_CGDD_2,
                popuplayertitle: 'CGDD',
                interactive: true,
                title: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAKklEQVQ4jWNgGAUDDxhvy2k9osQAFgYGBllKDGCiRDPMBY8pNWQUDDQAAAiiAxEyz4zoAAAAAElFTkSuQmCC" /> CGDD'
            });
var format_Hnhlangantonngst_3 = new ol.format.GeoJSON();
var features_Hnhlangantonngst_3 = format_Hnhlangantonngst_3.readFeatures(json_Hnhlangantonngst_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hnhlangantonngst_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hnhlangantonngst_3.addFeatures(features_Hnhlangantonngst_3);
var lyr_Hnhlangantonngst_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hnhlangantonngst_3, 
                style: style_Hnhlangantonngst_3,
                popuplayertitle: 'Hành lang an toàn đường sắt',
                interactive: true,
                title: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAALElEQVQ4jWNgGAUDDxj//2d4RKkB/ykxgIkSzQwMDAwsDAwMjyk1ZBQMNAAAuEAGyU9zmfAAAAAASUVORK5CYII=" /> Hành lang an toàn đường sắt'
            });
var format_Tnga_4 = new ol.format.GeoJSON();
var features_Tnga_4 = format_Tnga_4.readFeatures(json_Tnga_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tnga_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tnga_4.addFeatures(features_Tnga_4);
var lyr_Tnga_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tnga_4, 
                style: style_Tnga_4,
                popuplayertitle: 'Tên ga',
                interactive: false,
                title: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAMUlEQVQ4jWNgGAUDDxhnMajYU2IAy38GpgMU6P/PRIntDAwMDCyMDP8cKDVkFAw0AADT2QUI+NRBtAAAAABJRU5ErkJggg==" /> Tên ga'
            });
var format_Ga_5 = new ol.format.GeoJSON();
var features_Ga_5 = format_Ga_5.readFeatures(json_Ga_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ga_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ga_5.addFeatures(features_Ga_5);
var lyr_Ga_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ga_5, 
                style: style_Ga_5,
                popuplayertitle: 'Ga',
                interactive: false,
                title: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAHUlEQVQ4jWNgGAXDADAy/Gf4QIkBTNRyySgY0gAAcA4B87ZCO4gAAAAASUVORK5CYII=" /> Ga'
            });
var format_Phmvibovngst_6 = new ol.format.GeoJSON();
var features_Phmvibovngst_6 = format_Phmvibovngst_6.readFeatures(json_Phmvibovngst_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Phmvibovngst_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Phmvibovngst_6.addFeatures(features_Phmvibovngst_6);
var lyr_Phmvibovngst_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Phmvibovngst_6, 
                style: style_Phmvibovngst_6,
                popuplayertitle: 'Phạm vi bảo vệ đường sắt',
                interactive: true,
                title: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAALElEQVQ4jWNgGAUDDxj/M/x/RKkB/ykxgIkSzQwMDAwsDAwMjyk1ZBQMNAAAtkIGyY8af28AAAAASUVORK5CYII=" /> Phạm vi bảo vệ đường sắt'
            });
var format_TimTuyn_7 = new ol.format.GeoJSON();
var features_TimTuyn_7 = format_TimTuyn_7.readFeatures(json_TimTuyn_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TimTuyn_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TimTuyn_7.addFeatures(features_TimTuyn_7);
var lyr_TimTuyn_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TimTuyn_7, 
                style: style_TimTuyn_7,
                popuplayertitle: 'Tim Tuyến',
                interactive: true,
                title: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAS0lEQVQ4je3PsQmAQABD0adu4yZu4E7WjmPrHop7xEZBDnuv8EOqfALhpwLCcWULU2iKvg/rw9vDHLpbSJGhGFhenIQR2u8v/FTACUCdPQIu19InAAAAAElFTkSuQmCC" /> Tim Tuyến'
            });
var group_PATVTCT1500Tuyn2Aelyykcngng = new ol.layer.Group({
                                layers: [lyr_CGDD_2,lyr_Hnhlangantonngst_3,lyr_Tnga_4,lyr_Ga_5,lyr_Phmvibovngst_6,lyr_TimTuyn_7,],
                                fold: 'open',
                                title: 'PAT VTCT 1/500 Tuyến 2Ae (lấy yk cộng đồng)'});

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(false);lyr_CGDD_2.setVisible(true);lyr_Hnhlangantonngst_3.setVisible(true);lyr_Tnga_4.setVisible(true);lyr_Ga_5.setVisible(true);lyr_Phmvibovngst_6.setVisible(true);lyr_TimTuyn_7.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleHybrid_1,group_PATVTCT1500Tuyn2Aelyykcngng];
lyr_CGDD_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Hnhlangantonngst_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Tnga_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Layer': 'Layer', 'SubClasses': 'SubClasses', 'ExtendedEntity': 'ExtendedEntity', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', });
lyr_Ga_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Phmvibovngst_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TimTuyn_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_CGDD_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Hnhlangantonngst_3.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Tnga_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'Layer': 'TextEdit', 'SubClasses': 'TextEdit', 'ExtendedEntity': 'TextEdit', 'Linetype': 'TextEdit', 'EntityHandle': 'TextEdit', 'Text': 'TextEdit', });
lyr_Ga_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Phmvibovngst_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_TimTuyn_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_CGDD_2.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'description': 'no label', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_Hnhlangantonngst_3.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'description': 'no label', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_Tnga_4.set('fieldLabels', {'id': 'hidden field', 'Name': 'hidden field', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Layer': 'hidden field', 'SubClasses': 'hidden field', 'ExtendedEntity': 'hidden field', 'Linetype': 'hidden field', 'EntityHandle': 'hidden field', 'Text': 'hidden field', });
lyr_Ga_5.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_Phmvibovngst_6.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'description': 'no label', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_TimTuyn_7.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'description': 'no label', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_TimTuyn_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});