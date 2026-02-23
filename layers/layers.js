var wms_layers = [];


        var lyr_ESRILightgrayBase_0 = new ol.layer.Tile({
            'title': 'ESRI Light gray Base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_IGNPlan_1 = new ol.layer.Tile({
            'title': 'IGN Plan',
            'opacity': 1.000000,
            
maxResolution:17.393293882508384,

            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}'
            })
        });
var format_DPARTEMENT_2 = new ol.format.GeoJSON();
var features_DPARTEMENT_2 = format_DPARTEMENT_2.readFeatures(json_DPARTEMENT_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DPARTEMENT_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DPARTEMENT_2.addFeatures(features_DPARTEMENT_2);
var lyr_DPARTEMENT_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DPARTEMENT_2, minResolution:17.393293882508384,

                style: style_DPARTEMENT_2,
                popuplayertitle: 'DÉPARTEMENT',
                interactive: false,
                title: '<img src="styles/legend/DPARTEMENT_2.png" /> DÉPARTEMENT'
            });
var format_ZONESDERATTACHEMENT_3 = new ol.format.GeoJSON();
var features_ZONESDERATTACHEMENT_3 = format_ZONESDERATTACHEMENT_3.readFeatures(json_ZONESDERATTACHEMENT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZONESDERATTACHEMENT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONESDERATTACHEMENT_3.addFeatures(features_ZONESDERATTACHEMENT_3);
var lyr_ZONESDERATTACHEMENT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONESDERATTACHEMENT_3, 
                style: style_ZONESDERATTACHEMENT_3,
                popuplayertitle: 'ZONES DE RATTACHEMENT',
                interactive: false,
                title: '<img src="styles/legend/ZONESDERATTACHEMENT_3.png" /> ZONES DE RATTACHEMENT'
            });
var format_VILLES_4 = new ol.format.GeoJSON();
var features_VILLES_4 = format_VILLES_4.readFeatures(json_VILLES_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VILLES_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VILLES_4.addFeatures(features_VILLES_4);
var lyr_VILLES_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VILLES_4, 
                style: style_VILLES_4,
                popuplayertitle: 'VILLES',
                interactive: false,
                title: '<img src="styles/legend/VILLES_4.png" /> VILLES'
            });
var format_SITES_5 = new ol.format.GeoJSON();
var features_SITES_5 = format_SITES_5.readFeatures(json_SITES_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SITES_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SITES_5.addFeatures(features_SITES_5);
var lyr_SITES_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SITES_5, 
                style: style_SITES_5,
                popuplayertitle: 'SITES',
                interactive: true,
    title: 'SITES<br />\
    <img src="styles/legend/SITES_5_0.png" /> LOCATION / ENFANT<br />\
    <img src="styles/legend/SITES_5_1.png" /> LOCATION / ADULTE<br />\
    <img src="styles/legend/SITES_5_2.png" /> PROPRIÉTÉ / ENFANT<br />\
    <img src="styles/legend/SITES_5_3.png" /> PROPRIÉTÉ / ADULTE<br />' });

lyr_ESRILightgrayBase_0.setVisible(true);lyr_IGNPlan_1.setVisible(true);lyr_DPARTEMENT_2.setVisible(true);lyr_ZONESDERATTACHEMENT_3.setVisible(true);lyr_VILLES_4.setVisible(true);lyr_SITES_5.setVisible(true);
var layersList = [lyr_ESRILightgrayBase_0,lyr_IGNPlan_1,lyr_DPARTEMENT_2,lyr_ZONESDERATTACHEMENT_3,lyr_VILLES_4,lyr_SITES_5];
lyr_DPARTEMENT_2.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_officiel': 'nom_officiel', 'nom_officiel_en_majuscules': 'nom_officiel_en_majuscules', 'code_insee': 'code_insee', 'code_insee_de_la_region': 'code_insee_de_la_region', 'code_siren': 'code_siren', });
lyr_ZONESDERATTACHEMENT_3.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_officiel': 'nom_officiel', 'nom_officiel_en_majuscules': 'nom_officiel_en_majuscules', 'statut': 'statut', 'code_insee': 'code_insee', 'population': 'population', 'date_du_recensement': 'date_du_recensement', 'organisme_recenseur': 'organisme_recenseur', 'code_insee_du_canton': 'code_insee_du_canton', 'code_insee_de_l_arrondissement': 'code_insee_de_l_arrondissement', 'code_insee_du_departement': 'code_insee_du_departement', 'code_insee_de_la_region': 'code_insee_de_la_region', 'codes_siren_des_epci': 'codes_siren_des_epci', 'code_siren': 'code_siren', 'code_postal': 'code_postal', 'superficie_cadastrale': 'superficie_cadastrale', 'rattachement2 — Sheet_Field2': 'rattachement2 — Sheet_Field2', });
lyr_VILLES_4.set('fieldAliases', {'nom': 'nom', 'code_postal': 'code_postal', 'population': 'population', 'longitude_X': 'longitude_X', 'latitude_Y': 'latitude_Y', });
lyr_SITES_5.set('fieldAliases', {'site complet': 'site complet', 'site': 'site', 'adresse': 'adresse', 'code_postal': 'code_postal', 'ville': 'ville', 'statut': 'statut', 'pole': 'pole', 'public': 'public', 'longitude_X': 'longitude_X', 'latitude_Y': 'latitude_Y', 'photo': 'photo', });
lyr_DPARTEMENT_2.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_officiel': 'TextEdit', 'nom_officiel_en_majuscules': 'TextEdit', 'code_insee': 'TextEdit', 'code_insee_de_la_region': 'TextEdit', 'code_siren': 'TextEdit', });
lyr_ZONESDERATTACHEMENT_3.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_officiel': 'TextEdit', 'nom_officiel_en_majuscules': 'TextEdit', 'statut': 'TextEdit', 'code_insee': 'TextEdit', 'population': 'Range', 'date_du_recensement': 'DateTime', 'organisme_recenseur': 'TextEdit', 'code_insee_du_canton': 'TextEdit', 'code_insee_de_l_arrondissement': 'TextEdit', 'code_insee_du_departement': 'TextEdit', 'code_insee_de_la_region': 'TextEdit', 'codes_siren_des_epci': 'TextEdit', 'code_siren': 'TextEdit', 'code_postal': 'TextEdit', 'superficie_cadastrale': 'Range', 'rattachement2 — Sheet_Field2': 'TextEdit', });
lyr_VILLES_4.set('fieldImages', {'nom': 'TextEdit', 'code_postal': 'Range', 'population': 'Range', 'longitude_X': 'TextEdit', 'latitude_Y': 'TextEdit', });
lyr_SITES_5.set('fieldImages', {'site complet': 'TextEdit', 'site': 'TextEdit', 'adresse': 'TextEdit', 'code_postal': 'TextEdit', 'ville': 'TextEdit', 'statut': 'TextEdit', 'pole': 'TextEdit', 'public': 'TextEdit', 'longitude_X': 'TextEdit', 'latitude_Y': 'TextEdit', 'photo': 'ExternalResource', });
lyr_DPARTEMENT_2.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'nom_officiel': 'hidden field', 'nom_officiel_en_majuscules': 'hidden field', 'code_insee': 'hidden field', 'code_insee_de_la_region': 'hidden field', 'code_siren': 'hidden field', });
lyr_ZONESDERATTACHEMENT_3.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'nom_officiel': 'hidden field', 'nom_officiel_en_majuscules': 'hidden field', 'statut': 'hidden field', 'code_insee': 'hidden field', 'population': 'hidden field', 'date_du_recensement': 'hidden field', 'organisme_recenseur': 'hidden field', 'code_insee_du_canton': 'hidden field', 'code_insee_de_l_arrondissement': 'hidden field', 'code_insee_du_departement': 'hidden field', 'code_insee_de_la_region': 'hidden field', 'codes_siren_des_epci': 'hidden field', 'code_siren': 'hidden field', 'code_postal': 'hidden field', 'superficie_cadastrale': 'hidden field', 'rattachement2 — Sheet_Field2': 'hidden field', });
lyr_VILLES_4.set('fieldLabels', {'nom': 'hidden field', 'code_postal': 'hidden field', 'population': 'hidden field', 'longitude_X': 'hidden field', 'latitude_Y': 'hidden field', });
lyr_SITES_5.set('fieldLabels', {'site complet': 'hidden field', 'site': 'no label', 'adresse': 'no label', 'code_postal': 'no label', 'ville': 'no label', 'statut': 'inline label - visible with data', 'pole': 'hidden field', 'public': 'inline label - visible with data', 'longitude_X': 'hidden field', 'latitude_Y': 'hidden field', 'photo': 'no label', 'popup': 'hidden field', });
lyr_SITES_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});