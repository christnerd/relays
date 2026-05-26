ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-12124906.994974, 4849660.147548, -10685733.953532, 5358248.335842]);
var wms_layers = [];


        var lyr_google_0 = new ol.layer.Tile({
            'title': 'google',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_relay_points_1 = new ol.format.GeoJSON();
var features_relay_points_1 = format_relay_points_1.readFeatures(json_relay_points_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_relay_points_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_relay_points_1.addFeatures(features_relay_points_1);
var lyr_relay_points_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_relay_points_1, 
                style: style_relay_points_1,
                popuplayertitle: 'relay_points',
                interactive: false,
                title: '<img src="styles/legend/relay_points_1.png" /> relay_points'
            });
var format_sub_boundaries_2 = new ol.format.GeoJSON();
var features_sub_boundaries_2 = format_sub_boundaries_2.readFeatures(json_sub_boundaries_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sub_boundaries_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sub_boundaries_2.addFeatures(features_sub_boundaries_2);
var lyr_sub_boundaries_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sub_boundaries_2, 
                style: style_sub_boundaries_2,
                popuplayertitle: 'sub_boundaries',
                interactive: false,
                title: '<img src="styles/legend/sub_boundaries_2.png" /> sub_boundaries'
            });
var format_poles_3 = new ol.format.GeoJSON();
var features_poles_3 = format_poles_3.readFeatures(json_poles_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poles_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poles_3.addFeatures(features_poles_3);
var lyr_poles_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poles_3, 
                style: style_poles_3,
                popuplayertitle: 'poles',
                interactive: false,
                title: '<img src="styles/legend/poles_3.png" /> poles'
            });
var format_secondary_4 = new ol.format.GeoJSON();
var features_secondary_4 = format_secondary_4.readFeatures(json_secondary_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_secondary_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_secondary_4.addFeatures(features_secondary_4);
var lyr_secondary_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_secondary_4, 
                style: style_secondary_4,
                popuplayertitle: 'secondary',
                interactive: false,
                title: '<img src="styles/legend/secondary_4.png" /> secondary'
            });
var format_primary_5 = new ol.format.GeoJSON();
var features_primary_5 = format_primary_5.readFeatures(json_primary_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_primary_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_primary_5.addFeatures(features_primary_5);
var lyr_primary_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_primary_5, 
                style: style_primary_5,
                popuplayertitle: 'primary',
                interactive: false,
                title: '<img src="styles/legend/primary_5.png" /> primary'
            });
var format_da_nodes_export_6 = new ol.format.GeoJSON();
var features_da_nodes_export_6 = format_da_nodes_export_6.readFeatures(json_da_nodes_export_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_da_nodes_export_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_da_nodes_export_6.addFeatures(features_da_nodes_export_6);
var lyr_da_nodes_export_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_da_nodes_export_6, 
                style: style_da_nodes_export_6,
                popuplayertitle: 'da_nodes_export',
                interactive: false,
                title: '<img src="styles/legend/da_nodes_export_6.png" /> da_nodes_export'
            });
var format_gwys42_export_7 = new ol.format.GeoJSON();
var features_gwys42_export_7 = format_gwys42_export_7.readFeatures(json_gwys42_export_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gwys42_export_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gwys42_export_7.addFeatures(features_gwys42_export_7);
var lyr_gwys42_export_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gwys42_export_7, 
                style: style_gwys42_export_7,
                popuplayertitle: 'gwys42_export',
                interactive: false,
                title: '<img src="styles/legend/gwys42_export_7.png" /> gwys42_export'
            });
var format_lcr_nodes_export_8 = new ol.format.GeoJSON();
var features_lcr_nodes_export_8 = format_lcr_nodes_export_8.readFeatures(json_lcr_nodes_export_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lcr_nodes_export_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lcr_nodes_export_8.addFeatures(features_lcr_nodes_export_8);
var lyr_lcr_nodes_export_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lcr_nodes_export_8, 
                style: style_lcr_nodes_export_8,
                popuplayertitle: 'lcr_nodes_export',
                interactive: false,
                title: '<img src="styles/legend/lcr_nodes_export_8.png" /> lcr_nodes_export'
            });
var format_meter_exports_9 = new ol.format.GeoJSON();
var features_meter_exports_9 = format_meter_exports_9.readFeatures(json_meter_exports_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_meter_exports_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_meter_exports_9.addFeatures(features_meter_exports_9);
var lyr_meter_exports_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_meter_exports_9, 
                style: style_meter_exports_9,
                popuplayertitle: 'meter_exports',
                interactive: false,
                title: '<img src="styles/legend/meter_exports_9.png" /> meter_exports'
            });
var format_relays_export_10 = new ol.format.GeoJSON();
var features_relays_export_10 = format_relays_export_10.readFeatures(json_relays_export_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_relays_export_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_relays_export_10.addFeatures(features_relays_export_10);
var lyr_relays_export_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_relays_export_10, 
                style: style_relays_export_10,
                popuplayertitle: 'relays_export',
                interactive: false,
                title: '<img src="styles/legend/relays_export_10.png" /> relays_export'
            });
var format_subs_11 = new ol.format.GeoJSON();
var features_subs_11 = format_subs_11.readFeatures(json_subs_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_subs_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_subs_11.addFeatures(features_subs_11);
var lyr_subs_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_subs_11, 
                style: style_subs_11,
                popuplayertitle: 'subs',
                interactive: false,
                title: '<img src="styles/legend/subs_11.png" /> subs'
            });

lyr_google_0.setVisible(true);lyr_relay_points_1.setVisible(true);lyr_sub_boundaries_2.setVisible(true);lyr_poles_3.setVisible(true);lyr_secondary_4.setVisible(true);lyr_primary_5.setVisible(true);lyr_da_nodes_export_6.setVisible(true);lyr_gwys42_export_7.setVisible(true);lyr_lcr_nodes_export_8.setVisible(true);lyr_meter_exports_9.setVisible(true);lyr_relays_export_10.setVisible(true);lyr_subs_11.setVisible(true);
var layersList = [lyr_google_0,lyr_relay_points_1,lyr_sub_boundaries_2,lyr_poles_3,lyr_secondary_4,lyr_primary_5,lyr_da_nodes_export_6,lyr_gwys42_export_7,lyr_lcr_nodes_export_8,lyr_meter_exports_9,lyr_relays_export_10,lyr_subs_11];
lyr_relay_points_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_sub_boundaries_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_poles_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_secondary_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_primary_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_da_nodes_export_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_gwys42_export_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_lcr_nodes_export_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_meter_exports_9.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_relays_export_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_subs_11.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_relay_points_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_sub_boundaries_2.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_poles_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_secondary_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_primary_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_da_nodes_export_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_gwys42_export_7.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_lcr_nodes_export_8.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_meter_exports_9.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_relays_export_10.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_subs_11.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_relay_points_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_sub_boundaries_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'inline label - always visible', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_poles_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_secondary_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_primary_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_da_nodes_export_6.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_gwys42_export_7.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_lcr_nodes_export_8.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_meter_exports_9.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_relays_export_10.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_subs_11.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_subs_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});