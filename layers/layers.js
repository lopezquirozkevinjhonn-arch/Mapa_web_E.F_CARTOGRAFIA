var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: ' Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" />  Departamento'
            });
var format_Provincia_2 = new ol.format.GeoJSON();
var features_Provincia_2 = format_Provincia_2.readFeatures(json_Provincia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_2.addFeatures(features_Provincia_2);
var lyr_Provincia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_2, 
                style: style_Provincia_2,
                popuplayertitle: 'Provincia',
                interactive: true,
                title: '<img src="styles/legend/Provincia_2.png" /> Provincia'
            });
var format_Distritos_3 = new ol.format.GeoJSON();
var features_Distritos_3 = format_Distritos_3.readFeatures(json_Distritos_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distritos_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distritos_3.addFeatures(features_Distritos_3);
var lyr_Distritos_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distritos_3, 
                style: style_Distritos_3,
                popuplayertitle: 'Distritos',
                interactive: true,
                title: '<img src="styles/legend/Distritos_3.png" /> Distritos'
            });
var format_IE_huaura_4 = new ol.format.GeoJSON();
var features_IE_huaura_4 = format_IE_huaura_4.readFeatures(json_IE_huaura_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IE_huaura_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IE_huaura_4.addFeatures(features_IE_huaura_4);
var lyr_IE_huaura_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IE_huaura_4, 
                style: style_IE_huaura_4,
                popuplayertitle: 'I.E_huaura',
                interactive: true,
                title: '<img src="styles/legend/IE_huaura_4.png" /> I.E_huaura'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_Provincia_2.setVisible(true);lyr_Distritos_3.setVisible(true);lyr_IE_huaura_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_Provincia_2,lyr_Distritos_3,lyr_IE_huaura_4];
lyr_Departamento_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'VIDEOS': 'VIDEOS', 'WIKIPEDIA': 'WIKIPEDIA', 'IMAGENES': 'IMAGENES', });
lyr_Provincia_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_Distritos_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'VIDEOS': 'VIDEOS', 'FOTOS': 'Imagen ilustrativa', 'WIKIPEDIA': 'WIKIPEDIA', });
lyr_IE_huaura_4.set('fieldAliases', {'fid': 'fid', 'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_Departamento_1.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', 'VIDEOS': 'TextEdit', 'WIKIPEDIA': 'TextEdit', 'IMAGENES': 'TextEdit', });
lyr_Provincia_2.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_Distritos_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'IDDIST': 'TextEdit', 'IDDPTO': 'TextEdit', 'IDPROV': 'TextEdit', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'TextEdit', 'LEY': 'TextEdit', 'FECHA': 'TextEdit', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LE_1': 'TextEdit', 'SHAPE_AR_1': 'TextEdit', 'AREA_MINAM': 'TextEdit', 'VIDEOS': 'TextEdit', 'FOTOS': 'ExternalResource', 'WIKIPEDIA': 'TextEdit', });
lyr_IE_huaura_4.set('fieldImages', {'fid': 'TextEdit', 'CODLOCAL': 'TextEdit', 'NOMCPSIG': 'TextEdit', 'FUENTE_LOC': 'TextEdit', 'FTE_LOCD': 'TextEdit', 'X_LONGITUD': 'TextEdit', 'Y_LATITUD': 'TextEdit', 'CORD_YX': 'TextEdit', 'NALT_LOCAL': 'TextEdit', 'CEN_EDU_L': 'TextEdit', 'CODCPSIG': 'TextEdit', });
lyr_Departamento_1.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', 'VIDEOS': 'no label', 'WIKIPEDIA': 'no label', 'IMAGENES': 'no label', });
lyr_Provincia_2.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_Distritos_3.set('fieldLabels', {'fid': 'header label - always visible', 'OBJECTID': 'header label - always visible', 'IDDIST': 'header label - always visible', 'IDDPTO': 'header label - always visible', 'IDPROV': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'NOMBDEP': 'header label - always visible', 'DCTO': 'header label - always visible', 'LEY': 'header label - always visible', 'FECHA': 'header label - always visible', 'NOM_CAP': 'header label - always visible', 'SHAPE_LENG': 'header label - always visible', 'SHAPE_AREA': 'header label - always visible', 'SHAPE_LE_1': 'header label - always visible', 'SHAPE_AR_1': 'header label - always visible', 'AREA_MINAM': 'header label - always visible', 'VIDEOS': 'header label - always visible', 'FOTOS': 'header label - always visible', 'WIKIPEDIA': 'header label - always visible', });
lyr_IE_huaura_4.set('fieldLabels', {'fid': 'header label - always visible', 'CODLOCAL': 'header label - always visible', 'NOMCPSIG': 'header label - always visible', 'FUENTE_LOC': 'header label - always visible', 'FTE_LOCD': 'header label - always visible', 'X_LONGITUD': 'header label - always visible', 'Y_LATITUD': 'header label - always visible', 'CORD_YX': 'header label - always visible', 'NALT_LOCAL': 'header label - always visible', 'CEN_EDU_L': 'header label - always visible', 'CODCPSIG': 'header label - always visible', });
lyr_IE_huaura_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});