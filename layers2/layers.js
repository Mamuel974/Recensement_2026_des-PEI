ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:2975").setExtent([336199.997564, 7638659.865800, 350960.909086, 7646231.322075]);
var wms_layers = [];

var format_RendurecensementPEI2026_0 = new ol.format.GeoJSON();
var features_RendurecensementPEI2026_0 = format_RendurecensementPEI2026_0.readFeatures(json_RendurecensementPEI2026_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2975'});
var jsonSource_RendurecensementPEI2026_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RendurecensementPEI2026_0.addFeatures(features_RendurecensementPEI2026_0);
var lyr_RendurecensementPEI2026_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RendurecensementPEI2026_0, 
                style: style_RendurecensementPEI2026_0,
                popuplayertitle: 'Rendu  recensement PEI 2026 ',
                interactive: true,
                title: '<img src="styles/legend/RendurecensementPEI2026_0.png" /> Rendu  recensement PEI 2026 '
            });

lyr_RendurecensementPEI2026_0.setVisible(true);
var layersList = [lyr_RendurecensementPEI2026_0];
lyr_RendurecensementPEI2026_0.set('fieldAliases', {'WKT': 'WKT', 'Numero': 'Numero', 'Date': 'Date', 'Heure': 'Heure', 'Lieu': 'Lieu', 'Intervenan': 'Intervenan', 'Anomalie_1': 'Anomalie_1', 'Anomalie_2': 'Anomalie_2', 'Anomalie_3': 'Anomalie_3', 'Anomalie_5': 'Anomalie_5', 'Destinat_1': 'Destinat_1', 'Destinat_2': 'Destinat_2', 'Destinat_3': 'Destinat_3', 'Info_compl': 'Info_compl', 'x': 'x', 'y': 'y', 'Logo_servi': 'Logo_servi', 'Logo_Mairi': 'Logo_Mairi', 'Photo_1': 'Photo_1', 'Photo_2': 'Photo_2', });
lyr_RendurecensementPEI2026_0.set('fieldImages', {'WKT': 'TextEdit', 'Numero': 'TextEdit', 'Date': 'TextEdit', 'Heure': 'TextEdit', 'Lieu': 'TextEdit', 'Intervenan': 'TextEdit', 'Anomalie_1': 'TextEdit', 'Anomalie_2': 'TextEdit', 'Anomalie_3': 'TextEdit', 'Anomalie_5': 'TextEdit', 'Destinat_1': 'TextEdit', 'Destinat_2': 'TextEdit', 'Destinat_3': 'TextEdit', 'Info_compl': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Logo_servi': 'TextEdit', 'Logo_Mairi': 'TextEdit', 'Photo_1': 'ExternalResource', 'Photo_2': 'ExternalResource', });
lyr_RendurecensementPEI2026_0.set('fieldLabels', {'WKT': 'hidden field', 'Numero': 'inline label - visible with data', 'Date': 'inline label - visible with data', 'Heure': 'inline label - visible with data', 'Lieu': 'inline label - visible with data', 'Intervenan': 'hidden field', 'Anomalie_1': 'inline label - visible with data', 'Anomalie_2': 'inline label - visible with data', 'Anomalie_3': 'inline label - visible with data', 'Anomalie_5': 'inline label - visible with data', 'Destinat_1': 'inline label - visible with data', 'Destinat_2': 'inline label - visible with data', 'Destinat_3': 'inline label - visible with data', 'Info_compl': 'inline label - visible with data', 'x': 'inline label - visible with data', 'y': 'inline label - visible with data', 'Logo_servi': 'hidden field', 'Logo_Mairi': 'hidden field', 'Photo_1': 'inline label - always visible', 'Photo_2': 'inline label - always visible', });
lyr_RendurecensementPEI2026_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});