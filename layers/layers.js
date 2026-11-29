var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JumlahPenduduk_1 = new ol.format.GeoJSON();
var features_JumlahPenduduk_1 = format_JumlahPenduduk_1.readFeatures(json_JumlahPenduduk_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JumlahPenduduk_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JumlahPenduduk_1.addFeatures(features_JumlahPenduduk_1);
var lyr_JumlahPenduduk_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JumlahPenduduk_1, 
                style: style_JumlahPenduduk_1,
                popuplayertitle: 'Jumlah Penduduk',
                interactive: true,
    title: 'Jumlah Penduduk<br />\
    <img src="styles/legend/JumlahPenduduk_1_0.png" /> 30000 - 50000<br />\
    <img src="styles/legend/JumlahPenduduk_1_1.png" /> 50001 - 70000<br />\
    <img src="styles/legend/JumlahPenduduk_1_2.png" /> 70001 - 90000<br />\
    <img src="styles/legend/JumlahPenduduk_1_3.png" /> 90001 - 110000<br />\
    <img src="styles/legend/JumlahPenduduk_1_4.png" /> >110000<br />' });
var format_JaringanJalan_2 = new ol.format.GeoJSON();
var features_JaringanJalan_2 = format_JaringanJalan_2.readFeatures(json_JaringanJalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_2.addFeatures(features_JaringanJalan_2);
var lyr_JaringanJalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_2, 
                style: style_JaringanJalan_2,
                popuplayertitle: 'Jaringan Jalan',
                interactive: true,
    title: 'Jaringan Jalan<br />\
    <img src="styles/legend/JaringanJalan_2_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/JaringanJalan_2_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JaringanJalan_2_2.png" /> Jalan Lain<br />\
    <img src="styles/legend/JaringanJalan_2_3.png" /> Jalan Lokal<br />\
    <img src="styles/legend/JaringanJalan_2_4.png" /> Jalan Setapak<br />' });
var format_SebaranSekolah_3 = new ol.format.GeoJSON();
var features_SebaranSekolah_3 = format_SebaranSekolah_3.readFeatures(json_SebaranSekolah_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SebaranSekolah_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SebaranSekolah_3.addFeatures(features_SebaranSekolah_3);
var lyr_SebaranSekolah_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SebaranSekolah_3, 
                style: style_SebaranSekolah_3,
                popuplayertitle: 'Sebaran Sekolah',
                interactive: true,
    title: 'Sebaran Sekolah<br />\
    <img src="styles/legend/SebaranSekolah_3_0.png" /> SD/Sederajat<br />\
    <img src="styles/legend/SebaranSekolah_3_1.png" /> SMP/Sederajat<br />\
    <img src="styles/legend/SebaranSekolah_3_2.png" /> SMA/Sederajat<br />' });

var format_BatasKecamatan_4 = new ol.format.GeoJSON();
var features_BatasKecamatan_4 = format_BatasKecamatan_4.readFeatures(json_BatasKecamatan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_4.addFeatures(features_BatasKecamatan_4);
var lyr_BatasKecamatan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_4, 
                style: style_BatasKecamatan_4,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
    title: 'Batas Kecamatan<br />\
    <img src="styles/legend/BatasKecamatan_4_0.png" /> Batas kecamatan<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_JumlahPenduduk_1.setVisible(true);lyr_JaringanJalan_2.setVisible(true);lyr_BatasKecamatan_4.setVisible(true);lyr_SebaranSekolah_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_JumlahPenduduk_1,lyr_JaringanJalan_2,lyr_BatasKecamatan_4,lyr_SebaranSekolah_3];
lyr_JumlahPenduduk_1.set('fieldAliases', {'qc_id': 'qc_id', 'namobj': 'namobj', 'jum_pdd': 'jum_pdd', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kdbbps': 'kdbbps', 'kdcbps': 'kdcbps', 'kdcpum': 'kdcpum', 'kdebps': 'kdebps', 'kdepum': 'kdepum', 'kdpbps': 'kdpbps', 'kdpkab': 'kdpkab', 'kdppum': 'kdppum', 'luaswh': 'luaswh', 'tipadm': 'tipadm', 'wadmkc': 'wadmkc', 'wadmkd': 'wadmkd', 'wadmkk': 'wadmkk', 'wadmpr': 'wadmpr', 'wiadkc': 'wiadkc', 'wiadkk': 'wiadkk', 'wiadpr': 'wiadpr', 'wiadkd': 'wiadkd', 'uupp': 'uupp', 'luas': 'luas', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_JaringanJalan_2.set('fieldAliases', {'qc_id': 'qc_id', 'objectid': 'objectid', 'namobj': 'namobj', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'arhrjl': 'arhrjl', 'autrjl': 'autrjl', 'fgsrjl': 'fgsrjl', 'jarrjl': 'jarrjl', 'jparjl': 'jparjl', 'kllrjl': 'kllrjl', 'konrjl': 'konrjl', 'kpmstr': 'kpmstr', 'lkonof': 'lkonof', 'lksbsp': 'lksbsp', 'lksrta': 'lksrta', 'llhrrt': 'llhrrt', 'locrjl': 'locrjl', 'lbrbhj': 'lbrbhj', 'lbrjln': 'lbrjln', 'matrjl': 'matrjl', 'medrjl': 'medrjl', 'spcrjl': 'spcrjl', 'starjl': 'starjl', 'tolrjl': 'tolrjl', 'utkrjl': 'utkrjl', 'vlcprt': 'vlcprt', 'wlyrjl': 'wlyrjl', 'tgl_sk': 'tgl_sk', 'jlnlyg': 'jlnlyg', 'klsrjl': 'klsrjl', 'shape_leng': 'shape_leng', });
lyr_SebaranSekolah_3.set('fieldAliases', {'qc_id': 'qc_id', 'ogc_fid': 'ogc_fid', 'objectid': 'objectid', 'kecamatan': 'kecamatan', 'desa': 'desa', 'dusun': 'dusun', 'sumber': 'sumber', 'nama_satua': 'nama_satua', 'npsn': 'npsn', 'bentuk_pen': 'bentuk_pen', 'status_sek': 'status_sek', 'jumlah_rom': 'jumlah_rom', 'siswa_l': 'siswa_l', 'siswa_p': 'siswa_p', 'siswa_tota': 'siswa_tota', 'skl_plyan': 'skl_plyan', 'namobj': 'namobj', });
lyr_JumlahPenduduk_1.set('fieldImages', {'qc_id': 'TextEdit', 'namobj': 'TextEdit', 'jum_pdd': 'TextEdit', 'fcode': 'TextEdit', 'remark': 'TextEdit', 'metadata': 'TextEdit', 'srs_id': 'TextEdit', 'kdbbps': 'TextEdit', 'kdcbps': 'TextEdit', 'kdcpum': 'TextEdit', 'kdebps': 'TextEdit', 'kdepum': 'TextEdit', 'kdpbps': 'TextEdit', 'kdpkab': 'TextEdit', 'kdppum': 'TextEdit', 'luaswh': 'TextEdit', 'tipadm': 'TextEdit', 'wadmkc': 'TextEdit', 'wadmkd': 'TextEdit', 'wadmkk': 'TextEdit', 'wadmpr': 'TextEdit', 'wiadkc': 'TextEdit', 'wiadkk': 'TextEdit', 'wiadpr': 'TextEdit', 'wiadkd': 'TextEdit', 'uupp': 'TextEdit', 'luas': 'TextEdit', 'shape_leng': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_JaringanJalan_2.set('fieldImages', {'qc_id': '', 'objectid': '', 'namobj': '', 'fcode': '', 'remark': '', 'metadata': '', 'srs_id': '', 'arhrjl': '', 'autrjl': '', 'fgsrjl': '', 'jarrjl': '', 'jparjl': '', 'kllrjl': '', 'konrjl': '', 'kpmstr': '', 'lkonof': '', 'lksbsp': '', 'lksrta': '', 'llhrrt': '', 'locrjl': '', 'lbrbhj': '', 'lbrjln': '', 'matrjl': '', 'medrjl': '', 'spcrjl': '', 'starjl': '', 'tolrjl': '', 'utkrjl': '', 'vlcprt': '', 'wlyrjl': '', 'tgl_sk': '', 'jlnlyg': '', 'klsrjl': '', 'shape_leng': '', });
lyr_SebaranSekolah_3.set('fieldImages', {'qc_id': '', 'ogc_fid': 'Range', 'objectid': 'TextEdit', 'kecamatan': 'TextEdit', 'desa': 'TextEdit', 'dusun': 'TextEdit', 'sumber': 'TextEdit', 'nama_satua': 'TextEdit', 'npsn': 'TextEdit', 'bentuk_pen': 'TextEdit', 'status_sek': 'TextEdit', 'jumlah_rom': 'TextEdit', 'siswa_l': 'TextEdit', 'siswa_p': 'TextEdit', 'siswa_tota': 'TextEdit', 'skl_plyan': 'TextEdit', 'namobj': 'TextEdit', });
lyr_JumlahPenduduk_1.set('fieldLabels', {'qc_id': 'inline label - always visible', 'namobj': 'inline label - always visible', 'jum_pdd': 'inline label - always visible', 'fcode': 'inline label - always visible', 'remark': 'inline label - always visible', 'metadata': 'inline label - always visible', 'srs_id': 'inline label - always visible', 'kdbbps': 'inline label - always visible', 'kdcbps': 'inline label - always visible', 'kdcpum': 'inline label - always visible', 'kdebps': 'inline label - always visible', 'kdepum': 'inline label - always visible', 'kdpbps': 'inline label - always visible', 'kdpkab': 'inline label - always visible', 'kdppum': 'inline label - always visible', 'luaswh': 'inline label - always visible', 'tipadm': 'inline label - always visible', 'wadmkc': 'inline label - always visible', 'wadmkd': 'inline label - always visible', 'wadmkk': 'inline label - always visible', 'wadmpr': 'inline label - always visible', 'wiadkc': 'inline label - always visible', 'wiadkk': 'inline label - always visible', 'wiadpr': 'inline label - always visible', 'wiadkd': 'inline label - always visible', 'uupp': 'inline label - always visible', 'luas': 'inline label - always visible', 'shape_leng': 'inline label - always visible', 'shape_area': 'inline label - always visible', });
lyr_JaringanJalan_2.set('fieldLabels', {'qc_id': 'inline label - always visible', 'objectid': 'inline label - always visible', 'namobj': 'inline label - always visible', 'fcode': 'inline label - always visible', 'remark': 'inline label - always visible', 'metadata': 'inline label - always visible', 'srs_id': 'inline label - always visible', 'arhrjl': 'inline label - always visible', 'autrjl': 'inline label - always visible', 'fgsrjl': 'inline label - always visible', 'jarrjl': 'inline label - always visible', 'jparjl': 'inline label - always visible', 'kllrjl': 'inline label - always visible', 'konrjl': 'inline label - always visible', 'kpmstr': 'inline label - always visible', 'lkonof': 'inline label - always visible', 'lksbsp': 'inline label - always visible', 'lksrta': 'inline label - always visible', 'llhrrt': 'inline label - always visible', 'locrjl': 'inline label - always visible', 'lbrbhj': 'inline label - always visible', 'lbrjln': 'inline label - always visible', 'matrjl': 'inline label - always visible', 'medrjl': 'inline label - always visible', 'spcrjl': 'inline label - always visible', 'starjl': 'inline label - always visible', 'tolrjl': 'inline label - always visible', 'utkrjl': 'inline label - always visible', 'vlcprt': 'inline label - always visible', 'wlyrjl': 'inline label - always visible', 'tgl_sk': 'inline label - always visible', 'jlnlyg': 'inline label - always visible', 'klsrjl': 'inline label - always visible', 'shape_leng': 'inline label - always visible', });
lyr_SebaranSekolah_3.set('fieldLabels', {'qc_id': 'inline label - always visible', 'ogc_fid': 'inline label - always visible', 'objectid': 'inline label - always visible', 'kecamatan': 'inline label - always visible', 'desa': 'inline label - always visible', 'dusun': 'inline label - always visible', 'sumber': 'inline label - always visible', 'nama_satua': 'inline label - always visible', 'npsn': 'inline label - always visible', 'bentuk_pen': 'inline label - always visible', 'status_sek': 'inline label - always visible', 'jumlah_rom': 'inline label - always visible', 'siswa_l': 'inline label - always visible', 'siswa_p': 'inline label - always visible', 'siswa_tota': 'inline label - always visible', 'skl_plyan': 'inline label - always visible', 'namobj': 'inline label - visible with data', });
lyr_BatasKecamatan_4.set('fieldAliases', {});
lyr_BatasKecamatan_4.set('fieldImages', {});
lyr_BatasKecamatan_4.set('fieldLabels', {});
lyr_SebaranSekolah_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});