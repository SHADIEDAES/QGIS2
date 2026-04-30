ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([50.558818, 16.471351, 69.862471, 26.858406]);
var wms_layers = [];

var format_omn_admin1_0 = new ol.format.GeoJSON();
var features_omn_admin1_0 = format_omn_admin1_0.readFeatures(json_omn_admin1_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_omn_admin1_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_omn_admin1_0.addFeatures(features_omn_admin1_0);
var lyr_omn_admin1_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_omn_admin1_0, 
                style: style_omn_admin1_0,
                popuplayertitle: 'omn_admin1',
                interactive: true,
    title: 'omn_admin1<br />\
    <img src="styles/legend/omn_admin1_0_0.png" /> Ad Dakhliyah<br />\
    <img src="styles/legend/omn_admin1_0_1.png" /> Al Batinah North<br />\
    <img src="styles/legend/omn_admin1_0_2.png" /> Al Batinah South<br />\
    <img src="styles/legend/omn_admin1_0_3.png" /> Al Buraymi<br />\
    <img src="styles/legend/omn_admin1_0_4.png" /> Al Dhahira<br />\
    <img src="styles/legend/omn_admin1_0_5.png" /> Al Wusta<br />\
    <img src="styles/legend/omn_admin1_0_6.png" /> Ash Sharqiyah North<br />\
    <img src="styles/legend/omn_admin1_0_7.png" /> Ash Sharqiyah South<br />\
    <img src="styles/legend/omn_admin1_0_8.png" /> Dhofar<br />\
    <img src="styles/legend/omn_admin1_0_9.png" /> Musandam<br />\
    <img src="styles/legend/omn_admin1_0_10.png" /> Muscat<br />\
    <img src="styles/legend/omn_admin1_0_11.png" /> <br />' });
var format_oman_administrative_1 = new ol.format.GeoJSON();
var features_oman_administrative_1 = format_oman_administrative_1.readFeatures(json_oman_administrative_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_oman_administrative_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_oman_administrative_1.addFeatures(features_oman_administrative_1);
var lyr_oman_administrative_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_oman_administrative_1, 
                style: style_oman_administrative_1,
                popuplayertitle: 'oman_administrative',
                interactive: true,
                title: '<img src="styles/legend/oman_administrative_1.png" /> oman_administrative'
            });
var format_omn_adminpoints_2 = new ol.format.GeoJSON();
var features_omn_adminpoints_2 = format_omn_adminpoints_2.readFeatures(json_omn_adminpoints_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_omn_adminpoints_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_omn_adminpoints_2.addFeatures(features_omn_adminpoints_2);
var lyr_omn_adminpoints_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_omn_adminpoints_2, 
                style: style_omn_adminpoints_2,
                popuplayertitle: 'omn_adminpoints',
                interactive: true,
                title: '<img src="styles/legend/omn_adminpoints_2.png" /> omn_adminpoints'
            });

lyr_omn_admin1_0.setVisible(true);lyr_oman_administrative_1.setVisible(true);lyr_omn_adminpoints_2.setVisible(true);
var layersList = [lyr_omn_admin1_0,lyr_oman_administrative_1,lyr_omn_adminpoints_2];
lyr_omn_admin1_0.set('fieldAliases', {'adm1_name': 'adm1_name', 'adm1_name1': 'adm1_name1', 'adm1_name2': 'adm1_name2', 'adm1_name3': 'adm1_name3', 'adm1_pcode': 'adm1_pcode', 'adm0_name': 'adm0_name', 'adm0_name1': 'adm0_name1', 'adm0_name2': 'adm0_name2', 'adm0_name3': 'adm0_name3', 'adm0_pcode': 'adm0_pcode', 'valid_on': 'valid_on', 'valid_to': 'valid_to', 'area_sqkm': 'area_sqkm', 'version': 'version', 'lang': 'lang', 'lang1': 'lang1', 'lang2': 'lang2', 'lang3': 'lang3', 'adm0_ar': 'adm0_ar', 'adm1_ref_n': 'adm1_ref_n', 'center_lat': 'center_lat', 'center_lon': 'center_lon', });
lyr_oman_administrative_1.set('fieldAliases', {'NAME': 'NAME', 'ADMIN_LEVE': 'ADMIN_LEVE', });
lyr_omn_adminpoints_2.set('fieldAliases', {'admin_leve': 'admin_leve', 'name': 'name', 'adm1_name': 'adm1_name', 'adm0_name': 'adm0_name', });
lyr_omn_admin1_0.set('fieldImages', {'adm1_name': 'TextEdit', 'adm1_name1': 'TextEdit', 'adm1_name2': 'TextEdit', 'adm1_name3': 'TextEdit', 'adm1_pcode': 'TextEdit', 'adm0_name': 'TextEdit', 'adm0_name1': 'TextEdit', 'adm0_name2': 'TextEdit', 'adm0_name3': 'TextEdit', 'adm0_pcode': 'TextEdit', 'valid_on': 'DateTime', 'valid_to': 'DateTime', 'area_sqkm': 'TextEdit', 'version': 'TextEdit', 'lang': 'TextEdit', 'lang1': 'TextEdit', 'lang2': 'TextEdit', 'lang3': 'TextEdit', 'adm0_ar': 'TextEdit', 'adm1_ref_n': 'TextEdit', 'center_lat': 'TextEdit', 'center_lon': 'TextEdit', });
lyr_oman_administrative_1.set('fieldImages', {'NAME': 'TextEdit', 'ADMIN_LEVE': 'TextEdit', });
lyr_omn_adminpoints_2.set('fieldImages', {'admin_leve': 'Range', 'name': 'TextEdit', 'adm1_name': 'TextEdit', 'adm0_name': 'TextEdit', });
lyr_omn_admin1_0.set('fieldLabels', {'adm1_name': 'inline label - always visible', 'adm1_name1': 'inline label - always visible', 'adm1_name2': 'no label', 'adm1_name3': 'no label', 'adm1_pcode': 'no label', 'adm0_name': 'no label', 'adm0_name1': 'no label', 'adm0_name2': 'no label', 'adm0_name3': 'no label', 'adm0_pcode': 'no label', 'valid_on': 'no label', 'valid_to': 'no label', 'area_sqkm': 'inline label - always visible', 'version': 'no label', 'lang': 'no label', 'lang1': 'no label', 'lang2': 'no label', 'lang3': 'no label', 'adm0_ar': 'no label', 'adm1_ref_n': 'no label', 'center_lat': 'no label', 'center_lon': 'no label', });
lyr_oman_administrative_1.set('fieldLabels', {'NAME': 'no label', 'ADMIN_LEVE': 'inline label - always visible', });
lyr_omn_adminpoints_2.set('fieldLabels', {'admin_leve': 'no label', 'name': 'inline label - visible with data', 'adm1_name': 'no label', 'adm0_name': 'no label', });
lyr_omn_adminpoints_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});