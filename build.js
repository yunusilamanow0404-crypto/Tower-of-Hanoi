// Builds Play.html: index.html with style.css, core.js and ui.js inlined (single-file copy for submission).
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
fs.writeFileSync(__dirname+'/Play.html',r('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+r('style.css')+'</style>').replace('<script src="js/core.js"></script>',()=>'<script>'+r('js/core.js')+'</script>').replace('<script src="js/fx.js"></script>',()=>'<script>'+r('js/fx.js')+'</script>').replace('<script src="js/ui.js"></script>',()=>'<script>'+r('js/ui.js')+'</script>'));
console.log('Play.html rebuilt');
